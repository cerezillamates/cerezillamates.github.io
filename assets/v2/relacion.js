/* Relaciones de recuperación resueltas: una lista de ejercicios con su solución plegada y el enlace a su ficha de teoría.
   Cada prueba-N.js llama a REL.pon({bloques:[{t, e:[{n, en, a:[[enunciado, solución, figura]…] | s:solución, g:figura, th:"enteros/1", c:columnas, sc:columnas de la solución}]}]})
   Ayudas: REL.C("4-(3-8)") la cuenta seguida, un paso por renglón · REL.E("a &= b", …) renglones alineados · REL.T([...]) cuadro de proporcionalidad */
(function(){
"use strict";
/* tema/apartado → nombre de la ficha */
var F = {
"divisibilidad/1":"Divisibilidad y factorización","divisibilidad/2":"Calcular el MCD y el mcm","divisibilidad/3":"Problemas de MCD y mcm",
"enteros/1":"Sumas, restas y paréntesis","enteros/2":"Operaciones combinadas con enteros",
"fracciones/1":"Operaciones con fracciones","fracciones/2":"Operaciones combinadas con fracciones","fracciones/3":"Problemas: la parte y el total","fracciones/4":"Problemas: el resto",
"potencias/1":"Potencias de enteros y de fracciones","potencias/2":"Propiedades de las potencias","potencias/3":"Notación científica","potencias/4":"Raíces y operaciones combinadas",
"proporcionalidad/1":"Razón y proporción","proporcionalidad/2":"Proporcionalidad directa","proporcionalidad/3":"Proporcionalidad inversa","proporcionalidad/4":"Proporcionalidad compuesta","proporcionalidad/5":"Repartos proporcionales","proporcionalidad/6":"Porcentajes","proporcionalidad/7":"Interés simple","proporcionalidad/8":"Grifos y trabajo en común",
"polinomios/3":"Polinomios","polinomios/4":"Identidades notables y factor común",
"ecuaciones/1":"Ecuaciones de primer grado","ecuaciones/2":"Ecuaciones con denominadores","ecuaciones/3":"Ecuaciones de segundo grado","ecuaciones/4":"Problemas con ecuaciones",
"sistemas/1":"Sistemas de ecuaciones","sistemas/2":"Problemas con sistemas",
"pitagoras/1":"El teorema de Pitágoras","pitagoras/2":"Pitágoras en las figuras","pitagoras/3":"Figuras semejantes y escalas","pitagoras/4":"El teorema de Tales y las alturas",
"cuerpos/2":"Áreas de prismas y cilindros","cuerpos/3":"Áreas de pirámides, conos y esferas","cuerpos/4":"Volúmenes",
"funciones/3":"Características de una gráfica","funciones/4":"Función de proporcionalidad: y = mx","funciones/5":"Función afín: y = mx + n",
"1eso:decimales/1":"Leer, ordenar y redondear decimales (1.º ESO)","1eso:decimales/2":"Operaciones con decimales (1.º ESO)","1eso:decimales/3":"Problemas con decimales (1.º ESO)",
"3eso:fracciones/3":"Decimales y fracciones (3.º ESO)"};
function url(k){ if(/\.html/.test(k)) return "../../" + k; var c = "2eso", q = k; if(k.indexOf(":") > 0){ c = k.split(":")[0]; q = k.split(":")[1]; } q = q.split("/"); return "../../" + c + "/" + q[0] + "/index.html#" + q[1] + "-empezar-1"; }
function teoria(th){ return '<p class="r-teo">Teoría: ' + [].concat(th).map(function(k){ if(!F[k]) throw new Error("sin ficha: " + k); return '<a href="' + url(k) + '">' + F[k] + "</a>"; }).join(" · ") + "</p>"; }
var LET = "abcdefghijklmnñopq";
/* la coma decimal, sin hueco detrás */
function comas(s){ s = s.replace(/(\d),(?=\d|\\overgroup)/g, "$1{,}"); if(/array/.test(s)) return s; var L = s.split("\\\\"); return L.reduce(function(a, b, i){ return a + "\\\\" + (/\\dfrac/.test(L[i - 1] + b) ? "[.3em]" : "") + b; }); }
function mat(s){ return s.replace(/\$\$[\s\S]+?\$\$|\$[^$]+?\$/g, comas); }
function lista(A, i, cl, cols){ return '<ol class="r-ap ' + cl + '"' + (cols ? ' style="--n:' + cols + '"' : "") + ">" + A.map(function(a, k){ return "<li><b>" + LET[k] + ")</b><div>" + mat(a[i] || "") + (i === 0 && a[2] ? '<div class="r-fig">' + a[2] + "</div>" : "") + "</div></li>"; }).join("") + "</ol>"; }
var REL = window.REL = {fichas: F, url: url, datos: null, mat: mat,
C: function(s){ K.op(s); var t = K.tex(s).slice(1, -1); return "$$\\begin{aligned}&" + t + "\\\\&= " + K.cadena.filter(function(x){ return x !== t; }).join("\\\\&= ") + "\\end{aligned}$$"; },
E: function(){ return "$$\\begin{aligned}" + [].slice.call(arguments).join("\\\\") + "\\end{aligned}$$"; },
/* cuadro: nombres de las magnitudes, fila que conozco, fila de la x, y D o I en cada una de las primeras */
T: function(m, a, b, t){ function f(L, h){ return "<tr>" + L.map(function(c, i){ return "<" + h + ">" + c + "</" + h + ">"; }).join("") + "</tr>"; }
  return '<table class="r-cua">' + f(m.map(function(x, i){ return t[i] ? x + " (" + t[i] + ")" : x; }), "th") + f(a, "td") + f(b, "td") + "</table>"; },
html: function(D){ var n = 0; return D.bloques.map(function(b, i){ return '<section class="r-blo" id="b' + (i + 1) + '"><h2>' + b.t + "</h2>" + b.e.map(function(e){ n++;
  return '<article class="r-ej" id="b' + (i + 1) + "-" + String(e.n).replace(" ", "-") + '"><h3><span class="r-n">' + e.n + ".</span> " + mat(e.en) + "</h3>" + (e.g ? '<div class="r-fig">' + e.g + "</div>" : "") + (e.a ? lista(e.a, 0, "r-en", e.c || 3) : "") +
    '<details class="r-sol"><summary>Solución</summary>' + (e.p ? "<p>" + mat(e.p) + "</p>" : "") + (e.a && e.a.some(function(a){ return a[1]; }) ? lista(e.a, 1, "r-so", e.sc || e.c || 3) : "") + (e.s ? '<div class="r-una">' + mat(e.s) + "</div>" : "") + "</details>" + teoria(e.th) + "</article>"; }).join("") + "</section>"; }).join(""); },
pon: function(D){ REL.datos = D; if(typeof document === "undefined") return; var r = document.getElementById("relacion"); r.innerHTML = REL.html(D);
  function pinta(){ if(window.Mates) Mates.formulas(r); if(location.hash){ var o = document.getElementById(location.hash.slice(1)); if(o) o.scrollIntoView(); } }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", pinta); else pinta();
  var b = document.getElementById("todas"); b.addEventListener("click", function(){ var S = [].slice.call(r.querySelectorAll(".r-sol")), abre = S.some(function(d){ return !d.open; }); S.forEach(function(d){ d.open = abre; }); b.textContent = abre ? "Cerrar todas las soluciones" : "Abrir todas las soluciones"; });
  document.getElementById("indice").innerHTML = D.bloques.map(function(x, i){ return '<a href="#b' + (i + 1) + '">' + x.t + "</a>"; }).join("");
}};
})();
