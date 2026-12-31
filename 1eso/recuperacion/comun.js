/* Recuperación de 1.º ESO: nombres de las fichas y ayudas de las tres pruebas. Se carga detrás de relacion.js.
   UNO.a("4 · 5 + 7") cuenta entera con sus pasos · UNO.d("enunciado", "renglón", …) cuenta escrita a mano · UNO.q ecuación · UNO.sm sistema métrico */
(function(){
"use strict";
var R = String.raw, E = REL.E;
["divisibilidad/1|Múltiplos, divisores y criterios", "divisibilidad/2|Números primos y factorización", "divisibilidad/3|MCD y mcm", "divisibilidad/4|Problemas de MCD y mcm",
 "enteros/1|Qué son los números enteros", "enteros/2|Sumar y restar", "enteros/3|Multiplicar, dividir y combinar", "enteros/4|Problemas con números enteros",
 "fracciones/1|Qué es una fracción", "fracciones/2|Fracciones equivalentes", "fracciones/3|Sumar y restar fracciones", "fracciones/4|Multiplicar y dividir fracciones",
 "decimales/1|Leer, ordenar y redondear", "decimales/2|Operaciones con decimales", "decimales/3|Problemas con decimales", "decimales/4|Longitud, masa y capacidad",
 "potencias/1|Qué es una potencia", "potencias/2|Operaciones con potencias", "potencias/3|Raíz cuadrada y operaciones combinadas",
 "proporcionalidad/1|Razones y proporciones", "proporcionalidad/2|Proporcionalidad directa", "proporcionalidad/3|Porcentajes",
 "algebra/1|Lenguaje algebraico", "algebra/2|Ecuaciones de primer grado", "algebra/3|Problemas con ecuaciones",
 "figuras/1|Rectas y ángulos", "figuras/2|Triángulos y cuadriláteros", "figuras/3|Polígonos, circunferencia y simetría",
 "areas/1|Perímetro y unidades de superficie", "areas/2|Áreas de polígonos", "areas/3|Circunferencia, círculo y figuras compuestas",
 "funciones/1|Coordenadas cartesianas", "funciones/2|Interpretar gráficas", "funciones/3|De la tabla a la gráfica", "funciones/4|Relaciones lineales"
].forEach(function(x){ x = x.split("|"); REL.fichas["1eso:" + x[0]] = x[1]; });
REL.fichas["2eso:proporcionalidad/3"] = "Proporcionalidad inversa (2.º ESO)"; REL.fichas["2eso:pitagoras/1"] = "El teorema de Pitágoras (2.º ESO)"; REL.fichas["2eso:pitagoras/2"] = "Pitágoras en las figuras (2.º ESO)"; REL.fichas["2eso:ecuaciones/2"] = "Ecuaciones con denominadores (2.º ESO)";
var D = function(t){ return R`$\displaystyle ${t}$`; };
function pasos(L){ var h = "", b = []; function cierra(){ if(b.length) h += E.apply(null, b); b = []; } L.forEach(function(x){ if(Array.isArray(x)){ cierra(); h += "<p>" + x[0] + "</p>"; } else b.push(x); }); cierra(); return h; }
window.UNO = {D: D, pasos: function(){ return pasos([].slice.call(arguments)); },
th: function(k){ return [].concat(k).map(function(x){ return x.indexOf(":") > 0 ? x : "1eso:" + x; }); },
res: function(t){ return "<p class='r-res'>" + t + "</p>"; },
a: function(s){ return [K.ltex(s), REL.C(s)]; },
d: function(en){ var L = [].slice.call(arguments, 1); return [D(en), "$$\\begin{aligned}&" + L.join("\\\\&= ") + "\\end{aligned}$$"]; },
q: function(en){ return [D(en.replace("&", "")), pasos([].slice.call(arguments, 1))]; },
/* recta numérica: valor de la primera raya, paso, rayas; N = [[raya, rótulo debajo]], P = [[raya, letra encima, color]] */
recta: function(n, N, P, alt){ var W = 640, X = function(i){ return +(24 + i * (W - 48) / n).toFixed(1); }, s = '<path d="M6 44H634" stroke="#1b2130" stroke-width="2.4"/>', i; for(i = 0; i <= n; i++) s += '<path d="M' + X(i) + ' 35v18" stroke="#1b2130" stroke-width="2"/>';
  function t(x, y, q, c){ return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="22" class="tc-b"' + (c ? ' fill="' + c + '"' : "") + ">" + String(q).replace("-", "−") + "</text>"; }
  N.forEach(function(q){ s += t(X(q[0]), 78, q[1]); }); P.forEach(function(q){ s += '<circle cx="' + X(q[0]) + '" cy="44" r="6" fill="' + (q[2] || "#1c3dc2") + '"/>' + t(X(q[0]), 24, q[1], q[2] || "#1c3dc2"); });
  return '<svg class="tc-graf" viewBox="0 0 640 88" style="max-width:640px" role="img" aria-label="' + alt + '">' + s + "</svg>"; },
fig: function(s){ return '<div class="r-fig">' + s + "</div>"; }};
})();
