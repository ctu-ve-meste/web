import type { APIRoute } from 'astro';
import { vsechnyAkce, jeProDeti, jeZdarma } from '../lib/akce';
import { isoDatum } from '../lib/datum';
import { absUrl } from '../lib/url';

/**
 * Strojově čitelný výpis akcí (zdroj údajů pro aplikaci Čtu ve městě).
 * Tvar hlídá scripts/kontrola-akce-json.mjs a fixture v docs/kontrakt/akce.sample.json.
 *  - proDeti: true | false | null (null = tým zatím neuvedl)
 *  - zdarma: true | false (bez uvedeného vstupného je akce zdarma, pravidlo webu)
 */
export const GET: APIRoute = async ({ site }) => {
  const akce = (await vsechnyAkce())
    .map((a) => ({
      slug: a.id,
      url: absUrl(`/akce/${a.id}/`, site),
      nazev: a.data.title,
      datum: isoDatum(a.data.date),
      datumDo: a.data.dateEnd ? isoDatum(a.data.dateEnd) : null,
      cas: a.data.timeStart ?? null,
      proKoho: a.data.proKoho ?? null,
      proDeti: a.data.proDeti === undefined ? null : jeProDeti(a),
      proDospele: a.data.proDospele,
      zdarma: jeZdarma(a),
      vstupne: a.data.vstupne ?? null,
      zruseno: a.data.zruseno,
    }))
    .sort((x, y) => x.slug.localeCompare(y.slug));
  return new Response(JSON.stringify({ verze: 1, akce }, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
