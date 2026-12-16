/*
 * ============================================================================
 *  ZENTRALE KONFIGURATION DER AUTOREN-LANDINGPAGE
 * ============================================================================
 *  Nur diese Datei musst du anpassen. Alle Seiten (DE/EN/ES, Impressum,
 *  Datenschutz) lesen ihre Daten von hier.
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
      en: "M. Robin writes sci-fi and steampunk novels about strange skies, brass machines and people who fight the gears of history. The Glashimmel and Kino series are available on Amazon.",
      es: "M. Robin escribe novelas de ciencia ficción y steampunk sobre cielos extraños, máquinas de latón y personas que luchan contra los engranajes de la historia. Las series Glashimmel y Kino están disponibles en Amazon.",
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
   *   cover       – Reihen-Cover, Dateiname in assets/covers/
   *   amazon      – Link zur ganzen Reihe je Sprache ("" = kein Button in dieser Sprache)
   * Pro Buch:
   *   title / subtitle – je Sprache (subtitle "" = ausgeblendet)
   *   blurb   – Klappentext / Kurzbeschreibung je Sprache ("" = ausgeblendet)
   *   cover   – Dateiname in assets/covers/ (JPG, Format 2:3, z. B. 800x1200).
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
      name: { de: "Glashimmel-Trilogie", en: "Glashimmel Trilogy", es: "Trilogía Glashimmel" },
      genre: { de: "Science-Fiction / Steampunk", en: "Science fiction / Steampunk", es: "Ciencia ficción / Steampunk" },
      description: { de: "", en: "", es: "" },
      cover: "glashimmel-reihe.jpg",
      amazon: {
        de: "https://www.amazon.de/dp/B0HQX26BKC",
        en: "", // Reihen-Link der englischen Ausgabe, sobald vorhanden
        es: "", // Reihen-Link der spanischen Ausgabe, sobald vorhanden
      },
      books: [
        {
          // Band 1 – ASIN DE B0HQN1CBBJ
          title: { de: "Glashimmel – Band 1", en: "Glashimmel – Book 1", es: "Glashimmel – Libro 1" },
          subtitle: { de: "", en: "", es: "" },
          blurb: { de: "", en: "", es: "" },
          cover: "glashimmel-band1.jpg",
          release: { de: "", en: "", es: "" },
          amazon: {
            de: "https://www.amazon.de/dp/B0HQN1CBBJ",
            en: "https://www.amazon.es/dp/B0HRV674WR", // englische Ausgabe (ASIN B0HRV674WR)
            es: "https://www.amazon.es/dp/B0HSRQCB86", // spanische Ausgabe (ASIN B0HSRQCB86)
          },
        },
        {
          // Band 2 – ASIN DE B0HQPQD2PC
          title: { de: "Glashimmel – Band 2", en: "Glashimmel – Book 2", es: "Glashimmel – Libro 2" },
          subtitle: { de: "", en: "", es: "" },
          blurb: { de: "", en: "", es: "" },
          cover: "glashimmel-band2.jpg",
          release: { de: "", en: "", es: "" },
          amazon: {
            de: "https://www.amazon.de/dp/B0HQPQD2PC",
            en: "https://www.amazon.es/dp/B0HRV1V7B9", // englische Ausgabe (ASIN B0HRV1V7B9)
            es: "https://www.amazon.es/dp/B0H6R5VN3H", // spanische Ausgabe (ASIN B0H6R5VN3H)
          },
        },
        {
          // Band 3 – ASIN DE B0HQX3WCRM
          title: { de: "Glashimmel – Band 3", en: "Glashimmel – Book 3", es: "Glashimmel – Libro 3" },
          subtitle: { de: "", en: "", es: "" },
          blurb: { de: "", en: "", es: "" },
          cover: "glashimmel-band3.jpg",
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
      cover: "kino-reihe.jpg",
      // Reihen-Link bei Amazon, sobald vorhanden (z. B. https://www.amazon.de/dp/ASIN)
      amazon: { de: "", en: "", es: "" },
      books: [
        {
          // Band 1 – ASIN B0HV877KX6
          title: { de: "Kino – Band 1", en: "Kino – Book 1", es: "Kino – Libro 1" },
          subtitle: { de: "", en: "", es: "" },
          blurb: { de: "", en: "", es: "" },
          cover: "kino-band1.jpg",
          release: { de: "", en: "2028", es: "2028" },
          amazon: {
            de: "https://www.amazon.de/dp/B0HV877KX6",
            en: "", // englische Ausgabe erscheint 2028 – Link hier eintragen
            es: "", // spanische Ausgabe erscheint 2028 – Link hier eintragen
          },
        },
        {
          // Band 2 – ASIN B0HTKFNYBJ
          title: { de: "Kino – Band 2", en: "Kino – Book 2", es: "Kino – Libro 2" },
          subtitle: { de: "", en: "", es: "" },
          blurb: { de: "", en: "", es: "" },
          cover: "kino-band2.jpg",
          release: { de: "", en: "2028", es: "2028" },
          amazon: {
            de: "https://www.amazon.de/dp/B0HTKFNYBJ",
            en: "", // englische Ausgabe erscheint 2028 – Link hier eintragen
            es: "", // spanische Ausgabe erscheint 2028 – Link hier eintragen
          },
        },
        {
          // Band 3 – ASIN B0HVFPH37K
          title: { de: "Kino – Band 3", en: "Kino – Book 3", es: "Kino – Libro 3" },
          subtitle: { de: "", en: "", es: "" },
          blurb: { de: "", en: "", es: "" },
          cover: "kino-band3.jpg",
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
