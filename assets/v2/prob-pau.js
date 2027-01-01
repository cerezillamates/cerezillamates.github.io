/* prob-pau.js — Matrices, Sistemas, Probabilidad e Inferencia (2.º Bach CCSS): los ejercicios de la PAU detrás de
   cada ficha y la página «Todos los ejercicios de la PAU», en hojas con filtros.
   Datos: pau/datos.js (window.PROB). Fórmulas entre $…$ con KaTeX.
   Cada ejercicio se abre en la pizarra (pizarra-clase.js), con la solución entera al lado; el enlace es #ej-N. */
(function(){
"use strict";
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);

/* KaTeX sobre los nodos de texto con $…$ */
function tex(raiz){
  if(!window.katex) return;
  const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT, {acceptNode: n =>
    n.nodeValue.includes("$") && !n.parentElement.closest(".katex,script,style,code,textarea") ? 1 : 2});
  const nodos = []; while(w.nextNode()) nodos.push(w.currentNode);
  nodos.forEach(n => {
    const t = n.nodeValue, re = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g; let m, i = 0, frag = document.createDocumentFragment(), hay = false;
    while((m = re.exec(t))){
      hay = true; frag.append(t.slice(i, m.index));
      const sp = document.createElement("span"); sp.className = "m";
      try{ katex.render(m[1] || m[2], sp, {displayMode: !!m[1], throwOnError: false}); }catch(e){ sp.textContent = m[0]; }
      frag.append(sp); i = re.lastIndex;
    }
    if(hay){ frag.append(t.slice(i)); n.replaceWith(frag); }
  });
  if(window.Mates && Mates.pega) Mates.pega(raiz);
}
/* fórmulas que vienen como texto dentro de HTML (enunciados y soluciones) */
function conTex(html){ const d = document.createElement("div"); d.innerHTML = html; tex(d); arboles(d); intervalos(d); return d.innerHTML; }

/* Diagrama de árbol: [[rama, prob, [[subrama, prob], …]], …]. La probabilidad va sobre su rama; las fracciones, con raya horizontal */
function arboles(raiz){
  $$(".arbol[data-arbol]", raiz).forEach(el => {
    if(el.dataset.hecho) return; el.dataset.hecho = 1;
    let R; try{ R = JSON.parse(el.dataset.arbol); }catch(e){ return; }
    const lbl = s => esc(String(s).replace(/\{,\}/g, ",")), FR = /^(\d+)\/(\d+)$/;
    const suc = s => /’$/.test(s) ? `<tspan text-decoration="overline">${lbl(s.slice(0, -1))}</tspan>` : lbl(s), largo = s => 5 * String(s).replace(/’$/, "").length;
    const hojas = R.reduce((s, r) => s + Math.max(1, r[2].length), 0), fr = R.some(r => FR.test(r[1]) || r[2].some(h => FR.test(h[1]))), fila = fr ? 58 : 44, alto = hojas * fila + 8;
    const movil = matchMedia("(max-width:820px)").matches, x0 = 6, x1 = movil ? 132 : 172, x2 = movil ? 268 : 352, W = Math.max(movil ? 300 : 412, x2 + 12 + 10 * Math.max(...R.flatMap(r => r[2].map(h => String(h[0]).length)), 1)); let y = 4, rayas = "", out = "";
    /* la probabilidad, encima de la rama, a la mitad del camino */
    const prob = (xa, ya, xb, yb, t, s) => { const x = xa + (xb - xa) * t, y = ya + (yb - ya) * t, q = FR.exec(s); rayas += `<line x1="${xa}" y1="${ya}" x2="${xb}" y2="${yb}"/>`;
      out += q ? `<rect class="fo" x="${x-14}" y="${y-20}" width="28" height="40"/><text class="p" x="${x}" y="${y-5}" text-anchor="middle">${q[1]}</text><line class="fr" x1="${x-10}" y1="${y}" x2="${x+10}" y2="${y}"/><text class="p" x="${x}" y="${y+16}" text-anchor="middle">${q[2]}</text>`
               : `<text class="p" x="${x}" y="${y+5}" text-anchor="middle">${lbl(s)}</text>`; };
    R.forEach(([e, p, hijos]) => {
      const n = Math.max(1, hijos.length), yc = y + n * fila / 2, m = largo(e);
      prob(x0, alto/2, x1 - m - 6, yc, .52, p); out += `<text class="e" x="${x1}" y="${yc+6}" text-anchor="middle">${suc(e)}</text>`;
      hijos.forEach(([e2, p2], k) => { const yh = y + k * fila + fila / 2; prob(x1 + m + 6, yc, x2 - 6, yh, FR.test(p2) ? .74 : .58, p2); out += `<text class="e" x="${x2}" y="${yh+6}">${suc(e2)}</text>`; });
      y += n * fila;
    });
    el.innerHTML = `<svg viewBox="0 0 ${W} ${alto}" width="${W}" height="${alto}" role="img" aria-label="Diagrama de árbol">${rayas}${out}</svg>`;
  });
}

