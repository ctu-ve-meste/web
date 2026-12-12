/**
 * Schémata obsahu. Když soubor v src/content/ neodpovídá schématu
 * (chybí povinné pole, překlep v odkazu na město, špatné datum…),
 * build spadne s chybovou hláškou. Je to pojistka pro úpravy obsahu.
 */
import { defineCollection, reference } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const cas = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Čas zapisujte jako "HH:MM", např. "09:30".');
const hex = z.string().regex(/^#[0-9A-Fa-f]{6}$/, 'Barvu zapisujte jako #RRGGBB.');
const odkaz = z.url();
/** Ročník se v YAML píše jako číslo (2026), reference potřebuje text. */
const rocnikRef = z.preprocess(
  (v) => (typeof v === 'number' ? String(v) : v),
  reference('rocniky'),
);

/* Soubory začínající podtržítkem (_sablona.md) se ignorují. */
const md = (base: string) => glob({ pattern: ['**/*.md', '!**/_*.md'], base });

const akce = defineCollection({
  loader: md('./src/content/akce'),
  schema: ({ image }) =>
    z
      .object({
        title: z.string().min(2),
        slug: z.string().regex(/^[a-z0-9-]+$/).optional(),
        date: z.coerce.date(),
        /** Poslední den u vícedenních akcí (např. Knihobudka 5.–8. 9.). */
        dateEnd: z.coerce.date().optional(),
        timeStart: cas.optional(),
        timeEnd: cas.optional(),
        rocnik: rocnikRef.nullable(),
        typ: z.enum(['festival', 'celorocni', 'kafe-a-kniha']),
        mesto: reference('mesta'),
        format: reference('formaty').optional(),
        misto: z.object({
          nazev: z.string(),
          adresa: z.string().optional(),
          mapa: odkaz.optional(),
        }),
        /** Rubrika „Pro koho“. Povinná u nadcházejících akcí (hlídá src/lib/kontrola.ts). */
        proKoho: z.string().min(3).optional(),
        registrace: z
          .object({
            url: odkaz.optional(),
            kapacita: z.string().optional(),
            vyprodano: z.boolean().default(false),
          })
          .optional(),
        poznamka: z.string().optional(),
        /** Vstupné, pokud akce není zdarma (např. "symbolické 50 Kč"). */
        vstupne: z.string().optional(),
        /**
         * Akce je vhodná pro děti. Výslovně true/false; když chybí, je údaj neznámý
         * (v filtru „Pro děti“ se akce neukáže). Povinné u nadcházejících akcí.
         */
        proDeti: z.boolean().optional(),
        /** Akce pro dospělé (smí se u ní zmínit pivní partner). */
        proDospele: z.boolean().default(false),
        zruseno: z.boolean().default(false),
        cover: image().optional(),
        coverAlt: z.string().optional(),
        /** 'contain' pro plakáty, aby se neořízl text. */
        coverFit: z.enum(['cover', 'contain']).default('cover'),
        galerie: z
          .array(z.object({ src: image(), alt: z.string() }))
          .max(12, 'Galerie akce má mít nejvýš 12 fotek.')
          .default([]),
        /** Autor fotek v galerii (zobrazí se jako „Foto: …“ pod nadpisem Fotky). */
        fotoAutor: z.string().optional(),
      })
      .refine((a) => !a.dateEnd || a.dateEnd >= a.date, {
        message: 'dateEnd musí být stejné nebo pozdější než date.',
        path: ['dateEnd'],
      })
      .refine((a) => a.typ !== 'festival' || a.rocnik !== null, {
        message: 'Festivalová akce musí mít vyplněný rocnik.',
        path: ['rocnik'],
      })
      .refine((a) => !a.cover || !!a.coverAlt, {
        message: 'K cover fotce doplňte coverAlt (popis pro nevidomé).',
        path: ['coverAlt'],
      }),
});

const rocniky = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/rocniky' }),
  schema: ({ image }) =>
    z.object({
      cislo: z.number().int().positive(),
      rok: z.number().int().min(2024),
      od: z.coerce.date().optional(),
      do: z.coerce.date().optional(),
      barva: hex,
      nazevBarvy: z.string(),
      mesta: z.array(reference('mesta')).default([]),
      /** Města, která v daném roce byla, ale nemají vlastní soubor (jen zmínka v archivu). */
      dalsiMesta: z.array(z.string()).default([]),
      perex: z.string(),
      fotky: z.array(z.object({ src: image(), alt: z.string() })).max(20).default([]),
      /** Partneři ročníku podle plakátů (u minulých ročníků; aktuální jsou v partneri.yaml). */
      partneri: z.array(z.object({ nazev: z.string(), url: z.url().optional() })).default([]),
      /** Plakáty ke stažení: soubor v public/plakaty/<rok>/. */
      plakaty: z.array(z.object({ nazev: z.string(), soubor: z.string() })).default([]),
    }),
});

const mesta = defineCollection({
  loader: md('./src/content/mesta'),
  schema: z.object({
    nazev: z.string(),
    stat: z.string().default('Česko'),
    odRoku: z.number().int().min(2024),
    /** Jen aktivní města mají vlastní podstránku /mesta/<slug>/. */
    aktivni: z.boolean(),
    perex: z.string(),
    partner: z.object({ nazev: z.string(), url: odkaz.optional() }).optional(),
    tym: z.string().optional(),
    site: z
      .object({
        instagram: odkaz.optional(),
        facebook: odkaz.optional(),
        web: odkaz.optional(),
      })
      .default({}),
    kontakt: z.string().optional(),
  }),
});

