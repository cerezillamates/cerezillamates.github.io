/* Laboratorio de la ESO y de Análisis de 2.º Bach: páginas en las que se mueve algo y se ve el contenido, y actividades para jugar en clase.
   La página (curso/laboratorio/index.html) trae window.LAB = {curso, id, vuelve, color, lista: [["recta", 11, "Funciones"], …]}.
   LABO.pon(id, {t: título, g: "lab" | "juego", d: qué hay que hacer, f: function(m, dib, C)})
     m: columna de los mandos · dib: sitio del dibujo · C: id del curso. Si f devuelve una función, se llama al salir.
   window.LAB.teoria = [[enlace, título, apartado]]: laboratorios que están en las páginas de la teoría.
   Los laboratorios están aquí; las actividades, en labo-juegos.js, labo-corrige.js, labo-algebra.js y labo-analisis.js. */
window.LABO = (function(){
"use strict";
var T = {}, sale = null;
function el(et, cl, h){ var e = document.createElement(et); if(cl) e.className = cl; if(h !== undefined) e.innerHTML = tx(h); return e; }
/* en 4.º y 1.º de Bach la condicionada se escribe P(A/B), como en su tema */
function tx(s){ if(window.LAB && /^(4eso|1bach)/.test(window.LAB.id)) s = String(s).replace(/\\,\|\\,/g, "/"); return String(s).replace(/\$([^$]+)\$/g, function(_, t){ try { return katex.renderToString(t, {throwOnError: false, strict: false}); } catch(e){ return t; } }); }
/* números para el texto y para las fórmulas: coma decimal y el menos largo */
function N(v, d){ v = +v.toFixed(d === undefined ? 2 : d); if(v === 0) v = 0; return String(v).replace(".", ",").replace("-", "−"); }
function K(v, d){ return N(v, d).replace(",", "{,}").replace("−", "-"); }
function az(a, b){ return a + Math.floor(Math.random() * (b - a + 1)); }
function de(L){ return L[az(0, L.length - 1)]; }
function baraja(L){ L = L.slice(); for(var k = L.length - 1; k > 0; k--){ var j = az(0, k), x = L[k]; L[k] = L[j]; L[j] = x; } return L; }
function mcd(a, b){ a = Math.abs(a); b = Math.abs(b); while(b){ var t = a % b; a = b; b = t; } return a; }
/* fracción en fórmula, simplificada */
function fr(a, b){ var g = mcd(a, b) || 1; if(b < 0) g = -g; a /= g; b /= g; return b === 1 ? "" + a : (a < 0 ? "-" : "") + "\\dfrac{" + Math.abs(a) + "}{" + b + "}"; }
/* polinomio: [[3,"x"],[-2,""]] → 3x - 2 */
function pol(L){ var s = ""; L.forEach(function(t){ var c = t[0], a = Math.abs(c); if(!c) return; var n = a === 1 && t[1] ? "" : K(a); s += (s ? (c < 0 ? " - " : " + ") : (c < 0 ? "-" : "")) + n + t[1]; }); return s || "0"; }

/* mandos */
function mando(p, nom, o, cambia){
  var d = el("div", "lb-sl"), s = el("span", o.cl || "", nom), a = el("button", "", "−"), i = document.createElement("input"), b = el("button", "", "+"), v = el("output", o.cl || "");
  i.type = "range"; i.min = o.min; i.max = o.max; i.step = o.paso || 1; i.value = o.v; a.type = b.type = "button"; var limpio = s.textContent; i.setAttribute("aria-label", limpio); a.setAttribute("aria-label", "Bajar " + limpio); b.setAttribute("aria-label", "Subir " + limpio);
  function pon(){ v.textContent = N(+i.value) + (o.u || ""); i.setAttribute("aria-valuetext", v.textContent); }
  function mueve(k){ i.value = +i.value + k * (o.paso || 1); pon(); cambia(+i.value); }
  a.onclick = function(){ mueve(-1); }; b.onclick = function(){ mueve(1); }; i.oninput = function(){ pon(); cambia(+i.value); };
  d.append(s, a, i, b, v); p.append(d); pon();
  return {pon: function(x){ i.value = x; pon(); }, v: function(){ return +i.value; }, tope: function(x){ i.max = x; pon(); }, nodo: d};
}
/* botones: [[texto, función, principal]] */
function botones(p, L){ var d = el("div", "lb-bots"); L.forEach(function(x){ var b = el("button", x[2] ? "main" : "", x[0]); b.type = "button"; b.onclick = function(){ x[1](b); }; d.append(b); }); p.append(d); return [].slice.call(d.children); }
/* elegir uno: [[valor, texto]] */
function elige(p, L, v, cambia){ var B = botones(p, L.map(function(x){ return [x[1], function(){ marca(x[0]); cambia(x[0]); }]; })); function marca(z){ B.forEach(function(b, i){ b.setAttribute("aria-pressed", L[i][0] === z); }); } marca(v); return marca; }
function preguntas(p, L){ p.append(el("section", "lb-p", "<h2>Prueba</h2><ol>" + L.map(function(q){ return "<li>" + q[0] + "<details><summary>Solución</summary>" + q[1] + "</details></li>"; }).join("") + "</ol>")); }
function resul(p){ var r = el("div", "lb-r"); r.setAttribute("aria-live", "polite"); p.append(r); return function(h){ r.innerHTML = tx(h); }; }

/* dibujos */
function lienzo(p, w, h, quieto){ var s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("viewBox", "0 0 " + w + " " + h); s.setAttribute("class", "lb-s" + (quieto ? " quieto" : "")); s.setAttribute("role", "img"); p.append(s); return s; }
function punto(s, ev){ var m = s.getScreenCTM(), q = s.createSVGPoint(); q.x = ev.clientX; q.y = ev.clientY; q = q.matrixTransform(m.inverse()); return [q.x, q.y]; }
/* arrastrar: coge(x, y) dice qué se ha cogido (o null) y mueve(qué, x, y) lo lleva */
function arrastra(s, coge, mueve, suelta){ var k = null;
  s.addEventListener("pointerdown", function(ev){ var p = punto(s, ev); k = coge(p[0], p[1]); if(k === null || k === undefined){ k = null; return; } ev.preventDefault(); try { s.setPointerCapture(ev.pointerId); } catch(e){} mueve(k, p[0], p[1]); });
  s.addEventListener("pointermove", function(ev){ if(k === null) return; var p = punto(s, ev); mueve(k, p[0], p[1]); });
  function fin(){ if(k !== null && suelta) suelta(k); k = null; } s.addEventListener("pointerup", fin); s.addEventListener("pointercancel", fin); }
function lin(x1, y1, x2, y2, c, g, m){ return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="var(--b-' + c + ')" stroke-width="' + (g || 3) + '" stroke-linecap="round"' + (m ? ' stroke-dasharray="' + m + '"' : "") + "/>"; }
function polig(L, c, r, g, m){ return '<polygon points="' + L.map(function(p){ return p.join(","); }).join(" ") + '" fill="var(--b-' + c + ')" fill-opacity="' + (r === undefined ? .18 : r) + '" stroke="var(--b-' + c + ')" stroke-width="' + (g === undefined ? 2.5 : g) + '" stroke-linejoin="round"' + (m ? ' stroke-dasharray="' + m + '"' : "") + "/>"; }
function rec(x, y, w, h, c, r, g){ return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="var(--b-' + c + ')" fill-opacity="' + (r === undefined ? .18 : r) + '" stroke="var(--b-' + c + ')" stroke-width="' + (g === undefined ? 2.5 : g) + '"/>'; }
function cir(x, y, r, c, o){ return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="var(--b-' + c + ')"' + (o || "") + "/>"; }
function let_(x, y, t, c, o){ return '<text x="' + x + '" y="' + y + '" style="fill:var(--b-' + (c || "negro") + ")" + (o && o.t ? ";font-size:calc(" + o.t + "px*var(--tl,1))" : "") + '" text-anchor="' + (o && o.a || "middle") + '">' + t + "</text>"; }
/* ejes: x0..x1, y0..y1, u píxeles por unidad */
function ejes(x0, x1, y0, y1, u){ var w = (x1 - x0) * u, h = (y1 - y0) * u, X = function(x){ return (x - x0) * u; }, Y = function(y){ return (y1 - y) * u; }, s = '<rect width="' + w + '" height="' + h + '" fill="#fff"/>', k;
  for(k = x0; k <= x1; k++) s += '<path d="M' + X(k) + " 0V" + h + '" stroke="#cfdcec" stroke-width="1"/>'; for(k = y0; k <= y1; k++) s += '<path d="M0 ' + Y(k) + "H" + w + '" stroke="#cfdcec" stroke-width="1"/>';
  s += '<path d="M0 ' + Y(0) + "H" + w + "M" + X(0) + " " + h + 'V0" stroke="#262932" stroke-width="2"/><text x="' + (w - 10) + '" y="' + (Y(0) - 8) + '">x</text><text x="' + (X(0) + 8) + '" y="16">y</text>';
  for(k = x0 + 1; k < x1; k++) if(k && (u > 24 || k % 2 === 0)) s += '<text class="ej" x="' + X(k) + '" y="' + (Y(0) + 15) + '" text-anchor="middle">' + N(k) + "</text>"; for(k = y0 + 1; k < y1; k++) if(k && (u > 24 || k % 2 === 0)) s += '<text class="ej" x="' + (X(0) - 6) + '" y="' + (Y(k) + 5) + '" text-anchor="end">' + N(k) + "</text>";
  return {w: w, h: h, X: X, Y: Y, s: s, u: u, ax: function(p){ return p / u + x0; }, ay: function(p){ return y1 - p / u; },
    curva: function(f, c, g, m){ var d = "", x, y, dentro = false, paso = (x1 - x0) / 240, H = y1 - y0; for(x = x0; x <= x1 + 1e-9; x += paso){ y = f(x); if(y > y1 + H || y < y0 - H){ dentro = false; continue; } d += (dentro ? "L" : "M") + X(x).toFixed(1) + " " + Y(y).toFixed(1); dentro = true; } return '<path clip-path="url(#lbc)" d="' + d + '" fill="none" stroke="var(--b-' + c + ')" stroke-width="' + (g || 3.5) + '"' + (m ? ' stroke-dasharray="' + m + '"' : "") + "/>"; },
    clip: '<clipPath id="lbc"><rect width="' + w + '" height="' + h + '"/></clipPath>'}; }

/* ---------- La página ---------- */
var tema = 0;
function abre(){
  if(sale){ sale(); sale = null; }
  var L = window.LAB, id = decodeURIComponent(location.hash.slice(1)), X = T[id], esta = L.lista.filter(function(x){ return x[0] === id; })[0], B = document.body, tem = /^tema-(\d+)$/.exec(id);
  /* #tema-7: solo los laboratorios de ese tema, para entrar desde su carpeta */
  if(!esta) tema = tem ? +tem[1] : 0; var DT = tema ? L.lista.filter(function(x){ return x[1] === tema; }) : L.lista; if(!DT.length){ tema = 0; DT = L.lista; }
  B.className = "labo marco"; B.style.setProperty("--tema", L.color); B.innerHTML = "";
  var cab = el("header", "m-cab"), v = el("a", "m-volver", X && esta ? "Laboratorio" : L.curso); v.href = X && esta ? "#" + (tema ? "tema-" + tema : "") : L.vuelve + (tema ? "#tema-" + tema : ""); v.title = "Volver a " + v.textContent; cab.append(v);
  var car = el("div", "m-carpeta", '<div class="m-hoja"><main class="m-papel"></main></div>'), P = car.querySelector("main"); B.append(cab, car);
  document.title = (X && esta ? X.t + " · " : "") + "Laboratorio · " + L.curso + " · Seño Mercedes Cerezo";
  if(!X || !esta){
    P.innerHTML = '<h1 class="m-tit"><span>Laboratorio' + (tema ? " · " + DT[0][2] : "") + '</span></h1>' + [["lab", "Mueve y mira"], ["juego", "Para jugar en clase"]].map(function(g){ return (tema || g[0] === "lab" && !L.teoria) && !DT.some(function(x){ return T[x[0]].g === g[0]; }) ? "" : '<section class="lb-g"><h2>' + g[1] + "</h2><ul>" + DT.filter(function(x){ return T[x[0]].g === g[0]; }).map(function(x){ return '<li><a href="#' + x[0] + '"><b>' + T[x[0]].t + "</b>" + (tema ? "" : "<small>" + (x[1] ? "Tema " + x[1] + ". " : "") + x[2] + "</small>") + "</a></li>"; }).join("") + (g[0] === "lab" ? (L.teoria || []).map(function(x){ return '<li><a href="' + x[0] + '"><b>' + tx(x[1]) + "</b><small>" + x[2] + "</small></a></li>"; }).join("") : "") + "</ul></section>"; }).join("") + (tema ? '<p class="lb-d"><a href="#">Ver todo el laboratorio</a></p>' : "");
    return; }
  P.append(el("h1", "m-tit", "<span>" + X.t + "</span>"), el("p", "lb-d", X.d));
  var dos = el("div", "lb-2" + (X.abajo ? " abajo" : "")), m = el("div", "lb-m"), dib = el("div", "lb-dib"); dos.append(m, dib); P.append(dos);
  sale = X.f(m, dib, L.id) || null;
}
return {pon: function(id, o){ T[id] = o; }, T: T, abre: function(){ window.addEventListener("hashchange", abre); abre(); },
  el: el, tx: tx, N: N, K: K, az: az, de: de, baraja: baraja, mcd: mcd, fr: fr, pol: pol, mando: mando, botones: botones, elige: elige, preguntas: preguntas, resul: resul, lienzo: lienzo, punto: punto, arrastra: arrastra, lin: lin, polig: polig, rec: rec, cir: cir, let_: let_, ejes: ejes};
})();

(function(){
"use strict";
var L = LABO, N = L.N, K = L.K, lin = L.lin, rec = L.rec, polig = L.polig, cir = L.cir, let_ = L.let_;

/* ---------- Divisores y rectángulos ---------- */
L.pon("rectangulos", {t: "Divisores y rectángulos", g: "lab", d: "Forma con los cuadraditos todos los rectángulos que se pueda. Sus lados son los divisores del número.", f: function(m, dib){
  var n = 12; L.mando(m, "Número", {min: 1, max: 60, v: n}, function(v){ n = v; pinta(); }); var R = L.resul(m), caja = L.el("div", "lb-rects"); dib.append(caja);
  L.preguntas(m, [["¿Qué números del 2 al 20 solo tienen un rectángulo?", "2, 3, 5, 7, 11, 13, 17 y 19. Son los números primos."], ["¿Con qué números sale un cuadrado? ¿Cuántos divisores tienen, un número par o impar?", "Con 1, 4, 9, 16, 25, 36 y 49. Tienen un número impar de divisores, porque los dos lados del cuadrado son el mismo divisor."], ["¿Qué números hasta 60 tienen más divisores?", "El 48 tiene 10 y el 60 tiene 12. El que más, el 60."]]);
  function pinta(){ var D = [], h = "", a; for(a = 1; a <= n; a++) if(n % a === 0) D.push(a);
    D.filter(function(a){ return a * a <= n; }).forEach(function(a){ var b = n / a, u = Math.min(22, 620 / b), s = "", i, j; for(i = 0; i < b; i++) for(j = 0; j < a; j++) s += '<rect x="' + (i * u + 1) + '" y="' + (j * u + 1) + '" width="' + (u - 2) + '" height="' + (u - 2) + '" fill="var(--b-' + (a === b ? "rosa" : a === 1 ? "turquesa" : "azul") + ')" fill-opacity=".8"/>';
      h += '<figure><svg width="' + b * u + '" height="' + a * u + '" viewBox="0 0 ' + b * u + " " + a * u + '" aria-hidden="true">' + s + "</svg><figcaption>" + a + " · " + b + " = " + n + "</figcaption></figure>"; });
    caja.innerHTML = h; R("<p>Divisores de " + n + ": <span class=az>" + (D.length > 1 ? D.slice(0, -1).join(", ") + " y " : "") + D[D.length - 1] + "</span></p><p>" + (n === 1 ? "El 1 solo tiene un divisor: no es primo." : D.length === 2 ? "<span class=ve>" + n + " es primo:</span> solo le dividen el 1 y él mismo." : n + " es compuesto. Tiene " + D.length + " divisores.") + "</p>"); }
  pinta(); }});

/* ---------- Fracciones ---------- */
L.pon("fracciones", {t: "Sumar fracciones", g: "lab", d: "Cambia las fracciones. Para sumarlas, los trozos tienen que ser del mismo tamaño.", f: function(m, dib){
  var a = 1, b = 2, c = 1, d = 3, igual = false, A, B, C, D;
  A = L.mando(m, "Numerador", {min: 1, max: 2, v: a, cl: "az"}, function(v){ a = v; pinta(); }); B = L.mando(m, "Denominador", {min: 1, max: 12, v: b, cl: "az"}, function(v){ b = v; if(a > b){ a = b; } A.tope(b); A.pon(a); pinta(); });
  C = L.mando(m, "Numerador", {min: 1, max: 3, v: c, cl: "na"}, function(v){ c = v; pinta(); }); D = L.mando(m, "Denominador", {min: 1, max: 12, v: d, cl: "na"}, function(v){ d = v; if(c > d){ c = d; } C.tope(d); C.pon(c); pinta(); });
  L.botones(m, [["Partir en trozos iguales", function(x){ igual = !igual; x.textContent = igual ? "Volver a los trozos de antes" : "Partir en trozos iguales"; pinta(); }, 1]]);
  var R = L.resul(m), s = L.lienzo(dib, 680, 400, 1);
  L.preguntas(m, [["Pon $\\dfrac{1}{2}$ y $\\dfrac{1}{3}$. ¿En cuántos trozos hay que partir cada unidad?", "En 6, el mcm de 2 y 3: $\\dfrac{1}{2} + \\dfrac{1}{3} = \\dfrac{3}{6} + \\dfrac{2}{6} = \\dfrac{5}{6}$"], ["¿Por qué $\\dfrac{1}{2} + \\dfrac{1}{3}$ no es $\\dfrac{2}{5}$?", "$\\dfrac{2}{5}$ es menos que $\\dfrac{1}{2}$. Al sumar tiene que salir más que cada una."], ["Encuentra dos fracciones con distinto denominador que sumen 1.", "Por ejemplo, $\\dfrac{1}{2} + \\dfrac{2}{4}$ o $\\dfrac{1}{3} + \\dfrac{4}{6}$."]]);
  function barra(y, L_, den, tot){ var u = 320, h = 70, t = "", k, x = 10; L_.forEach(function(z){ for(k = 0; k < z[0]; k++){ t += rec(x, y, u / den, h, z[1], .45, 1.5); x += u / den; } });
    for(k = 0; k < tot * den; k++) t += '<rect x="' + (10 + k * u / den) + '" y="' + y + '" width="' + u / den + '" height="' + h + '" fill="none" stroke="#262932" stroke-width="1" stroke-opacity=".55"/>';
    for(k = 0; k < tot; k++) t += '<rect x="' + (10 + k * u) + '" y="' + y + '" width="' + u + '" height="' + h + '" fill="none" stroke="#262932" stroke-width="3"/>'; return t; }
  function pinta(){ var M = b * d / L.mcd(b, d), p = a * M / b, q = c * M / d, t = p + q, u = igual ? M : 0, h = "";
    h += barra(20, [[u ? p : a, "azul"]], u || b, 1) + let_(350, 64, u ? p + "/" + M : a + "/" + b, "azul", {a: "start", t: 32}); h += barra(150, [[u ? q : c, "naranja"]], u || d, 1) + let_(350, 194, u ? q + "/" + M : c + "/" + d, "naranja", {a: "start", t: 32});
    if(igual) h += barra(280, [[p, "azul"], [q, "naranja"]], M, t > M ? 2 : 1) + (t > M ? "" : let_(350, 324, t + "/" + M, "negro", {a: "start", t: 32})); else h += rec(10, 280, 320 * a / b, 70, "azul", .45, 1.5) + rec(10 + 320 * a / b, 280, 320 * c / d, 70, "naranja", .45, 1.5) + '<rect x="10" y="280" width="320" height="70" fill="none" stroke="#262932" stroke-width="3"/>' + let_(t > M ? 660 : 350, t > M ? 380 : 324, "¿cuánto es?", "negro", {a: t > M ? "end" : "start", t: 26});
    s.innerHTML = h; s.setAttribute("aria-label", "Barras de las dos fracciones y de su suma"); var F = function(x, y){ return "\\dfrac{" + x + "}{" + y + "}"; }, si = L.fr(t, M);
    R(igual ? "$" + F(a, b) + " + " + F(c, d) + " = " + F(p, M) + " + " + F(q, M) + " = " + F(t, M) + (si !== F(t, M) ? " = " + si : "") + "$" : b === d ? "<p>Los trozos ya son iguales: se suman los numeradores.</p>" : "<p>Los trozos no son iguales: todavía no se pueden sumar.</p>"); }
  A.tope(b); C.tope(d); pinta(); }});

/* ---------- Áreas ---------- */
L.pon("areas", {t: "Misma base y misma altura", g: "lab", d: "Mueve el punto rojo hacia los lados. La figura se inclina y el área no cambia.", f: function(m, dib){
  var b = 6, h = 4, x = 2, tipo = "t", u = 44, s, R, X; L.elige(m, [["t", "Triángulo"], ["p", "Paralelogramo"]], tipo, function(v){ tipo = v; pinta(); });
  L.mando(m, "Base", {min: 2, max: 8, v: b, cl: "az"}, function(v){ b = v; pinta(); }); L.mando(m, "Altura", {min: 1, max: 7, v: h, cl: "ve"}, function(v){ h = v; pinta(); }); X = L.mando(m, "Inclinar", {min: -3, max: 9, v: x, cl: "ro"}, function(v){ x = v; pinta(); });
  R = L.resul(m); s = L.lienzo(dib, 15 * u, 9 * u);
  L.preguntas(m, [["Pon un triángulo de base 6 y altura 4, y muévelo. ¿Cuándo tiene el perímetro más pequeño?", "Cuando es isósceles, con el punto encima del centro de la base. El área es siempre 12."], ["¿Qué parte del paralelogramo es el triángulo con la misma base y la misma altura?", "La mitad. Por eso se divide entre 2."]]);
  L.arrastra(s, function(){ return 1; }, function(_, px){ x = Math.max(-3, Math.min(9, Math.round(px / u - 3))); X.pon(x); pinta(); });
  function pinta(){ var o = 3, y0 = 8, P = function(a, c){ return [(o + a) * u, (y0 - c) * u]; }, t = "", k; for(k = 0; k <= 15; k++) t += '<path d="M' + k * u + " 0V" + 9 * u + '" stroke="#cfdcec"/>'; for(k = 0; k <= 9; k++) t += '<path d="M0 ' + k * u + "H" + 15 * u + '" stroke="#cfdcec"/>';
    var v = P(x, h); t = '<rect width="' + 15 * u + '" height="' + 9 * u + '" fill="#fff"/>' + t + polig([P(0, 0), P(b, 0), P(b, h), P(0, h)], "naranja", .08, 2, "7 6"); t += polig(tipo === "t" ? [P(0, 0), P(b, 0), v] : [P(0, 0), P(b, 0), P(x + b, h), v], "azul", .28);
    t += lin(0, v[1], 15 * u, v[1], "rojo", 1.5, "4 6") + lin(v[0], v[1], v[0], y0 * u, "verde", 3, "8 6") + let_(v[0] + 8, (v[1] + y0 * u) / 2 + 6, "h = " + h, "verde", {a: "start", t: 24}) + let_((o + b / 2) * u, y0 * u + 26, "b = " + b, "azul", {t: 24}) + lin(o * u, y0 * u, (o + b) * u, y0 * u, "azul", 5) + cir(v[0], v[1], 11, "rojo", ' class="mano"'); s.innerHTML = t; s.setAttribute("aria-label", "Figura de base " + b + " y altura " + h);
    R(tipo === "t" ? "<p>$A = \\dfrac{b \\cdot h}{2} = \\dfrac{" + b + " \\cdot " + h + "}{2} = " + K(b * h / 2) + "\\text{ cuadraditos}$</p><p>Es la mitad del rectángulo naranja.</p>" : "<p>$A = b \\cdot h = " + b + " \\cdot " + h + " = " + b * h + "\\text{ cuadraditos}$</p><p>Lo mismo que el rectángulo naranja.</p>"); }
  pinta(); }});

/* ---------- Pitágoras ---------- */
L.pon("pitagoras", {t: "Los cuadrados de Pitágoras", g: "lab", d: "Cambia los lados y abre o cierra el ángulo. Compara el cuadrado grande con los otros dos juntos.", f: function(m, dib){
  var b = 4, c = 3, g = 90; L.mando(m, "Lado b", {min: 1, max: 6, v: b, cl: "az"}, function(v){ b = v; pinta(); }); L.mando(m, "Lado c", {min: 1, max: 6, v: c, cl: "na"}, function(v){ c = v; pinta(); }); var G = L.mando(m, "Ángulo", {min: 50, max: 130, paso: 5, v: g, u: "°"}, function(v){ g = v; pinta(); });
  L.botones(m, [["Poner 90°", function(){ g = 90; G.pon(90); pinta(); }]]); var R = L.resul(m), s = L.lienzo(dib, 640, 560, 1);
  L.preguntas(m, [["¿Con qué ángulo se cumple $a^2 = b^2 + c^2$?", "Solo con 90°. El teorema de Pitágoras es para triángulos rectángulos."], ["Los lados de un triángulo miden 5, 6 y 7. ¿Es rectángulo?", "$7^2 = 49$ y $5^2 + 6^2 = 61$. No coinciden: no es rectángulo. Como 49 es menor que 61, el ángulo es menor de 90°."], ["Encuentra dos catetos con los que la hipotenusa sea exacta.", "3 y 4: la hipotenusa es 5."]]);
  function cuad(p, q, col, n){ var vx = q[0] - p[0], vy = q[1] - p[1], r = [q[0] + vy, q[1] - vx], t = [p[0] + vy, p[1] - vx]; var h = polig([p, q, r, t], col, .2), k; if(n) for(k = 1; k < n; k++){ var f = k / n; h += lin(p[0] + vx * f, p[1] + vy * f, t[0] + vx * f, t[1] + vy * f, col, 1) + lin(p[0] + vy * f, p[1] - vx * f, q[0] + vy * f, q[1] - vx * f, col, 1); } return {h: h, L: [p, q, r, t], c: [(p[0] + r[0]) / 2, (p[1] + r[1]) / 2 + 9]}; }
  function pinta(){ var w = g * Math.PI / 180, A = [0, 0], B = [b, 0], C = [c * Math.cos(w), -c * Math.sin(w)], a2 = b * b + c * c - 2 * b * c * Math.cos(w), a = Math.sqrt(a2);
    var Q = [cuad(B, A, "azul", b), cuad(A, C, "naranja", c), cuad(C, B, "morado", Math.abs(a - Math.round(a)) < 1e-6 ? Math.round(a) : 0)], X = [], Y = []; Q.forEach(function(q){ q.L.forEach(function(p){ X.push(p[0]); Y.push(p[1]); }); });
    var x0 = Math.min.apply(0, X), x1 = Math.max.apply(0, X), y0 = Math.min.apply(0, Y), y1 = Math.max.apply(0, Y), u = Math.min(620 / (x1 - x0), 540 / (y1 - y0), 44), e = function(p){ return [10 + (620 - (x1 - x0) * u) / 2 + (p[0] - x0) * u, 10 + (540 - (y1 - y0) * u) / 2 + (p[1] - y0) * u]; }; A = e(A); B = e(B); C = e(C);
    Q = [cuad(B, A, "azul", b), cuad(A, C, "naranja", c), cuad(C, B, "morado", Math.abs(a - Math.round(a)) < 1e-6 ? Math.round(a) : 0)]; var h = Q.map(function(q){ return q.h; }).join("") + polig([A, B, C], "negro", .12, 4);
    if(g === 90) h += '<path d="M' + (A[0] + 16) + " " + A[1] + "v-16h-16" + '" fill="none" stroke="#262932" stroke-width="2.5"/>'; h += [["b² = " + b * b, "azul"], ["c² = " + c * c, "naranja"], ["a² = " + N(a2, 1), "morado"]].map(function(z, i){ return '<text x="' + Q[i].c[0] + '" y="' + Q[i].c[1] + '" text-anchor="middle" style="font-size:calc(26px*var(--tl,1));fill:var(--b-' + z[1] + ');stroke:#fff;stroke-width:6px;paint-order:stroke">' + z[0] + "</text>"; }).join(""); s.innerHTML = h; s.setAttribute("aria-label", "Triángulo con un cuadrado sobre cada lado");
    var S = b * b + c * c, si = g === 90 ? "=" : a2 > S ? ">" : "<", red = Math.abs(a2 - Math.round(a2)) > 1e-6;
    R("<p>$b^2 + c^2 = " + b * b + " + " + c * c + " = " + S + "$</p><p>$a^2 " + (red ? "\\approx" : "=") + " " + K(a2, 1) + "$</p><p class=" + (g === 90 ? "ve" : "ro") + ">$a^2 " + si + " b^2 + c^2$</p>" + (g === 90 ? "<p>$a = \\sqrt{" + S + "} " + (Math.abs(a - Math.round(a)) < 1e-6 ? "= " + Math.round(a) : "\\approx " + K(a)) + "$</p>" : "")); }
  pinta(); }});

/* ---------- Identidades notables ---------- */
L.pon("identidades", {t: "Identidades notables con áreas", g: "lab", d: "Cambia $a$ y $b$ y busca en el dibujo cada término de la fórmula.", f: function(m, dib){
  var a = 5, b = 2, q = "s", M; L.elige(m, [["s", "$(a + b)^2$"], ["r", "$(a - b)^2$"], ["p", "$(a + b)(a - b)$"]], q, function(v){ q = v; pinta(); });
  L.mando(m, "$a$", {min: 3, max: 7, v: a, cl: "az"}, function(v){ a = v; if(b >= a){ b = a - 1; M.pon(b); } pinta(); }); M = L.mando(m, "$b$", {min: 1, max: 6, v: b, cl: "na"}, function(v){ b = Math.min(v, a - 1); M.pon(b); pinta(); });
  var R = L.resul(m), s = L.lienzo(dib, 640, 520, 1);
  L.preguntas(m, [["¿Qué le falta a quien escribe $(a + b)^2 = a^2 + b^2$?", "Los dos rectángulos: $2ab$."], ["En $(a - b)^2$, al quitar las dos tiras de $a \\cdot b$, ¿qué trozo se quita dos veces?", "El cuadrado de lado $b$. Por eso hay que sumar $b^2$."], ["Calcula $53 \\cdot 47$ con la suma por diferencia.", "$(50 + 3)(50 - 3) = 50^2 - 3^2 = 2500 - 9 = 2491$"]]);
  function pinta(){ var h = "", u, x = 60, y = 40, S = a + b;
    if(q === "s"){ u = 440 / S; h = rec(x, y, a * u, a * u, "azul", .25) + rec(x + a * u, y, b * u, a * u, "verde", .25) + rec(x, y + a * u, a * u, b * u, "verde", .25) + rec(x + a * u, y + a * u, b * u, b * u, "naranja", .3) + let_(x + a * u / 2, y + a * u / 2 + 10, "a²", "azul", {t: 36}) + let_(x + (a + b / 2) * u, y + a * u / 2 + 10, "ab", "verde", {t: 30}) + let_(x + a * u / 2, y + (a + b / 2) * u + 10, "ab", "verde", {t: 30}) + let_(x + (a + b / 2) * u, y + (a + b / 2) * u + 10, "b²", "naranja", {t: 30}) + let_(x + a * u / 2, y - 12, "a = " + a, "azul", {t: 26}) + let_(x + (a + b / 2) * u, y - 12, "b = " + b, "naranja", {t: 26});
      R("<p>$(a + b)^2 = a^2 + 2ab + b^2$</p><p>$" + S + "^2 = " + a * a + " + " + 2 * a * b + " + " + b * b + " = " + S * S + "$</p>"); }
    else if(q === "r"){ u = 440 / a; var r = a - b; h = rec(x, y, r * u, r * u, "azul", .3) + rec(x + r * u, y, b * u, a * u, "rojo", .13) + rec(x, y + r * u, a * u, b * u, "rojo", .13) + let_(x + r * u / 2, y + r * u / 2 + 10, "(a − b)²", "azul", {t: r * u < 110 ? 22 : 32}) + let_(x + (r + b / 2) * u, y + r * u / 2 + 10, b * u < 70 ? "" : "ab", "rojo", {t: 28}) + let_(x + r * u / 2, y + (r + b / 2) * u + 10, "ab", "rojo", {t: 28}) + let_(x + (r + b / 2) * u, y + (r + b / 2) * u + 10, "b²", "naranja", {t: 28}) + let_(x + r * u / 2, y - 12, "a − b = " + r, "azul", {t: 26}) + let_(x + (r + b / 2) * u, y - 12, "b = " + b, "naranja", {t: 26});
      R("<p>$(a - b)^2 = a^2 - 2ab + b^2$</p><p>$" + r + "^2 = " + a * a + " - " + 2 * a * b + " + " + b * b + " = " + r * r + "$</p><p>Cada tira roja mide $a \\cdot b$.</p>"); }
    else { u = Math.min(560 / (a + a + b + 1.2), 60); var d = a - b, x2, y2; x = 30; y = 90; x2 = x + (a + 1.2) * u; y2 = y; h = rec(x, y, a * u, d * u, "azul", .28) + rec(x, y + d * u, d * u, b * u, "verde", .28) + '<rect x="' + (x + d * u) + '" y="' + (y + d * u) + '" width="' + b * u + '" height="' + b * u + '" fill="#fff" stroke="var(--b-rojo)" stroke-width="2.5" stroke-dasharray="7 6"/>' + let_(x + (d + b / 2) * u, y + (d + b / 2) * u + 8, "b²", "rojo", {t: 24}) + let_(x + a * u / 2, y - 12, "a = " + a, "azul", {t: 24});
      h += rec(x2, y2, a * u, d * u, "azul", .28) + rec(x2 + a * u, y2, b * u, d * u, "verde", .28) + let_(x2 + S * u / 2, y2 - 12, "a + b = " + S, "negro", {t: 24}) + let_(x2 + S * u / 2, y2 + d * u + 30, "altura: a − b = " + d, "negro", {t: 24});
      R("<p>$(a + b)(a - b) = a^2 - b^2$</p><p>$" + S + " \\cdot " + d + " = " + a * a + " - " + b * b + " = " + S * d + "$</p><p>El trozo verde se gira y se pega al lado del azul.</p>"); }
    s.innerHTML = h; s.setAttribute("aria-label", "Cuadrado partido en trozos"); }
  pinta(); }});

/* ---------- La recta ---------- */
L.pon("recta", {t: "La pendiente de la recta", g: "lab", d: "Cambia $m$ y $n$ y mira qué hace la recta.", f: function(m, dib){
  var p = 2, n = 1, E = L.ejes(-7, 7, -6, 6, 44), otra = false; L.mando(m, "$m$", {min: -4, max: 4, paso: .5, v: p, cl: "ro"}, function(v){ p = v; pinta(); }); L.mando(m, "$n$", {min: -5, max: 5, v: n, cl: "ve"}, function(v){ n = v; pinta(); });
  L.botones(m, [["Comparar con y = mx", function(b){ otra = !otra; b.setAttribute("aria-pressed", otra); pinta(); }]]); var R = L.resul(m), s = L.lienzo(dib, E.w, E.h, 1);
  L.preguntas(m, [["¿Qué cambia en la recta al mover solo $n$?", "Sube o baja sin girar: todas son paralelas, porque tienen la misma pendiente."], ["¿Qué tiene que pasar para que la recta baje?", "Que la pendiente sea negativa."], ["¿Cómo es la recta con $m = 0$?", "Horizontal: $y = n$. Es una función constante."], ["Consigue una recta que pase por (0, 3) y por (2, −1).", "$n = 3$. De un punto al otro avanza 2 y baja 4: $m = \\dfrac{-4}{2} = -2$. La recta es $y = -2x + 3$."]]);
  function pinta(){ var h = E.clip + E.s; if(otra) h += E.curva(function(x){ return p * x; }, "naranja", 2.5, "8 7"); h += E.curva(function(x){ return p * x + n; }, "azul", 4);
    var x0 = 0, x1 = p % 1 ? 2 : 1, y1 = p * x1 + n; h += lin(E.X(x0), E.Y(n), E.X(x1), E.Y(n), "negro", 3) + (p ? lin(E.X(x1), E.Y(n), E.X(x1), E.Y(y1), "rojo", 4) : "") + let_(E.X(x1 / 2), E.Y(n) + (p > 0 ? 20 : -8), "" + x1, "negro", {t: 22}) + (p ? let_(E.X(x1) + 8, (E.Y(n) + E.Y(y1)) / 2 + 6, (p > 0 ? "+" : "") + N(p * x1), "rojo", {a: "start", t: 24}) : "") + cir(E.X(0), E.Y(n), 7, "verde"); s.innerHTML = h; s.setAttribute("aria-label", "Recta de pendiente " + N(p) + " y ordenada en el origen " + n);
    R("<p class=az>$y = " + L.pol([[p, "x"], [n, ""]]) + "$</p><p class=ro>" + (p ? "Cuando $x$ avanza " + x1 + ", $y$ " + (p > 0 ? "sube " : "baja ") + N(Math.abs(p * x1)) + (x1 === 2 ? ": $m = \\dfrac{" + p * 2 + "}{2} = " + K(p) + "$" : "") : "Pendiente 0: ni sube ni baja") + "</p><p class=ve>Corta al eje Y en (0, " + N(n) + ")</p><p>" + (p > 0 ? "Es creciente" : p < 0 ? "Es decreciente" : "Es constante") + "</p>"); }
  pinta(); }});

/* ---------- Sistemas ---------- */
L.pon("sistemas", {t: "Un sistema son dos rectas", g: "lab", d: "Mueve las dos rectas. La solución del sistema es el punto en el que se cortan.", f: function(m, dib){
  var a = 1, b = 1, c = -1, d = 5, E = L.ejes(-7, 7, -6, 6, 44), A, B, C, D; A = L.mando(m, "$m_1$", {min: -3, max: 3, v: a, cl: "az"}, function(v){ a = v; pinta(); }); B = L.mando(m, "$n_1$", {min: -5, max: 5, v: b, cl: "az"}, function(v){ b = v; pinta(); }); C = L.mando(m, "$m_2$", {min: -3, max: 3, v: c, cl: "na"}, function(v){ c = v; pinta(); }); D = L.mando(m, "$n_2$", {min: -5, max: 5, v: d, cl: "na"}, function(v){ d = v; pinta(); });
  var R = L.resul(m), s = L.lienzo(dib, E.w, E.h, 1);
  L.preguntas(m, [["Consigue un sistema sin solución. ¿Qué tienen igual las dos rectas?", "La pendiente. Con $m_1 = m_2$ y distinta $n$ son paralelas."], ["¿Y con infinitas soluciones?", "Con $m_1 = m_2$ y $n_1 = n_2$: es la misma recta."], ["Consigue que la solución sea $x = 1$, $y = 2$ con dos rectas distintas.", "Por ejemplo, $y = x + 1$ e $y = -x + 3$."]]);
  function pinta(){ var h = E.clip + E.s + E.curva(function(x){ return a * x + b; }, "azul", 4) + E.curva(function(x){ return c * x + d; }, "naranja", a === c && b === d ? 4 : 4, a === c && b === d ? "12 12" : ""), r = "<p>$\\begin{cases} y = " + L.pol([[a, "x"], [b, ""]]) + " \\\\ y = " + L.pol([[c, "x"], [d, ""]]) + " \\end{cases}$</p>", k = a - c;
    if(k){ var x = (d - b) / k, yn = a * (d - b) + b * k, fuera = Math.abs(x) > 7 || Math.abs(yn / k) > 6; if(!fuera) h += cir(E.X(x), E.Y(yn / k), 9, "rojo"); r += "<p class=ro>$x = " + L.fr(d - b, k) + "\\,,\\quad y = " + L.fr(yn, k) + "$</p><p>Se cortan en un punto: una solución, compatible determinado." + (fuera ? " Se cortan fuera del dibujo." : "") + "</p>"; } else r += b === d ? "<p class=ve>Son la misma recta: infinitas soluciones, compatible indeterminado.</p>" : "<p class=ro>Son paralelas: ninguna solución, incompatible.</p>";
    s.innerHTML = h; s.setAttribute("aria-label", "Las dos rectas del sistema"); R(r); }
  pinta(); }});

/* ---------- La parábola ---------- */
L.pon("parabola", {t: "Los números de la parábola", g: "lab", d: "Cambia $a$, $b$ y $c$ y sigue el vértice y los cortes con los ejes.", f: function(m, dib){
  var a = 1, b = -2, c = -3, ant = 1, E = L.ejes(-7, 7, -6, 6, 44), A; A = L.mando(m, "$a$", {min: -3, max: 3, paso: .5, v: a, cl: "az"}, function(v){ if(v === 0){ v = ant > 0 ? -.5 : .5; A.pon(v); } a = ant = v; pinta(); }); L.mando(m, "$b$", {min: -6, max: 6, v: b, cl: "na"}, function(v){ b = v; pinta(); }); L.mando(m, "$c$", {min: -6, max: 6, v: c, cl: "ve"}, function(v){ c = v; pinta(); });
  var R = L.resul(m), s = L.lienzo(dib, E.w, E.h, 1);
  L.preguntas(m, [["Deja $b = 0$ y $c = 0$ y mueve $a$. ¿Qué cambia?", "Con $a$ positiva se abre hacia arriba y con $a$ negativa, hacia abajo. Cuanto más lejos de 0 está $a$, más cerrada es."], ["¿Qué hace $c$?", "Sube o baja la parábola. Corta al eje Y en $(0, c)$."], ["Consigue una parábola que toque al eje X en un solo punto.", "Tiene que ser $b^2 - 4ac = 0$. Por ejemplo, $y = x^2 - 4x + 4$, con el vértice en (2, 0)."]]);
  function pinta(){ var f = function(x){ return a * x * x + b * x + c; }, v = -b / (2 * a), w = f(v), D = b * b - 4 * a * c, h = E.clip + E.s + '<g clip-path="url(#lbc)">' + lin(E.X(v), 0, E.X(v), E.h, "morado", 2, "8 8") + "</g>" + E.curva(f, "azul", 4) + '<g clip-path="url(#lbc)">' + cir(E.X(0), E.Y(c), 7, "verde"), r = "<p class=az>$y = " + L.pol([[a, "x^2"], [b, "x"], [c, ""]]) + "$</p><p class=mo>Vértice: $x = \\dfrac{-b}{2a} = " + K(v) + "\\,,\\ y = " + K(w) + "$</p><p>Corte con el eje Y: <span class=ve>(0, " + N(c) + ")</span></p>", x = [];
    if(D > 0) x = [(-b - Math.sqrt(D)) / (2 * a), (-b + Math.sqrt(D)) / (2 * a)].sort(function(p, q){ return p - q; }); else if(D === 0) x = [v]; x.forEach(function(z){ h += cir(E.X(z), E.Y(0), 7, "rojo"); });
    h += cir(E.X(v), E.Y(w), 8, "morado") + "</g>"; r += "<p>$b^2 - 4ac = " + K(D) + "$: " + (D > 0 ? "corta al eje X en dos puntos, <span class=ro>$x " + (Number.isInteger(Math.round(x[0] * 100 * 1e6) / 1e6) && Number.isInteger(Math.round(x[1] * 100 * 1e6) / 1e6) ? "=" : "\\approx") + " " + K(x[0]) + "$ y $" + K(x[1]) + "$</span>" : D === 0 ? "toca al eje X en un punto, el vértice" : "no corta al eje X") + "</p>"; s.innerHTML = h; s.setAttribute("aria-label", "Parábola con su vértice y sus cortes"); R(r); }
  pinta(); }});

/* ---------- Media y mediana ---------- */
L.pon("media", {t: "La media es el punto de equilibrio", g: "lab", d: "Arrastra los datos. Toca la recta para añadir uno. El triángulo se pone donde la balanza se equilibra.", f: function(m, dib, C){
  var D = [3, 4, 4, 5, 9], u = 60, y0 = 260, disp = C !== "1eso"; L.botones(m, [["Quitar el último", function(){ if(D.length > 1){ D.pop(); pinta(); } }], ["Volver al principio", function(){ D = [3, 4, 4, 5, 9]; pinta(); }]]);
  var R = L.resul(m), s = L.lienzo(dib, 700, 360);
  L.preguntas(m, [["Lleva el 9 hasta el 4. ¿Qué cambia más, la media o la mediana?", "La media baja de 5 a 4. La mediana sigue siendo 4: solo importa el dato del centro."], ["Coloca cinco datos con media 6 y mediana 4.", "Por ejemplo, 3, 4, 4, 9 y 10: suman 30 y el del centro es 4."], disp ? ["Coloca cuatro datos con media 5 y desviación típica 0.", "Los cuatro tienen que ser 5: ningún dato se separa de la media."] : ["Añade un dato sin que cambie la media. ¿Dónde lo pones?", "Justo en la media."]]);
  function X(v){ return 50 + v * u; } function sitio(i){ var k = 0, j; for(j = 0; j < i; j++) if(D[j] === D[i]) k++; return y0 - 18 - k * 30; }
  L.arrastra(s, function(x, y){ var b = null, q = 26, i; for(i = 0; i < D.length; i++){ var d = Math.hypot(x - X(D[i]), y - sitio(i)); if(d < q){ q = d; b = i; } } if(b === null && D.length < 12){ D.push(val(x)); b = D.length - 1; } return b; }, function(i, x){ var v = val(x); if(v !== D[i] || !s.innerHTML){ D[i] = v; } pinta(); });
  function val(x){ return Math.max(0, Math.min(10, Math.round((x - 50) / u))); }
  function pinta(){ var n = D.length, S = D.reduce(function(a, b){ return a + b; }, 0), me = S / n, O = D.slice().sort(function(a, b){ return a - b; }), md = n % 2 ? O[(n - 1) / 2] : (O[n / 2 - 1] + O[n / 2]) / 2, F = {}, mx = 0, k, h = '<rect width="700" height="360" fill="#fff"/>'; D.forEach(function(v){ F[v] = (F[v] || 0) + 1; mx = Math.max(mx, F[v]); }); var mo = Object.keys(F).filter(function(v){ return F[v] === mx; }).map(Number).sort(function(a, b){ return a - b; });
    h += lin(30, y0, 670, y0, "negro", 5); for(k = 0; k <= 10; k++) h += lin(X(k), y0, X(k), y0 + 8, "negro", 2) + '<text class="ej" x="' + X(k) + '" y="' + (y0 + 25) + '" text-anchor="middle" style="font-size:calc(17px*var(--tl,1))">' + k + "</text>"; D.forEach(function(v, i){ h += cir(X(v), sitio(i), 14, "azul", ' class="mano"'); });
    h += '<path d="M' + X(md) + " " + (y0 - 4) + 'V30" stroke="var(--b-rojo)" stroke-width="3" stroke-dasharray="9 7"/>' + let_(X(md), 24, "mediana", "rojo", {t: 24}) + '<path d="M' + X(me) + " " + (y0 + 34) + 'l-22 36h44z" fill="var(--b-verde)"/>' + let_(X(me) + 30, y0 + 66, "media", "verde", {t: 24, a: "start"}); s.innerHTML = h; s.setAttribute("aria-label", "Datos: " + O.join(", "));
    var va = D.reduce(function(a, v){ return a + (v - me) * (v - me); }, 0) / n, ap = function(v){ return Math.abs(v * 100 - Math.round(v * 100)) < 1e-7 ? "=" : "\\approx"; };
    R("<p>Datos: " + O.join(", ") + "</p><p class=ve>Media: $\\dfrac{" + S + "}{" + n + "} " + ap(me) + " " + K(me) + "$</p><p class=ro>Mediana: " + N(md) + "</p><p>Moda: " + (mo.length === Object.keys(F).length && mo.length > 1 ? "no hay" : mo.join(" y ")) + "</p>" + (disp ? "<p class=mo>Desviación típica: $" + ap(Math.sqrt(va)).replace("=", "") + K(Math.sqrt(va)) + "$</p>" : "")); }
  pinta(); }});

/* ---------- Escalas ---------- */
L.pon("escala", {t: "Longitud, área y volumen al ampliar", g: "lab", d: "Amplía el cubo y cuenta: ¿cuántas aristas, cuántas caras y cuántos cubitos caben?", f: function(m, dib){
  var k = 3; L.mando(m, "Escala $k$", {min: 1, max: 6, v: k, cl: "ro"}, function(v){ k = v; pinta(); }); var R = L.resul(m), s = L.lienzo(dib, 640, 500, 1);
  L.preguntas(m, [["Se duplican las medidas de una caja. ¿Cabe el doble?", "No: cabe $2^3 = 8$ veces más de volumen, o sea, 8 cajas de las pequeñas."], ["Un muñeco de 10 cm se pinta con 5 ml de pintura. ¿Cuánta hace falta para uno igual de 30 cm?", "La razón es 3 y la pintura va con el área: $3^2 = 9$. Hacen falta $9 \\cdot 5 = 45$ ml."], ["Dos botellas semejantes tienen volúmenes de 1 litro y 27 litros. ¿Cuál es la razón de semejanza?", "$k^3 = 27$, así que $k = 3$."]]);
  function cubo(x, y, n, u, c){ var cx = .866 * u, cy = .5 * u, p = function(a, b, z){ return [x + (a - b) * cx, y + (a + b) * cy - z * u]; }, h = polig([p(0, 0, n), p(n, 0, n), p(n, n, n), p(0, n, n)], c, .1) + polig([p(0, n, n), p(n, n, n), p(n, n, 0), p(0, n, 0)], c, .28) + polig([p(n, 0, n), p(n, n, n), p(n, n, 0), p(n, 0, 0)], c, .45), i; function l(a, b){ return lin(a[0], a[1], b[0], b[1], c, 1.2); }
    for(i = 1; i < n; i++) h += l(p(i, 0, n), p(i, n, n)) + l(p(0, i, n), p(n, i, n)) + l(p(i, n, n), p(i, n, 0)) + l(p(0, n, i), p(n, n, i)) + l(p(n, i, n), p(n, i, 0)) + l(p(n, 0, i), p(n, n, i)); return h; }
  function pinta(){ var u = 37; s.innerHTML = cubo(75, 420 - u, 1, u, "azul") + cubo(395, 470 - k * u, k, u, "naranja") + let_(75, 470, "×1", "azul", {t: 28}) + let_(395, 498, "×" + k, "naranja", {t: 28}); s.setAttribute("aria-label", "Un cubo y otro " + k + " veces más largo");
    R("<p class=ro>Cada longitud: $\\times\\, " + k + "$</p><p class=az>Cada área: $\\times\\, " + k + "^2 = " + k * k + "$</p><p class=ve>El volumen: $\\times\\, " + k + "^3 = " + k * k * k + "$ cubitos</p>"); }
  pinta(); }});

/* ---------- Razones trigonométricas ---------- */
L.pon("trigonometria", {t: "Seno, coseno y tangente en la circunferencia", g: "lab", d: "Arrastra el punto por la circunferencia de radio 1.", f: function(m, dib){
  var g = 40, G = L.mando(m, "Ángulo", {min: 0, max: 360, paso: 5, v: g, u: "°"}, function(v){ g = v; pinta(); }), R; L.botones(m, [30, 45, 60, 90, 135, 210, 300].map(function(z){ return [z + "°", function(){ g = z; G.pon(z); pinta(); }]; })); R = L.resul(m); var W = 600, r = 190, o = 270, s = L.lienzo(dib, W, 540);
  L.preguntas(m, [["¿En qué cuadrantes son negativos a la vez el seno y el coseno? ¿Qué signo tiene ahí la tangente?", "En el tercero. La tangente es positiva, porque es $\\dfrac{\\text{sen}\\,\\alpha}{\\cos\\alpha}$."], ["Compara 40° y 140°. ¿Qué tienen igual?", "El seno. Los cosenos son opuestos. Son ángulos suplementarios."], ["¿Por qué no existe la tangente de 90°?", "El coseno es 0 y no se puede dividir entre 0. En el dibujo, el radio es paralelo a la recta morada y no la corta."]]);
  L.arrastra(s, function(){ return 1; }, function(_, x, y){ var a = Math.atan2(o - y, x - o) * 180 / Math.PI; a = Math.round((a + 360) % 360 / 5) * 5 % 360; g = a; G.pon(a); pinta(); });
  function pinta(){ var w = g * Math.PI / 180, S = Math.sin(w), C = Math.cos(w), hay = Math.abs(C) > 1e-9, t = S / C, x = o + r * C, y = o - r * S, h = '<rect width="600" height="540" fill="#fff"/>' + '<path d="M10 270H590M270 530V10" stroke="#262932" stroke-width="1.5"/><circle cx="270" cy="270" r="190" fill="none" stroke="#262932" stroke-width="2.5"/>' + lin(o + r, 10, o + r, 530, "morado", 1.2, "5 6"), a = Math.min(g, 359.9) * Math.PI / 180;
    h += '<path d="M' + (o + 40) + " " + o + "A40 40 0 " + (g > 180 ? 1 : 0) + " 0 " + (o + 40 * Math.cos(a)) + " " + (o - 40 * Math.sin(a)) + '" fill="none" stroke="var(--b-rojo)" stroke-width="3"/>'; if(hay && Math.abs(t) < 1.36) h += lin(o, o, o + r, o - r * t, "negro", 1.5, "4 5") + (C < 0 ? lin(o, o, x, y, "negro", 1.5) : "") + lin(o + r, o, o + r, o - r * t, "morado", 6);
    h += lin(o, o, x, y, "negro", 3) + lin(x, o, x, y, "verde", 6) + lin(o, o, x, o, "azul", 6) + cir(x, y, 13, "rojo", ' class="mano"'); if(Math.abs(S) > .15) h += let_(x + (C < 0 ? -10 : 10), (o + y) / 2 + 6, "sen", "verde", {a: C < 0 ? "end" : "start", t: 26}); if(Math.abs(C) > .2) h += let_((o + x) / 2, o + (S >= 0 ? 24 : -10), "cos", "azul", {t: 26}); if(hay && Math.abs(t) < 1.36 && Math.abs(t) > .12) h += let_(o + r + 10, o - r * t / 2 + 6, "tg", "morado", {a: "start", t: 26});
    s.innerHTML = h; s.setAttribute("aria-label", "Circunferencia de radio 1 con el ángulo de " + g + " grados"); var ig = function(v){ return Math.abs(v * 1000 - Math.round(v * 1000)) < 1e-6 ? "= " : "\\approx "; }, q = g % 90 === 0 ? "" : "<p>" + ["Primer", "Segundo", "Tercer", "Cuarto"][Math.floor(g / 90) % 4] + " cuadrante</p>";
    R("<p class=ve>$\\text{sen}\\," + g + "° " + ig(S) + K(S, 3) + "$</p><p class=az>$\\cos " + g + "° " + ig(C) + K(C, 3) + "$</p><p class=mo>" + (hay ? "$\\text{tg}\\," + g + "° " + ig(t) + K(t, 3) + "$" : "No existe $\\text{tg}\\," + g + "°$") + "</p>" + q); }
  pinta(); }});
})();
