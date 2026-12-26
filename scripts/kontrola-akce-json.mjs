// Po buildu zkontroluje dist/akce.json: tvar dat (kontrakt s aplikací) a pravidla
// „Pro děti“ a „Zdarma“. Spuštění: npm run kontrola-akce-json
import { readFileSync } from 'node:fs';

const chyby = [];
const nacti = (p) => JSON.parse(readFileSync(new URL(p, import.meta.url), 'utf8'));
const vystup = nacti('../dist/akce.json');
const vzor = nacti('../docs/kontrakt/akce.sample.json');

const typ = (v) => (v === null ? 'null' : typeof v);
const klice = Object.keys(vzor.akce[0]).sort().join(',');
if (vystup.verze !== vzor.verze) chyby.push(`verze ${vystup.verze} ≠ ${vzor.verze}`);
if (!Array.isArray(vystup.akce) || vystup.akce.length === 0) chyby.push('akce.json je prázdný');

for (const a of vystup.akce ?? []) {
  const k = Object.keys(a).sort().join(',');
  if (k !== klice) chyby.push(`${a.slug}: jiné klíče než ve vzoru (${k})`);
  if (typeof a.slug !== 'string' || !/^[a-z0-9-]+$/.test(a.slug)) chyby.push(`${a.slug}: špatný slug`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(a.datum)) chyby.push(`${a.slug}: datum ${a.datum}`);
  if (!['boolean', 'null'].includes(typ(a.proDeti))) chyby.push(`${a.slug}: proDeti musí být true/false/null`);
  if (typeof a.zdarma !== 'boolean') chyby.push(`${a.slug}: zdarma musí být true/false (nikdy null)`);
  if (a.vstupne && a.zdarma) chyby.push(`${a.slug}: má vstupné „${a.vstupne}“, ale zdarma: true`);
  if (!a.vstupne && !a.zdarma) chyby.push(`${a.slug}: bez vstupného musí být zdarma: true`);
  if (a.proDeti === true && a.proDospele) chyby.push(`${a.slug}: proDeti a proDospele zároveň`);
}
// Vzor musí mít všechny tři stavy proDeti a obě hodnoty zdarma (aby ho testy v aplikaci pokryly).
const stavy = new Set(vzor.akce.map((a) => String(a.proDeti)));
for (const s of ['true', 'false', 'null']) if (!stavy.has(s)) chyby.push(`vzor nemá proDeti: ${s}`);
if (!vzor.akce.some((a) => a.zdarma) || !vzor.akce.some((a) => !a.zdarma)) chyby.push('vzor nemá zdarma i placenou akci');

if (chyby.length) {
  console.error(`akce.json: chyby\n- ${chyby.join('\n- ')}`);
  process.exit(1);
}
console.log(`akce.json v pořádku (${vystup.akce.length} akcí).`);
