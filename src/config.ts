/**
 * Hlavní nastavení webu. Většina změn během roku je v src/content/,
 * tady jsou jen věci, které platí pro celý web.
 */
export const config = {
  nazev: 'Čtu ve městě',
  podtitul: 'Opravdu čtenářský festival',
  popis:
    'Čtenářský festival ve Frýdku-Místku, kde hvězdami jsou čtenáři. Sedni si, čti, buď vidět.',

  /**
   * Aktuální ročník. Určuje barvu akcentu celého webu, štítek v logu
   * a co se ukazuje na stránce Program. Na nový ročník změňte jen tento řádek
   * (a založte src/content/rocniky/<rok>.yaml).
   */
  aktualniRocnik: 2027,

  /**
   * Kafe&kniha v menu a patičce. Od 11. 12. 2026 skryto (v lednu 2027 se nekoná);
   * stránka /kafe-a-kniha/ zůstává dostupná jen přímým odkazem. Až se Kafe&kniha vrátí, nastavte true.
   */
  kafeAKniha: false,

  /**
   * Logo v záhlaví na desktopu: 'rozsirene' (čtu + opravdu čtenářský festival,
   * po scrollu se zmenší na „čtu“) nebo 'zakladni' (jen „čtu“). Na mobilu vždy „čtu“.
   * Obě varianty jsou k porovnání na /styleguide/.
   */
  logoZahlavi: 'zakladni' as 'rozsirene' | 'zakladni',

  /**
   * Hlavní kontaktní e-mail webu. Doporučeno založit v Google Workspace obecnou adresu
   * (např. skupinu info@ctuvemeste.cz) a pak ji nastavit tady – změní se na celém webu.
   */
  email: 'tobias.otta@ctuvemeste.cz',
  /** Kontakt pro ruční přihlášení k newsletteru (dokud neběží formulář přes Apps Script). */
  emailNewsletter: 'tobias.otta@ctuvemeste.cz',
  spolek: {
    nazev: 'Čtu ve městě, z.s.',
    ico: '22293752',
    ulice: 'Hlavní třída 107',
    psc: '738 01',
    mesto: 'Frýdek-Místek',
    /** Bankovní účet pro dary (z plakátu Čteme ze Švejka 2026). */
    ucet: '6754743369/0800',
    iban: 'CZ0408000000006754743369',
  },
  site: {
    instagram: 'https://www.instagram.com/ctuvemeste_cz/',
    facebook: 'https://www.facebook.com/ctuvemeste/',
    facebookSkupina: 'https://www.facebook.com/groups/1564955134087653',
    aplikace: 'https://play.google.com/store/apps/details?id=cz.ctuvemeste.app',
  },

  /** Google formuláře (přihláška města). Prázdný řetězec = odkaz se nezobrazí. */
  formulare: {
    mesto: 'https://docs.google.com/forms/d/e/1FAIpQLSd22TY-CwDx0GZXjxBI630nWasfCgHbIATHS6d_bcK1DzrYZw/viewform',
  },

  /** URL Google Apps Script web appu. Nastavuje se v .env (PUBLIC_APPS_SCRIPT_URL). */
  appsScriptUrl: import.meta.env.PUBLIC_APPS_SCRIPT_URL ?? '',
  /** Veřejný klíč Cloudflare Turnstile (CAPTCHA u přihlášení k newsletteru). Prázdný = bez CAPTCHY. */
  turnstileSiteKey: import.meta.env.PUBLIC_TURNSTILE_SITEKEY ?? '',

  /**
   * Analytika: GoatCounter (anonymní statistiky bez cookies). Web nesmí nastavovat cookies.
   * Možnosti: null | { typ: 'goatcounter', kod: 'nazev' } | { typ: 'cloudflare', token: '...' }
   * Google Analytics by vyžadoval lištu se souhlasem (Consent Mode).
   */
  analytika: { typ: 'goatcounter', kod: 'ctuvemeste' } as
    | null
    | { typ: 'goatcounter'; kod: string }
    | { typ: 'cloudflare'; token: string },
} as const;

/** Od kdy je kvíz vidět v menu a v patičce (datum v Praze). Web se každé ráno sestavuje znovu, takže se odkaz objeví sám. */
export const kvizOd = '2027-01-01';
const dnesPraha = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Prague' }).format(new Date());
export const kvizViditelny = dnesPraha >= kvizOd;

/** Hlavní navigace (max. 7 položek + tlačítko Podpořte nás; Kvíz se přidá sám od data `kvizOd`). */
const navigaceZaklad = [
  { href: '/program/', text: 'Program' },
  { href: '/akce/', text: 'Akce' },
  { href: '/mesta/', text: 'Města' },
  { href: '/pridejte-se/', text: 'Přidejte se' },
  { href: '/kdo-jsme/', text: 'O nás' },
  { href: '/kontakt/', text: 'Kontakt' },
] as const;

export const navigace = kvizViditelny
  ? [...navigaceZaklad.slice(0, 2), { href: '/kviz/', text: 'Kvíz' } as const, ...navigaceZaklad.slice(2)]
  : [...navigaceZaklad];

export const navigaceTlacitko = { href: '/podporte-nas/', text: 'Podpořte nás' } as const;

/** Odkazy v patičce. */
export const paticka = [
  {
    nadpis: 'Festival',
    odkazy: [
      { href: '/program/', text: 'Program' },
      { href: '/akce/', text: 'Všechny akce' },
      { href: '/rocniky/', text: 'Ročníky' },
      { href: '/kafe-a-kniha/', text: 'Kafe&kniha', skryteBezKafe: true },
      { href: '/formaty/', text: 'Naše formáty' },
      { href: '/kviz/', text: 'Kvíz', skryteBezKvizu: true },
      { href: '/aplikace/', text: 'Aplikace' },
    ],
  },
  {
    nadpis: 'Spolek',
    odkazy: [
      { href: '/kdo-jsme/', text: 'O nás' },
      { href: '/manifest/', text: 'Manifest' },
      { href: '/partneri/', text: 'Partneři' },
      { href: '/podporte-nas/', text: 'Podpořte nás' },
      { href: '/pro-media/', text: 'Pro média' },
    ],
  },
  {
    nadpis: 'Zapojte se',
    odkazy: [
      { href: '/pridejte-se/', text: 'Přidejte se' },
      { href: '/mesta/', text: 'Města' },
      { href: '/newsletter/', text: 'Newsletter' },
      { href: '/kontakt/', text: 'Kontakt' },
      { href: '/ochrana-osobnich-udaju/', text: 'Ochrana osobních údajů' },
    ],
  },
] as const;
