/* Más laboratorios de la ESO: sumar y restar enteros, porcentajes, sucesiones con figuras y el árbol de dos extracciones. Ver labo.js. */
(function(){
"use strict";
var L = LABO, N = L.N, K = L.K, fr = L.fr, lin = L.lin, rec = L.rec, cir = L.cir, let_ = L.let_;
function par(v){ return v < 0 ? "(" + v + ")" : "" + v; }

/* ---------- Enteros ---------- */
L.pon("enteros", {t: "Sumar y restar en la recta", g: "lab", d: "Sal del número azul. Al sumar un positivo se va a la derecha, y al sumar un negativo, a la izquierda.", f: function(m, dib){
  var a = -3, b = 5, op = 1, R, s = L.lienzo(dib, 720, 300, 1);
  L.mando(m, "Salida", {min: -10, max: 10, v: a, cl: "az"}, function(v){ a = v; pinta(); }); L.mando(m, "Segundo número", {min: -10, max: 10, v: b, cl: "na"}, function(v){ b = v; pinta(); }); L.elige(m, [[1, "Sumar"], [-1, "Restar"]], op, function(v){ op = v; pinta(); }); R = L.resul(m);
  L.preguntas(m, [["Pon $4$ y $-6$ y pulsa Restar. ¿Hacia dónde va la flecha?", "Hacia la derecha: $4 - (-6) = 4 + 6 = 10$"], ["¿Qué hay que sumarle a $-7$ para llegar a 0?", "7, su opuesto."], ["¿Puede salir un número negativo al restar dos positivos?", "Sí, si se resta el mayor: $3 - 8 = -5$"]]);
  function pinta(){ var d = op * b, t = a + d, X = function(v){ return 360 + v * 17; }, h = '<rect width="720" height="300" fill="#fff"/>' + lin(8, 220, 712, 220, "negro", 3), k; for(k = -20; k <= 20; k++) h += lin(X(k), k % 5 ? 214 : 207, X(k), k % 5 ? 226 : 233, "negro", k ? 1.5 : 4) + (k % 5 ? "" : let_(X(k), 264, N(k), "negro", {t: 25}));
    if(d){ var x1 = X(a), x2 = X(t), al = Math.min(115, 30 + Math.abs(d) * 9), f = d > 0 ? -1 : 1; h += '<path d="M' + x1 + " 210Q" + (x1 + x2) / 2 + " " + (210 - al * 1.6) + " " + x2 + ' 204" fill="none" stroke="var(--b-naranja)" stroke-width="5"/><path d="M' + (x2 + f * 16) + " 186L" + x2 + " 206L" + (x2 + f * -3) + ' 181" fill="none" stroke="var(--b-naranja)" stroke-width="5" stroke-linejoin="round"/>' + let_((x1 + x2) / 2, 198 - al * .75, (d > 0 ? "+" : "−") + Math.abs(d), "naranja", {t: 30}); }
    h += cir(X(a), 220, 10, "azul") + cir(X(t), 220, 10, "rojo"); s.innerHTML = h; s.setAttribute("aria-label", "Recta: de " + N(a) + " a " + N(t));
    R("<p>$" + a + (op > 0 ? " + " : " - ") + par(b) + (b < 0 ? " = " + a + (op > 0 ? " - " : " + ") + -b : "") + " = " + t + "$</p>" + (b < 0 ? "<p class=na>" + (op > 0 ? "Sumar un negativo es restar." : "Restar un negativo es sumar.") + "</p>" : "")); }
  pinta(); }});

/* ---------- Porcentajes ---------- */
L.pon("porcentaje", {t: "El porcentaje en una barra", g: "lab", d: "La barra azul es el precio de antes: el 100 %. Cambia el porcentaje y mira el precio de después.", f: function(m, dib){
  var p = 80, t = 25, baja = true, R, s = L.lienzo(dib, 720, 340, 1);
  L.elige(m, [[true, "Rebaja"], [false, "Subida"]], baja, function(v){ baja = v; pinta(); }); L.mando(m, "Precio de antes", {min: 10, max: 200, paso: 10, v: p, u: " €", cl: "az"}, function(v){ p = v; pinta(); }); L.mando(m, "Porcentaje", {min: 0, max: 100, paso: 5, v: t, u: " %", cl: "ro"}, function(v){ t = v; pinta(); }); R = L.resul(m);
  L.preguntas(m, [["Pon 100 € y súbelo un 20 %. Ahora pon el precio nuevo y rebájalo un 20 %. ¿Vuelve a 100 €?", "No. Son 120 €, y el 20 % de 120 € son 24 €: queda en 96 €."], ["¿Por qué número se multiplica el precio para rebajarlo un 30 %?", "Por 0,7, porque se paga el 70 %."], ["Un abrigo rebajado un 25 % cuesta 60 €. ¿Cuánto costaba antes?", "60 € es el 75 % del precio: $60 : 0{,}75 = 80$ €. Pon 80 € y un 25 % para verlo."]]);
  function pinta(){ var d = p * t / 100, q = baja ? 100 - t : 100 + t, u = 3.4, h = '<rect width="720" height="340" fill="#fff"/>', k; h += rec(20, 44, 100 * u, 80, "azul", .25); for(k = 1; k < 10; k++) h += lin(20 + k * 10 * u, 44, 20 + k * 10 * u, k === 5 ? 124 : 64, "azul", 1); h += let_(20 + 50 * u, 32, "100 %  =  " + N(p) + " €", "azul", {t: 26});
    if(baja){ if(q) h += rec(20, 190, q * u, 80, "verde", .3); if(t) h += rec(20 + q * u, 190, t * u, 80, "rojo", .08, 2).replace("/>", ' stroke-dasharray="7 6"/>'); } else { h += rec(20, 190, 100 * u, 80, "verde", .3); if(t) h += rec(20 + 100 * u, 190, t * u, 80, "rojo", .25); }
    if(t) h += let_(20 + (baja ? q + t / 2 : 100 + t / 2) * u, 178, (baja ? "−" : "+") + t + " %", "rojo", {t: 24}); h += let_(20, 312, q + " %  =  " + N(p + (baja ? -d : d)) + " €", "verde", {a: "start", t: 28}); s.innerHTML = h; s.setAttribute("aria-label", "Barra del 100 % y barra del " + q + " %");
    R("<p class=ro>$" + t + "\\,\\%$ de $" + p + " = \\dfrac{" + t + " \\cdot " + p + "}{100} = " + K(d) + "$ €</p><p class=ve>$" + p + (baja ? " - " : " + ") + K(d) + " = " + K(p + (baja ? -d : d)) + "$ €</p><p>De una vez, el " + q + " %: $" + p + " \\cdot " + K(q / 100) + " = " + K(p * q / 100) + "$ €</p>"); }
  pinta(); }});

/* ---------- Sucesiones ---------- */
L.pon("sucesion", {t: "Figuras que crecen", g: "lab", d: "Cada figura tiene $d$ cuadrados más que la anterior. ¿Cuántos tendrá la figura $n$?", f: function(m, dib){
  var a = 3, d = 2, n = 10, R, s = L.lienzo(dib, 720, 300, 1);
  L.mando(m, "$a_1$", {min: 1, max: 6, v: a, cl: "na"}, function(v){ a = v; pinta(); }); L.mando(m, "$d$", {min: 1, max: 6, v: d, cl: "az"}, function(v){ d = v; pinta(); }); L.mando(m, "$n$", {min: 1, max: 50, v: n, cl: "ro"}, function(v){ n = v; pinta(); }); R = L.resul(m);
  L.preguntas(m, [["¿Cuántas veces se ha sumado $d$ en la figura 5?", "4 veces, una menos que el número de la figura."], ["Con $a_1 = 3$ y $d = 2$, ¿qué figura tiene 41 cuadrados?", "$2n + 1 = 41 \\Rightarrow n = 20$. La figura 20."], ["Con $a_1 = 4$ y $d = 3$, ¿hay alguna figura con 50 cuadrados?", "$3n + 1 = 50 \\Rightarrow n = 16{,}33$. No: $n$ tiene que ser entero."]]);
  function pinta(){ var u = 38, x = 12, h = '<rect width="720" height="300" fill="#fff"/>', k, i, j, b = a - d; for(k = 1; k <= 5; k++){ for(j = 0; j < a; j++) h += rec(x, 220 - j * (u - 2), u - 4, u - 4, "naranja", .6, 1.5); for(i = 1; i < k; i++) for(j = 0; j < d; j++) h += rec(x + i * u, 220 - j * (u - 2), u - 4, u - 4, "azul", .45, 1.5); h += let_(x + k * u / 2, 288, a + (k - 1) * d, "negro", {t: 28}); x += k * u + 30; }
    s.innerHTML = h; s.setAttribute("aria-label", "Figuras de " + [0, 1, 2, 3, 4].map(function(k){ return a + k * d; }).join(", ") + " cuadrados");
    R("<p>$a_n = a_1 + (n - 1) \\cdot d = \\textcolor{#b45309}{" + a + "} + (n - 1) \\cdot \\textcolor{#1f45b5}{" + d + "}$</p><p class=mo>$a_n = " + L.pol([[d, "n"], [b, ""]]) + "$</p><p class=ro>$a_{" + n + "} = " + (a + (n - 1) * d) + "$</p><p>Las " + n + " primeras juntas: $S_{" + n + "} = \\dfrac{(" + a + " + " + (a + (n - 1) * d) + ") \\cdot " + n + "}{2} = " + (2 * a + (n - 1) * d) * n / 2 + "$</p>"); }
  pinta(); }});

/* ---------- Árbol ---------- */
L.pon("arbol", {t: "Dos bolas y un árbol", g: "lab", d: "Se sacan dos bolas de la bolsa. Cambia las bolas y mira qué pasa si se devuelve la primera o no.", f: function(m, dib){
  var r = 3, a = 2, dev = false, R, s = L.lienzo(dib, 720, 470, 1);
  L.mando(m, "Bolas rojas", {min: 1, max: 9, v: r, cl: "ro"}, function(v){ r = v; pinta(); }); L.mando(m, "Bolas azules", {min: 1, max: 9, v: a, cl: "az"}, function(v){ a = v; pinta(); }); L.elige(m, [[false, "Sin devolver"], [true, "Devolviéndola"]], dev, function(v){ dev = v; pinta(); }); R = L.resul(m);
  L.preguntas(m, [["¿Cuánto suman las dos ramas que salen de un mismo punto?", "1. Y los cuatro finales, también."], ["¿En qué ramas se nota si se devuelve la bola?", "En las de la segunda. Si no se devuelve, hay una bola menos en total y una menos del color que ha salido."], ["Con 1 roja y 4 azules, sin devolver, ¿pueden salir dos rojas?", "No: la segunda rama vale 0."]]);
  function f(x, y, n, d, c){ return let_(x, y, n + "/" + d, c, {t: 27}); } function q(n, d){ return n ? fr(n, d) : "0"; }
  function pinta(){ var T = r + a, t = dev ? T : T - 1, o = dev ? 0 : 1, P = [["rojo", r - o, "rojo", r], ["rojo", a, "azul", r], ["azul", r, "rojo", a], ["azul", a - o, "azul", a]], h = '<rect width="720" height="470" fill="#fff"/>', Y = [60, 165, 285, 390]; h += lin(40, 225, 220, 112, "rojo", 4) + lin(40, 225, 220, 338, "azul", 4) + f(105, 145, r, T, "rojo") + f(105, 322, a, T, "azul");
    P.forEach(function(p, i){ var y0 = i < 2 ? 112 : 338; h += lin(246, y0, 440, Y[i], p[2], p[1] ? 4 : 1.5, p[1] ? "" : "6 6") + f(335, (y0 + Y[i]) / 2 + (i % 2 ? 32 : -14), p[1], t, p[2]) + cir(462, Y[i], 20, p[2]); var n = p[3] * p[1], d = T * t; h += let_(500, Y[i] + 10, p[3] + "/" + T + " · " + p[1] + "/" + t + " = " + n + "/" + d, "negro", {a: "start", t: 27}); });
    h += cir(242, 112, 20, "rojo") + cir(242, 338, 20, "azul") + let_(242, 442, "1.ª bola", "negro", {t: 24}) + let_(462, 442, "2.ª bola", "negro", {t: 24}); s.innerHTML = h; s.setAttribute("aria-label", "Árbol de dos extracciones " + (dev ? "devolviendo" : "sin devolver") + " la primera bola"); var D = T * t;
    R("<p>$P(\\text{dos rojas}) = " + q(r * (r - o), D) + "$</p><p>$P(\\text{dos azules}) = " + q(a * (a - o), D) + "$</p><p class=ve>Una de cada color, por dos caminos:</p><p class=ve>$" + "\\dfrac{" + r * a + "}{" + D + "} + \\dfrac{" + r * a + "}{" + D + "} = " + q(2 * r * a, D) + "$</p>"); }
  pinta(); }});
})();
