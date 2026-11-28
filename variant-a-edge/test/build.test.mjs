// Build-smoke: statische preview-output naar temp-dir — noindex in élke pagina + _headers, guard al in build.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { build } from '../src/build.mjs';

test('build genereert per pagina index.html met noindex meta, plus _headers en tokens.css', () => {
  const out = join(tmpdir(), `variant-a-build-${process.pid}`);
  try {
    const { pages } = build({ outDir: out });
    assert.equal(pages, 5);
    for (const slug of ['/', '/diensten', '/over-ons', '/contact', '/privacy']) {
      const f = join(out, slug === '/' ? 'index.html' : `${slug}/index.html`);
      assert.ok(existsSync(f), `${f} ontbreekt`);
      const html = readFileSync(f, 'utf8');
      assert.ok(html.includes('<meta name="robots" content="noindex, nofollow">'), `${slug}: noindex meta ontbreekt`);
      assert.ok(!html.includes('"visibility"'), `${slug}: visibility-marker lekt`);
    }
    assert.ok(readFileSync(join(out, '_headers'), 'utf8').includes('X-Robots-Tag: noindex, nofollow'));
    assert.ok(existsSync(join(out, 'tokens.css')));

    // tokens.css is functioneel: :root-variabelen én thematische toepassing op de Variant A-selectoren
    const css = readFileSync(join(out, 'tokens.css'), 'utf8');
    assert.ok(css.includes(':root') && css.includes('--color-primary:'), 'tokens.css bevat geen :root-variabelen');
    for (const sel of ['body', 'header', '.hero', '.cta', '.highlights', '.page-header', '.contact-block', 'footer'])
      assert.ok(css.includes(sel + ' {') || css.includes(sel + ','), `tokens.css past geen tokens toe op ${sel}`);
    for (const v of ['var(--color-bg)', 'var(--font-sans)', 'var(--space-4)'])
      assert.ok(css.includes(v), `tokens.css gebruikt ${v} niet`);
  } finally {
    rmSync(out, { recursive: true, force: true });
  }
});
