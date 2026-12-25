/*
 * Glas-Bühne: zeichnet die Szenenbilder per WebGL.
 *   "seam"  – Kopfbereich: eine Glasfläche zerspringt und gibt die zweite Welt frei
 *   "glass" – Welt Glashimmel: Szene zerbricht beim Scrollen wie eine Fensterscheibe
 *   "lens"  – Welt Kino: nächste Szene öffnet sich durch eine Linse
 * Ohne WebGL bleibt die Seite bei den normalen Bildern (site.js, Rückfall).
 * Keine Abhängigkeiten.
 */
(function () {
  "use strict";

  var SHARD_VS = [
    "precision highp float;",
    "attribute vec2 aPos; attribute vec2 aCen; attribute vec3 aRnd; attribute float aEdge;",
    "uniform float uAspect, uT, uSeam, uUpright;",
    "varying vec2 vUv; varying vec3 vN; varying float vK, vEdge, vCrack, vFade, vRnd;",
    "void main(){",
    "  float k, crack, fade = 1.0; vec3 off = vec3(0.0); float ang = 0.0;",
    "  vec2 c = aCen;",
    "  float s = uUpright > 0.5 ? c.y + (c.x - 0.5) * 0.16 : c.x + (c.y - 0.5) * 0.22;",
    "  s += (aRnd.x - 0.5) * 0.09 - uSeam;",
    "  k = clamp((s + 0.05) / (uUpright > 0.5 ? 0.13 : 0.2), 0.0, 1.0);",
    "  crack = smoothstep(-0.2, 0.0, s);",
    "  float e = k * k;",
    "  off = vec3((uUpright > 0.5 ? aRnd.y - 0.5 : 0.1 + 0.5 * aRnd.y) * e * 0.5, (uUpright > 0.5 ? 0.04 + 0.22 * aRnd.x : aRnd.x - 0.42) * e * 0.5, e * (aRnd.z - 0.1) * 0.7);",
    "  off.y += sin(uT * 0.5 + aRnd.x * 40.0) * 0.012 * k;",
    "  ang = e * (1.0 + aRnd.z * 2.2) + sin(uT * 0.42 + aRnd.y * 30.0) * 0.16 * k;",
    "  fade = 1.0 - smoothstep(0.62, 1.0, k + (aRnd.y - 0.5) * 0.5);",
    "  vec2 l = (aPos - c) * vec2(uAspect, 1.0);",
    "  float ph = aRnd.y * 6.2831;",
    "  vec3 a = vec3(cos(ph), sin(ph), 0.0);",
    "  float ca = cos(ang), sa = sin(ang);",
    "  vec3 v = vec3(l * mix(1.0, 0.35, 1.0 - fade), 0.0);",
    "  vec3 r = v * ca + cross(a, v) * sa + a * dot(a, v) * (1.0 - ca);",
    "  vN = vec3(0.0, 0.0, 1.0) * ca + cross(a, vec3(0.0, 0.0, 1.0)) * sa;",
    "  vec2 p = c * vec2(uAspect, 1.0) + r.xy + off.xy;",
    "  float z = off.z + r.z;",
    "  vec2 m = vec2(uAspect, 1.0) * 0.5;",
    "  p = m + (p - m) / max(0.25, 1.0 - z * 0.55);",
    "  if (k <= 0.0) p = aPos * vec2(uAspect, 1.0);",
    "  vUv = aPos; vK = k; vEdge = aEdge; vCrack = crack; vFade = fade; vRnd = aRnd.x;",
    "  vec2 n = p / vec2(uAspect, 1.0);",
    "  gl_Position = vec4(n.x * 2.0 - 1.0, 1.0 - n.y * 2.0, 0.0, 1.0);",
    "}",
  ].join("\n");

  var MIRROR = "vec2 mir(vec2 u){ return 1.0 - abs(mod(u, 2.0) - 1.0); }\n";

  var SHARD_FS = [
    "precision highp float;",
    "uniform sampler2D uA; uniform vec4 uMapA; uniform vec2 uLight; uniform float uPx;",
    "varying vec2 vUv; varying vec3 vN; varying float vK, vEdge, vCrack, vFade, vRnd;",
    MIRROR,
    "void main(){",
    "  vec2 u = vUv * uMapA.xy + uMapA.zw;",
    "  vec2 bend = vN.xy * 0.05 * min(1.0, vK * 3.0) + (vec2(vRnd, fract(vRnd * 7.3)) - 0.5) * 0.02 * vCrack;",
    "  float disp = 0.0012 * vCrack + 0.0055 * vK;",
    "  vec3 col = vec3(texture2D(uA, mir(u + bend + vec2(disp, 0.0))).r, texture2D(uA, mir(u + bend)).g, texture2D(uA, mir(u + bend - vec2(disp, 0.0))).b);",
    "  vec3 n = normalize(vN);",
    "  float facing = abs(n.z);",
    "  vec3 L = normalize(vec3(uLight, 0.65));",
    "  float spec = pow(max(0.0, abs(dot(n, normalize(L + vec3(0.0, 0.0, 1.0))))), 26.0);",
    "  col *= mix(1.0, 0.72 + 0.5 * facing, vCrack);",
    "  col += vec3(0.85, 0.93, 1.0) * spec * 0.42 * smoothstep(0.0, 0.3, vK);",
    "  col *= 1.0 + (fract(vRnd * 5.1) - 0.5) * 0.5 * vCrack;",
    "  float line = 1.0 - smoothstep(uPx * 0.5, uPx * 1.7, vEdge);",
    "  float bevel = 1.0 - smoothstep(0.0, uPx * 11.0, vEdge);",
    "  float lit = 0.35 + 0.65 * fract(vRnd * 13.7);",
    "  col += vec3(0.88, 0.95, 1.0) * (line * 0.75 * lit + bevel * bevel * 0.16) * vCrack;",
    "  float al = smoothstep(0.0, 0.35, vFade) * mix(1.0, 0.66, smoothstep(0.15, 0.8, vK));",
    "  gl_FragColor = vec4(col * al, al);",
    "}",
  ].join("\n");

  /*
   * Zerbrechende Scheibe (Welt Glashimmel). Jede Scherbe ist ein Körper mit Dicke:
   * Vorderseite, Rückseite und Bruchkanten. Ablauf über uP: Risse laufen vom Einschlag
   * nach außen, die Scheibe hält kurz, dann kippen die Stücke heraus und fallen.
   * aCen.z: 0 = Scherbe, 1 = feiner Splitter. aNor.z: ±1 = Fläche, 0 = Bruchkante.
   */
  var GLASS_VS = [
    "precision highp float;",
    "attribute vec3 aPos, aCen, aRnd, aNor; attribute float aEdge;",
    "uniform float uAspect, uP, uMax; uniform vec2 uImpact;",
    "varying vec2 vUv, vLoc; varying vec3 vN, vW; varying float vK, vEdge, vDist, vRnd, vWall, vChip;",
    "void main(){",
    "  vec2 asp = vec2(uAspect, 1.0);",
    "  vec2 d = aCen.xy - uImpact * asp;",
    "  float r = length(d), q = r / uMax;",
    "  float t = uP - (0.05 + 0.33 * q + 0.15 * aRnd.x * smoothstep(0.0, 0.2, q));",
    "  float k = clamp(t / 0.47, 0.0, 1.0);",
    "  float loose = smoothstep(0.0, 0.05, uP - 0.13 * q);",
    "  vec2 dir = d / max(r, 0.001);",
    "  float push = 0.07 + 0.5 * exp(-r * 3.0);",
    "  vec3 off = vec3(dir * push * k * (0.5 + aRnd.y), k * (aRnd.y * 0.95 - 0.2));",
    "  off.x += (aRnd.x - 0.5) * 0.16 * k;",
    "  off.y += 1.85 * k * k - 0.1 * k * aRnd.y;",
    "  if (aCen.z > 0.5) off += vec3(dir * k * aRnd.x * 0.5, k * aRnd.x * 0.5);",
    "  float ph = aRnd.x * 43.0;",
    "  vec3 a = normalize(vec3(cos(ph), sin(ph), (aRnd.y - 0.5) * 0.9));",
    "  float ang = loose * 0.022 * (aRnd.y - 0.3) + k * (0.35 + k) * aRnd.z;",
    "  float ca = cos(ang), sa = sin(ang);",
    "  vec3 l = aPos - vec3(aCen.xy, 0.0);",
    "  if (aCen.z > 0.5 && k <= 0.0) l = vec3(0.0);",
    "  vec3 v = l * ca + cross(a, l) * sa + a * dot(a, l) * (1.0 - ca);",
    "  vN = aNor * ca + cross(a, aNor) * sa + a * dot(a, aNor) * (1.0 - ca);",
    "  vec3 p = vec3(aCen.xy, 0.0) + v + off;",
    "  if (loose <= 0.0 && aCen.z < 0.5) p = aPos;",
    "  vec2 m = asp * 0.5;",
    "  float w = max(0.12, 1.0 - p.z / 1.7);",
    "  vUv = aPos.xy / asp; vLoc = l.xy; vW = vec3(p.xy - m, p.z);",
    "  vK = k; vEdge = aEdge; vDist = length(aPos.xy - uImpact * asp) / uMax; vRnd = aRnd.x;",
    "  vWall = 1.0 - abs(aNor.z); vChip = aCen.z;",
    "  gl_Position = vec4((p.x - m.x) / m.x, (m.y - p.y) / m.y, 1.0408 * w - 0.2041, w);",
    "}",
  ].join("\n");

  var GLASS_FS = [
    "precision highp float;",
    "uniform sampler2D uA, uB; uniform vec4 uMapA, uMapB; uniform vec2 uLight, uRes; uniform float uPx, uP;",
    "varying vec2 vUv, vLoc; varying vec3 vN, vW; varying float vK, vEdge, vDist, vRnd, vWall, vChip;",
    MIRROR,
    "vec3 A(vec2 v){ return texture2D(uA, mir(v * uMapA.xy + uMapA.zw)).rgb; }",
    "vec3 B(vec2 v){ return texture2D(uB, mir(v * uMapB.xy + uMapB.zw)).rgb; }",
    "void main(){",
    "  float cracked = 1.0 - smoothstep(uP / 0.13 - 0.05, uP / 0.13, vDist);",
    "  if (cracked <= 0.0 && vWall < 0.5) { gl_FragColor = vec4(A(vUv), 1.0); return; }",
    "  float free = smoothstep(0.0, 0.22, vK);",
    "  vec2 s = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uRes;",
    "  float r2 = fract(vRnd * 7.31), r3 = fract(vRnd * 13.7);",
    // echte Scheiben sind nie ganz plan: leichte Wölbung lässt Spiegelungen wandern
    "  vec3 n = normalize(vN + vec3(vLoc * (0.5 + r2) * 0.9, 0.0) * (1.0 - vWall));",
    "  vec3 V = normalize(vec3(0.0, 0.0, 1.7) - vW);",
    "  if (dot(n, V) < 0.0) n = -n;",
    "  float nv = clamp(dot(n, V), 0.0, 1.0);",
    "  float fres = 0.04 + 0.96 * pow(1.0 - nv, 5.0);",
    // Licht von oben: schmaler Glanzpunkt und weicher Schein
    "  vec3 H = normalize(normalize(vec3(uLight, 0.75)) + V);",
    "  float nh = max(0.0, dot(n, H));",
    "  float spec = pow(nh, 420.0) * 0.8 + pow(nh, 40.0) * 0.2;",
    // Umgebung: verkleinerte Szene als Spiegelbild, oben heller Himmel
    "  vec3 R = reflect(-V, n);",
    "  vec3 env = vec3(0.0), thru = vec3(0.0);",
    "  float glare = 0.0;",
    // sitzende Scherben brauchen weder Spiegelbild noch Durchblick (spart Rechenzeit am Handy)
    "  if (free > 0.0 || vWall > 0.5) {",
    "    env = A(vec2(0.5) + R.xy * 0.42) * 1.15 + vec3(0.62, 0.72, 0.78) * smoothstep(0.15, 0.95, -R.y) * 0.7;",
    // schmale Lichtbänder wie von Fenstern: der typische schräge Glanzstreifen auf Glas
    "    float g1 = (R.x * 0.75 + R.y * 0.66 + 0.2) / 0.07, g2 = (R.x * 0.75 + R.y * 0.66 + 0.42) / 0.025;",
    "    glare = exp(-g1 * g1) * 0.55 + exp(-g2 * g2) * 0.4;",
    // Durchblick: die Szene dahinter, gebrochen und an schrägen Stellen farbig gesäumt
    "    vec2 bend = n.xy * (0.045 + 0.05 * vWall);",
    "    float ca = 0.05 + 0.09 * (1.0 - nv);",
    "    thru = vec3(B(s - bend * (1.0 - ca)).r, B(s - bend).g, B(s - bend * (1.0 + ca)).b);",
    "    float path = min(1.0, 0.35 / max(nv, 0.12));",
    "    thru *= mix(vec3(1.0), vec3(0.74, 0.9, 0.87), path);",
    "  }",
    "  vec3 col;",
    "  if (vWall > 0.5) {",
    // Bruchkante: Muschelbruch-Rillen, grünlich tiefes Glas, helle Lichtkanten
    "    float along = dot(vLoc, vec2(0.8, 0.6));",
    "    float rib = 0.5 + 0.22 * sin(along * 61.0 + vRnd * 40.0) + 0.16 * sin(along * 143.0 + r2 * 30.0) + 0.12 * sin(along * 390.0 + sin(along * 71.0) * 4.0);",
    "    col = thru * (0.35 + 0.4 * rib) + vec3(0.05, 0.17, 0.16) * (0.3 + 0.9 * rib);",
    "    col += env * (0.18 + fres * 0.6) + vec3(0.8, 0.96, 0.95) * (spec + pow(max(0.0, -n.y), 2.0) * 0.6 * rib * rib);",
    "    col = mix(A(vUv), col, cracked);",
    "  } else {",
    // Solange die Scherbe sitzt, trägt sie das Bild; gelöst wird sie zu klarem Glas
    "    vec2 slip = (vec2(vRnd, r2) - 0.5) * 0.013 * cracked;",
    "    vec3 pic = A(vUv + slip) * (1.0 + (r3 - 0.5) * 0.22 * cracked);",
    "    col = mix(pic, mix(thru, pic, 0.16), free);",
    "    col = mix(col, env, clamp(fres * free + 0.1 * free, 0.0, 0.85));",
    "    col += vec3(0.92, 0.97, 1.0) * (spec * (0.25 * cracked + 0.75 * free) + glare * free * (0.45 + 0.55 * r3));",
    // Rand: feine Lichtlinie, daneben dunkle Totalreflexion
    "    float glint = 0.25 + 0.75 * pow(0.5 + 0.5 * sin(atan(vLoc.y, vLoc.x) * 2.0 + r3 * 6.28), 2.0);",
    "    float line = 1.0 - smoothstep(uPx * 0.4, uPx * 1.5, vEdge);",
    "    float rim = 1.0 - smoothstep(uPx * 1.0, uPx * (4.0 + 5.0 * r2), vEdge);",
    "    col *= 1.0 - 0.38 * rim * cracked * (1.0 - glint * 0.6);",
    "    col += vec3(0.84, 0.97, 0.97) * line * glint * 0.8 * cracked;",
    // zermahlenes Glas am Einschlag
    "    col += vec3(0.75, 0.82, 0.84) * exp(-vDist * 26.0) * 0.55 * cracked * (0.4 + 0.6 * r3);",
    "  }",
    "  if (vChip > 0.5) col = col * 0.8 + vec3(0.7, 0.85, 0.88) * (0.12 + 0.75 * pow(abs(sin(vRnd * 50.0 + vK * 26.0)), 10.0));",
    "  gl_FragColor = vec4(col, 1.0);",
    "}",
  ].join("\n");

  var QUAD_VS = "attribute vec2 aPos; varying vec2 vUv; void main(){ vUv = aPos; gl_Position = vec4(aPos.x * 2.0 - 1.0, 1.0 - aPos.y * 2.0, 0.0, 1.0); }";

  var QUAD_FS = [
    "precision highp float;",
    "uniform sampler2D uA, uB; uniform vec4 uMapA, uMapB; uniform float uP, uAspect; uniform vec2 uImpact; uniform float uLens;",
    "varying vec2 vUv;",
    MIRROR,
    "vec3 pa(vec2 v){ return texture2D(uA, mir(v * uMapA.xy + uMapA.zw)).rgb; }",
    "vec3 pb(vec2 v){ return texture2D(uB, mir(v * uMapB.xy + uMapB.zw)).rgb; }",
    "void main(){",
    "  if (uLens < 0.5 || uP <= 0.0) { gl_FragColor = vec4(pa(vUv), 1.0); return; }",
    "  if (uP >= 1.0) { gl_FragColor = vec4(pb(vUv), 1.0); return; }",
    "  vec2 asp = vec2(uAspect, 1.0);",
    "  vec2 c = mix(uImpact, vec2(0.5), uP);",
    "  vec2 d = (vUv - c) * asp;",
    "  float r = length(d);",
    "  float R = uP * uP * (length(asp) * 0.5 + 0.12) + uP * 0.12;",
    "  float q = r / max(R, 0.0001);",
    "  float ring = 0.045 * smoothstep(0.0, 0.25, uP);",
    "  if (q < 1.0) {",
    "    float b = pow(q, 5.0);",
    "    vec2 dir = d / max(r, 0.0001) / asp;",
    "    float push = -b * 0.34 * R * (1.0 - uP * 0.6);",
    "    float ca = b * 0.05 * min(R, 0.4);",
    "    vec2 z = c + (vUv - c) * mix(0.72, 1.0, uP);",
    "    vec3 col = vec3(pb(z + dir * (push + ca)).r, pb(z + dir * push).g, pb(z + dir * (push - ca)).b);",
    "    col *= 1.0 - 0.45 * b;",
    "    col += vec3(1.0, 0.82, 0.5) * pow(q, 40.0) * 0.8;",
    "    float gl = smoothstep(0.55, 0.0, length(d / R - vec2(-0.45, -0.5)));",
    "    col += vec3(1.0, 0.9, 0.7) * gl * 0.12 * (1.0 - uP);",
    "    gl_FragColor = vec4(col, 1.0);",
    "  } else if (r < R + ring) {",
    "    float w = (r - R) / ring;",
    "    float an = atan(d.y, d.x);",
    "    float teeth = step(0.72, w) * smoothstep(0.1, 0.3, abs(sin(an * 48.0)));",
    "    float shine = 0.5 + 0.5 * sin(an * 2.0 + 2.4);",
    "    vec3 brass = mix(vec3(0.17, 0.11, 0.05), vec3(0.93, 0.74, 0.43), shine * (0.35 + 0.65 * sin(w * 3.14)));",
    "    brass += vec3(1.0, 0.9, 0.7) * pow(1.0 - abs(w - 0.28), 24.0) * 0.4;",
    "    brass *= 1.0 - teeth * 0.75;",
    "    gl_FragColor = vec4(brass, 1.0);",
    "  } else {",
    "    float sh = smoothstep(0.22, 0.0, r - R - ring);",
    "    gl_FragColor = vec4(pa(vUv) * (1.0 - 0.6 * sh) * (1.0 - 0.3 * uP), 1.0);",
    "  }",
    "}",
  ].join("\n");

  // Einschlag in der Scheibe (Welt Glashimmel), Anteil von Breite und Höhe
  var IMPACT = [0.56, 0.3];

  // Reproduzierbarer Zufall, damit das Bruchmuster immer gleich schön ist
  function rng(seed) {
    return function () {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  }

  // Vieleck an einer Geraden durch c in Richtung w teilen
  function splitPoly(poly, c, w) {
    var nx = -Math.sin(w), ny = Math.cos(w);
    var a = [], b = [];
    poly.forEach(function (A, i) {
      var B = poly[(i + 1) % poly.length];
      var da = (A[0] - c[0]) * nx + (A[1] - c[1]) * ny, db = (B[0] - c[0]) * nx + (B[1] - c[1]) * ny;
      (da >= 0 ? a : b).push(A);
      if (da * db < 0) {
        var f = da / (da - db);
        var X = [A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f];
        a.push(X);
        b.push(X);
      }
    });
    return a.length > 2 && b.length > 2 ? [a, b] : [poly];
  }
  function centre(poly) {
    var x = 0, y = 0;
    poly.forEach(function (v) { x += v[0]; y += v[1]; });
    return [x / poly.length, y / poly.length];
  }

  // Bruchmuster: Voronoi-Zellen (Halbebenen-Schnitt), danach strahlenförmig vom
  // Einschlag aus in spitze Splitter geteilt. Ausgabe als Dreiecksfächer.
  function shardMesh(points, aspect, rand, hit) {
    var out = [];
    points.forEach(function (p, i) {
      var poly = [[0, 0], [aspect, 0], [aspect, 1], [0, 1]];
      for (var j = 0; j < points.length && poly.length; j++) {
        if (j === i) continue;
        var q = points[j];
        var nx = q[0] - p[0], ny = q[1] - p[1];
        var lim = (q[0] * q[0] + q[1] * q[1] - p[0] * p[0] - p[1] * p[1]) / 2;
        var next = [];
        for (var a = 0; a < poly.length; a++) {
          var A = poly[a], B = poly[(a + 1) % poly.length];
          var da = A[0] * nx + A[1] * ny - lim, db = B[0] * nx + B[1] * ny - lim;
          if (da <= 0) next.push(A);
          if ((da < 0 && db > 0) || (da > 0 && db < 0)) {
            var f = da / (da - db);
            next.push([A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f]);
          }
        }
        poly = next;
      }
      if (poly.length < 3) return;
      var parts = [poly];
      for (var cut = 0; cut < 2; cut++) {
        var more = [];
        parts.forEach(function (pp) {
          if (rand() > (cut ? 0.45 : 0.86)) return more.push(pp);
          var m = centre(pp);
          var w = Math.atan2(m[1] - hit[1], m[0] - hit[0]) + (rand() - 0.5) * (cut ? 2.4 : 0.8);
          more.push.apply(more, splitPoly(pp, m, w));
        });
        parts = more;
      }
      parts.forEach(function (pp) {
        var m = centre(pp);
        var cx = m[0], cy = m[1];
        var r = [rand(), rand(), rand()];
        pp.forEach(function (A, k) {
          var B = pp[(k + 1) % pp.length];
          var len = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1e-6;
          var h = Math.abs((B[0] - A[0]) * (A[1] - cy) - (A[0] - cx) * (B[1] - A[1])) / len;
          [[cx, cy, h], [A[0], A[1], 0], [B[0], B[1], 0]].forEach(function (v) {
            out.push(v[0] / aspect, v[1], cx / aspect, cy, r[0], r[1], r[2], v[2]);
          });
        });
      });
    });
    return new Float32Array(out);
  }

  // Vieleck auf das Rechteck [0..w] x [0..1] zuschneiden
  function clipRect(poly, w) {
    [[0, 0, 1], [0, w, -1], [1, 0, 1], [1, 1, -1]].forEach(function (e) {
      var out = [];
      poly.forEach(function (A, i) {
        var B = poly[(i + 1) % poly.length];
        var da = (A[e[0]] - e[1]) * e[2], db = (B[e[0]] - e[1]) * e[2];
        if (da >= 0) out.push(A);
        if (da * db < 0) {
          var f = da / (da - db);
          out.push([A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f]);
        }
      });
      poly = out;
    });
    return poly;
  }

  // Bruchbild einer Fensterscheibe: Strahlenrisse vom Einschlag aus, die sich nach
  // außen gabeln, verbunden durch kurze Querrisse. Innen Krümel, außen lange Dolche.
  function paneMesh(aspect, rand, hit, chips) {
    var out = [];
    var RAYS = 34; // gerade Nummern laufen ab der Mitte, ungerade zweigen später ab
    var radii = [0, 0.028, 0.062, 0.115, 0.19, 0.3, 0.45, 0.66, 0.95, 1.4, 2.6 + aspect];
    var FORK = 4;
    var i, j;
    var ang = [], node = [];
    for (i = 0; i < RAYS; i++) ang.push(((i + (rand() - 0.5) * 0.78) / RAYS) * Math.PI * 2);
    for (j = 0; j < radii.length; j++) {
      node.push([]);
      for (i = 0; i < RAYS; i++) {
        ang[i] += (rand() - 0.5) * 0.035;
        var r = radii[j] * (1 + (rand() - 0.5) * 0.42);
        node[j].push([hit[0] + Math.cos(ang[i]) * r, hit[1] + Math.sin(ang[i]) * r]);
      }
    }
    function add(poly, thick, chip) {
      var m = centre(poly);
      var size = 0;
      poly.forEach(function (v) { size = Math.max(size, Math.hypot(v[0] - m[0], v[1] - m[1])); });
      if (size < 0.002) return;
      // große Stücke taumeln träge, kleine schnell
      var rnd = [rand(), rand(), (rand() < 0.5 ? -1 : 1) * (0.8 + rand() * 1.6) * Math.min(3, 0.55 + 0.09 / size)];
      function put(x, y, z, nx, ny, nz, h) {
        out.push(x, y, z, m[0], m[1], chip, rnd[0], rnd[1], rnd[2], nx, ny, nz, h);
      }
      poly.forEach(function (A, n) {
        var B = poly[(n + 1) % poly.length];
        var ex = B[0] - A[0], ey = B[1] - A[1], len = Math.hypot(ex, ey);
        if (len < 1e-6) return;
        var nx = ey / len, ny = -ex / len;
        var h = (A[0] - m[0]) * nx + (A[1] - m[1]) * ny;
        if (h < 0) { nx = -nx; ny = -ny; h = -h; }
        [0, -thick].forEach(function (z) {
          var nz = z ? -1 : 1;
          put(m[0], m[1], z, 0, 0, nz, h);
          put(A[0], A[1], z, 0, 0, nz, 0);
          put(B[0], B[1], z, 0, 0, nz, 0);
        });
        [[A, 0], [B, 0], [B, 1], [A, 0], [B, 1], [A, 1]].forEach(function (v) {
          put(v[0][0], v[0][1], -v[1] * thick, nx, ny, 0, 0);
        });
      });
    }
    function sector(a, b) {
      // a, b: benachbarte Strahlen; von innen nach außen, Querrisse fehlen manchmal
      var from = b - a > 1 ? 0 : FORK;
      var to = b - a > 1 ? FORK : radii.length - 1;
      var start = from;
      for (var ring = from + 1; ring <= to; ring++) {
        if (ring < to && ring > 2 && ring - start < 3 && rand() < 0.36) continue;
        var poly = [], n;
        for (n = start; n <= ring; n++) poly.push(node[n][a % RAYS]);
        if (b - a > 1 && ring === FORK) poly.push(node[ring][(a + 1) % RAYS]);
        for (n = ring; n >= (start || 1); n--) poly.push(node[n][b % RAYS]);
        start = ring;
        poly = clipRect(poly, aspect);
        if (poly.length < 3) continue;
        var parts = [poly];
        if (ring > 3 && rand() < 0.4) {
          var m = centre(poly);
          parts = splitPoly(poly, m, Math.atan2(m[1] - hit[1], m[0] - hit[0]) + (rand() - 0.5) * 2.2);
        }
        parts.forEach(function (p) { add(p, 0.0075, 0); });
      }
    }
    for (i = 0; i < RAYS; i += 2) sector(i, i + 2);
    for (i = 0; i < RAYS; i++) sector(i, i + 1);
    // feine Splitter entlang der Risse, dicht am Einschlag
    for (i = 0; i < chips; i++) {
      j = 1 + Math.floor(Math.pow(rand(), 1.3) * (radii.length - 2));
      var o = node[j][Math.floor(rand() * RAYS)], q = 0.0018 + Math.pow(rand(), 3) * 0.0085, w = rand() * 6.28;
      if (o[0] < 0 || o[0] > aspect || o[1] < 0 || o[1] > 1) continue;
      add([0, 1.7 + rand(), 3.6 + rand()].map(function (t) {
        var l = q * (0.6 + rand());
        return [o[0] + Math.cos(w + t) * l, o[1] + Math.sin(w + t) * l];
      }), q * 0.5, 1);
    }
    return new Float32Array(out);
  }

  function program(gl, vs, fs) {
    var p = gl.createProgram();
    [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(function (d) {
      var s = gl.createShader(d[0]);
      gl.shaderSource(s, d[1]);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || "Shader");
      gl.attachShader(p, s);
    });
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || "Programm");
    var u = {};
    for (var i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) {
      var n = gl.getActiveUniform(p, i).name;
      u[n] = gl.getUniformLocation(p, n);
    }
    return { p: p, u: u };
  }

  // Bild formatfüllend in einen Bereich legen. region = [x, y, breite, höhe] (0..1),
  // f = { x, y, zoom } Bildschwerpunkt. Ergebnis: uv = pos * xy + zw
  function cover(img, aspect, region, f) {
    var ia = img.naturalWidth / img.naturalHeight;
    var ra = (region[2] * aspect) / region[3];
    var sx = 1, sy = 1;
    if (ra > ia) sy = ia / ra;
    else sx = ra / ia;
    var z = 1 / (f.zoom || 1);
    sx *= z;
    sy *= z;
    var ox = (1 - sx) * f.x, oy = (1 - sy) * f.y;
    return [sx / region[2], sy / region[3], ox - (region[0] * sx) / region[2], oy - (region[1] * sy) / region[3]];
  }

  /*
   * stage(canvas, { mode, onLost }) -> { draw(state), resize(), aspect } oder null
   * state: { a: Bild, b: Bild, mapA(aspect), mapB(aspect), p, seam, t, light, impact }
   */
  function stage(canvas, opts) {
    var gl = null;
    try {
      gl = canvas.getContext("webgl", { alpha: false, antialias: true, premultipliedAlpha: true, powerPreference: "high-performance", failIfMajorPerformanceCaveat: !window.__glasTest });
    } catch (e) {}
    if (!gl) return null;
    var shard, quad;
    try {
      shard = opts.mode === "lens" ? null : opts.mode === "glass" ? program(gl, GLASS_VS, GLASS_FS) : program(gl, SHARD_VS, SHARD_FS);
      quad = program(gl, QUAD_VS, QUAD_FS);
    } catch (e) {
      return null;
    }
    var quadBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 1]), gl.STATIC_DRAW);
    var meshBuf = gl.createBuffer();
    var meshCount = 0;
    var meshAspect = 0;
    var textures = [];
    var quality = 1;
    var api = { aspect: 1, lost: false };

    canvas.addEventListener("webglcontextlost", function (e) {
      e.preventDefault();
      api.lost = true;
      if (opts.onLost) opts.onLost();
    });

    function texture(img) {
      for (var i = 0; i < textures.length; i++) if (textures[i].img === img && textures[i].src === img.currentSrc) return textures[i].tex;
      var tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
      textures = textures.filter(function (t) {
        if (t.img === img) gl.deleteTexture(t.tex);
        return t.img !== img;
      });
      textures.push({ img: img, src: img.currentSrc, tex: tex });
      return tex;
    }

    function buildMesh() {
      if (!shard || Math.abs(meshAspect - api.aspect) / api.aspect < 0.12) return;
      meshAspect = api.aspect;
      var A = api.aspect;
      var rand = rng(opts.mode === "seam" ? 41 : 7);
      var data;
      if (opts.mode === "seam") {
        var pts = [];
        var up = A < 0.85;
        var i;
        for (i = 0; i < 95; i++) {
          var g = (rand() + rand() + rand()) / 3 - 0.5;
          var along = rand();
          pts.push(up ? [along * A, 0.52 + g * 1.0] : [(0.54 + g * 1.05) * A, along]);
        }
        for (i = 0; i < 22; i++) pts.push([rand() * A, rand()]);
        pts = pts.filter(function (p) { return p[0] > 0 && p[0] < A && p[1] > 0 && p[1] < 1; });
        data = shardMesh(pts, A, rand, up ? [0.7 * A, 0.5] : [0.52 * A, 0.34]);
        meshCount = data.length / 8;
      } else {
        data = paneMesh(A, rand, [IMPACT[0] * A, IMPACT[1]], canvas.clientWidth < 900 ? 170 : 420);
        meshCount = data.length / 13;
      }
      gl.bindBuffer(gl.ARRAY_BUFFER, meshBuf);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    }

    api.resize = function () {
      var w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return false;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      // Handy: sparsam. PC: bis 4K scharf, bei Rucklern senkt lower() die Auflösung
      var cap = Math.sqrt((w < 900 ? 2600000 : 8300000) / (w * h));
      var s = Math.min(dpr, w < 900 ? Math.max(1, cap) : cap) * quality;
      var W = Math.round(w * s), H = Math.round(h * s);
      if (canvas.width !== W || canvas.height !== H) {
        canvas.width = W;
        canvas.height = H;
      }
      api.aspect = w / h;
      buildMesh();
      return true;
    };
    // bei schwacher Grafik Auflösung senken; false = schon am Minimum
    api.lower = function () {
      if (quality <= 0.6) return false;
      quality -= 0.2;
      return api.resize();
    };

    function attrib(prog, name, size, stride, offset) {
      var l = gl.getAttribLocation(prog.p, name);
      if (l < 0) return;
      gl.enableVertexAttribArray(l);
      gl.vertexAttribPointer(l, size, gl.FLOAT, false, stride * 4, offset * 4);
    }
    function bind(unit, img, loc) {
      var tex = texture(img);
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.uniform1i(loc, unit);
    }
    function drawQuad(a, mapA, b, mapB, p, impact) {
      gl.useProgram(quad.p);
      gl.disable(gl.BLEND);
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
      for (var i = 0; i < 5; i++) gl.disableVertexAttribArray(i);
      attrib(quad, "aPos", 2, 2, 0);
      bind(0, a, quad.u.uA);
      bind(1, b, quad.u.uB);
      gl.uniform4fv(quad.u.uMapA, mapA);
      gl.uniform4fv(quad.u.uMapB, mapB);
      gl.uniform1f(quad.u.uAspect, api.aspect);
      gl.uniform1f(quad.u.uP, p);
      gl.uniform1f(quad.u.uLens, opts.mode === "lens" ? 1 : 0);
      gl.uniform2fv(quad.u.uImpact, impact);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }

    // Scherben als feste Körper: die Tiefe sortiert die Grafikkarte
    function drawGlass(s) {
      gl.useProgram(shard.p);
      gl.enable(gl.DEPTH_TEST);
      gl.clear(gl.DEPTH_BUFFER_BIT);
      gl.bindBuffer(gl.ARRAY_BUFFER, meshBuf);
      attrib(shard, "aPos", 3, 13, 0);
      attrib(shard, "aCen", 3, 13, 3);
      attrib(shard, "aRnd", 3, 13, 6);
      attrib(shard, "aNor", 3, 13, 9);
      attrib(shard, "aEdge", 1, 13, 12);
      bind(0, s.a, shard.u.uA);
      bind(1, s.b, shard.u.uB);
      gl.uniform4fv(shard.u.uMapA, s.mapA);
      gl.uniform4fv(shard.u.uMapB, s.mapB);
      gl.uniform1f(shard.u.uAspect, api.aspect);
      gl.uniform1f(shard.u.uP, s.p * 0.78); // danach sind alle Stücke aus dem Bild
      gl.uniform1f(shard.u.uMax, Math.hypot(Math.max(IMPACT[0], 1 - IMPACT[0]) * api.aspect, Math.max(IMPACT[1], 1 - IMPACT[1])));
      gl.uniform2fv(shard.u.uImpact, IMPACT);
      gl.uniform2fv(shard.u.uLight, s.light || [0.2, -0.6]);
      gl.uniform2f(shard.u.uRes, canvas.width, canvas.height);
      gl.uniform1f(shard.u.uPx, 1 / canvas.clientHeight);
      gl.drawArrays(gl.TRIANGLES, 0, meshCount);
      gl.disable(gl.DEPTH_TEST);
    }

    api.draw = function (s) {
      if (api.lost) return;
      gl.viewport(0, 0, canvas.width, canvas.height);
      var impact = s.impact || [0.5, 0.24];
      if (opts.mode === "lens") {
        drawQuad(s.a, s.mapA, s.b || s.a, s.mapB || s.mapA, s.b ? s.p : 0, impact);
        return;
      }
      if (opts.mode === "glass" && (!s.b || s.p <= 0)) {
        drawQuad(s.a, s.mapA, s.a, s.mapA, 0, impact);
        return;
      }
      drawQuad(s.b, s.mapB, s.b, s.mapB, 0, impact);
      if (opts.mode === "glass") {
        if (s.p < 1) drawGlass(s);
        return;
      }
      gl.useProgram(shard.p);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.bindBuffer(gl.ARRAY_BUFFER, meshBuf);
      attrib(shard, "aPos", 2, 8, 0);
      attrib(shard, "aCen", 2, 8, 2);
      attrib(shard, "aRnd", 3, 8, 4);
      attrib(shard, "aEdge", 1, 8, 7);
      bind(0, s.a, shard.u.uA);
      gl.uniform4fv(shard.u.uMapA, s.mapA);
      gl.uniform1f(shard.u.uAspect, api.aspect);
      gl.uniform1f(shard.u.uT, s.t || 0);
      gl.uniform1f(shard.u.uSeam, s.seam || 0);
      gl.uniform1f(shard.u.uUpright, api.aspect < 0.85 ? 1 : 0);
      gl.uniform2fv(shard.u.uLight, s.light || [0.2, -0.6]);
      gl.uniform1f(shard.u.uPx, 1 / canvas.clientHeight);
      gl.drawArrays(gl.TRIANGLES, 0, meshCount);
    };
    return api;
  }

  window.GLAS = { stage: stage, cover: cover };
})();
