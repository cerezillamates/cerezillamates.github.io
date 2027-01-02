/* Laboratorios de los temas que no tenían: ángulos, desarrollo de un cuerpo, raíces y gráfica, y el límite en un punto. Ver labo.js. */
(function(){
"use strict";
var L = LABO, N = L.N, K = L.K, pol = L.pol, lin = L.lin, rec = L.rec, cir = L.cir, let_ = L.let_, polig = L.polig, FO = '<rect width="720" height="440" fill="#fff"/>';
function D(v){ return String(v).replace(".", "{,}"); } /* sin redondear: K deja dos decimales */
function r2(v){ return Math.round(v * 100) / 100; }

/* ---------- Ángulos ---------- */
L.pon("angulos", {t: "Los ángulos juntos", g: "lab", d: "Arrastra los vértices. A la derecha están los mismos ángulos, puestos uno al lado del otro.", f: function(m, dib){
  var P, n = 3, R, s = L.lienzo(dib, 720, 440), C = ["azul", "rojo", "verde", "naranja"];
  function pon(k){ n = k; P = k === 3 ? [[50, 370], [400, 340], [170, 70]] : [[60, 360], [380, 390], [410, 120], [120, 70]]; }
  function giro(Q){ return Q.every(function(p, i){ var q = Q[(i + 1) % n], r = Q[(i + 2) % n]; return (q[0] - p[0]) * (r[1] - q[1]) - (q[1] - p[1]) * (r[0] - q[0]) < -9000 / n; }); }
  pon(3); L.elige(m, [[3, "Triángulo"], [4, "Cuadrilátero"]], n, function(v){ pon(v); pinta(); }); R = L.resul(m);
  L.preguntas(m, [["Haz un triángulo con dos ángulos de 90°. ¿Se puede?", "No. Entre los dos ya suman 180° y no queda nada para el tercero."], ["Un triángulo tiene un ángulo de 40° y otro de 75°. ¿Cuánto mide el tercero?", "$180 - 40 - 75 = 65$°"], ["¿Por qué los de un cuadrilátero suman el doble que los de un triángulo?", "Porque una diagonal lo parte en dos triángulos: $2 \\cdot 180 = 360$°."]]);
  L.arrastra(s, function(x, y){ var k = null, d = 45; P.forEach(function(p, i){ var e = Math.hypot(p[0] - x, p[1] - y); if(e < d){ d = e; k = i; } }); return k; }, function(k, x, y){ var Q = P.slice(); Q[k] = [Math.max(25, Math.min(425, x)), Math.max(30, Math.min(415, y))]; if(giro(Q)){ P = Q; pinta(); } });
  function sector(x, y, r, a, b, c){ return '<path d="M' + x + " " + y + "L" + (x + r * Math.cos(a)).toFixed(1) + " " + (y + r * Math.sin(a)).toFixed(1) + "A" + r + " " + r + " 0 " + (b - a > Math.PI ? 1 : 0) + " 1 " + (x + r * Math.cos(b)).toFixed(1) + " " + (y + r * Math.sin(b)).toFixed(1) + 'Z" fill="var(--b-' + c + ')" fill-opacity=".3" stroke="var(--b-' + c + ')" stroke-width="2.5" stroke-linejoin="round"/>'; }
  function pinta(){ var h = FO + polig(P, "negro", 0, 3.5), A = P.map(function(p, i){ var q = P[(i + 1) % n], r = P[(i + n - 1) % n], a = Math.atan2(q[1] - p[1], q[0] - p[0]), b = Math.atan2(r[1] - p[1], r[0] - p[0]), t = a - b; if(t < 0) t += 2 * Math.PI; if(t > Math.PI){ t = 2 * Math.PI - t; b = a; } return [b, t]; }), T = (n - 2) * 180, G = A.map(function(z){ return Math.round(z[1] * 180 / Math.PI); }), d = T - G.reduce(function(x, y){ return x + y; }, 0), mx = A.map(function(z){ return z[1]; }), k, t0 = Math.PI, X = 575, Y = n === 3 ? 270 : 225;
    k = mx.indexOf(Math.max.apply(null, mx)); G[k] += d; /* los grados enteros tienen que sumar justo T */
    P.forEach(function(p, i){ var z = A[i], c = z[0] + z[1] / 2; h += sector(p[0], p[1], 46, z[0], z[0] + z[1], C[i]) + let_(p[0] + 82 * Math.cos(c), p[1] + 76 * Math.sin(c) + 9, G[i] + "°", C[i], {t: 26}); });
    A.forEach(function(z, i){ var c = t0 + z[1] / 2; h += sector(X, Y, 105, t0, t0 + z[1], C[i]) + let_(X + 68 * Math.cos(c), Y + 68 * Math.sin(c) + 8, G[i] + "°", C[i], {t: 24}); t0 += z[1]; });
    if(n === 3) h += lin(X - 130, Y, X + 130, Y, "negro", 3.5); h += let_(X, n === 3 ? Y + 46 : Y + 160, T + "°", "negro", {t: 32});
    P.forEach(function(p, i){ h += '<g class="mano">' + cir(p[0], p[1], 11, C[i]) + "</g>"; }); s.innerHTML = h; s.setAttribute("aria-label", "Ángulos de " + G.join("°, ") + "°");
    var M = Math.max.apply(null, G); R("<p>$" + G.join(" + ") + " = " + T + "$°</p>" + (n === 3 ? "<p>" + (M === 90 ? "Tiene un ángulo recto: es rectángulo." : M > 90 ? "Tiene un ángulo mayor que 90°: es obtusángulo." : "Los tres son menores que 90°: es acutángulo.") + "</p>" : "<p>Una vuelta entera.</p>")); }
  pinta(); }});

/* ---------- Desarrollo ---------- */
L.pon("desarrollo", {t: "Abrir un cilindro", g: "lab", d: "Cambia el radio y la altura. La parte de alrededor, abierta, es un rectángulo.", f: function(m, dib){
  var q = "c", r = 3, al = 8, MR, R, s = L.lienzo(dib, 720, 440, 1), pi = Math.PI;
  L.elige(m, [["c", "Cilindro"], ["p", "Prisma de base cuadrada"]], q, function(v){ q = v; pinta(); });
  MR = L.mando(m, "Radio o lado de la base", {min: 1, max: 5, v: r, u: " cm", cl: "na"}, function(v){ r = v; pinta(); }); L.mando(m, "Altura", {min: 2, max: 12, v: al, u: " cm", cl: "az"}, function(v){ al = v; pinta(); }); R = L.resul(m);
  L.preguntas(m, [["En el cilindro, ¿por qué un lado del rectángulo mide $2\\pi r$?", "Porque es la circunferencia de la base, estirada."], ["Pon radio 3 y altura 4, y después altura 8. ¿Se duplica el área total?", "No. Se duplica la lateral, pero las dos bases no cambian."], ["Pon radio 2 y altura 8, y después radio 4 y altura 4. ¿Qué área lateral es mayor?", "Son iguales: $2\\pi \\cdot 2 \\cdot 8 = 2\\pi \\cdot 4 \\cdot 4 = 32\\pi$ cm²"]]);
  function pinta(){ var c = q === "c", W = c ? 2 * pi * r : 4 * r, D = c ? 2 * r : r, u = Math.min(440 / W, 360 / (al + 2 * D), 200 / D, 22), h = FO, x0 = 250 + (460 - W * u) / 2, y0 = 220 - al * u / 2, w = W * u, H = al * u, d = D * u, k;
    /* el cuerpo, a la izquierda, y el desarrollo, a la derecha, con la misma escala */
    if(c){ var X = 115, e = d * .16; h += '<path d="M' + (X - d / 2) + " " + y0 + "v" + H + "a" + d / 2 + " " + e + " 0 0 0 " + d + " 0v" + -H + '" fill="var(--b-azul)" fill-opacity=".18" stroke="var(--b-azul)" stroke-width="3"/><ellipse cx="' + X + '" cy="' + y0 + '" rx="' + d / 2 + '" ry="' + e + '" fill="var(--b-naranja)" fill-opacity=".3" stroke="var(--b-naranja)" stroke-width="3"/>'; }
    else { var a = 110 - d * .65, f = d * .35; h += polig([[a, y0 + f], [a + d, y0 + f], [a + d, y0 + f + H], [a, y0 + f + H]], "azul", .18, 3) + polig([[a + d, y0 + f], [a + d + f, y0], [a + d + f, y0 + H], [a + d, y0 + f + H]], "azul", .3, 3) + polig([[a, y0 + f], [a + f, y0], [a + d + f, y0], [a + d, y0 + f]], "naranja", .3, 3); }
    h += rec(x0, y0, w, H, "azul", .18, 3); if(!c) for(k = 1; k < 4; k++) h += lin(x0 + k * d, y0, x0 + k * d, y0 + H, "azul", 2, "6 5");
    [y0 - d, y0 + H].forEach(function(y){ h += c ? '<circle cx="' + (x0 + w / 2) + '" cy="' + (y + d / 2) + '" r="' + d / 2 + '" fill="var(--b-naranja)" fill-opacity=".3" stroke="var(--b-naranja)" stroke-width="3"/>' : rec(x0 + d, y, d, d, "naranja", .3, 3); });
    var largo = c ? N(r2(W)) : N(W); if(!c) h += '<rect x="' + (x0 + w / 2 - 48) + '" y="' + (y0 + H / 2 - 17) + '" width="96" height="36" fill="#dde3f5"/>'; h += let_(x0 + w / 2, y0 + H / 2 + 9, N(al) + " × " + largo, "azul", {t: 26}); s.innerHTML = h; s.setAttribute("aria-label", "Desarrollo: rectángulo de " + N(al) + " por " + largo + " y dos bases");
    var la = c ? 2 * r * al : 4 * r * al, ba = c ? 2 * r * r : 2 * r * r, v = function(z){ return c ? z + "\\pi" : "" + z; };
    R("<p class=az>Lateral: $" + (c ? "2\\pi \\cdot " + r + " \\cdot " + al : "4 \\cdot " + r + " \\cdot " + al) + " = " + v(la) + "$ cm²</p><p class=na>Las dos bases: $2 \\cdot " + (c ? "\\pi \\cdot " : "") + r + "^2 = " + v(ba) + "$ cm²</p><p>Total: $" + v(la) + " + " + v(ba) + " = " + v(la + ba) + (c ? " \\approx " + K(r2((la + ba) * pi)) : "") + "$ cm²</p>"); }
  pinta(); }});

/* ---------- Raíces y gráfica ---------- */
L.pon("raices", {t: "Las raíces en la gráfica", g: "lab", d: "Cada raíz da un factor y un corte con el eje X. Cambia las raíces.", f: function(m, dib){
  var g = 2, A = [-2, 1, 3], R, M3, E = L.ejes(-6, 6, -8, 8, 36), s = L.lienzo(dib, E.w, E.h, 1), C = ["rojo", "verde", "naranja"];
  L.elige(m, [[2, "Grado 2"], [3, "Grado 3"]], g, function(v){ g = v; M3.hidden = g < 3; pinta(); });
  L.mando(m, "Primera raíz", {min: -4, max: 4, v: A[0], cl: "ro"}, function(v){ A[0] = v; pinta(); }); L.mando(m, "Segunda raíz", {min: -4, max: 4, v: A[1], cl: "ve"}, function(v){ A[1] = v; pinta(); }); M3 = L.el("div"); m.append(M3); L.mando(M3, "Tercera raíz", {min: -4, max: 4, v: A[2], cl: "na"}, function(v){ A[2] = v; pinta(); }); M3.hidden = true; R = L.resul(m);
  L.preguntas(m, [["En grado 2, pon las dos raíces iguales. ¿Qué le pasa a la gráfica?", "Toca el eje X y no lo atraviesa: es una raíz doble."], ["Pon 2 y $-3$. ¿Dónde están en el polinomio desarrollado?", "$x^2 + x - 6$. El término independiente es su producto, $2 \\cdot (-3) = -6$."], ["¿Qué polinomio de grado 2, con 1 delante de $x^2$, tiene las raíces 0 y 4?", "$x(x - 4) = x^2 - 4x$"]]);
  function fac(a){ return a ? "(x " + (a > 0 ? "- " + a : "+ " + -a) + ")" : "x"; }
  function pinta(){ var Q = A.slice(0, g), e1 = Q.reduce(function(x, y){ return x + y; }, 0), p = Q.reduce(function(x, y){ return x * y; }, 1), h = E.clip + E.s + E.curva(function(x){ return Q.reduce(function(t, a){ return t * (x - a); }, 1); }, "azul", 4), V = {}, O = [];
    Q.forEach(function(a, i){ if(V[a]) V[a]++; else { V[a] = 1; O.push(a); } h += cir(E.X(a), E.Y(0), 9 - 2 * (V[a] - 1), C[i]); }); O.sort(function(x, y){ return x - y; });
    /* los factores repetidos van como potencia, y la x sola, delante */
    var F = O.slice().sort(function(x, y){ return (x ? 1 : 0) - (y ? 1 : 0) || x - y; }).map(function(a){ return fac(a) + (V[a] > 1 ? "^" + V[a] : ""); }).join(""), D = g === 2 ? pol([[1, "x^2"], [-e1, "x"], [p, ""]]) : pol([[1, "x^3"], [-e1, "x^2"], [A[0] * A[1] + A[0] * A[2] + A[1] * A[2], "x"], [-p, ""]]);
    s.innerHTML = h; s.setAttribute("aria-label", "Gráfica que corta al eje X en " + O.join(", ")); var dob = O.filter(function(a){ return V[a] === 2; })[0], tri = O.filter(function(a){ return V[a] === 3; })[0];
    R("<p class=az>$P(x) = " + F + "$</p>" + (D === F ? "" : "<p>$P(x) = " + D + "$</p>") + "<p>" + O.map(function(a){ return "$P(" + a + ") = 0$"; }).join(", ") + "</p>" + (dob !== undefined ? "<p class=na>En $x = " + dob + "$ la raíz es doble: toca el eje y no lo atraviesa.</p>" : "") + (tri !== undefined ? "<p class=na>La raíz es triple: la curva atraviesa el eje casi tumbada.</p>" : "")); }
  pinta(); }});

/* ---------- El límite en un punto ---------- */
L.pon("limite", {t: "Acercarse a un punto", g: "lab", d: "Acércate a $x = 2$ por los dos lados y mira a qué número se acerca $f(x)$.", f: function(m, dib){
  var F = {hueco: ["\\dfrac{x^2 - 4}{x - 2}", function(x){ return x + 2; }, function(x){ return x + 2; }, 4, 4, null], salto: ["\\begin{cases} x - 1 & \\text{si } x < 2 \\\\ 5 - x & \\text{si } x \\ge 2 \\end{cases}", function(x){ return x - 1; }, function(x){ return 5 - x; }, 1, 3, 3], infi: ["\\dfrac{1}{x - 2}", function(x){ return 1 / (x - 2); }, function(x){ return 1 / (x - 2); }, "-\\infty", "+\\infty", null], cont: ["x^2 - 2x + 1", function(x){ return x * x - 2 * x + 1; }, function(x){ return x * x - 2 * x + 1; }, 1, 1, 1]}, DI = [1, .5, .1, .01, .001];
  var k = "hueco", i = 0, R, B, E = L.ejes(-2, 6, -5, 7, 46), s = L.lienzo(dib, E.w, E.h, 1);
  L.elige(m, [["hueco", "$\\dfrac{x^2 - 4}{x - 2}$"], ["salto", "A trozos"], ["infi", "$\\dfrac{1}{x - 2}$"], ["cont", "$x^2 - 2x + 1$"]], k, function(v){ k = v; i = 0; pinta(); });
  B = L.botones(m, [["Más cerca", function(){ if(i < DI.length - 1) i++; pinta(); }, 1], ["Empezar otra vez", function(){ i = 0; pinta(); }]]); R = L.resul(m);
  L.preguntas(m, [["En $\\dfrac{x^2 - 4}{x - 2}$, ¿existe $f(2)$? ¿Y el límite?", "$f(2)$ no existe, porque el denominador es 0. El límite sí: es 4."], ["En la función a trozos, $f(2) = 3$. ¿Por qué no existe el límite?", "Por la izquierda se acerca a 1 y por la derecha, a 3. Tienen que coincidir."], ["¿En cuál de las cuatro basta con sustituir?", "En $x^2 - 2x + 1$, que es continua: $f(2) = 1$."]]);
  function aro(x, y, c, ll){ return '<circle cx="' + E.X(x) + '" cy="' + E.Y(y) + '" r="7" fill="' + (ll ? "var(--b-" + c + ")" : "#fff") + '" stroke="var(--b-' + c + ')" stroke-width="3"/>'; }
  function pinta(){ var z = F[k], d = DI[i], h = E.clip + E.s + lin(E.X(2), 0, E.X(2), E.h, "negro", 1.5, "6 6") + E.curva(function(x){ return x < 2 - 1e-6 ? z[1](x) : 1e6; }, "azul", 4) + E.curva(function(x){ return x > 2 + 1e-6 ? z[2](x) : 1e6; }, "azul", 4), y;
    if(typeof z[3] === "number"){ h += lin(E.X(2 - .035), E.Y(z[1](1.965)), E.X(2), E.Y(z[3]), "azul", 4); }
    [[2 - d, z[1], "rojo"], [2 + d, z[2], "verde"]].forEach(function(q){ y = q[1](q[0]); if(Math.abs(y) < 7 && y > -5) h += lin(E.X(q[0]), E.Y(0), E.X(q[0]), E.Y(y), q[2], 2, "5 5") + lin(E.X(0), E.Y(y), E.X(q[0]), E.Y(y), q[2], 2, "5 5") + cir(E.X(q[0]), E.Y(y), 8, q[2]); h += cir(E.X(q[0]), E.Y(0), 6, q[2]); });
    if(typeof z[3] === "number") h += aro(2, z[3], "azul", z[5] === z[3]) + (z[4] === z[3] ? "" : aro(2, z[4], "azul", z[5] === z[4]));
    s.innerHTML = h; s.setAttribute("aria-label", "Gráfica de f cerca de x = 2"); B[0].disabled = i === DI.length - 1;
    var T = function(f, sg){ return DI.slice(0, i + 1).map(function(e){ var x = Math.round((2 + sg * e) * 1000) / 1000, v = Math.round(f(x) * 1e6) / 1e6; return "$f(" + D(x) + ") = " + D(v) + "$"; }).join("<br>"); }, fin = i >= 3, ig = z[3] === z[4];
    R("<p>$f(x) = " + z[0] + "$</p><div class=lb-ld><p class=ro>" + T(z[1], -1) + "</p><p class=ve>" + T(z[2], 1) + "</p></div>" + (fin ? "<p class=ro>$\\displaystyle\\lim_{x \\to 2^-} f(x) = " + z[3] + "$</p><p class=ve>$\\displaystyle\\lim_{x \\to 2^+} f(x) = " + z[4] + "$</p><p class=az>$" + (ig ? "\\displaystyle\\lim_{x \\to 2} f(x) = " + z[3] : "\\nexists \\displaystyle\\lim_{x \\to 2} f(x)") + "$</p>" + (k === "infi" ? "<p>A.V.: $x = 2$</p>" : "") : "")); }
  pinta(); }});
})();
