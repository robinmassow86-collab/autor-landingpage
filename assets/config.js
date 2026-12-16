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
 *   - Nach jedem Eintrag ein Komma, außer beim letzten in einer Liste.
 *   - Leerer Text "" bedeutet: nicht vorhanden. Bei Amazon-Links zeigt die
 *     Seite dann automatisch "Erscheint …" statt eines Kauf-Buttons.
 *   - Wenn alles echt eingetragen ist: showExampleNotice auf false setzen.
 * ============================================================================
 */
window.SITE_CONFIG = {
  // Gelbes Hinweisband "Beispielwerte" oben auf jeder Seite (true/false).
  showExampleNotice: true,

  // Öffentliche Adresse der Seite (ohne / am Ende). Wird für Links zwischen
  // den Sprachen genutzt. Beispiel GitHub Pages: https://NUTZERNAME.github.io/REPONAME
  siteUrl: "https://robinmassow86-collab.github.io/buch-marketing-agent",

  author: {
    // Dein Autorenname / Pseudonym, so wie er auf den Büchern steht.
    name: "R. M. Ashcroft",
    // Kurzer Slogan unter dem Namen.
    tagline: {
      de: "Steampunk trifft Sternenstaub",
      en: "Where steam meets stardust",
      es: "Donde el vapor se encuentra con el polvo de estrellas",
    },
    // Über den Autor (1–3 Sätze).
    bio: {
      de: "Ich schreibe Sci-Fi- und Steampunk-Trilogien über Messingmaschinen, Luftschiffe zwischen den Sternen und Menschen, die gegen die Zahnräder der Geschichte kämpfen.",
      en: "I write sci-fi and steampunk trilogies about brass machines, airships between the stars and people who fight the gears of history.",
      es: "Escribo trilogías de ciencia ficción y steampunk sobre máquinas de latón, dirigibles entre las estrellas y personas que luchan contra los engranajes de la historia.",
    },
    // Autorenfoto oder Logo (Datei in docs/assets/img/). Leer = Zahnrad-Symbol.
    photo: "",
  },

  // Social-Media-Links. Leer lassen, was du nicht nutzt.
  social: {
    instagram: "https://www.instagram.com/DEIN_KANAL",
    x: "",
    bluesky: "",
    amazonAuthorPage: "", // z. B. https://www.amazon.de/stores/author/B0XXXXXXX
  },

  // true, sobald deine Amazon-Links Partner-/Affiliate-Links sind
  // (zeigt dann den Pflichthinweis "Als Amazon-Partner verdiene ich …").
  amazonAffiliate: false,

  /*
   * BÜCHER, gruppiert nach Reihen (Trilogien).
   * Pro Buch:
   *   title / blurb   – je Sprache
   *   cover           – Bilddatei in docs/assets/img/ (z. B. "cover-band1.jpg").
   *                     Leer = automatisch erzeugtes Platzhalter-Cover.
   *   release         – Erscheinungstermin als Text je Sprache
   *   amazon          – Link je Sprache: de -> amazon.de, en -> amazon.com,
   *                     es -> amazon.es. Leer = "Erscheint …" statt Button.
   */
  series: [
    {
      name: {
        de: "Die Messing-Chroniken",
        en: "The Brass Chronicles",
        es: "Las Crónicas de Latón",
      },
      books: [
        {
          title: { de: "Band 1: Kessel der Sterne", en: "Book 1: Cauldron of Stars", es: "Libro 1: Caldera de Estrellas" },
          blurb: {
            de: "Ein Luftschiff, ein gestohlener Äther-Kompass und eine Mechanikerin, die mehr weiß, als sie sollte.",
            en: "An airship, a stolen aether compass and a mechanic who knows more than she should.",
            es: "Un dirigible, una brújula de éter robada y una mecánica que sabe más de lo que debería.",
          },
          cover: "",
          release: { de: "Frühjahr 2027", en: "Spring 2027", es: "Primavera de 2027" },
          amazon: { de: "", en: "", es: "" },
        },
        {
          title: { de: "Band 2: Die Uhrwerk-Rebellion", en: "Book 2: The Clockwork Rebellion", es: "Libro 2: La Rebelión del Engranaje" },
          blurb: {
            de: "Die Kolonien auf dem Mond erheben sich – angetrieben von Dampf und Verzweiflung.",
            en: "The lunar colonies rise up, powered by steam and desperation.",
            es: "Las colonias lunares se rebelan, impulsadas por el vapor y la desesperación.",
          },
          cover: "",
          release: { de: "Herbst 2027", en: "Autumn 2027", es: "Otoño de 2027" },
          amazon: { de: "", en: "", es: "" },
        },
        {
          title: { de: "Band 3: Asche und Äther", en: "Book 3: Ash and Aether", es: "Libro 3: Ceniza y Éter" },
          blurb: {
            de: "Das große Finale zwischen den Sternen.",
            en: "The grand finale among the stars.",
            es: "El gran final entre las estrellas.",
          },
          cover: "",
          release: { de: "2028", en: "2028", es: "2028" },
          amazon: { de: "", en: "", es: "" },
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
    // Optional: Direkter Download-Link zur Leseprobe (z. B. Google Drive,
    // BookFunnel). Leer = nur per Newsletter.
    directSampleUrl: "",
  },

  /*
   * IMPRESSUM (Pflicht in Deutschland, § 5 DDG) – echte, ladungsfähige Anschrift.
   * Postfach reicht nicht. Alternativ eine Impressums-/Adress-Service-Anschrift.
   */
  legal: {
    fullName: "Max Mustermann",
    street: "Musterstraße 1",
    zipCity: "12345 Musterstadt",
    country: "Deutschland",
    email: "kontakt@example.com",
    phone: "", // optional
    // Verantwortlich für Inhalte nach § 18 Abs. 2 MStV (meist du selbst).
    responsible: "Max Mustermann, Anschrift wie oben",
    // Stand der Datenschutzerklärung.
    privacyDate: "Dezember 2026",
  },
};