/* El intervalo dibujado: centro, E a cada lado y la amplitud, A = 2E. <div class="dib-int" data-c="p"> (proporción) o "x" (media) */
function intervalos(raiz){
  $$(".dib-int[data-c]", raiz).forEach(el => {
    if(el.dataset.hecho) return; el.dataset.hecho = 1; const c = el.dataset.c, n = c === "p" ? "p con gorro" : "x con barra";
    const t = (x, y, s, a = "middle") => `<text x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
    const centro = (x, resto) => t(x, 77, c) + `<path d="${c === "p" ? `M${x-4} 64L${x} 59.5L${x+4} 64` : `M${x-5} 62H${x+5}`}"/>` + (resto ? t(x + 10, 77, resto, "start") : "");
    const llave = (a, b, y, h) => `<path class="ll" d="M${a+2} ${y+h}Q${a+2} ${y} ${a+10} ${y}H${b-10}Q${b-2} ${y} ${b-2} ${y+h}"/>`;
    el.innerHTML = `<svg viewBox="0 0 320 116" width="320" height="116" role="img" aria-label="Intervalo de ${n} menos E a ${n} más E: hay un error E a cada lado del centro, así que la amplitud es A = 2E">${t(100, 18, "E")}${t(220, 18, "E")}${llave(40, 160, 25, 8)}${llave(160, 280, 25, 8)}<path class="ej" d="M14 46H306"/><path class="in" d="M40 46H280"/><path class="in" d="M44 37Q36 46 44 55M276 37Q284 46 276 55"/><circle cx="160" cy="46" r="3.6"/>${centro(21, "− E")}${centro(160, "")}${centro(261, "+ E")}${llave(40, 280, 92, -7)}<text class="a" x="160" y="111" text-anchor="middle">A = 2E</text></svg>`;
  });
}

const P = () => window.PROB;
const nombreEx = e => e.propio ? `${e.c}: ${e.cv}` : `${e.c} ${e.cv} ${e.y}`;
/* PROB.propios["a|s"]: ejercicios propios, de tipos que en la PAU casi no se ven; al final de su tarjeta y fuera de la tabla de exámenes */
const propios = () => Object.values(P().propios || {}).flat();
const prio = e => e.c === "Andalucía" ? 2 : e.pon ? 1 : 0;
/* un ejercicio puede estar en su apartado (a, s) y además en otros (x: [[a, s], …]) */
const esta = (e, a, s) => (e.a == a && (s == null || e.s === s)) || (e.x || []).some(v => v[0] == a && (s == null || v[1] === s));
/* cada apartado del enunciado empieza en su línea */
const aparte = b => b.replace(/([.:;?\])]) (?=(?:[a-d]|[A-D]|[ab]\.\d|[AB]\.?\d|[1-3]\.[a-d])\) |[A-D]\. (?:\[|¿|Calcul|Halla)|Tarea \d|• )/g, "$1</p><p>");
const enunciado = e => e.img ? `<img class="pp-img" src="${esc(e.img)}" alt="Enunciado de ${esc(nombreEx(e))}" loading="lazy">` : conTex(aparte(e.b));
const tiempo = e => window.TIEMPO ? TIEMPO.pau(aparte(e.b || ""), e.c) : 0;
const solucion = e => e.sol ? conTex(e.sol) : `<div class="pp-res">${conTex(e.res || "")}</div>` + (e.u ? `<p class="pp-u">Resuelto paso a paso por Juan Antonio Martínez en <a href="${esc(e.u)}" target="_blank" rel="noopener">ebaumatematicas.com</a></p>` : e.nota ? `<p class="pp-u">${esc(e.nota)}</p>` : "");

/* Detrás de cada ficha: los enunciados de su tipo. Primero los de clase, después los resueltos, Andalucía y el resto por año.
   Si hay muchos, los DETRAS primeros; los demás, en «Todos los ejercicios de la PAU» */
const DETRAS = 12;
/* con lista elegida a mano (PROB.dif["a|s"] = [[n, "en qué se diferencia"], …]), solo esos, en ese orden y con su frase */
function tipos(){
  const DIF = P().dif || {}, POR = new Map(P().ex.map(e => [String(e.n), e]));
  $$(".ppau[data-a][data-s]").forEach(div => {
    const a = +div.dataset.a, s = div.dataset.s, enClase = e => e.clase && e.a === a && e.s === s;
    const todos = P().ex.filter(e => !e.arch && esta(e, a, s))   // arch: solo en el archivador
      .sort((x, y) => (enClase(y) - enClase(x)) || (!!y.sol - !!x.sol) || (prio(y) - prio(x)) || (y.y - x.y));
    const corte = Math.max(DETRAS, todos.filter(enClase).length);
    const lista = DIF[a + "|" + s], frase = new Map(lista || []);
    const ex = lista ? lista.map(v => POR.get(v[0])).filter(Boolean) : todos.filter((e, i) => i < corte || e.dist);   // dist: aporta algo distinto y sale siempre
    const nPau = ex.length; ex.push(...((P().propios || {})[a + "|" + s] || []));
    div.innerHTML = !ex.length ? "" : `<div class="tpau tpau-en-sub"><ol class="tpau-enus">${ex.map((e, k) => `<li class="tpau-enu tpau-nb" id="ej-${e.n}" data-n="${e.n}" tabindex="0" role="button" title="Abrir en la pizarra">
      <p class="tpau-enu-cab"><b class="tpau-enu-n">${k + 1}</b> ${e.propio ? esc(nombreEx(e)) : `${esc(e.c)} · ${esc(e.cv)}${e.pon ? "" : " " + e.y}`}${window.TIEMPO ? " " + TIEMPO.pon(tiempo(e)) : ""}</p>${frase.has(e.n) ? `<p class="tpau-dif">${esc(frase.get(e.n))}</p>` : ""}
      ${window.TEMA ? `<button type="button" class="tpau-versol">Ver la solución</button>` : ""}
      <div class="tpau-enu-b">${enunciado(e)}</div></li>`).join("")}</ol>${nPau < P().ex.filter(e => esta(e, a, s)).length ? `<p class="pp-mas"><a href="selectividad.html?a=${a}&amp;s=${encodeURIComponent(s)}">Todos los de este tipo</a></p>` : ""}</div>`;
  });
}

/* Un ejercicio en la pizarra; las flechas pasan por los de la misma lista */
function abre(n, lista){
  const e = P().ex.find(x => x.n === n) || propios().find(x => x.n === n); if(!e || !window.TEMA || !TEMA.pizarra) return;
  const k = lista.indexOf(n), va = d => lista[k + d] && k >= 0 ? () => abre(lista[k + d], lista) : null;
  TEMA.pizarra.abrir({id: "ej-" + n, tit: nombreEx(e), min: tiempo(e), enun: enunciado(e), sol: `<div class="paso oculto">${solucion(e)}</div>`, entera: true, ant: va(-1), sig: va(1)});
}
function pizarra(){
  const pulsa = ev => { const li = ev.target.closest(".tpau-enu[data-n]"); if(!li || ev.target.closest("a") || String(getSelection())) return;
    if(ev.type === "keydown"){ if(ev.target.closest("button") || (ev.key !== "Enter" && ev.key !== " ")) return; ev.preventDefault(); }
    abre(li.dataset.n, $$(".tpau-enu", li.parentNode).map(x => x.dataset.n)); if(ev.target.closest(".tpau-versol") && window.TEMA) TEMA.pizarra.solucion(); };
  document.addEventListener("click", pulsa); document.addEventListener("keydown", pulsa);
  /* enlace a un ejercicio: #ej-47 */
  let ENTRA = location.hash; // marco.js cambia la dirección al colocar la ficha: se guarda con la que se ha entrado
  const hash = () => { const m = (ENTRA || location.hash).match(/^#ej-(\w+)$/); if(m){ const li = document.getElementById("ej-" + m[1]); abre(m[1], li && li.matches(".tpau-enu") ? $$(".tpau-enu", li.parentNode).map(x => x.dataset.n) : [m[1]]); } ENTRA = ""; };
  if(document.readyState === "complete") hash(); else addEventListener("load", hash);
  addEventListener("hashchange", hash);
}

/* Todos los ejercicios de la PAU: tarjetas en hojas, con filtros. No se baja: se pasa de hoja */
function tabla(){
  const ul = $("#pau-lista"); if(!ul) return;
  const D = P(), AP = D.apartados, q = new URLSearchParams(location.search), fa = $("#f-a"), fs = $("#f-s2"), fc = $("#f-c"), fy = $("#f-y"), fq = $("#f-q");
  const opts = (sel, uno, vals) => { sel.innerHTML = `<option value="">${uno}</option>` + vals.map(v => `<option value="${esc(v[0])}">${esc(v[1])}</option>`).join(""); };
  const rc = c => c === "Andalucía" ? 2 : c.startsWith("Ponencia") ? 1 : 0, si = v => [v, v];
  opts(fa, "Todos", Object.keys(AP).map(k => [k, k + ". " + AP[k][0]]));
  opts(fc, "Todas", [...new Set(D.ex.map(e => e.c))].sort((a, b) => rc(b) - rc(a) || a.localeCompare(b, "es")).map(si));
  opts(fy, "Todos", [...new Set(D.ex.map(e => e.y).filter(Boolean))].sort((a, b) => b - a).map(si));
  const llenaS = () => { opts(fs, fa.value ? "Todos" : "Elige el tipo", fa.value ? D.subtipos[fa.value].map(si) : []); fs.disabled = !fa.value; };
  if(AP[q.get("a")]) fa.value = q.get("a");
  llenaS(); if(q.get("s") && !fs.disabled) fs.value = q.get("s");
  const llano = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const TXT = new Map(D.ex.map(e => [e.n, llano(`${nombreEx(e)} ${AP[e.a][0]} ${e.s} ${(e.b || "").replace(/<[^>]+>/g, " ")}`)]));
  let XS = [], hoja = 0, por = 12;
  const carta = e => `<li class="pau-carta" data-n="${e.n}" tabindex="0" role="button" aria-label="Abrir en la pizarra: ${esc(nombreEx(e))}">
      <b class="pc-c">${esc(e.c)}</b><span class="pc-y">${esc(e.cv)}${e.pon ? "" : " " + e.y}</span><span class="pc-t">${esc(e.s)}</span><small class="pc-a">${e.a}. ${esc(AP[e.a][0])}</small>${e.sol ? '<span class="pc-sol">resuelto</span>' : ""}</li>`;
  const caben = () => { const pap = ul.closest(".m-papel"), cols = Math.max(1, getComputedStyle(ul).gridTemplateColumns.split(" ").length);
    const alto = pap.clientHeight - (ul.getBoundingClientRect().top - pap.getBoundingClientRect().top + pap.scrollTop) - $(".pau-pasa").offsetHeight - 16;
    return cols * Math.max(1, Math.floor((alto + 12) / (innerWidth <= 760 ? 130 : 144))); };
  const pinta = () => { $("#pau-cuenta").textContent = XS.length + (XS.length === 1 ? " ejercicio" : " ejercicios");
    if(!XS.length){ ul.innerHTML = '<li class="pau-vacio">Ningún ejercicio cumple todos los filtros.</li>'; $("#pau-hn").textContent = ""; $("#pau-hant").disabled = $("#pau-hsig").disabled = true; return; }
    ul.innerHTML = carta(XS[0]); por = caben(); const n = Math.ceil(XS.length / por); hoja = Math.min(Math.max(hoja, 0), n - 1);
    ul.innerHTML = XS.slice(hoja * por, (hoja + 1) * por).map(carta).join(""); $("#pau-hn").textContent = `hoja ${hoja + 1} de ${n}`;
    $("#pau-hant").disabled = hoja === 0; $("#pau-hsig").disabled = hoja >= n - 1; };
  const filtra = () => { const a = fa.value, s = fs.value || null, ws = llano(fq.value.trim()).split(/\s+/).filter(Boolean);
    XS = D.ex.filter(e => (!a || esta(e, a, s)) && (!fc.value || e.c === fc.value) && (!fy.value || e.y == fy.value) && ws.every(w => TXT.get(e.n).includes(w)))
      .sort((x, y) => (a ? (x.a != a) - (y.a != a) : 0) || x.a - y.a || D.subtipos[x.a].indexOf(x.s) - D.subtipos[y.a].indexOf(y.s) || y.y - x.y);
    hoja = 0; pinta(); };
  const pasa = d => { if(hoja + d < 0 || (hoja + d) * por >= XS.length) return; hoja += d; pinta(); };
  fa.onchange = () => { llenaS(); filtra(); }; [fs, fc, fy].forEach(x => x.onchange = filtra); fq.oninput = filtra;
  $("#pau-limpia").onclick = () => { [fa, fc, fy, fq].forEach(x => x.value = ""); llenaS(); filtra(); };
  $("#pau-hant").onclick = () => pasa(-1); $("#pau-hsig").onclick = () => pasa(1);
  $("#pau-filtros").addEventListener("submit", ev => ev.preventDefault());
  let x0 = null, desliza = false;
  ul.addEventListener("pointerdown", ev => { x0 = ev.clientX; desliza = false; });
  ul.addEventListener("pointerup", ev => { if(x0 === null) return; const dx = ev.clientX - x0; x0 = null; if(Math.abs(dx) > 60){ desliza = true; pasa(dx < 0 ? 1 : -1); } });
  const abreCarta = ev => { const li = ev.target.closest(".pau-carta"); if(li && !desliza) abre(li.dataset.n, XS.map(e => e.n)); desliza = false; };
  ul.addEventListener("click", abreCarta);
  ul.addEventListener("keydown", ev => { if(ev.key === "Enter" || ev.key === " "){ ev.preventDefault(); abreCarta(ev); } });
  document.addEventListener("keydown", ev => { if(window.TEMA && TEMA.pizarra && TEMA.pizarra.abierta || ev.target.closest("input, select, textarea")) return;
    if(ev.key === "ArrowRight" || ev.key === "PageDown") pasa(1); if(ev.key === "ArrowLeft" || ev.key === "PageUp") pasa(-1); });
  let t; addEventListener("resize", () => { clearTimeout(t); t = setTimeout(() => { const y = hoja * por; pinta(); hoja = Math.floor(y / por); pinta(); }, 120); });
  /* para la tabla PAU que va delante (tablas-pau.js) */
  window.PAULISTA = {ex: D.ex, xs: () => XS, abre, enun: enunciado, pinta, filtra: o => { [fa, fc, fy, fq].forEach(x => x.value = ""); fa.value = o.a || ""; llenaS(); fs.value = o.s || ""; fc.value = o.c || ""; fy.value = o.y || ""; fq.value = o.q || ""; filtra(); }};
  filtra(); if(document.fonts && document.fonts.ready) document.fonts.ready.then(pinta);
}

window.PPAU = {conTex}; // para el simulacro (simulacro.js)
function arranca(){ if(!P()) return; tipos(); tabla(); pizarra(); tex(document.body); arboles(document); intervalos(document); }
if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", arranca); else arranca();
})();
