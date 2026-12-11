/**
 * Otázky festivalového kvízu (/kviz/). Všechny odpovědi jsou ověřené proti archivu akcí
 * na tomto webu nebo veřejným článkům. Správná odpověď je vždy první v `moznosti`,
 * stránka možnosti při každé hře zamíchá.
 */
export interface Otazka {
  otazka: string;
  moznosti: [string, string, string, string];
  vysvetleni: string;
  /** Zdroj (nepovinný), ukáže se malým kurzívním písmem. */
  zdroj?: string;
}

export const obtiznosti = {
  pohoda: {
    nazev: 'Pohoda',
    popis: 'Deset otázek pro každého, kdo byl aspoň na jedné akci nebo si prohlédl web.',
    tituly: [
      { od: 0, titul: 'Nováček v davu čtenářů' },
      { od: 5, titul: 'Pravidelný čtenář' },
      { od: 8, titul: 'Čtenář s přehledem' },
      { od: 10, titul: 'Hvězda čtenářů' },
    ],
    otazky: [
      {
        otazka: 'Kterou linkou jel Čtu si v autobusi?',
        moznosti: ['301', '303', '308', '314'],
        vysvetleni: 'Čtenářská jízda z Místku do Frýdku a zpět, 5. září 2024.',
      },
      {
        otazka: 'Kde se v roce 2025 konalo Čtení pod hvězdami?',
        moznosti: ['V Muzeu meteoritů', 'Na zahradě vily', 'Na břehu přehrady', 'V sadech'],
        vysvetleni: 'Čtenáři, knihy a padající hvězdy v Muzeu meteoritů v Místku.',
      },
      {
        otazka: 'Kde se konala první čtuference ČtuX?',
        moznosti: ['V Klubu Stolárna', 'V knihkupectví Kapitola', 'V restauraci Datlovna', 'V Muzeu meteoritů'],
        vysvetleni: 'ČtuX proběhlo 24. ledna 2026 v Klubu Stolárna.',
      },
      {
        otazka: 'Kolik čtenářů vystoupilo na ČtuX, každý s patnáctiminutovým příspěvkem?',
        moznosti: ['Devět', 'Tři', 'Pět', 'Dvanáct'],
        vysvetleni: 'Devět čtenářů, kteří vás měli nadchnout pro čtení.',
      },
      {
        otazka: 'Na kterém místě se v dubnu 2025 četlo a recitovalo Lysé hoře?',
        moznosti: ['Na Modré lávce přes Ostravici', 'Na vrcholu Lysé hory', 'Na hrázi přehrady Olešná', 'U rozhledny v Chlebovicích'],
        vysvetleni: 'Lávka se na chvíli stala mostem mezi lidmi, příběhy a horami.',
      },
      {
        otazka: 'Kolik firem se podle článku televize POLAR těsně před prvním festivalem rozhodlo iniciativu podpořit?',
        moznosti: ['Tři', 'Čtyři', 'Pět', 'Žádná'],
        vysvetleni: 'Přihlásilo se i 30 dobrovolníků a tiskárna nabídla plakáty zdarma.',
        zdroj: 'televize POLAR, 3. 9. 2024',
      },
      {
        otazka: 'Kolik knih se podle Jana Bechera rozdalo při Knihkupectví snů?',
        moznosti: ['Přibližně 2 500', 'Přibližně 1 800', 'Přibližně 2 000', 'Přibližně 3 500'],
        vysvetleni: 'Akce byla plánovaná na týden, skončila po třech dnech.',
        zdroj: 'rozhovor s Janem Becherem, časopis Čtenář, 2025',
      },
      {
        otazka: 'Jak se jmenovala kapela, která měla hrát na afterparty švédské akce Kaffe och en bok v Göteborgu?',
        moznosti: ['Bubbly', 'Little Dragon', 'The Radio Dept.', 'Makthaverskan'],
        vysvetleni: 'Dvě hodiny čtení v kavárně Kaffe Kid a pak živá hudba.',
      },
      {
        otazka: 'U čeho se v Tišnově v září 2026 četlo při akci Čtu z Havla?',
        moznosti: ['U Lavičky Václava Havla', 'U tišnovského nádraží', 'U kašny na náměstí', 'U zámku'],
        vysvetleni: 'Společně jsme si připomněli 90. výročí narození Václava Havla.',
      },
      {
        otazka: 'V které zahradě v Tišnově se v roce 2025 konalo Čtení s výhledem?',
        moznosti: ['Ve Farské zahradě', 'V Botanické zahradě', 'V Zámecké zahradě', 'V Havlově sadu'],
        vysvetleni: 'Tišnov se do festivalu zapojil už ve druhém ročníku.',
      },
    ],
  },
  znalec: {
    nazev: 'Fajnšmekr',
    popis: 'Deset otázek na detaily. Pro ty, kdo čtou i malé písmo v programu.',
    tituly: [
      { od: 0, titul: 'Zvědavý čtenář' },
      { od: 5, titul: 'Stálý host' },
      { od: 8, titul: 'Skoro znalec' },
      { od: 10, titul: 'Festivalový znalec' },
    ],
    otazky: [
      {
        otazka: 'V kolik hodin odjel úplně první autobus akce Čtu si v autobusi 5. září 2024?',
        moznosti: ['9:38', '9:08', '10:08', '11:08'],
        vysvetleni: 'Odjezdy byly v 9:38, 11:08, 16:08 a 17:38.',
      },
      {
        otazka: 'V kolik hodin začala Nedělní chvilka poezie 27. října 2024, kdy městem zněl hlas Vladimíra Holana?',
        moznosti: ['V 11:17', 'V 10:00', 'V 12:12', 'V 9:41'],
        vysvetleni: 'Básně Vladimíra Holana zněly po celém městě.',
      },
      {
        otazka: 'Kterého regionálního spisovatele propagovala obec Staříč v pozvánce na festival?',
        moznosti: ['Václava Vijačku', 'Vojtěcha Martínka', 'Františka Sokola Tůmu', 'Jožu Vochalu'],
        vysvetleni: 'Pozvánka seznamovala spoluobčany s osobou a dílem Václava Vijačky (1901–1981).',
        zdroj: 'pozvánka obce Staříč',
      },
      {
        otazka: 'Které pořadí akcí z let 2024 a 2025 je správně, od nejstarší po nejnovější?',
        moznosti: [
          'Nedělní chvilka poezie, Dopisy z války, Vánoční dárky, Knihkupectví snů',
          'Dopisy z války, Nedělní chvilka poezie, Vánoční dárky, Knihkupectví snů',
          'Nedělní chvilka poezie, Vánoční dárky, Dopisy z války, Knihkupectví snů',
          'Nedělní chvilka poezie, Dopisy z války, Knihkupectví snů, Vánoční dárky',
        ],
        vysvetleni: 'Říjen, listopad a prosinec 2024, pak leden 2025.',
      },
      {
        otazka: 'Kdo byli „švejkologové“ pozvaní na akci Čteme ze Švejka v červnu 2026?',
        moznosti: [
          'Pavel Hruška, Petr Stančík, Vít Vlnas',
          'Pavel Hruška, Jaroslav Rudiš, Vít Vlnas',
          'Petr Hruška, Petr Stančík, Jiří Padevět',
          'Pavel Hruška, Jaroslav Rudiš, Jiří Padevět',
        ],
        vysvetleni: 'Literární historik, spisovatel a historik v hospodě Datlovna.',
      },
      {
        otazka: 'Která čtveřice knihkupectví a antikvariátů se zapojila do Dne čichání ke knihám v prosinci 2024?',
        moznosti: [
          'Kapitola, Knihárium, Jakub, Pod Svícnem',
          'Kapitola, Knihy Dobrovský, Jakub, Pod Svícnem',
          'Kapitola, Knihárium, Levné knihy, Pod Svícnem',
          'Kapitola, Knihárium, Jakub, Luxor',
        ],
        vysvetleni: 'Každá kniha voní trochu jinak.',
      },
      {
        otazka: 'Jakou méně známou knihu Václava Havla nabídla Městská knihovna Tišnov k vypůjčení při akci Čtu Havla?',
        moznosti: ['Pižďuchy', 'Zahradní slavnost', 'Anděl strážný', 'Prosím stručně'],
        vysvetleni: 'Dopisy Olze se četly na místě, k vypůjčení byly i Pižďuchy.',
        zdroj: 'Městská knihovna Tišnov',
      },
      {
        otazka: 'Který historik měl podle Jana Bechera přednášet na akci Šalom Šabat v roce 2025?',
        moznosti: ['Daniel Baránek', 'Petr Brod', 'Michal Frankl', 'Pavel Kocman'],
        vysvetleni: 'Přednáška o historii Židů na Frýdecko-Místecku u bývalé synagogy.',
        zdroj: 'časopis Čtenář, 2025',
      },
      {
        otazka: 'Jak Jan Becher v létě 2025 popsal plánovanou akci Čtu si na Riviéře?',
        moznosti: [
          'Písek na chodnících, lehátka a slunečníky na sídlišti',
          'Čtení na nafukovacích lehátkách v bazénu',
          'Čtení na dekách podél Ostravice',
          'Letní kino s promítáním moře',
        ],
        vysvetleni: 'Plán počítal s tím, že lidé přijdou s knihou, v plavkách a s ručníkem.',
        zdroj: 'časopis Čtenář, 2025',
      },
      {
        otazka: 'Co se v září 2026 symbolicky vrátilo na fasádu bývalého místeckého sirotčince?',
        moznosti: ['Reliéf Krista', 'Znak města Místku', 'Sluneční hodiny', 'Socha svatého Josefa'],
        vysvetleni: 'Reliéf, který budovu zdobil do poloviny 80. let, byl promítnut videomappingem.',
      },
    ],
  },
} satisfies Record<string, { nazev: string; popis: string; tituly: { od: number; titul: string }[]; otazky: Otazka[] }>;
