/*
 * ============================================================================
 *  INHALTE DER AUTOREN-LANDINGPAGE  (nur diese Datei bearbeiten)
 * ============================================================================
 *  Hier stehen alle Texte, Bücher, Links und Rechtsangaben. Das Layout
 *  (assets/style.css, assets/site.js, *.html) musst du nicht anfassen.
 *  Die Datei wird bei jedem Seitenaufruf frisch geladen; nach dem Speichern
 *  auf GitHub dauert es ca. 1–10 Minuten, bis die Seite aktualisiert ist.
 *
 *  Regeln:
 *   - Texte stehen in Anführungszeichen "…". Ein Anführungszeichen im Text
 *     schreibst du als \"  (z. B. "Der \"Kessel\" brennt").
 *   - Nach jedem Eintrag ein Komma.
 *   - Leerer Text "" = wird nicht angezeigt.
 *   - Leere EN/ES-Texte zeigen automatisch den deutschen Text.
 *     Ausnahme Kauf-Links: Dort gilt nur der Link der jeweiligen Sprache.
 *   - Amazon-Links ohne Tracking-Anhang: https://www.amazon.de/dp/ASIN
 * ============================================================================
 */
window.SITE_CONFIG = {
  // Gelbes Hinweisband "Beispielwerte" oben auf jeder Seite (true/false).
  showExampleNotice: false,

  // Öffentliche Adresse der Seite (ohne / am Ende).
  siteUrl: "https://robinmassow.com",

  // ---------------------------------------------------------------- AUTOR --
  author: {
    // Anzeigename / Pseudonym, so wie er auf den Büchern steht.
    name: "M. Robin",
    // Über den Autor (2–3 Sätze).
    bio: {
      de: "M. Robin schreibt Science-Fiction, Steampunk und Urban Fantasy – Geschichten über Menschen, die dort hinsehen, wo andere wegschauen. Zwei Reihen gehören dazu: die Glashimmel-Trilogie und die Kino-Reihe.",
      en: "M. Robin writes science fiction, steampunk and urban fantasy – stories about people who look where others look away. Two series so far: the Glass Sky Trilogy and the Cinema series.",
      es: "M. Robin escribe ciencia ficción, steampunk y fantasía urbana: historias de personas que miran donde otros apartan la vista. Hasta ahora, dos series: la Trilogía Cielo de Cristal y la serie Cine.",
    },
    // Autorenfoto (Datei in assets/img/, z. B. "autor.jpg"). Leer = Monogramm.
    // Heißt die Datei "<name>-800.webp", werden -400/-1200 automatisch als srcset genutzt.
    photo: "autor-800.webp",
    // Alternativtext fürs Foto (leer = Autorname).
    photoAlt: "",
    // Monogramm, solange kein Foto da ist.
    monogram: "MR",
  },

  // ----------------------------------------------------------------- HERO --
  hero: {
    // kleine Zeile über der Überschrift
    kicker: {
      de: "Science-Fiction · Steampunk · Urban Fantasy",
      en: "Science fiction · Steampunk · Urban fantasy",
      es: "Ciencia ficción · Steampunk · Fantasía urbana",
    },
    // große Überschrift. Das Zeichen | teilt sie: links Welt 1, rechts Welt 2.
    tagline: {
      de: "Geschichten von Himmeln, die zerbrechen –| und Städten mit einer zweiten Seite.",
      en: "Stories of skies that shatter –| and cities with a second side.",
      es: "Historias de cielos que se quiebran| y de ciudades con una segunda cara.",
    },
    // kurzer Einleitungstext (derzeit nicht angezeigt, der Leitgedanke darunter sagt es)
    intro: {
      de: "Zwei Welten, zwei Reihen: Unter dem Glashimmel, einer endlosen, flachen Ebene aus Glas, liegt eine zerfallende Welt. Und im Kino erwacht hinter rostigen Linsen eine zweite Stadt.",
      en: "Two worlds, two series: beneath the Glass Sky, an endless, flat plane of glass, lies a crumbling world. And in Cinema, a second city wakes behind rusted lenses.",
      es: "Dos mundos, dos series: bajo el Cielo de Cristal, una llanura de vidrio infinita y plana, yace un mundo en ruinas. Y en Cine, tras lentes oxidadas, despierta una segunda ciudad.",
    },
    // Hintergrundbild (alt, wird vom neuen Design nicht mehr genutzt).
    backdrop: "glashimmel-band3-de.jpg",
    // Die zwei Bildhälften des Kopfbereichs (links | rechts).
    // Name einer Szene aus assets/scenes/ ohne Endung, also ohne "-800.webp".
    // Verfügbar: glashimmel-leiter, glashimmel-urgewalt, glashimmel-turm,
    //            kino-linse, kino-stadt, kino-tribunal (dazu je -en und -es)
    scenes: { left: "glashimmel-turm", right: { de: "kino-stadt", en: "kino-stadt-en", es: "kino-stadt-es" } },
  },

  // ------------------------------------------------------------ MANIFEST --
  // Großer Satz direkt unter dem Kopfbereich; die Wörter leuchten beim Scrollen auf.
  manifest: {
    de: "Zwei Reihen, zwei Welten. Ein Himmel aus Glas, glatt und endlos, der niemals brechen darf. Und eine Stadt, die nur durch die richtige Linse zeigt, wer in ihren Schatten wohnt.",
    en: "Two series, two worlds. A sky of glass, smooth and endless, that must never break. And a city that reveals only through the right lens who dwells in its shadows.",
    es: "Dos series, dos mundos. Un cielo de cristal, liso e infinito, que nunca debe romperse. Y una ciudad que solo a través de la lente adecuada revela quién habita en sus sombras.",
  },

  // --------------------------------------------------------------- KLANG --
  // Musik-Knopf in der Kopfzeile. Musik startet automatisch (spätestens beim ersten
  // Tippen), Ausschalten wird gemerkt. Pro Welt läuft der Track aus worlds[].music.
  // enabled: false = Schalter komplett ausblenden. volume: 0.1 (leise) bis 1.
  sound: { enabled: true, volume: 0.5 },

  // -------------------------------------------------------------- WELTEN --
  /*
   * Abschnitt "Zwei Welten". Pro Welt:
   *   series  – id der zugehörigen Reihe (unten bei series), für den Link
   *   image   – Bild aus assets/covers/ (je Sprache möglich)
   *   focus   – Bildausschnitt (CSS object-position), z. B. "50% 70%"
   *   zoom    – Vergrößerung des Ausschnitts, z. B. 1.3 (1 = ganzes Bild)
   *   lead    – großer Einleitungssatz
   *   text    – Absatz
   *   motifs  – Stichworte (Liste)
   *   scenes  – 3 Szenenbilder aus assets/scenes/ (ohne "-800.webp"); sie
   *             wechseln beim Scrollen durch das Kapitel der Welt. Je Sprache
   *             eigene Bilder möglich: { de: [...], en: [...], es: [...] }
   *   theme   – Effekte der Welt: "glass" (Glashimmel) oder "brass" (Kino)
   *   music   – Track für den Klang-Schalter: Datei in assets/audio/ + Titel
   */
  worlds: [
    {
      series: "glashimmel",
      name: { de: "Glashimmel", en: "Glass Sky", es: "Cielo de Cristal" },
      genre: { de: "Science-Fiction · Steampunk", en: "Science fiction · Steampunk", es: "Ciencia ficción · Steampunk" },
      image: "glashimmel-band3-de.jpg",
      scenes: ["glashimmel-leiter", "glashimmel-urgewalt", "glashimmel-turm"],
      theme: "glass",
      music: { file: "glashimmel-ost-02.mp3", title: "Glashimmel OST 02" },
      focus: "50% 72%",
      zoom: 1.3,
      lead: {
        de: "Über der Welt liegt ein Himmel aus Glas, glatt und eben bis zum Horizont. Darunter: Stahl, Staub und Türme, älter als jede Erinnerung.",
        en: "Above the world lies a sky of glass, smooth and flat to the horizon. Beneath it: steel, dust and towers older than any memory.",
        es: "Sobre el mundo se extiende un cielo de cristal, liso y plano hasta el horizonte. Debajo: acero, polvo y torres más antiguas que cualquier recuerdo.",
      },
      text: {
        de: "Wer hinauf will, muss klettern – Sprosse um Sprosse ins Licht. Doch in den Ruinen regt sich etwas Uraltes, aus Stein und Wurzeln gewachsen. Es atmet nur alle tausend Jahre einmal. Und dieser Atemzug hat begonnen.",
        en: "Whoever wants to rise must climb, rung by rung into the light. But in the ruins something ancient stirs, grown from stone and roots. It breathes only once every thousand years. And that breath has begun.",
        es: "Quien quiera subir debe trepar, peldaño a peldaño, hacia la luz. Pero en las ruinas se agita algo ancestral, hecho de piedra y raíces. Solo respira una vez cada mil años. Y ese aliento ha comenzado.",
      },
      motifs: {
        de: ["Brutalistische Megastädte", "Uralte Urgewalten", "Ein Himmel aus Glas"],
        en: ["Brutalist megacities", "Ancient primal forces", "A sky made of glass"],
        es: ["Megaciudades brutalistas", "Fuerzas primigenias", "Un cielo de cristal"],
      },
    },
    {
      series: "kino",
      name: { de: "Kino", en: "Cinema", es: "Cine" },
      genre: { de: "Steampunk · Urban Fantasy", en: "Steampunk · Urban fantasy", es: "Steampunk · Fantasía urbana" },
      image: "kino-band3-de.jpg",
      scenes: {
        de: ["kino-linse", "kino-stadt", "kino-tribunal"],
        en: ["kino-linse-en", "kino-stadt-en", "kino-tribunal-en"],
        es: ["kino-linse-es", "kino-stadt-es", "kino-tribunal-es"],
      },
      theme: "brass",
      music: { file: "glashimmel-ost-08.mp3", title: "Glashimmel OST 08" },
      focus: "50% 82%",
      zoom: 1.6,
      lead: {
        de: "In einem vergessenen Kino zwischen Schrott und Samt surrt ein Projektor, den niemand gebaut haben will.",
        en: "In a forgotten cinema between scrap and velvet, a projector hums that nobody admits to having built.",
        es: "En un cine olvidado, entre chatarra y terciopelo, zumba un proyector que nadie admite haber construido.",
      },
      text: {
        de: "Durch seine Linsen zeigt die Stadt ihre zweite Seite: Messing, Moos und Magie, Gassen, die es tagsüber nicht gibt, und Gestalten, die das Licht scheuen. Wer einmal hindurchgesehen hat, steht bald vor dem Tribunal der drei Linsen.",
        en: "Through its lenses the city shows its second side: brass, moss and magic, alleys that don't exist by day and figures that shun the light. Whoever looks through once soon stands before the Tribunal of the Three Lenses.",
        es: "A través de sus lentes, la ciudad muestra su otra cara: latón, musgo y magia, callejones que de día no existen y figuras que huyen de la luz. Quien mira una vez pronto se encuentra ante el Tribunal de las Tres Lentes.",
      },
      motifs: {
        de: ["Steampunk-Mechanik", "Eine verborgene Stadt", "Magie im Lichtkegel"],
        en: ["Steampunk machinery", "A hidden city", "Magic in the beam of light"],
        es: ["Mecánica steampunk", "Una ciudad oculta", "Magia en el haz de luz"],
      },
    },
  ],

  // -------------------------------------------------- ERSCHEINUNGSPLAN --
  // Große Übersicht über den Büchern: welche Reihe in welchem Jahr erscheint.
  //   order  – Reihenfolge der Sprachen innerhalb des Jahres
  //   scenes – Hintergrundbild aus assets/scenes/ (je Sprache möglich)
  // Das Jahr steht zusätzlich im Kopfbereich, bei den Welten und bei jedem Band.
  // Bis zum Beginn des Jahres heißt der Knopf "Bei Amazon ansehen", danach
  // automatisch "Bei Amazon kaufen". enabled: false blendet alles aus.
  releasePlan: {
    enabled: true,
    title: { de: "Erscheinungsplan", en: "Release schedule", es: "Calendario de publicación" },
    years: [
      { series: "glashimmel", year: 2027, order: ["de", "en", "es"], scene: "glashimmel-turm" },
      { series: "kino", year: 2028, order: ["de", "en", "es"], scene: { de: "kino-stadt", en: "kino-stadt-en", es: "kino-stadt-es" } },
    ],
  },

  // ----------------------------------------------------------- SCHLUSS --
  // Letzter großer Abschnitt vor der Fußzeile: ein Band als Einstieg mit Kauf-Knopf.
  // series = id der Reihe (unten bei series), book = 0 für Band 1, 1 für Band 2 …
  // enabled: false blendet den Abschnitt aus. Leere Texte = Standardtext der Seite.
  finale: {
    enabled: true,
    series: "glashimmel",
    book: 0,
    kicker: { de: "Der Anfang", en: "The beginning", es: "El comienzo" },
    title: {
      de: "Jede Reise beginnt mit der ersten Sprosse.",
      en: "Every journey begins with the first rung.",
      es: "Todo viaje empieza con el primer peldaño.",
    },
    text: {
      de: "Band 1 der Glashimmel-Trilogie – als E-Book bei Amazon. Ein Diebstahl, eine endlose Leiter ins Licht und ein Himmel, der nicht zerbrechen darf.",
      en: "Book 1 of the Glass Sky Trilogy – as an e-book on Amazon. One theft, an endless ladder into the light and a sky that must not break.",
      es: "Libro 1 de la Trilogía Cielo de Cristal, en e-book en Amazon. Un robo, una escalera infinita hacia la luz y un cielo que no debe romperse.",
    },
  },

  // ------------------------------------------------------------ HÖRPROBE --
  // Abschnitt "Hörprobe" unter den Büchern. Spielt NIE von selbst, erst nach Klick.
  // Pro Eintrag: series + book (0 = Band 1) für Cover/Titel, file = Datei in
  // assets/audio/, label = Kapitel, duration = Länge in Sekunden,
  // peaks = Wellenform (wird beim Schneiden automatisch erzeugt, darf leer sein).
  // Neue Hörprobe: kurze MP3 (1–2 Min., mono) nach assets/audio/hoerprobe/ legen
  // und hier einen Eintrag ergänzen. enabled: false blendet den Abschnitt aus.
  // Das Audio ist deutsch; EN/ES zeigen automatisch "Audio in German".
  listen: {
    enabled: true,
    kicker: { de: "Hörprobe", en: "Audio sample", es: "Muestra de audio" },
    text: {
      de: "Die ersten Minuten jedes Bandes, vorgelesen. Kopfhörer auf – und hinein in eine Welt unter einem Himmel aus Glas.",
      en: "The opening minutes of each book, read aloud. Put your headphones on and step beneath a sky of glass.",
      es: "Los primeros minutos de cada libro, leídos en voz alta. Ponte los auriculares y entra en un mundo bajo un cielo de cristal.",
    },
    samples: [
      {
        series: "glashimmel",
        book: 0,
        label: { de: "Kapitel 1 – Der Himmelsputzer", en: "Chapter 1 – The Sky-Cleaner", es: "Capítulo 1 – El limpiacielo" },
        file: "hoerprobe/glashimmel-b1-kapitel-01.mp3",
        duration: 102.0,
        peaks: "sbs3iy3rsqqls9qso6lmlpetovnss6mqjnwptz5uhsppvunqltlqoxrrqdvuslrptjhmniuotaqmhpsiuhtsjqrsnpfilijs",
        audio: {
          en: { file: "hoerprobe/glass-sky-b1-chapter-01.mp3", duration: 97.7, peaks: "ninnlfrjakmdrokmglmbogxmnikjzshrpesojrt58xlrqgurrgiooufvtvsmiunoltogplqivshdvjowrgqsmq5xsqikjp5r" },
          es: { file: "hoerprobe/cielo-de-cristal-l1-capitulo-01.mp3", duration: 102.5, peaks: "wfuqo3tmhlrlyxtnouqksbrnztnrrxwnwqludgqpxifyrtnkpctopkloypth5qpxoxrlimkttvr3oonuhkhqrv4qrpmldkat" },
        },
      },
      {
        series: "glashimmel",
        book: 1,
        label: { de: "Prolog – Der Riss im Garten", en: "Prologue – The Tear in the Garden", es: "Prólogo – La grieta en el jardín" },
        file: "hoerprobe/glashimmel-b2-prolog.mp3",
        duration: 114.9,
        peaks: "jjflnjdndrennuupuqnonlhfetovqgsm9umglzjqljvoipefejlljasinftimjojelpimjpjlpcpndlikrjsllqimojhkfjh",
        audio: {
          en: { file: "hoerprobe/glass-sky-b2-prologue.mp3", duration: 114.4, peaks: "qpumnknknqijosyvkibscsifftowesnl4zolqteunusnsshnglijlgusovivhmopsdqprlincvnqporjgmgplhtolhsvkrpj" },
          es: { file: "hoerprobe/cielo-de-cristal-l2-prologo.mp3", duration: 110.1, peaks: "pmokkiobklsoksoobqmmirqievvrnqgjpqprygmlisipflikhntktozkqipbjpocjtkqphqnslfiusjjusearssqisplkhqi" },
        },
      },
      {
        series: "glashimmel",
        book: 2,
        label: { de: "Prolog – Das Fundament der Lüge", en: "Prologue – The Foundation of the Lie", es: "Prólogo – El cimiento de la mentira" },
        file: "hoerprobe/glashimmel-b3-prolog.mp3",
        duration: 55.9,
        peaks: "3u3ml33apkld3gnb3meojh4k9jgh8kkifpjifong3cl3ljhiie73rlljrijfjcb3lg3h3iklnfzjljhoaqoqok44oopc3hl4",
        audio: {
          en: { file: "hoerprobe/glass-sky-b3-prologue.mp3", duration: 68.0, peaks: "ppmlskoaerqhp43rmpc3iwqpmptp3rmlmnstqjjlmjmkkjrnoj3vfnjnsbf3vqtnoeprcolp9utoiszhjomrslp9nnog4xp5" },
          es: { file: "hoerprobe/cielo-de-cristal-l3-prologo.mp3", duration: 74.5, peaks: "pqinmrjkr3vtumo7qinyeslvs3tg3ssq9miutilqoiswoptlcvhxpnfuqbvwpyvrhrtn5zhlnrux7vtrnzrpmyjp8wvhfts3" },
        },
      },
    ],
  },

  // ------------------------------------------------------------- SOCIAL --
  social: {
    // Profile als vollständige URL; leere Einträge werden nicht angezeigt.
    // Reihenfolge der Icons ist fest (site.js), hier nur die Links pflegen.
    instagram: "https://www.instagram.com/robin_massow_autor/",
    threads: "https://www.threads.com/@robinmassowautor",
    bluesky: "https://bsky.app/profile/robinmassow.bsky.social",
    mastodon: "https://mastodon.social/@robinmassow",
    tiktok: "https://www.tiktok.com/@robin.massow",
    youtube: "https://www.youtube.com/@robinmassow",
    tumblr: "https://robinmassow.tumblr.com/",
    facebook: "https://www.facebook.com/profile.php?id=61597556044811",
    pinterest: "https://www.pinterest.com/robin_massow_autor/",
    goodreads: "https://www.goodreads.com/user/show/207264304-robin-massow",
    telegram: "https://t.me/robinmassow",
    x: "",
    // Amazon-Autorenseite (alle Bücher)
    amazonAuthorPage: "https://www.amazon.es/stores/Robin-Massow/author/B0HQXSLZYM/allbooks",
  },


  // true, sobald deine Amazon-Links Partner-/Affiliate-Links sind
  // (zeigt dann den Pflichthinweis "Als Amazon-Partner verdiene ich …").
  amazonAffiliate: false,

  // ------------------------------------------------------------- BÜCHER --
  /*
   * Reihen in dieser Reihenfolge auf der Seite.
   * Reihe:
   *   id          – kurzer Name ohne Leerzeichen (Sprungmarke #series-ID)
   *   accent      – Akzentfarbe der Reihe (Hex), passend zu den Covern
   *   name, genre – je Sprache
   *   amazon      – Link zur ganzen Reihe je Sprache ("" = kein Button)
   * Buch:
   *   number   – Band-Anzeige, z. B. "1" oder "I"
   *   title    – Titel je Sprache
   *   hook     – ein bis zwei Sätze, die neugierig machen ("" = ausgeblendet)
   *   cover    – Datei in assets/covers/ je Sprache (EN/ES leer = deutsches Cover).
   *              Fehlt die Datei, erscheint automatisch ein gestaltetes Platzhalter-Cover.
   *   release  – genauer Erscheinungstermin je Sprache, z. B. "März 2027".
   *              Leer = das Jahr aus releasePlan (oben) wird angezeigt.
   *   amazon   – Kauf-Link der Ausgabe je Sprache (eigene ASIN je Sprache).
   *              Unter jedem Buch erscheinen automatisch alle vorhandenen
   *              Ausgaben als DE · EN · ES zum Umschalten.
   */
  series: [
    {
      id: "glashimmel",
      accent: "#d9893f",
      name: { de: "Glashimmel-Trilogie", en: "Glass Sky Trilogy", es: "Trilogía Cielo de Cristal" },
      genre: { de: "Science-Fiction · Steampunk", en: "Science fiction · Steampunk", es: "Ciencia ficción · Steampunk" },
      amazon: {
        de: "https://www.amazon.de/dp/B0HQX26BKC",
        en: "", // Reihen-Link der englischen Ausgabe, sobald vorhanden
        es: "", // Reihen-Link der spanischen Ausgabe, sobald vorhanden
      },
      books: [
        {
          number: "1",
          title: { de: "Die gestohlene Frucht", en: "The Stolen Fruit", es: "La fruta robada" },
          hook: {
            de: "Ein Diebstahl, eine endlose Leiter ins Licht – und ein Himmel, der nicht zerbrechen darf.",
            en: "One theft, an endless ladder into the light – and a sky that must not break.",
            es: "Un robo, una escalera infinita hacia la luz y un cielo que no debe romperse.",
          },
          cover: { de: "glashimmel-band1-de.jpg", en: "glashimmel-band1-en.jpg", es: "glashimmel-band1-es.jpg" },
          release: { de: "", en: "", es: "" },
          amazon: {
            de: "https://www.amazon.de/dp/B0HQN1CBBJ",
            en: "https://www.amazon.es/dp/B0HRV674WR",
            es: "https://www.amazon.es/dp/B0HSRQCB86",
          },
        },
        {
          number: "2",
          title: { de: "Das Erwachen der Urgewalten", en: "The Awakening of the Primal Forces", es: "El despertar de las fuerzas primigenias" },
          hook: {
            de: "Aus Stein und Wurzeln erhebt sich, was die Welt vor Jahrtausenden vergessen hat.",
            en: "From stone and roots rises what the world forgot thousands of years ago.",
            es: "De la piedra y las raíces se alza lo que el mundo olvidó hace milenios.",
          },
          cover: { de: "glashimmel-band2-de.jpg", en: "glashimmel-band2-en.jpg", es: "glashimmel-band2-es.jpg" },
          release: { de: "", en: "", es: "" },
          amazon: {
            de: "https://www.amazon.de/dp/B0HQPQD2PC",
            en: "https://www.amazon.es/dp/B0HRV1V7B9",
            es: "https://www.amazon.es/dp/B0H6R5VN3H",
          },
        },
        {
          number: "3",
          title: { de: "Der 1.000-Jahre-Atemzug", en: "The 1,000-Year Breath", es: "El aliento de los mil años" },
          hook: {
            de: "Ein einziger Atemzug, tausend Jahre lang angehalten. Jetzt bricht das Glas.",
            en: "A single breath, held for a thousand years. Now the glass breaks.",
            es: "Un solo aliento, contenido durante mil años. Ahora el cristal se rompe.",
          },
          cover: { de: "glashimmel-band3-de.jpg", en: "glashimmel-band3-en.jpg", es: "glashimmel-band3-es.jpg" },
          release: { de: "", en: "", es: "" },
          amazon: {
            de: "https://www.amazon.de/dp/B0HQX3WCRM",
            en: "https://www.amazon.es/dp/B0HSNW2XMR",
            es: "https://www.amazon.es/dp/B0H3MB1GGB",
          },
        },
      ],
    },
    {
      id: "kino",
      accent: "#9cb98a",
      name: { de: "Kino", en: "Cinema", es: "Cine" },
      genre: { de: "Steampunk · Urban Fantasy", en: "Steampunk · Urban fantasy", es: "Steampunk · Fantasía urbana" },
      // Reihen-Link bei Amazon, sobald vorhanden (z. B. https://www.amazon.de/dp/ASIN)
      amazon: { de: "", en: "", es: "" },
      books: [
        {
          number: "I",
          title: { de: "Der Einbruch ins Schrottkino", en: "The Break-In at the Scrap Cinema", es: "El asalto al cine de chatarra" },
          hook: {
            de: "Zwischen Schrott und Samt wartet eine Linse, die mehr zeigt als nur Filme.",
            en: "Between scrap and velvet waits a lens that shows far more than films.",
            es: "Entre chatarra y terciopelo espera una lente que muestra mucho más que películas.",
          },
          cover: { de: "kino-band1-de.jpg", en: "kino-band1-en.jpg", es: "kino-band1-es.jpg" },
          release: { de: "", en: "", es: "" },
          amazon: {
            de: "https://www.amazon.de/dp/B0HV877KX6",
            en: "", // englische Ausgabe erscheint 2028 – Link hier eintragen
            es: "", // spanische Ausgabe erscheint 2028 – Link hier eintragen
          },
        },
        {
          number: "II",
          title: { de: "Die zwei Seiten der Stadt", en: "The Two Sides of the City", es: "Las dos caras de la ciudad" },
          hook: {
            de: "Jede Stadt hat zwei Seiten. Die zweite war nie für Menschen gedacht.",
            en: "Every city has two sides. The second was never meant for people.",
            es: "Toda ciudad tiene dos caras. La segunda nunca fue pensada para las personas.",
          },
          cover: { de: "kino-band2-de.jpg", en: "kino-band2-en.jpg", es: "kino-band2-es.jpg" },
          release: { de: "", en: "", es: "" },
          amazon: {
            de: "https://www.amazon.de/dp/B0HTKFNYBJ",
            en: "",
            es: "",
          },
        },
        {
          number: "III",
          title: { de: "Das Tribunal der drei Linsen", en: "The Tribunal of the Three Lenses", es: "El tribunal de las tres lentes" },
          hook: {
            de: "Drei Linsen, ein Urteil – und kein Licht, das die Wahrheit noch verbergen kann.",
            en: "Three lenses, one verdict – and no light left that can hide the truth.",
            es: "Tres lentes, un veredicto y ninguna luz que pueda ocultar ya la verdad.",
          },
          cover: { de: "kino-band3-de.jpg", en: "kino-band3-en.jpg", es: "kino-band3-es.jpg" },
          release: { de: "", en: "", es: "" },
          amazon: {
            de: "https://www.amazon.de/dp/B0HVFPH37K",
            en: "",
            es: "",
          },
        },
      ],
    },
  ],

  // -------------------------------------------------- NEWSLETTER / LESEPROBE --
  /*
   * newsletterEnabled – Hauptschalter.
   *   false = Bereich "Kostenlose Leseprobe", Menüpunkt und Newsletter-Formular
   *           sind komplett ausgeblendet; es wird nichts gesendet. Die
   *           Datenschutzerklärung zeigt dann "Ein Newsletter wird derzeit nicht
   *           angeboten".
   *   true  = alles wieder sichtbar (dann newsletterActionUrl eintragen und im
   *           Impressum eine ladungsfähige Anschrift ergänzen).
   */
  newsletterEnabled: false,

  /*
   * newsletterActionUrl – HIER die Formular-Adresse deines Newsletter-Anbieters
   * eintragen. Mehr ist nicht nötig: Brevo oder MailerLite wird automatisch
   * an der Adresse erkannt. Leer = Formular zeigt "wird in Kürze freigeschaltet"
   * und sendet nichts.
   *   Brevo:      Kontakte -> Formulare -> Formular anlegen (Double-Opt-in!)
   *               -> "Teilen" -> HTML-Code: action="https://XXXX.sibforms.com/serve/XXXX"
   *   MailerLite: Formulare -> Eingebettetes Formular -> HTML-Code:
   *               action="https://assets.mailerlite.com/jsonp/KONTO-ID/forms/FORMULAR-ID/subscribe"
   * Eigene Listen je Sprache? Dann statt "" so schreiben:
   *   newsletterActionUrl: { de: "https://…", en: "https://…", es: "https://…" },
   */
  newsletterActionUrl: "",

  newsletter: {
    askFirstName: true, // Vorname-Feld anzeigen (true/false)
    // Name des Vorname-Felds bei Brevo: "VORNAME" (deutsches Konto) oder
    // "FIRSTNAME" (englisches Konto). Bei MailerLite egal.
    firstNameField: "VORNAME",
    // Optional: direkter Download-Link zur Leseprobe. Leer = nur per E-Mail.
    directSampleUrl: "",
  },

  // ------------------------------------------------------------ IMPRESSUM --
  // Wird in Impressum und Datenschutz (DE/EN/ES) eingesetzt.
  legal: {
    fullName: "Robin Massow",
    email: "hallo@robinmassow.com",
    privacyDate: "Dezember 2026",
  },
};
