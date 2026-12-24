/* ==========================================================================
   pl-fichas.js — Programación lineal: los ejercicios de la PAU en la pizarra
   · window.PLPiz.abrir(n, lista): abre el ejercicio n en la pizarra (pizarra-clase.js), con la solución
     entera a la derecha, a pantalla completa o quitada; lista = números para «anterior» y «siguiente».
   · <div class="ppau" data-n="38 45 62" data-tipo="5"></div>: los ejercicios resueltos, con su enunciado,
     detrás de su ficha; con data-tipo, después los demás de ese problema tipo.
   · <div class="ppau" data-mas="7 8 9"></div>: «Más problemas de selectividad» de esos tipos que no salen ya en una ficha.
   · <svg class="plot" data-pl="38"></svg>: la región factible de la solución de ese ejercicio.
     <svg class="plot" data-plj='{…}'></svg>: la misma gráfica con otros datos.
   Usa window.PAUPL (pau/datos.js) y window.PLdrawSol (pl-graf.js). Va antes de fichas.js.
   ========================================================================== */
(function(){
"use strict";
if(!window.PAUPL) return;
const {tipos:TIP, ex:EX, sol:SOL} = window.PAUPL, POR = new Map(EX.map(e => [e.n, e]));
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const numeros = s => (s || "").split(/\s+/).filter(Boolean).map(Number);

/* la gráfica ya dibujada, en texto, para que vaya dentro de la solución */
function grafica(plot){
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 400 330"); svg.setAttribute("class", "plot solplot"); svg.setAttribute("role", "img"); svg.setAttribute("aria-label", "Región factible");
  window.PLdrawSol(svg, plot); return svg.outerHTML;
}
const solucion = n => `<div class="pl pl-piz paso oculto">${SOL[n].map(s => `<section class="solstep"><h4>${esc(s.t)}</h4>${s.h}${s.plot && window.PLdrawSol ? grafica(s.plot) : ""}</section>`).join("")}</div>`;
/* enunciado: con $…$ hay que componer las fórmulas */
function enunciado(e){
  const d = document.createElement("div"); d.className = "pl pl-enun";
  d.innerHTML = sinCabeza(e.b) + (!SOL[e.n] && e.u ? `<p><a href="${esc(e.u)}" target="_blank" rel="noopener">Solución de otro profe</a></p>` : "");
  if(window.Mates) Mates.formulas(d); return d.outerHTML;
}
function abrir(n, lista){
  const e = POR.get(n), piz = window.TEMA && TEMA.pizarra; if(!e || !piz) return;
  const l = lista && lista.includes(n) ? lista : [n], i = l.indexOf(n), a = l[i - 1], s = l[i + 1];
  piz.abrir({id: "pl" + n, tit: esc(e.s), enun: enunciado(e), sol: SOL[n] ? solucion(n) : "", entera: true,
    ant: a && (() => abrir(a, l)), sig: s && (() => abrir(s, l))});
}
window.PLPiz = {abrir};

/* detrás de cada ficha, todos sus ejercicios con el enunciado entero (como en Análisis: .tpau-enus, en estilo.css);
   al pinchar uno se abre en la pizarra. Andalucía primero, lo más reciente delante */
const orden = xs => xs.slice().sort((a, b) => (b.c === "Andalucía") - (a.c === "Andalucía") || b.y - a.y || a.n - b.n);
/* el enunciado sin «Bloque A. Ejercicio 2.» delante: el título ya dice de dónde es */
const CABEZA = /^\s*(?:(?:(?:bloques?|opci[oó]n?(?: de examen)?|secci[oó]n|parte|prueba|propuesta|apartado|problema|pregunta|ejercicio|cuesti[oó]n)\s*(?:n[ºo°]\s*)?(?:[A-E]\+[A-E]|[A-E]?\d+[A-E]?|[A-E])(?![\wáéíóú])|\(\s*serie\s*\d+\s*\)|\(bloques [A-E+]+\)|\(n[uú]meros y [aá]lgebra\)|[aá]lgebra\.|(?:\d+[A-E]?|[A-EP]\.?\d+)\s*(?=[.\-)])|[A-E] \d(?=\s*\[)|[A-E]\.(?=\s+\S)|—|\[\d puntos\]\.(?=\s*opci))[\s.:\-)]*)+/i;
function sinCabeza(html){
  const d = document.createElement("div"); d.innerHTML = html;
  const m = CABEZA.exec(d.textContent); if(!m || m[0].length >= d.textContent.length) return html;
  let k = m[0].length; const w = document.createTreeWalker(d, NodeFilter.SHOW_TEXT);
  for(let t; k > 0 && (t = w.nextNode());){ const q = Math.min(k, t.data.length); t.data = t.data.slice(q); k -= q; }
  d.querySelectorAll("p").forEach(p => { if(!p.textContent.trim() && !p.children.length) p.remove(); });
  return d.innerHTML;
}
const tarjeta = (e, k) => `<li class="tpau-enu tpau-nb" data-abre="${e.n}" tabindex="0" role="button" title="Abrir en la pizarra">
  <p class="tpau-enu-cab"><b class="tpau-enu-n">${k + 1}</b> ${esc(e.s)}</p><div class="tpau-enu-b pl">${sinCabeza(e.b)}</div></li>`;
const lista = (xs, desde) => `<ol class="tpau-enus" start="${desde + 1}" data-lista="${xs.map(e => e.n).join(" ")}">${xs.map((e, k) => tarjeta(e, desde + k)).join("")}</ol>`;
/* los que no están resueltos aquí: Andalucía a la vista; si hay muchos, los de otras comunidades se abren al pinchar */
function mas(xs, desde){
  const and = xs.filter(e => e.c === "Andalucía"), otras = xs.filter(e => e.c !== "Andalucía");
  if(xs.length <= 24 || !and.length) return lista(xs, desde);
  return lista(and, desde) + `<details class="pl-otras" data-desde="${desde + and.length}" data-n="${otras.map(e => e.n).join(" ")}"><summary>Otras comunidades (${otras.length})</summary></details>`;
}
document.addEventListener("toggle", ev => { const d = ev.target; if(!d.matches || !d.matches(".pl-otras") || !d.open || d.dataset.hecho) return;
  d.dataset.hecho = 1; d.insertAdjacentHTML("beforeend", lista(numeros(d.dataset.n).map(n => POR.get(n)), +d.dataset.desde)); if(window.Mates) Mates.formulas(d); }, true);
/* cada ejercicio sin resolver sale una vez por página: en la primera ficha de su tipo y, si no tiene ficha, en «Más problemas» */
const puestos = new Set();
document.querySelectorAll(".ppau[data-n]").forEach(d => {
  const t = +d.dataset.tipo, xs = orden(numeros(d.dataset.n).map(n => POR.get(n)).filter(Boolean));
  const mios = t ? orden(EX.filter(e => !SOL[e.n] && e.T.includes(t) && !puestos.has(e.n))) : [];
  mios.forEach(e => puestos.add(e.n));
  d.innerHTML = lista(xs, 0) + (mios.length ? `<h5 class="tpau-enus-t">Para practicar más</h5>${mas(mios, xs.length)}` : "");
});
document.querySelectorAll(".ppau[data-mas]").forEach(d => {
  const T = numeros(d.dataset.mas), xs = orden(EX.filter(e => !SOL[e.n] && !puestos.has(e.n) && e.T.some(t => T.includes(t)))), sec = d.closest("section");
  if(!xs.length && sec){ sec.remove(); return; }
  d.innerHTML = mas(xs, 0) + `<p class="pl-todos"><a href="selectividad.html#${T.length === 1 ? "t" + T[0] : "lista"}">Lista con filtros</a></p>`;
});
const abreDe = b => { const f = b.closest("[data-lista]"); abrir(+b.dataset.abre, f ? numeros(f.dataset.lista) : null); };
document.addEventListener("click", ev => {
  const b = ev.target.closest("[data-abre]"); if(b && !ev.target.closest("a")) abreDe(b);
  /* al volver a la teoría, la ficha se ajusta otra vez a la pantalla */
  if(ev.target.closest(".voltea")) window.dispatchEvent(new Event("resize"));
});
document.addEventListener("keydown", ev => { if((ev.key === "Enter" || ev.key === " ") && ev.target.matches && ev.target.matches("li[data-abre]")){ ev.preventDefault(); abreDe(ev.target); } });

if(window.PLdrawSol){
  document.querySelectorAll("svg[data-pl]").forEach(s => { const p = (SOL[+s.dataset.pl] || []).find(x => x.plot); if(p) PLdrawSol(s, p.plot); });
  document.querySelectorAll("svg[data-plj]").forEach(s => PLdrawSol(s, JSON.parse(s.dataset.plj)));
}
})();
