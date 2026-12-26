/* Lleva a la carpeta de fichas (tema-clase.js) los temas cuyos ejercicios están en contenido/apN.js.
   Orden en la página: info.js, este archivo, carpeta.js, contenido/apN.js, TEMA.monta() y tema-clase.js.
   carpeta.js: window.CARPETA = {1: [ficha, …], 2: …}, con ficha = {t, h, g, d, en}
     t, h, g  título, texto y dibujo de la ficha
     d        ejercicios que lleva detrás: L2 = los ejemplos de la lámina 2 de contenido/ap1.js · C4 = la pregunta corta de la
              lámina 4 · T3 = la tarea 3 · D1 = el ejercicio con dibujos 1
              E2 = el ejercicio de clase 2, que pasa detrás de la ficha · X1 = el ejercicio 1 escrito en la propia ficha (x)
     en       {L1: "enunciado"} cuando el del ejemplo no se entiende solo
     Una ficha puede juntar varios contenidos: 6.2:T3 = la tarea 3 de ap6.2 · A:C4.1 = la primera pregunta corta de la lámina 4
     de la autoevaluación · L2.1 = solo el primer ejemplo de la lámina 2.
   window.CLAVES = {1: ["…"]}: lo importante de cada ejercicio de clase, al final de sus pasos.
   window.AL_TRABAJO = ["3:L7"]: láminas para consultar que van con el trabajo en grupo.
   window.JUNTA = {6: ["6.1", "6.2"]}: esos contenidos van en un solo apartado, uno detrás de otro.
   Las secciones: "R" batería, "★" retos, "SA" trabajo (sus láminas pasan a ser hojas), "C2" modelo de control (solo profesora).
   Los de clase conservan su número (los enlaces del papel apuntan a él); los de dibujos que no van detrás siguen a continuación. */
