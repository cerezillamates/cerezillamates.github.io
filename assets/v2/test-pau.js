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
  "derivabilidad":"V", "curvatura":"K"
};
const pagina = (location.pathname.split("/").pop() || "").replace(/\.html$/, "");
const REGLA = PAGINAS[pagina];
const sec = document.getElementById("selectividad");
if(!REGLA || !sec) return;

const HECHOS_CLAVE = "mates:pau-analisis:hechos";
const CLAVE = "mates:test-pau:" + pagina;
const PUNTOS = ["", "•", "••", "•••"], NIVEL = ["", "Básico", "Medio", "Alto"];

/* ---------- carga perezosa de KaTeX y de los datos ---------- */
const script = src => new Promise((ok, mal) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = mal; document.head.appendChild(s); });
let cargando = null;
function carga(){
  if(!cargando) cargando = Promise.all([
    window.katex ? null : script("../../assets/katex/katex.min.js"),
    window.PAU ? null : script("pau/datos.js?v=20261129b")
  ]);
  return cargando;
}
const compone = el => { if(window.Mates) Mates.formulas(el); if(window.pintaGrafs) pintaGrafs(el); };

/* ---------- arranque ---------- */
const caja = document.createElement("div");
caja.className = "tpau";
caja.innerHTML = `<p class="tpau-carga">Cargando los ejercicios de selectividad…</p>`;
const intro = sec.querySelector("h2 + p");
const lista = sec.querySelector("ol.pau-sel");
(lista || sec.lastElementChild).before(caja);

const empieza = () => carga().then(monta).catch(() => { caja.innerHTML = `<p class="tpau-carga">No se han podido cargar los ejercicios. Están en la <a href="selectividad.html#lista">tabla con filtros</a>.</p>`; });
if(location.hash === "#selectividad" || !("IntersectionObserver" in window)) empieza();
else { const io = new IntersectionObserver(es => { if(es.some(e => e.isIntersecting)){ io.disconnect(); empieza(); } }, {rootMargin:"1500px 0px"}); io.observe(sec); }

