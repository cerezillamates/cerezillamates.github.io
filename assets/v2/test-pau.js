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
  "limites":[1], "graficas":[2], "continuidad":[2,3], "asintotas":[4], "derivadas":[5,2], "tangente":[6],
  "monotonia":[7,8], "optimizacion":[9], "estudio":[10,11,12],
  "parametros-condiciones":[13], "primitivas":[15,14], "barrow":[16,17,18,19],
  "curvatura":/curvatura|c[oó]ncav|convex|inflexi/
};
const pagina = (location.pathname.split("/").pop() || "").replace(/\.html$/, "");
const REGLA = PAGINAS[pagina];
const sec = document.getElementById("selectividad");
if(!REGLA || !sec) return;
/* los ejercicios sueltos de cada apartado están en la página única de selectividad: los enlaces antiguos a #selectividad llevan allí, ya filtrados */
const SELEC_URL = "selectividad.html" + (Array.isArray(REGLA) ? "?a=" + REGLA[0] : "") + "#lista";
if(location.hash === "#selectividad"){ location.replace(SELEC_URL); return; }

const HECHOS_CLAVE = "mates:pau-analisis:hechos";
const CLAVE = "mates:test-pau:" + pagina;
const PUNTOS = ["", "•", "••", "•••"], NIVEL = ["", "Básico", "Medio", "Alto"];

/* ---------- «Ejercicios de aplicación» y «Ejercicios de examen» se funden con Selectividad ----------
   Los ejercicios de la PAU que había en esas secciones (con su solución de los apuntes) pasan al test;
   los básicos y medios que no son de la PAU se quedan plegados al final. El HTML no se toca. */
