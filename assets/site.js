/*
 * Landingpage-Logik: liest window.SITE_CONFIG (config.js) und füllt die Seite.
 * Keine Abhängigkeiten, kein Build. Hier musst du normalerweise nichts ändern.
 */
(function () {
  "use strict";

  var CFG = window.SITE_CONFIG || {};
  var LANG = (document.documentElement.getAttribute("lang") || "de").slice(0, 2);
  var LANGS = ["de", "en", "es"];

  var T = {
    de: {
      buy: "Bei Amazon kaufen",
      buyNote: "Kindle & Taschenbuch",
      comingSoon: "Erscheint",
      series: "Reihe",
      email: "Deine E-Mail-Adresse",
      submit: "Leseprobe anfordern",
      consent: "Ich möchte den Newsletter mit der kostenlosen Leseprobe und Neuigkeiten zu den Büchern erhalten. Abmeldung jederzeit möglich. Hinweise in der",
      privacy: "Datenschutzerklärung",
      needConsent: "Bitte bestätige die Einwilligung.",
      needEmail: "Bitte gib eine gültige E-Mail-Adresse ein.",
      success: "Fast geschafft! Bitte bestätige deine Anmeldung über den Link in der E-Mail, die wir dir gerade geschickt haben. Danach erhältst du die Leseprobe.",
      soon: "Die Anmeldung zur Leseprobe öffnet in Kürze. Folge mir solange auf Instagram!",
      direct: "Leseprobe direkt herunterladen",
      seriesBuy: "Ganze Reihe bei Amazon",
      deEdition: "Deutsche Ausgabe bei Amazon",
      langEdition: "Deutsche Ausgabe",
      authorPage: "Alle Bücher bei Amazon",
      notice: "Beispielwerte: Autorenname, Bücher, Links und Impressum werden in docs/assets/config.js ersetzt.",
      cover: "Cover folgt",
    },
    en: {
      buy: "Buy on Amazon",
      buyNote: "Kindle & paperback",
      comingSoon: "Coming",
      series: "Series",
      email: "Your email address",
      submit: "Get the free sample",
      consent: "I want to receive the newsletter with the free sample and news about the books. Unsubscribe at any time. Details in the",
      privacy: "privacy policy",
      needConsent: "Please confirm your consent.",
      needEmail: "Please enter a valid email address.",
      success: "Almost done! Please confirm your subscription via the link in the email we just sent you. You will then receive the sample.",
      soon: "Sign-up for the free sample opens soon. Follow me on Instagram in the meantime!",
      direct: "Download the sample directly",
      seriesBuy: "Whole series on Amazon",
      deEdition: "German edition on Amazon",
      langEdition: "English edition",
      authorPage: "All books on Amazon",
      notice: "Example values: author name, books, links and legal notice are replaced in docs/assets/config.js.",
      cover: "Cover coming soon",
    },
    es: {
      buy: "Comprar en Amazon",
      buyNote: "Kindle y tapa blanda",
      comingSoon: "Próximamente",
      series: "Serie",
      email: "Tu correo electrónico",
      submit: "Recibir la muestra gratis",
      consent: "Quiero recibir el boletín con la muestra gratuita y novedades sobre los libros. Puedo darme de baja en cualquier momento. Más información en la",
      privacy: "política de privacidad",
      needConsent: "Por favor, confirma tu consentimiento.",
      needEmail: "Introduce un correo electrónico válido.",
      success: "¡Casi listo! Confirma tu suscripción con el enlace del correo que te acabamos de enviar. Después recibirás la muestra.",
      soon: "La suscripción para la muestra gratuita abrirá pronto. ¡Mientras tanto, sígueme en Instagram!",
      direct: "Descargar la muestra directamente",
      seriesBuy: "Serie completa en Amazon",
      deEdition: "Edición alemana en Amazon",
      langEdition: "Edición en español",
      authorPage: "Todos los libros en Amazon",
      notice: "Valores de ejemplo: nombre, libros, enlaces y aviso legal se sustituyen en docs/assets/config.js.",
      cover: "Portada próximamente",
    },
  };
  var t = T[LANG] || T.de;

  function pick(obj) {
    if (obj == null) return "";
    if (typeof obj === "string") return obj;
    return obj[LANG] || obj.de || obj.en || "";
  }

  // Nur der Wert der aktuellen Sprache, ohne Rückfall auf Deutsch (für Links).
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
        if (attrs[k] === null || attrs[k] === "") return;
        if (k === "text") n.textContent = attrs[k];
        else if (k === "class") n.className = attrs[k];
        else n.setAttribute(k, attrs[k]);
      });
    }
    (children || []).forEach(function (c) {
      if (c) n.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return n;
  }

  function escXml(s) {
    return String(s).replace(/[<>&"']/g, function (c) {
      return { "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" }[c];
    });
  }

  // Erzeugt ein Platzhalter-Cover (SVG) mit Titel, solange kein echtes Cover da ist.
  function placeholderCover(title, seriesName, index) {
    var hues = [28, 190, 340, 45, 210];
    var h = hues[index % hues.length];
    var words = String(title).replace(/^[^:]*:\s*/, "").split(/\s+/);
    var lines = [];
    var line = "";
    words.forEach(function (w) {
      if ((line + " " + w).trim().length > 14) {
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
        return '<tspan x="200" dy="' + (i === 0 ? 0 : 38) + '">' + escXml(l) + "</tspan>";
      })
      .join("");
    var author = escXml(get("author.name") || "");
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 600">' +
      "<defs>" +
      '<linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="hsl(' + h + ',45%,16%)"/><stop offset="1" stop-color="#07090f"/></linearGradient>' +
      '<radialGradient id="s" cx=".5" cy=".38" r=".5"><stop offset="0" stop-color="hsl(' + h + ',80%,60%)" stop-opacity=".55"/><stop offset="1" stop-color="hsl(' + h + ',80%,60%)" stop-opacity="0"/></radialGradient>' +
      "</defs>" +
      '<rect width="400" height="600" fill="url(#g)"/>' +
      '<circle cx="200" cy="230" r="190" fill="url(#s)"/>' +
      '<g fill="none" stroke="#c9a45c" stroke-opacity=".55">' +
      '<circle cx="200" cy="230" r="92" stroke-width="3"/><circle cx="200" cy="230" r="64" stroke-width="1.5" stroke-dasharray="6 6"/>' +
      '<circle cx="200" cy="230" r="118" stroke-width="10" stroke-dasharray="14 10"/>' +
      "</g>" +
      '<rect x="18" y="18" width="364" height="564" fill="none" stroke="#c9a45c" stroke-opacity=".7" stroke-width="2"/>' +
      '<rect x="28" y="28" width="344" height="544" fill="none" stroke="#c9a45c" stroke-opacity=".35"/>' +
      '<text x="200" y="70" fill="#c9a45c" font-family="Georgia,serif" font-size="16" letter-spacing="4" text-anchor="middle">' + escXml(String(seriesName).toUpperCase()) + "</text>" +
      '<text x="200" y="420" fill="#f3e6c8" font-family="Georgia,serif" font-size="32" font-weight="700" text-anchor="middle">' + tspans + "</text>" +
      '<text x="200" y="550" fill="#c9a45c" font-family="Georgia,serif" font-size="18" letter-spacing="3" text-anchor="middle">' + author.toUpperCase() + "</text>" +
      "</svg>";
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  function isRealUrl(u) {
    return typeof u === "string" && /^https?:\/\//.test(u) && !/DEIN_|XXXX|BEISPIEL/.test(u);
  }

  // ---------- Einfache Textfelder: <span data-cfg="author.name"></span> ----------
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
    var name = get("author.name");
    if (name) {
      document.title = document.title.replace(/\{author\}/g, name);
      var og = document.querySelector('meta[property="og:title"]');
      if (og) og.setAttribute("content", og.getAttribute("content").replace(/\{author\}/g, name));
    }
    var photo = get("author.photo");
    var photoEl = document.getElementById("author-photo");
    if (photoEl && photo) {
      photoEl.innerHTML = "";
      photoEl.appendChild(el("img", { src: "../assets/img/" + photo, alt: name || "", loading: "lazy" }));
    }
  }

  // ---------- Bücher ----------
  // Cover-Bild mit automatischem Platzhalter, solange die Datei fehlt.
  var COVER_DIR = "../assets/covers/";
  function coverImage(file, title, seriesName, index) {
    var fallback = placeholderCover(title, seriesName, index);
    var img = el("img", {
      src: file ? COVER_DIR + file : fallback,
      alt: title,
      loading: "lazy",
      width: "400",
      height: "600",
      class: file ? "" : "is-placeholder",
    });
    img.addEventListener("error", function () {
      if (img.getAttribute("src") !== fallback) {
        img.setAttribute("src", fallback);
        img.classList.add("is-placeholder");
      }
    });
    return img;
  }

  function renderBooks() {
    var root = document.getElementById("books-list");
    if (!root) return;
    var series = CFG.series || [];
    var idx = 0;
    series.forEach(function (s, sIdx) {
      var seriesName = pick(s.name);
      var grid = el("div", { class: "book-grid" });
      (s.books || []).forEach(function (b) {
        var title = pick(b.title);
        var subtitle = pick(b.subtitle);
        var amazon = pickExact(b.amazon);
        var deLink = b.amazon && typeof b.amazon === "object" ? b.amazon.de : "";
        var release = pickExact(b.release);
        var actions = [];
        if (isRealUrl(amazon)) {
          actions.push(el("a", { class: "btn btn-brass", href: amazon, target: "_blank", rel: "noopener nofollow" }, [
            el("span", { text: t.buy }),
          ]));
        } else {
          // Ausgabe in dieser Sprache fehlt noch: Hinweis + (falls vorhanden) deutsche Ausgabe anbieten.
          var soonText = LANG === "de" ? t.comingSoon : t.langEdition + ": " + t.comingSoon.toLowerCase();
          actions.push(el("span", { class: "badge-soon", text: (soonText + " " + release).trim() }));
          if (LANG !== "de" && isRealUrl(deLink)) {
            actions.push(el("a", { class: "btn btn-ghost btn-sm", href: deLink, target: "_blank", rel: "noopener nofollow", hreflang: "de", text: t.deEdition }));
          }
        }
        var card = el("article", { class: "book-card" }, [
          el("div", { class: "book-cover" }, [coverImage(pick(b.cover), title, seriesName, idx)]),
          el("div", { class: "book-body" }, [
            el("h4", { text: title }),
            subtitle ? el("p", { class: "book-subtitle", text: subtitle }) : null,
            isRealUrl(amazon) && release ? el("p", { class: "book-release", text: release }) : null,
            pick(b.blurb) ? el("p", { text: pick(b.blurb) }) : null,
            el("div", { class: "book-actions" }, actions),
          ]),
        ]);
        grid.appendChild(card);
        idx++;
      });

      var seriesLink = pickExact(s.amazon);
      var genre = pick(s.genre);
      var desc = pick(s.description);
      var intro = el("div", { class: "series-intro" }, [
        el("div", { class: "series-cover" }, [coverImage(pick(s.cover), seriesName, t.series, sIdx + 3)]),
        el("div", { class: "series-text" }, [
          el("span", { class: "series-label", text: t.series }),
          el("h3", { class: "series-title", text: seriesName }),
          genre ? el("p", { class: "series-genre", text: genre }) : null,
          desc ? el("p", { class: "series-desc", text: desc }) : null,
          isRealUrl(seriesLink)
            ? el("a", { class: "btn btn-ghost btn-sm", href: seriesLink, target: "_blank", rel: "noopener nofollow", text: t.seriesBuy })
            : null,
        ]),
      ]);
      root.appendChild(el("section", { class: "series", id: s.id ? "series-" + s.id : null }, [intro, grid]));
    });
  }

  // ---------- Newsletter ----------
  function renderNewsletter() {
    var box = document.getElementById("newsletter-box");
    if (!box) return;
    var nl = CFG.newsletter || {};
    var provider = (nl.provider || "none").toLowerCase();
    var action = pick(nl.formAction);
    var direct = nl.directSampleUrl;

    if (isRealUrl(direct)) {
      box.appendChild(
        el("p", { class: "direct-sample" }, [
          el("a", { class: "btn btn-ghost", href: direct, target: "_blank", rel: "noopener", text: t.direct }),
        ])
      );
    }

    if ((provider !== "brevo" && provider !== "mailerlite") || !isRealUrl(action)) {
      var soon = el("p", { class: "nl-soon", text: t.soon });
      box.appendChild(soon);
      var ig = get("social.instagram");
      if (isRealUrl(ig)) {
        box.appendChild(el("a", { class: "btn btn-brass", href: ig, target: "_blank", rel: "noopener", text: "Instagram" }));
      }
      return;
    }

    var iframeName = "nl-target";
    var iframe = el("iframe", { name: iframeName, title: "newsletter", hidden: "", tabindex: "-1" });
    var emailName = provider === "brevo" ? "EMAIL" : "fields[email]";
    var input = el("input", {
      type: "email",
      name: emailName,
      required: "",
      autocomplete: "email",
      placeholder: t.email,
      "aria-label": t.email,
    });
    var consent = el("input", { type: "checkbox", id: "nl-consent", required: "" });
    var privacyLink = el("a", { href: LANG === "de" ? "datenschutz.html" : "../de/datenschutz.html", text: t.privacy });
    var consentLabel = el("label", { for: "nl-consent", class: "nl-consent" }, [consent, el("span", {}, [t.consent + " ", privacyLink, "."])]);
    var msg = el("p", { class: "nl-msg", role: "status", "aria-live": "polite" });
    var button = el("button", { type: "submit", class: "btn btn-brass", text: t.submit });

    var hidden = [];
    if (provider === "brevo") {
      hidden.push(el("input", { type: "hidden", name: "OPT_IN", value: "1" }));
      hidden.push(el("input", { type: "hidden", name: "locale", value: LANG }));
      hidden.push(el("input", { type: "hidden", name: "html_type", value: "simple" }));
      // Honeypot gegen Bots (Brevo-Standardfeld, muss leer bleiben)
      hidden.push(el("input", { type: "text", name: "email_address_check", value: "", class: "hp", tabindex: "-1", autocomplete: "off", "aria-hidden": "true" }));
    } else {
      hidden.push(el("input", { type: "hidden", name: "ml-submit", value: "1" }));
      hidden.push(el("input", { type: "hidden", name: "anticsrf", value: "true" }));
    }

    var form = el("form", { class: "nl-form", method: "POST", action: action, target: iframeName, novalidate: "" }, [
      el("div", { class: "nl-row" }, [input, button]),
      consentLabel,
    ].concat(hidden));

    form.addEventListener("submit", function (e) {
      msg.textContent = "";
      msg.className = "nl-msg";
      if (!input.value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
        e.preventDefault();
        msg.textContent = t.needEmail;
        msg.classList.add("err");
        input.focus();
        return;
      }
      if (!consent.checked) {
        e.preventDefault();
        msg.textContent = t.needConsent;
        msg.classList.add("err");
        consent.focus();
        return;
      }
      // Formular wird in das unsichtbare iframe gesendet (Cross-Origin-sicher).
      setTimeout(function () {
        form.hidden = true;
        msg.textContent = t.success;
        msg.classList.add("ok");
      }, 400);
    });

    box.appendChild(form);
    box.appendChild(msg);
    box.appendChild(iframe);
  }

  // ---------- Social-Links ----------
  function renderSocial() {
    var labels = { amazonAuthorPage: t.authorPage, instagram: "Instagram", x: "X", bluesky: "Bluesky" };
    document.querySelectorAll(".social-links").forEach(function (wrap) {
      var s = CFG.social || {};
      Object.keys(labels).forEach(function (k) {
        if (isRealUrl(s[k])) {
          wrap.appendChild(el("a", { href: s[k], target: "_blank", rel: "noopener", text: labels[k] }));
        }
      });
      if (!wrap.children.length) wrap.hidden = true;
    });
  }

  // ---------- Sprachumschalter ----------
  function setupLangSwitch() {
    document.querySelectorAll("[data-lang-link]").forEach(function (a) {
      var l = a.getAttribute("data-lang-link");
      if (l === LANG) a.setAttribute("aria-current", "true");
      a.addEventListener("click", function () {
        try {
          localStorage.setItem("site-lang", l);
        } catch (err) {
          /* privater Modus: ignorieren */
        }
      });
    });
  }

  // ---------- Mobile Navigation ----------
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
  }

  function exampleNotice() {
    if (!CFG.showExampleNotice) return;
    var bar = el("div", { class: "example-notice", role: "note", text: t.notice });
    document.body.insertBefore(bar, document.body.firstChild);
  }

  function affiliateNote() {
    if (CFG.amazonAffiliate) return;
    document.querySelectorAll(".amazon-note").forEach(function (n) {
      n.hidden = true;
    });
  }

  function year() {
    document.querySelectorAll("[data-year]").forEach(function (n) {
      n.textContent = String(new Date().getFullYear());
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (LANGS.indexOf(LANG) === -1) LANG = "de";
    exampleNotice();
    fillText();
    renderBooks();
    renderNewsletter();
    renderSocial();
    setupLangSwitch();
    setupNav();
    affiliateNote();
    year();
  });
})();
