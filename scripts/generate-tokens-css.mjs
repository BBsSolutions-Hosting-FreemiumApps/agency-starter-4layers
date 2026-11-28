#!/usr/bin/env node
// Genereert basis-0/tokens/tokens.css uit basis-0/tokens/tokens.json (enige bron).
// tokens.css is een gegenereerd artefact — bewerk nooit direct, maar run dit script.
//
// Gebruik:
//   node scripts/generate-tokens-css.mjs          schrijf tokens.css opnieuw
//   node scripts/generate-tokens-css.mjs --check  faalt (exit 1) als tokens.css niet actueel is
//
// Dependency-vrij: node scripts/generate-tokens-css.mjs --check
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const jsonPath = join(root, 'basis-0/tokens/tokens.json');
const cssPath = join(root, 'basis-0/tokens/tokens.css');

const tokens = JSON.parse(readFileSync(jsonPath, 'utf8'));

// camelCase/PascalCase naar kebab-case (textMuted -> text-muted, containerMax -> container-max)
const kebab = (s) => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();

// Vaste sectievolgorde: [groep in tokens.json, css-prefix, sectiecommentaar].
// Bij 'typography' is de prefix leeg: fontSize.sm -> --font-size-sm, fontSans -> --font-sans.
const SECTIONS = [
  ['color', 'color', 'Kleuren'],
  ['typography', '', 'Typografie'],
  ['spacing', 'space', 'Spacing & Layout'],
  ['radius', 'radius', 'Borders & Radius'],
  ['shadow', 'shadow', 'Shadows & Z-index'],
  ['zIndex', 'z', 'Shadows & Z-index'],
];

// Uitzondering op de prefixregel: containerMax is een layout-breedte, geen spacing-stap.
const NAME_EXCEPTIONS = { 'spacing.containerMax': 'container-max' };

const varLines = [];
let lastComment = null;

const emit = (group, prefix, key, value) => {
  const name = NAME_EXCEPTIONS[`${group}.${key}`] ?? (prefix ? `${prefix}-${kebab(key)}` : kebab(key));
  if (value !== null && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) emit(group, name, k, v);
  } else {
    varLines.push(`  --${name}: ${String(value).trim()};`);
  }
};

for (const [group, prefix, comment] of SECTIONS) {
  if (!(group in tokens)) {
    console.error(`FAIL  groep "${group}" ontbreekt in tokens.json`);
    process.exit(1);
  }
  if (comment !== lastComment) {
    if (lastComment !== null) varLines.push('');
    varLines.push(`  /* ${comment} */`);
    lastComment = comment;
  }
  for (const [k, v] of Object.entries(tokens[group])) emit(group, prefix, k, v);
}

const header = [
  '/* Basis 0 — Design Tokens (Gegenereerd artefact)',
  ' * GEGENEREERD UIT tokens.json — NIET DIRECT BEWERKEN.',
  ' * Wijzig kleuren, typografie, spacing en radius eerst in',
  ' * basis-0/tokens/tokens.json (enige bron) en genereer/synchroniseer',
  ' * dit bestand daarna opnieuw; sync vervolgens gericht naar de actieve variant.',
  ' */',
  '',
  ':root {',
];

// Vaste thematische sectie (onderdeel van de templating, geen handmatige bewerking):
// past de :root-tokens daadwerkelijk toe op de Variant A-selectoren, zodat een
// tokenwijziging in tokens.json zichtbaar effect heeft in de variant.
const theme = [
  '',
  '/* Thematische toepassing (templating) — selectoren passen de :root-tokens toe */',
  'body {',
  '  margin: 0;',
  '  background: var(--color-bg);',
  '  color: var(--color-text);',
  '  font-family: var(--font-sans);',
  '  font-size: var(--font-size-base);',
  '  line-height: var(--line-height-base);',
  '}',
  '',
  'header {',
  '  position: sticky;',
  '  top: 0;',
  '  z-index: var(--z-header);',
  '  background: var(--color-surface);',
  '  border-bottom: 1px solid var(--color-border);',
  '  padding: var(--space-4) var(--space-6);',
  '}',
  '',
  'header nav,',
  'footer nav {',
  '  display: flex;',
  '  gap: var(--space-6);',
  '  max-width: var(--container-max);',
  '  margin: 0 auto;',
  '}',
  '',
  '.hero,',
  '.highlights,',
  '.page-header,',
  '.contact-block {',
  '  max-width: var(--container-max);',
  '  margin: 0 auto;',
  '  padding: var(--space-8) var(--space-6);',
  '}',
  '',
  '.hero h1,',
  '.page-header h1 {',
  '  margin: 0 0 var(--space-4);',
  '  font-size: var(--font-size-2xl);',
  '  line-height: var(--line-height-tight);',
  '}',
  '',
  '.hero p,',
  '.page-header p {',
  '  margin: 0 0 var(--space-6);',
  '  font-size: var(--font-size-lg);',
  '  color: var(--color-text-muted);',
  '}',
  '',
  '.cta {',
  '  display: inline-block;',
  '  padding: var(--space-3) var(--space-6);',
  '  background: var(--color-primary);',
  '  color: var(--color-primary-contrast);',
  '  font-weight: 600;',
  '  text-decoration: none;',
  '  border-radius: var(--radius-md);',
  '  box-shadow: var(--shadow-sm);',
  '}',
  '',
  '.cta:hover,',
  '.cta:focus {',
  '  box-shadow: var(--shadow-md);',
  '}',
  '',
  '.highlights h2,',
  '.contact-block h2 {',
  '  margin: 0 0 var(--space-4);',
  '  font-size: var(--font-size-xl);',
  '}',
  '',
  '.highlights ul {',
  '  margin: 0;',
  '  padding: 0;',
  '  list-style: none;',
  '  display: grid;',
  '  gap: var(--space-6);',
  '}',
  '',
  '.highlights h3 {',
  '  margin: 0 0 var(--space-2);',
  '  font-size: var(--font-size-lg);',
  '}',
  '',
  '.highlights p,',
  '.contact-block p {',
  '  margin: 0;',
  '  color: var(--color-text-muted);',
  '}',
  '',
  'footer {',
  '  margin-top: var(--space-12);',
  '  padding: var(--space-6);',
  '  background: var(--color-surface);',
  '  border-top: 1px solid var(--color-border);',
  '}',
  '',
  '.debug {',
  '  max-width: var(--container-max);',
  '  margin: var(--space-8) auto;',
  '  padding: var(--space-4) var(--space-6);',
  '  font-family: var(--font-mono);',
  '  font-size: var(--font-size-sm);',
  '}',
];

const existing = readFileSync(cssPath, 'utf8');
const eol = existing.includes('\r\n') ? '\r\n' : '\n';
const output = [...header, ...varLines, '}', ...theme, ''].join(eol);

if (process.argv.includes('--check')) {
  if (output === existing) {
    console.log('ok    tokens.css is actueel (synchroon met tokens.json)');
  } else {
    console.error('FAIL  tokens.css is niet actueel — run: node scripts/generate-tokens-css.mjs');
    process.exit(1);
  }
} else {
  writeFileSync(cssPath, output);
  console.log('ok    tokens.css gegenereerd uit tokens.json');
}
