// Punt 3 — Debug & staging/preview: env-checks (debug hard-off in productie), auth, noindex.
// Plus punt 1/2 op routeniveau: 404 bij lek, DTO-only API, geen ruwe bron-route.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { handleRequest } from '../src/server.mjs';

const source = JSON.parse(readFileSync(new URL('../../basis-0/content/pages.json', import.meta.url), 'utf8'));

const PROD = { NODE_ENV: 'production' };
const STAGING = { NODE_ENV: 'staging', STAGING_USER: 'user', STAGING_PASS: 'pass' };
const BASIC = 'Basic ' + Buffer.from('user:pass').toString('base64');

const call = (path, env, headers = {}, deps = {}) =>
  handleRequest(new Request(`https://a.klantnaam.example${path}`, { headers }), env, { source, ...deps });

// --- productie ---
test('productie: pagina → 200, zónder noindex, zónder debug', async () => {
  const res = await call('/', PROD);
  assert.equal(res.status, 200);
  assert.equal(res.headers.get('x-robots-tag'), null);
  const body = await res.text();
  assert.ok(!body.includes('name="robots"'));
  assert.ok(!body.includes('<details'));
});

test('productie: ?debug=1 → 404 (debug hard-off, genegeerd)', async () => {
  const res = await call('/?debug=1', PROD);
  assert.equal(res.status, 404);
  assert.ok(!(await res.text()).includes('<details'));
});

test('productie: /api/pages → 200 JSON met alléén whitelist keys', async () => {
  const res = await call('/api/pages', PROD);
  assert.equal(res.status, 200);
  const json = await res.text();
  assert.deepEqual(Object.keys(JSON.parse(json)).sort(), ['cta', 'navigation', 'pages']);
  assert.ok(!json.includes('visibility') && !json.includes('"meta"'));
});

test('onbekende route → 404; geen route serveert de ruwe bron', async () => {
  for (const p of ['/pages.json', '/tokens.json', '/basis-0/content/pages.json', '/meta', '/nope']) {
    const res = await call(p, PROD);
    assert.equal(res.status, 404, `${p} moet 404 geven`);
  }
});

// --- staging/preview ---
test('staging zonder auth → 401 + X-Robots-Tag noindex', async () => {
  const res = await call('/', STAGING);
  assert.equal(res.status, 401);
  assert.equal(res.headers.get('x-robots-tag'), 'noindex, nofollow');
  assert.equal(res.headers.get('www-authenticate'), 'Basic realm="staging"');
});

test('staging met auth → 200, X-Robots-Tag noindex én meta-robots in head', async () => {
  const res = await call('/diensten', STAGING, { authorization: BASIC });
  assert.equal(res.status, 200);
  assert.equal(res.headers.get('x-robots-tag'), 'noindex, nofollow');
  const body = await res.text();
  assert.ok(body.includes('<meta name="robots" content="noindex, nofollow">'));
});

test('staging: ?debug=1 met auth → 200 met ingeklapt <details>-debugblok onderaan', async () => {
  const res = await call('/?debug=1', STAGING, { authorization: BASIC });
  assert.equal(res.status, 200);
  const body = await res.text();
  assert.ok(body.includes('<details class="debug">'));
  assert.ok(body.trimEnd().endsWith('</html>'));
  assert.ok(body.indexOf('<details') > body.indexOf('</main>'), 'debugblok staat onderaan, niet in hoofdcontent');
});

test('staging: ?debug=1 zónder auth → 401 (debug zit achter authenticatie)', async () => {
  const res = await call('/?debug=1', STAGING);
  assert.equal(res.status, 401);
});

// --- fail-closed debug op non-productie ZONDER geconfigureerde authenticatie (HOOG-fix) ---
test('non-productie zónder STAGING_USER: ?debug=1 → 404 (fail-closed, net als in productie)', async () => {
  const env = { NODE_ENV: 'staging' }; // geen STAGING_USER/STAGING_PASS geconfigureerd
  const res = await call('/?debug=1', env);
  assert.equal(res.status, 404);
  assert.ok(!(await res.text()).includes('<details'));
  // óók mét authorization-header: zonder geconfigureerde auth valt er niets te autoriseren
  const res2 = await call('/?debug=1', env, { authorization: BASIC });
  assert.equal(res2.status, 404);
});

test('non-productie zónder STAGING_USER: gewone pagina → 200 mét noindex (debug-gate raakt publieke pagina niet)', async () => {
  const res = await call('/', { NODE_ENV: 'staging' });
  assert.equal(res.status, 200);
  assert.equal(res.headers.get('x-robots-tag'), 'noindex, nofollow');
  assert.ok(!(await res.text()).includes('<details'));
});

// --- /tokens.css-route (statische asset uit basis-0/tokens) ---
test('productie: /tokens.css → 200 text/css met exact de inhoud van basis-0/tokens/tokens.css', async () => {
  const res = await call('/tokens.css', PROD);
  assert.equal(res.status, 200);
  assert.match(res.headers.get('content-type'), /^text\/css/);
  assert.equal(res.headers.get('x-robots-tag'), null);
  const expected = readFileSync(new URL('../../basis-0/tokens/tokens.css', import.meta.url), 'utf8');
  assert.equal(await res.text(), expected);
});

test('staging mét auth: /tokens.css → 200 text/css mét X-Robots-Tag noindex', async () => {
  const res = await call('/tokens.css', STAGING, { authorization: BASIC });
  assert.equal(res.status, 200);
  assert.match(res.headers.get('content-type'), /^text\/css/);
  assert.equal(res.headers.get('x-robots-tag'), 'noindex, nofollow');
});

test('staging zónder auth → 401 treft óók /tokens.css (hele staging zit achter auth als STAGING_USER gezet is)', async () => {
  const res = await call('/tokens.css', STAGING);
  assert.equal(res.status, 401);
});

test('staging: API-response heeft óók X-Robots-Tag noindex', async () => {
  const res = await call('/api/pages', STAGING, { authorization: BASIC });
  assert.equal(res.headers.get('x-robots-tag'), 'noindex, nofollow');
});

// --- harde blokkade op routeniveau (punt 1) ---
test('guard-blokkade → harde 404, interne data nooit in response-body', async () => {
  const leakyMeta = { visibility: 'internal', secret: 'TOPGEHEIM-404' };
  const res = await call('/', PROD, {}, {
    renderPage: () => `<html><body><script>const m = ${JSON.stringify(leakyMeta)};</script></body></html>`,
  });
  assert.equal(res.status, 404);
  const body = await res.text();
  assert.ok(!body.includes('TOPGEHEIM-404'), 'geblokkeerde payload lekt alsnog');
});
