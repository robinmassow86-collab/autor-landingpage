/*
 * Landingpage-Logik: liest window.SITE_CONFIG (assets/config.js) und baut
 * Hero, Manifest, Welten-Kapitel, Bibliothek, Autor und Klang-Schalter auf.
 * Keine Abhängigkeiten, kein Build, keine Fremdserver.
 * Inhalte bitte nur in config.js ändern.
 */
(function () {
  "use strict";

  var CFG = {};
  var LANGS = ["de", "en", "es"];
  var LANG = (document.documentElement.getAttribute("lang") || "de").slice(0, 2);
  if (LANGS.indexOf(LANG) === -1) LANG = "de";
  var COVER_DIR = "../assets/covers/";
  var SCENE_DIR = "../assets/scenes/";
  var AUDIO_DIR = "../assets/audio/";

  var mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var mqFine = window.matchMedia("(hover: hover) and (pointer: fine)");
  var MOTION = !mqReduce.matches;
  var root = document.documentElement;

  var T = {
    de: {
      buy: "Bei Amazon kaufen",
      look: "Bei Amazon ansehen",
      deLook: "Deutsche Ausgabe ansehen",
      when: "Erscheint {y}",
      editionWhen: "Deutsche Ausgabe",
      allYear: "Das ganze Jahr über, Sprache für Sprache",
      steps: ["Zuerst", "Danach", "Zum Schluss"],
      planLangs: { de: "Deutsch", en: "Englisch", es: "Spanisch" },
      editions: "Ausgaben",
      volume: "Band",
      series: "Reihe",
      deEdition: "Deutsche Ausgabe kaufen",
      seriesBuy: "Ganze Reihe bei Amazon",
      toSeries: "Zu den Büchern",
      world: "Welt",
      authorPage: "Alle Bücher bei Amazon",
      firstName: "Vorname (optional)",
      emailPh: "name@beispiel.de",
      namePh: "z. B. Alex",
      soonThanks: "Danke für dein Interesse! Die Anmeldung zur Leseprobe wird in Kürze freigeschaltet. Deine Adresse wurde noch nicht gespeichert – schau bald wieder vorbei.",
      sending: "Wird gesendet …",
      email: "Deine E-Mail-Adresse",
      submit: "Leseprobe anfordern",
      consent: "Ich möchte den Newsletter mit der kostenlosen Leseprobe und Neuigkeiten zu den Büchern erhalten. Abmeldung jederzeit möglich. Hinweise in der",
      privacy: "Datenschutzerklärung",
      needConsent: "Bitte bestätige die Einwilligung.",
      needEmail: "Bitte gib eine gültige E-Mail-Adresse ein.",
      success: "Fast geschafft! Bitte bestätige deine Anmeldung über den Link in der E-Mail, die wir dir gerade geschickt haben. Danach erhältst du die Leseprobe.",
      direct: "Leseprobe herunterladen",
      notice: "Beispielwerte: Inhalte werden in assets/config.js ersetzt.",
      langNames: { de: "Deutsch", en: "Englisch", es: "Spanisch" },
      soundOn: "Musik einschalten",
      soundOff: "Musik ausschalten",
      volumes: "Bände der Reihe",
      ring: "Science-Fiction · Steampunk · Urban Fantasy · ",
      themeDark: "Nacht",
      themeLight: "Tag",
      toLight: "Helles Design einschalten",
      toDark: "Dunkles Design einschalten",
      listenPlay: "Hörprobe abspielen",
      listenPause: "Hörprobe anhalten",
      listenSeek: "Position in der Hörprobe",
      listenChoose: "Hörprobe wählen",
      listenFrom: "Vorgelesen",
      listenAudioLang: "",
    },
    en: {
      buy: "Buy on Amazon",
      look: "View on Amazon",
      deLook: "View German edition",
      when: "Coming {y}",
      editionWhen: "English edition",
      allYear: "Throughout the year, one language after another",
      steps: ["First", "Then", "Finally"],
      planLangs: { de: "German", en: "English", es: "Spanish" },
      editions: "Editions",
      volume: "Book",
      series: "Series",
      deEdition: "Buy German edition",
      seriesBuy: "Whole series on Amazon",
      toSeries: "See the books",
      world: "World",
      authorPage: "All books on Amazon",
      firstName: "First name (optional)",
      emailPh: "name@example.com",
      namePh: "e.g. Alex",
      soonThanks: "Thank you for your interest! Sign-up for the free sample opens very soon. Your address has not been stored yet – please check back shortly.",
      sending: "Sending …",
      email: "Your email address",
      submit: "Get the free sample",
      consent: "I want to receive the newsletter with the free sample and news about the books. Unsubscribe at any time. Details in the",
      privacy: "privacy policy",
      needConsent: "Please confirm your consent.",
      needEmail: "Please enter a valid email address.",
      success: "Almost done! Please confirm your subscription via the link in the email we just sent you. You will then receive the sample.",
      direct: "Download the sample",
      notice: "Example values: content is replaced in assets/config.js.",
      langNames: { de: "German", en: "English", es: "Spanish" },
      soundOn: "Turn music on",
      soundOff: "Turn music off",
      volumes: "Books in the series",
      ring: "Science fiction · Steampunk · Urban fantasy · ",
      themeDark: "Night",
      themeLight: "Day",
      toLight: "Switch to light design",
      toDark: "Switch to dark design",
      listenPlay: "Play audio sample",
      listenPause: "Pause audio sample",
      listenSeek: "Position in the audio sample",
      listenChoose: "Choose a sample",
      listenFrom: "Read aloud",
      listenAudioLang: "Audio in German",
    },
    es: {
      buy: "Comprar en Amazon",
      look: "Ver en Amazon",
      deLook: "Ver edición alemana",
      when: "Llega en {y}",
      editionWhen: "Edición en español",
      allYear: "Durante todo el año, idioma tras idioma",
      steps: ["Primero", "Después", "Por último"],
      planLangs: { de: "Alemán", en: "Inglés", es: "Español" },
      editions: "Ediciones",
      volume: "Libro",
      series: "Serie",
      deEdition: "Comprar edición alemana",
      seriesBuy: "Serie completa en Amazon",
      toSeries: "Ver los libros",
      world: "Mundo",
      authorPage: "Todos los libros en Amazon",
      firstName: "Nombre (opcional)",
      emailPh: "nombre@ejemplo.es",
      namePh: "p. ej. Alex",
      soonThanks: "¡Gracias por tu interés! La suscripción para la muestra gratuita se activará muy pronto. Tu dirección aún no se ha guardado; vuelve a visitarnos en breve.",
      sending: "Enviando …",
      email: "Tu correo electrónico",
      submit: "Recibir la muestra gratis",
      consent: "Quiero recibir el boletín con la muestra gratuita y novedades sobre los libros. Puedo darme de baja en cualquier momento. Más información en la",
      privacy: "política de privacidad",
      needConsent: "Por favor, confirma tu consentimiento.",
      needEmail: "Introduce un correo electrónico válido.",
      success: "¡Casi listo! Confirma tu suscripción con el enlace del correo que te acabamos de enviar. Después recibirás la muestra.",
      direct: "Descargar la muestra",
      notice: "Valores de ejemplo: el contenido se sustituye en assets/config.js.",
      langNames: { de: "alemán", en: "inglés", es: "español" },
      soundOn: "Activar música",
      soundOff: "Desactivar música",
      volumes: "Libros de la serie",
      ring: "Ciencia ficción · Steampunk · Fantasía urbana · ",
      themeDark: "Noche",
      themeLight: "Día",
      toLight: "Activar diseño claro",
      toDark: "Activar diseño oscuro",
      listenPlay: "Reproducir muestra de audio",
      listenPause: "Pausar muestra de audio",
      listenSeek: "Posición en la muestra de audio",
      listenChoose: "Elegir muestra",
      listenFrom: "Leído en voz alta",
      listenAudioLang: "Audio en alemán",
    },
  };
  var t = T[LANG];
  var ROMAN = ["I", "II", "III", "IV", "V"];

  // ---------- Hilfsfunktionen ----------
  function pick(obj) {
    if (obj == null) return "";
    if (typeof obj === "string" || Array.isArray(obj)) return obj;
    var v = obj[LANG];
    if (v && (!Array.isArray(v) || v.length)) return v;
    return obj.de || obj.en || "";
  }
  function pickExact(obj) {
    if (obj == null) return "";
    if (typeof obj === "string") return obj;
    return obj[LANG] || "";
  }
  function get(path) {
    return path.split(".").reduce(function (o, k) {
      return o == null ? undefined : o[k];
    }, CFG);
  }
  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v === null || v === undefined || v === "" || v === false) return;
        if (k === "text") n.textContent = v;
        else if (k === "class") n.className = v;
        else if (k === "style") n.setAttribute("style", v);
        else n.setAttribute(k, v === true ? "" : v);
      });
    }
    (children || []).forEach(function (c) {
      if (c) n.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return n;
  }
  function isRealUrl(u) {
    return typeof u === "string" && /^https?:\/\//.test(u) && !/DEIN_|XXXX|BEISPIEL/.test(u);
  }
  function escXml(s) {
    return String(s).replace(/[<>&"']/g, function (c) {
      return { "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" }[c];
    });
  }
  function seriesById(id) {
    return (CFG.series || []).filter(function (s) {
      return s.id === id;
    })[0];
  }
  function worldById(id) {
    return (CFG.worlds || []).filter(function (w) {
      return w.series === id;
    })[0];
  }
  // Erscheinungsplan: Eintrag einer Reihe, Jahreszeile und passender Knopftext
  function planOf(id) {
    var p = CFG.releasePlan || {};
    if (p.enabled === false) return null;
    return (p.years || []).filter(function (y) {
      return y.series === id;
    })[0] || null;
  }
  function whenText(id) {
    var p = planOf(id);
    return p ? t.when.replace("{y}", p.year) : "";
  }
  function isUpcoming(id) {
    var p = planOf(id);
    return !!p && new Date().getFullYear() < p.year;
  }
  function clamp(v, a, b) {
    return Math.max(a, Math.min(b, v));
  }
  // Große Fassung (2560 px) nur für PC-Monitore; Handys laden weiter die kleinen
  var WIDE = window.matchMedia("(min-width: 1000px)").matches;
  function sceneSet(name) {
    return SCENE_DIR + name + "-800.webp 800w, " + SCENE_DIR + name + "-1440.webp 1440w" + (WIDE ? ", " + SCENE_DIR + name + "-2560.webp 2560w" : "");
  }
  function sceneImg(name, cls, sizes, eager) {
    var img = el("img", {
      class: cls,
      src: SCENE_DIR + name + "-800.webp",
      srcset: sceneSet(name),
      sizes: sizes || "100vw",
      alt: "",
      loading: eager ? "eager" : "lazy",
      decoding: "async",
      width: "1440",
      height: "1100",
    });
    img.setAttribute("alt", "");
    return img;
  }

  // Gestaltetes Platzhalter-Cover (SVG), solange keine Bilddatei da ist.
  function placeholderCover(title, seriesName, number, accent) {
    accent = accent || "#c8a063";
    var words = String(title).split(/\s+/);
    var lines = [];
    var line = "";
    words.forEach(function (w) {
      if ((line + " " + w).trim().length > 16) {
        if (line) lines.push(line);
        line = w;
      } else {
        line = (line + " " + w).trim();
      }
    });
    if (line) lines.push(line);
    var tspans = lines
      .slice(0, 4)
      .map(function (l, i) {
        return '<tspan x="200" dy="' + (i === 0 ? 0 : 40) + '">' + escXml(l) + "</tspan>";
      })
      .join("");
    var author = escXml(get("author.name") || "");
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 640">' +
      '<defs><radialGradient id="g" cx=".5" cy=".35" r=".8"><stop offset="0" stop-color="' + accent + '" stop-opacity=".28"/><stop offset="1" stop-color="#0c0a08" stop-opacity="1"/></radialGradient></defs>' +
      '<rect width="400" height="640" fill="#0c0a08"/><rect width="400" height="640" fill="url(#g)"/>' +
      '<rect x="20" y="20" width="360" height="600" fill="none" stroke="' + accent + '" stroke-opacity=".55"/>' +
      '<text x="200" y="84" fill="' + accent + '" font-family="Georgia,serif" font-size="15" letter-spacing="6" text-anchor="middle">' + escXml(String(seriesName).toUpperCase()) + "</text>" +
      '<text x="200" y="250" fill="' + accent + '" fill-opacity=".85" font-family="Georgia,serif" font-size="96" text-anchor="middle">' + escXml(number || "") + "</text>" +
      '<line x1="150" y1="300" x2="250" y2="300" stroke="' + accent + '" stroke-opacity=".6"/>' +
      '<text x="200" y="370" fill="#ece3d0" font-family="Georgia,serif" font-size="30" text-anchor="middle">' + tspans + "</text>" +
      '<text x="200" y="580" fill="' + accent + '" font-family="Georgia,serif" font-size="16" letter-spacing="5" text-anchor="middle">' + author.toUpperCase() + "</text>" +
      "</svg>";
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  // Cover: bevorzugt <name>-400/-800.webp (kleiner), Rückfall auf die JPG, dann Platzhalter.
  function coverImage(file, title, seriesName, number, accent, extraClass, lazy, sizes) {
    var fallback = placeholderCover(title, seriesName, number, accent);
    var base = file ? String(file).replace(/\.(jpe?g|png)$/i, "") : "";
    var hasWebp = file && base !== file;
    var img = el("img", {
      src: file ? COVER_DIR + (hasWebp ? base + "-800.webp" : file) : fallback,
      alt: title,
      loading: lazy === false ? "eager" : "lazy",
      decoding: "async",
      width: "800",
      height: "1280",
      class: (extraClass || "") + (file ? "" : " is-placeholder"),
    });
    if (hasWebp) {
      img.setAttribute("srcset", COVER_DIR + base + "-400.webp 400w, " + COVER_DIR + base + "-800.webp 800w");
      img.setAttribute("sizes", sizes || "(max-width: 760px) 60vw, 330px");
    }
    img.setAttribute("alt", title || "");
    var step = 0;
    img.addEventListener("error", function () {
      step++;
      img.removeAttribute("srcset");
      if (step === 1 && hasWebp) {
        img.setAttribute("src", COVER_DIR + file);
      } else if (img.getAttribute("src") !== fallback) {
        img.setAttribute("src", fallback);
        img.classList.add("is-placeholder");
      }
    });
    return img;
  }

  // ---------- Einfache Felder: data-cfg / data-cfg-href ----------
  function fillText() {
    document.querySelectorAll("[data-cfg]").forEach(function (n) {
      var v = pick(get(n.getAttribute("data-cfg")));
      if (v && typeof v === "string") n.textContent = v;
      else if (!v && n.hasAttribute("data-cfg-hide-empty")) n.hidden = true;
    });
    document.querySelectorAll("[data-cfg-href]").forEach(function (n) {
      var key = n.getAttribute("data-cfg-href");
      var v = pick(get(key));
      if (key === "legal.email" && v) v = "mailto:" + v;
      if (v) n.setAttribute("href", v);
      else n.hidden = true;
    });
  }

  // Text in Wort-Spans zerlegen (für Einblendungen). Bleibt für Screenreader lesbar.
  function splitWords(node, cls) {
    var text = node.textContent.trim();
    node.textContent = "";
    text.split(/\s+/).forEach(function (w, i, arr) {
      var s = el("span", { class: cls, style: "--i:" + i, text: w });
      node.appendChild(s);
      if (i < arr.length - 1) node.appendChild(document.createTextNode(" "));
    });
    return node.querySelectorAll("." + cls);
  }

  // ---------- Bildausschnitte der Szenen ----------
  // x/y = Schwerpunkt (0..1), from/to = senkrechte Kamerafahrt beim Scrollen
  var FOCUS = {
    "glashimmel-leiter": { x: 0.5, from: 0.62, to: 0 },
    "glashimmel-urgewalt": { x: 0.5, from: 1, to: 0 },
    "glashimmel-turm": { x: 0.5, from: 0, to: 0.55 },
    "kino-linse": { x: 0.5, from: 0.95, to: 0.45 },
    "kino-stadt": { x: 0.5, from: 0.25, to: 0.7 },
    "kino-tribunal": { x: 0.5, from: 0.1, to: 0.75 },
  };
  function focusOf(name) {
    return FOCUS[String(name).replace(/-(en|es)$/, "")] || { x: 0.5, from: 0.3, to: 0.6 };
  }
  function whenLoaded(imgs, fn) {
    var left = imgs.length;
    var failed = false;
    imgs.forEach(function (img) {
      img.loading = "eager";
      var ok = function () {
        // decode() verhindert Ruckler beim ersten Hochladen in die Grafikkarte
        var go = function () { if (--left === 0 && !failed) fn(); };
        if (img.decode) img.decode().then(go, go);
        else go();
      };
      if (img.complete && img.naturalWidth) ok();
      else {
        img.addEventListener("load", ok, { once: true });
        img.addEventListener("error", function () { failed = true; }, { once: true });
      }
    });
  }
  function onVisible(node, fn, margin) {
    new IntersectionObserver(function (es) {
      fn(es[es.length - 1].isIntersecting);
    }, { rootMargin: margin || "0px" }).observe(node);
  }
  // Zeichenschleife: läuft nur, solange step() true liefert; senkt bei schwacher
  // Grafik die Auflösung und schaltet notfalls auf die normalen Bilder zurück.
  function loop(gfx, step, giveUp) {
    var raf = 0;
    var last = 0;
    var slow = 0;
    function frame(ts) {
      raf = 0;
      var dt = last ? ts - last : 16;
      last = ts;
      if (dt > 55 && dt < 400) slow++;
      else if (slow > 0) slow -= 0.5;
      if (slow > 14 && !window.__glasTest) {
        slow = 0;
        if (!gfx.lower()) return giveUp();
      }
      if (step(ts / 1000, Math.min(dt, 64) / 16.7)) raf = requestAnimationFrame(frame);
      else last = 0;
    }
    return function () {
      if (!raf) raf = requestAnimationFrame(frame);
    };
  }

  // ---------- Hero ----------
  function renderHero() {
    var hero = document.getElementById("hero");
    if (!hero) return;
    var scenes = get("hero.scenes") || {};
    ["a", "b"].forEach(function (side) {
      var name = pick(side === "a" ? scenes.left : scenes.right);
      var img = hero.querySelector(".hero-side--" + side + " img");
      if (name && img && img.getAttribute("data-scene") !== name) {
        var wide = img.parentNode.querySelector("source");
        if (wide) wide.remove();
        img.src = SCENE_DIR + name + "-800.webp";
        img.srcset = sceneSet(name);
        img.setAttribute("data-scene", name);
      }
    });

    // Überschrift: "|" in config.js trennt die Hälfte je Welt
    var title = hero.querySelector(".hero-title");
    var line = pick(get("hero.tagline"));
    if (title && line) {
      var halves = line.split("|");
      title.textContent = "";
      halves.forEach(function (h, i) {
        if (i) title.appendChild(document.createTextNode(" "));
        title.appendChild(el("span", { class: "hero-half hero-half--" + (i ? "b" : "a"), text: h.trim() }));
      });
      title.classList.toggle("is-single", halves.length < 2);
    }

    var doors = document.getElementById("hero-doors");
    if (doors) {
      (CFG.worlds || []).slice(0, 2).forEach(function (w, i) {
        var s = seriesById(w.series) || {};
        doors.appendChild(
          el("a", { class: "door door--" + (i ? "b" : "a"), href: "#world-" + w.series, style: "--accent:" + (s.accent || "#c8a063") }, [
            el("span", { class: "door-name", text: pick(w.name) }),
            el("span", { class: "door-genre", text: pick(w.genre) }),
            whenText(w.series) ? el("span", { class: "when", text: whenText(w.series) }) : null,
          ])
        );
      });
    }
  }

  function setupHeroMotion() {
    var hero = document.getElementById("hero");
    if (!hero) return;
    var content = hero.querySelector(".hero-content");
    var canvas = hero.querySelector(".hero-glass");
    var imgs = Array.prototype.slice.call(hero.querySelectorAll(".hero-side img"));
    function fallback() {
      hero.classList.remove("has-glass");
      root.classList.add("no-glass");
    }
    if (MOTION && content) {
      onScroll(function (y, vh) {
        if (y > vh * 1.2) return;
        content.style.setProperty("--content-shift", (y * -0.12).toFixed(1) + "px");
        content.style.setProperty("--content-op", clamp(1.15 - y / (vh * 0.7), 0, 1).toFixed(3));
      });
    }
    var gfx = MOTION && canvas && window.GLAS ? window.GLAS.stage(canvas, { mode: "seam", onLost: fallback }) : null;
    if (!gfx || imgs.length < 2) return fallback();

    var REST = 0.5;
    var open = 0; // 0 = heiler Himmel, 1 = zerbrochen
    var start = 0;
    var target = { seam: 0, x: 0, y: 0 };
    var cur = { seam: 0, x: 0, y: 0 };
    var scroll = 0;
    var visible = true;
    var ready = false;
    var fa = focusOf(imgs[0].getAttribute("data-scene"));
    var fb = focusOf(imgs[1].getAttribute("data-scene"));
    function mapA(asp) {
      var up = asp < 0.85;
      var full = window.GLAS.cover(imgs[0], asp, [0, 0, 1, 1], { x: fa.x, y: 0, zoom: 1 });
      var half = up
        ? window.GLAS.cover(imgs[0], asp, [0, 0, 1, 0.56], { x: fa.x, y: 0, zoom: 1.04 })
        : window.GLAS.cover(imgs[0], asp, [-0.06, 0, 0.66, 1], { x: fa.x, y: 0.1, zoom: 1.04 });
      var e = open * open * (3 - 2 * open);
      return full.map(function (v, i) {
        return v + (half[i] - v) * e + (i > 1 ? (i === 2 ? cur.x : cur.y + scroll * 0.6) * 0.012 : 0);
      });
    }
    function mapB(asp) {
      var up = asp < 0.85;
      var m = up
        ? window.GLAS.cover(imgs[1], asp, [0, 0.42, 1, 0.52], { x: 0.68, y: 0.35, zoom: 1.04 })
        : window.GLAS.cover(imgs[1], asp, [0.36, 0, 0.64, 1], { x: 0.72, y: fb.from, zoom: 1.04 });
      m[2] -= cur.x * 0.008;
      m[3] -= cur.y * 0.008;
      return m;
    }
    var kick = loop(gfx, function (ts, f) {
      if (!visible || !ready) return false;
      if (!start) start = ts;
      open = clamp((ts - start - 0.45) / 2.1, 0, 1);
      var ease = 1 - Math.pow(1 - open, 3);
      var k = 1 - Math.pow(0.93, f);
      cur.seam += (target.seam - cur.seam) * k;
      cur.x += (target.x - cur.x) * k;
      cur.y += (target.y - cur.y) * k;
      gfx.draw({
        a: imgs[0], b: imgs[1], mapA: mapA(gfx.aspect), mapB: mapB(gfx.aspect),
        seam: 1.45 + ((gfx.aspect < 0.85 ? 0.47 : REST) - 1.45) * ease + cur.seam * ease - scroll * 0.55,
        t: ts, light: [cur.x * 0.9 + 0.15, cur.y * 0.7 - 0.4],
      });
      return true;
    }, fallback);

    whenLoaded(imgs, function () {
      if (!gfx.resize()) return fallback();
      ready = true;
      hero.classList.add("has-glass");
      kick();
    });
    if (mqFine.matches) {
      hero.addEventListener("pointermove", function (e) {
        var r = hero.getBoundingClientRect();
        target.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
        target.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
        target.seam = target.x * -0.1;
      });
      hero.addEventListener("pointerleave", function () {
        target.x = target.y = target.seam = 0;
      });
    }
    onScroll(function (y, vh) {
      scroll = clamp(y / vh, 0, 1);
    });
    onVisible(hero, function (v) {
      visible = v;
      if (v) kick();
    });
    window.addEventListener("resize", function () {
      if (ready) gfx.resize();
    });
  }

  // Leichte Partikel (Staub, Asche, Sporen). Läuft nur, solange sichtbar.
  function particles(canvas, host, sideOf, opts) {
    var ctx = canvas.getContext("2d");
    if (!ctx) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    var w = 0;
    var h = 0;
    var list = [];
    var running = false;
    var raf = 0;
    var sprites = {};
    // Weicher Leuchtpunkt, einmal vorgezeichnet (schneller als shadowBlur)
    function sprite(key) {
      if (sprites[key]) return sprites[key];
      var c = opts.palette[key] || opts.palette.mix;
      var cv = document.createElement("canvas");
      cv.width = cv.height = 32;
      var g = cv.getContext("2d");
      var grad = g.createRadialGradient(16, 16, 0, 16, 16, 16);
      grad.addColorStop(0, "rgba(" + c + ",1)");
      grad.addColorStop(0.25, "rgba(" + c + ",0.85)");
      grad.addColorStop(1, "rgba(" + c + ",0)");
      g.fillStyle = grad;
      g.fillRect(0, 0, 32, 32);
      sprites[key] = cv;
      return cv;
    }
    function resize() {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(opts.count * clamp((w * h) / (1440 * 900), 0.4, 1.2));
      list = [];
      for (var i = 0; i < n; i++) list.push(spawn(true));
    }
    function spawn(anywhere) {
      return {
        x: Math.random() * w,
        y: anywhere ? Math.random() * h : opts.drift < 0 ? h + 10 : -10,
        r: Math.random() * 1.6 + 0.4,
        vx: (Math.random() - 0.5) * 0.18,
        vy: opts.drift * (0.4 + Math.random() * 1.2),
        a: Math.random() * 0.5 + 0.15,
        ph: Math.random() * Math.PI * 2,
      };
    }
    function frame(ts) {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < list.length; i++) {
        var p = list[i];
        p.ph += 0.01;
        p.x += p.vx + Math.sin(p.ph) * 0.15;
        p.y += p.vy;
        if (p.y < -12 || p.y > h + 12 || p.x < -12 || p.x > w + 12) {
          list[i] = spawn(false);
          continue;
        }
        var side = sideOf ? sideOf(p.x, w) : "mix";
        var spr = sprite(side || "mix");
        var size = p.r * 6;
        ctx.globalAlpha = p.a * (0.6 + 0.4 * Math.sin(p.ph * 2 + ts / 900));
        ctx.drawImage(spr, p.x - size / 2, p.y - size / 2, size, size);
      }
      ctx.globalAlpha = 1;
      if (running) raf = requestAnimationFrame(frame);
    }
    resize();
    var rt;
    window.addEventListener("resize", function () {
      clearTimeout(rt);
      rt = setTimeout(resize, 200);
    });
    new IntersectionObserver(function (entries) {
      var vis = entries[0].isIntersecting;
      if (vis && !running && !document.hidden) {
        running = true;
        raf = requestAnimationFrame(frame);
      } else if (!vis && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    }).observe(host);
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      }
    });
  }

  // ---------- Scroll-Verteiler (ein Listener, rAF-gedrosselt) ----------
  var scrollFns = [];
  var scrollQueued = false;
  function onScroll(fn) {
    scrollFns.push(fn);
  }
  function runScroll() {
    scrollQueued = false;
    var y = window.scrollY || window.pageYOffset;
    var vh = window.innerHeight;
    for (var i = 0; i < scrollFns.length; i++) scrollFns[i](y, vh);
  }
  function queueScroll() {
    if (!scrollQueued) {
      scrollQueued = true;
      requestAnimationFrame(runScroll);
    }
  }

  // ---------- Manifest ----------
  function renderManifest() {
    var node = document.querySelector(".manifest-text");
    if (!node) return;
    var words = splitWords(node, "mw");
    // Schlüsselwörter hervorheben
    var keys = /^(glas|glass|cristal|linse|lens|lente|welten|worlds|mundos|schatten|shadows|sombras)/i;
    words.forEach(function (w) {
      if (keys.test(w.textContent)) w.classList.add("hl");
    });
    if (!MOTION) return;
    var sec = node.closest(".manifest");
    onScroll(function (y, vh) {
      var r = sec.getBoundingClientRect();
      var p = clamp((vh * 0.85 - r.top) / (r.height + vh * 0.1), 0, 1);
      var n = Math.round(p * words.length * 1.15);
      for (var i = 0; i < words.length; i++) words[i].classList.toggle("lit", i < n);
    });
  }

  // ---------- Welten-Kapitel ----------
  // Namenszug im Stil der Reihe; --n (Zeichenzahl) hält lange Namen im Rahmen
  function logoType(tag, cls, text, theme, extra) {
    var attrs = { class: "logo logo--" + theme + " " + cls, text: text, style: "--n:" + Math.max(6, String(text).length) };
    Object.keys(extra || {}).forEach(function (k) { attrs[k] = extra[k]; });
    return el(tag, attrs);
  }

  function renderWorlds() {
    var list = document.getElementById("worlds-list");
    if (!list) return;
    var chapters = [];
    (CFG.worlds || []).forEach(function (w, i) {
      var s = seriesById(w.series) || {};
      var theme = w.theme || (i % 2 ? "brass" : "glass");
      var scenes = (pick(w.scenes) || []).slice(0, 3);
      var motifs = pick(w.motifs) || [];
      var sceneBox = el("div", { class: "chapter-scenes", "aria-hidden": "true" });
      if (scenes.length) {
        scenes.forEach(function (name, k) {
          var img = sceneImg(name, "scene" + (k === 0 ? " is-active" : ""), "100vw");
          img.setAttribute("data-scene", name);
          img.style.objectPosition = "50% " + Math.round(((focusOf(name).from + focusOf(name).to) / 2) * 100) + "%";
          sceneBox.appendChild(img);
        });
      } else if (w.image) {
        sceneBox.appendChild(el("img", { class: "scene is-active", src: COVER_DIR + pick(w.image), alt: "", loading: "lazy", decoding: "async" }));
      }
      var steps = [
        el("div", { class: "step is-active", "data-step": "0" }, [el("p", { class: "step-lead", text: pick(w.lead) })]),
        pick(w.text) ? el("div", { class: "step", "data-step": "1" }, [el("p", { class: "step-body", text: pick(w.text) })]) : null,
        el("div", { class: "step", "data-step": "2" }, [
          motifs.length ? el("ul", { class: "motifs" }, motifs.map(function (m) { return el("li", { text: m }); })) : null,
          el("a", { class: "btn btn-primary", href: "#series-" + w.series }, [t.toSeries + " ", el("span", { class: "arrow", "aria-hidden": "true", text: "→" })]),
        ]),
      ].filter(Boolean);
      var art = el("article", {
        class: "chapter chapter--" + theme,
        id: "world-" + w.series,
        "data-world": w.series,
        style: "--accent:" + (s.accent || "#c8a063"),
        "aria-labelledby": "world-title-" + w.series,
      }, [
        el("div", { class: "chapter-stage" }, [
          sceneBox,
          el("canvas", { class: "chapter-glass", "aria-hidden": "true" }),
          el("canvas", { class: "chapter-canvas", "aria-hidden": "true" }),
          el("div", { class: "chapter-shade", "aria-hidden": "true" }),
          el("div", { class: "wrap chapter-ui" }, [
            el("header", { class: "chapter-head" }, [
              logoType("h2", "chapter-name", pick(w.name), theme, { id: "world-title-" + w.series }),
              el("p", { class: "chapter-genre", text: pick(w.genre) }),
              whenText(w.series) ? el("p", { class: "when", text: whenText(w.series) }) : null,
            ]),
            el("div", { class: "chapter-steps" }, steps),
          ]),
          el("div", { class: "chapter-climb", "aria-hidden": "true" }, [el("i")]),
        ]),
      ]);
      list.appendChild(art);
      chapters.push({ node: art, steps: steps, scenes: Array.prototype.slice.call(sceneBox.querySelectorAll(".scene")), theme: theme, step: 0 });
    });
    return chapters;
  }

  // Szenenwechsel: Bild k -> k+1 im Scrollbereich CUTS[k]
  var CUTS = [[0.2, 0.46], [0.56, 0.82]];

  function setupChapters(chapters) {
    if (!chapters || !chapters.length) return;
    if (!MOTION) return;
    root.classList.add("is-scrolly");
    chapters.forEach(function (c) {
      var stage = c.node.querySelector(".chapter-stage");
      var canvas = c.node.querySelector(".chapter-canvas");
      if (canvas) {
        particles(canvas, stage, null, c.theme === "glass"
          ? { count: 40, palette: { mix: [215, 210, 205] }, drift: 0.22 }
          : { count: 40, palette: { mix: [255, 214, 140] }, drift: -0.16 });
      }
      var target = 0;
      var cur = 0;
      var near = false;
      var gfx = null;
      var ready = false;
      var kick = null;
      function noGlass() {
        ready = false;
        c.node.classList.remove("has-glass");
      }
      function mapOf(k, p) {
        var img = c.scenes[k];
        var f = focusOf(img.getAttribute("data-scene"));
        // Kamerafahrt läuft über die Zeit, in der die Szene zu sehen ist
        var a = k === 0 ? 0 : CUTS[k - 1][0];
        var b = CUTS[k] ? CUTS[k][1] : 1;
        var q = clamp((p - a) / (b - a), 0, 1);
        q = q * q * (3 - 2 * q);
        var up = gfx.aspect < 0.85;
        return window.GLAS.cover(img, gfx.aspect, up ? [0, 0, 1, 0.68] : [0, 0, 1, 1], {
          x: f.x, y: up ? 0.35 : f.from + (f.to - f.from) * q, zoom: 1.12 - 0.1 * q,
        });
      }
      function begin() {
        if (gfx || !window.GLAS || c.scenes.length < 2) return;
        gfx = window.GLAS.stage(c.node.querySelector(".chapter-glass"), { mode: c.theme === "glass" ? "glass" : "lens", onLost: noGlass });
        if (!gfx) return;
        kick = loop(gfx, function (ts, f) {
          if (!ready || !near) return false;
          cur += (target - cur) * (1 - Math.pow(0.86, f));
          if (Math.abs(target - cur) < 0.0002) cur = target;
          var k = 0;
          while (k < c.scenes.length - 1 && CUTS[k] && cur >= CUTS[k][1]) k++;
          var cut = CUTS[k];
          var has = k < c.scenes.length - 1 && cut;
          gfx.draw({
            a: c.scenes[k], mapA: mapOf(k, cur),
            b: has ? c.scenes[k + 1] : null, mapB: has ? mapOf(k + 1, cur) : null,
            p: has ? clamp((cur - cut[0]) / (cut[1] - cut[0]), 0, 1) : 0,
            t: ts, light: [0.25, -0.7],
            impact: gfx.aspect < 0.85 ? [0.55, 0.28] : [0.55, 0.42],
          });
          return cur !== target;
        }, noGlass);
        whenLoaded(c.scenes, function () {
          if (!gfx.resize()) return;
          ready = true;
          c.node.classList.add("has-glass");
          kick();
        });
        window.addEventListener("resize", function () {
          if (ready && gfx.resize()) kick();
        });
      }
      onVisible(stage, function (v) {
        near = v;
        if (v) begin();
        if (v && kick) kick();
      }, "60% 0px");
      onScroll(function (y, vh) {
        var r = c.node.getBoundingClientRect();
        if (r.bottom < -vh || r.top > vh * 2) return;
        var p = clamp(-r.top / (r.height - vh), 0, 1);
        target = p;
        if (kick) kick();
        c.node.style.setProperty("--p", p.toFixed(4));
        var n = c.steps.length;
        var step = 0;
        while (step < n - 1 && CUTS[step] && p > (CUTS[step][0] + CUTS[step][1]) / 2) step++;
        if (step !== c.step) {
          c.step = step;
          c.steps.forEach(function (s, k) {
            s.classList.toggle("is-active", k === step);
          });
          c.scenes.forEach(function (s, k) {
            s.classList.toggle("is-active", k === Math.min(step, c.scenes.length - 1));
          });
        }
      });
    });
  }

  // ---------- Erscheinungsplan ----------
  function renderPlan() {
    var list = document.getElementById("books-list");
    var plan = CFG.releasePlan || {};
    if (!list || plan.enabled === false || !(plan.years || []).length) return;
    var cards = plan.years.map(function (y, i) {
      var s = seriesById(y.series);
      if (!s) return null;
      var w = worldById(y.series) || {};
      var name = pick(y.scene);
      var img = name ? sceneImg(name, "plan-scene", "(max-width: 860px) 100vw, 50vw") : null;
      if (img) img.style.objectPosition = "50% " + Math.round(((focusOf(name).from + focusOf(name).to) / 2) * 100) + "%";
      return el("li", { class: "plan-card", style: "--accent:" + (s.accent || "#c8a063") + ";--d:" + i * 0.12 + "s", "data-reveal": "" }, [
        img,
        el("a", { class: "plan-link", href: "#series-" + s.id }, [
          el("span", { class: "plan-year", text: String(y.year) }),
          el("span", { class: "plan-name", text: pick(w.name) || pick(s.name) }),
          el("span", { class: "plan-note", text: t.allYear }),
        ]),
        el("ol", { class: "plan-steps" }, (y.order || LANGS).map(function (l, k) {
          return el("li", { class: l === LANG ? "is-current" : "" }, [
            el("span", { class: "plan-step", text: t.steps[k] || "" }),
            el("strong", { text: t.planLangs[l] || l.toUpperCase() }),
          ]);
        })),
      ]);
    }).filter(Boolean);
    list.parentNode.insertBefore(el("div", { class: "wrap plan", id: "plan" }, [
      el("h3", { class: "plan-title", text: pick(plan.title) }),
      el("ol", { class: "plan-cards" }, cards),
    ]), list);
  }

  // ---------- Bibliothek ----------
  function editionsRow(amazon) {
    if (!amazon || typeof amazon !== "object") return null;
    var items = LANGS.filter(function (l) {
      return isRealUrl(amazon[l]);
    });
    if (items.length < 2) return null;
    return el("p", { class: "editions" }, [el("span", { class: "editions-label", text: t.editions })].concat(
      items.map(function (l) {
        return el("a", {
          href: amazon[l],
          target: "_blank",
          rel: "noopener nofollow",
          hreflang: l,
          title: "Amazon – " + t.langNames[l],
          class: l === LANG ? "is-current" : "",
          text: l.toUpperCase(),
        });
      })
    ));
  }

  function book3d(b, s, seriesName, k) {
    var title = pick(b.title);
    return el("div", { class: "book3d", "data-k": String(k), "aria-hidden": k === 0 ? null : "true" }, [
      el("div", { class: "book3d-inner" }, [
        el("div", { class: "book3d-front" }, [coverImage(pick(b.cover), title, seriesName, b.number, s.accent)]),
        el("div", { class: "book3d-spine" }),
        el("div", { class: "book3d-pages" }),
        el("div", { class: "book3d-back" }),
      ]),
    ]);
  }

  function renderBooks() {
    var rootEl = document.getElementById("books-list");
    if (!rootEl) return;
    (CFG.series || []).forEach(function (s, si) {
      var seriesName = pick(s.name);
      var books = s.books || [];
      var visual = el("div", { class: "showcase-visual" }, [el("div", { class: "showcase-floor", "aria-hidden": "true" })]);
      var info = el("div", { class: "vols" });
      var world = (CFG.worlds || []).filter(function (w) { return w.series === s.id; })[0] || {};
      var theme = world.theme || (si % 2 ? "brass" : "glass");
      // Hintergrund: die Szene des gewählten Bands
      var backdrop = el("div", { class: "shelf-backdrop", "aria-hidden": "true" });
      var backs = books.map(function (b, k) {
        var name = (pick(world.scenes) || [])[k];
        if (!name) return null;
        var im = sceneImg(name, "shelf-scene", "(max-width: 980px) 400px, 800px");
        backdrop.appendChild(im);
        return im;
      });
      var tabs = el("div", { class: "vol-tabs", role: "tablist", "aria-label": t.volumes + ": " + seriesName });
      var books3d = [];
      var panels = [];
      var tabBtns = [];

      books.forEach(function (b, k) {
        var title = pick(b.title);
        var amazon = pickExact(b.amazon);
        var deLink = b.amazon && b.amazon.de;
        var release = pickExact(b.release) || (planOf(s.id) || {}).year;
        var upcoming = isUpcoming(s.id);
        var actions = [];
        if (isRealUrl(amazon)) {
          actions.push(el("a", { class: "btn btn-primary magnetic", href: amazon, target: "_blank", rel: "noopener nofollow" }, [(upcoming ? t.look : t.buy) + " ", el("span", { class: "arrow", "aria-hidden": "true", text: "↗" })]));
        } else if (LANG !== "de" && isRealUrl(deLink)) {
          actions.push(el("a", { class: "btn btn-quiet", href: deLink, target: "_blank", rel: "noopener nofollow", hreflang: "de", text: upcoming ? t.deLook : t.deEdition }));
        }
        var pid = "vol-" + s.id + "-" + k;
        var tid = "tab-" + s.id + "-" + k;
        var bk = book3d(b, s, seriesName, k);
        visual.appendChild(bk);
        books3d.push(bk);
        var panel = el("div", { class: "vol", id: pid, role: "tabpanel", "aria-labelledby": tid, hidden: k !== 0 }, [
          el("p", { class: "vol-number caps", text: t.volume + " " + (b.number || k + 1) }),
          el("h4", { class: "vol-title", text: title }),
          pick(b.hook) ? el("p", { class: "vol-hook", text: pick(b.hook) }) : null,
          release ? el("p", { class: "vol-when" }, [t.editionWhen + " ", el("strong", { text: String(release) })]) : null,
          el("div", { class: "vol-actions" }, actions),
          editionsRow(b.amazon),
        ]);
        info.appendChild(panel);
        panels.push(panel);
        var btn = el("button", { class: "vol-tab", type: "button", role: "tab", id: tid, "aria-controls": pid, "aria-selected": k === 0 ? "true" : "false", tabindex: k === 0 ? "0" : "-1" }, [
          el("span", { class: "vol-tab-num", text: t.volume + " " + (b.number || k + 1) }),
          el("span", { class: "vol-tab-title", text: title }),
        ]);
        tabs.appendChild(btn);
        tabBtns.push(btn);
      });

      var chosen = 0;
      function select(k, focus) {
        chosen = k;
        var n = books3d.length;
        books3d.forEach(function (bk, j) {
          // Karussell: gewählter Band vorn, die anderen links und rechts dahinter
          var d = (j - k + n) % n;
          bk.classList.toggle("is-active", d === 0);
          bk.classList.toggle("is-right", d === 1);
          bk.classList.toggle("is-left", d > 1 && d === n - 1);
          bk.classList.toggle("is-far", d > 1 && d < n - 1);
          if (j === k) bk.removeAttribute("aria-hidden");
          else bk.setAttribute("aria-hidden", "true");
        });
        panels.forEach(function (p, j) {
          p.hidden = j !== k;
        });
        tabBtns.forEach(function (b, j) {
          b.setAttribute("aria-selected", j === k ? "true" : "false");
          b.tabIndex = j === k ? 0 : -1;
        });
        if (focus) tabBtns[k].focus();
        backs.forEach(function (im, j) {
          if (im) im.classList.toggle("is-active", j === k);
        });
      }
      tabBtns.forEach(function (b, k) {
        b.addEventListener("click", function () {
          select(k);
        });
        b.addEventListener("keydown", function (e) {
          var n = tabBtns.length;
          var to = null;
          if (e.key === "ArrowRight" || e.key === "ArrowDown") to = (k + 1) % n;
          else if (e.key === "ArrowLeft" || e.key === "ArrowUp") to = (k - 1 + n) % n;
          else if (e.key === "Home") to = 0;
          else if (e.key === "End") to = n - 1;
          if (to !== null) {
            e.preventDefault();
            select(to, true);
          }
        });
      });
      // 3D-Neigung mit der Maus
      if (MOTION && mqFine.matches) {
        visual.addEventListener("pointermove", function (e) {
          var r = visual.getBoundingClientRect();
          var x = (e.clientX - r.left) / r.width - 0.5;
          var y = (e.clientY - r.top) / r.height - 0.5;
          books3d.forEach(function (bk) {
            bk.style.setProperty("--ry", (x * 34).toFixed(2) + "deg");
            bk.style.setProperty("--rx", (y * -14).toFixed(2) + "deg");
            bk.style.setProperty("--gloss", (60 - x * 80).toFixed(1) + "%");
          });
        });
        visual.addEventListener("pointerleave", function () {
          books3d.forEach(function (bk) {
            bk.style.setProperty("--ry", "0deg");
            bk.style.setProperty("--rx", "0deg");
            bk.style.setProperty("--gloss", "60%");
          });
        });
      }
      // Klick: vorderes Buch öffnet den Kauflink, die hinteren kommen nach vorn
      var swiped = false;
      visual.addEventListener("click", function (e) {
        var hit = e.target.closest(".book3d");
        if (!hit || swiped) return;
        var k = books3d.indexOf(hit);
        if (k !== chosen) return select(k);
        var link = panels[k] && panels[k].querySelector("a.btn");
        if (link) link.click();
      });
      // Wischen am Handy
      var sx = null;
      visual.addEventListener("touchstart", function (e) {
        sx = e.touches[0].clientX;
        swiped = false;
      }, { passive: true });
      visual.addEventListener("touchend", function (e) {
        if (sx === null) return;
        var dx = e.changedTouches[0].clientX - sx;
        sx = null;
        if (Math.abs(dx) < 40) return;
        swiped = true;
        select((chosen + (dx < 0 ? 1 : -1) + books3d.length) % books3d.length);
      }, { passive: true });

      var seriesLink = pickExact(s.amazon);
      var section = el("section", { class: "shelf-series shelf-series--" + theme, id: "series-" + s.id, "data-world": s.id, style: "--accent:" + (s.accent || "#c8a063") }, [
        backdrop,
        el("div", { class: "wrap shelf-grid" }, [
          visual,
          el("div", { class: "shelf-info", "data-reveal": "" }, [
            el("header", { class: "series-head" }, [
              logoType("h3", "series-name", seriesName, theme),
              el("p", { class: "series-genre", text: pick(s.genre) }),
            ]),
            info,
            tabs,
            isRealUrl(seriesLink) ? el("a", { class: "link-arrow", href: seriesLink, target: "_blank", rel: "noopener nofollow", text: t.seriesBuy }) : null,
          ]),
        ]),
      ]);
      rootEl.appendChild(section);
      select(0);
    });
  }

  // ---------- Leseprobe / Newsletter ----------
  // Das Formular ist immer sichtbar. Ist in config.js noch keine Formular-
  // Adresse eingetragen, wird nichts gesendet, sondern eine freundliche
  // "bald verfügbar"-Meldung gezeigt.
  // Schalter newsletterEnabled (config.js): blendet Leseprobe-/Newsletter-
  // Bereich, Menüpunkt und die passenden Datenschutz-Abschnitte ein oder aus.
  function applyNewsletterFlag() {
    var on = CFG.newsletterEnabled === true;
    document.querySelectorAll('[data-when="newsletter"]').forEach(function (n) {
      n.hidden = !on;
    });
    document.querySelectorAll('[data-when="no-newsletter"]').forEach(function (n) {
      n.hidden = on;
    });
    var section = document.getElementById("sample");
    if (section) section.hidden = !on;
    document.querySelectorAll('[data-requires="sample"]').forEach(function (n) {
      n.hidden = !on;
    });
    return on;
  }

  function renderNewsletter() {
    if (!applyNewsletterFlag()) return; // Newsletter deaktiviert: nichts bauen, nichts senden
    var box = document.getElementById("newsletter-box");
    if (!box) return;
    var nl = CFG.newsletter || {};
    // Formular-Adresse: newsletterActionUrl (neu) oder newsletter.formAction (alt)
    var action = pickExact(CFG.newsletterActionUrl) || pick(CFG.newsletterActionUrl) || pickExact(nl.formAction) || pick(nl.formAction);
    var live = isRealUrl(action);
    // Anbieter automatisch an der Adresse erkennen
    var provider = (nl.provider && nl.provider !== "none" && nl.provider !== "auto")
      ? nl.provider.toLowerCase()
      : /mailerlite/i.test(action) ? "mailerlite" : "brevo";
    var direct = isRealUrl(nl.directSampleUrl) ? nl.directSampleUrl : "";
    var askName = nl.askFirstName !== false;

    var iframeName = "nl-target";
    var emailName = provider === "mailerlite" ? "fields[email]" : "EMAIL";
    var nameField = provider === "mailerlite" ? "fields[name]" : nl.firstNameField || "VORNAME";

    var email = el("input", { type: "email", id: "nl-email", name: emailName, required: true, autocomplete: "email", placeholder: t.emailPh });
    var first = askName ? el("input", { type: "text", id: "nl-name", name: nameField, autocomplete: "given-name", placeholder: t.namePh }) : null;
    var consent = el("input", { type: "checkbox", id: "nl-consent", required: true });
    var privacyHref = { de: "datenschutz.html", en: "privacy.html", es: "privacidad.html" }[LANG] + "#newsletter";
    var button = el("button", { type: "submit", class: "btn btn-primary", text: t.submit });
    var msg = el("p", { class: "nl-msg", role: "status", "aria-live": "polite" });

    var hidden = [];
    if (live && provider === "brevo") {
      hidden.push(el("input", { type: "hidden", name: "OPT_IN", value: "1" }));
      hidden.push(el("input", { type: "hidden", name: "locale", value: LANG }));
      hidden.push(el("input", { type: "hidden", name: "html_type", value: "simple" }));
      hidden.push(el("input", { type: "text", name: "email_address_check", value: "", class: "hp", tabindex: "-1", autocomplete: "off", "aria-hidden": "true" }));
    } else if (live) {
      hidden.push(el("input", { type: "hidden", name: "ml-submit", value: "1" }));
      hidden.push(el("input", { type: "hidden", name: "anticsrf", value: "true" }));
    }

    var form = el(
      "form",
      { class: "nl-form", method: "POST", action: live ? action : null, target: live ? iframeName : null, novalidate: true },
      [
        first ? el("label", { class: "field" }, [el("span", { class: "field-label", text: t.firstName }), first]) : null,
        el("label", { class: "field" }, [el("span", { class: "field-label", text: t.email }), email]),
        el("label", { for: "nl-consent", class: "nl-consent" }, [
          consent,
          el("span", {}, [t.consent + " ", el("a", { href: privacyHref, text: t.privacy }), "."]),
        ]),
        el("div", { class: "nl-submit" }, [button]),
      ].concat(hidden)
    );

    form.addEventListener("submit", function (e) {
      msg.textContent = "";
      msg.className = "nl-msg";
      var fail = function (text, focusEl) {
        e.preventDefault();
        msg.textContent = text;
        msg.classList.add("err");
        focusEl.focus();
      };
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) return fail(t.needEmail, email);
      if (!consent.checked) return fail(t.needConsent, consent);

      if (!live) {
        // Noch kein Newsletter-Tool eingetragen: nichts senden, nur Hinweis.
        e.preventDefault();
        form.hidden = true;
        msg.textContent = t.soonThanks;
        msg.classList.add("ok");
        return;
      }
      button.disabled = true;
      button.textContent = t.sending;
      setTimeout(function () {
        form.hidden = true;
        msg.textContent = t.success;
        msg.classList.add("ok");
      }, 600);
    });

    box.appendChild(form);
    box.appendChild(msg);
    if (live) box.appendChild(el("iframe", { name: iframeName, title: "newsletter", hidden: true, tabindex: "-1" }));
    if (direct) {
      box.appendChild(el("p", { class: "nl-direct" }, [el("a", { class: "link-arrow", href: direct, target: "_blank", rel: "noopener", text: t.direct })]));
    }
  }

  // ---------- Social-Media-Icons (Pfade: Simple Icons, CC0) ----------
  var SOCIAL = [
    ["instagram", "Instagram"],
    ["threads", "Threads"],
    ["bluesky", "Bluesky"],
    ["mastodon", "Mastodon"],
    ["tiktok", "TikTok"],
    ["youtube", "YouTube"],
    ["tumblr", "Tumblr"],
    ["facebook", "Facebook"],
    ["pinterest", "Pinterest"],
    ["goodreads", "Goodreads"],
    ["telegram", "Telegram"],
    ["x", "X"],
  ];
  var ICONS = {
    threads: "M18.263 11.097c-.03-3.486-1.92-5.586-5.111-5.586-2.13 0-3.922.963-4.863 2.499l2.062 1.438c.535-.843 1.272-1.543 2.628-1.543 1.528 0 2.318.85 2.544 2.431a15 15 0 0 0-2.236-.173c-4.125 0-6.068 1.867-6.068 4.336s1.943 3.99 4.804 3.99c3.139 0 5.013-2.115 5.781-4.735.798.361 1.348 1.204 1.348 2.47 0 3.387-3.907 5.232-7.22 5.232-4.885 0-8.077-3.207-8.077-8.424 0-6.392 4.223-10.487 9.9-10.487 3.808 0 5.69 1.671 6.97 3.914l2.108-1.475C21.44 2.078 18.331 0 13.663 0 6.227 0 1.168 5.277 1.168 12.934c0 7 4.953 11.066 10.856 11.066 4.878 0 9.809-2.846 9.809-7.716 0-2.545-1.46-4.231-3.569-5.187m-6.33 4.855c-1.077 0-2.026-.512-2.026-1.453 0-1.483 1.822-1.934 3.606-1.934.678 0 1.34.045 1.927.173-.422 1.927-1.671 3.215-3.508 3.214Z",
    telegram: "M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z",
    youtube: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
    instagram: "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077",
    bluesky: "M5.202 2.857C7.954 4.922 10.913 9.11 12 11.358c1.087-2.247 4.046-6.436 6.798-8.501C20.783 1.366 24 .213 24 3.883c0 .732-.42 6.156-.667 7.037-.856 3.061-3.978 3.842-6.755 3.37 4.854.826 6.089 3.562 3.422 6.299-5.065 5.196-7.28-1.304-7.847-2.97-.104-.305-.152-.448-.153-.327 0-.121-.05.022-.153.327-.568 1.666-2.782 8.166-7.847 2.97-2.667-2.737-1.432-5.473 3.422-6.3-2.777.473-5.899-.308-6.755-3.369C.42 10.04 0 4.615 0 3.883c0-3.67 3.217-2.517 5.202-1.026",
    mastodon: "M23.268 5.313c-.35-2.578-2.617-4.61-5.304-5.004C17.51.242 15.792 0 11.813 0h-.03c-3.98 0-4.835.242-5.288.309C3.882.692 1.496 2.518.917 5.127.64 6.412.61 7.837.661 9.143c.074 1.874.088 3.745.26 5.611.118 1.24.325 2.47.62 3.68.55 2.237 2.777 4.098 4.96 4.857 2.336.792 4.849.923 7.256.38.265-.061.527-.132.786-.213.585-.184 1.27-.39 1.774-.753a.057.057 0 0 0 .023-.043v-1.809a.052.052 0 0 0-.02-.041.053.053 0 0 0-.046-.01 20.282 20.282 0 0 1-4.709.545c-2.73 0-3.463-1.284-3.674-1.818a5.593 5.593 0 0 1-.319-1.433.053.053 0 0 1 .066-.054c1.517.363 3.072.546 4.632.546.376 0 .75 0 1.125-.01 1.57-.044 3.224-.124 4.768-.422.038-.008.077-.015.11-.024 2.435-.464 4.753-1.92 4.989-5.604.008-.145.03-1.52.03-1.67.002-.512.167-3.63-.024-5.545zm-3.748 9.195h-2.561V8.29c0-1.309-.55-1.976-1.67-1.976-1.23 0-1.846.79-1.846 2.35v3.403h-2.546V8.663c0-1.56-.617-2.35-1.848-2.35-1.112 0-1.668.668-1.67 1.977v6.218H4.822V8.102c0-1.31.337-2.35 1.011-3.12.696-.77 1.608-1.164 2.74-1.164 1.311 0 2.302.5 2.962 1.498l.638 1.06.638-1.06c.66-.999 1.65-1.498 2.96-1.498 1.13 0 2.043.395 2.74 1.164.675.77 1.012 1.81 1.012 3.12z",
    tumblr: "M14.563 24c-5.093 0-7.031-3.756-7.031-6.411V9.747H5.116V6.648c3.63-1.313 4.512-4.596 4.71-6.469C9.84.051 9.941 0 9.999 0h3.517v6.114h4.801v3.633h-4.82v7.47c.016 1.001.375 2.371 2.207 2.371h.09c.631-.02 1.486-.205 1.936-.419l1.156 3.425c-.436.636-2.4 1.374-4.156 1.404h-.178l.011.002z",
    facebook: "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z",
    pinterest: "M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z",
    goodreads: "M17.346.026c.422-.083.859.037 1.179.325.346.284.55.705.557 1.153-.023.457-.247.88-.612 1.156l-2.182 1.748a.601.601 0 0 0-.255.43.52.52 0 0 0 .11.424 5.886 5.886 0 0 1 .832 6.58c-1.394 2.79-4.503 3.99-7.501 2.927a.792.792 0 0 0-.499-.01c-.224.07-.303.18-.453.383l-.014.02-.941 1.254s-.792.985.457.935c3.027-.119 3.817-.119 5.439-.01 2.641.18 3.806 1.903 3.806 3.275 0 1.623-1.036 3.383-3.809 3.383a117.46 117.46 0 0 0-5.517-.03c-.31.005-.597.013-.835.02-.228.006-.41.011-.52.011-.712 0-1.648-.186-1.66-1.068-.008-.729.624-1.12 1.11-1.172.43-.045.815.007 1.24.064.252.034.518.07.815.088.185.011.366.025.552.038.53.038 1.102.08 1.926.087.427.005.759.01 1.025.015.695.012.941.016 1.28-.015 1.248-.112 1.832-.61 1.832-1.376 0-.805-.584-1.264-1.698-1.414-1.564-.213-2.33-.163-3.72-.074a87.66 87.66 0 0 1-1.669.095c-.608.029-2.449.026-2.682-1.492-.053-.416-.073-1.116.807-2.325l.75-1.003c.36-.49.582-.898.053-1.559 0 0-.39-.468-.52-.638-1.215-1.587-1.512-4.08-.448-6.114 1.577-3.011 5.4-4.26 8.37-2.581.253.143.438.203.655.163.201-.032.27-.167.363-.344.02-.04.042-.082.067-.126.004-.01.241-.465.535-1.028l.734-1.41a1.493 1.493 0 0 1 1.041-.785ZM9.193 13.243c1.854.903 3.912.208 5.254-2.47 1.352-2.699.827-5.11-1.041-6.023C10.918 3.537 8.81 5.831 8.017 7.41c-1.355 2.698-.717 4.886 1.147 5.818Z",
    tiktok: "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z",
    x: "M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z",

  };
  function socialIcon(key) {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    var path = document.createElementNS(ns, "path");
    path.setAttribute("d", ICONS[key]);
    svg.appendChild(path);
    return svg;
  }
  function renderSocial() {
    var s = CFG.social || {};
    var items = SOCIAL.filter(function (it) {
      return isRealUrl(s[it[0]]);
    });
    function iconRow() {
      var row = el("ul", { class: "social-icons" });
      items.forEach(function (it) {
        var a = el("a", { href: s[it[0]], target: "_blank", rel: it[0] === "mastodon" ? "me noopener" : "noopener", title: it[1], "aria-label": it[1] });
        a.appendChild(socialIcon(it[0]));
        var li = el("li");
        li.appendChild(a);
        row.appendChild(li);
      });
      return row;
    }
    document.querySelectorAll(".social-links").forEach(function (wrap) {
      wrap.textContent = "";
      if (isRealUrl(s.amazonAuthorPage)) {
        wrap.appendChild(el("a", { class: "btn btn-quiet", href: s.amazonAuthorPage, target: "_blank", rel: "noopener", text: t.authorPage }));
      }
      if (items.length) wrap.appendChild(iconRow());
      wrap.hidden = !wrap.children.length;
    });
    document.querySelectorAll(".hero-social").forEach(function (wrap) {
      var old = wrap.querySelector(".social-icons");
      if (old) old.remove();
      if (items.length) wrap.appendChild(iconRow());
      wrap.hidden = !items.length;
    });
    document.querySelectorAll(".footer-social").forEach(function (wrap) {
      wrap.textContent = "";
      if (items.length) wrap.appendChild(iconRow());
      wrap.hidden = !items.length;
    });
  }

  // ---------- Schlussakt: erster Band als Einstieg ----------
  function renderFinale() {
    var sec = document.getElementById("finale");
    if (!sec) return;
    var f = CFG.finale || {};
    if (f.enabled === false) {
      sec.hidden = true;
      return;
    }
    var s = seriesById(f.series || ((CFG.series || [])[0] || {}).id) || (CFG.series || [])[0];
    if (!s) {
      sec.hidden = true;
      return;
    }
    var b = (s.books || [])[f.book || 0];
    if (!b) return;
    sec.style.setProperty("--accent", s.accent || "#c8a063");
    var title = pick(b.title);
    var holder = document.getElementById("finale-book");
    if (holder) {
      holder.textContent = "";
      var cover = coverImage(pick(b.cover), title, pick(s.name), b.number, s.accent, "", true, "(max-width: 760px) 52vw, 300px");
      holder.appendChild(el("div", { class: "finale-cover" }, [cover]));
    }
    var box = document.getElementById("finale-actions");
    var link = pickExact(b.amazon);
    if (!isRealUrl(link) && b.amazon) link = b.amazon.de;
    if (box && isRealUrl(link)) {
      box.insertBefore(
        el("a", { class: "btn btn-primary magnetic", href: link, target: "_blank", rel: "noopener nofollow" }, [(isUpcoming(s.id) ? t.look : t.buy) + " ", el("span", { class: "arrow", "aria-hidden": "true", text: "↗" })]),
        box.firstChild
      );
    }
  }

  // ---------- Hörprobe (Hörbuch-Ausschnitte, kein Autoplay) ----------
  function fmtTime(sec) {
    sec = Math.max(0, Math.round(sec || 0));
    return Math.floor(sec / 60) + ":" + ("0" + (sec % 60)).slice(-2);
  }
  function renderListen() {
    var cfg = CFG.listen || {};
    var section = document.getElementById("listen");
    var box = document.getElementById("listen-box");
    // je Sprache eigene Aufnahme (audio.en / audio.es), sonst die deutsche mit Hinweis
    var samples = (cfg.samples || []).filter(function (x) {
      return x && x.file;
    }).map(function (x) {
      var own = x.audio && x.audio[LANG];
      if (own && own.file) return Object.assign({}, x, own, { nativeAudio: true });
      return Object.assign({}, x, { nativeAudio: LANG === "de" });
    });
    if (!section || !box || cfg.enabled === false || !samples.length) return;
    section.hidden = false;
    document.querySelectorAll('[data-requires="listen"]').forEach(function (n) {
      n.hidden = false;
    });
    var audio = new Audio();
    audio.preload = "none";
    var current = -1;
    var BARS = 96;

    var cover = el("div", { class: "listen-cover" });
    var meta = el("p", { class: "listen-meta caps" });
    var title = el("h3", { class: "listen-title" });
    var playBtn = el("button", { class: "listen-play", type: "button", "aria-label": t.listenPlay }, [
      el("span", { class: "listen-play-ring", "aria-hidden": "true" }),
      el("span", { class: "listen-play-icon", "aria-hidden": "true" }),
    ]);
    var bars = el("div", { class: "listen-bars", "aria-hidden": "true" });
    var seek = el("input", { class: "listen-seek", type: "range", min: "0", max: "1000", step: "1", value: "0", "aria-label": t.listenSeek });
    var wave = el("div", { class: "listen-wave" }, [bars, seek]);
    var timeNow = el("span", { class: "listen-now", text: "0:00" });
    var timeAll = el("span", { class: "listen-all" });
    var note = el("p", { class: "listen-note" });
    var list = el("div", { class: "listen-list", role: "group", "aria-label": t.listenChoose });
    var items = [];

    function bookOf(x) {
      var s = seriesById(x.series);
      var b = s && (s.books || [])[x.book || 0];
      return { s: s, b: b };
    }
    function peaksOf(x) {
      var str = String(x.peaks || "");
      var out = [];
      for (var i = 0; i < BARS; i++) {
        var c = str.charAt(Math.floor((i * str.length) / BARS));
        var v = c ? parseInt(c, 36) / 35 : 0.35 + 0.3 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.37));
        out.push(clamp(isNaN(v) ? 0.4 : v, 0.08, 1));
      }
      return out;
    }
    function drawBars(x) {
      bars.textContent = "";
      peaksOf(x).forEach(function (v) {
        var i = el("i");
        i.style.setProperty("--h", (v * 100).toFixed(1) + "%");
        bars.appendChild(i);
      });
    }
    function setProgress(k) {
      k = clamp(k || 0, 0, 1);
      wave.style.setProperty("--p", (k * 100).toFixed(2) + "%");
      seek.value = String(Math.round(k * 1000));
      var dur = audio.duration && isFinite(audio.duration) ? audio.duration : samples[current].duration || 0;
      seek.setAttribute("aria-valuetext", fmtTime(k * dur) + " / " + fmtTime(dur));
    }
    function setPlaying(on) {
      box.classList.toggle("is-playing", on);
      playBtn.setAttribute("aria-label", on ? t.listenPause : t.listenPlay);
      document.dispatchEvent(new CustomEvent("site:voice", { detail: { playing: on } }));
    }
    function select(k, autoplay) {
      if (k === current) return;
      var wasPlaying = !audio.paused;
      audio.pause();
      current = k;
      var x = samples[k];
      var info = bookOf(x);
      var seriesName = info.s ? pick(info.s.name) : "";
      var bookTitle = info.b ? pick(info.b.title) : "";
      var number = info.b ? info.b.number || (x.book || 0) + 1 : "";
      audio.src = AUDIO_DIR + x.file;
      audio.preload = "none";
      cover.textContent = "";
      if (info.b) cover.appendChild(coverImage(pick(info.b.cover), bookTitle, seriesName, number, info.s.accent, "", true, "(max-width: 760px) 68px, 104px"));
      box.style.setProperty("--accent", (info.s && info.s.accent) || "");
      meta.textContent = [t.listenFrom, number ? t.volume + " " + number : "", bookTitle].filter(Boolean).join(" · ");
      title.textContent = pick(x.label) || "";
      timeAll.textContent = fmtTime(x.duration);
      timeNow.textContent = "0:00";
      note.textContent = [pick(x.note), x.nativeAudio ? "" : t.listenAudioLang].filter(Boolean).join(" · ");
      note.hidden = !note.textContent;
      drawBars(x);
      setProgress(0);
      items.forEach(function (b, j) {
        b.setAttribute("aria-pressed", j === k ? "true" : "false");
      });
      if (autoplay || wasPlaying) play();
    }
    function play() {
      var pr = audio.play();
      if (pr && pr.catch) pr.catch(function () {
        setPlaying(false);
      });
    }
    playBtn.addEventListener("click", function () {
      if (audio.paused) play();
      else audio.pause();
    });
    audio.addEventListener("play", function () {
      setPlaying(true);
    });
    audio.addEventListener("pause", function () {
      setPlaying(false);
    });
    audio.addEventListener("ended", function () {
      setPlaying(false);
      setProgress(0);
      timeNow.textContent = "0:00";
    });
    audio.addEventListener("loadedmetadata", function () {
      if (isFinite(audio.duration)) timeAll.textContent = fmtTime(audio.duration);
    });
    audio.addEventListener("timeupdate", function () {
      if (!audio.duration || !isFinite(audio.duration)) return;
      setProgress(audio.currentTime / audio.duration);
      timeNow.textContent = fmtTime(audio.currentTime);
    });
    seek.addEventListener("input", function () {
      var k = Number(seek.value) / 1000;
      wave.style.setProperty("--p", (k * 100).toFixed(2) + "%");
      var dur = audio.duration && isFinite(audio.duration) ? audio.duration : samples[current].duration || 0;
      timeNow.textContent = fmtTime(k * dur);
      if (audio.duration && isFinite(audio.duration)) audio.currentTime = k * audio.duration;
      else {
        audio.preload = "metadata";
        audio.addEventListener("loadedmetadata", function once() {
          audio.removeEventListener("loadedmetadata", once);
          audio.currentTime = k * audio.duration;
        });
        audio.load();
      }
    });
    // andere Tonquellen (Klang-Schalter) melden sich ebenfalls – dann Hörprobe anhalten
    document.addEventListener("site:music", function (e) {
      if (e.detail && e.detail.playing && !audio.paused) audio.pause();
    });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden && !audio.paused) audio.pause();
    });

    samples.forEach(function (x, k) {
      var info = bookOf(x);
      var number = info.b ? info.b.number || (x.book || 0) + 1 : "";
      var b = el("button", { class: "listen-item", type: "button", "aria-pressed": "false" }, [
        el("span", { class: "listen-item-num caps", text: number ? t.volume + " " + number : "" }),
        el("span", { class: "listen-item-title", text: pick(x.label) || "" }),
        el("span", { class: "listen-item-time", text: fmtTime(x.duration) }),
      ]);
      b.addEventListener("click", function () {
        select(k, true);
      });
      list.appendChild(b);
      items.push(b);
    });

    box.appendChild(el("div", { class: "listen-deck" }, [
      el("div", { class: "listen-head" }, [cover, el("div", { class: "listen-heading" }, [meta, title])]),
      el("div", { class: "listen-controls" }, [playBtn, el("div", { class: "listen-track" }, [wave, el("div", { class: "listen-times" }, [timeNow, timeAll])])]),
      note,
    ]));
    if (samples.length > 1) box.appendChild(list);
    select(0, false);
  }

  // ---------- Autor ----------
  function renderAuthor() {
    var photoEl = document.getElementById("author-photo");
    if (photoEl) {
      var photo = get("author.photo");
      if (photo) {
        photoEl.textContent = "";
        var img = el("img", {
          src: "../assets/img/" + photo,
          alt: get("author.photoAlt") || get("author.name") || "",
          loading: "lazy",
          decoding: "async",
          width: "800",
          height: "800",
        });
        // Varianten "<name>-400/-800/-1200.webp" automatisch als srcset anbieten
        var m = /^(.*)-(400|800|1200)\.webp$/.exec(photo);
        if (m) {
          img.setAttribute("srcset", [400, 800, 1200].map(function (w) {
            return "../assets/img/" + m[1] + "-" + w + ".webp " + w + "w";
          }).join(", "));
          img.setAttribute("sizes", "(max-width: 760px) 80vw, 420px");
        }
        photoEl.appendChild(img);
        photoEl.classList.add("has-photo");
      } else {
        photoEl.textContent = get("author.monogram") || (get("author.name") || "").replace(/[^A-ZÄÖÜ]/g, "").slice(0, 2);
      }
    }
    var ring = document.querySelector(".seal-ring textPath");
    if (ring) {
      var name = (get("author.name") || "").toUpperCase();
      // genau eine Runde, per textLength exakt auf den Kreis verteilt (keine Überlappung)
      ring.textContent = name + " · " + t.ring.toUpperCase();
      var txt = ring.parentNode;
      txt.setAttribute("textLength", "796");
      txt.setAttribute("lengthAdjust", "spacing");
      ring.setAttribute("textLength", "796");
      ring.setAttribute("lengthAdjust", "spacing");
    }
    renderSocial();
  }

  // ---------- Klang ----------
  // Musik soll von selbst laufen. Browser erlauben Ton aber meist erst nach
  // einer Berührung/Taste: dann startet sie bei der ersten Interaktion
  // (Tippen, Klick, Taste). Wer sie per Knopf ausschaltet, bleibt auch bei
  // späteren Besuchen stumm (localStorage "site-music" = "off"; neuer Schlüssel seit 20.12.,
  // damit ein versehentliches "Aus" aus der alten Fassung nicht hängen bleibt).
  function setupSound() {
    var btn = document.getElementById("sound-toggle");
    if (!btn) return;
    var cfg = CFG.sound || {};
    var tracks = {};
    (CFG.worlds || []).forEach(function (w) {
      if (w.music && w.music.file) tracks[w.series] = { file: w.music.file };
    });
    var worldIds = Object.keys(tracks);
    if (cfg.enabled === false || !worldIds.length) return;
    btn.hidden = false;
    var maxVol = clamp(typeof cfg.volume === "number" ? cfg.volume : 0.5, 0.05, 1);
    var on = false;
    var current = worldIds[0];
    var playing = null;
    var players = {};
    var ac = null;

    function pref() {
      try {
        return localStorage.getItem("site-music");
      } catch (err) {
        return null;
      }
    }
    function savePref(v) {
      try {
        localStorage.removeItem("site-sound");
        if (v === "off") localStorage.setItem("site-music", "off");
        else localStorage.removeItem("site-music");
      } catch (err) {
        /* privater Modus */
      }
    }
    function ensureContext() {
      if (ac) {
        if (ac.state === "suspended") ac.resume();
        return;
      }
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      try {
        ac = new AC();
        if (ac.state === "suspended") ac.resume();
      } catch (err) {
        ac = null;
      }
    }
    function player(id) {
      var have = players[id];
      // Spieler ohne Lautstärke-Knoten (vor dem ersten Tippen entstanden) neu bauen,
      // sobald es einen AudioContext gibt – sonst klappt auf iPhones kein Ein-/Ausblenden
      if (have && !have.gain && ac && have.audio.paused) {
        have.audio.removeAttribute("src");
        delete players[id];
        have = null;
      }
      if (have) return have;
      var a = new Audio();
      a.src = AUDIO_DIR + tracks[id].file;
      a.loop = true;
      a.preload = "auto";
      a.crossOrigin = "anonymous";
      var p = { audio: a, gain: null };
      if (ac) {
        try {
          var src = ac.createMediaElementSource(a);
          p.gain = ac.createGain();
          p.gain.gain.value = 0;
          src.connect(p.gain).connect(ac.destination);
        } catch (err) {
          p.gain = null;
        }
      }
      if (!p.gain) a.volume = 0;
      players[id] = p;
      return p;
    }
    function fade(p, to, ms, done) {
      if (p.gain) {
        var g = p.gain.gain;
        var nowT = ac.currentTime;
        g.cancelScheduledValues(nowT);
        g.setValueAtTime(g.value, nowT);
        g.linearRampToValueAtTime(to, nowT + ms / 1000);
        clearTimeout(p.timer);
        p.timer = setTimeout(function () {
          if (done) done();
        }, ms + 30);
        return;
      }
      var a = p.audio;
      var from = a.volume;
      var start = performance.now();
      cancelAnimationFrame(p.raf);
      (function step(ts) {
        var k = clamp((ts - start) / ms, 0, 1);
        a.volume = clamp(from + (to - from) * k, 0, 1);
        if (k < 1) p.raf = requestAnimationFrame(step);
        else if (done) done();
      })(start);
    }
    function play(id, onFail, onOk) {
      if (playing === id) {
        if (onOk) onOk();
        return;
      }
      var old = playing ? players[playing] : null;
      if (old) {
        fade(old, 0, 1600, function () {
          old.audio.pause();
        });
      }
      playing = id;
      var p = player(id);
      if (ac && ac.state === "suspended") ac.resume();
      var pr = p.audio.play();
      if (pr && pr.then) {
        pr.then(function () {
          if (onOk) onOk();
        }, function () {
          if (playing === id) playing = null;
          if (onFail) onFail();
          else render(false);
        });
      } else if (onOk) onOk();
      fade(p, maxVol, 2200);
      var s = seriesById(id);
      btn.style.setProperty("--accent", (s && s.accent) || "");
    }
    function stopAll(ms) {
      Object.keys(players).forEach(function (id) {
        var p = players[id];
        fade(p, 0, ms || 900, function () {
          p.audio.pause();
        });
      });
      playing = null;
    }
    function render(v) {
      on = v;
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.setAttribute("aria-label", on ? t.soundOff : t.soundOn);
      btn.title = on ? t.soundOff : t.soundOn;
    }
    function setOn(v, onFail, onOk) {
      render(v);
      if (on) play(current, onFail, onOk);
      else stopAll();
    }
    function nudge() {
      // kurzer Lichtring, damit man sieht, wo man die Musik ausschaltet
      btn.classList.remove("is-hint");
      void btn.offsetWidth;
      btn.classList.add("is-hint");
      setTimeout(function () {
        btn.classList.remove("is-hint");
      }, 4600);
    }

    // Automatischer Start
    // Browser (Chrome, Safari, Firefox) erlauben Ton ohne vorherige Interaktion fast nie.
    // Daher: sofort versuchen; klappt das nicht, bei JEDER echten Geste erneut versuchen
    // (Tippen, Klick, Taste), bis die Musik wirklich läuft. Reines Scrollen/Wischen zählt
    // für die Browser nicht als Erlaubnis – das kann keine Webseite umgehen.
    var GESTURES = ["pointerdown", "mousedown", "pointerup", "touchend", "click", "keydown"];
    var armed = false;
    var trying = false;
    var voiceActive = false;
    var voiceHeld = false;
    var resumeTimer = 0;
    function disarm() {
      if (!armed) return;
      armed = false;
      GESTURES.forEach(function (ev) {
        document.removeEventListener(ev, onGesture, true);
      });
    }
    function arm() {
      if (armed) return;
      armed = true;
      GESTURES.forEach(function (ev) {
        document.addEventListener(ev, onGesture, true);
      });
    }
    function isPlaying() {
      return !!(on && playing && players[playing] && !players[playing].audio.paused);
    }
    function tryStart(withNudge) {
      if (trying || isPlaying() || pref() === "off" || voiceActive) return;
      trying = true;
      ensureContext();
      render(true);
      play(current, function () {
        // noch nicht erlaubt -> beim nächsten Tippen erneut
        trying = false;
        render(false);
      }, function () {
        trying = false;
        disarm();
        if (withNudge) nudge();
      });
    }
    function onGesture(e) {
      if (isPlaying()) {
        disarm();
        return;
      }
      var tg = e.target && e.target.closest ? e.target : null;
      // Tipp auf die Hörprobe startet keine Musik (die Stimme hat Vorrang)
      if (tg && tg.closest("#listen-box")) return;
      // Erster Tipp direkt auf den Knopf: der Knopf entscheidet selbst
      if (tg && btn.contains(tg)) {
        disarm();
        return;
      }
      if (e.type === "keydown" && (e.key === "Escape" || e.key === "Tab" || e.ctrlKey || e.metaKey || e.altKey)) return;
      if (pref() === "off") {
        disarm();
        return;
      }
      // Gesten ohne Erlaubnis (z. B. Finger auf dem Display beim Wischen) überspringen
      if (navigator.userActivation && !navigator.userActivation.isActive) return;
      tryStart(true);
    }
    render(false);
    if (pref() !== "off") {
      arm();
      // Erlaubt der Browser Ton sofort (z. B. Stammbesucher in Chrome), läuft die Musik direkt.
      setOn(true, function () {
        render(false);
        // Spieler verwerfen, damit er beim ersten Tippen sauber mit Lautstärkeregelung neu entsteht
        Object.keys(players).forEach(function (k) {
          players[k].audio.pause();
          players[k].audio.removeAttribute("src");
          delete players[k];
        });
      }, function () {
        disarm();
        nudge();
      });
    }

    btn.addEventListener("click", function () {
      // Hört man gerade keine Musik (z. B. weil eine Hörprobe läuft oder der Start noch
      // nicht geklappt hat), schaltet der Knopf sie EIN – nie versehentlich dauerhaft aus.
      var next = !isPlaying();
      if (next) document.dispatchEvent(new CustomEvent("site:music", { detail: { playing: true } }));
      voiceHeld = false;
      clearTimeout(resumeTimer);
      disarm();
      if (next) ensureContext();
      savePref(next ? "on" : "off");
      if (next) {
        render(true);
        playing = null;
        play(current);
      } else setOn(false);
    });
    // Welt im Blick -> passender Track
    var seen = {};
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        seen[e.target.getAttribute("data-world") + "|" + (e.target.id || "")] = e.isIntersecting ? e.intersectionRatio : 0;
      });
      var best = null;
      var bestR = 0;
      Object.keys(seen).forEach(function (k) {
        if (seen[k] > bestR) {
          bestR = seen[k];
          best = k.split("|")[0];
        }
      });
      if (best && tracks[best] && best !== current) {
        current = best;
        if (on && !voiceActive && !voiceHeld && !trying) play(current);
      }
    }, { threshold: [0, 0.25, 0.5, 0.75] });
    document.querySelectorAll("[data-world]").forEach(function (n) {
      if (!n.classList.contains("hero-side")) io.observe(n);
    });
    // Hörprobe läuft -> Musik sofort ausblenden und anhalten.
    // Hörprobe pausiert/endet -> Musik kurz danach wieder einblenden,
    // außer sie wurde per Knopf ausgeschaltet.
    document.addEventListener("site:voice", function (e) {
      var speaking = !!(e.detail && e.detail.playing);
      clearTimeout(resumeTimer);
      if (speaking) {
        voiceActive = true;
        if (on) {
          voiceHeld = true;
          stopAll(350);
          btn.setAttribute("aria-pressed", "false");
          btn.setAttribute("aria-label", t.soundOn);
          btn.title = t.soundOn;
        }
        return;
      }
      voiceActive = false;
      // kurze Pause abwarten (Wechsel zwischen Hörproben soll nicht aufblitzen)
      resumeTimer = setTimeout(function () {
        if (voiceActive) return;
        if (voiceHeld) {
          voiceHeld = false;
          render(on);
          if (on && pref() !== "off") play(current);
        } else if (armed && !on) {
          // Musik lief noch nicht: nach der Hörprobe darf sie jetzt starten
          tryStart(false);
        }
      }, 1500);
    });
    document.addEventListener("visibilitychange", function () {
      if (!on || !playing) return;
      var p = players[playing];
      if (document.hidden) p.audio.pause();
      else p.audio.play().catch(function () {});
    });
  }

  // ---------- Rahmen ----------
  // ---------- Hell/Dunkel (Tag/Nacht) ----------
  // Startwert setzt schon das Inline-Script im <head> (kein Aufblitzen).
  // Ohne eigene Wahl folgt die Seite der Uhrzeit des Geräts: 7–19 Uhr Tag (hell),
  // sonst Nacht (dunkel). Eine eigene Wahl wird gespeichert und hat Vorrang.
  function setupTheme() {
    var btn = document.getElementById("theme-toggle");
    var meta = document.querySelector('meta[name="theme-color"]');
    function stored() {
      try {
        var v = localStorage.getItem("site-theme");
        return v === "light" || v === "dark" ? v : null;
      } catch (e) {
        return null;
      }
    }
    function byClock() {
      var h = new Date().getHours();
      return h >= 7 && h < 19 ? "light" : "dark";
    }
    function current() {
      return root.getAttribute("data-theme") === "light" ? "light" : "dark";
    }
    function paint() {
      var light = current() === "light";
      if (meta) meta.setAttribute("content", light ? "#f3ecdf" : "#0a0908");
      if (!btn) return;
      btn.setAttribute("aria-pressed", light ? "true" : "false");
      btn.setAttribute("aria-label", light ? t.toDark : t.toLight);
      btn.title = light ? t.toDark : t.toLight;
      var lab = btn.querySelector(".tt-label");
      if (lab) lab.textContent = light ? t.themeLight : t.themeDark;
    }
    function apply(mode, origin) {
      if (mode === current()) return;
      var go = function () {
        root.setAttribute("data-theme", mode);
        paint();
      };
      // Irisblende wie eine Kameralinse (View Transitions), sonst sofort
      if (MOTION && document.startViewTransition && origin) {
        var r = origin.getBoundingClientRect();
        var x = r.left + r.width / 2;
        var y = r.top + r.height / 2;
        var rad = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
        root.style.setProperty("--vt-x", x + "px");
        root.style.setProperty("--vt-y", y + "px");
        root.style.setProperty("--vt-r", Math.ceil(rad) + "px");
        root.classList.add("is-theming");
        var vt = document.startViewTransition(go);
        vt.finished.then(function () {
          root.classList.remove("is-theming");
        }, function () {
          root.classList.remove("is-theming");
        });
      } else {
        go();
      }
    }
    paint();
    // Wer die Seite über 7 bzw. 19 Uhr hinweg offen hat, bekommt den Wechsel mit
    setInterval(function () {
      if (!stored()) apply(byClock());
    }, 60000);
    if (!btn) return;
    btn.hidden = false;
    btn.addEventListener("click", function () {
      var next = current() === "light" ? "dark" : "light";
      try {
        localStorage.setItem("site-theme", next);
      } catch (e) {
        /* privater Modus */
      }
      btn.classList.remove("is-hint");
      apply(next, btn);
    });
    // Einmaliger, dezenter Hinweis: der Schalter "atmet" zweimal auf, solange noch nie umgeschaltet wurde
    if (MOTION && !stored()) {
      setTimeout(function () {
        btn.classList.add("is-hint");
      }, 2600);
      setTimeout(function () {
        btn.classList.remove("is-hint");
      }, 7000);
    }
  }

  function setupLangSwitch() {
    document.querySelectorAll("[data-lang-link]").forEach(function (a) {
      var l = a.getAttribute("data-lang-link");
      if (l === LANG) a.setAttribute("aria-current", "true");
      a.addEventListener("click", function () {
        try {
          localStorage.setItem("site-lang", l);
        } catch (err) {
          /* privater Modus */
        }
      });
    });
  }
  function setupNav() {
    var btn = document.getElementById("nav-toggle");
    var nav = document.getElementById("site-nav");
    if (btn && nav) {
      var close = function () {
        nav.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      };
      btn.addEventListener("click", function () {
        var open = nav.classList.toggle("open");
        btn.setAttribute("aria-expanded", open ? "true" : "false");
        document.body.style.overflow = open ? "hidden" : "";
      });
      nav.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", close);
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && nav.classList.contains("open")) {
          close();
          btn.focus();
        }
      });
    }
    var header = document.querySelector(".site-header");
    var bar = document.querySelector(".progress span");
    var lastY = 0;
    onScroll(function (y, vh) {
      if (header) {
        header.classList.toggle("is-scrolled", y > 24);
        var navOpen = nav && nav.classList.contains("open");
        header.classList.toggle("is-hidden", MOTION && !navOpen && y > vh * 0.9 && y > lastY + 2);
        if (y < lastY - 2) header.classList.remove("is-hidden");
      }
      if (bar) {
        var max = document.documentElement.scrollHeight - vh;
        bar.style.setProperty("--p", max > 0 ? (y / max).toFixed(4) : "0");
      }
      lastY = y;
    });
    // aktiver Menüpunkt
    var links = document.querySelectorAll('.site-nav > a[href^="#"]');
    if (links.length && "IntersectionObserver" in window) {
      var map = {};
      links.forEach(function (a) {
        map[a.getAttribute("href").slice(1)] = a;
      });
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          var a = map[e.target.id];
          if (a) a.classList.toggle("is-active", e.isIntersecting);
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      Object.keys(map).forEach(function (id) {
        var n = document.getElementById(id);
        if (n) io.observe(n);
      });
    }
  }
  function setupReveal() {
    var nodes = document.querySelectorAll("[data-reveal]");
    if (!MOTION || !("IntersectionObserver" in window)) {
      nodes.forEach(function (n) {
        n.classList.add("in");
      });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: "0px 0px -10% 0px" });
    nodes.forEach(function (n) {
      io.observe(n);
    });
  }
  function setupMagnetic() {
    if (!MOTION || !mqFine.matches) return;
    document.addEventListener("pointermove", function (e) {
      var m = e.target.closest && e.target.closest(".magnetic");
      if (!m) return;
      var r = m.getBoundingClientRect();
      m.style.setProperty("--mx", ((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1) + "px");
      m.style.setProperty("--my", ((e.clientY - r.top - r.height / 2) * 0.3).toFixed(1) + "px");
    });
    document.addEventListener("pointerout", function (e) {
      var m = e.target.closest && e.target.closest(".magnetic");
      if (m && !m.contains(e.relatedTarget)) {
        m.style.setProperty("--mx", "0px");
        m.style.setProperty("--my", "0px");
      }
    });
  }
  // Bücher für Suchmaschinen (schema.org), aus config.js erzeugt
  function bookData() {
    var items = [];
    (CFG.series || []).forEach(function (s) {
      (s.books || []).forEach(function (b, k) {
        var url = pickExact(b.amazon);
        if (!isRealUrl(url)) return;
        var file = pick(b.cover);
        items.push({
          "@type": "Book",
          name: pick(b.title),
          description: pick(b.hook) || undefined,
          inLanguage: LANG,
          bookFormat: "https://schema.org/EBook",
          image: file ? (CFG.siteUrl || "") + "/assets/covers/" + file : undefined,
          author: { "@type": "Person", name: get("author.name") },
          isPartOf: { "@type": "BookSeries", name: pick(s.name) },
          position: k + 1,
          url: url,
        });
      });
    });
    if (!items.length) return;
    var node = document.createElement("script");
    node.type = "application/ld+json";
    node.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": items });
    document.head.appendChild(node);
  }
  function misc() {
    bookData();
    if (CFG.showExampleNotice) {
      document.body.insertBefore(el("div", { class: "example-notice", role: "note", text: t.notice }), document.body.firstChild);
    }
    if (!CFG.amazonAffiliate) {
      document.querySelectorAll(".amazon-note").forEach(function (n) {
        n.hidden = true;
      });
    }
    document.querySelectorAll("[data-year]").forEach(function (n) {
      n.textContent = String(new Date().getFullYear());
    });
  }

  function init() {
    CFG = window.SITE_CONFIG || {};
    if (MOTION) root.classList.add("is-motion");
    // 1. Sofort: alles, was im ersten Bildschirm sichtbar ist
    fillText();
    renderHero();
    setupLangSwitch();
    setupTheme();
    setupNav();
    window.addEventListener("scroll", queueScroll, { passive: true });
    window.addEventListener("resize", queueScroll, { passive: true });
    // is-ready startet die Einblend-Animationen; Fallback, falls rAF (Hintergrund-Tab) ruht
    var readySet = false;
    function setReady() {
      if (readySet) return;
      readySet = true;
      root.classList.add("is-ready");
    }
    requestAnimationFrame(setReady);
    setTimeout(setReady, 300);
    setTimeout(function () {
      renderManifest();
      var chapters = renderWorlds();
      renderPlan();
      renderBooks();
      renderListen();
      renderNewsletter();
      renderAuthor();
      renderFinale();
      setupHeroMotion();
      setupChapters(chapters);
      setupReveal();
      setupMagnetic();
      setupSound();
      misc();
      runScroll();
      // Sprungmarke (#books usw.) erst jetzt anspringen, da der Inhalt nun steht
      if (location.hash.length > 1) {
        var target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
        if (target) target.scrollIntoView();
      }
    }, 0);
  }

  // config.js wird im <head> parallel geladen (window.__cfg); hier warten wir darauf.
  var ready = window.__cfg && typeof window.__cfg.then === "function" ? window.__cfg : Promise.resolve();
  ready.then(init, init);
})();