function monta(){
  const P = window.PAU; if(!P) throw new Error("sin datos");
  const APT = P.apartados, ORDEN = P.subtipos || {};
  const aps = Array.isArray(REGLA) ? REGLA : [...new Set(P.ex.filter(e => e.L.includes(REGLA)).map(e => e.a))].sort((a,b) => a-b);
  const entra = e => !e.ne && (Array.isArray(REGLA) ? REGLA.includes(e.a) : e.L.includes(REGLA));
  const valor = e => (e.sol ? 0 : 2) + (e.c === "Andalucía" ? 0 : 1);   // primero los resueltos a mano y los de Andalucía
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
  const TODOS = TIPOS.flatMap(t => t.ex);
  if(!TODOS.length){ caja.innerHTML = ""; return; }
  const varios = aps.length > 1;
  const nombreTipo = t => t.s === null ? APT[t.a] : (varios ? `${APT[t.a]} · ` : "") + t.s;
  const tipoDe = e => TIPOS.find(t => t.a === e.a && (t.s === null || t.s === e.s));
  const enlaceTabla = t => `selectividad.html?a=${t.a}${t.s === null ? `&t=${REGLA}` : `&s=${encodeURIComponent(t.s)}`}#lista`;
  const noEntra = s => /no entra/i.test(s || ""), noEsteAno = s => /^Plantear/i.test(s || "");

  if(lista) lista.hidden = true;
  if(intro) intro.innerHTML = `Todos los ejercicios de la PAU de este apartado (2017-2026, de todas las comunidades), ordenados por tipos. Son los mismos que en la <a href="selectividad.html?a=${aps[0]}#lista">tabla con filtros</a>.`;

  /* ---------- estado ---------- */
  let HECHOS = new Set(lee(HECHOS_CLAVE) || []);
  const est = Object.assign({bien:[], repasar:[]}, lee(CLAVE) || {});
  const guardaEst = () => guarda(CLAVE, {bien:est.bien, repasar:est.repasar});
  let cola = [], i = 0, modo = "";

  /* ---------- portada del test: los tipos ---------- */
  function portada(){
    const filas = TIPOS.map((t, k) => {
      const hechos = t.ex.filter(e => est.bien.includes(e.n)).length;
      const aviso = noEntra(t.s) ? ` <span class="tpau-aviso">no entra en Andalucía</span>` : noEsteAno(t.s) ? ` <span class="tpau-aviso">no entra en 2026-27</span>` : "";
      return `<li><button type="button" class="tpau-tipo" data-k="${k}"><span class="tpau-nom">${esc(nombreTipo(t))}</span>${aviso}</button>
        <span class="tpau-cuenta">${t.ex.length} ${t.ex.length === 1 ? "ejercicio" : "ejercicios"}${hechos ? ` · <b>${hechos} ${hechos === 1 ? "me ha salido" : "me han salido"}</b>` : ""}</span>
        <a class="tpau-tabla" href="${enlaceTabla(t)}">en la tabla</a></li>`;
    }).join("");
    const nRep = est.repasar.filter(n => TODOS.some(e => e.n === n)).length;
    caja.innerHTML = `
      <div class="tpau-portada">
        <p class="tpau-resumen"><b>${TODOS.length} ejercicios</b> de ${TIPOS.length} ${TIPOS.length === 1 ? "tipo" : "tipos"}. ${TODOS.filter(e => e.sol).length} resueltos a mano; el resto, con la solución de otro profe.</p>
        <div class="tpau-empezar">
          <button type="button" class="boton azul" data-modo="uno">Un ejercicio de cada tipo (${TIPOS.length})</button>
          <button type="button" class="boton fino" data-modo="todos">Todos, tipo a tipo (${TODOS.length})</button>
          ${nRep ? `<button type="button" class="boton fino" data-modo="repasar">Los que tengo que repasar (${nRep})</button>` : ""}
        </div>
        <p class="tpau-o">O elige un tipo:</p>
        <ol class="tpau-tipos">${filas}</ol>
      </div>`;
  }

  /* ---------- un ejercicio ---------- */
  function pinta(){
    if(i >= cola.length) return final();
    const e = cola[i], t = tipoDe(e), k = TIPOS.indexOf(t);
    const sol = e.sol
      ? `<article class="hojaex">${e.sol}</article>`
      : `<p class="tpau-sinsol">Este ejercicio no está resuelto a mano en la web.</p>`;
    const otro = e.u ? `<a class="pau-otro" href="${esc(e.u)}" target="_blank" rel="noopener">Solución de otro profe <span class="vh">(PDF, se abre en otra pestaña)</span></a>` : "";
    const aviso = noEntra(t.s) ? `<p class="recuadro aviso">Este tipo no entra en la PAU de Andalucía; está para que lo conozcas.</p>`
      : noEsteAno(t.s) ? `<p class="recuadro aviso">Plantear la función a partir del enunciado no entra en 2026-27.</p>` : "";
    caja.innerHTML = `
      <div class="tpau-ej" tabindex="-1">
        <div class="tpau-cab">
          <p class="tpau-donde">${modo === "todos" || modo === "tipo" ? `Tipo ${k+1} de ${TIPOS.length}` : `Ejercicio ${i+1} de ${cola.length}`} · <b>${esc(nombreTipo(t))}</b></p>
          <p class="tpau-pos">${i+1} / ${cola.length}</p>
        </div>
        <div class="tpau-barra" aria-hidden="true"><span style="width:${100*i/cola.length}%"></span></div>
        ${aviso}
        <p class="tpau-origen">${esc(e.c)} · ${esc(e.cv)} ${e.y} <span class="pau-nivel n${e.lv}" title="Dificultad">${PUNTOS[e.lv]} ${NIVEL[e.lv]}</span>
          <a class="tpau-n" href="selectividad.html?desde=${pagina}&amp;ej=selectividad#e${e.n}">nº ${e.n} en la tabla</a></p>
        <div class="tpau-enun pau-enun">${e.b}</div>
        <div class="tpau-acc">
          <button type="button" class="boton azul" data-acc="ver">Ver la solución</button>
          <button type="button" class="boton fino" data-acc="saltar">Saltar</button>
          ${i ? `<button type="button" class="boton fino" data-acc="atras">Anterior</button>` : ""}
          <button type="button" class="boton fino" data-acc="salir">Salir del test</button>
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
        <p class="tpau-donde"><b>Test terminado</b></p>
        <p>Te han salido <b>${bien.length}</b> de ${cola.length}.${mal.length ? ` Tienes que repasar ${mal.length}:` : ""}</p>
        ${mal.length ? `<ul class="tpau-repasa">${mal.map(e => `<li>${esc(nombreTipo(tipoDe(e)))}: ${esc(e.c)} · ${esc(e.cv)} ${e.y} <a href="selectividad.html?desde=${pagina}&amp;ej=selectividad#e${e.n}">nº ${e.n}</a></li>`).join("")}</ul>` : ""}
        <div class="tpau-acc">
          ${mal.length ? `<button type="button" class="boton azul" data-modo="repasar">Repetir los que tengo que repasar</button>` : ""}
          <button type="button" class="boton fino" data-acc="salir">Volver a los tipos</button>
        </div>
      </div>`;
    $(".tpau-final", caja).focus({preventScroll:true});
  }

  const arriba = () => { const r = caja.getBoundingClientRect(); if(r.top < 0 || r.top > innerHeight * .6) caja.scrollIntoView({block:"start"}); };
  function inicia(m, k){
    modo = m;
    if(m === "uno") cola = TIPOS.map(t => t.ex[0]);
    else if(m === "todos") cola = TODOS.slice();
    else if(m === "tipo") cola = TIPOS[k].ex.slice();
    else cola = TODOS.filter(e => est.repasar.includes(e.n));
    i = 0; pinta(); arriba(); const ej = $(".tpau-ej", caja); if(ej) ej.focus({preventScroll:true});
  }
  function marca(bien){
    const n = cola[i].n;
    est.bien = est.bien.filter(x => x !== n); est.repasar = est.repasar.filter(x => x !== n);
    (bien ? est.bien : est.repasar).push(n); guardaEst();
    HECHOS = new Set(lee(HECHOS_CLAVE) || []);
    if(bien) HECHOS.add(n); guarda(HECHOS_CLAVE, [...HECHOS]);
    i++; pinta(); arriba();
  }

  caja.addEventListener("click", ev => {
    const b = ev.target.closest("button"); if(!b) return;
    if(b.dataset.modo) return inicia(b.dataset.modo);
    if(b.classList.contains("tpau-tipo")) return inicia("tipo", +b.dataset.k);
    const acc = b.dataset.acc;
    if(acc === "ver"){ const s = $(".tpau-sol", caja); s.hidden = false; b.hidden = true; const sl = $('[data-acc="saltar"]', caja); if(sl) sl.textContent = "Siguiente sin marcar"; s.scrollIntoView({block:"nearest"}); $(".tpau-bien", caja).focus({preventScroll:true}); }
    else if(acc === "saltar"){ i++; pinta(); arriba(); }
    else if(acc === "atras"){ i = Math.max(0, i-1); pinta(); arriba(); }
    else if(acc === "bien") marca(true);
    else if(acc === "mal") marca(false);
    else if(acc === "salir"){ portada(); arriba(); }
  });
  portada();
}
})();
