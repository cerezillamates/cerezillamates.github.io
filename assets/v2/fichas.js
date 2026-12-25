/* ==========================================================================
   fichas.js — una tarjeta por pantalla (fichas), fila de tarjetas arriba,
   tarjetas que se voltean con sus ejercicios de la PAU detrás y aviso de pasos.
   Copia del bloque de test-pau.js para las páginas que no usan test-pau
   (Probabilidad e Inferencia: sus ejercicios van en .ppau, que aquí cuenta como .tpau-sub).
   ========================================================================== */
(function(){
"use strict";
if(window.FICHAS_HECHAS) return; window.FICHAS_HECHAS = true;
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
$$(".ppau").forEach(d => d.classList.add("tpau-sub"));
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
  const resto = [...st.children].filter(x => !subs.includes(x) && x !== tit && !(st.matches(".tarjeta-tipo") && x.matches(".sub-tarjeta")));
  if(!resto.length) return;
  const v = document.createElement("div"); v.className = "volteo";
  const fr = document.createElement("div"); fr.className = "cara frente";
  const dr = document.createElement("div"); dr.className = "cara dorso";
  (resto[0]).before(v); resto.forEach(x => fr.append(x)); dr.append(...subs); v.append(fr, dr);
  st.classList.add("con-volteo");
  const b = document.createElement("button"); b.type = "button"; b.className = "voltea"; b.textContent = "PAU";
  const pon = () => { const n = dr.querySelectorAll(".tpau-nb, .pp-ej").length; b.textContent = v.classList.contains("vuelta") ? "Volver a la teoría" : "PAU" + (n ? " (" + n + ")" : ""); b.classList.toggle("al-dorso", v.classList.contains("vuelta")); };
  new MutationObserver(pon).observe(dr, {childList: true, subtree: true});
  b.addEventListener("click", () => { v.classList.toggle("vuelta"); pon(); fr.inert = v.classList.contains("vuelta"); dr.inert = !v.classList.contains("vuelta"); });
  dr.inert = true; pon();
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
  if(selec && grupos.length){ const g = {t: selec, els: [selec], selec: true}; grupos.push(g); PAGS.push({g, nom: "Más problemas de selectividad"}); }
  /* vista: fichas (por defecto) o todo seguido; se recuerda */
  let seguido = false; try { seguido = localStorage.getItem("mates:vista") === "seguido"; } catch(err) {}
  const botonVista = txt => { const b = document.createElement("button"); b.type = "button"; b.className = "vista-boton"; b.textContent = txt;
    b.addEventListener("click", () => { try { localStorage.setItem("mates:vista", seguido ? "fichas" : "seguido"); } catch(err) {} location.reload(); }); return b; };
  if(nav && grupos.length > 1 && seguido) nav.append(botonVista("🗂 Ver en fichas"));
  if(nav && grupos.length > (document.body.classList.contains("marco") ? 0 : 1) && !seguido){
    document.body.classList.add("por-pantallas");
    { const bar = document.querySelector("header.barra"), fija = () => { if(bar) document.documentElement.style.setProperty("--alto-barra", bar.getBoundingClientRect().height + "px"); }; fija(); window.addEventListener("resize", fija); }
    grupos.forEach(g => { if(g.selec) nav.insertAdjacentHTML("beforeend", `<a href="#selectividad" class="ficha-selec">Más problemas de selectividad</a>`);
      else if(g.t.tagName === "DETAILS" && !nav.querySelector(`a[href="#${g.t.id}"]`)) nav.insertAdjacentHTML("beforeend", `<a href="#${g.t.id}">${esc(nomG(g))}</a>`); });
    nav.append(botonVista("Ver todo seguido"));
    const pie = document.createElement("div"); pie.className = "pantalla-pie";
    /* las fichas, por su número: el nombre va escrito en la propia ficha */
    const MARCO = document.body.classList.contains("marco");   /* en la carpeta de papel (marco.js), los separadores llevan el nombre */
    if(!MARCO) $$("a:not(.ficha-selec)", nav).forEach((a, k) => { a.title = a.textContent; a.setAttribute("aria-label", `Ficha ${k + 1}: ${a.textContent}`); a.textContent = k + 1; });
    { const x = nav.querySelector(".ficha-selec"); if(x) x.textContent = "Selectividad"; }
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
    const ajusta = (entra, dos) => { if(MARCO) return; const vs = visibles(); vs.forEach(e => { e.style.zoom = ""; if(!dos) e.classList.remove("en-dos"); }); if(entra === false) alEntrar = false; if(PAGS[act].g.selec) return;
      /* en el móvil no se encoge: letra a tamaño normal y la ficha se desplaza hacia abajo */
      if(innerWidth < 760) return;
      /* al entrar en la página, la primera tarjeta tiene que caber debajo del título */
      const arriba = alEntrar && scrollY < 40 ? Math.max(altoCab(), vs[0].getBoundingClientRect().top + 6) : altoCab();
      const h = vs.reduce((a, e) => a + e.getBoundingClientRect().height, 0) + 52, cabe = innerHeight - arriba;
      /* si no cabe, se reduce (hasta el 62 %); si sobra sitio, se agranda (hasta el 145 %) para llenar la pantalla */
      const z = h > cabe ? Math.max(.62, cabe / h) : Math.min(1.45, cabe / h);
      const T = vs.find(e => e.matches && e.matches(".tarjeta-tipo"));
      if(T && !dos && z < .92 && innerWidth >= 1000 && !T.querySelector(":scope > .volteo.vuelta")){ T.classList.add("en-dos");
        const h1 = vs.reduce((a, e) => a + e.getBoundingClientRect().height, 0) + 52;
        if(h1 < h * .9) return ajusta(entra, true); T.classList.remove("en-dos"); }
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
    document.addEventListener("keydown", ev => { if(MARCO) return; if(window.TEMA && TEMA.pizarra && TEMA.pizarra.abierta) return; if(ev.defaultPrevented || ev.altKey || ev.ctrlKey || ev.metaKey || document.body.classList.contains("pizarra")) return;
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
})();
