/* prob-pau.js — Probabilidad (2.º Bach CCSS): ejercicios de la PAU por tipo, árboles y tabla con filtros.
   Datos: pau/datos.js (window.PROB). Fórmulas entre $…$ con KaTeX.
   Con PROB.pizarra (Sistemas), cada ejercicio se abre en la pizarra (pizarra-clase.js) y la solución sale entera, al lado. */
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
}
/* fórmulas que vienen como texto dentro de HTML (enunciados y soluciones) */
function conTex(html){ const d = document.createElement("div"); d.innerHTML = html; tex(d); arboles(d); return d.innerHTML; }

/* Diagrama de árbol: [[rama, prob, [[subrama, prob], …]], …] */
function arboles(raiz){
  $$(".arbol[data-arbol]", raiz).forEach(el => {
    if(el.dataset.hecho) return; el.dataset.hecho = 1;
    let R; try{ R = JSON.parse(el.dataset.arbol); }catch(e){ return; }
    const hojas = R.reduce((s, r) => s + Math.max(1, r[2].length), 0), fila = 40, alto = hojas * fila + 16;
    const x0 = 10, x1 = 170, x2 = 350, W = 420; let y = 8, out = "";
    const lbl = s => esc(String(s).replace(/\{,\}/g, ","));
    R.forEach(([e, p, hijos]) => {
      const n = Math.max(1, hijos.length), yc = y + n * fila / 2, ym = (alto/2 + yc) / 2;
      out += `<line x1="${x0}" y1="${alto/2}" x2="${x1-18}" y2="${yc}"/><text class="p" x="${(x0+x1)/2-6}" y="${ym + (yc < alto/2 ? -7 : yc > alto/2 ? 17 : -7)}" text-anchor="middle">${lbl(p)}</text><text class="e" x="${x1-12}" y="${yc+5}">${lbl(e)}</text>`;
      hijos.forEach(([e2, p2], k) => { const yh = y + k * fila + fila / 2, mid = (yc + yh) / 2;
        out += `<line x1="${x1+22}" y1="${yc}" x2="${x2-14}" y2="${yh}"/><text class="p" x="${(x1+x2)/2+6}" y="${mid + (yh < yc ? -7 : yh > yc ? 17 : -7)}" text-anchor="middle">${lbl(p2)}</text><text class="e" x="${x2-8}" y="${yh+5}">${lbl(e2)}</text>`; });
      y += n * fila;
    });
    el.innerHTML = `<svg viewBox="0 0 ${W} ${alto}" width="${W}" height="${alto}" role="img" aria-label="Diagrama de árbol">${out}</svg>`;
  });
}

const P = () => window.PROB;
const nombreEx = e => `${e.c} ${e.cv} ${e.y}`;
const prio = e => e.c === "Andalucía" ? 2 : e.pon ? 1 : 0;
/* un ejercicio puede estar en su apartado (a, s) y además en otros (x: [[a, s], …]) */
const esta = (e, a, s) => (e.a == a && (s == null || e.s === s)) || (e.x || []).some(v => v[0] == a && (s == null || v[1] === s));
function tarjetaEx(e, abrir, clase = e.clase){
  const enun = e.img ? `<img class="pp-img" src="${esc(e.img)}" alt="Enunciado de ${esc(nombreEx(e))}" loading="lazy">` : conTex(e.b);
  const sol = P().pizarra ? '<p class="pp-abre"><button type="button" class="boton fino pp-piz">Abrir en la pizarra</button></p>' : e.sol ? `<details${abrir ? " open" : ""}><summary>Solución a mano</summary>${conTex(e.sol)}</details>`
    : `<details><summary>Resultados</summary><p class="pp-res">${e.res || ""}</p>${e.u ? `<p class="pp-u">Resuelto paso a paso por Juan Antonio Martínez en <a href="${esc(e.u)}" target="_blank" rel="noopener">ebaumatematicas.com</a> (recopilación de Probabilidad y Estadística).</p>` : `<p class="pp-u">${esc(e.nota || "")}</p>`}</details>`;
  return `<article class="pp-ej" id="ej-${e.n}" data-n="${e.n}">
    <header><b>${esc(e.c)}</b> · ${esc(e.cv)}${e.pon ? "" : " " + e.y}${clase ? ' <span class="pp-clase">En clase</span>' : ""}</header>
    <div class="pp-enun">${enun}</div>${sol}
  </article>`;
}

/* Dentro de cada tarjeta de tipo: los ejercicios de la PAU de ese subtipo */
function tipos(){
  $$(".ppau[data-a][data-s]").forEach(div => {
    const a = +div.dataset.a, s = div.dataset.s;
    const enClase = e => e.clase && e.a === a && e.s === s;
    const ex = P().ex.filter(e => esta(e, a, s))
      .sort((x, y) => (enClase(y) - enClase(x)) || (prio(y) - prio(x)) || (y.y - x.y));
    if(!ex.length){ div.innerHTML = ""; return; }
    const cl = ex.filter(enClase), ca = ex.filter(e => !enClase(e));
    div.innerHTML = `<h4 class="pp-h">Ejercicios de la PAU${ex.some(e => e.pon) ? (ex.every(e => !e.pon || e.c.startsWith("Ponencia")) ? " y de la ponencia" : " y de clase") : ""} <small>${ex.length}</small></h4>`
      + (cl.length ? `<div class="pp-grupo"><p class="pp-g">En clase</p>${cl.map(e => tarjetaEx(e)).join("")}</div>` : "")
      + (ca.length ? `<details class="pp-casa"><summary>En casa: ${ca.length} más</summary>${ca.map(e => tarjetaEx(e, false, false)).join("")}</details>` : "");
  });
}

