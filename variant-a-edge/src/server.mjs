// Edge-style request handler voor Variant A.
// - Elke non-production response krijgt X-Robots-Tag: noindex, nofollow (staging/preview).
// - Staging/preview kan achter HTTP basic auth (STAGING_USER/STAGING_PASS).
// - ?debug=1 is hard-off in productie (→ 404) en elders ALLEEN ná geslaagde auth (fail-closed:
//   zonder geconfigureerde authenticatie is debug op non-productie óók hard uit → 404);
//   debug staat in een <details>-blok onderaan.
// - Alleen whitelist-routes: pagina-slugs + /api/pages (DTO-only) + /tokens.css (statische asset). Alles else → 404.
// - De guard blokkeert een response (→ 404) zodra interne bron-data in de output zou zitten.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { renderPage, renderApiJson, appendDebugBlock } from './render.mjs';
import { assertNoInternalLeak } from './guard.mjs';

const defaultSourcePath = join(dirname(fileURLToPath(import.meta.url)), '../../basis-0/content/pages.json');

const defaultTokensCssPath = join(dirname(fileURLToPath(import.meta.url)), '../../basis-0/tokens/tokens.css');

const NOINDEX = { 'x-robots-tag': 'noindex, nofollow' };

const isAuthorized = (request, env) => {
  const expected = 'Basic ' + Buffer.from(`${env.STAGING_USER}:${env.STAGING_PASS ?? ''}`).toString('base64');
  return request.headers.get('authorization') === expected;
};

export async function handleRequest(request, env = {}, deps = {}) {
  const url = new URL(request.url);
  const path = url.pathname;
  const isProduction = (env.NODE_ENV ?? 'production') === 'production';
  const source = deps.source ?? JSON.parse(readFileSync(deps.sourcePath ?? defaultSourcePath, 'utf8'));

  const baseHeaders = { 'content-type': 'text/html; charset=utf-8', ...(isProduction ? {} : NOINDEX) };

  // 1. Staging/preview achter authenticatie (alleen als STAGING_USER is geconfigureerd)
  if (!isProduction && env.STAGING_USER && !isAuthorized(request, env))
    return new Response('Unauthorized', { status: 401, headers: { 'www-authenticate': 'Basic realm="staging"', ...NOINDEX } });

  // 2. Debug is fail-closed: in productie hard-off (?debug=1 → 404, genegeerd); op non-productie
  //    ALLEEN na geslaagde auth — is er geen authenticatie geconfigureerd (STAGING_USER leeg),
  //    dan is debug óók hard uit (→ 404), net als in productie.
  const wantsDebug = url.searchParams.get('debug') === '1';
  const debugAllowed = !isProduction && Boolean(env.STAGING_USER) && isAuthorized(request, env);
  if (wantsDebug && !debugAllowed) return new Response('Not Found', { status: 404, headers: baseHeaders });

  try {
    // 3. Publieke data-response: DTO-only allowlist, nooit de ruwe bron
    if (path === '/api/pages') {
      const json = (deps.renderApiJson ?? renderApiJson)(source);
      assertNoInternalLeak(json, source); // harde blokkade vóór response, los van de renderer
      return new Response(json, {
        status: 200,
        headers: { 'content-type': 'application/json; charset=utf-8', ...(isProduction ? {} : NOINDEX) },
      });
    }

    // 4. Statische asset: /tokens.css serveert het gegenereerde basis-0/tokens/tokens.css
    if (path === '/tokens.css') {
      const css = readFileSync(deps.tokensCssPath ?? defaultTokensCssPath, 'utf8');
      return new Response(css, {
        status: 200,
        headers: { 'content-type': 'text/css; charset=utf-8', ...(isProduction ? {} : NOINDEX) },
      });
    }

    // 5. Pagina-routes op slug; onbekend → 404
    const slug = path.endsWith('/') && path !== '/' ? path.slice(0, -1) : path;
    const debug = wantsDebug && debugAllowed;
    const html = (deps.renderPage ?? renderPage)({
      source,
      slug,
      noindex: !isProduction,
      debug: false, // debugblok wordt zélf ná de guard appended (zie onder) — de guard checkt alleen de publieke pagina
    });
    if (html === null) return new Response('Not Found', { status: 404, headers: baseHeaders });
    assertNoInternalLeak(html, source); // harde blokkade vóór response, los van de renderer
    // Alleen na geslaagde auth (debugAllowed) volgt de debugweergave — in een <details>-blok onderaan
    return new Response(debug ? appendDebugBlock(html, source) : html, { status: 200, headers: baseHeaders });
  } catch (err) {
    // Guard-blokkade (INTERNAL LEAK) of renderfout → harde 404, interne data nooit naar de bezoeker
    console.error(`[variant-a] response geblokkeerd voor ${path}: ${err.message}`);
    return new Response('Not Found', { status: 404, headers: baseHeaders });
  }
}
