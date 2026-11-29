/* ==========================================================================
   test-pau.js — «Selectividad» de cada apartado de Análisis, en formato test
   · Saca los ejercicios de la misma base de datos que la tabla con filtros
     (pau/datos.js), ordenados por subtipo: van pasando todos los tipos.
   · Uno a uno: enunciado → «Ver la solución» → «Me ha salido» / «Lo repaso».
   · «Me ha salido» lo marca como hecho también en la tabla con filtros.
   · La lista de antes se queda en el HTML (sin JavaScript se sigue viendo).
   ========================================================================== */
(function(){
"use strict";
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const lee = k => { try{ return JSON.parse(localStorage.getItem(k)); }catch(e){ return null; } };
const guarda = (k, v) => { try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} };

/* qué ejercicios van en cada página: por apartado o, si la página no tiene apartado propio, por lo que preguntan */
const PAGINAS = {
  "limites":[1], "continuidad":[2], "parametros":[3], "asintotas":[4], "derivadas":[5], "tangente":[6],
  "monotonia":[7], "extremos-absolutos":[8], "optimizacion":[9], "estudio":[10,11,12],
  "parametros-condiciones":[13], "dada-la-derivada":[14], "primitivas":[15], "barrow":[16], "areas":[17,18,19],
  "derivabilidad":/derivab/, "curvatura":/curvatura|c[oó]ncav|convex|inflexi/
};
const pagina = (location.pathname.split("/").pop() || "").replace(/\.html$/, "");
const REGLA = PAGINAS[pagina];
const sec = document.getElementById("selectividad");
if(!REGLA || !sec) return;

const HECHOS_CLAVE = "mates:pau-analisis:hechos";
const CLAVE = "mates:test-pau:" + pagina;
const PUNTOS = ["", "•", "••", "•••"], NIVEL = ["", "Básico", "Medio", "Alto"];

/* ---------- «Ejercicios de aplicación» y «Ejercicios de examen» se funden con Selectividad ----------
   Los ejercicios de la PAU que había en esas secciones (con su solución de los apuntes) pasan al test;
   los básicos y medios que no son de la PAU se quedan plegados al final. El HTML no se toca. */
const APUNTES = [];
const basicos = [];
["entrenamiento", "pau"].forEach(id => {
  const s = document.getElementById(id); if(!s) return;
  $$("ol.ejercicios > li", s).forEach(li => {
    const o = li.querySelector(".origen");
    if(!o){ basicos.push(li); return; }
    const c = li.cloneNode(true);
    const det = c.querySelector("details.sol"); let sol = "";
    if(det){ const sm = det.querySelector("summary"); if(sm) sm.remove(); sol = det.innerHTML; det.remove(); }
    c.querySelectorAll(".nivel,.origen,.a-hoja").forEach(x => x.remove());
    APUNTES.push({n: li.dataset.n ? +li.dataset.n : null, origen: o.textContent.trim().replace(/\.$/, ""), b: c.innerHTML.trim(), sol});
  });
  s.hidden = true;
  const a = document.querySelector(`.hilo a[href="#${id}"]`); if(a && a.parentElement) a.parentElement.remove();
});
{ const h = sec.querySelector("h2"); if(h) h.textContent = "Ejercicios de selectividad";
  const a = document.querySelector('.hilo a[href="#selectividad"]'); if(a) a.textContent = "Ejercicios de selectividad"; }
if(basicos.length){
  const d = document.createElement("details"); d.className = "niveles tpau-basicos";
  d.innerHTML = `<summary>Para empezar: ejercicios básicos y medios (${basicos.length}), no son de la PAU</summary><ol class="ejercicios"></ol>`;
  basicos.forEach(li => d.querySelector("ol").appendChild(li));
  sec.appendChild(d);
}

/* ---------- carga perezosa de KaTeX y de los datos ---------- */
const script = src => new Promise((ok, mal) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = mal; document.head.appendChild(s); });
let cargando = null;
function carga(){
  if(!cargando) cargando = Promise.all([
    window.katex ? null : script("../../assets/katex/katex.min.js"),
    window.PAU ? null : script("pau/datos.js?v=20261129c")
  ]);
  return cargando;
}
const compone = el => { if(window.Mates) Mates.formulas(el); if(window.pintaGrafs) pintaGrafs(el); };

