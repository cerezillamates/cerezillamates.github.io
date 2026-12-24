/* Lleva a la carpeta de fichas (tema-clase.js) los temas cuyos ejercicios están en contenido/apN.js.
   Orden en la página: info.js, este archivo, carpeta.js, contenido/apN.js, TEMA.monta() y tema-clase.js.
   carpeta.js: window.CARPETA = {1: [ficha, …], 2: …}, con ficha = {t, h, g, d, en}
     t, h, g  título, texto y dibujo de la ficha
     d        ejercicios que lleva detrás: L2 = los ejemplos de la lámina 2 de contenido/ap1.js · C4 = la pregunta corta de la
              lámina 4 · T3 = la tarea 3 · D1 = el ejercicio con dibujos 1
     en       {L1: "enunciado"} cuando el del ejemplo no se entiende solo
   Los de clase conservan su número (los enlaces del papel apuntan a él); los de dibujos que no van detrás siguen a continuación. */
(function(){
"use strict";
var T = window.TEMA, info = T.info, AP = [];
T.registrar = function(a){ AP.push(a); };
function junta(L){ var r = []; (function mira(x){ if(!x) return; if(Array.isArray(x)) x.forEach(mira); else if(typeof x === "object"){ if(x.ej && (x.ej.pasos || []).length) r.push(x.ej); if(x.cols) mira(x.cols); } })(L); return r; }
/* un resultado que solo repite el final de los pasos no se escribe otra vez */
function sobra(r, pasos){ function limpia(s){ return String(s).replace(/<[^>]+>|&nbsp;|[\s.;]|\\;/g, ""); }
  var t = limpia(r), p = limpia(pasos.join("")); return !/[a-záéíóúñ]{4,}/i.test(t.replace(/\$[^$]*\$/g, "")) && t.split(/[a-f]\)/).every(function(x){ return p.indexOf(x.replace(/^\$|\$$/g, "")) >= 0; }); }
function pasos(e){ var p = (e.pasos || []).slice(); if(e.res && !sobra(e.res, p)) p.push('<span class="tc-res">' + e.res + "</span>"); if(e.clave) p.push('<p class="tc-ojo">' + e.clave + "</p>"); return p; }
/* a), b), c)…: cada uno sin partirse */
function op(h){ return h.replace(/(<b>[a-h]\)<\/b>)\s*([\s\S]*?)\s*(?:\$\\;?\\?q?quad\$\s*)?(?=<br>|<b>[a-h]\)<\/b>|$)/g, '<span class="tc-op">$1 $2</span>').replace(/\$\\q?quad\$/g, " "); }
function enun(e){ return op(enun0(e)); }
function enun0(e){ return !e.enun ? e.etq : /^\s*(\$[^$]*\$\s*)+$/.test(e.enun) ? (/=/.test(e.enun) ? "Resuelve: " : "Calcula: ") + e.enun : e.enun; }
function ej(e, en, t){ return {t: t || "", en: en ? op(en) : enun(e), p: pasos(e)}; }
function corta(c){ var ok = c.opciones ? c.opciones[c.ok] : null;
  return {t: "", en: op(c.q + (c.opciones ? "<br>" + c.opciones.map(function(o, i){ return "<b>" + "abcd"[i] + ")</b> " + o; }).join(" ") : "")), p: [c.pista, c.explic, '<span class="tc-res">' + (ok ? "abcd"[c.ok] + ") " + ok : String(c.sol).replace(".", ",") + (c.unidad ? " " + c.unidad : "")) + "</span>"].filter(Boolean)}; }
T.monta = function(){
  var C = window.CARPETA, bat = AP.filter(function(a){ return a.num === "R"; })[0];
  T.curso = info.curso; T.pagina = info.cursoUrl; T.tema = info.tema; T.num = info.num; T.dir = location.pathname.split("/").slice(-3, -1);
  T.apartados = AP.filter(function(a){ return a.num !== "R"; }).map(function(a){
    var E = [], tareas = [], detras = [], usados = {};
    var fichas = C[a.num].map(function(f, k){ detras[k] = [];
      f.d.split(" ").forEach(function(o){ var n = +o.slice(1), q = o[0], L = [];
        if(q === "L") L = junta(a.laminas[n].cuerpo).map(function(e, i){ return ej(e, f.en && (f.en[o + "." + (i + 1)] || !i && f.en[o])); });
        else if(q === "C") a.laminas[n].cuerpo.forEach(function(x){ if(x.comp) L.push(corta(f.en && f.en[o] ? Object.assign({}, x.comp, {q: f.en[o]}) : x.comp)); });
        else if(q === "T") L = [ej(a.casa[n - 1])];
        else if(q === "D"){ L = [ej(a.dibujos[n - 1], "", a.dibujos[n - 1].t)]; usados[n] = 1; }
        if(!L.length) (window.ERRORES = window.ERRORES || []).push("Sin ejercicio: " + a.num + " " + o);
        L.forEach(function(e){ E.push(e); detras[k].push(E.length); if(q === "T") tareas[n - 1] = E.length; }); });
      return {t: f.t, h: f.h, g: f.g}; });
    var clase = (a.clase || []).concat((a.dibujos || []).filter(function(_, i){ return !usados[i + 1]; })).map(function(e){ return [enun(e), pasos(e)]; });
    (a.casa || []).forEach(function(_, i){ if(!tareas[i]) (window.ERRORES = window.ERRORES || []).push("Tarea sin ficha: " + a.num + " T" + (i + 1)); });
    return {t: a.titulo, d: "", fichas: fichas, ejercicios: E, detras: detras, tareas: tareas, clase: clase, juegos: window.RETOS ? a.num : 0}; });
  if(bat) T.apartados.push({t: "Batería para el examen", d: "", fichas: [], ejercicios: [], clase: bat.casa.map(function(e){ return [enun(e), pasos(e)]; }), bateria: true});
};
})();
