/* ==========================================================================
   pl-fichas.js — Programación lineal: los ejercicios de la PAU en la pizarra
   · window.PLPiz.abrir(n, lista): abre el ejercicio n en la pizarra (pizarra-clase.js), con la solución
     entera a la derecha, a pantalla completa o quitada; lista = números para «anterior» y «siguiente».
   · <div class="ppau" data-n="38 45 62" data-tipo="5"></div>: botones de los ejercicios resueltos,
     detrás de su ficha; con data-tipo, enlace a todos los de ese problema tipo.
   · <div class="ppau" data-mas="7 8 9"></div>: «Más problemas de selectividad» de esos tipos, sin resolver aquí.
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
  d.innerHTML = e.b + (!SOL[e.n] && e.u ? `<p><a href="${esc(e.u)}" target="_blank" rel="noopener">Solución de otro profe</a></p>` : "");
  if(window.Mates) Mates.formulas(d); return d.outerHTML;
}
function abrir(n, lista){
  const e = POR.get(n), piz = window.TEMA && TEMA.pizarra; if(!e || !piz) return;
  const l = lista && lista.includes(n) ? lista : [n], i = l.indexOf(n), a = l[i - 1], s = l[i + 1];
  piz.abrir({id: "pl" + n, tit: esc(e.s), enun: enunciado(e), sol: SOL[n] ? solucion(n) : "", entera: true,
    ant: a && (() => abrir(a, l)), sig: s && (() => abrir(s, l))});
}
window.PLPiz = {abrir};

/* botones de los ejercicios: Andalucía primero, lo más reciente delante */
const CONV = {ORD:"ordinaria", EXT:"extraordinaria", MOD:"modelo", R1:"reserva 1", R2:"reserva 2", R3:"reserva 3", R4:"reserva 4", RES:"reserva"};
const SUPL = {R1:"ord. supl. 1", R2:"ord. supl. 2", R3:"ext. supl. 1", R4:"ext. supl. 2"};
const conv = e => (e.c === "Andalucía" && e.y >= 2024 && SUPL[e.v]) || CONV[e.v] || "";
const orden = xs => xs.slice().sort((a, b) => (b.c === "Andalucía") - (a.c === "Andalucía") || b.y - a.y || a.n - b.n);
const boton = (e, k) => `<button type="button" class="tpau-abre tpau-nb ${e.c === "Andalucía" ? "p0" : "p3"}" data-abre="${e.n}" title="${esc(e.T.map(t => TIP[t][0]).join(" · "))}"><b>${k + 1}</b><span>${esc(e.c)} ${e.y}${conv(e) ? `<small> ${conv(e)}</small>` : ""}</span></button>`;
const fila = xs => `<div class="tpau-fila tpau-f-clase" data-lista="${xs.map(e => e.n).join(" ")}">${xs.map(boton).join("")}</div>`;
document.querySelectorAll(".ppau[data-n], .ppau[data-mas]").forEach(d => {
  if(d.dataset.mas){
    const T = numeros(d.dataset.mas), xs = orden(EX.filter(e => !SOL[e.n] && e.T.some(t => T.includes(t)))), and = xs.filter(e => e.c === "Andalucía");
    const pon = and.length >= 12 ? and : xs.slice(0, 24);
    d.innerHTML = (pon.length ? fila(pon) : "") + `<p class="pl-todos"><a href="selectividad.html#${T.length === 1 ? "t" + T[0] : "lista"}">Todos los ejercicios, en la lista con filtros</a></p>`;
    return;
  }
  const t = +d.dataset.tipo, xs = orden(numeros(d.dataset.n).map(n => POR.get(n)).filter(Boolean));
  d.innerHTML = fila(xs) + (t && TIP[t] ? `<p class="pl-todos"><a href="selectividad.html#t${t}">Todos los de este tipo (${EX.filter(e => e.T.includes(t)).length})</a></p>` : "");
});
document.addEventListener("click", ev => {
  const b = ev.target.closest("[data-abre]"); if(!b) return;
  const f = b.closest("[data-lista]"); abrir(+b.dataset.abre, f ? numeros(f.dataset.lista) : null);
});

if(window.PLdrawSol){
  document.querySelectorAll("svg[data-pl]").forEach(s => { const p = (SOL[+s.dataset.pl] || []).find(x => x.plot); if(p) PLdrawSol(s, p.plot); });
  document.querySelectorAll("svg[data-plj]").forEach(s => PLdrawSol(s, JSON.parse(s.dataset.plj)));
}
})();
