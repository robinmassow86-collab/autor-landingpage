/*
 * Landingpage-Logik: liest window.SITE_CONFIG (assets/config.js) und baut
 * Hero, Welten, Bücher, Leseprobe und Autor auf. Keine Abhängigkeiten,
 * kein Build. Inhalte bitte nur in config.js ändern.
 */
(function () {
  "use strict";

  var CFG = window.SITE_CONFIG || {};
  var LANGS = ["de", "en", "es"];
  var LANG = (document.documentElement.getAttribute("lang") || "de").slice(0, 2);
  if (LANGS.indexOf(LANG) === -1) LANG = "de";
  var COVER_DIR = "../assets/covers/";

  var T = {
    de: {
      buy: "Bei Amazon kaufen",
      editions: "Ausgaben",
      volume: "Band",
      comingSoon: "Erscheint",
      langEdition: "Deutsche Ausgabe",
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
    },
    en: {
      buy: "Buy on Amazon",
      editions: "Editions",
      volume: "Book",
      comingSoon: "coming",
      langEdition: "English edition",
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
    },
    es: {
      buy: "Comprar en Amazon",
      editions: "Ediciones",
      volume: "Libro",
      comingSoon: "próximamente",
      langEdition: "Edición en español",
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
    },
  };
  var t = T[LANG];

  // ---------- Hilfsfunktionen ----------
  // Wert der aktuellen Sprache, sonst Deutsch (für Texte und Bilder).
  function pick(obj) {
    if (obj == null) return "";
    if (typeof obj === "string" || Array.isArray(obj)) return obj;
    var v = obj[LANG];
    if (v && (!Array.isArray(v) || v.length)) return v;
    return obj.de || obj.en || "";
  }
  // Nur der Wert der aktuellen Sprache (für Kauf-Links und Termine).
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

  // Cover-Bild mit automatischem Platzhalter, falls die Datei fehlt.
  function coverImage(file, title, seriesName, number, accent, extraClass) {
    var fallback = placeholderCover(title, seriesName, number, accent);
    var img = el("img", {
      src: file ? COVER_DIR + file : fallback,
      alt: title,
      loading: "lazy",
      decoding: "async",
      width: "800",
      height: "1280",
      class: (extraClass || "") + (file ? "" : " is-placeholder"),
    });
    img.addEventListener("error", function () {
      if (img.getAttribute("src") !== fallback) {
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
      if (v) n.textContent = v;
      else if (n.hasAttribute("data-cfg-hide-empty")) n.hidden = true;
    });
    document.querySelectorAll("[data-cfg-href]").forEach(function (n) {
      var key = n.getAttribute("data-cfg-href");
      var v = pick(get(key));
      if (key === "legal.email" && v) v = "mailto:" + v;
      if (v) n.setAttribute("href", v);
      else n.hidden = true;
    });
  }

  // ---------- Hero ----------
  function renderHero() {
    var hero = document.getElementById("hero");
    if (!hero) return;
    var backdrop = get("hero.backdrop");
    if (backdrop) hero.style.setProperty("--hero-img", 'url("' + COVER_DIR + backdrop + '")');

    // Welten-Einstieg
    var worldsNav = document.getElementById("hero-worlds");
    if (worldsNav) {
      (CFG.worlds || []).forEach(function (w) {
        var s = seriesById(w.series) || {};
        worldsNav.appendChild(
          el("a", { class: "world-pill", href: "#world-" + w.series, style: "--accent:" + (s.accent || "#c8a063") }, [
            el("span", { class: "world-pill-name", text: pick(w.name) }),
            el("span", { class: "world-pill-genre", text: pick(w.genre) }),
          ])
        );
      });
    }

    // Cover-Stapel: jeweils Band 1 jeder Reihe
    var stack = document.getElementById("hero-covers");
    if (stack) {
      (CFG.series || []).slice(0, 2).forEach(function (s, i) {
        var b = (s.books || [])[0];
        if (!b) return;
        var title = pick(b.title);
        stack.appendChild(
          el("a", { class: "hero-cover hero-cover-" + (i + 1), href: "#series-" + s.id, "aria-label": pick(s.name) }, [
            coverImage(pick(b.cover), title, pick(s.name), b.number, s.accent),
          ])
        );
      });
    }
  }

  // ---------- Welten ----------
  function renderWorlds() {
    var root = document.getElementById("worlds-list");
    if (!root) return;
    var roman = ["I", "II", "III", "IV", "V"];
    (CFG.worlds || []).forEach(function (w, i) {
      var s = seriesById(w.series) || {};
      var name = pick(w.name);
      var motifs = pick(w.motifs) || [];
      var img = el("img", {
        src: COVER_DIR + pick(w.image),
        alt: "",
        loading: "lazy",
        decoding: "async",
        style: "object-position:" + (w.focus || "50% 50%") + ";--zoom:" + (w.zoom || 1),
      });
      var figure = el("figure", { class: "world-figure" }, [img]);
      img.addEventListener("error", function () {
        figure.classList.add("is-empty");
        img.remove();
      });
      root.appendChild(
        el("article", { class: "world" + (i % 2 ? " world-reverse" : ""), id: "world-" + w.series, style: "--accent:" + (s.accent || "#c8a063") }, [
          figure,
          el("div", { class: "world-text" }, [
            el("p", { class: "world-index" }, [el("span", { text: roman[i] || String(i + 1) }), " " + t.world]),
            el("h3", { class: "world-name", text: name }),
            el("p", { class: "world-genre", text: pick(w.genre) }),
            el("p", { class: "world-lead", text: pick(w.lead) }),
            pick(w.text) ? el("p", { class: "world-body", text: pick(w.text) }) : null,
            motifs.length
              ? el(
                  "ul",
                  { class: "world-motifs" },
                  motifs.map(function (m) {
                    return el("li", { text: m });
                  })
                )
              : null,
            el("a", { class: "link-arrow", href: "#series-" + w.series, text: t.toSeries }),
          ]),
        ])
      );
    });
  }

  // ---------- Bücher ----------
  function editionsRow(amazon) {
    if (!amazon || typeof amazon !== "object") return null;
    var items = LANGS.filter(function (l) {
      return isRealUrl(amazon[l]);
    });
    if (items.length < 2) return null;
    return el("p", { class: "editions" }, [
      el("span", { class: "editions-label", text: t.editions }),
    ].concat(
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

  function renderBooks() {
    var root = document.getElementById("books-list");
    if (!root) return;
    (CFG.series || []).forEach(function (s) {
      var seriesName = pick(s.name);
      var list = el("ol", { class: "shelf" });
      (s.books || []).forEach(function (b) {
        var title = pick(b.title);
        var amazon = pickExact(b.amazon);
        var deLink = b.amazon && b.amazon.de;
        var release = pickExact(b.release);
        var actions = [];
        if (isRealUrl(amazon)) {
          actions.push(el("a", { class: "btn btn-primary", href: amazon, target: "_blank", rel: "noopener nofollow", text: t.buy }));
        } else {
          var soon = LANG === "de" ? t.comingSoon + " " + release : t.langEdition + " " + t.comingSoon + " " + release;
          actions.push(el("span", { class: "status", text: soon.trim() }));
          if (LANG !== "de" && isRealUrl(deLink)) {
            actions.push(el("a", { class: "btn btn-quiet", href: deLink, target: "_blank", rel: "noopener nofollow", hreflang: "de", text: t.deEdition }));
          }
        }
        list.appendChild(
          el("li", { class: "book" }, [
            el("div", { class: "book-cover" }, [coverImage(pick(b.cover), title, seriesName, b.number, s.accent)]),
            el("div", { class: "book-info" }, [
              el("p", { class: "book-number", text: t.volume + " " + (b.number || "") }),
              el("h4", { class: "book-title", text: title }),
              pick(b.hook) ? el("p", { class: "book-hook", text: pick(b.hook) }) : null,
              el("div", { class: "book-actions" }, actions),
              editionsRow(b.amazon),
            ]),
          ])
        );
      });

      var seriesLink = pickExact(s.amazon);
      root.appendChild(
        el("section", { class: "series", id: "series-" + s.id, style: "--accent:" + (s.accent || "#c8a063") }, [
          el("header", { class: "series-head" }, [
            el("div", {}, [
              el("h3", { class: "series-name", text: seriesName }),
              el("p", { class: "series-genre", text: pick(s.genre) }),
            ]),
            isRealUrl(seriesLink) ? el("a", { class: "link-arrow", href: seriesLink, target: "_blank", rel: "noopener nofollow", text: t.seriesBuy }) : null,
          ]),
          list,
        ])
      );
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

  // ---------- Autor ----------
  function renderAuthor() {
    var photoEl = document.getElementById("author-photo");
    if (photoEl) {
      var photo = get("author.photo");
      if (photo) {
        photoEl.textContent = "";
        photoEl.appendChild(el("img", { src: "../assets/img/" + photo, alt: get("author.name") || "", loading: "lazy" }));
      } else {
        photoEl.textContent = get("author.monogram") || (get("author.name") || "").replace(/[^A-ZÄÖÜ]/g, "").slice(0, 2);
      }
    }
    renderSocial();
  }

  // ---------- Social-Media-Icons (Pfade: Simple Icons, CC0) ----------
  var SOCIAL = [
    ["instagram", "Instagram"],
    ["bluesky", "Bluesky"],
    ["mastodon", "Mastodon"],
    ["tiktok", "TikTok"],
    ["youtube", "YouTube"],
    ["tumblr", "Tumblr"],
    ["facebook", "Facebook"],
    ["pinterest", "Pinterest"],
    ["goodreads", "Goodreads"],
    ["x", "X"],
  ];
  var ICONS = {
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
    document.querySelectorAll(".footer-social").forEach(function (wrap) {
      wrap.textContent = "";
      if (items.length) wrap.appendChild(iconRow());
      wrap.hidden = !items.length;
    });
  }

  // ---------- Rahmen ----------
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
    if (!btn || !nav) return;
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      });
    });
    var header = document.querySelector(".site-header");
    if (header) {
      var onScroll = function () {
        header.classList.toggle("is-scrolled", window.scrollY > 24);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }
  }
  function misc() {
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

  document.addEventListener("DOMContentLoaded", function () {
    fillText();
    renderHero();
    renderWorlds();
    renderBooks();
    renderNewsletter();
    renderAuthor();
    setupLangSwitch();
    setupNav();
    misc();
    document.documentElement.classList.add("is-ready");
  });
})();
