/* ==========================================================================
   pl-fichas.js — Programación lineal: los ejercicios de la PAU en la pizarra
   · window.PLPiz.abrir(n, lista): abre el ejercicio n en la pizarra (pizarra-clase.js), con la solución
     entera a la derecha, a pantalla completa o quitada; lista = números para «anterior» y «siguiente».
   · <div class="ppau" data-n="38 45 62" data-tipo="5"></div>: los ejercicios resueltos, con su enunciado,
     detrás de su ficha; con data-tipo, después otros de ese problema tipo.
   · #pau-lista (selectividad.html): todos los ejercicios de la PAU en hojas, con filtros. #e38 abre un ejercicio; #t7, los de un tipo.
   · <svg class="plot" data-pl="38"></svg>: la región factible de la solución de ese ejercicio.
     <svg class="plot" data-plj='{…}'></svg>: la misma gráfica con otros datos.
   Usa window.PAUPL (pau/datos.js) y window.PLdrawSol (pl-graf.js). Va antes de fichas.js.
   ========================================================================== */
(function(){
"use strict";
if(!window.PAUPL) return;
const {tipos:TIP, ex:EX, sol:SOL} = window.PAUPL, POR = new Map(EX.concat(window.PAUPL.propios || []).map(e => [e.n, e]));   // propios: no son de la PAU y no salen en la tabla de exámenes
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const numeros = s => (s || "").split(/\s+/).filter(Boolean).map(Number);

/* la gráfica ya dibujada, en texto, para que vaya dentro de la solución */
function grafica(plot){
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 400 330"); svg.setAttribute("class", "plot solplot"); svg.setAttribute("role", "img"); svg.setAttribute("aria-label", "Región factible");
  window.PLdrawSol(svg, plot); return svg.outerHTML;
}
const tiempo = e => window.TIEMPO ? TIEMPO.pau(e.b, e.c) : 0;
const compon = h => { if(!h.includes("$") || !window.Mates) return h; const d = document.createElement("div"); d.innerHTML = h; Mates.formulas(d); return d.innerHTML; };
const solucion = n => compon(`<div class="pl pl-piz paso oculto">${SOL[n].map(s => `<section class="solstep"><h4>${esc(s.t)}</h4>${s.h}${s.plot && window.PLdrawSol ? grafica(s.plot) : ""}</section>`).join("")}</div>`);
/* enunciado: con $…$ hay que componer las fórmulas */
function enunciado(e){
  const d = document.createElement("div"); d.className = "pl pl-enun";
  d.innerHTML = sinCabeza(e.b) + (!SOL[e.n] && e.u ? `<p><a href="${esc(e.u)}" target="_blank" rel="noopener">Solución de otro profe</a></p>` : "");
  if(window.Mates) Mates.formulas(d); return d.outerHTML;
}
function abrir(n, lista){
  const e = POR.get(n), piz = window.TEMA && TEMA.pizarra; if(!e || !piz) return;
  const l = lista && lista.includes(n) ? lista : [n], i = l.indexOf(n), a = l[i - 1], s = l[i + 1];
  piz.abrir({id: "pl" + n, tit: esc(e.s), min: tiempo(e), enun: enunciado(e), sol: SOL[n] ? solucion(n) : "", entera: true,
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
/* PAUPL.dif[n]: en qué se diferencia de los demás de su ficha */
const DIF = window.PAUPL.dif || {};
const tarjeta = (e, k) => `<li class="tpau-enu tpau-nb" data-abre="${e.n}" tabindex="0" role="button" title="Abrir en la pizarra">
  <p class="tpau-enu-cab"><b class="tpau-enu-n">${k + 1}</b> ${esc(e.s)}${window.TIEMPO ? " " + TIEMPO.pon(tiempo(e)) : ""}</p>${DIF[e.n] ? `<p class="tpau-dif">${esc(DIF[e.n])}</p>` : ""}${SOL[e.n] ? `<button type="button" class="tpau-versol">Ver la solución</button>` : ""}<div class="tpau-enu-b pl">${sinCabeza(e.b)}</div></li>`;
const lista = (xs, desde) => `<ol class="tpau-enus" start="${desde + 1}" data-lista="${xs.map(e => e.n).join(" ")}">${xs.map((e, k) => tarjeta(e, desde + k)).join("")}</ol>`;
/* detrás de cada ficha, los suyos y, si son menos de DETRAS, otros de su tipo que no salgan ya en la página;
   los demás, en «Todos los ejercicios de la PAU» */
const DETRAS = 12, puestos = new Set();
document.querySelectorAll(".ppau[data-n]").forEach(d => {
  /* data-asi: solo esos y en el orden en que están escritos, de menos a más difícil */
  const t = +d.dataset.tipo, ns = numeros(d.dataset.n).map(n => POR.get(n)).filter(Boolean), xs = d.hasAttribute("data-asi") ? ns : orden(ns);
  const mios = t && !d.hasAttribute("data-asi") ? orden(EX.filter(e => !e.arch && !xs.includes(e) && e.T.includes(t) && !puestos.has(e.n))) : [];
  const otros = mios.slice(0, Math.max(0, DETRAS - xs.length)); otros.forEach(e => puestos.add(e.n));
  d.innerHTML = lista(xs.concat(otros), 0) + (t && EX.filter(e => e.T.includes(t)).length > xs.length + otros.length ? `<p class="pl-todos"><a href="selectividad.html#t${t}">Todos los de este tipo</a></p>` : "");
});
const abreDe = b => { const f = b.closest("[data-lista]"); abrir(+b.dataset.abre, f ? numeros(f.dataset.lista) : null); };
/* simulacro, reto y control: cada apartado, con su solución dentro de un <template>, se abre en la pizarra */
/* con el primer apartado va también el contexto, que está delante, en la ficha */
const contexto = (li, i) => i ? "" : [...li.closest(".tarjeta-tipo").querySelectorAll(".pl-hoja > p")].filter(p => !/^\s*\S\)/.test(p.textContent)).map(p => p.outerHTML).join("");
function abreHoja(li){
  const l = [...li.parentNode.querySelectorAll("[data-piz]")], i = l.indexOf(li), a = l[i - 1], s = l[i + 1], piz = window.TEMA && TEMA.pizarra; if(!piz) return;
  const t = li.querySelector("template").content.cloneNode(true);
  t.querySelectorAll("svg[data-solplot]").forEach(x => { const g = document.createElement("div"); g.innerHTML = grafica(JSON.parse(x.dataset.solplot)); x.replaceWith(g.firstChild); });
  const d = document.createElement("div"); d.append(t);
  piz.abrir({id: li.id, tit: li.parentNode.dataset.enun, enun: contexto(li, i) + li.querySelector(".tpau-enu-b").innerHTML, sol: d.innerHTML, entera: true, ant: a && (() => abreHoja(a)), sig: s && (() => abreHoja(s))});
}
document.addEventListener("click", ev => {
  const z = ev.target.closest("[data-piz]"); if(z && !ev.target.closest("a")) abreHoja(z);
  const b = ev.target.closest("[data-abre]"); if(b && !ev.target.closest("a")) abreDe(b);
  if(ev.target.closest(".tpau-versol") && window.TEMA && TEMA.pizarra) TEMA.pizarra.solucion();
  /* al volver a la teoría, la ficha se ajusta otra vez a la pantalla */
  if(ev.target.closest(".voltea")) window.dispatchEvent(new Event("resize"));
});
document.addEventListener("keydown", ev => { if((ev.key === "Enter" || ev.key === " ") && ev.target.matches && ev.target.matches("li[data-abre]")){ ev.preventDefault(); abreDe(ev.target); }
  if((ev.key === "Enter" || ev.key === " ") && ev.target.matches && ev.target.matches("li[data-piz]")){ ev.preventDefault(); abreHoja(ev.target); } });

document.querySelectorAll("li[data-piz]").forEach(li => { const b = li.querySelector(".tpau-enu-b"); if(b) b.insertAdjacentHTML("beforebegin", `<button type="button" class="tpau-versol">Ver la solución</button>`); });

if(window.PLdrawSol){
  document.querySelectorAll("svg[data-pl]").forEach(s => { const p = (SOL[+s.dataset.pl] || []).find(x => x.plot); if(p) PLdrawSol(s, p.plot); });
  document.querySelectorAll("svg[data-plj]").forEach(s => PLdrawSol(s, JSON.parse(s.dataset.plj)));
}

/* los enlaces antiguos a #selectividad van a la página única, con el tipo ya elegido */
const TIPO = {plantear:1, optimo:1, region:2, vertices:2, "no-acotada":4, infinitas:5, enteras:6, puntos:7, recursos:10, cambios:13, nivel:16}[(location.pathname.split("/").pop() || "").replace(/\.html$/, "")];
if(TIPO && location.hash === "#selectividad"){ location.replace("selectividad.html#t" + TIPO); return; }

/* Todos los ejercicios de la PAU: tarjetas en hojas, con filtros. No se baja: se pasa de hoja */
const $ = s => document.querySelector(s), ul = $("#pau-lista");
if(!ul || !$("#pau-hn")) return;
const ENU = window.PAUPL.enun, ft = $("#f-t"), fe = $("#f-e"), fc = $("#f-c"), fy = $("#f-y"), fq = $("#f-q"), F = [ft, fe, fc, fy, fq];
const opts = (sel, uno, vals) => { sel.innerHTML = `<option value="">${uno}</option>` + vals.map(v => `<option value="${esc(v[0])}">${esc(v[1])}</option>`).join(""); };
const si = v => [v, v], llano = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
opts(ft, "Todos", Object.keys(TIP).map(t => [t, `${t}. ${TIP[t][0]}`]));
opts(fe, "Todos", Object.keys(ENU).map(k => [k, ENU[k][0]]));
opts(fc, "Todas", [...new Set(EX.map(e => e.c))].sort((a, b) => (b === "Andalucía") - (a === "Andalucía") || a.localeCompare(b, "es")).map(si));
opts(fy, "Todos", [...new Set(EX.map(e => e.y))].sort((a, b) => b - a).map(si));
const TXT = new Map(EX.map(e => [e.n, llano(`${e.n} ${e.s} ${e.T.map(t => TIP[t][0]).join(" ")} ${e.t.map(k => ENU[k][0]).join(" ")} ${e.b.replace(/<[^>]+>/g, " ")}`)]));
const cuando = e => (e.s.match(/(Ordinaria|Extraordinaria|Modelo|Reserva).*/) || [e.y])[0];
let XS = [], hoja = 0, por = 12;
const carta = e => { const t = +ft.value || e.T[0], otros = e.T.filter(x => x !== t).map(x => TIP[x][0]).join("; ");
  return `<li class="pau-carta" data-n="${e.n}" tabindex="0" role="button" aria-label="Abrir en la pizarra: ${esc(e.s)}">
  <b class="pc-c">${esc(e.c)}</b><span class="pc-y">${esc(cuando(e))}</span><span class="pc-t">${t}. ${esc(TIP[t][0])}</span><small class="pc-a">${esc(otros)}</small>${SOL[e.n] ? '<span class="pc-sol">resuelto</span>' : ""}</li>`; };
const caben = () => { const pap = ul.closest(".m-papel"), cols = Math.max(1, getComputedStyle(ul).gridTemplateColumns.split(" ").length);
  const alto = pap.clientHeight - (ul.getBoundingClientRect().top - pap.getBoundingClientRect().top + pap.scrollTop) - $(".pau-pasa").offsetHeight - 16;
  return cols * Math.max(1, Math.floor((alto + 12) / (innerWidth <= 760 ? 130 : 144))); };
const pinta = () => { $("#pau-cuenta").textContent = XS.length + (XS.length === 1 ? " ejercicio" : " ejercicios");
  if(!XS.length){ ul.innerHTML = '<li class="pau-vacio">Ningún ejercicio cumple todos los filtros.</li>'; $("#pau-hn").textContent = ""; $("#pau-hant").disabled = $("#pau-hsig").disabled = true; return; }
  ul.innerHTML = carta(XS[0]); por = caben(); const n = Math.ceil(XS.length / por); hoja = Math.min(Math.max(hoja, 0), n - 1);
  ul.innerHTML = XS.slice(hoja * por, (hoja + 1) * por).map(carta).join(""); $("#pau-hn").textContent = `hoja ${hoja + 1} de ${n}`;
  $("#pau-hant").disabled = hoja === 0; $("#pau-hsig").disabled = hoja >= n - 1; };
const filtra = () => { const ws = llano(fq.value.trim()).split(/\s+/).filter(Boolean);
  XS = EX.filter(e => (!ft.value || e.T.includes(+ft.value)) && (!fe.value || e.t.includes(fe.value)) && (!fc.value || e.c === fc.value) && (!fy.value || e.y == fy.value) && ws.every(w => TXT.get(e.n).includes(w)))
    .sort((a, b) => !!SOL[b.n] - !!SOL[a.n] || (b.c === "Andalucía") - (a.c === "Andalucía") || b.y - a.y || a.n - b.n);
  hoja = 0; pinta(); };
const pasa = d => { if(hoja + d < 0 || (hoja + d) * por >= XS.length) return; hoja += d; pinta(); };
[ft, fe, fc, fy].forEach(x => x.onchange = filtra); fq.oninput = filtra;
$("#pau-limpia").onclick = () => { F.forEach(x => x.value = ""); filtra(); };
$("#pau-hant").onclick = () => pasa(-1); $("#pau-hsig").onclick = () => pasa(1);
$("#pau-filtros").addEventListener("submit", ev => ev.preventDefault());
let x0 = null, desliza = false;
ul.addEventListener("pointerdown", ev => { x0 = ev.clientX; desliza = false; });
ul.addEventListener("pointerup", ev => { if(x0 === null) return; const dx = ev.clientX - x0; x0 = null; if(Math.abs(dx) > 60){ desliza = true; pasa(dx < 0 ? 1 : -1); } });
const abreCarta = ev => { const li = ev.target.closest(".pau-carta"); if(li && !desliza) abrir(+li.dataset.n, XS.map(e => e.n)); desliza = false; };
ul.addEventListener("click", abreCarta);
ul.addEventListener("keydown", ev => { if(ev.key === "Enter" || ev.key === " "){ ev.preventDefault(); abreCarta(ev); } });
document.addEventListener("keydown", ev => { if(window.TEMA && TEMA.pizarra && TEMA.pizarra.abierta || ev.target.closest("input, select, textarea")) return;
  if(ev.key === "ArrowRight" || ev.key === "PageDown") pasa(1); if(ev.key === "ArrowLeft" || ev.key === "PageUp") pasa(-1); });
let reloj; addEventListener("resize", () => { clearTimeout(reloj); reloj = setTimeout(() => { const y = hoja * por; pinta(); hoja = Math.floor(y / por); pinta(); }, 120); });
/* para la tabla PAU que va delante (tablas-pau.js) */
window.PAULISTA = {ex: EX, xs: () => XS, abre: (n, l) => abrir(+n, l && l.map(Number)), enun: enunciado, pinta, filtra: o => { F.forEach(x => x.value = ""); ft.value = o.a || ""; fc.value = o.c || ""; fy.value = o.y || ""; fq.value = o.q || ""; filtra(); }};
/* #e38: un ejercicio; #t7: los de un tipo */
const ruta = () => { const m = location.hash.match(/^#([et])(\d+)$/); if(m && m[1] === "t" && TIP[m[2]]){ F.forEach(x => x.value = ""); ft.value = m[2]; filtra(); } if(m && m[1] === "e") abrir(+m[2], XS.map(e => e.n)); };
filtra(); if(document.fonts && document.fonts.ready) document.fonts.ready.then(pinta);
if(document.readyState === "complete") ruta(); else addEventListener("load", ruta);
addEventListener("hashchange", ruta);
})();
