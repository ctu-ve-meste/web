/** Pomůcky pro archiv newsletterů: z hotového HTML e-mailu vytáhne témata a tělo stránky. */

const MESICE = ['leden', 'únor', 'březen', 'duben', 'květen', 'červen', 'červenec', 'srpen', 'září', 'říjen', 'listopad', 'prosinec'];

/** „2026-12“ → „Prosinec 2026“ */
export function mesicSlovy(mesic: string): string {
  const [rok, m] = mesic.split('-').map(Number);
  const nazev = MESICE[m - 1] ?? mesic;
  return `${nazev.charAt(0).toUpperCase()}${nazev.slice(1)} ${rok}`;
}

const entity: Record<string, string> = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&nbsp;': ' ' };

/** Nadpisy jednotlivých článků v čísle (h2), bez značek a bez ozdobné tečky na konci. */
export function temata(html: string): string[] {
  const out: string[] = [];
  for (const m of html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)) {
    const t = m[1]
      .replace(/<[^>]+>/g, '')
      .replace(/&(amp|lt|gt|quot|nbsp|#39);/g, (e) => entity[e] ?? e)
      .replace(/\s+/g, ' ')
      .replace(/\.$/, '')
      .trim();
    if (t) out.push(t);
  }
  return out;
}

/** Styly z <head> a obsah <body> e-mailu, aby šel vložit do stránky webu. */
export function teloEmailu(html: string): { styly: string; telo: string } {
  const styly = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join('\n');
  const telo = html.match(/<body[^>]*>([\s\S]*?)<\/body>/)?.[1] ?? html;
  return { styly, telo };
}
