/* Laboratorio, Álgebra de la ESO: «Dibuja el problema» (barras), «Los dos tiques» (reducción) y «Ordena los pasos».
   ORDENA: cada ejercicio es {e: enunciado, L: [[paso, [pasos que tienen que ir antes]], …]}; sin la segunda parte, va detrás del anterior.
   Los de Análisis de 2.º Bach están en labo-analisis.js. */
(function(){
"use strict";
var L = LABO, az = L.az, de = L.de, K = L.K, pol = L.pol, rec = L.rec, let_ = L.let_, lin = L.lin;
function mas(v){ return v < 0 ? "- " + -v : "+ " + v; }
function campo(p, t){ var l = L.el("label", "", t + " "), i = document.createElement("input"); i.type = "text"; i.inputMode = "text"; i.autocomplete = "off"; l.append(i); p.append(l); return i; }
function lee(i){ var q = /^(-?\d+(?:\.\d+)?)(?:\/(\d+(?:\.\d+)?))?$/.exec(i.value.replace(/[€\s]/g, "").replace(/,/g, ".").replace(/−/g, "-")); return q && +(q[2] || 1) ? q[1] / (q[2] || 1) : NaN; } /* el teclado de números del iPhone no tiene el menos */

/* ---------- Dibuja el problema ---------- */
L.pon("barras", {t: "Dibuja el problema", g: "juego", d: "Haz una barra para cada persona con trozos iguales de $x$ y con trozos de unidades. La ecuación se lee en el dibujo.", f: function(m, dib, C){
  var nivel = 1, P, B, ok, fin, E, R, F, I, M, s; L.elige(m, [[1, "Dos personas"], [2, "Tres personas"]], 1, function(v){ nivel = v; nueva(); });
  E = L.el("p", "lb-en"); m.append(E); M = L.el("div"); m.append(M); F = L.el("form", "lb-num"); F.onsubmit = function(ev){ ev.preventDefault(); prueba(); };
  s = L.lienzo(dib, 720, 430, 1); var Q; m.append(F); Q = L.botones(m, [["Comprobar", prueba, 1], ["Otro problema", nueva]]); R = L.resul(m);
  function nueva(){ var T = de([["€", "tienen", "tiene"], ["cromos", "tienen", "tiene"], ["puntos", "han hecho", "ha hecho"], ["km", "han corrido", "ha corrido"]]), n = L.baraja(["Lucía", "Omar", "Ana", "Pablo", "Noa", "Marcos"]), x = az(3, 12), k = az(2, 4), d = az(2, 9), v = {2: "el doble", 3: "el triple", 4: "cuatro veces lo"}, F_, t, dif = false; ok = fin = false;
    function vez(k){ return v[k] + " que "; } function y(){ return T[2]; }
    if(nivel === 1){ var c = az(1, C === "1eso" ? 2 : 4);
      if(c === 1){ F_ = [[1, 0], [k, 0]]; t = n[1] + " " + y() + " " + vez(k) + n[0] + "."; }
      if(c === 2){ F_ = [[1, 0], [1, d]]; t = n[1] + " " + y() + " " + d + " " + T[0] + " más que " + n[0] + "."; }
      if(c === 3){ F_ = [[1, 0], [k, d]]; t = n[1] + " " + y() + " " + d + " " + T[0] + " más que " + v[k] + " " + (k === 4 ? "que " : "de ") + n[0] + "."; }
      if(c === 4){ F_ = [[1, 0], [k, 0]]; dif = true; t = n[1] + " " + y() + " " + vez(k) + n[0] + "."; } }
    else { F_ = [[1, 0], [k = az(2, 3), 0], [1, d]]; t = n[1] + " " + y() + " " + vez(k) + n[0] + ", y " + n[2] + ", " + d + " " + T[0] + " más que " + n[0] + "."; if(Math.random() < .4 && C !== "1eso"){ F_[2] = [k, d]; t = n[1] + " " + y() + " " + vez(k) + n[0] + ", y " + n[2] + ", " + d + " " + T[0] + " más que " + n[1] + "."; } }
    var S = F_.reduce(function(a, f){ return a + f[0] * x + f[1]; }, 0); if(dif) S = F_[1][0] * x - x;
    t += dif ? " " + n[1] + " " + y() + " " + S + " " + T[0] + " más que " + n[0] + "." : " Entre " + (nivel === 1 ? "los dos " : "los tres ") + T[1] + " " + S + " " + T[0] + ".";
    P = {n: n, x: x, F: F_, S: S, dif: dif, u: T[0], v: y()}; E.innerHTML = t + " ¿" + (T[0] === "km" ? "Cuántos km" : T[0] === "€" ? "Cuánto dinero" : "Cuántos " + T[0]) + " " + y() + " cada persona?"; B = F_.map(function(f, i){ return i ? [0, 0] : [1, 0]; });
    M.innerHTML = ""; B.forEach(function(b, i){ if(!i) return; var g = L.el("div", "lb-ba", "<b>" + n[i] + "</b>"); M.append(g); [["+ x", 0, 1], ["− x", 0, -1], ["+ 1", 1, 1], ["− 1", 1, -1]].forEach(function(z){ var q = L.el("button", "", z[1] ? z[0] : z[0].replace("x", "$x$")); q.type = "button"; q.setAttribute("aria-label", n[i] + ": " + (z[2] > 0 ? "poner " : "quitar ") + (z[1] ? "una unidad" : "un trozo de x")); q.onclick = function(){ if(ok) return; B[i][z[1]] = Math.max(0, Math.min(z[1] ? 12 : 5, B[i][z[1]] + z[2])); R(""); pinta(); }; g.append(q); }); });
    F.innerHTML = ""; I = null; Q[0].disabled = false; Q[0].textContent = "Comprobar"; R("<p>" + n[0] + " es la barra de $x$. Haz " + (nivel === 1 ? "la de " + n[1] : "las otras dos") + ".</p>"); pinta(); }
  function ec(){ var f = P.F.map(function(b){ return pol([[b[0], "x"], [b[1], ""]]); }); return P.dif ? f[1] + " - x = " + P.S : f.map(function(t, i){ return i && /[+]/.test(t) ? "(" + t + ")" : t; }).join(" + ") + " = " + P.S; }
  function prueba(){ if(fin) return; if(!ok){ var mal = P.F.findIndex(function(f, i){ return f[0] !== B[i][0] || f[1] !== B[i][1]; });
      if(mal > 0){ R("<p class=ro>La barra de " + P.n[mal] + " no es esa. " + (B[mal][0] !== P.F[mal][0] ? "Mira cuántos trozos de $x$ lleva." : "Mira cuántas unidades lleva además de los trozos de $x$.") + "</p>"); return; }
      ok = true; I = campo(F, "$x =$"); I.setAttribute("aria-label", "x"); pinta(); R("<p class=ve>Bien. En el dibujo se lee la ecuación:</p><p>$" + ec() + "$</p><p>Resuélvela.</p>"); if(matchMedia("(min-width:821px)").matches) I.focus(); return; }
    var v = lee(I); if(isNaN(v)){ R("<p>$" + ec() + "$</p><p class=ro>Escribe cuánto vale $x$.</p>"); return; }
    if(v !== P.x){ R("<p>$" + ec() + "$</p><p class=ro>Con $x = " + K(v) + "$ no sale " + P.S + ". Vuelve a mirar la ecuación.</p>"); return; }
    fin = true; Q[0].disabled = true; var a = P.F.reduce(function(a, f){ return a + f[0]; }, 0), b = P.F.reduce(function(a, f){ return a + f[1]; }, 0); if(P.dif) a = P.F[1][0] - 1;
    R("<p>$" + ec() + "$</p>" + (b ? "<p>$" + a + "x = " + (P.S - b) + "$</p>" : a > 1 ? "<p>$" + a + "x = " + P.S + "$</p>" : "") + "<p>$x = " + P.x + "$</p><p class=ve>" + P.F.map(function(f, i){ var c = f[0] * P.x + f[1]; return P.n[i] + " " + P.v + " " + c + " " + P.u; }).join(", ").replace(/, ([^,]*)$/, " y $1") + ".</p>"); pinta(); }
  function pinta(){ var h = '<rect width="720" height="430" fill="#fff"/>', u = 72, w1 = 15, y0 = 40, alto = 66, sep = P.F.length === 3 ? 108 : 130, mx = 0;
    var G = B.map(function(b){ return b[0] * u + b[1] * w1; }); mx = Math.max.apply(0, G.concat(u)); var e = Math.min(1, 470 / mx); u *= e; w1 *= e;
    B.forEach(function(b, i){ var y = y0 + i * sep, x = 118, k; h += let_(106, y + 42, P.n[i], "negro", {a: "end", t: 27}); for(k = 0; k < b[0]; k++){ h += rec(x, y, u, alto, "naranja", .35, 2.5) + let_(x + u / 2, y + 44, fin ? P.x : "x", "naranja", {t: 32}); x += u; }
      if(b[1]){ for(k = 0; k < b[1]; k++) h += rec(x + k * w1, y, w1, alto, "azul", .3, 1.5); h += let_(x + b[1] * w1 / 2, y - 8, b[1], "azul", {t: 26}); x += b[1] * w1; }
      if(!b[0] && !b[1]) h += '<rect x="118" y="' + y + '" width="120" height="' + alto + '" fill="none" stroke="#9fb3cf" stroke-width="2" stroke-dasharray="7 6"/>';
      if(P.dif && i === 1 && ok){ h += lin(118 + u, y0 + alto + 4, 118 + u, y + alto + 14, "rojo", 2.5, "7 6") + '<path d="M' + (120 + u) + " " + (y + alto + 12) + "v10H" + (x - 2) + 'v-10" fill="none" stroke="var(--b-rojo)" stroke-width="3"/>' + let_((118 + u + x) / 2, y + alto + 50, P.S, "rojo", {t: 30}); } });
    if(!P.dif){ var a = y0, b = y0 + (B.length - 1) * sep + alto; h += '<path d="M618 ' + a + "q16 0 16 18V" + ((a + b) / 2 - 14) + "q0 14 12 14q-12 0-12 14V" + (b - 18) + 'q0 18-16 18" fill="none" stroke="var(--b-rojo)" stroke-width="3.5"/>' + let_(654, (a + b) / 2 + 11, P.S, "rojo", {a: "start", t: 32}); }
    s.innerHTML = h; s.setAttribute("aria-label", B.map(function(b, i){ return P.n[i] + ": " + b[0] + " trozos de x y " + b[1] + " unidades"; }).join(". ")); }
  nueva(); }});

/* ---------- Los dos tiques: reducción ---------- */
L.pon("tiques", {t: "Los dos tiques", g: "juego", d: "Con dos compras se puede saber cuánto cuesta cada cosa. Consigue que se quede un solo producto al restar los tiques.", f: function(m, dib){
  var nivel = 1, A, Z, v, X, Y, H, paso, res, R, F, I, s, B, B2; L.elige(m, [[1, "Restar"], [2, "Multiplicar un tique"], [3, "Multiplicar los dos"]], 1, function(q){ nivel = q; nueva(); });
  B = L.botones(m, [["Tique 1 × 2", function(){ por(0, 2); }], ["Tique 1 × 3", function(){ por(0, 3); }], ["Tique 2 × 2", function(){ por(1, 2); }], ["Tique 2 × 3", function(){ por(1, 3); }]]);
  B2 = L.botones(m, [["Restar los tiques", resta, 1], ["Volver a los tiques", vuelve], ["Otra compra", nueva]]); F = L.el("form", "lb-num"); F.onsubmit = function(ev){ ev.preventDefault(); prueba(); }; m.append(F); R = L.resul(m); s = L.lienzo(dib, 720, 470, 1);
  function nueva(){ X = az(2, 6); do Y = az(1, 5); while(Y === X); var a, b, c, d;
    if(nivel === 1){ a = az(1, 3); b = az(1, 3); c = a + az(1, 2); d = b; if(Math.random() < .5) A = [[b, a], [d, c]]; else A = [[a, b], [c, d]]; }
    if(nivel === 2){ var k = az(2, 3); a = 1; b = az(1, 2); c = k; do d = az(1, 4); while(d === b * k); if(Math.random() < .5) A = [[a, b], [c, d]]; else A = [[b, a], [d, c]]; }
    if(nivel === 3) A = de([[[2, 3], [3, 2]], [[3, 1], [2, 3]].map(function(p){ return [p[0], p[1]]; }), [[2, 1], [3, 4]], [[2, 3], [3, 1]]]).map(function(p){ return p.slice(); });
    if(Math.random() < .5) A.reverse(); A = A.map(function(p){ return [p[0], p[1], p[0] * X + p[1] * Y]; }); vuelve(); }
  function vuelve(){ Z = A.map(function(p){ return p.slice(); }); v = [1, 1]; res = null; paso = 0; H = []; F.innerHTML = ""; R("<p>$x$ es el precio del bocadillo, $y$ el del zumo.</p>"); pinta(); }
  function ec(p){ return pol([[p[0], "x"], [p[1], "y"]]) + " = " + p[2]; } function sis(){ return "$\\begin{cases} " + ec(Z[0]) + " \\\\ " + ec(Z[1]) + " \\end{cases}$"; }
  function por(i, k){ if(paso || v[i] * k > 4) return; v[i] *= k; Z[i] = Z[i].map(function(t){ return t * k; }); R("<p>" + sis() + "</p>"); pinta(); }
  function resta(){ var a = Z[0], b = Z[1], d; if(a[0] >= b[0] && a[1] >= b[1]) d = [0, 1]; else if(b[0] >= a[0] && b[1] >= a[1]) d = [1, 0]; else if(a[0] === b[0] || a[1] === b[1]) d = [a[2] > b[2] ? 0 : 1, a[2] > b[2] ? 1 : 0]; else { return R("<p>" + sis() + "</p><p class=ro>Todavía quedarían los dos productos. Iguala antes los bocadillos o los zumos.</p>"); }
    var r = [0, 1, 2].map(function(k){ return Z[d[0]][k] - Z[d[1]][k]; }); if(!r[0] && !r[1]) return R("<p>" + sis() + "</p><p class=ro>Los dos tiques son iguales: al restar no queda nada.</p>");
    if(r[0] && r[1]) return R("<p>" + sis() + "</p><p class=ro>Al restar quedan los dos productos: $" + ec(r) + "$. Iguala antes los bocadillos o los zumos.</p>");
    res = r; paso = 1; F.innerHTML = ""; I = campo(F, r[0] ? "$x =$" : "$y =$"); F.append(ok_()); R("<p>" + sis() + "</p><p>Resto: $" + ec(r) + "$</p><p>¿Cuánto cuesta un " + (r[0] ? "bocadillo" : "zumo") + "?</p>"); pinta(); }
  function ok_(){ var b = L.el("button", "main", "Comprobar"); b.type = "submit"; b.className = "lb-ok"; return b; }
  function prueba(){ var t = lee(I), x1 = !!res[0], bien = paso === 1 ? (x1 ? X : Y) : (x1 ? Y : X), cab = "<p>" + sis() + "</p><p>Resto: $" + ec(res) + "$</p>"; if(paso > 2) return; if(isNaN(t) || t !== bien){ R(cab + (paso === 2 ? "<p>$" + (x1 ? "x = " + X : "y = " + Y) + "$</p>" : "") + "<p class=ro>" + (isNaN(t) ? "Escribe el precio." : paso === 1 ? "Divide el total entre el número de productos." : "Con ese precio no sale el total del primer tique.") + "</p>"); return; }
    if(paso === 1){ paso = 2; F.innerHTML = ""; I = campo(F, x1 ? "$y =$" : "$x =$"); F.append(ok_()); R(cab + "<p class=ve>$" + (x1 ? "x = " + X : "y = " + Y) + "$</p><p>Cámbialo en el tique 1 y calcula el otro precio.</p>"); if(matchMedia("(min-width:821px)").matches) I.focus(); }
    else { paso = 3; F.innerHTML = ""; var a = A[0]; R(cab + "<p>$" + (x1 ? "x = " + X : "y = " + Y) + "$</p><p>$" + (x1 ? (a[0] > 1 ? a[0] + " \\cdot " : "") + X + " + " + pol([[a[1], "y"]]) : pol([[a[0], "x"]]) + " + " + (a[1] > 1 ? a[1] + " \\cdot " : "") + Y) + " = " + a[2] + " \\Rightarrow " + (x1 ? "y = " + Y : "x = " + X) + "$</p><p class=ve>El bocadillo cuesta " + X + " € y el zumo, " + Y + " €.</p>"); } pinta(); }
  function boca(x, y, g){ return '<g opacity="' + (g ? .22 : 1) + '"><path d="M' + (x - 19) + " " + (y - 2) + "q2-13 19-13t19 13zM" + (x - 19) + " " + (y + 5) + "h38q-1 9-7 9h-24q-6 0-7-9z" + '" fill="var(--b-naranja)" fill-opacity=".75" stroke="#262932" stroke-width="1.5"/><path d="M' + (x - 20) + " " + (y + 1.5) + 'h40" stroke="var(--b-verde)" stroke-width="4"/></g>'; }
  function zumo(x, y, g){ return '<g opacity="' + (g ? .22 : 1) + '"><path d="M' + (x - 11) + " " + (y - 11) + "h22l-3 26h-16z" + '" fill="var(--b-azul)" fill-opacity=".55" stroke="#262932" stroke-width="1.5"/><path d="M' + (x + 2) + " " + (y - 11) + 'l5-11" stroke="#262932" stroke-width="2.5"/></g>'; }
  function tique(x, y, w, h, t, p, fuera){ var o = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#fffdf5" stroke="#262932" stroke-width="2"/>' + let_(x + 14, y + 30, t, "negro", {a: "start", t: 25}), k, e = 0, yy = y + 64;
    [[p[0], boca, 0], [p[1], zumo, 1]].forEach(function(q){ if(!q[0]) return; var por = Math.floor((w - 20) / 44); for(k = 0; k < q[0]; k++) o += q[1](x + 32 + (k % por) * 44, yy + Math.floor(k / por) * 38, fuera && k < fuera[q[2]]); yy += 38 * Math.ceil(q[0] / por) + 12; });
    return o + '<path d="M' + (x + 14) + " " + (y + h - 44) + "H" + (x + w - 14) + '" stroke="#262932" stroke-width="1.5" stroke-dasharray="4 4"/>' + let_(x + w - 14, y + h - 13, p[2] + " €", "rojo", {a: "end", t: 30}); }
  function pinta(){ var h = '<rect width="720" height="470" fill="#fff"/>', g = null, alto = 285; if(paso) g = Z[0][2] > Z[1][2] ? 0 : 1;
    h += Z.map(function(p, i){ var q = null; if(paso) q = i === g ? Z[1 - g] : p; return tique(20 + i * 350, 12, 330, alto, "Tique " + (i + 1) + (v[i] > 1 ? " × " + v[i] : ""), p, q); }).join("");
    if(paso) h += tique(195, 318, 330, 145, "Lo que queda", res); s.innerHTML = h; s.setAttribute("aria-label", "Tiques: " + Z.map(function(p){ return p[0] + " bocadillos y " + p[1] + " zumos, " + p[2] + " euros"; }).join("; "));
    B.forEach(function(b, i){ b.hidden = nivel === 1; b.disabled = !!paso || v[i >> 1] * (i % 2 ? 3 : 2) > 4; }); B2[0].disabled = !!paso; }
  nueva(); }});

/* ---------- Ordena los pasos ---------- */
var F = function(a, b){ return "\\dfrac{" + a + "}{" + b + "}"; };
var O = {
  parentesis: function(){ var x = az(-3, 6), a = az(4, 7), b = az(1, 5), c = az(2, 3), d = az(1, 5), e = a * (x - b) - c * (x + d); if(!x || !e || a - c < 2) return null; return {e: "Resuelve: $" + a + "(x - " + b + ") - " + c + "(x + " + d + ") = " + e + "$", L: [["$" + a + "x - " + a * b + " - " + c + "x - " + c * d + " = " + e + "$"], ["$" + a + "x - " + c + "x = " + e + " + " + a * b + " + " + c * d + "$"], ["$" + (a - c) + "x = " + (e + a * b + c * d) + "$"], ["$x = " + F(e + a * b + c * d, a - c) + "$"], ["$x = " + x + "$"]]}; },
  denominadores: function(){ var a = az(1, 5), b = az(1, 5), c = az(1, 4), x = 6 * c - 3 * a - 2 * b; if(!x || Math.abs(x) > 14) return null; return {e: "Resuelve: $" + F("x + " + a, 2) + " - " + F("x - " + b, 3) + " = " + c + "$", L: [["$\\text{mcm}(2, 3) = 6$"], ["$3(x + " + a + ") - 2(x - " + b + ") = " + 6 * c + "$"], ["$3x + " + 3 * a + " - 2x + " + 2 * b + " = " + 6 * c + "$"], ["$3x - 2x = " + 6 * c + " - " + 3 * a + " - " + 2 * b + "$"], ["$x = " + x + "$"]]}; },
  rectangulo: function(){ var x = az(3, 9), a = az(2, 6), p = 4 * x + 2 * a; return {e: "La base de un rectángulo mide " + a + " cm más que la altura y el perímetro es de " + p + " cm. ¿Cuánto miden los lados?", L: [["Altura: $x$"], ["Base: $x + " + a + "$"], ["$2x + 2(x + " + a + ") = " + p + "$"], ["$4x + " + 2 * a + " = " + p + "$"], ["$4x = " + (p - 2 * a) + "$"], ["$x = " + x + "$"], ["La altura mide " + x + " cm y la base, " + (x + a) + " cm."]]}; },
  segundo: function(){ var p = az(2, 7), q = az(1, p - 1), b = p - q, c = p * q, D = b * b + 4 * c; return {e: "Resuelve: $x(x - " + b + ") = " + c + "$", L: [["$x^2 - " + (b === 1 ? "" : b) + "x = " + c + "$"], ["$x^2 - " + (b === 1 ? "" : b) + "x - " + c + " = 0$"], ["$x = " + F(b + " \\pm \\sqrt{(-" + b + ")^2 - 4 \\cdot 1 \\cdot (-" + c + ")}", "2 \\cdot 1") + "$"], ["$x = " + F(b + " \\pm \\sqrt{" + D + "}", 2) + "$"], ["$x = " + F(b + " \\pm " + (p + q), 2) + "$"], ["$x_1 = " + p + "\\,,\\quad x_2 = -" + q + "$"]]}; },
  sustitucion: function(){ var x = az(1, 6), y = az(1, 5), a = az(2, 4), b = az(2, 4), k = x + y, d = a * x - b * y; return {e: "Resuelve por sustitución: $\\begin{cases} x + y = " + k + " \\\\ " + a + "x - " + b + "y = " + d + " \\end{cases}$", L: [["$x = " + k + " - y$"], ["$" + a + "(" + k + " - y) - " + b + "y = " + d + "$"], ["$" + a * k + " - " + a + "y - " + b + "y = " + d + "$"], ["$-" + (a + b) + "y = " + (d - a * k) + "$"], ["$y = " + y + "$"], ["$x = " + k + " - " + y + " = " + x + "$"]]}; },
  reduccion: function(){ var x = az(1, 5), y = az(1, 5), a = az(2, 3), b = az(2, 5), p = x + b * y, q = a * x + y, r = a * b - 1; return {e: "Resuelve por reducción: $\\begin{cases} x + " + b + "y = " + p + " \\\\ " + a + "x + y = " + q + " \\end{cases}$", L: [["Multiplico la primera por $-" + a + "$: $-" + a + "x - " + a * b + "y = " + -a * p + "$"], ["Sumo las dos ecuaciones: $-" + r + "y = " + (q - a * p) + "$"], ["$y = " + y + "$"], ["$x + " + b + " \\cdot " + y + " = " + p + "$"], ["$x = " + p + " - " + b * y + " = " + x + "$"]]}; },
  identidades: function(){ var a = az(2, 6), b = az(1, 5); return {e: "Desarrolla y simplifica: $(x + " + a + ")^2 - (x + " + b + ")(x - " + b + ")$", L: [["$x^2 + 2 \\cdot x \\cdot " + a + " + " + a + "^2 - (x^2 - " + b + "^2)$"], ["$x^2 + " + 2 * a + "x + " + a * a + " - (x^2 - " + b * b + ")$"], ["$x^2 + " + 2 * a + "x + " + a * a + " - x^2 + " + b * b + "$"], ["$" + 2 * a + "x + " + (a * a + b * b) + "$"]]}; },
  factorizar: function(){ var p = az(1, 3), q = az(p + 1, 6), s = p + q, c = p * q, D = s * s - 4 * c; return {e: "Factoriza: $" + pol([[1, "x^3"], [-s, "x^2"], [c, "x"]]) + "$", L: [["$x(" + pol([[1, "x^2"], [-s, "x"], [c, ""]]) + ")$"], ["$" + pol([[1, "x^2"], [-s, "x"], [c, ""]]) + " = 0$"], ["$x = " + F(s + " \\pm \\sqrt{(-" + s + ")^2 - 4 \\cdot 1 \\cdot " + c + "}", "2 \\cdot 1") + "$"], ["$x = " + F(s + " \\pm \\sqrt{" + D + "}", 2) + "$"], ["$x_1 = " + q + "\\,,\\quad x_2 = " + p + "$"], ["$x(x - " + q + ")(x - " + p + ")$"]]}; }
};
var C = {"2eso": "identidades parentesis denominadores segundo rectangulo sustitucion reduccion", "3eso": "identidades factorizar parentesis denominadores segundo rectangulo sustitucion reduccion"};
L.ordena = {O: O, C: C, fijos: {}};
L.pon("ordena", {t: "Ordena los pasos", g: "juego", d: "Los pasos de este ejercicio están desordenados. Tócalos en el orden en que los escribirías.", f: function(m, dib, c){
  m.parentNode.style.display = "block"; m.className = "lb-co lb-or"; var cola = [], q, H, orden, fallos, tot = 0, limpios = 0, E = L.el("p", ""), G = L.el("ol", "hechos"), S = L.el("ul"), R, B, fj = L.ordena.fijos[c]; m.append(E, G, S); R = L.resul(m); B = L.botones(m, [["Dime cuál va ahora", pista], ["Siguiente", nueva, 1]]);
  function antes(i){ return q.L[i][1] || (i ? [i - 1] : []); }
  function puede(i){ return antes(i).every(function(k){ return H[k]; }); }
  function nueva(){ if(!cola.length) cola = fj ? fj.slice() : L.baraja(C[c].split(" ")); var x = cola.shift(); if(fj) q = x; else do q = O[x](); while(!q || q.L.some(function(a, i){ return q.L.some(function(b, j){ return j < i && a[0] === b[0]; }); }));
    H = q.L.map(function(){ return false; }); fallos = 0; do orden = L.baraja(q.L.map(function(_, i){ return i; })); while(orden[0] === 0); E.innerHTML = L.tx(q.e); G.innerHTML = S.innerHTML = "";
    orden.forEach(function(i){ var li = L.el("li"), b = L.el("button", "", q.L[i][0]); b.type = "button"; b.dataset.i = i; b.onclick = function(){ toca(i, b); }; li.append(b); S.append(li); }); B[0].disabled = false; B[1].textContent = "Otro ejercicio"; R(""); }
  function toca(i, b){ if(!puede(i)){ fallos++; b.classList.remove("no"); void b.offsetWidth; b.classList.add("no"); R("<p class=ro>Todavía no. Antes falta algún paso.</p>"); return; } mete(i); }
  function mete(i){ var b = S.querySelector('[data-i="' + i + '"]'); H[i] = true; b.parentNode.remove(); G.append(L.el("li", "", "<span>" + q.L[i][0] + "</span>")); R("");
    if(H.every(Boolean)){ tot++; if(!fallos) limpios++; B[0].disabled = true; B[1].textContent = "Siguiente"; R("<p class=ve>" + (fallos ? "Ya está completo." : "Ordenado sin fallos.") + "</p><p>Llevas " + tot + (tot === 1 ? " ejercicio" : " ejercicios") + ", " + limpios + " sin fallos.</p>"); } }
  function pista(){ fallos++; var i = q.L.findIndex(function(_, i){ return !H[i] && puede(i); }); if(i >= 0) mete(i); }
  nueva(); }});
})();
