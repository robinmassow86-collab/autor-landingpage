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
      de: "M. Robin schreibt Sci-Fi- und Steampunk-Romane über fremde Himmel, Messingmaschinen und Menschen, die gegen die Zahnräder der Geschichte kämpfen. Die Glashimmel-Trilogie ist bei Amazon erhältlich.",
      en: "M. Robin writes sci-fi and steampunk novels about strange skies, brass machines and people who fight the gears of history. The Glashimmel Trilogy is available on Amazon.",
      es: "M. Robin escribe novelas de ciencia ficción y steampunk sobre cielos extraños, máquinas de latón y personas que luchan contra los engranajes de la historia. La Trilogía Glashimmel está disponible en Amazon.",
    },
    // Autorenfoto (Datei in assets/img/). Leer = Zahnrad-Symbol.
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
   * BÜCHER, gruppiert nach Reihen.
   * Reihe:
   *   name    – je Sprache
   *   amazon  – Link zur ganzen Reihe je Sprache (Button "Ganze Reihe bei Amazon")
   * Pro Buch:
   *   title   – je Sprache
   *   blurb   – Klappentext / Kurzbeschreibung je Sprache ("" = ausgeblendet)
   *   cover   – Dateiname in assets/img/. Solange die Datei fehlt, wird
   *             automatisch ein Platzhalter-Cover angezeigt. Also einfach die
   *             Datei mit genau diesem Namen hochladen (JPG, Format 2:3).
   *   release – Erscheinungstermin je Sprache ("" = ausgeblendet)
   *   amazon  – Kauf-Link je Sprache: de -> amazon.de, en -> amazon.com,
   *             es -> amazon.es (gleiche ASIN). "" = "Erscheint …".
   */
  series: [
    {
      name: {
        de: "Glashimmel-Trilogie",
        en: "Glashimmel Trilogy",
        es: "Trilogía Glashimmel",
      },
      amazon: {
        de: "https://www.amazon.de/dp/B0HQX26BKC",
        en: "https://www.amazon.com/dp/B0HQX26BKC",
        es: "https://www.amazon.es/dp/B0HQX26BKC",
      },
      books: [
        {
          // ASIN B0HQN1CBBJ
          title: { de: "Glashimmel – Band 1", en: "Glashimmel – Book 1", es: "Glashimmel – Libro 1" },
          blurb: { de: "", en: "", es: "" },
          cover: "glashimmel-band1.jpg",
          release: { de: "", en: "", es: "" },
          amazon: {
            de: "https://www.amazon.de/dp/B0HQN1CBBJ",
            en: "https://www.amazon.com/dp/B0HQN1CBBJ",
            es: "https://www.amazon.es/dp/B0HQN1CBBJ",
          },
        },
        {
          // ASIN B0HQPQD2PC
          title: { de: "Glashimmel – Band 2", en: "Glashimmel – Book 2", es: "Glashimmel – Libro 2" },
          blurb: { de: "", en: "", es: "" },
          cover: "glashimmel-band2.jpg",
          release: { de: "", en: "", es: "" },
          amazon: {
            de: "https://www.amazon.de/dp/B0HQPQD2PC",
            en: "https://www.amazon.com/dp/B0HQPQD2PC",
            es: "https://www.amazon.es/dp/B0HQPQD2PC",
          },
        },
        {
          // ASIN B0HQX3WCRM
          title: { de: "Glashimmel – Band 3", en: "Glashimmel – Book 3", es: "Glashimmel – Libro 3" },
          blurb: { de: "", en: "", es: "" },
          cover: "glashimmel-band3.jpg",
          release: { de: "", en: "", es: "" },
          amazon: {
            de: "https://www.amazon.de/dp/B0HQX3WCRM",
            en: "https://www.amazon.com/dp/B0HQX3WCRM",
            es: "https://www.amazon.es/dp/B0HQX3WCRM",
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