const formaty = defineCollection({
  loader: md('./src/content/formaty'),
  schema: z.object({
    nazev: z.string(),
    /** Podtitul z katalogu akcí (v závorce za názvem). */
    podtitul: z.string().optional(),
    /** Jednou větou, co to je. */
    perex: z.string(),
    kapacita: z.string().optional(),
    delka: z.string().optional(),
    cilovaSkupina: z.string().optional(),
    organizatori: z.string().optional(),
    poradi: z.number().default(100),
  }),
});

const dobrovolnici = defineCollection({
  loader: md('./src/content/dobrovolnici'),
  schema: ({ image }) =>
    z.object({
      jmeno: z.string(),
      popis: z.string(),
      citat: z.string().optional(),
      foto: image().optional(),
      poradi: z.number().default(100),
    }),
});

const partneri = defineCollection({
  loader: file('./src/content/partneri/partneri.yaml'),
  schema: ({ image }) =>
    z.object({
      nazev: z.string(),
      url: odkaz.optional(),
      popis: z.string().optional(),
      logo: image().optional(),
      poradi: z.number().default(100),
      /** Pivní/alkoholové značky: neukazovat na úvodu ani u dětských akcí. */
      proDospele: z.boolean().default(false),
      /** true = není partner, ale poděkování (jen text v sekci „Děkujeme také“). */
      podekovani: z.boolean().default(false),
    }),
});

const media = defineCollection({
  loader: file('./src/content/media/media.yaml'),
  schema: z.object({
    datum: z.coerce.date(),
    medium: z.string(),
    autor: z.string().optional(),
    titulek: z.string(),
    url: odkaz,
    shrnuti: z.string().optional(),
  }),
});

const stranky = defineCollection({
  loader: md('./src/content/stranky'),
  schema: ({ image }) => z.object({
    title: z.string(),
    description: z.string(),
    /** Velká čísla (úvod, Přidejte se, Pro média). */
    cisla: z
      .array(z.object({ hodnota: z.string(), popis: z.string() }))
      .default([]),
    /** Bloky argumentů (Přidejte se: Pro město / Pro podniky / Pro partnery). */
    bloky: z.array(z.object({ nadpis: z.string(), text: z.string() })).default([]),
    /** Čtupomínkové předměty a podobné seznamy. */
    polozky: z
      .array(
        z.object({
          nazev: z.string(),
          text: z.string(),
          cena: z.string().optional(),
          kde: z.string().optional(),
          /** Bez stavu se štítek nezobrazí. */
          stav: z.enum(['v-prodeji', 'pripravujeme', 'na-akcich', 'neprodava-se']).optional(),
          foto: image().optional(),
          fotoAlt: z.string().optional(),
        }).refine((p) => !p.foto || !!p.fotoAlt, { message: 'K fotce předmětu doplňte fotoAlt (popis pro nevidomé).', path: ['fotoAlt'] }),
      )
      .default([]),
  }),
});

/**
 * Archiv newsletterů. Vydání ukládá Apps Script newsletteru jako soubory archiv/<RRRR-MM>.json
 * do repa ctu-ve-meste/newsletter; web si je stáhne při buildu. Když stažení selže
 * (bez internetu, limit GitHubu), archiv je prostě prázdný a build projde.
 */
const NEWSLETTER_ARCHIV = 'ctu-ve-meste/newsletter';
const newsletter = defineCollection({
  loader: {
    name: 'newsletter-archiv',
    load: async ({ store, parseData, logger }) => {
      try {
        // Pro místní zkoušku bez internetu: NEWSLETTER_ARCHIV_DIR=/cesta/ke/složce s <RRRR-MM>.json
        const mistni = process.env.NEWSLETTER_ARCHIV_DIR;
        if (mistni) {
          const { readdir, readFile } = await import('node:fs/promises');
          store.clear();
          for (const n of (await readdir(mistni)).filter((x) => /^\d{4}-\d{2}\.json$/.test(x))) {
            const id = n.replace('.json', '');
            store.set({ id, data: await parseData({ id, data: JSON.parse(await readFile(`${mistni}/${n}`, 'utf8')) }) });
          }
          return;
        }
        const hlavicky = {
          'User-Agent': 'ctuvemeste-web',
          Accept: 'application/vnd.github+json',
          ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
        };
        const res = await fetch(`https://api.github.com/repos/${NEWSLETTER_ARCHIV}/contents/archiv`, { headers: hlavicky });
        if (res.status === 404) return store.clear();
        if (!res.ok) throw new Error(`GitHub vrátil ${res.status}`);
        const soubory = ((await res.json()) as { name: string; download_url: string }[]).filter((f) =>
          /^\d{4}-\d{2}\.json$/.test(f.name),
        );
        store.clear();
        for (const f of soubory) {
          const raw = await fetch(f.download_url);
          if (!raw.ok) throw new Error(`${f.name}: ${raw.status}`);
          const data = await parseData({ id: f.name.replace('.json', ''), data: await raw.json() });
          store.set({ id: f.name.replace('.json', ''), data });
        }
      } catch (e) {
        logger.warn(`Archiv newsletterů se nepodařilo stáhnout, pokračuji bez něj: ${e}`);
      }
    },
  },
  schema: z.object({
    mesic: z.string().regex(/^\d{4}-\d{2}$/),
    predmet: z.string().min(2),
    odeslano: z.string(),
    /** Hotové HTML e-mailu (bez odhlašovacího odkazu a bez osobních údajů). */
    html: z.string().min(50),
  }),
});

export const collections = { akce, rocniky, mesta, formaty, dobrovolnici, partneri, media, stranky, newsletter };