/* ---------- arranque ---------- */
const caja = document.createElement("div");
caja.className = "tpau";
caja.innerHTML = `<p class="tpau-carga">Cargando los ejercicios de selectividad…</p>`;
$$(".tpau-sub[data-s]").forEach(d => { const p = document.createElement("p"); p.className = "tpau-carga"; p.textContent = "Cargando los problemas de selectividad…"; d.appendChild(p); });
const intro = sec.querySelector("h2 + p");
const lista = sec.querySelector("ol.pau-sel");
(lista || sec.lastElementChild).before(caja);

const empieza = () => carga().then(monta).catch(err => { console.error("test-pau", err); caja.innerHTML = `<p class="tpau-carga">No se han podido cargar los ejercicios. Están en la <a href="selectividad.html#lista">tabla con filtros</a>.</p>`; });
if(location.hash === "#selectividad" || !("IntersectionObserver" in window)) empieza();
else { const io = new IntersectionObserver(es => { if(es.some(e => e.isIntersecting)){ io.disconnect(); empieza(); } }, {rootMargin:"1500px 0px"});
  io.observe(sec); $$(".tpau-sub").forEach(d => io.observe(d)); }

function monta(){
  const P = window.PAU; if(!P) throw new Error("sin datos");
  const APT = P.apartados, ORDEN = P.subtipos || {};
  const palabras = b => b.replace(/<[^>]+>/g, " ").replace(/\$\$[\s\S]*?\$\$|\$[^$]*\$/g, " ").toLowerCase();
  const entra = e => !e.ne && (Array.isArray(REGLA) ? REGLA.includes(e.a) : REGLA.test(palabras(e.b)));
  const aps = Array.isArray(REGLA) ? REGLA : [...new Set(P.ex.filter(entra).map(e => e.a))].sort((a,b) => a-b);
  /* segunda clasificación dentro de cada subtipo: qué te preguntan */
  const PREG = [["dominio",/dominio/],["cortes con los ejes",/corte|puntos? de intersecci[oó]n con los ejes/],["signo",/signo|positiv|negativ|p[eé]rdidas/],["límites",/l[ií]mite|tiende|a largo plazo|con el paso del tiempo|se estabiliza/],
    ["continuidad",/continu/],["derivabilidad",/derivab/],["asíntotas",/as[ií]ntot/],["recta tangente",/tangente/],["monotonía",/crec|decrec|monoton|aumenta|disminuye/],
    ["máximos y mínimos",/m[aá]xim|m[ií]nim|extremo|[oó]ptim/],["curvatura",/curvatura|c[oó]ncav|convex|inflexi/],["gráfica",/represent|esbo[zc]|dibuj|traz[ae] la gr/],["recorrido",/recorrido|imagen de la funci/],
    ["parámetros",/par[aá]metro|valor(es)? de (las constantes |los n[uú]meros )?[abckm]\b|calcul\w* [abck] y|halla\w* [abck] y|determin\w* [abck] y/],["primitiva",/primitiva|integral indefinida/],["integral definida",/integral definida|calcul\w* la integral|eval[uú]a la integral/],["área",/[aá]rea|recinto|superficie/]];
  const preguntas = e => { if(e._p) return e._p; const t = palabras(e.b), x = (e.b.match(/\$[^$]*\$/g) || []).join(" ");
    const r = PREG.filter(([, re]) => re.test(t)).map(([k]) => k);
    if(/\\lim/.test(x) && !r.includes("límites")) r.push("límites");
    if(/\\int/.test(x) && !r.some(k => ["integral definida","primitiva","área"].includes(k))) r.push(/\\int_/.test(x) ? "integral definida" : "primitiva");
    return e._p = r; };
  /* el menor grupo de ejercicios de un subtipo en el que sale todo lo que se pregunta en ese subtipo */
  /* un problema tipo = qué te preguntan + qué función es (racional, con raíz, a trozos, con contexto…) */
  const funcion = e => (e.f || []).filter(t => t !== "Sin contexto").map(t => t === "Trozos" ? "a trozos" : t.toLowerCase());
  const rasgos = e => preguntas(e).concat(funcion(e).map(t => "f:" + t));
  const cubre = xs => { const quedan = new Set(xs.flatMap(rasgos)), elegidos = [];
    while(quedan.size){ let mejor = null, m = 0; xs.forEach(e => { const g = rasgos(e).filter(k => quedan.has(k)).length; if(g > m){ m = g; mejor = e; } });
      if(!mejor) break; elegidos.push(mejor); rasgos(mejor).forEach(k => quedan.delete(k)); }
    return elegidos.length ? elegidos : xs.slice(0, 1); };
  const AP = new Map(); APUNTES.forEach(x => { if(x.n && !AP.has(x.n)) AP.set(x.n, x); });
  const valor = e => (e.sol || AP.has(e.n) ? 0 : 2) + (e.c === "Andalucía" ? 0 : 1);   // primero los resueltos y los de Andalucía
  const porRecientes = (x, y) => valor(x) - valor(y) || y.y - x.y || x.n - y.n;

  /* tipos = apartado + subtipo, en el orden del apartado */
  const TIPOS = [];
  aps.forEach(a => {
    const ex = P.ex.filter(e => e.a === a && entra(e));
    if(!ex.length) return;
    /* en Derivabilidad y Curvatura los ejercicios vienen de muchos apartados: un tipo por apartado */
    if(!Array.isArray(REGLA)) return TIPOS.push({a, s:null, ex: ex.sort(porRecientes)});
    const subs = (ORDEN[a] || [...new Set(ex.map(e => e.s))]).filter(s => ex.some(e => e.s === s));
    subs.forEach(s => TIPOS.push({a, s, ex: ex.filter(e => e.s === s).sort(porRecientes)}));
  });
  /* ejercicios de los apuntes que no están entre los de este apartado: este apartado dentro de otro ejercicio */
  const sueltos = APUNTES.filter(x => !x.n || !TIPOS.some(t => t.ex.some(e => e.n === x.n)))
    .map((x, i) => ({n:`ap-${pagina}-${i}`, suelto:true, c:x.origen, cv:"", y:"", lv:0, b:x.b, sol:"", ap:x, base:x.n}));
  if(sueltos.length) TIPOS.push({a:0, s:"Este apartado dentro de ejercicios de otros apartados", ex:sueltos});
  const TODOS = TIPOS.flatMap(t => t.ex);
  const NTIPOS = TIPOS.reduce((n, t) => n + cubre(t.ex).length, 0);
  if(!TODOS.length){ caja.innerHTML = ""; return; }
  const varios = aps.length > 1;
  const nombreTipo = t => t.s === null ? APT[t.a] : (varios && t.a ? `${APT[t.a]} · ` : "") + t.s;
  const tipoDe = e => e.suelto ? TIPOS[TIPOS.length-1] : TIPOS.find(t => t.a === e.a && (t.s === null || t.s === e.s));
  const enlaceTabla = t => !t.a ? "" : `selectividad.html?a=${t.a}${t.s === null ? "" : `&s=${encodeURIComponent(t.s)}`}#lista`;
  const noEntra = s => /no entra/i.test(s || ""), noEsteAno = s => /^Plantear/i.test(s || "");

  if(lista) lista.hidden = true;
  const subs = $$(".tpau-sub[data-s]");
  if(intro) intro.innerHTML = subs.length
    ? `Para repasar el apartado entero, con los ejercicios de todos los subapartados mezclados. Cada subapartado de la teoría tiene sus propios problemas tipo.`
    : `Todos los ejercicios de la PAU de este apartado (2017-2026, de todas las comunidades), ordenados por tipos. Son los mismos que en la <a href="selectividad.html?a=${aps[0]}#lista">tabla con filtros</a>.`;

  /* ---------- estado común ---------- */
  const est = Object.assign({bien:[], repasar:[]}, lee(CLAVE) || {});
  const guardaEst = () => guarda(CLAVE, {bien:est.bien, repasar:est.repasar});
  const arriba = el => { const r = el.getBoundingClientRect(); if(r.top < 0 || r.top > innerHeight * .6) el.scrollIntoView({block:"start"}); };
  const etiquetaPreg = e => (funcion(e).length ? ` <span class="tpau-qp">· ${esc(funcion(e).join(", "))}</span>` : "") + (preguntas(e).length ? ` <span class="tpau-qp">· te preguntan: ${esc(preguntas(e).join(", "))}</span>` : "");
  const titulo = e => e.suelto ? esc(e.c) : `${esc(e.c)} · ${esc(e.cv)} ${e.y}`;

  /* ---------- un ejercicio detrás de otro, dentro de una caja ---------- */
  function corredor(caja, alSalir){
    let cola = [], i = 0, nombre = "";
    function pinta(){
      if(i >= cola.length) return final();
      const e = cola[i], t = tipoDe(e);
      const ap = e.suelto ? e.ap : AP.get(e.n);
      const solAp = ap && ap.sol ? `<div class="tpau-solap"><p class="tpau-nota">Resuelto en los apuntes (${esc(ap.origen)}):</p>${ap.b !== e.b && !e.suelto ? `<div class="tpau-enunap">${ap.b}</div>` : ""}${ap.sol}</div>` : "";
      const sol = e.sol
        ? `<article class="hojaex">${e.sol}</article>${solAp ? `<details class="tpau-mas"><summary>Cómo se resuelve en los apuntes</summary>${solAp}</details>` : ""}`
        : solAp || `<p class="tpau-sinsol">Este ejercicio no está resuelto a mano en la web.</p>`;
      const otro = e.u ? `<a class="pau-otro" href="${esc(e.u)}" target="_blank" rel="noopener">Solución de otro profe <span class="vh">(PDF, se abre en otra pestaña)</span></a>` : "";
      const aviso = noEntra(t.s) ? `<p class="recuadro aviso">Este tipo no entra en la PAU de Andalucía; está para que lo conozcas.</p>`
        : noEsteAno(t.s) ? `<p class="recuadro aviso">Plantear la función a partir del enunciado no entra en 2026-27.</p>` : "";
      const enlace = e.suelto ? (e.base ? `<a class="tpau-n" href="selectividad.html?desde=${pagina}&amp;ej=selectividad#e${e.base}">el ejercicio entero: nº ${e.base} en la tabla</a>` : "")
        : `<a class="tpau-n" href="selectividad.html#e${e.n}" target="_blank" rel="noopener">nº ${e.n} en la tabla</a>`;
      caja.innerHTML = `
        <div class="tpau-ej" tabindex="-1">
          <div class="tpau-cab"><p class="tpau-donde"><b>${esc(nombre || nombreTipo(t))}</b>${etiquetaPreg(e)}</p><p class="tpau-pos">${i+1} / ${cola.length}</p></div>
          <div class="tpau-barra" aria-hidden="true"><span style="width:${100*i/cola.length}%"></span></div>
          ${aviso}
          <p class="tpau-origen">${titulo(e)}${e.suelto ? "" : ` <span class="pau-nivel n${e.lv}" title="Dificultad">${PUNTOS[e.lv]} ${NIVEL[e.lv]}</span>`} ${enlace}</p>
          <div class="tpau-enun pau-enun">${e.b}</div>
          <div class="tpau-acc">
            <button type="button" class="boton azul" data-acc="ver">Ver la solución</button>
            <button type="button" class="boton fino" data-acc="saltar">${i+1 < cola.length ? "Siguiente" : "Terminar"}</button>
            ${i ? `<button type="button" class="boton fino" data-acc="atras">Anterior</button>` : ""}
            <button type="button" class="boton fino" data-acc="salir">Volver</button>
          </div>
          <div class="tpau-sol" hidden>
            ${sol}${otro ? `<p>${otro}</p>` : ""}
            <p class="tpau-pregunta">¿Te ha salido?</p>
            <div class="tpau-acc">
              <button type="button" class="boton tpau-bien" data-acc="bien">Me ha salido</button>
              <button type="button" class="boton tpau-mal" data-acc="mal">Lo tengo que repasar</button>
            </div>
          </div>
        </div>`;
      compone(caja);
    }
    function final(){
      const bien = cola.filter(e => est.bien.includes(e.n)), mal = cola.filter(e => est.repasar.includes(e.n));
      caja.innerHTML = `
        <div class="tpau-final" tabindex="-1">
          <p class="tpau-donde"><b>Terminado</b></p>
          <p>Te han salido <b>${bien.length}</b> de ${cola.length}.${mal.length ? ` Tienes que repasar ${mal.length}:` : ""}</p>
          ${mal.length ? `<ul class="tpau-repasa">${mal.map(e => `<li>${titulo(e)}</li>`).join("")}</ul>` : ""}
          <div class="tpau-acc">
            ${mal.length ? `<button type="button" class="boton azul" data-acc="repetir">Repetir los que tengo que repasar</button>` : ""}
            <button type="button" class="boton fino" data-acc="salir">Volver</button>
          </div>
        </div>`;
    }
    function marca(bien){
      const n = cola[i].n;
      est.bien = est.bien.filter(x => x !== n); est.repasar = est.repasar.filter(x => x !== n);
      (bien ? est.bien : est.repasar).push(n); guardaEst();
      if(bien && typeof n === "number"){ const H = new Set(lee(HECHOS_CLAVE) || []); H.add(n); guarda(HECHOS_CLAVE, [...H]); }
      i++; pinta(); arriba(caja);
    }
    caja.addEventListener("click", ev => {
      const b = ev.target.closest("button[data-acc]"); if(!b || !caja.contains(b) || !cola.length) return;
      const acc = b.dataset.acc;
      if(acc === "ver"){ const s = $(".tpau-sol", caja); s.hidden = false; b.hidden = true; s.scrollIntoView({block:"nearest"}); $(".tpau-bien", caja).focus({preventScroll:true}); }
      else if(acc === "saltar"){ i++; pinta(); arriba(caja); }
      else if(acc === "atras"){ i = Math.max(0, i-1); pinta(); arriba(caja); }
      else if(acc === "bien") marca(true);
      else if(acc === "mal") marca(false);
      else if(acc === "repetir"){ cola = cola.filter(e => est.repasar.includes(e.n)); i = 0; pinta(); arriba(caja); }
      else if(acc === "salir"){ cola = []; alSalir(); arriba(caja); }
    });
    return { empieza(xs, desde, nom){ cola = xs; i = desde || 0; nombre = nom || ""; pinta(); arriba(caja); const ej = $(".tpau-ej", caja); if(ej) ej.focus({preventScroll:true}); } };
  }

  /* ---------- un subapartado de la teoría: sus problemas tipo y todos sus ejercicios ---------- */
  subs.forEach(div => {
    const a = +div.dataset.a, s0 = div.dataset.s || null;
    const t = TIPOS.find(x => x.a === a && x.s === s0); if(!t) return;
    const s = s0 || APT[a];
    const conTitulo = div.previousElementSibling && div.previousElementSibling.classList.contains("tpau-h3");
    const viejo = div.querySelector(".pau-enlace"); if(viejo) viejo.hidden = true;
    $$(".tpau-carga", div).forEach(x => x.remove());
    const zona = document.createElement("div"); zona.className = "tpau tpau-en-sub"; div.appendChild(zona);
    const tipos = cubre(t.ex);
    /* el ejemplo resuelto de este subapartado, si es uno de los ejercicios: se marca para no repetirlo */
    const delEjemplo = new Set();
    $$(".ejemplo", div).forEach(art => { const o = art.textContent.slice(0, 400).toLowerCase();
      t.ex.forEach(e => { if(o.includes(String(e.y)) && o.includes(e.c.split(/[ .]/)[0].toLowerCase().slice(0, 6))) delEjemplo.add(e.n); }); });
    const run = corredor(zona, portadaSub);
    function portadaSub(){
      const cnt = {}; t.ex.forEach(e => preguntas(e).forEach(q => cnt[q] = (cnt[q] || 0) + 1));
      const hechos = t.ex.filter(e => est.bien.includes(e.n)).length;
      zona.innerHTML = `
        <div class="tpau-cabsub"><h4>${conTitulo ? "Ejercicios de la PAU de este tipo" : `Selectividad: ${esc(s)}`}</h4>
          <p>${t.ex.length} ejercicios de la PAU${hechos ? ` · <b class="tpau-ok">${hechos} te han salido</b>` : ""} · <a href="${enlaceTabla(t)}">verlos en la tabla</a></p></div>
        <div class="tpau-dos">
          <div>
            <p class="tpau-col"><b>En clase: los problemas tipo</b> <span>(${tipos.length}, sin repetir: entre todos sale cada pregunta y cada tipo de función)</span></p>
            <ol class="tpau-lista">${tipos.map((e, k) => `<li><button type="button" class="tpau-abre" data-k="${k}">${titulo(e)}</button>${etiquetaPreg(e)}${delEjemplo.has(e.n) ? ` <span class="tpau-yaej">· es el ejemplo resuelto de arriba</span>` : ""}</li>`).join("")}</ol>
            <button type="button" class="boton azul" data-ir="clase">Hacerlos uno detrás de otro</button>
          </div>
          <div>
            <p class="tpau-col"><b>En casa: practica</b> <span>(todos los de este subapartado)</span></p>
            <div class="tpau-acc">
              <button type="button" class="boton fino" data-ir="casa">Todos (${t.ex.length})</button>
              ${t.ex.some(e => est.repasar.includes(e.n)) ? `<button type="button" class="boton fino" data-ir="repasar">Los que tengo que repasar</button>` : ""}
            </div>
            <p class="tpau-o">O solo los que te preguntan…</p>
            <div class="tpau-pregs">${PREG.map(([q]) => q).filter(q => cnt[q]).map(q => `<button type="button" class="tpau-preg" data-q="${esc(q)}">${esc(q)} <small>${cnt[q]}</small></button>`).join("")}</div>
          </div>
        </div>`;
    }
    zona.addEventListener("click", ev => {
      const b = ev.target.closest("button"); if(!b || b.dataset.acc) return;
      if(b.dataset.ir === "clase") run.empieza(tipos, 0, `${s}: problemas tipo`);
      else if(b.dataset.ir === "casa") run.empieza(t.ex, 0, s);
      else if(b.dataset.ir === "repasar") run.empieza(t.ex.filter(e => est.repasar.includes(e.n)), 0, `${s}: para repasar`);
      else if(b.classList.contains("tpau-abre")) run.empieza(tipos, +b.dataset.k, `${s}: problemas tipo`);
      else if(b.classList.contains("tpau-preg")) run.empieza(t.ex.filter(e => preguntas(e).includes(b.dataset.q)), 0, `${s}: te preguntan ${b.dataset.q}`);
    });
    portadaSub(); compone(zona);
  });

  /* ---------- la sección del final: el apartado entero ---------- */
  const runG = corredor(caja, portada);
  function portada(){
    const nRep = est.repasar.filter(n => TODOS.some(e => e.n === n)).length;
    const lista = subs.length ? "" : TIPOS.map((t, k) => {
      const cnt = {}; t.ex.forEach(e => preguntas(e).forEach(q => cnt[q] = (cnt[q] || 0) + 1));
      const chips = PREG.map(([q]) => q).filter(q => cnt[q]).map(q => `<button type="button" class="tpau-preg" data-k="${k}" data-q="${esc(q)}">${esc(q)} <small>${cnt[q]}</small></button>`).join("");
      const aviso = noEntra(t.s) ? ` <span class="tpau-aviso">no entra en Andalucía</span>` : noEsteAno(t.s) ? ` <span class="tpau-aviso">no entra en 2026-27</span>` : "";
      return `<li><button type="button" class="tpau-tipo" data-k="${k}"><span class="tpau-nom">${esc(nombreTipo(t))}</span>${aviso}</button>
        <span class="tpau-cuenta">${t.ex.length} ${t.ex.length === 1 ? "ejercicio" : "ejercicios"}</span>
        ${t.a ? `<a class="tpau-tabla" href="${enlaceTabla(t)}">en la tabla</a>` : ""}
        ${chips ? `<div class="tpau-pregs"><span>Qué te preguntan:</span> ${chips}</div>` : ""}</li>`; }).join("");
    const extra = subs.length && TIPOS.some(t => !subs.some(d => +d.dataset.a === t.a && (d.dataset.s || null) === t.s))
      ? `<p class="tpau-o">Subtipos que no tienen subapartado en la teoría:</p><ul class="tpau-otros">${TIPOS.map((t, k) => subs.some(d => +d.dataset.a === t.a && (d.dataset.s || null) === t.s) ? "" : `<li><button type="button" class="tpau-tipo" data-k="${k}">${esc(nombreTipo(t))}</button> <span class="tpau-cuenta">${t.ex.length}</span></li>`).join("")}</ul>` : "";
    caja.innerHTML = `
      <div class="tpau-portada">
        <p class="tpau-resumen"><b>${TODOS.length} ejercicios</b> de ${TIPOS.length} ${TIPOS.length === 1 ? "subtipo" : "subtipos"}.</p>
        <div class="tpau-empezar">
          <button type="button" class="boton azul" data-modo="tipos">Todos los problemas tipo (${NTIPOS})</button>
          <button type="button" class="boton fino" data-modo="azar">10 al azar</button>
          <button type="button" class="boton fino" data-modo="todos">Todos (${TODOS.length})</button>
          ${nRep ? `<button type="button" class="boton fino" data-modo="repasar">Los que tengo que repasar (${nRep})</button>` : ""}
        </div>
        ${lista ? `<p class="tpau-o">O elige un subtipo, o dentro de él lo que te preguntan:</p><ol class="tpau-tipos">${lista}</ol>` : extra}
      </div>`;
  }
  caja.addEventListener("click", ev => {
    const b = ev.target.closest("button"); if(!b || b.dataset.acc) return;
    const m = b.dataset.modo;
    if(m === "tipos") runG.empieza(TIPOS.flatMap(t => cubre(t.ex)), 0, "Problemas tipo de todo el apartado");
    else if(m === "todos") runG.empieza(TODOS.slice(), 0, "");
    else if(m === "azar") runG.empieza(TODOS.slice().sort(() => Math.random() - .5).slice(0, 10), 0, "Repaso al azar");
    else if(m === "repasar") runG.empieza(TODOS.filter(e => est.repasar.includes(e.n)), 0, "Para repasar");
    else if(b.classList.contains("tpau-tipo")) runG.empieza(TIPOS[+b.dataset.k].ex, 0, "");
    else if(b.classList.contains("tpau-preg")) runG.empieza(TIPOS[+b.dataset.k].ex.filter(e => preguntas(e).includes(b.dataset.q)), 0, "");
  });
  portada();
}
})();
