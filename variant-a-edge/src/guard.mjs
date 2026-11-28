// Harde blokkade vóór elke response/build: als interne bron-data in de output zit, gooit de guard
// en wordt de response geblokkeerd (server → 404, build → exit 1). Geen visueel verbergen, maar weigeren.
import { internalTopLevelKeys } from './allowlist.mjs';
import { escapeHtml } from './html.mjs';

// Controleert een publieke payload (HTML of JSON-string) op lekken van interne bron-data.
// Elke naald wordt zowel ruw als HTML-geëscapet in de output gezocht (escapeHtml van de naald,
// NIET escapeHtml van de output — anders ontkoppelt escaping de aanhalingstekens juist en
// blijven geëscapete HTML-lekken onopgemerkt). Whitespace wordt genegeerd, zodat een
// pretty-printed (geformatteerde) JSON-lek óók wordt gevangen.
// Gooit een Error bij elk lek.
const squash = (s) => String(s).replace(/\s+/g, '');

export function assertNoInternalLeak(output, source) {
  const problems = [];
  // Ruwe output én de geëscapete output als haystacks (beide whitespace-genormaliseerd)
  const haystacks = [squash(output), squash(escapeHtml(output))];
  // Een naald matcht als de ruwe OF de geëscapete vorm ervan in een haystack voorkomt
  const matches = (needle) => {
    const n = squash(needle);
    const e = squash(escapeHtml(needle));
    return haystacks.some((h) => h.includes(n) || h.includes(e));
  };

  // 1. Het classificatieveld zelf mag nooit als marker in output voorkomen (ruw of geëscapet)
  if (matches('"visibility"')) problems.push('output bevat "visibility"-marker');

  for (const key of internalTopLevelKeys(source)) {
    // 2. Interne key als JSON-sleutel (bijv. "meta":) mag niet voorkomen — ruwe en geëscapete vorm
    if (matches(`"${key}":`)) problems.push(`interne key "${key}" komt als JSON-sleutel voor`);

    // 3. De geserialiseerde interne key mag niet alszodanig lekken — robuust tegen
    //    geformatteerde (pretty-printed) JSON en per-veld geëscapete waarden
    const value = source[key];
    const serializedForms = [
      JSON.stringify(value),                                                        // compact
      JSON.stringify(value, null, 2),                                               // pretty-printed
      JSON.stringify(value, (k, v) => (typeof v === 'string' ? escapeHtml(v) : v)), // per-veld geëscapet
    ];
    if (serializedForms.some((s) => s.length > 2 && matches(s)))
      problems.push(`interne key "${key}" lekt als geserialiseerde JSON`);
  }

  if (problems.length) throw new Error(`INTERNAL LEAK geblokkeerd: ${problems.join('; ')}`);
}