(function(){
"use strict";
var T = window.TEMA, info = T.info, AP = [];
T.registrar = function(a){ AP.push(limpio(a)); };
/* los contenidos antiguos llevan emojis en los rótulos: aquí no se escriben (salvo los del semáforo y los terrones del trabajo) */
var EMO = /(?![🟢🟡🔴🧊])[\u{1F300}-\u{1FAFF}\u2600-\u26FF\u2702-\u2712\u2728\u2795-\u2797\u23F0-\u23F3\u{1F1E6}-\u{1F1FF}]\uFE0F?\u200D?|\uFE0F|\u20E3/gu;
function limpio(x){ if(typeof x === "string") return x.replace(EMO, "").replace(/^ +/, ""); if(Array.isArray(x)) return x.map(limpio); if(x && typeof x === "object"){ var r = {}; for(var k in x) r[k] = k === "num" ? x[k] : limpio(x[k]); return r; } return x; }
/* una lámina entera, escrita en la hoja */
function hoja(x){ if(!x) return ""; if(typeof x === "string") return "<p>" + x + "</p>"; if(Array.isArray(x)) return x.map(hoja).join("");
  return x.html ? x.html : x.formula ? "$$" + x.formula + "$$" : x.lista ? "<ul>" + x.lista.map(function(l){ return "<li>" + l + "</li>"; }).join("") + "</ul>" : x.cols ? '<div class="tc-par">' + x.cols.map(function(c){ return "<div>" + hoja(c) + "</div>"; }).join("") + "</div>"
    : x.ej ? '<div class="tc-ej">' + (x.ej.enun ? "<p>" + x.ej.enun + "</p>" : "") + pasos(x.ej).map(function(q){ return "<p>" + q + "</p>"; }).join("") + "</div>"
    : x.estudio ? '<div class="solo-profe">' + hoja(x.estudio) + "</div>"
    : ["def", "prop", "nota", "aviso", "truco", "p"].map(function(k){ return x[k] ? hoja(x[k]) : ""; }).join(""); }
function junta(L){ var r = []; (function mira(x){ if(!x) return; if(Array.isArray(x)) x.forEach(mira); else if(typeof x === "object"){ if(x.ej && (x.ej.pasos || []).length) r.push(x.ej); if(x.cols) mira(x.cols); } })(L); return r; }
/* un resultado que solo repite el final de los pasos no se escribe otra vez */
function sobra(r, pasos){ function limpia(s){ return String(s).replace(/<[^>]+>|&nbsp;|[\s.;]|\\;/g, ""); }
  var t = limpia(r), p = limpia(pasos.join("")); return !/[a-záéíóúñ]{4,}/i.test(t.replace(/\$[^$]*\$/g, "")) && t.split(/[a-f]\)/).every(function(x){ return p.indexOf(x.replace(/^\$|\$$/g, "")) >= 0; }); }
function pasos(e){ var p = (e.pasos || []).slice(); if(e.res && !sobra(e.res, p)) p.push('<span class="tc-res">' + e.res + "</span>"); if(e.dicho) p.push(e.dicho); if(e.clave) p.push('<p class="tc-ojo">' + e.clave + "</p>"); return p; }
/* a), b), c)…: cada uno sin partirse */
function op(h){ return h.replace(/(<b>[a-h]\)<\/b>)\s*([\s\S]*?)\s*(?:\$\\;?\\?q?quad\$\s*)?(?=<br>|<b>[a-h]\)<\/b>|$)/g, '<span class="tc-op">$1 $2</span><span class="tc-dos">      </span>').replace(/\$\\q?quad\$/g, " "); }
function enun(e){ return op(enun0(e)); }
function enun0(e){ return !e.enun ? e.etq : /^\s*(\$[^$]*\$\s*)+$/.test(e.enun) ? (/=/.test(e.enun) ? "Resuelve: " : "Calcula: ") + e.enun : e.enun; }
function ej(e, en, t){ return {t: t || "", en: en ? op(en) : enun(e), p: pasos(e)}; }
function corta(c){ var ok = c.opciones ? c.opciones[c.ok] : null;
  return {t: "", en: op(c.q + (c.opciones ? "<br>" + c.opciones.map(function(o, i){ return "<b>" + "abcd"[i] + ")</b> " + o; }).join(" ") : "")), p: [c.pista, c.explic, '<span class="tc-res">' + (ok ? "abcd"[c.ok] + ") " + ok : String(c.sol).replace(".", ",") + (c.unidad ? " " + c.unidad : "")) + "</span>"].filter(Boolean)}; }
