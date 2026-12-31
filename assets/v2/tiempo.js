/* Tiempo máximo de cada ejercicio y su reloj, que solo corre si se pulsa.
   TIEMPO.pau(html, comunidad)  minutos de un ejercicio de la PAU. El examen son 90 minutos para 10 puntos: 9 minutos por punto.
                                Si en esta página solo se hace una parte (.tpau-aqui), cuenta solo esa parte.
   TIEMPO.eso(enunciado, pasos) minutos de un ejercicio de ESO o de 1.º de Bachillerato, según lo que hay que escribir.
   TIEMPO.pon(min)              «9 min», para el enunciado · TIEMPO.boton(min) el reloj · TIEMPO.para() lo para (al ver la solución)
   Sin ?. ni ?? para que funcione en el navegador antiguo de las pizarras digitales. */
(function(){
"use strict";
var ENTERO = 2.5, st = document.createElement("style");
st.textContent = ".t-min{font:600 .78rem/1.4 var(--f-t,var(--f-texto,inherit));color:#5a6478;white-space:nowrap}" +
  ".tc-texto .t-min{float:right;margin:.25em 0 0 .8em}.tpau-enu-cab .t-min{margin-left:.35em}" +
  "button.t-reloj.t-reloj{font:700 1.15rem/1 var(--f-titulo,inherit);font-variant-numeric:tabular-nums;color:#1b2430;background:#fff;border:1px solid #c5cbd8;border-radius:8px;padding:.4em .6em;min-width:4.6em;white-space:nowrap;cursor:pointer}" +
  "button.t-reloj.t-reloj.corre{border-color:#1c3dc2;color:#1c3dc2}button.t-reloj.t-reloj.fuera{border-color:#c81e25;color:#c81e25}.piz-tira .t-reloj{margin-left:auto}" +
  "@media print{.t-reloj,.t-min{display:none}}";
document.head.appendChild(st);

/* «(1,5 puntos)», «[hasta 3 puntos]», «(1 pt)», «Puntuación máxima: 2 puntos». Un \\[8pt] de una fórmula no cuenta */
function puntos(t){ var r = [], m, x = /(?:[(\[][^()\[\]]{0,30}?|(?:puntuaci|calificaci)[^.()\[\]]{0,30}?)(\d+(?:[.,'’]\d+)?)\s*(?:puntos?|ptos?|pts?|p)(?![a-záéíóúñ])/gi;
  t = t.replace(/\\\\\s*\[[^\]]*\]/g, " "); while((m = x.exec(t))) r.push(+m[1].replace(/[,'’]/, "."));
  var s = suma(r); if(r.length > 2 && Math.abs(s - 2 * r[0]) < .02) r.shift();   /* delante, el total del ejercicio */
  return r; }
function suma(r){ return r.reduce(function(a, b){ return a + b; }, 0); }
function partes(t){ return (t.match(/(?:^|[\s.:;?])(?:[a-f]|[A-F]|i{1,3}|iv)\)\s/g) || []).length; }
function pau(html, c){
  var d = document.createElement("template"); d.innerHTML = html; d = d.content;
  [].forEach.call(d.querySelectorAll(".tpau-donde"), function(x){ x.remove(); });
  [].forEach.call(d.querySelectorAll("p,li,div,br"), function(x){ x.appendChild(document.createTextNode(" ")); });
  var t = d.textContent.replace(/\s+/g, " "), r = puntos(t), n = suma(r), todo;
  if(n < 1.5 && r.length < partes(t)) n = 0;   /* solo lleva puntos algún apartado */
  todo = n;
  if(!n) todo = partes(t) < 2 && t.length < 140 && t.trim() ? 1 : c === "Madrid" ? 2 : ENTERO;
  else if(n > 4.5) todo = ENTERO;   /* comunidades que puntúan cada ejercicio sobre 10 */
  var aqui = [].map.call(d.querySelectorAll(".tpau-aqui"), function(x){ return x.textContent; }).join(" ") ||
    [].map.call(d.querySelectorAll("mark"), function(x){ return x.closest("p") ? x.closest("p").textContent : ""; }).join(" ");
  if(aqui){ var a = suma(puntos(aqui)); todo *= Math.min(1, n && a ? a / n : Math.max(1, partes(" " + aqui)) / Math.max(1, partes(t))); }
  return Math.max(5, Math.ceil(todo * 9 - .01));
}
function eso(en, pasos){
  var s = String(en), q = pasos.join("").replace(/<[^>]+>|&nbsp;/g, ""), llano = s.replace(/<[^>]+>/g, " ").replace(/\$[^$]*\$/g, " x "),
    n = (s.match(/<b>[a-h]\)<\/b>/g) || []).length, m = 1 + q.length / 60;
  if(n > 1) m += .7 * (n - 1);
  m += .5 * Math.min(4, (s.match(/\\d?frac/g) || []).length);
  if(/\\begin\{(aligned|cases)/.test(s)) m += 1.5;
  if(/gráficamente|representa|dibuja/i.test(llano)) m += 2;
  if(n < 2 && llano.split(/\s+/).length > 14) m += 2;   /* problema: hay que leerlo y plantearlo */
  if(/divide|ruffini/i.test(llano)) m = Math.max(m, 4);   /* la división va en un dibujo y no se cuenta en los pasos */
  return Math.max(2, Math.min(15, Math.round(m)));
}

var vivo = null;
function para(){ if(vivo){ clearInterval(vivo.id); vivo.b.classList.remove("corre"); vivo = null; } }
function boton(min){
  var b = document.createElement("button"), queda = min * 60; b.type = "button"; b.className = "t-reloj";
  function pinta(){ var v = Math.abs(queda); b.textContent = (queda < 0 ? "+" : "") + Math.floor(v / 60) + ":" + ("0" + v % 60).slice(-2); b.classList.toggle("fuera", queda < 0);
    b.title = vivo && vivo.b === b ? "Parar el reloj" : "Tiempo máximo: " + min + " minutos. Pulsa para poner en marcha el reloj"; b.setAttribute("aria-label", b.textContent + ". " + b.title); }
  b.onclick = function(ev){ ev.stopPropagation(); if(vivo && vivo.b === b){ para(); pinta(); return; }
    para(); var fin = Date.now() + queda * 1000; b.classList.add("corre");
    vivo = {b: b, id: setInterval(function(){ if(!b.getClientRects().length) return para(); var q = Math.ceil((fin - Date.now()) / 1000); if(q !== queda){ queda = q; pinta(); } }, 250)}; pinta(); };
  pinta(); return b;
}
window.TIEMPO = {pau: pau, eso: eso, boton: boton, para: para, pon: function(min){ return min ? '<small class="t-min" title="Tiempo máximo">' + min + " min</small>" : ""; }};
})();
