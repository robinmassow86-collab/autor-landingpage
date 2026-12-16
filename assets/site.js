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
    var labels = { amazonAuthorPage: t.authorPage, instagram: "Instagram", x: "X", bluesky: "Bluesky" };
    document.querySelectorAll(".social-links").forEach(function (wrap) {
      var s = CFG.social || {};
      Object.keys(labels).forEach(function (k) {
        if (isRealUrl(s[k])) {
          wrap.appendChild(el("a", { class: k === "amazonAuthorPage" ? "btn btn-quiet" : "link-arrow", href: s[k], target: "_blank", rel: "noopener", text: labels[k] }));
        }
      });
      if (!wrap.children.length) wrap.hidden = true;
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