T.monta = function(){
  var C = window.CARPETA, J = window.JUNTA || {}, hechos = {};
  function ap(n){ return AP.filter(function(a){ return String(a.num) === String(n); })[0]; }
  function falta(t){ (window.ERRORES = window.ERRORES || []).push(t); }
  if(window.CLAVES) AP.forEach(function(a){ (CLAVES[a.num] || []).forEach(function(c, i){ if(a.clase[i]) a.clase[i].dicho = c; }); });
  T.curso = info.curso; T.pagina = info.cursoUrl; T.tema = info.tema; T.num = info.num; T.dir = location.pathname.split("/").slice(-3, -1);
  /* un apartado: fuentes = los contenidos que junta */
  function apartado(titulo, F, fuentes){
    var E = [], tareas = [], detras = [], usados = {}, base = {}, nt = 0, movido = {}, era = [];
    fuentes.forEach(function(a){ base[a.num] = nt; nt += (a.casa || []).length; });
    var fichas = F.map(function(f, k){ detras[k] = [];
      (f.d ? f.d.split(" ") : []).forEach(function(o){ var m = /^(?:(.+):)?([LCTDEX])(\d+)(?:\.(\d+))?$/.exec(o), a = m && m[1] ? ap(m[1]) : fuentes[0], n = m && +m[3], q = m && m[2], L = [];
        if(!a || hechos[a.num + o.replace(/.*:/, "")] && q !== "X") return falta("Repetido o mal: " + titulo + " " + o); hechos[a.num + o.replace(/.*:/, "")] = 1;
        var l = /[LC]/.test(q) ? a.laminas[n] : null; if(l === undefined) return falta("Sin lámina: " + titulo + " " + o);
        if(q === "L") L = junta(l.cuerpo).map(function(e, i){ return ej(e, f.en && (f.en[o + "." + (i + 1)] || !i && f.en[o] || m[4] == i + 1 && f.en[o])); });
        else if(q === "C") L = cortas(l.cuerpo).map(function(c){ return corta(f.en && f.en[o] ? Object.assign({}, c, {q: f.en[o]}) : c); });
        else if(q === "T") L = a.casa[n - 1] ? [ej(a.casa[n - 1])] : [];
        else if(q === "D"){ L = [ej(a.dibujos[n - 1], "", a.dibujos[n - 1].t)]; usados[a.num + "." + n] = 1; }
        else if(q === "E"){ L = a.clase[n - 1] ? [ej(a.clase[n - 1])] : []; movido[a.num + "." + n] = 1; }
        else if(q === "X") L = f.x && f.x[n - 1] ? [ej(f.x[n - 1])] : [];
        if(m[4]) L = L.slice(m[4] - 1, m[4]);
        if(!L.length) falta("Sin ejercicio: " + titulo + " " + o);
        L.forEach(function(e){ E.push(e); detras[k].push(E.length); if(q === "T") tareas[base[a.num] + n - 1] = E.length; if(q === "E") era[n] = ["ejercicio", E.length]; }); });
      return {t: f.t, h: f.h, g: f.g}; });
    for(var i = 0; i < nt; i++) if(!tareas[i]) falta("Tarea sin ficha: " + titulo + " T" + (i + 1));
    var clase = [], nc = 0; fuentes.forEach(function(a){ clase = clase.concat((a.clase || []).filter(function(_, i){ if(movido[a.num + "." + (i + 1)]) return false; era[i + 1] = ["corregir", ++nc]; return true; }).concat((a.dibujos || []).filter(function(_, i){ return !usados[a.num + "." + (i + 1)]; })).map(resuelto)); });
    return {t: titulo, d: "", fichas: fichas, ejercicios: E, detras: detras, tareas: tareas, clase: clase, era: Object.keys(movido).length ? era : null}; }
  T.apartados = Object.keys(C).filter(function(k){ return +k; }).sort(function(a, b){ return a - b; }).map(function(k){ var F = (J[k] || [k]).map(ap), A = apartado((window.TITULOS || {})[k] || F[0].titulo, C[k], F); A.juegos = window.RETOS ? +k : 0; return A; });
  if(ap("R")) T.apartados.push({t: "Repaso para el control", d: "", fichas: [], ejercicios: [], clase: ap("R").casa.map(resuelto), bateria: true});
  if(ap("★") && C.retos) T.apartados.push(apartado("Retos", C.retos, [ap("★")]));
  if(ap("SA")) T.apartados.push({t: "Trabajo en grupo", d: "", fichas: ap("SA").laminas.slice(1).concat((window.AL_TRABAJO || []).map(function(o){ o = o.split(":L"); return ap(o[0]).laminas[o[1]]; })).map(function(l){ return {t: l.titulo, h: '<div class="tc-trabajo">' + hoja(l.cuerpo) + "</div>"}; }), ejercicios: [], detras: [], clase: []});
  if(ap("C2")) T.apartados.push({t: "Modelo de control", d: "", fichas: [], ejercicios: [], clase: ap("C2").clase.map(resuelto), profe: true});
  T.videos = []; AP.forEach(function(a){ (a.videos || []).forEach(function(v){ if(!T.videos.some(function(w){ return w[1] === v.url; })) T.videos.push([v.t, v.url]); }); });
};
function resuelto(e){ return [enun(e), pasos(e)]; }
function cortas(L){ var r = []; (function mira(x){ if(!x || typeof x !== "object") return; if(Array.isArray(x)) return x.forEach(mira); if(x.comp) r.push(x.comp); else for(var k in x) mira(x[k]); })(L); return r; }
})();