/* Un ejercicio en la pizarra; las flechas pasan por los de la misma lista */
function abre(n, lista){
  const e = P().ex.find(x => x.n === n); if(!e || !window.TEMA || !TEMA.pizarra) return;
  const k = lista.indexOf(n), va = d => lista[k + d] && k >= 0 ? () => abre(lista[k + d], lista) : null;
  TEMA.pizarra.abrir({id: "ej-" + n, tit: nombreEx(e), enun: e.img ? `<img class="pp-img" src="${esc(e.img)}" alt="">` : conTex(e.b),
    sol: `<div class="paso oculto">${conTex(e.sol)}</div>`, entera: true, ant: va(-1), sig: va(1)});
}
function pizarra(){
  if(!P().pizarra) return;
  document.addEventListener("click", ev => {
    const art = ev.target.closest(".pp-ej[data-n]"); if(!art || ev.target.closest("a, summary") || String(getSelection())) return;
    abre(art.dataset.n, [...new Set($$(".pp-ej", art.closest(".ppau") || art.parentNode).map(x => x.dataset.n))]);
  });
  /* enlace a un ejercicio: #ej-47 */
  const hash = () => { const m = location.hash.match(/^#ej-(\w+)$/); if(m) abre(m[1], [m[1]]); };
  if(document.readyState === "complete") hash(); else addEventListener("load", hash);
  addEventListener("hashchange", hash);
}

/* Tabla con filtros */
function tabla(){
  const caja = $("#pp-tabla"); if(!caja) return;
  const D = P(), AP = D.apartados, q = new URLSearchParams(location.search);
  const opts = (vals, f = v => v) => '<option value="">Todos</option>' + vals.map(v => `<option value="${esc(v)}">${esc(f(v))}</option>`).join("");
  const rc = c => c === "Andalucía" ? 2 : c.startsWith("Ponencia") ? 1 : 0;
  const coms = [...new Set(D.ex.map(e => e.c))].sort((a, b) => rc(b) - rc(a) || a.localeCompare(b, "es"));
  const anos = [...new Set(D.ex.map(e => e.y))].sort((a, b) => b - a);
  caja.innerHTML = `<div class="pp-filtros">
    <label>Apartado <select id="f-a">${opts(Object.keys(AP), k => k + ". " + AP[k][0])}</select></label>
    <label>Tipo <select id="f-s"></select></label>
    <label>Comunidad <select id="f-c">${opts(coms)}</select></label>
    <label>Año <select id="f-y">${opts(anos)}</select></label>
    <span id="f-n" class="pp-n"></span></div><div id="lista"></div>`;
  const fa = $("#f-a"), fs = $("#f-s"), fc = $("#f-c"), fy = $("#f-y");
  const llenaS = () => { const a = fa.value; fs.innerHTML = opts(a ? D.subtipos[a] : [...new Set(Object.values(D.subtipos).flat())]); };
  if(q.get("a")) fa.value = q.get("a");
  llenaS();
  const pinta = () => {
    const L = D.ex.filter(e => (!fa.value ? (!fs.value || esta(e, e.a, fs.value) || (e.x || []).some(v => v[1] === fs.value)) : esta(e, fa.value, fs.value || null)) && (!fc.value || e.c === fc.value) && (!fy.value || e.y == fy.value))
      .sort((x, y) => (fa.value ? (x.a != fa.value) - (y.a != fa.value) : 0) || x.a - y.a || D.subtipos[x.a].indexOf(x.s) - D.subtipos[y.a].indexOf(y.s) || y.y - x.y);
    $("#f-n").textContent = L.length + (L.length === 1 ? " ejercicio" : " ejercicios");
    $("#lista").innerHTML = `<table class="pp-t"><thead><tr><th>Año</th><th>Comunidad</th><th>Apartado</th><th>Tipo</th><th></th></tr></thead><tbody>${
      L.map(e => `<tr data-n="${e.n}"><td>${e.y}</td><td>${esc(e.c)} <small>${esc(e.cv)}</small></td><td><a href="${AP[e.a][1]}">${e.a}. ${esc(AP[e.a][0])}</a></td><td>${esc(e.s)}</td><td><button type="button" class="pp-ver">Ver</button></td></tr>`).join("")}</tbody></table>`;
  };
  fa.onchange = () => { llenaS(); pinta(); }; [fs, fc, fy].forEach(s => s.onchange = pinta);
  $("#lista").addEventListener("click", ev => {
    const b = ev.target.closest(".pp-ver"); if(!b) return;
    const tr = b.closest("tr"), sig = tr.nextElementSibling;
    if(D.pizarra) return abre(tr.dataset.n, $$("tr[data-n]", $("#lista")).map(x => x.dataset.n));
    if(sig && sig.classList.contains("pp-det")){ sig.remove(); b.textContent = "Ver"; return; }
    const e = D.ex.find(x => x.n === tr.dataset.n);
    tr.insertAdjacentHTML("afterend", `<tr class="pp-det"><td colspan="5">${tarjetaEx(e)}</td></tr>`); b.textContent = "Cerrar";
  });
  pinta();
}

function arranca(){ if(!P()) return; tipos(); tabla(); pizarra(); tex(document.body); arboles(document); }
if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", arranca); else arranca();
})();