const APUNTES = [], POSIBLES = [];
const basicos = [];
["entrenamiento", "pau"].forEach(id => {
  const s = document.getElementById(id); if(!s) return;
  $$("ol.ejercicios > li", s).forEach(li => {
    const o = li.querySelector(".origen");
    if(!o && li.dataset.posible){ const c = li.cloneNode(true); const det = c.querySelector("details.sol"); let sol = "";
      if(det){ const sm = det.querySelector("summary"); if(sm) sm.remove(); sol = det.innerHTML; det.remove(); }
      c.querySelectorAll(".nivel").forEach(x => x.remove());
      POSIBLES.push({s: li.dataset.posible, tema: li.dataset.tema || "", b: c.innerHTML.trim(), sol}); return; }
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
  /* los básicos y medios, que no son de la PAU, se ven en «Para repasar» */
  const d = document.createElement("details"); d.className = "repaso-d"; d.id = "aplicacion";
  d.innerHTML = `<summary>Ejercicios de aplicación (${basicos.length})</summary><ol class="ejercicios"></ol>`;
  basicos.forEach(li => d.querySelector("ol").appendChild(li));
  const ent = document.getElementById("entrenamiento"), rep = document.getElementById("repasar");
  if(ent && ent.parentNode) ent.before(d); else if(rep) rep.appendChild(d); else sec.appendChild(d);
}
/* una fila con las tarjetas de la página, para ir directo a cada una */
{ const teo = document.getElementById("teoria"), ts = $$(".tarjeta-tipo[id]", teo || document);
  if(teo && ts.length > (document.body.classList.contains("marco") ? 0 : 1)){ const nav = document.createElement("nav"); nav.className = "tarjetas-nav"; nav.setAttribute("aria-label", "Tarjetas de esta página");
    /* data-con: la tarjeta va dentro del subapartado de otra (una sola ficha arriba; se pasa con las flechas) */
    nav.innerHTML = ts.map(t => { if(t.dataset.con) return ""; if(t.dataset.nav) return `<a href="#${t.id}">${esc(t.dataset.nav)}</a>`; const h = t.querySelector("h3"); if(!h) return ""; const c = h.cloneNode(true); c.querySelectorAll(".katex-mathml").forEach(x => x.remove());
      const n = c.textContent.trim(), k = h.querySelector(".katex") && n.indexOf(":"); return `<a href="#${t.id}">${k > 0 ? n.slice(0, k) : n}</a>`; }).join("");
    const h2 = teo.querySelector("h2"); (h2 || teo.firstChild).after(nav);
    /* la ficha de la tarjeta en la que estás se marca mientras bajas */
    let pend = false; const marca = () => { pend = false; if(document.body.classList.contains("por-pantallas")) return; let act = null; ts.forEach(t => { if(t.getBoundingClientRect().top <= 150) act = t; });
      if(act && act.getBoundingClientRect().bottom < 150) act = null;
      $$("a", nav).forEach(a => a.classList.toggle("actual", !!act && a.getAttribute("href") === "#" + act.id)); };
    window.addEventListener("scroll", () => { if(!pend){ pend = true; requestAnimationFrame(marca); } }, {passive: true}); marca(); } }
/* un solo botón de la PAU por apartado: los ejercicios de sus subapartados (sub-tarjeta) y de las tarjetas que siguen (data-con)
   van todos detrás de la primera tarjeta, cada grupo con su título */
if(!window.PAU_GENERANDO){
  const nombre = el => { const h = el.querySelector(":scope > h3, :scope > h4"); if(!h) return ""; const c = h.cloneNode(true); c.querySelectorAll(".katex-mathml").forEach(x => x.remove()); return c.textContent.trim(); };
  const titula = (sub, nom) => { const p = sub.previousElementSibling; if(p && p.matches("h4.tpau-h4")) return p; const h = document.createElement("h4"); h.className = "tpau-h4"; h.textContent = nom; return h; };
  $$(".tarjeta-tipo").forEach(t => {
    const dest = (t.dataset.con && document.getElementById(t.dataset.con)) || t;
    const grupos = [];
    const propio = t.querySelector(":scope > .tpau-sub"); if(propio) grupos.push([propio, nombre(t)]);
    $$(".sub-tarjeta", t).forEach(st => { if(st.parentElement.closest(".tarjeta-tipo, .sub-tarjeta") !== t) return; const x = st.querySelector(":scope > .tpau-sub"); if(x) grupos.push([x, nombre(st) || nombre(t), st]); });
    if(dest === t && (!grupos.length || (grupos.length === 1 && !grupos[0][2]))) return;
    if(dest !== t){ const d0 = dest.querySelector(":scope > .tpau-sub"); if(d0){ const h0 = titula(d0, nombre(dest)); dest.append(h0, d0); } }
    grupos.forEach(([x, nom, st]) => { const h = titula(x, nom); dest.append(h, x);
      /* un subapartado que solo tenía ejercicios se queda vacío: fuera */
      if(st && [...st.children].every(c => c.matches("h4, span, p.hilo-graf"))) st.hidden = true; });
  });
}
/* subapartados que solo tienen ejercicios (y algún ejemplo plegado): de dos en dos */
$$(".tarjeta-tipo > .sub-tarjeta").forEach(st => { if(st.querySelector(":scope > .tpau-sub") && [...st.children].every(x => x.matches("h4, .tpau-sub, details, span, p.hilo-graf"))){ st.classList.add("solo-ej"); st.parentElement.classList.add("con-solos"); } });
/* tarjetas que se voltean: delante la teoría, detrás sus ejercicios de la PAU (la página queda más corta y se ve su estructura) */
if(!window.PAU_GENERANDO) $$(".sub-tarjeta, .tarjeta-tipo").forEach(st => {
  const subs = [...st.querySelectorAll(":scope > .tpau-sub, :scope > h4.tpau-h4")], sub = subs.find(x => x.matches(".tpau-sub"));
  if(!sub || st.classList.contains("solo-ej")) return;
  const tit = st.querySelector(":scope > h4:not(.tpau-h4), :scope > h3");
  let resto = [...st.children].filter(x => !subs.includes(x) && x !== tit && !(st.matches(".tarjeta-tipo") && x.matches(".sub-tarjeta")));
  /* si toda la teoría está en sus subapartados (o hay solo un ancla además), van ellos delante */
  if(resto.every(x => x.matches("span[id]") && !x.textContent.trim())) resto = [...st.children].filter(x => x.matches(".sub-tarjeta") && !x.hidden && !x.matches(".con-volteo"));
  if(!resto.length) return;
  const v = document.createElement("div"); v.className = "volteo";
  const fr = document.createElement("div"); fr.className = "cara frente";
  const dr = document.createElement("div"); dr.className = "cara dorso";
  (resto[0]).before(v); resto.forEach(x => fr.append(x)); dr.append(...subs); v.append(fr, dr);
  st.classList.add("con-volteo");
  const b = document.createElement("button"); b.type = "button"; b.className = "voltea"; b.textContent = "PAU";
  const pon = () => { const n = dr.querySelectorAll(".tpau-nb").length; b.textContent = v.classList.contains("vuelta") ? "Volver a la teoría" : "PAU" + (n ? " (" + n + ")" : ""); b.classList.toggle("al-dorso", v.classList.contains("vuelta")); };
  new MutationObserver(pon).observe(dr, {childList: true, subtree: true});
  b.addEventListener("click", () => { v.classList.toggle("vuelta"); pon(); fr.inert = v.classList.contains("vuelta"); dr.inert = !v.classList.contains("vuelta"); window.dispatchEvent(new Event("resize")); });
  dr.inert = true;
  const fila = document.createElement("div"); fila.className = "titulo-volteo"; if(tit) fila.append(tit); fila.append(b); v.before(fila);
});
/* si se llega a un ejercicio por un enlace, se ve el dorso */
if(location.hash) { const el = document.getElementById(location.hash.slice(1)); const v = el && el.closest(".volteo"); if(v && el.closest(".dorso")) v.classList.add("vuelta"); }
/* cada tarjeta, una pantalla: se ve una tarjeta entera cada vez, y «Más problemas de selectividad» en la última;
   las fichas de arriba y los botones de abajo pasan de una a otra */
if(!window.PAU_GENERANDO){ const teo = document.getElementById("teoria"), nav = teo && teo.querySelector(":scope > .tarjetas-nav");
  const hijos = teo ? [...teo.children].filter(x => x !== nav && !x.matches("h2")) : [], grupos = [];
  /* un ancla suelta (span vacío con id) va con la tarjeta que la sigue: así no sale una pantalla vacía y el enlace abre esa tarjeta */
  let anclas = [];
  hijos.forEach(x => { if(x.matches("span[id]") && !x.textContent.trim()){ anclas.push(x); return; }
    if(x.matches(".tarjeta-tipo[id], details[id]") || !grupos.length){ grupos.push({t: x, els: [...anclas, x]}); anclas = []; } else { grupos[grupos.length - 1].els.push(...anclas, x); anclas = []; } });
  if(anclas.length && grupos.length) grupos[grupos.length - 1].els.push(...anclas);
  const txt = h => { if(!h) return ""; const c = h.cloneNode(true); c.querySelectorAll(".katex-mathml").forEach(x => x.remove()); return c.textContent.trim(); };
  const nomG = g => { const h = g.t.querySelector(":scope > h3, :scope > summary, :scope > .titulo-volteo > h3"), n = txt(h), k = h && h.querySelector(".katex") ? n.indexOf(":") : -1;
    return (k > 0 ? n.slice(0, k) : n) || "Siguiente"; };
  /* una tarjeta entera por pantalla, aunque sea larga: no se parte */
  const PAGS = grupos.map(g => ({g, nom: nomG(g)})), fijo = x => x.matches("h3, .titulo-volteo");
  /* «Más problemas de selectividad», en su propia pantalla, la última */
  const selec = document.getElementById("selectividad");
  if(selec){ selec.hidden = true; selec.classList.add("oculta-pant"); }
  /* vista: fichas (por defecto) o todo seguido; se recuerda */
  let seguido = false; try { seguido = localStorage.getItem("mates:vista") === "seguido"; } catch(err) {}
  const botonVista = txt => { const b = document.createElement("button"); b.type = "button"; b.className = "vista-boton"; b.textContent = txt;
    b.addEventListener("click", () => { try { localStorage.setItem("mates:vista", seguido ? "fichas" : "seguido"); } catch(err) {} location.reload(); }); return b; };
  if(nav && grupos.length > 1 && seguido) nav.append(botonVista("Ver en fichas"));
  if(nav && grupos.length > (document.body.classList.contains("marco") ? 0 : 1) && !seguido){
    document.body.classList.add("por-pantallas");
    { const bar = document.querySelector("header.barra"), fija = () => { if(bar) document.documentElement.style.setProperty("--alto-barra", bar.getBoundingClientRect().height + "px"); }; fija(); window.addEventListener("resize", fija); }
    grupos.forEach(g => { if(g.t.tagName === "DETAILS" && !nav.querySelector(`a[href="#${g.t.id}"]`)) nav.insertAdjacentHTML("beforeend", `<a href="#${g.t.id}">${esc(nomG(g))}</a>`); });
    if(selec) nav.insertAdjacentHTML("beforeend", `<a href="${SELEC_URL}" class="ficha-selec">Todos los ejercicios de la PAU</a>`);
    nav.append(botonVista("Ver todo seguido"));
    const pie = document.createElement("div"); pie.className = "pantalla-pie";
    /* las fichas, por su número: el nombre va escrito en la propia ficha */
    const MARCO = document.body.classList.contains("marco");   /* en la carpeta de papel (marco.js), los separadores llevan el nombre */
    if(!MARCO) $$("a:not(.ficha-selec)", nav).forEach((a, k) => { a.title = a.textContent; a.setAttribute("aria-label", `Ficha ${k + 1}: ${a.textContent}`); a.textContent = k + 1; });
    { const x = nav.querySelector(".ficha-selec"); if(x) x.textContent = "Todos los ejercicios de la PAU"; }
    /* en la primera y en la última ficha se pasa al apartado de al lado (los enlaces de .siguiente) */
    const vecino = (sel, cl, antes, tras) => { const v = document.querySelector("nav.siguiente " + sel); return v ? `<a class="${cl}" href="${v.getAttribute("href")}">${antes}${v.querySelector("b").innerHTML}${tras}</a>` : "<span></span>"; };
    let act = 0;
    const muestra = (i, sube) => { act = i; const P = PAGS[i];
      grupos.forEach(g => g.els.forEach(e => e.classList.toggle("oculta-pant", g !== P.g)));
      if(P.g.t.tagName === "DETAILS") P.g.t.open = true;
      const idNav = P.g.t.dataset && P.g.t.dataset.con || P.g.t.id;
      $$("a", nav).forEach(a => a.classList.toggle("actual", a.getAttribute("href") === "#" + idNav));
      const ant = PAGS[i - 1], sig = PAGS[i + 1];
      pie.innerHTML = (ant ? `<button type="button" class="boton fino" data-p="${i - 1}">← ${esc(ant.nom)}</button>` : vecino("a:not(.sig)", "boton fino", "← ", ""))
                + (sig ? `<button type="button" class="boton azul" data-p="${i + 1}">${esc(sig.nom)} →</button>` : vecino("a.sig", "boton azul", "", " →"));
      const ult = P.g.els[P.g.els.length - 1]; ult.after(pie);
      ajusta(!sube); if(sube) coloca(P);
      /* las gráficas se dibujan al aparecer: se vuelve a ajustar cuando ya están */
      clearTimeout(muestra.t); clearTimeout(muestra.t2); muestra.t = setTimeout(() => { ajusta(); if(sube) coloca(P); }, 350);
      muestra.t2 = setTimeout(() => { ajusta(); if(sube) coloca(P); }, 1200); };
    /* si no cabe en la pantalla, se reduce un poco (hasta el 62 %) para verla entera */
    const altoCab = () => { if(MARCO) return teo.getBoundingClientRect().top - 24; const c = document.querySelector("header.barra"); return (c ? c.getBoundingClientRect().height : 59) + nav.getBoundingClientRect().height + 12; };
    const visibles = () => PAGS[act].g.els.filter(e => !e.classList.contains("oculta-pant")).concat(pie);
    let alEntrar = true;
    const ajusta = (entra) => { if(MARCO) return; const vs = visibles(); vs.forEach(e => e.style.zoom = ""); if(entra === false) alEntrar = false; if(PAGS[act].g.selec) return;
      /* en el móvil no se encoge: letra a tamaño normal y la ficha se desplaza hacia abajo */
      if(innerWidth < 760) return;
      /* detrás de la ficha, los enunciados a tamaño normal: si no caben, se baja con la rueda */
      if(vs.some(e => e.querySelector && e.querySelector(".volteo.vuelta"))) return;
      /* al entrar en la página, la primera tarjeta tiene que caber debajo del título */
      const arriba = alEntrar && scrollY < 40 ? Math.max(altoCab(), vs[0].getBoundingClientRect().top + 6) : altoCab();
      const h = vs.reduce((a, e) => a + e.getBoundingClientRect().height, 0) + 52, cabe = innerHeight - arriba;
      /* si no cabe, se reduce (hasta el 62 %); si sobra sitio, se agranda (hasta el 145 %) para llenar la pantalla */
      const z = h > cabe ? Math.max(.62, cabe / h) : Math.min(1.45, cabe / h);
      if(Math.abs(z - 1) > .03) vs.forEach(e => e.style.zoom = z.toFixed(3));
      /* con el zoom cambia el ancho y la altura de cada caja: se vuelve a medir y se corrige */
      /* se guarda el mayor zoom con el que cabe: si al medir oscila, se queda ese */
      let cabeCon = 0, fin = false;
      for(let k = 0; k < 5; k++){ const z0 = parseFloat(vs[0].style.zoom) || 1, h2 = vs.reduce((a, e) => a + e.getBoundingClientRect().height, 0) + 52;
        if(h2 <= cabe + 2) cabeCon = Math.max(cabeCon, z0);
        if(h2 <= cabe + 2 && (z0 >= 1.45 || h2 > cabe - 30)){ fin = true; break; }
        const z2 = Math.min(1.45, Math.max(.6, z0 * cabe / h2)); if(Math.abs(z2 - z0) < .01){ fin = h2 <= cabe + 2; break; } vs.forEach(e => e.style.zoom = z2.toFixed(3)); }
      if(!fin && cabeCon) vs.forEach(e => e.style.zoom = cabeCon.toFixed(3)); };
    /* al pulsar, la tarjeta se coloca justo debajo de las fichas */
    const coloca = P => { if(MARCO) return; const y = P.g.t.getBoundingClientRect().top + scrollY - altoCab(); window.scrollTo({top: Math.max(0, y)}); };
    let rz = 0; window.addEventListener("resize", () => { cancelAnimationFrame(rz); rz = requestAnimationFrame(() => ajusta()); });
    window.addEventListener("load", () => { ajusta(); setTimeout(() => ajusta(), 700); });
    document.addEventListener("toggle", ev => { if(teo.contains(ev.target)) ajusta(); }, true);
    const deId = id => { const el = id && document.getElementById(id); if(!el || el === teo) return -1;
      const dentro = e => e === el || e.contains(el);
      return PAGS.findIndex(P => P.g.els.some(dentro)); };
    const desdeHash = () => { const id = decodeURIComponent(location.hash.slice(1)), i = deId(id); if(i >= 0){ muestra(i, false); const el = document.getElementById(id); if(el !== PAGS[i].g.t) requestAnimationFrame(() => el.scrollIntoView()); else coloca(PAGS[i]); } };
    nav.addEventListener("click", ev => { const a = ev.target.closest("a[href^='#']"); if(!a) return; const id = a.getAttribute("href").slice(1), i = PAGS.findIndex(P => P.g.t.id === id); if(i < 0) return;
      ev.preventDefault(); if(!MARCO) history.replaceState(null, "", "#" + id); muestra(i, true); });
    document.addEventListener("click", ev => { const b = ev.target.closest(".pantalla-pie button[data-p]"); if(!b) return; const i = +b.dataset.p, P = PAGS[i];
      history.replaceState(null, "", "#" + P.g.t.id); muestra(i, true); });
    window.addEventListener("hashchange", desdeHash);
    /* pasar las fichas: flechas del teclado y deslizar el dedo */
    const pasa = d => { const i = act + d; if(i < 0 || i >= PAGS.length) return false; if(!MARCO) history.replaceState(null, "", "#" + PAGS[i].g.t.id); muestra(i, true); return true; };
    document.addEventListener("keydown", ev => { if(MARCO) return; if(ev.defaultPrevented || ev.altKey || ev.ctrlKey || ev.metaKey || document.body.classList.contains("pizarra")) return;
      if(ev.target.closest && ev.target.closest("input, textarea, select, [contenteditable], dialog, .lab, canvas")) return; if(document.querySelector("dialog[open]")) return;
      if(ev.key === "ArrowRight" && pasa(1)) ev.preventDefault(); if(ev.key === "ArrowLeft" && pasa(-1)) ev.preventDefault(); });
    /* en la carpeta de papel las hojas las pasa pasa-hoja.js */
    if(MARCO) window.FICHAS = {hay: d => !!PAGS[act + d], ir: d => { const n = act; pasa(d); return () => pasa(n - act); }, ve: id => muestra(id === "fin" ? PAGS.length - 1 : Math.max(0, deId(id)), false), libre: () => !document.body.classList.contains("pizarra") && !(window.TEMA && TEMA.pizarra && TEMA.pizarra.abierta)};
    let tx = null, ty = 0;
    teo.addEventListener("touchstart", ev => { if(MARCO || ev.touches.length !== 1 || ev.target.closest(".lab, canvas, svg, .desliza, input, .dgrid")) { tx = null; return; } tx = ev.touches[0].clientX; ty = ev.touches[0].clientY; }, {passive: true});
    teo.addEventListener("touchend", ev => { if(tx === null) return; const t = ev.changedTouches[0], dx = t.clientX - tx, dy = t.clientY - ty; tx = null;
      if(Math.abs(dx) > 70 && Math.abs(dy) < 50) pasa(dx < 0 ? 1 : -1); }, {passive: true});
    muestra(Math.max(0, deId(decodeURIComponent(location.hash.slice(1)))), false); } }
/* una tarjeta con data-aviso sale también como aviso al entrar en la página (una vez por sesión) */
{ const t = document.querySelector("[data-aviso]");
  let visto = false; try { visto = sessionStorage.getItem("aviso:" + location.pathname) === "1"; } catch(err) {}
  if(t && !visto && !document.body.classList.contains("por-pantallas") && !location.hash && window.HTMLDialogElement && !window.PAU_GENERANDO){
    const d = document.createElement("dialog"); d.className = "aviso-entrada";
    const h = t.querySelector("h3");
    d.innerHTML = `<h2>${h ? h.innerHTML : "Pasos"}</h2>`;
    [...t.children].filter(x => x.tagName !== "H3" && !x.matches("span:empty")).forEach(x => d.appendChild(x.cloneNode(true)));
    d.insertAdjacentHTML("beforeend", `<p class="aviso-pie"><button type="button" class="boton">Entendido</button> <span>Los tienes también en la tarjeta <a href="#${t.id}">${h ? h.textContent : "Pasos"}</a>.</span></p>`);
    $$("[id]", d).forEach(x => x.removeAttribute("id"));
    const cierra = () => { d.close(); try { sessionStorage.setItem("aviso:" + location.pathname, "1"); } catch(err) {} };
    d.querySelector(".aviso-pie button").addEventListener("click", cierra);
    $$("a", d).forEach(a => a.addEventListener("click", cierra));
    d.addEventListener("click", ev => { if(ev.target === d) cierra(); });
    d.addEventListener("cancel", () => { try { sessionStorage.setItem("aviso:" + location.pathname, "1"); } catch(err) {} });
    document.body.appendChild(d); d.showModal(); d.querySelector(".aviso-pie button").focus({preventScroll: true}); d.scrollTop = 0; } }
/* un enlace a algo que está dentro de un desplegable lo abre */
const abreHash = () => { const id = decodeURIComponent(location.hash.slice(1)); if(!id) return; const t = document.getElementById(id); const d = t && (t.tagName === "DETAILS" ? t : t.closest("details")); if(d){ d.open = true; t.scrollIntoView(); } };
window.addEventListener("hashchange", abreHash); abreHash();

/* ---------- carga perezosa de KaTeX y de los datos ---------- */
const script = src => new Promise((ok, mal) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = mal; document.head.appendChild(s); });
let cargando = null;
function carga(){
  if(!cargando) cargando = Promise.all([
    window.katex ? null : script("../../assets/katex/katex.min.js"),
    window.PAU ? null : script("pau/datos.js?v=202701011600")
  ]).then(() => window.PAU_CLASE || window.PAU_GENERANDO ? null : script("pau/clase.js?v=202612312026").catch(() => null));
  return cargando;
}
const compone = el => { if(window.Mates) Mates.formulas(el); if(window.pintaGrafs) pintaGrafs(el); };

/* ---------- tarjetas: cada problema tipo en su tarjeta de color, con un mapa arriba para encontrarlo ---------- */
(() => {
  const grupos = [];   /* un color por grupo (lo que va antes de « · » en el título); si solo hay un grupo, un color por tarjeta */
  const colorDe = g => { let k = grupos.indexOf(g); if(k < 0){ grupos.push(g); k = grupos.length - 1; } return k % 6; };
  const tarjetas = [];
  /* tarjetas ya hechas en el HTML (teoría + sus ejercicios) */
  const texto = h => { if(!h) return ""; const c = h.cloneNode(true); c.querySelectorAll(".katex-mathml, .vh").forEach(x => x.remove()); return c.textContent.replace(/\s+/g, " ").trim(); };
  $$(".tarjeta-tipo").forEach(t => tarjetas.push({t, grupo:"", nombre: texto(t.querySelector("h3"))}));
  const subs = $$(".tpau-sub[data-s]").filter(d => !d.closest(".tarjeta-tipo"));
  const titulos = subs.map(d => { const h = d.previousElementSibling && d.previousElementSibling.matches("h3.tpau-h3") ? d.previousElementSibling : null; return h ? texto(h) : d.dataset.s.trim(); });
  const varios = new Set(titulos.map(x => x.split(" · ").length > 1 ? x.split(" · ")[0] : "")).size > 1;
  subs.forEach((d, i) => {
    const h = d.previousElementSibling && d.previousElementSibling.matches("h3.tpau-h3") ? d.previousElementSibling : null;
    const tit = titulos[i], partes = tit.split(" · ");
    const grupo = partes.length > 1 ? partes[0] : "", nombre = partes.length > 1 ? partes.slice(1).join(" · ") : tit;
    const t = document.createElement("div"); t.className = "tarjeta-tipo c" + (varios ? colorDe(grupo) : i % 6);
    t.id = (h && h.id) ? h.id + "-t" : "tipo-t" + (i + 1);
    d.before(t); if(h) t.appendChild(h); t.appendChild(d);
    tarjetas.push({t, grupo: varios ? grupo : "", nombre});
  });
  if(tarjetas.length < 2) return;
  tarjetas.sort((x, y) => x.t.compareDocumentPosition(y.t) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
  /* el mapa: una ficha por grupo, o una por tarjeta si no hay grupos */
  const nav = document.createElement("nav"); nav.className = "tipos-mapa"; nav.setAttribute("aria-label", "Problemas tipo");
  const cls = t => [...t.classList].find(c => /^c\d$/.test(c)) || "c0";
  const porGrupo = []; tarjetas.forEach(x => { const g = x.grupo || ("·" + x.t.id); let G = porGrupo.find(y => y.g === g); if(!G) porGrupo.push(G = {g, nom: x.grupo, xs: []}); G.xs.push(x); });
  nav.innerHTML = porGrupo.map(G => G.nom
    ? `<div class="tipos-grupo ${cls(G.xs[0].t)}"><p class="tipos-g">${esc(G.nom)}</p><ul>${G.xs.map(x => `<li><a href="#${x.t.id}">${esc(x.nombre)}</a></li>`).join("")}</ul></div>`
    : `<a class="tipos-grupo tipos-uno ${cls(G.xs[0].t)}" href="#${G.xs[0].t.id}">${esc(G.xs[0].nombre)}</a>`).join("");
  const primera = tarjetas[0].t, seccion = primera.closest("section");
  const h2 = seccion && seccion.querySelector("h2"); const tras = h2 && h2.nextElementSibling && h2.nextElementSibling.tagName === "P" ? h2.nextElementSibling : h2;
  if(seccion && seccion.id === "teoria") primera.before(nav); else (tras || primera).after(nav);
})();

/* ---------- arranque ---------- */
const caja = document.createElement("div");
caja.className = "tpau";
caja.innerHTML = `<p class="tpau-carga">Cargando los ejercicios de selectividad…</p>`;
$$(".tpau-sub[data-s]").forEach(d => { const p = document.createElement("p"); p.className = "tpau-carga"; p.textContent = "Cargando los problemas de selectividad…"; d.appendChild(p); });
const intro = sec.querySelector("h2 + p");
const lista = sec.querySelector("ol.pau-sel");
(lista || sec.lastElementChild).before(caja);

document.body.classList.add("con-tpau");
const empieza = () => carga().then(monta).catch(err => { console.error("test-pau", err); caja.innerHTML = `<p class="tpau-carga">No se han podido cargar los ejercicios. Están en la <a href="selectividad.html#lista">tabla con filtros</a>.</p>`; });
/* al imprimir hacen falta los enunciados de detrás de cada ficha */
let empezado = false; const empiezaUna = () => { if(!empezado){ empezado = true; empieza().then(abreEj); } };
/* ?ej=propio-2#tarjeta-tvm abre en la pizarra ese ejercicio propio: el número es su posición, desde 0, en PAU_CLASE.propios[página]
   (los códigos de las fichas A5 llevan ese enlace: no se cambia el orden de la lista y los nuevos van al final) */
const EJ = (new URLSearchParams(location.search).get("ej") || "").match(/^propio-(\d+)$/);
const abreEj = () => { if(!EJ) return; const abre = () => { const li = document.querySelector(`.tpau-enu[data-propio="${EJ[1]}"]`); if(!li) return;
    /* la ficha del ejercicio, por detrás, y el ejercicio encima */
    const t = li.closest(".tarjeta-tipo, #teoria > details"), v = li.closest(".volteo");
    if(t && t.id && t.classList.contains("oculta-pant") && window.FICHAS){ history.replaceState(history.state, "", "#" + t.id); FICHAS.ve(t.id); dispatchEvent(new Event("resize")); }
    /* se espera a que la hoja se vuelva a repartir después de cada paso */
    setTimeout(() => { const b = v && !v.classList.contains("vuelta") && (document.querySelector(".m-voltea") || t && t.querySelector(".voltea")); if(b) b.click();
      setTimeout(() => li.click(), 300); }, 300); };
  if(document.readyState === "complete") setTimeout(abre, 0); else addEventListener("load", () => setTimeout(abre, 0)); };
window.addEventListener("beforeprint", empiezaUna);
if(EJ || location.hash === "#selectividad" || !("IntersectionObserver" in window)) empiezaUna();
else { const io = new IntersectionObserver(es => { if(es.some(e => e.isIntersecting)){ io.disconnect(); empiezaUna(); } }, {rootMargin:"1500px 0px"});
  io.observe(sec); $$(".tpau-sub").forEach(d => io.observe(d.closest(".volteo") || d)); }

function monta(){
  const P = window.PAU; if(!P) throw new Error("sin datos");
  /* funciones a trozos con fracciones: más separación entre los trozos, para que no se toquen */
  P.ex.forEach(e => { if(e.b) e.b = e.b.replace(/\\begin\{cases\}[\s\S]*?\\end\{cases\}/g, c => /frac/.test(c) ? c.replace(/\\\\(?:\[\d+[a-z]+\])?/g, "\\\\[10pt]") : c); });
  const APT = P.apartados, ORDEN = P.subtipos || {};
  const palabras = b => b.replace(/<[^>]+>/g, " ").replace(/\$\$[\s\S]*?\$\$|\$[^$]*\$/g, " ").toLowerCase();
  /* «Representar a trozos» va en Gráficas, antes de Continuidad */
  const GRAF = "Representar a trozos", enGraf = e => e.a === 2 && e.s === GRAF;
  const entra = e => !e.arch && !e.ne && (pagina === "graficas" ? enGraf(e) : pagina === "continuidad" && enGraf(e) ? false
    : Array.isArray(REGLA) ? REGLA.includes(e.a) : REGLA.test(palabras(e.b)));
  const aps = Array.isArray(REGLA) ? REGLA : [...new Set(P.ex.filter(entra).map(e => e.a))].sort((a,b) => a-b);
  /* segunda clasificación dentro de cada subtipo: qué te preguntan */
  /* qué te preguntan: las letras de la profesora (campo L), las mismas que en la tabla con filtros */
  const LET = P.letras || {};
  const PREG = Object.keys(LET).map(l => [LET[l].toLowerCase(), l]);
  const preguntas = e => (e.L || []).filter(l => LET[l]).map(l => LET[l].toLowerCase());
  /* el menor grupo de ejercicios de un subtipo en el que sale todo lo que se pregunta en ese subtipo */
  /* un problema tipo = qué te preguntan + qué función es (racional, irracional, a trozos, con contexto…) */
  const funcion = e => (e.f || []).filter(t => t !== "Sin contexto").map(t => t === "Trozos" ? "a trozos" : t.toLowerCase());
  /* para elegir «En clase» solo cuenta lo que se puede hacer en esta página (o en una anterior) */
  const DERIVAB = ["Continua: pico o derivable", "No continua: no derivable", "Con parámetros: continuidad y derivabilidad", "Continuidad y derivabilidad"];
  const PL = {D:"limites", L:"limites", C:"continuidad", V:"derivadas", A:"asintotas", T:"tangente", M:"monotonia", E:"monotonia",
    K:"curvatura", G:"estudio", R:"estudio", P:"continuidad", F:"primitivas", I:"primitivas", S:"barrow"};
  /* representar: a trozos de rectas y parábolas desde Continuidad; lo demás, en Estudio */
  const soloPoli = e => (e.f || []).includes("Trozos") && !(e.f || []).some(t => /Racional|Exponencial|Logar|Irracional/.test(t));
  /* la gráfica crece con las páginas: rectas y parábolas a trozos en Continuidad; cúbicas e hipérbolas (lo que está en Monotonía) en Monotonía; el resto en Estudio */
  const pagLetra = (l, e) => l === "G" && e && soloPoli(e) ? "continuidad" : l === "G" && e && e.a === 7 ? "monotonia" : PL[l];
  const letraAqui = (l, e) => { const pg = pagLetra(l, e); return idx(pagina) < 0 || !pg || idx(pg) <= idx(pagina); };
  const rasgos = e => (e.L || []).filter(l => LET[l] && letraAqui(l, e)).map(l => LET[l].toLowerCase()).concat(funcion(e).map(t => "f:" + t));
  /* primero con los enunciados bien copiados; los mal copiados solo si traen algo que no sale en ningún otro */
  /* «En clase»: el menor grupo de ejercicios en el que sale todo lo que se pregunta en el subtipo, sin repetir.
     Un ejemplo resuelto solo entra si hace falta; a igualdad, se prefiere el ejemplo (ya está resuelto paso a paso). */
  const cubre = (todos, ejemplos = [], ya = []) => { const quedan = new Set(todos.flatMap(rasgos)), elegidos = [];
    ya.flatMap(rasgos).forEach(k => quedan.delete(k)); todos = todos.filter(e => !ya.includes(e));
    const voraz = xs => { while(quedan.size){ let mejor = null, m = 0;
        xs.forEach(e => { const g = rasgos(e).filter(k => quedan.has(k)).length; if(g > m || (g === m && g > 0 && ejemplos.includes(e) && !ejemplos.includes(mejor))){ m = g; mejor = e; } });
        if(!mejor) break; elegidos.push(mejor); rasgos(mejor).forEach(k => quedan.delete(k)); } };
    voraz(todos.filter(e => !e.roto)); voraz(todos.filter(e => e.roto));
    const sobra = e => { const otros = new Set(elegidos.filter(x => x !== e).flatMap(rasgos)); return rasgos(e).every(k => otros.has(k)); };
    [...elegidos.filter(e => !ejemplos.includes(e)).reverse(), ...elegidos.filter(e => ejemplos.includes(e)).reverse()].forEach(e => { if(elegidos.length > 1 && sobra(e)) elegidos.splice(elegidos.indexOf(e), 1); });
    return elegidos.length || ya.length ? elegidos : todos.slice(0, 1); };
  /* un mismo ejercicio de examen sale en varios apartados: en clase se hace una vez, la primera, en el orden del temario */
  const clave = e => (e.b || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim().slice(0, 160);
  const CL = window.PAU_CLASE || {orden:[], elegidos:{}}, NOMPAG = CL.nombres || {};
  const antes = new Map(); { const porN = new Map(P.ex.map(e => [e.n, e]));
    for(const pg of CL.orden){ if(pg === pagina) break; Object.values(CL.elegidos[pg] || {}).flat().forEach(n => { const e = porN.get(n); if(e && !antes.has(clave(e))) antes.set(clave(e), pg); }); } }
  const yaHecho = e => antes.get(clave(e));
  /* prioridad, por si no da tiempo: 1 imprescindible (lo que ha salido en Andalucía; al menos uno por tipo),
     2 importante (lo que ha salido en 2024-2026 en otras comunidades), 3 si da tiempo (el resto) */
  const prioriza = (elegidos, todos, s) => {
    const resto = elegidos.slice(), orden = [];
    const toma = (meta, prio) => { const q = new Set(meta); resto.forEach(e => rasgos(e).forEach(() => {}));
      while(q.size){ let mejor = null, m = 0; resto.forEach(e => { const g = rasgos(e).filter(k => q.has(k)).length + (e.c === "Andalucía" ? .5 : 0); if(g > m){ m = g; mejor = e; } });
        if(!mejor || m < 1) break; mejor._prio = prio; orden.push(mejor); resto.splice(resto.indexOf(mejor), 1); rasgos(mejor).forEach(k => q.delete(k)); } };
    const fuera = noEntra(s) || noEsteAno(s);
    if(!fuera){
      toma(todos.filter(e => e.c === "Andalucía").flatMap(rasgos), 1);
      if(!orden.length && resto.length){ const e = resto.sort((x, y) => rasgos(y).length - rasgos(x).length)[0]; e._prio = 1; orden.push(e); resto.splice(0, 1); }
      toma(todos.filter(e => e.y >= 2024).flatMap(rasgos), 2);
    }
    resto.forEach(e => { e._prio = 3; orden.push(e); });
    return orden; };
  const AP = new Map(); APUNTES.forEach(x => { if(x.n && !AP.has(x.n)) AP.set(x.n, x); });
  const valor = e => (e.sol || AP.has(e.n) ? 0 : 2) + (e.c === "Andalucía" ? 0 : 1);   // primero los resueltos y los de Andalucía
  const porRecientes = (x, y) => valor(x) - valor(y) || y.y - x.y || x.n - y.n;

  /* estado: los ejercicios que se terminan en otra página llevan su propia marca en cada página */
  const keyOf = e => e._parcial ? `${e.n}@${pagina}` : e.n;
  const esBien = e => est.bien.includes(keyOf(e)) || (!e._parcial && new Set(lee(HECHOS_CLAVE) || []).has(e.n));
  const esMal = e => !esBien(e) && est.repasar.includes(keyOf(e));
  const marcaLista = e => esBien(e) ? `<span class="tpau-tic" title="Te ha salido">✓</span>` : esMal(e) ? `<span class="tpau-tic tpau-x" title="Lo tienes que repasar">✗</span>` : "";
  const textoLista = e => esBien(e) ? ` <b class="tpau-ok">hecho</b>` : esMal(e) ? ` <b class="tpau-mal-t">repasar</b>` : "";

  /* apartados del enunciado y la página de la teoría donde se hacen */
  const REGLAS = [
    ["limites", /dominio|corte|l[íi]mite|signo/],
    ["asintotas", /as[íi]ntota/],
    ["continuidad", /continu/],
    ["derivadas", /derivada|f'\(|f\^\{\\prime\}/],
    ["derivadas", /derivab/],
    ["tangente", /tangente|recta normal/],
    ["monotonia", /crec|decrec|mon[óo]ton|extremos? (relativ|local)|m[áa]ximos? (y m[íi]nimos? )?(relativ|local)|m[íi]nimos? (relativ|local)/],
    ["monotonia", /absolut|m[áa]ximos? y (el |los |sus )?m[íi]nimos?(?!\s*(relativ|local))|(alcanza|alcanzan|obtiene|obtienen) (su |el |sus |los )?(valor(es)? )?(m[áa]xim|m[íi]nim)/],
    ["curvatura", /c[óo]ncav|convex|inflexi|curvatura/],
    ["primitivas", /primitiva|integral indefinida|\\int(?!_|\\limits)/],
    ["barrow", /integral definida|barrow|\\int_|\\int\\limits_/],
    ["barrow", /(^|[^a-záéíóúñ])[áa]reas?([^a-záéíóúñ]|$)|recinto/]
  ];
  const ORD = CL.orden || [];
  const idx = pg => ORD.indexOf(pg);
  const paginaDe = txt => { const t = txt.toLowerCase().replace(/^\s*tarea\s+\S+/, ""); let mejor = null;
    REGLAS.forEach(([pg, re]) => { if(re.test(t) && (mejor === null || idx(pg) > idx(mejor))) mejor = pg; });
    if(mejor === "derivadas" && /derivada/.test(t) && !/calcul|halla|obt[ée]n/.test(t)) mejor = null;
    return mejor; };
  /* la trampa solo donde se hace esa parte: si habla de algo de un apartado posterior, aquí no */
  const trampa = e => { if(!e.t10) return ""; if(idx(pagina) < 0) return e.t10;
    return (e.t10.match(/[^.]+(\.|$)/g) || []).filter(f => { const p = paginaDe(f), tx = f.toLowerCase();
      return !p || idx(p) <= idx(pagina) || REGLAS.some(([pg, re]) => pg === pagina && re.test(tx)); }).join("").trim(); };
  const trampaAqui = e => !!trampa(e);
  const RE_ETQ = /^\s*(?:<b>)?\s*(?:Tarea\s+)?\(?(?:\d\.\d\.(?=[a-d]\)))?(?:(\d\.\d[A-D])\s|((?:[a-dA-D](?:\.\d)?)|(?:i{1,3}|iv))[.)]\)?\.?-?(?:<\/b>)?\s)/;
  const etq = k => k && (k[1] || k[2]);
  const norm = l => l.toLowerCase().replace(/[^a-z0-9]/g, "");
  /* «B.3.» de Madrid es el número del ejercicio, no un apartado, cuando luego vienen a), b)… */
  const cabecera = (e, l) => /^[A-D]\.\d$/.test(l || "") && /<p>\s*(?:<b>)?\s*a\)/.test(e.b || "");
  /* clasificar las discontinuidades de una racional (hueco o A.V.) se hace en Asíntotas, en su tarjeta */
  const mainPgA = e => (((window.PAU.paginas || {})[e._de || e.a]) || "").replace(/\.html$/, "");
  const ajustaPg = (e, pg, l, t) => /* a trozos de rectas y parábolas: si piden la gráfica, el crecimiento se lee en ella */
    pg === "monotonia" && soloPoli(e) && /represent|dibuj|gr[áa]fic/i.test(t || "") && !/deriv/i.test(t || "") ? "continuidad"
    : e._termina && e._de !== e.a && [...e._termina.l.matchAll(/([a-z]\d?)\)/g)].some(m => l === m[1] || l.startsWith(m[1])) ? pagina
    : (e.aqui || []).includes(l) ? ((window.PAU.paginas || {})[e._de || e.a] || "").replace(/\.html$/, "") || pg
    : pg === "continuidad" && e.a === 2 && DERIVAB.includes(e.s) ? "derivadas"
    /* derivabilidad y curvatura de un ejercicio de un apartado posterior se hacen en su propio apartado */
    : ((pg === "derivadas" && /derivab/i.test(t || "")) || (pg === "curvatura" && pagina !== "curvatura")) && idx(mainPgA(e)) > idx(pg) ? mainPgA(e) : pg;   /* continuidad y derivabilidad: entero en Derivabilidad */
  const partes = e => { if(e._partes) return e._partes; const out = [];
    (e.b || "").replace(/<p>([\s\S]*?)<\/p>/g, (m, h) => { const t = h.replace(/<[^>]+>/g, " ").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
      const k = RE_ETQ.exec(h) || RE_ETQ.exec(" " + t.trim() + " ");
      if(k && !cabecera(e, etq(k))) out.push({l: norm(etq(k)), txt: t, pg: ajustaPg(e, paginaDe(t), norm(etq(k)), t)}); return m; });
    return e._partes = out; };
  const mainPg = e => (window.PAU.paginas || {})[e._de || e.a] ? (window.PAU.paginas[e._de || e.a]).replace(/\.html$/, "") : null;
  /* qué apartados se ven aquí: en su página, todo menos lo de páginas posteriores; si se termina aquí, solo lo de esta página */
  const IPAG2 = idx(pagina);
  const ocultas = e => { if(IPAG2 < 0 || e.suelto || e.pseudoEj) return {}; const o = {};
    partes(e).forEach(p => { if(e._sinAcabar ? p.pg !== pagina : (p.pg && idx(p.pg) > IPAG2)) o[p.l] = p.pg || ""; });
    /* ejercicio de una página posterior que aquí se hace solo en parte: lo demás, en gris (todavía no se puede hacer) */
    if(e._termina && e._de !== e.a && idx(mainPg(e)) > IPAG2){ const ls = [...e._termina.l.matchAll(/([a-z]\d?)\)/g)].map(m => m[1]);
      partes(e).forEach(p => { if(!ls.some(l => p.l === l || p.l.startsWith(l))) o[p.l] = o[p.l] || mainPg(e) || ""; }); }
    /* lo que la solución deja para otra página (bloques .pend) también se oculta en el enunciado */
    if(!e._sinAcabar && e.sol && /class="pend"/.test(e.sol)){ const tp = document.createElement("template"); tp.innerHTML = e.sol;
      tp.content.querySelectorAll(".pend").forEach(b => { if(idx(b.dataset.p) <= IPAG2) return;
        (b.dataset.l || "").split(/\s*(?:,|\by\b)\s*/).map(norm).forEach(l => { if(l && partes(e).some(p => p.l === l || p.l.startsWith(l))) partes(e).filter(p => p.l === l || p.l.startsWith(l)).forEach(p => o[p.l] = b.dataset.p); }); }); }
    return o; };
  const oculta = (o, l) => { l = norm(l); if(l in o) return true;
    const hijos = Object.keys(o).length ? partes({}).length : 0; return false; };
  const ocultaEtq = (e, o, l) => { l = norm(l); if(l in o) return true;
    const ps = partes(e).filter(p => p.l.startsWith(l) && p.l !== l); return ps.length > 0 && ps.every(p => p.l in o); };
  const enunciado = e => { const o = ocultas(e); if(!Object.keys(o).length && !e._termina) return e.b;
    /* «las asíntotas del a)»: del a) solo se resalta esa palabra */
    const parcial = {}; if(e._termina) [...e._termina.l.matchAll(/(\S+) del ([a-z]\d?)\)/g)].forEach(m => parcial[m[2]] = m[1]);
    /* enunciado entero: lo que se hace aquí, resaltado; lo de otras páginas, en gris con dónde se hace */
    let estado = null, pgAct = "";
    /* preguntas sueltas de un ejercicio de esta página o de una anterior: se resaltan solo esas */
    let suel = e._termina && !(e._de !== e.a && idx(mainPg(e)) > IPAG2) ? e._termina.l.split(/\s*,\s*|\s+y\s+/).filter(Boolean) : [];
    if(!suel.every(x => /^(?:\d(?:\.\d)+[A-D]?|[a-d]\d?\))$/.test(x))) suel = [];
    return e.b.replace(/<p>([\s\S]*?)<\/p>/g, (m, h) => { const t = h.replace(/<[^>]+>/g, " ");
      const k0 = RE_ETQ.exec(h) || RE_ETQ.exec(" " + t.trim() + " "), k = k0 && !cabecera(e, etq(k0)) ? k0 : null;
      const conCls = (c, extra) => m.replace(/^<p([^>]*)>/, (x, at) => /class="/.test(at) ? `<p${at.replace(/class="/, `class="${c} `)}>` : `<p${at} class="${c}">`).replace(/<\/p>$/, (extra || "") + "</p>");
      const suyo = suel.some(x => t.trim().replace(/^Tarea\s+/i, "").startsWith(x));
      if(!k && suyo) return conCls("tpau-aqui");
      if(k){ const l = norm(etq(k)); estado = l in o ? "otro" : suel.length && !suyo ? "nada" : "aqui"; pgAct = e._termina && deDespues(e) && estado === "otro" ? pgDe(e) : o[l]; }
      if(estado === null || estado === "nada") return m;
      if(estado === "aqui" && k && parcial[norm(etq(k))]) estado = "parcial:" + parcial[norm(etq(k))];
      if(estado.startsWith("parcial:")){ const w = estado.slice(8); return m.replace(new RegExp(`(${w})`, "gi"), "<mark>$1</mark>"); }
      if(estado === "aqui") return conCls("tpau-aqui");
      const donde = k && pgAct ? ` <span class="tpau-donde">(${idx(pgAct) < IPAG2 ? "de" : "lo harás en"} <a href="${pgAct}.html">${esc(NOMPAG[pgAct] || pgAct)}</a>)</span>` : "";
      return conCls("tpau-otro", donde); }); };
  const filtraSol = (e, h) => { const o = ocultas(e); if(!h || !Object.keys(o).length) return h;
    const tp = document.createElement("template"); tp.innerHTML = h; const mano = tp.content.querySelector(".mano") || tp.content;
    let actual = null;
    [...mano.children].forEach(ch => { const b = ch.querySelector("p > b:first-child, b");
      const tx = b && ch.textContent.trim().startsWith(b.textContent.trim()) ? b.textContent.trim() : "";
      const ls = tx.split(/\s*(?:,|\by\b)\s*/).map(norm).filter(x => /^(\d*[a-d]\d?|i{1,3}|iv)$/.test(x));
      if(ls.length) actual = ls;
      if(actual && actual.every(l => ocultaEtq(e, o, l))) ch.remove(); });
    return tp.innerHTML; };
  /* tipos = apartado + subtipo, en el orden del apartado */
  const TIPOS = [];
  aps.forEach(a => {
    const ex = P.ex.filter(e => e.a === a && entra(e))
      /* ejercicios de otro apartado con preguntas que se hacen aquí: se terminan en este apartado */
      .concat(P.ex.flatMap(e => (e.pend || []).filter(q => q.a === a && Array.isArray(REGLA)).map(q => Object.assign({}, e, {a, s:q.s, _termina:q, _de:e.a, _parcial:true}))));
    if(!ex.length) return;
    /* en Derivabilidad y Curvatura los ejercicios vienen de muchos apartados: un tipo por apartado */
    if(!Array.isArray(REGLA)){
      /* en Derivabilidad, el apartado 2 se parte en sus dos casos */
      if(pagina === "derivabilidad" && a === 2){ DERIVAB.forEach(s => { const xs = ex.filter(e => e.s === s); if(xs.length) TIPOS.push({a, s, ex: xs.sort(porRecientes)}); });
        const resto = ex.filter(e => !DERIVAB.includes(e.s)); if(resto.length) TIPOS.push({a, s:null, ex: resto.sort(porRecientes)}); return; }
      return TIPOS.push({a, s:null, ex: ex.sort(porRecientes)}); }
    const subs = (ORDEN[a] || [...new Set(ex.map(e => e.s))]).filter(s => ex.some(e => e.s === s))
      .filter(s => !(pagina === "continuidad" && a === 2 && DERIVAB.includes(s)))
      .filter(s => !(pagina === "derivadas" && a === 2 && !DERIVAB.includes(s)));   /* se hace en Derivabilidad */
    subs.forEach(s => TIPOS.push({a, s, ex: ex.filter(e => e.s === s).sort(porRecientes)}));
  });
  /* ejercicios de los apuntes que no están entre los de este apartado: este apartado dentro de otro ejercicio */
  /* sin nº: si su origen («Andalucía, PEvAU junio 2017, …») es de un examen que ya está entre los de este apartado, es el mismo ejercicio */
  const sinAc = t => String(t).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const mismoExamen = x => { const o = sinAc(x.origen || ""), y = +(o.match(/\b(20\d\d)\b/) || [])[1];
    return !!y && TIPOS.some(t => t.ex.some(e => e.y === y && e.c && o.includes(sinAc(e.c)) && (!e.cv || o.includes(sinAc(e.cv).split(" ")[0])))); };
  const sueltos = APUNTES.filter(x => (!x.n || !TIPOS.some(t => t.ex.some(e => e.n === x.n))) && !mismoExamen(x))
    .map((x, i) => ({n:`ap-${pagina}-${i}`, suelto:true, c:x.origen, cv:"", y:"", lv:0, b:x.b, sol:"", ap:x, base:x.n}));
  if(sueltos.length) TIPOS.push({a:0, s:"Este apartado dentro de ejercicios de otros apartados", ex:sueltos});
  /* ejercicios de apartados anteriores con preguntas de este: se terminan aquí */
  if(IPAG2 >= 0){
    const ya = new Set(TIPOS.flatMap(t => t.ex).map(e => e.n));
    /* el mismo examen guardado dos veces (en dos apartados): ya está si está su texto */
    const yaTxt = new Set(TIPOS.flatMap(t => t.ex).map(clave));
    const sin = P.ex.filter(e => !e.arch && !ya.has(e.n) && !yaTxt.has(clave(e)) && mainPg(e) && idx(mainPg(e)) >= 0 && idx(mainPg(e)) < IPAG2
        && !(e.pend || []).some(q => (P.paginas[q.a] || "").replace(/\.html$/, "") === pagina)
        && partes(e).some(q => q.pg === pagina))
      .map(e => Object.assign({}, e, {_sinAcabar:true, _parcial:true, _de:e.a, _partes:null})).sort(porRecientes);
    if(sin.length){ const tt = {a:0, s:"Ejercicios sin acabar de otros apartados", ex:sin}; sin.forEach(e => e._t = tt); TIPOS.push(tt); }
  }
  const TODOS = TIPOS.flatMap(t => t.ex);
  const NTIPOS = TIPOS.reduce((n, t) => n + cubre(t.ex).length, 0);
  if(!TODOS.length){ caja.innerHTML = ""; return; }
  const varios = aps.length > 1;
  const nombreTipo = t => t.s === null ? APT[t.a] : (varios && t.a ? `${APT[t.a]} · ` : "") + t.s;
  const EJ = new Map();   // nº del ejercicio → su ejemplo resuelto paso a paso (article.ejemplo)
  const tipoDe = e => e._t ? e._t : e.suelto ? TIPOS[TIPOS.length-1] : TIPOS.find(t => t.a === e.a && (t.s === null || t.s === e.s));
  const enlaceTabla = t => !t.a ? "" : `selectividad.html?a=${t.a}${t.s === null ? "" : `&s=${encodeURIComponent(t.s)}`}#lista`;
  const noEntra = s => /\(no entran?( en Andalucía)?\)$/i.test(s || ""), noEsteAno = s => /^Plantear/i.test(s || ""), sinGrafica = s => /no entra representarla/i.test(s || "");
  const avisoTipo = s => noEntra(s) ? "Este tipo no entra en la PAU de Andalucía; está para que lo conozcas."
    : noEsteAno(s) ? "Plantear la función a partir del enunciado no entra en 2026-27; está por si entra otros años."
    : sinGrafica(s) ? "En este tipo no entra representar la gráfica (denominador de grado 2); el resto de preguntas, sí." : "";

  if(lista) lista.hidden = true;
  const subs = $$(".tpau-sub[data-s]");
  if(intro) intro.innerHTML = subs.length
    ? `Repaso de todo el apartado.`
    : `Todos los ejercicios de la PAU de este apartado (2017-2026, de todas las comunidades), ordenados por tipos. Son los mismos que en la <a href="selectividad.html?a=${aps[0]}#lista">tabla con filtros</a>.`;

  /* ---------- estado común ---------- */
  const est = Object.assign({bien:[], repasar:[]}, lee(CLAVE) || {});
  const guardaEst = () => guarda(CLAVE, {bien:est.bien, repasar:est.repasar});
  const arriba = el => { const r = el.getBoundingClientRect(); if(r.top < 0 || r.top > innerHeight * .6) el.scrollIntoView({block:"start"}); };
  /* en las listas, solo lo que se hace en esta página (o en una anterior) */
  const preguntasAqui = e => (e.L || []).filter(l => LET[l] && letraAqui(l, e)).map(l => LET[l].toLowerCase());
  const etiquetaPreg = e => (funcion(e).length ? ` <span class="tpau-qp">· ${esc(funcion(e).join(", "))}</span>` : "") + (preguntasAqui(e).length ? ` <span class="tpau-qp">· te preguntan: ${esc(preguntasAqui(e).join(", "))}</span>` : "");
  /* apartados de un ejercicio que todavía no se pueden hacer en esta página */
  const IPAG = (CL.orden || []).indexOf(pagina);
  const despues = pg => IPAG >= 0 && (CL.orden || []).indexOf(pg) > IPAG;
  const pendientes = e => { if(!e.sol || !/class="pend"/.test(e.sol)) return [];
    const t = document.createElement("template"); t.innerHTML = e.sol;
    return [...t.content.querySelectorAll(".pend")].filter(b => despues(b.dataset.p)).map(b => ({l:b.dataset.l, q:b.dataset.q, p:b.dataset.p})); };
  const procesa = h => { if(!h || !/class="pend"/.test(h)) return h;
    const t = document.createElement("template"); t.innerHTML = h;
    t.content.querySelectorAll(".pend").forEach(b => { if(!despues(b.dataset.p)) return;
      const n = document.createElement("div"); n.className = "r";
      n.innerHTML = `<p class="tpau-pend"><b>${esc(b.dataset.l)}</b> (${esc(b.dataset.q)}): todavía no. Lo terminarás en <a href="${b.dataset.p}.html">${esc(NOMPAG[b.dataset.p] || b.dataset.p)}</a>.</p>`;
      b.replaceWith(n); });
    return t.innerHTML; };
  const avisoPend = e => { if(e._termina && deDespues(e)) return ""; const o = ocultas(e);
    const ps = pendientes(e).concat(e._sinAcabar ? [] : Object.entries(o).filter(([l, pg]) => pg && !pendientes(e).some(q => q.p === pg)).map(([l, pg]) => ({l: l + ")", q: "", p: pg})));
    if(!ps.length) return "";
    return `<p class="recuadro aviso">Todavía no puedes hacer ${ps.map(q => `<b>${esc(q.l)}</b>${q.q ? ` (${esc(q.q)})` : ""}: lo terminarás en <a href="${q.p}.html">${esc(NOMPAG[q.p] || q.p)}</a>`).join("; ")}.</p>`; };
  const avisoSinAcabar = e => e._sinAcabar ? `<p class="recuadro aviso">Ejercicio sin acabar de ${esc(NOMPAG[mainPg(e)] || "otro apartado")}: aquí haces solo lo que toca en este apartado.</p>` : "";
  const pgDe = e => ((window.PAU.paginas || {})[e._de] || "").replace(/\.html$/, "");
  const deDespues = e => idx(pgDe(e)) > IPAG2;
  const avisoTermina = e => !e._termina ? "" : pgDe(e) === pagina ? `<p class="recuadro aviso">Aquí, sobre todo: <b>${esc(e._termina.l.replace(/\.$/, ""))}</b>.</p>` : deDespues(e)
    ? `<p class="recuadro aviso">Este ejercicio es de ${esc(NOMPAG[pgDe(e)] || "otro apartado")}. Aquí haces solo: <b>${esc(e._termina.l.replace(/\.$/, ""))}</b>.</p>`
    : `<p class="recuadro aviso">Este ejercicio empezó en ${esc(NOMPAG[pgDe(e)] || "otro apartado")}. Aquí lo terminas: <b>${esc(e._termina.l.replace(/\.$/, ""))}</b>.</p>`;
  /* ejercicios con la misma comunidad y año en una misma tabla: se distinguen por convocatoria y, si hace falta, por su número en el examen */
  const CVC = {"Ordinaria": "ord.", "Extraordinaria": "extr.", "Junio": "junio", "Julio": "julio", "Septiembre": "sept.", "Modelo": "modelo"};
  const cvCorto = cv => CVC[cv] || String(cv || "").replace(/^Ordinaria/, "ord.").replace(/^Extraordinaria/, "extr.").replace(/[()]/g, "").replace(/Suplente/, "sup.").toLowerCase();
  const textoEnun = e => String(e.b || "").split(/<\/p>/).map(p => p.replace(/<[^>]+>/g, " ").replace(/\$\$?[^$]*\$\$?/g, " ").replace(/\s+/g, " ").trim()).filter(Boolean);
  const numEnExamen = e => {
    const t = (textoEnun(e)[0] || "").replace(/\s*[(\[][^)\]]*[)\]]/g, "").trim();
    const opc = (t.match(/\b(?:Opci[oó]n|Propuesta|Grupo|Serie|Model)\s+(?:de examen nº\s*)?([A-Z\d]+|I{1,3})\b/i) || [])[0];
    let num = (t.match(/\b(?:Ejercicio|Problema|Pregunta|Cuesti[oó]n)\s*[A-Z]?\d+(?:\.\d+)?/i) || [])[0];
    if(!num){ const m = t.match(/^(?:Sección \d+ Bloque \d+\.?\s*)?([A-Z]{0,2}\.?\s?\d+(?:\.\d+)*)(?=[.\-\s:]|$)/); if(m) num = "ej. " + m[1]; }
    const apt = (t.match(/Apartado\s+([a-z])\)/) || [])[0];
    return [opc, num, apt].filter(Boolean).join(", ").replace(/\s+/g, " ").replace(/([A-ZÁÉÍÓÚ])([A-ZÁÉÍÓÚ]{3,})/g, (x, a, b) => a + b.toLowerCase());
  };
  const distingue = lista => {
    const out = new Map(), g = {};
    lista.forEach(e => { if(e.pseudoEj || e.suelto) return; (g[e.c + "|" + e.y] = g[e.c + "|" + e.y] || []).push(e); });
    Object.values(g).forEach(L => {
      if(L.length < 2) return;
      const h = {}; L.forEach(e => (h[e.cv] = h[e.cv] || []).push(e));
      Object.entries(h).forEach(([cv, M]) => {
        if(M.length < 2){ out.set(M[0], cvCorto(cv)); return; }
        const tg = M.map(numEnExamen), unico = tg.every(Boolean) && new Set(tg).size === tg.length;
        M.forEach((e, i) => out.set(e, `${cvCorto(cv)}, ${unico ? tg[i] : (i + 1) + ".º"}`));
      });
    });
    return out;
  };
  const titulo = e => e.pseudoEj ? `Ejemplo resuelto: ${esc(e.c)}` : e.suelto ? esc(e.c) : `${esc(e.c)} · ${esc(e.cv)} ${e.y}`;

  /* ---------- lo escrito en la pizarra se guarda en este dispositivo (IndexedDB), por ejercicio ---------- */
  const GUARDA = (() => {
    let db = null;
    const abre = () => db || (db = new Promise((ok, mal) => { try { const r = indexedDB.open("pau-pizarra", 1);
      r.onupgradeneeded = () => r.result.createObjectStore("t"); r.onsuccess = () => ok(r.result); r.onerror = () => mal(r.error); } catch(err){ mal(err); } }));
    const op = (modo, f) => abre().then(d => new Promise(ok => { try { const q = f(d.transaction("t", modo).objectStore("t")); q.onsuccess = () => ok(q.result); q.onerror = () => ok(null); } catch(err){ ok(null); } })).catch(() => null);
    return { lee: k => op("readonly", s => s.get(String(k))), pon: (k, v) => op("readwrite", s => s.put(v, String(k))),
      quita: k => op("readwrite", s => s.delete(String(k))),
      todos: () => abre().then(d => new Promise(ok => { const out = []; try { const c = d.transaction("t").objectStore("t").openCursor();
        c.onsuccess = () => { const r = c.result; if(r){ out.push([r.key, r.value]); r.continue(); } else ok(out); }; c.onerror = () => ok(out); } catch(err){ ok(out); } })).catch(() => []) };
  })();
  const TRAZOS = new Map();
  const guardaTrazos = (k, e) => { const s = TRAZOS.get(k) || []; if(!s.length) return GUARDA.quita(k);
    return GUARDA.pon(k, {s, t: Date.now(), pg: pagina, c: e ? `${e.c} · ${e.cv || ""} ${e.y || ""}`.trim() : ""}); };
  /* lo escrito, como imagen recortada a lo que hay escrito */
  const imagenTrazos = s => { const ps = s.filter(x => !x.g).flatMap(x => x.p); if(!ps.length) return null;
    const xs = ps.map(q => q[0]), ys = ps.map(q => q[1]), m = 16;
    const x0 = Math.min(...xs) - m, y0 = Math.min(...ys) - m, w = Math.max(...xs) + m - x0, h = Math.max(...ys) + m - y0;
    const cv = document.createElement("canvas"), d = 2; cv.width = Math.ceil(w * d); cv.height = Math.ceil(h * d);
    const cx = cv.getContext("2d"); cx.setTransform(d, 0, 0, d, -x0 * d, -y0 * d);
    s.forEach(x => { if(!x.p.length) return; cx.save(); cx.globalCompositeOperation = x.g ? "destination-out" : "source-over"; cx.strokeStyle = x.c; cx.lineWidth = x.w; if(x.d) cx.setLineDash([12, 9]);
      cx.lineCap = cx.lineJoin = "round"; cx.beginPath(); cx.moveTo(x.p[0][0], x.p[0][1]); if(x.p.length === 1) cx.lineTo(x.p[0][0] + .1, x.p[0][1]);
      x.p.forEach(q => cx.lineTo(q[0], q[1])); cx.stroke(); cx.restore(); });
    const fondo = document.createElement("canvas"); fondo.width = cv.width; fondo.height = cv.height;
    const fx = fondo.getContext("2d"); fx.fillStyle = "#fff"; fx.fillRect(0, 0, fondo.width, fondo.height); fx.drawImage(cv, 0, 0);
    return {src: fondo.toDataURL("image/png"), w: Math.round(w)}; };
  /* PDF cuando tú quieras: todo lo escrito en esta página, con su enunciado (Imprimir → Guardar como PDF) */
  async function imprimeEscritos(){
    const todos = (await GUARDA.todos()).filter(([k, v]) => v && v.pg === pagina && v.s && v.s.length);
    if(!todos.length){ alert("Todavía no has escrito nada en la pizarra en esta página."); return; }
    const porN = new Map(P.ex.map(e => [String(e.n), e]));
    let caja = document.getElementById("pau-imprime"); if(caja) caja.remove();
    caja = document.createElement("div"); caja.id = "pau-imprime";
    caja.innerHTML = `<h1>${esc(document.title.split("·")[0].trim())}: lo que he escrito</h1>` + todos.sort((a, b) => a[1].t - b[1].t).map(([k, v]) => {
      const e = porN.get(k), im = imagenTrazos(v.s);
      return `<section class="pi-ej"><h2>${e ? titulo(e) : esc(v.c || k)}</h2>${e ? `<div class="pau-enun">${enunciado(e)}</div>` : ""}
        ${im ? `<img src="${im.src}" alt="Lo escrito" style="max-width:100%;width:${Math.min(im.w, 1000)}px">` : ""}
        <p class="pi-fecha">${new Date(v.t).toLocaleString("es-ES")}</p></section>`; }).join("");
    document.body.appendChild(caja); compone(caja);
    if(document.fullscreenElement && document.exitFullscreen) await document.exitFullscreen().catch(() => {});
    document.documentElement.classList.add("imprime-pau");
    const fin = () => { document.documentElement.classList.remove("imprime-pau"); caja.remove(); window.removeEventListener("afterprint", fin); };
    window.addEventListener("afterprint", fin);
    setTimeout(() => window.print(), 300);
  }

  /* enunciado y solución en papel, con sus gráficas y sin botones (solo en modo profesora) */
  async function imprimeSol(caja, e){
    if(!document.documentElement.classList.contains("profe")) return;
    const sol = $(".piz-sol", caja).cloneNode(true), en = $(".piz-enun", caja).cloneNode(true), gr = $(".piz-graf svg", caja);
    sol.querySelectorAll(".piz-sol-barra, .piz-sol-enun, .tpau-acc, .pau-otro, .tpau-pregunta, button").forEach(x => x.remove()); sol.querySelectorAll("details").forEach(d => d.open = true); [...sol.children].forEach(x => x.style.zoom = "");
    let hoja = document.getElementById("pau-imprime"); if(hoja) hoja.remove();
    hoja = document.createElement("div"); hoja.id = "pau-imprime"; hoja.className = "pi-sol";
    hoja.innerHTML = `<h2>${titulo(e)}</h2><div class="pau-enun">${en.innerHTML}</div><div class="tpau-sol">${sol.innerHTML}</div>`;
    if(gr && gr.childElementCount && !hoja.querySelector(".tpau-sol svg.graf")) hoja.append(gr.cloneNode(true));
    document.body.appendChild(hoja);
    if(document.fullscreenElement && document.exitFullscreen) await document.exitFullscreen().catch(() => {});
    document.documentElement.classList.add("imprime-pau");
    const fin = () => { document.documentElement.classList.remove("imprime-pau"); hoja.remove(); window.removeEventListener("afterprint", fin); };
    window.addEventListener("afterprint", fin);
    setTimeout(() => window.print(), 300);
  }

  /* ---------- la pizarra: un lienzo para escribir con el dedo, el lápiz o el ratón ---------- */
  function pizarra(cv, trazos, cambia){
    cambia = cambia || (() => {});
    const cx = cv.getContext("2d"); let col = "#1b2430", goma = false, actual = null, U = 1;
    const ajusta = () => { const r = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
      cv.width = Math.max(1, Math.round(r.width * d)); cv.height = Math.max(1, Math.round(r.height * d)); 
      /* si la pizarra se queda más pequeña (al abrir la solución o al girar la tableta), lo escrito se reduce lo justo para que se vea entero */
      let X = 0, Y = 0; trazos.forEach(s => { if(!s.g) s.p.forEach(q => { if(q[0] > X) X = q[0]; if(q[1] > Y) Y = q[1]; }); });
      U = Math.max(.3, Math.min(1, X ? r.width / (X + 14) : 1, Y ? r.height / (Y + 14) : 1));
      cv.style.backgroundSize = `34px 120px,${28 * U}px ${28 * U}px,${28 * U}px ${28 * U}px`;
      cx.setTransform(d * U, 0, 0, d * U, 0, 0); redibuja(); };
    const linea = s => { if(!s.p.length) return; cx.save(); cx.globalCompositeOperation = s.g ? "destination-out" : "source-over";
      cx.strokeStyle = s.c; cx.lineWidth = s.w; cx.lineCap = cx.lineJoin = "round"; if(s.d) cx.setLineDash([12, 9]); cx.beginPath(); cx.moveTo(s.p[0][0], s.p[0][1]);
      if(s.p.length === 1) cx.lineTo(s.p[0][0] + .1, s.p[0][1]);
      for(let k = 1; k < s.p.length; k++) cx.lineTo(s.p[k][0], s.p[k][1]); cx.stroke(); cx.restore(); };
    const redibuja = () => { cx.clearRect(0, 0, cv.width / U, cv.height / U); trazos.forEach(linea); };
    const pos = ev => { const r = cv.getBoundingClientRect(); return [(ev.clientX - r.left) / U, (ev.clientY - r.top) / U]; };
    /* ejes: se tocan con el dedo donde va el origen; se pintan como trazos grises (se borran con la goma y salen en el PDF) */
    let ejes = false, alEjes = () => {};
    const PASO = 28, enRejilla = v => 14 + PASO * Math.round((v - 14) / PASO);
    const ponEjes = ([x, y]) => { x = enRejilla(x); y = enRejilla(y); const r = cv.getBoundingClientRect(), W = r.width / U, H = r.height / U, id = Date.now(), c = "#6b7280";
      const t = (p, w = 2) => trazos.push({c, w, g: false, ej: id, p});
      const x1 = W - 18, y1 = 18;
      t([[Math.max(4, x - 2 * PASO), y], [x1, y]]); t([[x1 - 11, y - 6], [x1, y], [x1 - 11, y + 6]]);
      t([[x, Math.min(H - 4, y + 2 * PASO)], [x, y1]]); t([[x - 6, y1 + 11], [x, y1], [x + 6, y1 + 11]]);
      for(let u = x + PASO; u < x1 - 14; u += PASO) t([[u, y - 5], [u, y + 5]], 1.5);
      for(let u = x - PASO; u > x - 2 * PASO - 1 && u > 4; u -= PASO) t([[u, y - 5], [u, y + 5]], 1.5);
      for(let v = y - PASO; v > y1 + 14; v -= PASO) t([[x - 5, v], [x + 5, v]], 1.5);
      for(let v = y + PASO; v < y + 2 * PASO + 1 && v < H - 4; v += PASO) t([[x - 5, v], [x + 5, v]], 1.5);
      redibuja(); cambia(); };
    /* pizarra digital: un solo trazo a la vez; la mano apoyada (contacto grande) y los toques mientras se escribe no cuentan */
    let activo = null, hayLapiz = false;
    const palma = ev => ev.pointerType === "touch" && (hayLapiz || (ev.width || 0) > 45 || (ev.height || 0) > 45);
    const baja = ev => { if(ev.button > 0) return; ev.preventDefault();
      if(ev.pointerType === "pen") hayLapiz = true;
      if(palma(ev) || (activo !== null && activo !== ev.pointerId)) return;
      activo = ev.pointerId;
      if(ejes){ ejes = false; activo = null; ponEjes(pos(ev)); alEjes(); return; }
      try { cv.setPointerCapture(ev.pointerId); } catch(err) {}
      const fina = ev.pointerType === "pen" ? 2.5 : 3;
      actual = {c: col, w: (goma ? 28 : fina) / U, g: goma, p: [pos(ev)]}; trazos.push(actual); linea(actual); };
    const mueve = ev => { if(!actual || ev.pointerId !== activo) return; ev.preventDefault();
      { const co = ev.getCoalescedEvents ? ev.getCoalescedEvents() : []; (co.length ? co : [ev]).forEach(x => actual.p.push(pos(x))); }
      const s = {...actual, p: actual.p.slice(-6)}; linea(s); };
    /* recta o curva: el trazo se arregla al levantar el lápiz */
    let forma = null;
    const cerca = q => { const g = [enRejilla(q[0]), enRejilla(q[1])]; return Math.hypot(g[0] - q[0], g[1] - q[1]) < 9 ? g : q; };
    const suaviza = p => { if(p.length < 4) return p;
      const r = [p[0]];                                  /* puntos cada 4 px como mucho */
      for(let k = 1; k < p.length; k++){ const a = p[k - 1], b = p[k], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 4));
        for(let j = 1; j <= n; j++) r.push([a[0] + (b[0] - a[0]) * j / n, a[1] + (b[1] - a[1]) * j / n]); }
      let q = r; for(let pase = 0; pase < 6; pase++){ const w = 3;
        q = q.map((x, k) => { if(k === 0 || k === q.length - 1) return x; let sx = 0, sy = 0, c = 0;
          for(let j = Math.max(0, k - w); j <= Math.min(q.length - 1, k + w); j++){ sx += q[j][0]; sy += q[j][1]; c++; } return [sx / c, sy / c]; }); }
      return q.filter((x, k) => k % 2 === 0 || k === q.length - 1); };
    const arregla = s => { if(s.g || !forma || s.p.length < 2) return;
      if(forma === "recta") s.p = [cerca(s.p[0]), cerca(s.p[s.p.length - 1])];
      else if(forma === "asintota"){ let a = cerca(s.p[0]), b = cerca(s.p[s.p.length - 1]); const dx = b[0] - a[0], dy = b[1] - a[1];
        /* casi vertical u horizontal: la pongo recta del todo, en la línea de la cuadrícula más cercana */
        if(Math.abs(dx) < Math.abs(dy) * .25){ const x = enRejilla((a[0] + b[0]) / 2); a = [x, a[1]]; b = [x, b[1]]; }
        else if(Math.abs(dy) < Math.abs(dx) * .25){ const y = enRejilla((a[1] + b[1]) / 2); a = [a[0], y]; b = [b[0], y]; }
        s.p = [a, b]; s.d = 1; s.c = "#d12b2b"; s.w = 2.5; }
      else s.p = suaviza(s.p); };
    const sube = ev => { if(ev && activo !== null && ev.pointerId !== activo) return; activo = null; if(actual){ arregla(actual); actual.p = actual.p.map(q => [Math.round(q[0] * 10) / 10, Math.round(q[1] * 10) / 10]); if(forma) redibuja(); cambia(); } actual = null; };
    cv.addEventListener("pointerdown", baja); cv.addEventListener("pointermove", mueve);
    cv.addEventListener("pointerup", sube); cv.addEventListener("pointercancel", sube);
    /* que la pizarra no haga gestos del táctil (desplazar, zoom, menú al mantener pulsado) mientras escribes */
    const quieto = e => e.preventDefault();
    cv.addEventListener("touchstart", quieto, {passive: false}); cv.addEventListener("touchmove", quieto, {passive: false});
    cv.addEventListener("contextmenu", quieto); cv.addEventListener("selectstart", quieto); cv.addEventListener("dragstart", quieto);
    const ro = new ResizeObserver(ajusta); ro.observe(cv); ajusta();
    return { color(c){ col = c; goma = false; }, goma(){ goma = true; }, borra(){ trazos.length = 0; redibuja(); cambia(); }, ajusta, redibuja,
      ejes(fin){ ejes = true; alEjes = fin || (() => {}); },
      forma(f){ forma = forma === f ? null : f; return forma; },
      deshaz(){ const u = trazos[trazos.length - 1]; if(!u) return; if(u.ej){ while(trazos.length && trazos[trazos.length - 1].ej === u.ej) trazos.pop(); } else trazos.pop(); redibuja(); cambia(); },
      para(){ ro.disconnect(); cv.removeEventListener("pointerdown", baja); cv.removeEventListener("pointermove", mueve); } };
  }

  /* el enunciado flota sobre la pizarra: se mueve arrastrando su barra y se oculta; la posición se recuerda entre ejercicios */
  const FLOTA = {x: null, y: null, w: null, h: null, plegada: false};
  /* tamaño de la letra del enunciado en la pizarra: se recuerda en este ordenador */
  const LETRAS = [1, 1.2, 1.45, 1.75, 2.1, 2.5];
  const letraPiz = () => { let k = 1; try { const v = +localStorage.getItem("piz-letra"); if(v >= 0 && v < LETRAS.length && localStorage.getItem("piz-letra") !== null) k = v; } catch(err) {} return LETRAS[k]; };
  function flotante(caja){
    const f = $(".piz-flota", caja), asa = f && $(".piz-asa", f), zona = $(".piz-lienzo", caja); if(!f) return;   /* se mueve por la parte de escribir */
    f.style.setProperty("--piz-letra", letraPiz());
    let d = null;
    asa.addEventListener("pointerdown", ev => { if(ev.target.closest("button")) return; ev.preventDefault();
      const r = f.getBoundingClientRect(), z = zona.getBoundingClientRect();
      d = {id: ev.pointerId, dx: ev.clientX - r.left, dy: ev.clientY - r.top, z}; try { asa.setPointerCapture(ev.pointerId); } catch(err) {} });
    asa.addEventListener("pointermove", ev => { if(!d || ev.pointerId !== d.id) return;
      const x = Math.max(0, Math.min(d.z.width - f.offsetWidth, ev.clientX - d.z.left - d.dx)), y = Math.max(0, Math.min(d.z.height - 34, ev.clientY - d.z.top - d.dy));
      f.style.left = x + "px"; f.style.top = y + "px"; FLOTA.x = x; FLOTA.y = y; });
    const suelta = () => { d = null; };
    asa.addEventListener("pointerup", suelta); asa.addEventListener("pointercancel", suelta);
    new ResizeObserver(() => { if(f.offsetWidth) FLOTA.w = f.offsetWidth; }).observe(f);
    /* la esquina de abajo a la derecha cambia el tamaño: con el dedo, el lápiz o el ratón (el resize de CSS no va en las tabletas) */
    const tir = document.createElement("div"); tir.className = "piz-tirador"; tir.title = "Arrastra para cambiar el tamaño"; f.appendChild(tir);
    let r0 = null;
    tir.addEventListener("pointerdown", ev => { ev.preventDefault(); ev.stopPropagation();
      const r = f.getBoundingClientRect(), z = zona.getBoundingClientRect();
      r0 = {id: ev.pointerId, x: ev.clientX, y: ev.clientY, w: r.width, h: r.height, l: r.left - z.left, t: r.top - z.top, z}; try { tir.setPointerCapture(ev.pointerId); } catch(err) {} });
    tir.addEventListener("pointermove", ev => { if(!r0 || ev.pointerId !== r0.id) return;
      const w = Math.max(260, Math.min(r0.z.width - r0.l - 4, r0.w + ev.clientX - r0.x)), h = Math.max(90, Math.min(r0.z.height - r0.t - 4, r0.h + ev.clientY - r0.y));
      f.style.width = w + "px"; f.style.height = h + "px"; f.classList.add("con-alto"); FLOTA.w = w; FLOTA.h = h; });
    const fin = () => { r0 = null; }; tir.addEventListener("pointerup", fin); tir.addEventListener("pointercancel", fin);
    /* que no se quede fuera al cambiar de ejercicio */
    requestAnimationFrame(() => { const z = zona.getBoundingClientRect(); const x = Math.max(0, Math.min(z.width - f.offsetWidth, f.offsetLeft)); if(x !== f.offsetLeft){ f.style.left = x + "px"; FLOTA.x = x; } });
  }

  /* en el móvil la solución sale sola, a toda la pantalla: la mitad no da para leerla */
  const movil = () => matchMedia("(max-width:700px),(max-height:500px)").matches;
  const nomGrande = g => !g ? "Pantalla completa" : movil() ? "Ver la pizarra" : "Al lado de la pizarra";
  /* ---------- un ejercicio detrás de otro, dentro de una caja ---------- */
  function corredor(caja, alSalir){
    let cola = [], i = 0, nombre = "", piz = false, lienzo = null;
    /* iPhone antiguo, sin pantalla completa ni popover: mientras está abierta, la pizarra cuelga de <body> */
    const sitio = document.createComment("pizarra");
    const sal = () => { pizarraFuera(); cola = []; alSalir(); };
    /* sin pantalla completa (iPhone, al salir con Esc o al entrar con un enlace) la hoja la encogería: se pone encima de todo */
    const encima = () => { if(!piz || document.fullscreenElement) return;
      if(!caja.showPopover){ if(!sitio.parentNode){ caja.replaceWith(sitio); document.body.appendChild(caja); if(lienzo) lienzo.ajusta(); } return; }
      if(caja.matches(":popover-open")) return; caja.popover = "manual"; caja.showPopover(); if(lienzo) lienzo.ajusta(); };
    function pizarraFuera(){
      piz = false; if(lienzo){ lienzo.para(); lienzo = null; }
      if(caja.popover){ if(caja.matches(":popover-open")) caja.hidePopover(); caja.removeAttribute("popover"); }
      caja.classList.remove("tpau-pizarra"); document.documentElement.classList.remove("con-pizarra-pau");
      if(document.fullscreenElement === caja && document.exitFullscreen) document.exitFullscreen().catch(() => {});
      if(sitio.parentNode) sitio.replaceWith(caja);
    }
    /* la letra de la solución baja lo justo (hasta dos tercios) para que quepa a lo ancho; si aun así no cabe, se desliza */
    const ajustaSol = () => { const s = $(".piz-sol", caja); if(!s || s.hidden) return; const hs = $$(":scope > :not(.piz-sol-barra):not(.piz-sol-enun):not(.tpau-acc)", s); hs.forEach(h => h.style.zoom = "");
      for(let z = .95; z >= .64 && s.scrollWidth > s.clientWidth + 1; z -= .05) hs.forEach(h => h.style.zoom = z); };
    window.addEventListener("resize", () => { if(piz) ajustaSol(); });
    /* la solución, entera: la mitad de la pantalla para ella y la otra mitad para seguir escribiendo */
    function solucion(ver){
      const s = $(".piz-sol", caja), b = $('[data-acc="ver"]', caja); if(!s) return; if(ver && window.TIEMPO) TIEMPO.para();
      s.hidden = !ver; if(ver && movil()){ s.classList.add("grande"); $('[data-acc="solgrande"]', caja).textContent = nomGrande(true); s.scrollTop = 0; }
      $(".piz-zona", caja).classList.toggle("con-sol", ver); if(b) b.textContent = ver ? "Quitar la solución" : "Ver la solución";
      if(!ver){ s.classList.remove("grande"); $('[data-acc="solgrande"]', caja).textContent = "Pantalla completa"; }
      ajustaSol(); if(lienzo) lienzo.ajusta();
      const f = $(".piz-flota", caja), z = $(".piz-lienzo", caja); if(f && f.offsetLeft + f.offsetWidth > z.offsetWidth){ f.style.left = "12px"; }
    }
    function pintaPizarra(e, t, aviso, enlace, sol, art){
      const k = e.n;
      caja.innerHTML = `
        <div class="tpau-ej piz" tabindex="-1">
          <div class="piz-arriba piz-tira">
            <div class="tpau-cab"><p class="tpau-donde"><b>${esc(nombre || nombreTipo(t))}</b></p>${cola.length > 1 ? `<p class="tpau-pos piz-saltos" aria-label="Ir al ejercicio">${cola.map((x, k) => `<button type="button" data-acc="ir" data-i="${k}" class="${k === i ? "activo" : ""}${esBien(x) ? " hecho" : esMal(x) ? " mal" : ""}" title="${esc(String(x.c || ""))} ${x.y || ""}">${k + 1}</button>`).join("")}</p>` : ""}</div>
          </div>
          <div class="piz-zona">
            <canvas class="piz-lienzo" aria-label="Pizarra para escribir"></canvas>
            <div class="piz-flota${FLOTA.h ? " con-alto" : ""}" style="${FLOTA.x != null ? `left:${FLOTA.x}px;top:${FLOTA.y}px;` : ""}${FLOTA.w ? `width:${FLOTA.w}px;` : ""}${FLOTA.h ? `height:${FLOTA.h}px;` : ""}">
              <div class="piz-asa" title="Arrastra para moverlo"><span>Enunciado</span><button type="button" class="piz-letra" data-acc="letra" data-d="-1" aria-label="Letra más pequeña">A−</button><button type="button" class="piz-letra" data-acc="letra" data-d="1" aria-label="Letra más grande">A+</button><button type="button" class="piz-plegar" data-acc="plegar">Ocultar</button></div>
              <div class="piz-flota-cuerpo">
            ${aviso}
            ${e.pseudoEj ? "" : `<p class="tpau-origen">${titulo(e)} <span class="pau-nivel n${e.lv}" title="Dificultad">${PUNTOS[e.lv]} ${NIVEL[e.lv]}</span></p>`}
            <div class="tpau-enun pau-enun piz-enun">${art ? "" : enunciado(e)}</div>
              </div>
            </div>
            ${e.gt ? `<div class="piz-graf" hidden><div class="piz-asa"><span>Gráfica${e.gt.c ? " con " + e.gt.c : ""}</span><button type="button" class="piz-plegar" data-acc="grafica">Cerrar</button></div><svg class="graf mano-graf" data-graf="trozos" data-t="${esc(JSON.stringify(e.gt))}" role="img" aria-label="Gráfica de la función"></svg>${e.gt.calc ? `<div class="mano piz-calc"><p><b>Cálculos para la gráfica</b></p>${e.gt.calc}</div>` : ""}</div>` : ""}
            <div class="piz-sol tpau-sol" hidden>
              <div class="piz-sol-barra"><button type="button" class="boton fino" data-acc="solgrande">Pantalla completa</button><button type="button" class="boton fino" data-acc="solquita">Quitar</button><button type="button" class="boton fino solo-profe" data-acc="solimprime">Imprimir</button></div>
              <details class="piz-sol-enun"><summary>Enunciado</summary><div class="pau-enun">${art ? "" : enunciado(e)}</div></details>
              ${sol}
              <div class="tpau-acc">
                <button type="button" class="boton tpau-bien" data-acc="bien">Me ha salido</button>
                <button type="button" class="boton tpau-mal" data-acc="mal">Lo tengo que repasar</button>
              </div>
            </div>
          </div>
          <div class="piz-barra">
            <div class="piz-utiles" role="group" aria-label="Rotulador">
              <button type="button" class="piz-color activo" data-color="#1b2430" aria-label="Negro"><i style="background:#1b2430"></i></button>
              <button type="button" class="piz-color" data-color="#1f4fd8" aria-label="Azul"><i style="background:#1f4fd8"></i></button>
              <button type="button" class="piz-color" data-color="#d12b2b" aria-label="Rojo"><i style="background:#d12b2b"></i></button>
              <button type="button" class="piz-color" data-color="#14833b" aria-label="Verde"><i style="background:#14833b"></i></button>
              <button type="button" class="piz-goma" data-goma="1">Goma</button>
              <button type="button" class="piz-ejes piz-forma" data-acc="forma" title="Pulsa para cambiar: a mano → recta → curva → asíntota (raya discontinua)">Trazo: a mano</button>
              <button type="button" class="piz-ejes" data-acc="ejes" title="Toca la pizarra donde quieres el origen">Ejes</button>
              <button type="button" class="piz-limpia" data-acc="deshaz">Deshacer</button>
              <button type="button" class="piz-limpia" data-acc="limpia">Borrar todo</button>
              <button type="button" class="piz-limpia" data-acc="pdf" title="Todo lo que has escrito en esta página, con sus enunciados">PDF de lo escrito</button>
            </div>
            <div class="piz-nav">
              ${e.gt ? `<button type="button" class="boton fino" data-acc="grafica">Ver la gráfica</button>` : ""}
              <button type="button" class="boton azul" data-acc="ver">Ver la solución</button>
              ${i ? `<button type="button" class="boton fino" data-acc="atras">Anterior</button>` : ""}
              <button type="button" class="boton fino" data-acc="saltar">${i+1 < cola.length ? "Siguiente" : "Terminar"}</button>
              <button type="button" class="boton fino" data-acc="salir">Cerrar</button>
            </div>
          </div>
        </div>`;
      if(art){ $(".piz-enun", caja).appendChild(art); art.hidden = false; $(".piz-sol-enun", caja).remove(); }
      if(window.TIEMPO) $(".piz-tira .tpau-cab", caja).append(TIEMPO.boton(TIEMPO.pau(art ? (art.querySelector(".enunciado") || art).innerHTML : enunciado(e), e.c)));
      compone(caja); marcado(); flotante(caja);
      if(lienzo) lienzo.para();
      const nuevo = !TRAZOS.has(k); if(nuevo) TRAZOS.set(k, []);
      lienzo = pizarra($(".piz-lienzo", caja), TRAZOS.get(k), () => guardaTrazos(k, e));
      if(nuevo){ const este = lienzo; GUARDA.lee(k).then(v => { const s = TRAZOS.get(k); if(v && v.s && !s.length){ s.push(...v.s); if(lienzo === este) este.ajusta(); } }); }
    }
    function pinta(){
      if(i >= cola.length) return final();
      const e = cola[i], t = tipoDe(e);
      const sol = e.sol
        ? `<article class="hojaex">${procesa(filtraSol(e, e.sol))}</article>`   /* sin apuntes: solo la solución de la pizarra */
        : `<p class="tpau-sinsol">Este ejercicio no está resuelto en la web.</p>`;
      const otro = e.u ? `<a class="pau-otro" href="${esc(e.u)}" target="_blank" rel="noopener">Solución de otro profe <span class="vh">(PDF, se abre en otra pestaña)</span></a>` : "";
      const aviso = (avisoTipo(t.s) ? `<p class="recuadro aviso">${avisoTipo(t.s)}</p>` : "")
        + (e.av ? `<p class="recuadro aviso">${esc(e.av)}</p>` : "")
        + (trampaAqui(e) ? `<p class="recuadro aviso"><b>Dónde está la trampa:</b> ${esc(trampa(e))}</p>` : "")
        + avisoPend(e) + avisoTermina(e) + avisoSinAcabar(e)
        + (e.roto ? `<p class="recuadro aviso">El enunciado de este ejercicio se copió mal del examen: compruébalo en la solución en PDF.</p>` : "");
      const enlace = e.suelto ? (e.base ? `<a class="tpau-n" href="selectividad.html?desde=${pagina}&amp;ej=selectividad#e${e.base}">el ejercicio entero: nº ${e.base} en la tabla</a>` : "")
        : `<a class="tpau-n" href="selectividad.html${(() => { const o = ocultas(e), ls = partes(e).map(p => p.l).filter(l => !(l in o)); return Object.keys(o).length && ls.length ? `?n=${e.n}&amp;marca=${ls.join(",")}` : ""; })()}#e${e.n}" target="_blank" rel="noopener">nº ${e.n} en la tabla (enunciado completo)</a>`;
      const art = e.pseudoEj ? e.ejemplo : EJ.get(e.n);
      if(piz) return pintaPizarra(e, t, aviso, enlace, sol + (otro ? `<p>${otro}</p>` : ""), art);
      if(art){
        caja.innerHTML = `
        <div class="tpau-ej" tabindex="-1">
          <div class="tpau-cab"><p class="tpau-donde"><b>${esc(nombre || nombreTipo(t))}</b>${etiquetaPreg(e)}</p><p class="tpau-pos">${i+1} / ${cola.length}</p></div>
          <div class="tpau-barra" aria-hidden="true"><span style="width:${100*i/cola.length}%"></span></div>
          ${aviso}
          ${e.pseudoEj ? "" : `<p class="tpau-origen">${titulo(e)} <span class="pau-nivel n${e.lv}" title="Dificultad">${PUNTOS[e.lv]} ${NIVEL[e.lv]}</span> ${enlace}</p>`}
          <div class="tpau-hueco"></div>
          ${!e.pseudoEj && e.sol ? `<details class="tpau-mas"><summary>Solución</summary><article class="hojaex">${procesa(filtraSol(e, e.sol))}</article></details>` : ""}
          <div class="tpau-acc">
            <button type="button" class="boton fino" data-acc="saltar">${i+1 < cola.length ? "Siguiente" : "Terminar"}</button>
            ${i ? `<button type="button" class="boton fino" data-acc="atras">Anterior</button>` : ""}
            <button type="button" class="boton fino" data-acc="salir">Volver</button>
          </div>
          ${e.pseudoEj ? "" : `<div class="tpau-acc"><button type="button" class="boton tpau-bien" data-acc="bien">Me ha salido</button><button type="button" class="boton tpau-mal" data-acc="mal">Lo tengo que repasar</button></div>`}
        </div>`;
        $(".tpau-hueco", caja).appendChild(art); art.hidden = false; compone(caja); marcado();
        return;
      }
      caja.innerHTML = `
        <div class="tpau-ej" tabindex="-1">
          <div class="tpau-cab"><p class="tpau-donde"><b>${esc(nombre || nombreTipo(t))}</b>${etiquetaPreg(e)}</p><p class="tpau-pos">${i+1} / ${cola.length}</p></div>
          <div class="tpau-barra" aria-hidden="true"><span style="width:${100*i/cola.length}%"></span></div>
          ${aviso}
          <p class="tpau-origen">${titulo(e)}${e.suelto ? "" : ` <span class="pau-nivel n${e.lv}" title="Dificultad">${PUNTOS[e.lv]} ${NIVEL[e.lv]}</span>`} ${enlace}</p>
          <div class="tpau-enun pau-enun">${enunciado(e)}</div>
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
      compone(caja); marcado();
    }
    function final(){
      pizarraFuera();
      const bien = cola.filter(esBien), mal = cola.filter(esMal);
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
      const n = keyOf(cola[i]);
      est.bien = est.bien.filter(x => x !== n); est.repasar = est.repasar.filter(x => x !== n);
      (bien ? est.bien : est.repasar).push(n); guardaEst();
      if(typeof n === "number" || !bien){ const n0 = cola[i].n; const H = new Set(lee(HECHOS_CLAVE) || []); const k = clave(cola[i]);
        const mismos = cola[i]._parcial ? [] : window.PAU.ex.filter(x => x.n === n0 || (k && clave(x) === k)).map(x => x.n);
        mismos.forEach(m => bien ? H.add(m) : H.delete(m)); guarda(HECHOS_CLAVE, [...H]); }
      /* el ejercicio se queda en pantalla: solo se marca; se pasa al siguiente con «Siguiente» */
      marcado();
    }
    function marcado(){
      const e0 = cola[i]; if(!e0) return; const bien = esBien(e0), mal = esMal(e0);
      const bb = $(".tpau-bien", caja), bm = $(".tpau-mal", caja);
      const o = $(".tpau-origen", caja); if(o){ let tc = $(".tpau-tic", o); if(bien && !tc){ tc = document.createElement("span"); tc.className = "tpau-tic"; tc.title = "Hecho"; tc.textContent = "✓"; o.prepend(tc); } else if(!bien && tc) tc.remove();
        let tx = $(".tpau-x", o); if(mal && !tx){ tx = document.createElement("span"); tx.className = "tpau-tic tpau-x"; tx.title = "Lo tienes que repasar"; tx.textContent = "✗"; o.prepend(tx); } else if(!mal && tx) tx.remove(); }
      if(bb){ bb.setAttribute("aria-pressed", bien); bb.textContent = bien ? "✓ Me ha salido" : "Me ha salido"; }
      if(bm){ bm.setAttribute("aria-pressed", mal); bm.textContent = mal ? "✓ Lo tengo que repasar" : "Lo tengo que repasar"; }
      if((bien || mal) && !piz){ const s = $(".tpau-sol", caja); if(s) s.hidden = false; const v = $('[data-acc="ver"]', caja); if(v) v.hidden = true; }
    }
    caja.addEventListener("click", ev => {
      const b = ev.target.closest("button[data-acc]"); if(!b || !caja.contains(b) || !cola.length) return;
      const acc = b.dataset.acc;
      if(acc === "ver" && piz) solucion($(".piz-sol", caja).hidden);
      else if(acc === "solquita") solucion(false);
      else if(acc === "solimprime") imprimeSol(caja, cola[i]);
      else if(acc === "grafica"){ const gr = $(".piz-graf", caja); gr.hidden = !gr.hidden; if(!gr.hidden){ compone(gr); if(window.pintaGrafs) window.pintaGrafs(gr); } }
      else if(acc === "letra"){ const f = $(".piz-flota", caja), k0 = LETRAS.indexOf(letraPiz()), k = Math.max(0, Math.min(LETRAS.length - 1, k0 + (+b.dataset.d)));
        try { localStorage.setItem("piz-letra", k); } catch(err) {} f.style.setProperty("--piz-letra", LETRAS[k]); }
      else if(acc === "plegar"){ const f = $(".piz-flota", caja); FLOTA.plegada = f.classList.toggle("plegada"); b.textContent = FLOTA.plegada ? "Ver" : "Ocultar"; }
      else if(acc === "solgrande"){ const s = $(".piz-sol", caja); const g = s.classList.toggle("grande"); b.textContent = nomGrande(g); ajustaSol(); }
      else if(acc === "ejes"){ if(lienzo){ b.classList.add("activo"); b.textContent = "Toca el origen"; lienzo.ejes(() => { b.classList.remove("activo"); b.textContent = "Ejes"; }); } }
      else if(acc === "forma"){ if(lienzo){ const sig = {"": "recta", recta: "curva", curva: "asintota", asintota: ""}[b.dataset.f || ""];
        lienzo.forma(sig || b.dataset.f); b.dataset.f = sig; b.classList.toggle("activo", !!sig);
        b.textContent = "Trazo: " + ({"": "a mano", recta: "recta", curva: "curva", asintota: "asíntota"})[sig]; } }
      else if(acc === "deshaz"){ if(lienzo) lienzo.deshaz(); }
      else if(acc === "limpia"){ if(lienzo && confirm("¿Borrar todo lo escrito en este ejercicio?")) lienzo.borra(); }
      else if(acc === "pdf"){ imprimeEscritos(); }
      else if(acc === "ver"){ const s = $(".tpau-sol", caja); s.hidden = false; b.hidden = true; s.scrollIntoView({block:"nearest"}); $(".tpau-bien", caja).focus({preventScroll:true}); }
      else if(acc === "saltar"){ i++; pinta(); arriba(caja); }
      else if(acc === "ir"){ i = +b.dataset.i; pinta(); arriba(caja); }
      else if(acc === "atras"){ i = Math.max(0, i-1); pinta(); arriba(caja); }
      else if(acc === "bien") marca(true);
      else if(acc === "mal") marca(false);
      else if(acc === "repetir"){ cola = cola.filter(esMal); i = 0; pinta(); arriba(caja); }
      else if(acc === "salir"){ sal(); arriba(caja); ATRAS.quita(); }
    });
    caja.addEventListener("click", ev => {
      const c = ev.target.closest(".piz-color, .piz-goma"); if(!c || !lienzo) return;
      $$(".piz-color, .piz-goma", caja).forEach(x => x.classList.toggle("activo", x === c));
      if(c.dataset.goma) lienzo.goma(); else lienzo.color(c.dataset.color);
    });
    document.addEventListener("keydown", ev => {
      if(!piz || ev.target.closest && ev.target.closest("input, textarea")) return;
      if((ev.ctrlKey || ev.metaKey) && ev.key === "z" && lienzo){ ev.preventDefault(); lienzo.deshaz(); return; }
      if(ev.key === "Escape" && !document.fullscreenElement){ sal(); ATRAS.quita(); }
      else if(ev.key === "ArrowRight" || ev.key === "PageDown"){ ev.preventDefault(); i++; pinta(); }
      else if((ev.key === "ArrowLeft" || ev.key === "PageUp") && i){ ev.preventDefault(); i--; pinta(); }
    });
    document.addEventListener("fullscreenchange", () => { if(piz && !document.fullscreenElement){ encima(); if(lienzo) lienzo.ajusta(); } });
    return { solucion(){ if(piz && cola.length) solucion(true); }, empieza(xs, desde, nom, conPizarra){ cola = xs; i = desde || 0; nombre = nom || "";
      if(conPizarra && !piz){ piz = true; ATRAS.capa(sal); caja.classList.add("tpau-pizarra"); document.documentElement.classList.add("con-pizarra-pau");
        if(caja.requestFullscreen) caja.requestFullscreen().catch(encima); else encima(); }
      else if(!conPizarra && piz) pizarraFuera();
      if(piz){ pinta(); return; }
      pinta(); arriba(caja); const ej = $(".tpau-ej", caja); if(ej) ej.focus({preventScroll:true}); } };
  }

  /* ---------- un subapartado de la teoría: sus problemas tipo y todos sus ejercicios ---------- */
  const MAS = [];
  subs.forEach(div => {
    const a = +div.dataset.a, s0 = div.dataset.s || null;
    const t0 = TIPOS.find(x => x.a === a && x.s === s0);
    /* data-f: solo los de un tipo de función (p. ej. «Con contexto») */
    const t = t0 && div.dataset.f ? Object.assign({}, t0, {ex: t0.ex.filter(e => (e.f || []).includes(div.dataset.f))}) : t0;
    if(!t || !t.ex.length){ $$(".tpau-carga", div).forEach(x => x.textContent = "No hay ejercicios de la PAU de este tipo."); return; }
    const s = s0 || APT[a];
    const conTitulo = div.previousElementSibling && div.previousElementSibling.classList.contains("tpau-h3");
    const viejo = div.querySelector(".pau-enlace"); if(viejo) viejo.hidden = true;
    $$(".tpau-carga", div).forEach(x => x.remove());
    const zona = document.createElement("div"); zona.className = "tpau tpau-en-sub"; div.appendChild(zona);
    const pseudo = [], fijos = [];
    $$(".ejemplo", div).forEach(art => {
      /* el ejemplo va dentro de un desplegable: se quita entero (si no, queda la etiqueta vacía en una hoja) */
      const caja = art.parentElement && art.parentElement.closest("details.plegado"), fuera = caja && div.contains(caja) ? caja : art;
      const tit = fuera.previousElementSibling; if(tit && tit.classList.contains("tpau-ejtit")) tit.remove();
      art.remove(); art.hidden = true; if(fuera !== art) fuera.remove();
      /* si el ejemplo es un ejercicio de la PAU, se usa el ejercicio (enunciado y solución de la pizarra), no la versión antigua por pasos */
      const n = +art.dataset.n, otro = !t.ex.some(e => e.n === n) && n ? (window.PAU.ex || []).find(e => e.n === n && e.sol) : null;
      const ex = t.ex.find(e => e.n === n) || (otro ? Object.assign({}, otro, {_t:t}) : null);
      if(ex) fijos.push(ex);
      else { const h = art.querySelector("header h3, header h4") || art.querySelector("h3"); pseudo.push({n:"ej-" + art.id, pseudoEj:true, ejemplo:art, _t:t, c:(h ? h.textContent : "Ejemplo").trim(), b:"", f:[], L:[], lv:0}); }
    });
    /* CL.propios[página]: ejercicios propios, de tipos que en la PAU casi no se ven; siempre al final de su tarjeta */
    const posibles = POSIBLES.concat(((CL.propios || {})[pagina] || []).map((x, i) => Object.assign({ip: i}, x))).filter(x => x.s === s0).map((x, k) => ({n:`pos-${pagina}-${s0 || 0}-${k}`, ip:x.ip, suelto:true, posible:true, _t:t,
      c: (x.propio ? "No es de la PAU" : "Aún no ha salido en la PAU") + (x.tema ? `: ${x.tema}` : ""), cv:"", y:"", lv:0, b:x.b, sol:x.sol, f:[], L:[]}));
    posibles.forEach(e => e._prio = 3);
    const ya = t.ex.filter(e => !e.suelto && !e._termina && yaHecho(e));
    /* el ejercicio para explicar el subapartado: primero los de 2026; entre ellos, el de más nivel y el más completo (lo más típico del subtipo y lo que más pregunta) */
    const frec = {}; t.ex.forEach(e => rasgos(e).forEach(k => frec[k] = (frec[k] || 0) + 1));
    const nota = e => (e.y === 2026 ? 10 : 0) + (e.lv || 0) * 2 + (e.roto ? -6 : 0) + (e.c === "Andalucía" ? 1 : 0) + (e.y >= 2023 ? .3 : 0)
      + rasgos(e).reduce((s, k) => s + frec[k] / t.ex.length, 0) + rasgos(e).length * .3;
    const candidatos = t.ex.filter(e => !ya.includes(e) && typeof e.n === "number" && e.cl !== -1 && !e._termina);
    const explica = noEntra(t.s) || noEsteAno(t.s) || !candidatos.length ? null : candidatos.slice().sort((x, y) => nota(y) - nota(x) || y.y - x.y)[0];
    if(explica) explica._prio = 0;
    const base = (explica ? [explica] : []).concat(prioriza(cubre(t.ex, fijos, explica ? ya.concat([explica]) : ya), t.ex, t.s));
    /* los del «Repaso para el 10» de este subtipo que no estén ya: al final, como difíciles, con su trampa */
    /* un difícil se repite aunque ya se hiciera en otro apartado: su trampa es de este apartado */
    const dificiles = t.ex.filter(e => trampaAqui(e) && !base.includes(e) && !noEntra(t.s));
    dificiles.filter(e => ya.includes(e)).forEach(e => { e._otraVez = yaHecho(e); ya.splice(ya.indexOf(e), 1); });
    dificiles.forEach(e => e._prio = 4);
    /* los que empezaron en otro apartado y se terminan aquí: siempre en clase */
    const terminar = t.ex.filter(e => e._termina && !base.includes(e) && !dificiles.includes(e));
    terminar.forEach(e => e._prio = e._prio ?? 2);
    /* los que la profesora quiere siempre en clase (campo cl) */
    const fijosCl = t.ex.filter(e => e.cl === 1 && !base.includes(e) && !dificiles.includes(e) && !terminar.includes(e));
    fijosCl.forEach(e => e._prio = 1);
    /* los que se terminan aquí van a clase solo si traen algo que no sale en los demás; si no, a casa */
    const cubiertos = new Set(base.concat(fijosCl).filter(e => e.cl !== -1).flatMap(rasgos)), terminarCl = [];
    terminar.forEach(e => { const nuevos = rasgos(e).filter(k => !cubiertos.has(k)); if(nuevos.length){ terminarCl.push(e); nuevos.forEach(k => cubiertos.add(k)); } });
    const tipos = base.filter(e => e.cl !== -1).concat(fijosCl.filter(e => e.cl !== -1)).sort((x, y) => (x._prio ?? 3) - (y._prio ?? 3)).concat(terminarCl).concat(dificiles).concat(posibles);
    /* lista elegida a mano (pau/clase.js, «dif»): solo esos ejercicios, en ese orden y con lo que cada uno tiene de distinto; los demás, en selectividad.html */
    const DIF = !window.PAU_GENERANDO && ((CL.dif || {})[pagina] || {})[a + "|" + (s0 || "")], difDe = new Map();
    if(DIF){ const xs = DIF.map(([n, q]) => { const e = t.ex.find(x => x.n === n) || Object.assign({}, (P.ex || []).find(x => x.n === n), {_t: t}); difDe.set(e, q); e._prio = e._prio ?? 2; return e; }).filter(e => e.b);
      tipos.splice(0, tipos.length, ...xs, ...posibles); ya.splice(0); }
    (window.PAU_ELEGIDOS = window.PAU_ELEGIDOS || {})[a + "|" + (s0 || "")] = tipos.filter(e => typeof e.n === "number").map(e => e.n);
    /* ejemplos de la PAU que no hacen falta en clase (los que no son de la PAU no se muestran) */
    const extras = DIF ? [] : fijos.filter(e => !tipos.includes(e)).concat(pseudo.filter(e => e.ejemplo.dataset.n));
    /* el ejemplo resuelto de este subapartado, si es uno de los ejercicios: se marca para no repetirlo */
    const delEjemplo = new Set(fijos.map(e => e.n).concat(pseudo.map(e => e.n)));
    /* al salir de la pizarra se vuelve a escribir la lista: hay que componer otra vez sus fórmulas y repartir la hoja */
    const run = corredor(zona, () => { portadaSub(); compone(zona); window.dispatchEvent(new Event("resize")); });
    let faltan = [];
    /* cada ejercicio de casa va a la fila del de clase al que más se parece (lo que preguntan y el tipo de función) */
    const jac = (X, Y) => { const A = new Set(X); const i = Y.filter(k => A.has(k)).length; const u = A.size + Y.length - i; return u ? i / u : 1; };
    /* primero el tipo de función (racional, a trozos, con contexto…), después lo que preguntan */
    const parecido = (x, y) => 3 * jac(funcion(x), funcion(y)) + jac(preguntasAqui(x), preguntasAqui(y)) + .01;
    const porDificultad = (x, y) => (y.lv || 0) - (x.lv || 0) || (y.y || 0) - (x.y || 0);
    const etq = distingue(t.ex);
    const corto = e => e.pseudoEj ? esc(e.c) : e.suelto ? esc(e.c) : `${esc(e.c)} ${e.y}${etq.get(e) ? ` <small class="tpau-cv">${esc(etq.get(e))}</small>` : ""}`;
    let casaL = [], tiempoL = [], lista = []; const sobranClase = [], difCasa = [], casaBase = [];
    function portadaSub(){
      const hechos = t.ex.filter(esBien).length;
      /* tres listas: clase · casa (uno por cada forma distinta de hacerlo) · si queda tiempo (se hace igual que uno de clase o de casa).
         «Igual» = mismo tipo de función, lo mismo que preguntan aquí, el mismo número de puntos frontera y, si hay solución, los mismos pasos clave.
         Orden de prioridad: 2026, Andalucía, el más reciente. */
      const resto = t.ex.filter(e => !tipos.includes(e) && !ya.includes(e));
      const casi = xs => { const c = {}; t.ex.forEach(e => new Set(xs(e)).forEach(q => c[q] = (c[q] || 0) + 1)); return new Set(Object.keys(c).filter(q => c[q] >= .8 * t.ex.length)); };
      const comunes = casi(preguntasAqui), fcomunes = casi(funcion);
      const pasosClave = e => { const r = [], tex = ((e.b || "").match(/\$\$[\s\S]*?\$\$|\$[^$]*\$/g) || []).join(" "), sol = (e.sol || "").replace(/<[^>]+>/g, " ");
        const cs = tex.match(/\\begin\{cases\}([\s\S]*?)\\end\{cases\}/); if(cs && cs[1].split("\\\\").filter(x => x.trim()).length >= 3) r.push("tres trozos o más");
        if(/\\pm/.test(sol)) r.push("ecuación de 2.º grado"); if(/descart|no vale|no sirve/i.test(sol)) r.push("descartar soluciones"); return r; };
      /* criterios para agrupar en un mismo problema tipo (lo que cambia la forma de resolverlo en esta página):
         1) la familia de funciones: polinómicas; con racional; con exponencial o logaritmo; con raíz; con valor absoluto;
         2) lo que se pregunta y es propio de esta página (lo de páginas anteriores ya tiene sus problemas tipo);
         3) a trozos, y tres trozos o más. El contexto, el año y los números no cuentan. */
      const familia = e => { const f = e.f || [], r = [];
        if(f.includes("Racional")) r.push("racional"); if(f.includes("Exponencial") || f.includes("Logarítmica")) r.push("exponencial o logarítmica");
        if(f.includes("Irracional")) r.push("irracional"); if(f.includes("Valor absoluto")) r.push("valor absoluto"); if(f.includes("Trigonométrica")) r.push("trigonométrica"); const trozos = f.includes("Trozos") ? ["a trozos"] : [];
        return (r.length ? r : ["polinómica"]).concat(trozos); };
      const fam2 = (() => { const c = {}; t.ex.forEach(e => familia(e).forEach(q => c[q] = (c[q] || 0) + 1)); return new Set(Object.keys(c).filter(q => c[q] >= .8 * t.ex.length)); })();
      const propias = e => (e.L || []).filter(l => LET[l] && pagLetra(l, e) === pagina).map(l => LET[l].toLowerCase());
      const forma = e => [familia(e).filter(x => !fam2.has(x)).sort().join(" y "), propias(e).filter(q => !comunes.has(q)).sort().concat(e.dt || [], pasosClave(e).filter(x => x === "tres trozos o más")).join(", ")];
      const claveForma = e => forma(e).join(" · ");
      /* los de Andalucía 2026 siempre en clase o en casa, aunque repitan tipo */
      const and26 = e => e.c === "Andalucía" && e.y === 2026;
      const puntos = e => (e.y === 2026 ? 1000 : 0) + (e.c === "Andalucía" ? 500 : 0) + (e.roto ? -3000 : 0) + (e.y || 0) + (e.lv || 0) * .1;
      /* en la tarjeta, lo mínimo para que no quede nada sin explicar: el menor grupo de ejercicios que entre todos traen
         todo lo que se puede preguntar aquí (ver rasgo). Un mismo ejercicio puede cubrir varias cosas a la vez.
         Los demás se hacen igual que alguno de la tarjeta y quedan en la página única de selectividad.
         Siempre se queda el de explicar. A igualdad: resuelto, bien copiado, Andalucía 2026, Andalucía, el más reciente. */
      if(!DIF && !(portadaSub.hechos = portadaSub.hechos || new Set()).has(a + "|" + s0)){ portadaSub.hechos.add(a + "|" + s0);
        const fijo = e => e._prio === 0;
        /* lo que hay que haber visto: cada tipo de función, cada pregunta propia de esta página, el contexto, lo que pide el dato,
           descartar soluciones, pedir la gráfica, cada trampa (Repaso para el 10), un ejercicio de Andalucía
           y cada paso distinto en la solución (campo ps del banco, por página: se ha comparado solución a solución).
           Tres trozos, la ecuación de 2.º grado y lo de páginas anteriores no cambian el método: no cuentan. */
        const rasgo = e => [...new Set(familia(e).filter(x => x !== "a trozos" || !fam2.has(x)).concat(propias(e), e.dt || [], funcion(e).includes("con contexto") ? ["con contexto"] : [], pasosClave(e).filter(x => x === "descartar soluciones"), e.gr ? ["pide la gráfica"] : [], trampaAqui(e) ? ["trampa " + e.n] : [], e.c === "Andalucía" ? ["Andalucía"] : [], e.ps && e.ps[pagina] ? ["paso: " + e.ps[pagina]] : []))];
        /* los difíciles (Repaso para el 10) también se hacen en clase: cada trampa es un tipo distinto */
        if(noEntra(t.s) || noEsteAno(t.s)) tipos.filter(e => e._prio === 4).forEach(e => { tipos.splice(tipos.indexOf(e), 1); difCasa.push(e); });
        /* lo ya hecho en otro apartado no se repite en la tarjeta */
        const nYa = new Set(ya.map(e => e.n)); tipos.filter(e => nYa.has(e.n)).forEach(e => tipos.splice(tipos.indexOf(e), 1));
        const num = tipos.filter(e => typeof e.n === "number"), cand = num.concat(resto, difCasa.filter(e => !num.includes(e))).filter(e => !nYa.has(e.n));
        const vistos = new Set(), quedan = [];
        const toma = e => rasgo(e).forEach(k => vistos.add(k));
        cand.filter(fijo).forEach(e => { toma(e); quedan.push(e); });
        let libres = cand.filter(e => !fijo(e));
        const calidad = e => (e.roto ? -100 : 0) + (e.sol || AP.has(e.n) ? 4 : 0) + (and26(e) ? 2 : 0) + (e.c === "Andalucía" ? 1 : 0) + (puntos(e) % 1000) / 1e4;
        /* voraz: el que más cosas nuevas trae; a igualdad, el de más calidad */
        while(true){ let mejor = null, m = 0;
          libres.forEach(e => { const g = rasgo(e).filter(k => !vistos.has(k)).length; if(g > 0 && (g > m || (g === m && calidad(e) > calidad(mejor)))){ m = g; mejor = e; } });
          if(!mejor){ if(!quedan.length && libres.length) mejor = libres.slice().sort((x, y) => calidad(y) - calidad(x))[0]; else break; }
          toma(mejor); quedan.push(mejor); libres = libres.filter(e => e !== mejor); }
        /* quitar los que sobran: si todo lo que trae ya lo traen los demás (primero los de menos calidad) */
        quedan.filter(e => !fijo(e)).sort((x, y) => calidad(x) - calidad(y)).forEach(e => { const otros = new Set(quedan.filter(q => q !== e).flatMap(rasgo));
          if(rasgo(e).every(k => otros.has(k))){ quedan.splice(quedan.indexOf(e), 1); libres.push(e); } });
        /* cambiar uno sin resolver o mal copiado por uno mejor que traiga lo que solo traía él */
        quedan.slice().forEach(e => { if(fijo(e)) return; const otros = new Set(quedan.filter(q => q !== e).flatMap(rasgo)), solo = rasgo(e).filter(k => !otros.has(k));
          const mejor = libres.filter(x => calidad(x) > calidad(e) && solo.every(k => rasgo(x).includes(k))).sort((x, y) => calidad(y) - calidad(x))[0];
          if(mejor){ quedan.splice(quedan.indexOf(e), 1, mejor); libres.splice(libres.indexOf(mejor), 1, e); } });
        libres.forEach(e => { let r = null, m = -1; quedan.forEach(q => { const p = parecido(q, e); if(p > m){ m = p; r = q; } }); e._como = r; sobranClase.push(e);
          if(tipos.includes(e)) tipos.splice(tipos.indexOf(e), 1); });
        /* lo que traía algo distinto y antes iba a casa también se hace en clase: no se puede quedar ningún tipo sin ver */
        quedan.filter(e => !tipos.includes(e)).sort((x, y) => puntos(y) - puntos(x)).forEach(e => { if(noEntra(t.s) || noEsteAno(t.s)){ casaBase.push(e); return; } if(e._prio === undefined || e._prio === 3) e._prio = 2; tipos.push(e); });
        sobranClase.sort((x, y) => puntos(y) - puntos(x));
        /* lo que está en la tarjeta (una sola fila) cuenta como hecho en las páginas siguientes */
        window.PAU_ELEGIDOS[a + "|" + (s0 || "")] = tipos.concat(casaBase).filter(e => typeof e.n === "number").map(e => e.n); }
      casaL = casaBase.slice(); tiempoL = sobranClase.slice();
      faltan = casaL.concat(tiempoL);
      /* lo que trae un ejercicio de casa que no sale en ningún «En clase» de este subapartado (regla: lo que no se ha visto en clase no se puede pedir) */
      /* solo cuenta lo propio de esta página: lo de páginas anteriores ya se ha visto allí */
      const piezas = e => funcion(e).filter(x => x !== "con contexto").concat((e.L || []).filter(l => LET[l] && pagLetra(l, e) === pagina).map(l => LET[l].toLowerCase()), pasosClave(e).filter(x => x !== "ecuación de 2.º grado"));
      const enClase = new Set(tipos.filter(e => typeof e.n === "number").flatMap(piezas));
      casaL.forEach(e => e._nuevo = tipos.length ? piezas(e).filter(x => !enClase.has(x)) : []);
      if(window.PAU_GENERANDO) (window.PAU_FALTAN = window.PAU_FALTAN || []).push(...casaL.filter(e => e._nuevo.length).map(e => [s, e.c + " " + e.y + (etq.get(e) ? " " + etq.get(e) : ""), e.n, e._nuevo.join(", ")]));
      const filas = tipos.map(e => ({e, casa: []})), otros = [];
      faltan.forEach((e, k) => { let mejor = -1, m = 0; filas.forEach((f, j) => { if(typeof f.e.n !== "number") return; const p = parecido(f.e, e); if(p > m){ m = p; mejor = j; } });
        (mejor >= 0 ? filas[mejor].casa : otros).push(k); });
      const etiqueta = e => `<b>${esc(funcion(e).join(", ") || "—")}</b>${preguntasAqui(e).length ? `<br>${esc(preguntasAqui(e).join(", "))}` : ""}`;
      const boton = (e, attr) => `<button type="button" class="tpau-abre tpau-b${esBien(e) ? " hecho" : esMal(e) ? " mal" : ""}" ${attr}>${typeof e.n === "number" ? `<span class="tpau-num">${e.n}</span>` : ""}${marcaLista(e)}${corto(e)}${e.gr ? `<span class="tpau-gr" title="Pide representar la función">Gráfica</span>` : ""}</button>`;
      const celda = (ks, lv) => `<td class="tpau-n${lv}">${ks.filter(k => (faltan[k].lv || 1) === lv).map(k => boton(faltan[k], `data-c="${k}"`)).join("")}</td>`;
      const PRIO = ["Para explicar", "Imprescindible", "Importante", "Si da tiempo", "Difícil"];
      const fila = (f, j) => `<tr><th scope="row"><span class="tpau-prio p${f.e._prio ?? 3}">${PRIO[f.e._prio ?? 3]}</span><span class="tpau-tipo-et">${etiqueta(f.e)}</span></th>
          <td class="tpau-clase">${boton(f.e, `data-k="${j}"`)}${f.e.dt ? ` <span class="tpau-qp">${esc(f.e.dt.join(" y "))}</span>` : ""}${trampaAqui(f.e) ? `<span class="tpau-trampa">${esc(trampa(f.e))}</span>` : ""}${f.e._termina ? ` <span class="tpau-qp">${deDespues(f.e) ? "aquí solo" : "termínalo"}: ${esc(f.e._termina.l)}</span>` : ""}</td>
          ${celda(f.casa, 3)}${celda(f.casa, 2)}${celda(f.casa, 1)}</tr>`;
      const info = e => esc([PRIO[e._prio ?? 3], (e.dt || []).join(" y "), funcion(e).join(", "), trampaAqui(e) ? "Trampa: " + trampa(e) : "", e._termina ? (pgDe(e) === pagina ? "sobre todo: " : deDespues(e) ? "aquí solo: " : "termínalo: ") + e._termina.l : "", e.ps && e.ps[pagina] ? "Paso distinto: " + e.ps[pagina] : ""].filter(Boolean).join(" · "));
      lista = tipos.concat(casaL);
      const chip = (e, k, info) => `<button type="button" class="tpau-abre tpau-nb p${e._prio ?? 3}${esBien(e) ? " hecho" : esMal(e) ? " mal" : ""}" data-l="${k}" title="${typeof e.n === "number" ? "nº " + e.n + " · " : ""}${info}"><b>${k + 1}</b><span>${corto(e)}${e.gr ? `<span class="tpau-gr">Gráfica</span>` : ""}</span></button>`;
      /* detrás de la ficha, cada ejercicio con su enunciado entero; al pinchar se abre en la pizarra.
         Se quita la primera línea si solo es el número del ejercicio y su puntuación. */
      const sinCab = h => String(h || "").replace(/^\s*<p>([\s\S]*?)<\/p>/, (m, x) => { const t = x.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
        const soloNum = t.length < 90 && !/\$|funci|dad[ao]|sea /i.test(t) && (/calificaci|\bpuntos?\b/i.test(t) || /^(?:ejercicio|bloque|parte|pregunta|problema|cuesti[oó]n|opci[oó]n)\b[\s\w.ºª-]*$/i.test(t) || /^[A-D]?\.?\d+\.?$/.test(t));
        return soloNum ? "" : m; });
      const enu = (e, k, attr, info) => `<li data-n="${e.n}"${e.ip >= 0 ? ` data-propio="${e.ip}"` : ""} class="tpau-enu tpau-nb p${e._prio ?? 3}${esBien(e) ? " hecho" : esMal(e) ? " mal" : ""}" ${attr} tabindex="0" role="button" title="Abrir en la pizarra${info ? " · " + info : ""}">
          <p class="tpau-enu-cab"><b class="tpau-enu-n">${k + 1}</b> ${titulo(e)}${e.gr ? ` <span class="tpau-gr">Gráfica</span>` : ""}${marcaLista(e)}${window.TIEMPO ? " " + TIEMPO.pon(TIEMPO.pau(enunciado(e), e.c)) : ""}</p>${difDe.has(e) && !e.posible ? `
          <p class="tpau-dif">${difDe.get(e)}</p>` : ""}
          ${e.sol ? `<button type="button" class="tpau-versol">Ver la solución</button>` : ""}<div class="tpau-enu-b">${sinCab(enunciado(e))}</div></li>`;
      { const dentro = extras.filter(e => !lista.includes(e) && !tiempoL.includes(e)); extras.splice(0, extras.length, ...dentro); }
      zona.innerHTML = `
        <div class="tpau-cabsub"><h4>Ejercicios de la PAU</h4>
          <p class="tpau-meta">${hechos ? `<b class="tpau-ok">${hechos} te han salido</b> · ` : ""}<a href="${enlaceTabla(t)}">todos (${t.ex.length})</a></p></div>
        ${avisoTipo(t.s) ? `<p class="recuadro aviso">${avisoTipo(t.s)}</p>` : ""}
        ${lista.length + tiempoL.length + extras.length ? `<ol class="tpau-enus">${lista.map((e, k) => enu(e, k, `data-l="${k}"`, e._prio !== undefined && tipos.includes(e) ? info(e) : (() => { const [fu, pr] = forma(e); return esc([fu, pr].filter(Boolean).join(" · ") || "lo básico"); })())).join("")}${tiempoL.map((e, k) => enu(e, lista.length + k, `data-t="${k}"`, "")).join("")}${extras.map((e, k) => { const en = e.pseudoEj && e.ejemplo.querySelector(".enunciado"), h = en ? en.cloneNode(true) : null; if(h) h.querySelectorAll(".tenue").forEach(x => x.remove());
          return `<li class="tpau-enu tpau-nb" data-x="${k}" tabindex="0" role="button" title="Abrir en la pizarra: resuelto paso a paso"><p class="tpau-enu-cab"><b class="tpau-enu-n">${lista.length + tiempoL.length + k + 1}</b> ${e.pseudoEj ? esc(((e.ejemplo.querySelector("header .fuente") || {}).textContent || e.c).trim()) : titulo(e)}</p>${h ? `<div class="tpau-enu-b">${h.innerHTML}</div>` : ""}</li>`; }).join("")}</ol>` : `<p class="tpau-ayuda">Todo lo de este tipo sale ya en ejercicios hechos en otros apartados.</p>`}
        ${ya.length ? `<p class="tpau-ya">Ya hechos en otro apartado: ${ya.map(e => `<button type="button" class="tpau-abre" data-y="${ya.indexOf(e)}" title="${esc(NOMPAG[yaHecho(e)] || yaHecho(e))}">${titulo(e)}</button>`).join(" ")}</p>` : ""}
        <p class="tpau-mini">${t.ex.some(esMal) ? `<button type="button" class="tpau-link" data-ir="repasar">Los que tengo que repasar</button> · ` : ""}<button type="button" class="tpau-link" data-ir="pdf" title="Todo lo que has escrito en la pizarra en esta página">PDF de lo escrito</button></p>
        `;
    }
    zona.addEventListener("keydown", ev => { const li = ev.target.closest && ev.target.closest(".tpau-enu"); if(li && ev.target === li && (ev.key === "Enter" || ev.key === " ")){ ev.preventDefault(); li.click(); } });
    zona.addEventListener("click", ev => {
      if(ev.target.closest(".tpau-enu a")) return;
      const v = ev.target.closest(".tpau-versol"), b = v ? v.closest(".tpau-enu") : ev.target.closest("button, .tpau-enu"); if(!b || b.dataset.acc) return;
      if(b.dataset.t !== undefined){ run.empieza(tiempoL, +b.dataset.t, `${s}: para practicar más`, true); if(v) run.solucion(); return; }
      if(b.dataset.ir === "clase") run.empieza(tipos, 0, `${s}: problemas tipo`, true);
      else if(b.dataset.ir === "casa") run.empieza(casaL, 0, `${s}: para casa`, true);
      else if(b.dataset.ir === "pdf") imprimeEscritos();
      else if(b.dataset.c !== undefined) run.empieza(faltan, +b.dataset.c, `${s}: para casa`, true);
      else if(b.dataset.ir === "repasar") run.empieza(t.ex.filter(esMal), 0, `${s}: para repasar`, true);
      else if(b.dataset.x !== undefined) run.empieza([extras[+b.dataset.x]], 0, `${s}: ejemplo resuelto`);
      else if(b.dataset.y !== undefined) run.empieza(ya, +b.dataset.y, `${s}: ya hechos en otro apartado`, true);
      else if(b.dataset.l !== undefined) run.empieza(lista, +b.dataset.l, `${s}: ejercicios de la PAU`, true);
      else if(b.classList.contains("tpau-abre")) run.empieza(tipos, +b.dataset.k, `${s}: problemas tipo`, true);
      else if(b.classList.contains("tpau-preg")) run.empieza(faltan.filter(e => !esBien(e) && preguntas(e).includes(b.dataset.q)), 0, `${s}: te preguntan ${b.dataset.q}`);
      if(v) run.solucion();
    });
    portadaSub(); compone(zona);
    MAS.push({s, a, t, tipos, get casa(){ return casaL; }, get tiempo(){ return tiempoL; }, corto});
  });

  /* ---------- la sección del final: el apartado entero ---------- */
  const runG = corredor(caja, portada);
  let TITF_ = {};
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
      ? `<p class="tpau-o">Además:</p><ul class="tpau-otros">${TIPOS.map((t, k) => subs.some(d => +d.dataset.a === t.a && (d.dataset.s || null) === t.s) ? "" : `<li><button type="button" class="tpau-tipo" data-k="${k}">${esc(nombreTipo(t))}</button> <span class="tpau-cuenta">${t.ex.length}</span></li>`).join("")}</ul>` : "";
    /* «Más problemas de selectividad»: los que se hacen igual que un problema tipo, por subapartados */
    const nTipos = MAS.reduce((n, m) => n + m.tipos.length + m.casa.length, 0);
    const mas = MAS.filter(m => m.tiempo.length).map((m, i) => `<details class="tpau-mas-sub"><summary>${esc(m.s)} <small>${m.tiempo.length}</small></summary>
        <ul class="tpau-tiempo-l">${m.tiempo.map((e, k) => `<li><button type="button" class="tpau-abre tpau-b${esBien(e) ? " hecho" : esMal(e) ? " mal" : ""}" data-m="${MAS.indexOf(m)}" data-mk="${k}">${marcaLista(e)}${m.corto(e)}</button> <span class="tpau-como">como ${m.corto(e._como)}</span></li>`).join("")}</ul></details>`).join("");
    /* lo que no está detrás de ninguna ficha: ejercicios de otros apartados con una parte de este, y los ejemplos de los apuntes.
       Una tarjeta por ejercicio (comunidad, año y qué se hace aquí); al pincharla se abre en la pizarra. Sin enunciados seguidos. */
    const fuera = TIPOS.map((t, k) => [t, k]).filter(([t]) => !subs.some(d => +d.dataset.a === t.a && (d.dataset.s || null) === t.s));
    const TITF = TITF_ = {"Ejercicios sin acabar de otros apartados": ["Empezados en otro apartado", "Aquí haces solo la parte de " + (NOMPAG[pagina] || "este apartado").toLowerCase() + "."],
      "Este apartado dentro de ejercicios de otros apartados": ["Resueltos en los apuntes", "Ejemplos de otros apartados que también traen esto."]};
    const aqui = e => { const ls = e._termina ? [...e._termina.l.matchAll(/([a-z]\d?)\)/g)].map(m => m[1]) : partes(e).filter(q => q.pg === pagina).map(q => q.l);
      return [...new Set(ls)].map(l => l + ")").join(", "); };
    const carta = (e, k, i, n) => `<li class="tpau-carta${esBien(e) ? " hecho" : esMal(e) ? " mal" : ""}" data-k="${k}" data-i="${i}" tabindex="0" role="button" title="Abrir en la pizarra, con la solución">
        <b class="tpau-enu-n">${n}</b><span class="tpau-carta-t">${titulo(e)}${marcaLista(e)}</span>${aqui(e) ? `<span class="tpau-carta-q">Aquí: ${esc(aqui(e))}</span>` : ""}</li>`;
    let num = 0;
    const grupos = fuera.map(([t, k]) => { const [tt, ay] = TITF[t.s] || [nombreTipo(t), ""];
      return `<h3 class="tpau-mas-t">${esc(tt)}</h3>${ay ? `<p class="tpau-mas-ay">${esc(ay)}</p>` : ""}<ol class="tpau-cartas${t.ex.length > 12 ? " plegada" : ""}">${t.ex.map((e, i) => carta(e, k, i, ++num)).join("")}</ol>${t.ex.length > 12 ? `<button type="button" class="tpau-link tpau-vermas" data-ver>Ver los ${t.ex.length}</button>` : ""}`; }).join("");
    caja.innerHTML = subs.length ? `
      <div class="tpau-portada">
        ${grupos || `<p class="tpau-mas-ay">Todos los ejercicios de esta página están detrás de sus fichas.</p>`}
        <p class="tpau-mas-pie"><button type="button" class="boton fino" data-modo="todos">Hacer todos los de la página en la pizarra</button>
          ${nRep ? `<button type="button" class="boton fino" data-modo="repasar">Los que tengo que repasar</button>` : ""}</p>
      </div>` : `
      <div class="tpau-portada">
        <p class="tpau-resumen"><b>${TODOS.length} ejercicios</b>.</p>
        <div class="tpau-empezar">
          <button type="button" class="boton azul" data-modo="tipos">Todos los problemas tipo</button>
          <button type="button" class="boton fino" data-modo="todos">Todos</button>
          ${nRep ? `<button type="button" class="boton fino" data-modo="repasar">Los que tengo que repasar</button>` : ""}
        </div>
        ${lista ? `<p class="tpau-o">Por tipos:</p><ol class="tpau-tipos">${lista}</ol>` : extra}
      </div>`;
    if(subs.length){ const sec = caja.closest("section"), h = sec && sec.querySelector("h2"); if(h) h.textContent = "Más problemas de selectividad";
      const intro = h && h.nextElementSibling; if(intro && intro.tagName === "P" && !intro.closest(".tpau-portada")) intro.hidden = true; }
  }
  caja.addEventListener("keydown", ev => { const li = ev.target.closest && ev.target.closest(".tpau-carta"); if(li && ev.target === li && (ev.key === "Enter" || ev.key === " ")){ ev.preventDefault(); li.click(); } });
  caja.addEventListener("click", ev => {
    const c = ev.target.closest(".tpau-carta"); if(c && caja.querySelector(".tpau-portada")?.contains(c)){ const t = TIPOS[+c.dataset.k]; runG.empieza(t.ex, +c.dataset.i, (TITF_[t.s] || [nombreTipo(t)])[0], true); return; }
    const b = ev.target.closest("button"); if(!b || b.dataset.acc) return;
    if(b.dataset.ver !== undefined){ const ol = b.previousElementSibling; ol.classList.remove("plegada"); b.remove(); return; }
    const m = b.dataset.modo;
    if(m === "tipos") runG.empieza(subs.length ? MAS.flatMap(x => x.tipos.concat(x.casa)) : TIPOS.flatMap(t => cubre(t.ex)), 0, "Problemas tipo de todo el apartado");
    else if(b.dataset.m !== undefined) runG.empieza(MAS[+b.dataset.m].tiempo, +b.dataset.mk, `${MAS[+b.dataset.m].s}: más problemas`, true);
    else if(m === "todos") runG.empieza(TODOS.slice(), 0, "");
    else if(m === "repasar") runG.empieza(TODOS.filter(e => est.repasar.includes(e.n)), 0, "Para repasar");
    else if(b.classList.contains("tpau-tipo")) runG.empieza(TIPOS[+b.dataset.k].ex, 0, "");
    else if(b.classList.contains("tpau-preg")) runG.empieza(TIPOS[+b.dataset.k].ex.filter(e => preguntas(e).includes(b.dataset.q)), 0, "");
  });
  portada();
}
})();
