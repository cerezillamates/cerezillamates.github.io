/* tablas-pau.js — el archivador de tablas PAU (2bach-ccss/<tema>/selectividad.html).
   Delante, la tabla del tema: Andalucía por convocatorias y las demás comunidades en junio (J) y extraordinaria (X).
   Detrás, los filtros con todos los ejercicios (prob-pau.js, pau.js o pl-fichas.js). Los separadores pasan de un tema a otro.
   La tabla sale de pau/datos.js: al añadir o corregir un ejercicio se actualiza sola.
   Se imprimen la tabla y los enunciados: uno por hoja A5, con el resto en blanco, o seguidos.
   Cada página de filtros deja en window.PAULISTA: ex, xs(), abre(n, lista), enun(e), monta(el), filtra({a, s, c, y, q}), pinta(). */
(function(){
"use strict";
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
const CIENCIAS = /2bach-ciencias/.test(location.pathname);
const TEMAS = CIENCIAS ? [["matrices", "Matrices", "#0f6b4f"], ["sistemas", "Sistemas", "#a8480f"], ["geometria", "Geometría", "#1d3fbf"], ["analisis", "Análisis", "#5b35a5"], ["probabilidad", "Probabilidad", "#a3275c"]] : [["matrices", "Matrices", "#0f6b4f"], ["sistemas", "Sistemas", "#a8480f"], ["programacion-lineal", "Programación lineal", "#1d3fbf"],
  ["analisis", "Análisis", "#5b35a5"], ["probabilidad", "Probabilidad", "#a3275c"], ["inferencia", "Inferencia", "#0b6a80"]];
/* andalucia-antes.html: el mismo archivador con los exámenes de Andalucía de antes de la LOMLOE (pau/antes.js) */
const ANTES = /andalucia-antes/.test(location.pathname), PAG = ANTES ? "andalucia-antes.html" : "selectividad.html";
const TEMA_ = location.pathname.split("/").slice(-2)[0], YO = TEMAS.find(t => t[0] === TEMA_) || TEMAS[0];

/* Los tipos. En Matrices, las letras de la tabla de clase; en los demás temas, el número del tipo en los filtros */
const LETRAS = [["A", 1, "Dimensiones: ¿se puede multiplicar?", "Dimensiones"], ["A*", 1, "Parámetros: dos matrices iguales", "Parámetros en una igualdad"], ["A**", 1, "Propiedades: ¿conmutan?, ¿es simétrica?", "¿Conmutan? Propiedades"],
  ["B", 2, null, "Potencias"], ["C", 4, null, "Inversa"], ["C*", 4, "¿Tiene inversa? Con un parámetro", "¿Tiene inversa?"], ["D", 5, null, "Ecuaciones matriciales"], ["D*", 5, "Sistemas de matrices", "Sistemas de matrices"],
  ["E", 3, null, "Determinantes y rango"], ["F", 6, null, "Problemas con matrices"]];
function tipos(){
  if(TEMA_ === "matrices" && !CIENCIAS) return LETRAS.map(l => ({k: l[0], a: l[1], s: l[2], t: l[3]}));
  const A = window.PAUPL ? PAUPL.tipos : (window.PROB || window.PAU).apartados;
  return Object.keys(A).map(k => ({k, a: k, s: null, t: Array.isArray(A[k]) ? A[k][0] : A[k]}));
}
function codigos(e){
  if(e.T) return e.T.map(String);
  const v = [[e.a, e.s]].concat(Array.isArray(e.x) ? e.x : []);
  if(TEMA_ !== "matrices" || CIENCIAS) return [...new Set(v.map(p => String(p[0])))];
  const c = [...new Set(v.map(p => (LETRAS.find(l => l[1] === +p[0] && l[2] === p[1]) || LETRAS.find(l => l[1] === +p[0]))[0]))];
  return c.filter(k => k.includes("*") || !c.some(o => o !== k && o[0] === k));   /* C* ya incluye calcular la inversa */
}

/* Convocatoria: columna y marca pequeña */
const texto = e => e.cv || e.s, nombre = e => e.cv ? `${e.c} · ${e.cv}${e.pon || !e.y ? "" : " " + e.y}` : e.s;
function conv(e){
  const t = texto(e).toLowerCase(); let m;
  if(!e.y || !/ordinaria|junio|julio|septiembre|modelo|reserva|suplente/.test(t) || /ponencia|matemáticas ii/.test((e.c + " " + t).toLowerCase())) return null;
  const extra = /extraordinaria|julio|septiembre/.test(t);
  if(/modelo/.test(t)) return {col: "M", jx: "J", m: "M"};
  if((m = /reserva (\d)/.exec(t))) return {col: "R" + m[1], jx: "J", m: "R"};
  if(/suplente|reserva|incidencia|coincidencia|\(extra\)/.test(t)){ const n = (/suplente (\d)/.exec(t) || [])[1] || "";
    return {col: "S", jx: extra ? "X" : "J", m: "R", d: (extra ? "extr." : "ord.") + (n ? " " + n : /reserva/.test(t) ? " res." : " sup.")}; }
  return {col: extra ? "X" : "J", jx: extra ? "X" : "J"};
}
const COLS = [["M", "Modelo"], ["J", "Ordinaria"], ["X", "Extraord."], ["R1", "Reserva 1"], ["R2", "Reserva 2"], ["R3", "Reserva 3"], ["R4", "Reserva 4"], ["S", "Suplentes y reservas"]];

let L, TIPOS, DENTRO, FUERA, resalte = null, vista = "and";
const chip = (e, d) => `<button type="button" class="tp-ej" data-n="${esc(e.n)}" data-k="${esc(codigos(e).join(" "))}" title="${esc(nombre(e) + ": " + codigos(e).map(k => TIPOS.find(t => t.k === k).t).join(", "))}">${codigos(e).map(k => `<b>${k}</b>`).join(" ")}${d ? `<small>${d}</small>` : ""}</button>`;
const anos = xs => [...new Set(xs.map(v => v.e.y))].sort((a, b) => b - a);
const celda = (xs, d) => `<td>${xs.sort((a, b) => (d(a.c) || "").localeCompare(d(b.c) || "")).map(v => chip(v.e, d(v.c))).join("")}</td>`;
function tablaAnd(){
  const A = DENTRO.filter(v => v.e.c === "Andalucía"), cols = COLS.filter(c => A.some(v => v.c.col === c[0]));
  return `<table class="tp-tabla tp-and"><thead><tr><th scope="col">Año</th>${cols.map(c => `<th scope="col"><button type="button" data-q="" data-c="Andalucía" tabindex="-1">${c[1]}</button></th>`).join("")}</tr></thead><tbody>`
    + anos(A).map(y => `<tr><th scope="row"><button type="button" data-y="${y}" data-c="Andalucía">${y}</button></th>${cols.map(c => celda(A.filter(v => v.e.y === y && v.c.col === c[0]), k => k.d)).join("")}</tr>`).join("") + "</tbody></table>";
}
function tablaResto(){
  const O = DENTRO.filter(v => v.e.c !== "Andalucía"), cs = [...new Set(O.map(v => v.e.c))].sort((a, b) => a.localeCompare(b, "es"));
  return `<table class="tp-tabla tp-resto"><thead><tr><th scope="col" rowspan="2">Año</th>${cs.map(c => `<th scope="colgroup" colspan="2"><button type="button" data-c="${esc(c)}">${esc(c)}</button></th>`).join("")}</tr><tr>${cs.map(() => "<th scope=\"col\">J</th><th scope=\"col\">X</th>").join("")}</tr></thead><tbody>`
    + anos(O).map(y => `<tr><th scope="row"><button type="button" data-y="${y}">${y}</button></th>${cs.map(c => ["J", "X"].map(j => celda(O.filter(v => v.e.y === y && v.e.c === c && v.c.jx === j), k => k.m)).join("")).join("")}</tr>`).join("") + "</tbody></table>";
}
const CLAVE_J = "J, ordinaria o junio; X, extraordinaria, julio o septiembre; M, modelo; R, reserva o suplente.";

function monta(){
  L = window.PAULISTA; const pau = $("#pau"), papel = $("#pau .m-papel"); if(!L || !pau || !papel) return;
  TIPOS = tipos(); DENTRO = []; FUERA = new Map();
  L.ex.forEach(e => { if(e.ne) return; const c = conv(e); if(c && !/^Apuntes|^Ponencia/.test(e.c)){ DENTRO.push({e, c}); return; }
    const f = /ponencia/i.test(e.c + texto(e)) ? ["Ponencia de Andalucía", {q: "ponencia"}] : e.c === "Andalucía" || !e.y ? [`${e.c}, ${texto(e).toLowerCase()}`, {c: e.c, q: texto(e)}] : [e.c, {c: e.c}];
    FUERA.has(f[0]) ? FUERA.get(f[0]).n++ : FUERA.set(f[0], {n: 1, f: f[1]}); });
  const usados = new Set(DENTRO.flatMap(v => codigos(v.e))); TIPOS = TIPOS.filter(t => usados.has(t.k));

  /* separadores: un tema en cada uno */
  $$(".m-seps", pau).forEach(n => n.remove());
  const nav = document.createElement("nav"); nav.className = "m-seps tp-seps"; nav.setAttribute("aria-label", "Tablas PAU de los demás temas");
  nav.innerHTML = TEMAS.map(t => `<a href="../${t[0]}/${CIENCIAS && t[0] === "probabilidad" ? "selectividad.html" : PAG}" style="--c:${t[2]}"${t === YO ? ' class="actual" aria-current="page"' : ""}><span>${t[1]}</span></a>`).join("");
  pau.append(nav);

  /* delante, la tabla */
  const s = document.createElement("section"); s.className = "tp"; s.id = "tp";
  const marcar = {"programacion-lineal": "tabla.html", analisis: "#funciones"}[TEMA_];
  s.innerHTML = `<div class="m-fila tp-fila"><h2 class="m-tit"><span>${YO[1]}: ${ANTES ? "Andalucía antes de la LOMLOE" : "tabla PAU"}</span></h2><button type="button" class="m-voltea" data-tp="detras">Ejercicios</button></div>
    <div class="tp-mandos">${ANTES ? "" : `<span class="tp-dos" role="group" aria-label="Tabla"><button type="button" data-vista="and">Andalucía</button><button type="button" data-vista="resto">Otras comunidades</button></span>`}
      <button type="button" class="boton fino" data-tp="tabla">Imprimir la tabla</button>${marcar && !ANTES ? `<a href="${marcar}">Marcar los hechos</a>` : ""}${CIENCIAS && TEMA_ === "probabilidad" ? "" : `<a href="${ANTES ? "selectividad.html" : "andalucia-antes.html"}">${ANTES ? "Archivador desde 2017" : "Andalucía antes de la LOMLOE"}</a>`}<span class="tp-nota"></span></div>
    <div class="tp-ley" role="group" aria-label="Tipos de ejercicio">${TIPOS.map(t => `<button type="button" data-k="${t.k}" aria-pressed="false"><b>${t.k}</b> ${esc(t.t)}</button>`).join("")}</div>
    <div class="tp-caja" tabindex="0" role="region" aria-label="Tabla PAU"></div>
    ${FUERA.size ? `<p class="tp-fuera">Fuera de la tabla: ${[...FUERA].map(([k, v], i) => `<button type="button" data-f="${i}">${esc(k)} (${v.n})</button>`).join(", ")}</p>` : ""}`;
  papel.prepend(s);
  /* detrás: volver a la tabla e imprimir los enunciados */
  const fila = $("#pau-limpia").parentNode;
  fila.insertAdjacentHTML("beforeend", `<details class="tp-imp"><summary class="boton fino">Imprimir enunciados</summary><div>
      <button type="button" data-imp="a5">Uno por hoja A5, con espacio para escribir</button><button type="button" data-imp="a4">Dos hojas A5 en cada A4, para recortar</button>
      <button type="button" data-imp="seguidos">Seguidos, en A4</button></div></details><span class="tp-eleg" aria-live="polite"></span><button type="button" class="m-voltea" data-tp="delante">Tabla PAU</button>`);
  document.body.style.setProperty("--tema", YO[2]);
  new MutationObserver(casillas).observe($("#pau-lista"), {childList: true});
  pintaTabla(); casillas();

  const q = new URLSearchParams(location.search);
  pon(!(["a", "s", "t", "c", "y", "desde"].some(k => q.has(k)) || /^#(?!tabla$)./.test(location.hash)));
  addEventListener("hashchange", () => pon(!/^#(?!tabla$)./.test(location.hash)));
  /* Análisis: las dos tablas para marcar los hechos (pau.js) */
  const vt = $("#v-tabla");
  if(vt) $$("#pau-imp-blanco, #pau-imp-mios").forEach(b => { const f = b.cloneNode(true); f.removeAttribute("id"); b.style.display = "none"; b.after(f); f.onclick = () => conClave(() => b.click()); });
  if(vt) vt.insertAdjacentHTML("afterbegin", '<p class="tp-mandos"><a href="#funciones">Funciones y derivadas</a><a href="#integrales">Integrales</a><a href="#tabla">Volver a la tabla PAU</a></p>');

  s.addEventListener("click", ev => {
    const b = ev.target.closest("button"); if(!b) return;
    if(b.matches(".tp-ej")) L.abre(b.dataset.n, $$(".tp-ej:not(.apagado)", s).map(x => x.dataset.n));
    else if(b.dataset.vista){ vista = b.dataset.vista; pintaTabla(); }
    else if(b.dataset.k){ resalte = resalte === b.dataset.k ? null : b.dataset.k; resalta(); }
    else if(b.dataset.f){ L.filtra([...FUERA.values()][b.dataset.f].f); voltea(false); }
    else if(b.dataset.tp === "detras"){ if(resalte) L.filtra(delTipo()); voltea(false); }
    else if(b.dataset.tp === "tabla") conClave(imprimeTabla);
    else if(b.dataset.c || b.dataset.y){ L.filtra(Object.assign(delTipo(), {c: b.dataset.c, y: b.dataset.y})); voltea(false); }
  });
  fila.addEventListener("click", ev => {
    if(ev.target.closest("[data-tp=delante]")) voltea(true);
    if(ev.target.closest(".tp-quita")){ ELEG.clear(); casillas(); }
    const b = ev.target.closest("[data-imp]"); if(b){ $(".tp-imp").open = false; conClave(() => imprimeEnunciados(b.dataset.imp)); } });
  document.addEventListener("click", ev => { const d = $(".tp-imp"); if(d.open && !d.contains(ev.target)) d.open = false; });
}
const delTipo = () => { const t = TIPOS.find(x => x.k === resalte); return t ? {a: t.a, s: t.s} : {}; };
function pintaTabla(){
  $(".tp-caja").innerHTML = vista === "and" ? tablaAnd() : tablaResto(); $(".tp-caja").scrollTop = $(".tp-caja").scrollLeft = 0;
  $(".tp-nota").textContent = vista === "and" ? "" : CLAVE_J;
  $$("#tp [data-vista]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.vista === vista))); resalta();
}
function resalta(){
  $$("#tp .tp-ley button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.k === resalte)));
  $$("#tp .tp-ej").forEach(c => c.classList.toggle("apagado", !!resalte && !c.dataset.k.split(" ").includes(resalte)));
}
/* dar la vuelta a la ficha */
function pon(delante){ $("#pau").classList.toggle("tp-frente", delante); if(!delante) L.pinta(); }
function voltea(delante){
  const p = $("#pau .m-papel"), cambia = () => { pon(delante); history.replaceState(history.state, "", location.pathname + (delante ? "" : "#lista")); };
  if(!delante && /^#(funciones|integrales|e\d+)$/.test(location.hash)) location.hash = "lista";
  if(!p.animate || matchMedia("(prefers-reduced-motion: reduce)").matches){ cambia(); return; }
  p.animate([{transform: "none"}, {transform: "rotateY(90deg)"}], {duration: 150, easing: "ease-in"}).onfinish = () => { cambia(); p.animate([{transform: "rotateY(-90deg)"}, {transform: "none"}], {duration: 170, easing: "ease-out"}); };
}

/* elegir ejercicios sueltos para imprimirlos; sin elegir ninguno se imprimen todos los del filtro */
const ELEG = new Set(), num = li => li.dataset.n || li.dataset.proy;
function casillas(){
  $$("#pau-lista .pau-carta").forEach(li => { let b = $(".tp-cas", li); const n = num(li);
    if(!b){ b = document.createElement("label"); b.className = "tp-cas"; b.title = "Elegir para imprimir"; b.innerHTML = '<input type="checkbox" aria-label="Elegir para imprimir">'; li.append(b);
      ["click", "keydown"].forEach(t => b.addEventListener(t, ev => ev.stopPropagation()));
      b.firstChild.addEventListener("change", ev => { ev.target.checked ? ELEG.add(n) : ELEG.delete(n); cuenta(); }); }
    b.firstChild.checked = ELEG.has(n); });
  cuenta();
}
function cuenta(){ $(".tp-eleg").innerHTML = ELEG.size ? `${ELEG.size} ${ELEG.size === 1 ? "elegido" : "elegidos"} <button type="button" class="tp-quita">Quitar</button>` : ""; }

/* ---------- imprimir ---------- */
/* Solo imprime quien tiene la clave de clase (y la profesora, profe.js). La clave no está aquí: solo su huella (PBKDF2, 600 000 vueltas).
   Vale con mayúsculas o minúsculas y con o sin tildes, y el navegador la recuerda. Para cambiarla se cambian SAL y HUELLA. */
const SAL = "be0a2006beb71742eff78167ff871e34", HUELLA = "13c4b110505c58b2dd8926b831080d0c0d45bf2f92f77ede1c4e15170db179fa", GUARDA = "mates:clave-imprimir";
const llana = t => t.trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
async function vale(clave){
  if(!clave || !(window.crypto && crypto.subtle)) return false;
  const T = new TextEncoder(), k = await crypto.subtle.importKey("raw", T.encode(llana(clave)), "PBKDF2", false, ["deriveBits"]);
  const b = await crypto.subtle.deriveBits({name: "PBKDF2", hash: "SHA-256", salt: T.encode(SAL), iterations: 600000}, k, 256);
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("") === HUELLA;
}
let abierto = false;
async function conClave(haz){
  if(abierto || document.documentElement.classList.contains("profe")){ haz(); return; }
  let g = null; try{ g = localStorage.getItem(GUARDA); }catch(e){}
  if(await vale(g)){ abierto = true; haz(); return; }
  const d = document.createElement("dialog"); d.className = "tp-clave";
  d.innerHTML = `<form><label for="tp-cl">Clave de clase para imprimir</label><input id="tp-cl" type="password" autocomplete="off" autocapitalize="none" required><p role="alert"></p><div><button type="button" class="boton fino">Cancelar</button><button class="boton azul">Imprimir</button></div></form>`;
  document.body.append(d); d.showModal(); d.addEventListener("close", () => d.remove());
  $(".fino", d).onclick = () => d.close();
  $("form", d).onsubmit = async ev => { ev.preventDefault(); const i = $("input", d), a = $("[role=alert]", d); a.textContent = "";
    if(await vale(i.value)){ abierto = true; try{ localStorage.setItem(GUARDA, llana(i.value)); }catch(e){} d.close(); haz(); }
    else { a.textContent = "Esa clave no es. Pídesela a Mercedes."; i.select(); } };
}
function papel(html, hoja, clase){
  const v = $("#pau-imprime"); if(v) v.remove();
  const d = document.createElement("div"); d.id = "pau-imprime"; d.className = "tp-papel " + clase; d.style.setProperty("--tema", YO[2]); d.innerHTML = `<style>@page{size:${hoja}}</style>` + html;
  document.body.append(d); return d;
}
async function manda(d){
  await Promise.all($$("img", d).map(i => { i.loading = "eager"; return i.decode ? i.decode().catch(() => {}) : null; }));
  if(document.fonts) await document.fonts.ready;
  ajusta(d); document.documentElement.classList.add("imprime-pau");
  const fin = () => { document.documentElement.classList.remove("imprime-pau"); d.remove(); removeEventListener("afterprint", fin); };
  addEventListener("afterprint", fin); print();
}
function imprimeTabla(){
  const ley = `<p class="tp-pley">${TIPOS.map(t => `<span><b>${t.k}</b> ${esc(t.t)}</span>`).join(" ")}</p>`;
  manda(papel(`<h1>${YO[1]}: ${ANTES ? "Andalucía antes de la LOMLOE" : "tabla PAU"}</h1>${ley}<h2>Andalucía</h2>${tablaAnd()}${ANTES ? "" : `<h2>Otras comunidades <small>${CLAVE_J}</small></h2>${tablaResto()}`}`, "A4 landscape;margin:9mm", "tp-p-tabla"));
}
function imprimeEnunciados(modo){
  const xs = ELEG.size ? L.ex.filter(e => ELEG.has(String(e.n))) : L.xs(); if(!xs.length) return;
  if(xs.length > 60 && !ELEG.size){ const p = $(".tp-eleg"); p.textContent = `Son ${xs.length} ejercicios: filtra o marca los que quieras (60 como máximo).`; return; }
  const una = (e, k) => `<article class="tp-hoja"><header><b>${modo === "seguidos" ? k + 1 + ". " : ""}${esc(nombre(e))}</b><span>${YO[1]}</span></header><div class="tp-enun pau-enun">${L.enun(e)}</div></article>`;
  const d = papel(xs.map(una).join(""), {a5: "A5 landscape;margin:0", a4: "A4 portrait;margin:0", seguidos: "A4 portrait;margin:14mm 15mm"}[modo], "tp-p-" + modo);
  if(L.monta) L.monta(d);
  manda(d);
}
/* un enunciado largo se escribe algo más pequeño, para que quede sitio debajo */
function ajusta(d){
  if(!/tp-p-a[45]/.test(d.className)) return;
  $$(".tp-hoja", d).forEach(h => { const t = $(".tp-enun", h), mm = h.offsetWidth / 210; let p = 11.5;
    while(t.scrollHeight > 62 * mm && p > 9){ p -= .5; t.style.fontSize = p + "pt"; }
    while(t.scrollHeight > 126 * mm && p > 7){ p -= .5; t.style.fontSize = p + "pt"; } });
}
/* va después de los filtros, que se montan al cargar la página */
if(document.readyState === "complete") monta(); else document.addEventListener("DOMContentLoaded", () => setTimeout(monta, 0));
})();
