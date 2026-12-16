/*
 * ============================================================================
 *  ZENTRALE KONFIGURATION DER AUTOREN-LANDINGPAGE
 * ============================================================================
 *  Nur diese Datei musst du anpassen. Alle Seiten (DE/EN/ES, Impressum,
 *  Datenschutz) lesen ihre Daten von hier. Sie wird bei jedem Seitenaufruf
 *  frisch geladen; nach dem Speichern dauert es bei GitHub Pages ca. 1–10 Min.
 *
 *  Regeln:
 *   - Texte stehen in Anführungszeichen "…". Ein Anführungszeichen im Text
 *     schreibst du als \"  (z. B. "Der \"Kessel\" brennt").
 *   - Nach jedem Eintrag ein Komma.
 *   - Leerer Text "" bedeutet: nicht vorhanden -> wird einfach nicht angezeigt.
 *     Fehlt ein Amazon-Link, zeigt die Seite "Erscheint …" statt eines Buttons.
 *   - Für EN/ES leer gelassene Texte zeigen automatisch den deutschen Text.
 *   - Amazon-Links bitte ohne Tracking-Anhang: https://www.amazon.de/dp/ASIN
 * ============================================================================
 */
window.SITE_CONFIG = {
  // Gelbes Hinweisband "Beispielwerte" oben auf jeder Seite (true/false).
  showExampleNotice: false,

  // Öffentliche Adresse der Seite (ohne / am Ende).
  siteUrl: "https://robinmassow86-collab.github.io/autor-landingpage",

  author: {
    // Anzeigename / Pseudonym, so wie er auf den Büchern steht.
    name: "M. Robin",
    // Kurzer Slogan unter dem Namen.
    tagline: {
      de: "Steampunk trifft Sternenstaub",
      en: "Where steam meets stardust",
      es: "Donde el vapor se encuentra con el polvo de estrellas",
    },
    // Über den Autor (1–3 Sätze).
    bio: {
      de: "M. Robin schreibt Sci-Fi- und Steampunk-Romane über fremde Himmel, Messingmaschinen und Menschen, die gegen die Zahnräder der Geschichte kämpfen. Die Reihen „Glashimmel“ und „Kino“ sind bei Amazon erhältlich.",
      en: "M. Robin writes sci-fi and steampunk novels about strange skies, brass machines and people who fight the gears of history. The Glass Sky and Kino series are available on Amazon.",
      es: "M. Robin escribe novelas de ciencia ficción y steampunk sobre cielos extraños, máquinas de latón y personas que luchan contra los engranajes de la historia. Las series Cielo de Cristal y Kino están disponibles en Amazon.",
    },
    // Autorenfoto (Datei in assets/img/, z. B. "autor.jpg"). Leer = Zahnrad-Symbol.
    photo: "",
  },

  // Social-Media-Links. Leer lassen, was du nicht nutzt.
  social: {
    instagram: "",
    x: "",
    bluesky: "",
    // Amazon-Autorenseite (alle Bücher)
    amazonAuthorPage: "https://www.amazon.es/stores/Robin-Massow/author/B0HQXSLZYM/allbooks",
  },

  // true, sobald deine Amazon-Links Partner-/Affiliate-Links sind
  // (zeigt dann den Pflichthinweis "Als Amazon-Partner verdiene ich …").
  amazonAffiliate: false,

  /*
   * BÜCHER, gruppiert nach Reihen. Reihenfolge hier = Reihenfolge auf der Seite.
   *
   * Reihe:
   *   id          – kurzer Name ohne Leerzeichen (Sprungmarke #series-ID)
   *   name        – Reihenname je Sprache
   *   genre       – Genre-Zeile je Sprache ("" = ausgeblendet)
   *   description – kurzer Text zur Reihe je Sprache ("" = ausgeblendet)
   *   cover       – Reihenbild, Dateiname in assets/covers/ (je Sprache möglich)
   *   amazon      – Link zur ganzen Reihe je Sprache ("" = kein Button in dieser Sprache)
   * Pro Buch:
   *   title / subtitle – je Sprache (subtitle "" = ausgeblendet)
   *   blurb   – Klappentext / Kurzbeschreibung je Sprache ("" = ausgeblendet)
   *   cover   – Dateiname in assets/covers/ je Sprache, z. B. "glashimmel-band1-en.jpg"
   *             (JPG, 800 px breit). Leer für EN/ES = deutsches Cover.
   *             Fehlt die Datei noch, erscheint automatisch ein Platzhalter-Cover.
   *   release – Erscheinungstermin je Sprache ("" = ausgeblendet)
   *   amazon  – Kauf-Link der Ausgabe in dieser Sprache (eigene ASIN je Sprache).
   *             "" = Ausgabe noch nicht da: Die Seite zeigt "Erscheint <release>"
   *             und auf EN/ES zusätzlich den Button zur deutschen Ausgabe.
   * Leer gelassene EN/ES-Texte zeigen automatisch den deutschen Text
   * (Links nicht: dort gilt nur der Link der jeweiligen Sprache).
   */
  series: [
    {
      id: "glashimmel",
      name: { de: "Glashimmel-Trilogie", en: "Glass Sky Trilogy", es: "Trilogía Cielo de Cristal" },
      genre: { de: "Science-Fiction / Steampunk", en: "Science fiction / Steampunk", es: "Ciencia ficción / Steampunk" },
      description: { de: "", en: "", es: "" },
      // Reihenbild: vorerst Band 1 der jeweiligen Sprache
      cover: { de: "glashimmel-band1-de.jpg", en: "glashimmel-band1-en.jpg", es: "glashimmel-band1-es.jpg" },
      amazon: {
        de: "https://www.amazon.de/dp/B0HQX26BKC",
        en: "", // Reihen-Link der englischen Ausgabe, sobald vorhanden
        es: "", // Reihen-Link der spanischen Ausgabe, sobald vorhanden
      },
      books: [
        {
          // Band 1 – ASIN DE B0HQN1CBBJ
          title: { de: "Die gestohlene Frucht", en: "The Stolen Fruit", es: "La fruta robada" },
          subtitle: { de: "Glashimmel – Band 1", en: "Glass Sky – Book 1", es: "Cielo de Cristal – Libro 1" },
          blurb: { de: "", en: "", es: "" },
          cover: { de: "glashimmel-band1-de.jpg", en: "glashimmel-band1-en.jpg", es: "glashimmel-band1-es.jpg" },
          release: { de: "", en: "", es: "" },
          amazon: {
            de: "https://www.amazon.de/dp/B0HQN1CBBJ",
            en: "https://www.amazon.es/dp/B0HRV674WR", // englische Ausgabe (ASIN B0HRV674WR)
            es: "https://www.amazon.es/dp/B0HSRQCB86", // spanische Ausgabe (ASIN B0HSRQCB86)
          },
        },
        {
          // Band 2 – ASIN DE B0HQPQD2PC
          title: { de: "Das Erwachen der Urgewalten", en: "The Awakening of the Primal Forces", es: "El despertar de las fuerzas primigenias" },
          subtitle: { de: "Glashimmel – Band 2", en: "Glass Sky – Book 2", es: "Cielo de Cristal – Libro 2" },
          blurb: { de: "", en: "", es: "" },
          cover: { de: "glashimmel-band2-de.jpg", en: "glashimmel-band2-en.jpg", es: "glashimmel-band2-es.jpg" },
          release: { de: "", en: "", es: "" },
          amazon: {
            de: "https://www.amazon.de/dp/B0HQPQD2PC",
            en: "https://www.amazon.es/dp/B0HRV1V7B9", // englische Ausgabe (ASIN B0HRV1V7B9)
            es: "https://www.amazon.es/dp/B0H6R5VN3H", // spanische Ausgabe (ASIN B0H6R5VN3H)
          },
        },
        {
          // Band 3 – ASIN DE B0HQX3WCRM
          title: { de: "Der 1.000-Jahre-Atemzug", en: "The 1,000-Year Breath", es: "El aliento de los mil años" },
          subtitle: { de: "Glashimmel – Band 3", en: "Glass Sky – Book 3", es: "Cielo de Cristal – Libro 3" },
          blurb: { de: "", en: "", es: "" },
          cover: { de: "glashimmel-band3-de.jpg", en: "glashimmel-band3-en.jpg", es: "glashimmel-band3-es.jpg" },
          release: { de: "", en: "", es: "" },
          amazon: {
            de: "https://www.amazon.de/dp/B0HQX3WCRM",
            en: "https://www.amazon.es/dp/B0HSNW2XMR", // englische Ausgabe (ASIN B0HSNW2XMR)
            es: "https://www.amazon.es/dp/B0H3MB1GGB", // spanische Ausgabe (ASIN B0H3MB1GGB)
          },
        },
      ],
    },
    {
      id: "kino",
      name: { de: "Kino-Reihe", en: "Kino Series", es: "Serie Kino" },
      genre: { de: "Steampunk / Urban Fantasy", en: "Steampunk / Urban fantasy", es: "Steampunk / Fantasía urbana" },
      description: { de: "", en: "", es: "" },
      // Reihenbild: vorerst Band 1 (EN/ES leer = deutsches Cover)
      cover: { de: "kino-band1-de.jpg", en: "", es: "" },
      // Reihen-Link bei Amazon, sobald vorhanden (z. B. https://www.amazon.de/dp/ASIN)
      amazon: { de: "", en: "", es: "" },
      books: [
        {
          // Band 1 – ASIN B0HV877KX6
          title: { de: "Der Einbruch ins Schrottkino", en: "", es: "" }, // EN/ES-Titel 2028 nachtragen (leer = deutscher Titel)
          subtitle: { de: "Kino – Band I", en: "Kino – Book I", es: "Kino – Libro I" },
          blurb: { de: "", en: "", es: "" },
          cover: { de: "kino-band1-de.jpg", en: "", es: "" }, // EN/ES-Cover: kino-band1-en.jpg / -es.jpg (leer = deutsches Cover)
          release: { de: "", en: "2028", es: "2028" },
          amazon: {
            de: "https://www.amazon.de/dp/B0HV877KX6",
            en: "", // englische Ausgabe erscheint 2028 – Link hier eintragen
            es: "", // spanische Ausgabe erscheint 2028 – Link hier eintragen
          },
        },
        {
          // Band 2 – ASIN B0HTKFNYBJ
          title: { de: "Die zwei Seiten der Stadt", en: "", es: "" }, // EN/ES-Titel 2028 nachtragen (leer = deutscher Titel)
          subtitle: { de: "Kino – Band II", en: "Kino – Book II", es: "Kino – Libro II" },
          blurb: { de: "", en: "", es: "" },
          cover: { de: "kino-band2-de.jpg", en: "", es: "" }, // EN/ES-Cover: kino-band2-en.jpg / -es.jpg (leer = deutsches Cover)
          release: { de: "", en: "2028", es: "2028" },
          amazon: {
            de: "https://www.amazon.de/dp/B0HTKFNYBJ",
            en: "", // englische Ausgabe erscheint 2028 – Link hier eintragen
            es: "", // spanische Ausgabe erscheint 2028 – Link hier eintragen
          },
        },
        {
          // Band 3 – ASIN B0HVFPH37K
          title: { de: "Das Tribunal der drei Linsen", en: "", es: "" }, // EN/ES-Titel 2028 nachtragen (leer = deutscher Titel)
          subtitle: { de: "Kino – Band III", en: "Kino – Book III", es: "Kino – Libro III" },
          blurb: { de: "", en: "", es: "" },
          cover: { de: "kino-band3-de.jpg", en: "", es: "" }, // EN/ES-Cover: kino-band3-en.jpg / -es.jpg (leer = deutsches Cover)
          release: { de: "", en: "2028", es: "2028" },
          amazon: {
            de: "https://www.amazon.de/dp/B0HVFPH37K",
            en: "", // englische Ausgabe erscheint 2028 – Link hier eintragen
            es: "", // spanische Ausgabe erscheint 2028 – Link hier eintragen
          },
        },
      ],
    },
  ],

  /*
   * NEWSLETTER / KOSTENLOSE LESEPROBE
   * provider: "brevo", "mailerlite" oder "none" (Formular ausgeblendet,
   *           stattdessen Hinweis "bald verfügbar").
   *
   * So findest du die Formular-Adresse (formAction):
   *  Brevo:      Kontakte -> Formulare -> Formular anlegen (Double-Opt-in!)
   *              -> "Teilen" -> HTML-Code. Darin steht
   *              <form ... action="https://XXXX.sibforms.com/serve/XXXX">.
   *              Diese Adresse hier eintragen.
   *  MailerLite: Formulare -> Eingebettetes Formular -> HTML-Code. Darin steht
   *              action="https://assets.mailerlite.com/jsonp/KONTO-ID/forms/FORMULAR-ID/subscribe".
   *              Diese Adresse hier eintragen.
   * Pro Sprache kann ein eigenes Formular (eigene Liste) eingetragen werden.
   * Die Leseprobe selbst verschickt Brevo/MailerLite in der Bestätigungs-Mail.
   */
  newsletter: {
    provider: "none",
    formAction: {
      de: "https://XXXX.sibforms.com/serve/BEISPIEL-DE",
      en: "https://XXXX.sibforms.com/serve/BEISPIEL-EN",
      es: "https://XXXX.sibforms.com/serve/BEISPIEL-ES",
    },
    // Optional: Direkter Download-Link zur Leseprobe. Leer = nur per Newsletter.
    directSampleUrl: "",
  },

  /*
   * IMPRESSUM (Pflicht in Deutschland, § 5 DDG) – echte, ladungsfähige Anschrift.
   * Postfach reicht nicht. Alternativ eine Impressums-/Adress-Service-Anschrift.
   */
  legal: {
    fullName: "Robin Massow",
    street: "Musterstraße 1",
    zipCity: "12345 Musterstadt",
    country: "Deutschland",
    email: "kontakt@example.com",
    phone: "", // optional
    // Verantwortlich für Inhalte nach § 18 Abs. 2 MStV (meist du selbst).
    responsible: "Robin Massow, Anschrift wie oben",
    // Stand der Datenschutzerklärung.
    privacyDate: "Dezember 2026",
  },
};
