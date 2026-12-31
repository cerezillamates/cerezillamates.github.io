/* ==========================================================================
   Pizarra de clase: el enunciado arriba y el resto en blanco para escribir.
   Funciona con lápiz, dedo y ratón (y con pizarras digitales antiguas).
   TEMA.pizarra.abrir({id, tit, enun, ant, sig, sol, graf, entera, corregir})
     id        cada ejercicio guarda su propio dibujo mientras la pestaña esté abierta
     ant, sig  funciones para pasar al enunciado anterior o siguiente (opcionales)
     sol       los pasos ya escritos en HTML (con .paso.oculto): salen uno a uno, a mano, al lado de lo que se escribe
     graf      n => HTML de la gráfica cuando se han visto n pasos (opcional; con n = 0, la del enunciado o "")
     entera    la solución sale entera al pedirla, sin paso a paso (Bachillerato)
     min       tiempo máximo en minutos: sale el reloj de tiempo.js (opcional)
     corregir  si se da, aparece el botón «Corregir», que cierra y va a la solución
   ========================================================================== */
(function(){
"use strict";
const TEMA = window.TEMA = window.TEMA || {};
const yo = document.currentScript && document.currentScript.src, hoja = document.createElement("link");
hoja.rel = "stylesheet"; hoja.href = (yo || "../../assets/v2/pizarra-clase.js").replace("pizarra-clase.js", "pizarra-clase.css"); document.head.appendChild(hoja);
const ICO = {ant:"M15 5l-7 7 7 7", sig:"M9 5l7 7-7 7", x:"M6 6l12 12M18 6L6 18", full:"M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"};
const ic = k => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICO[k]}"/></svg>`;
function entera(){ const d = document, e = d.documentElement; if(d.fullscreenElement || d.webkitFullscreenElement) (d.exitFullscreen || d.webkitExitFullscreen).call(d); else { const f = e.requestFullscreen || e.webkitRequestFullscreen; if(f) f.call(e); } }
const COLORES = [["#1f3aa8","Azul"],["#12151c","Negro"],["#d2232a","Rojo"],["#0f7a46","Verde"]];
const GROSOR = [[.0028,"Fino"],[.005,"Medio"],[.009,"Grueso"]];   // en proporción al ancho, para que se vea igual en cualquier pantalla
const lee = (k,d) => { try{ const v = sessionStorage.getItem(k); return v ? JSON.parse(v) : d; }catch(e){ return d; } };
const guarda = (k,v) => { try{ sessionStorage.setItem(k, JSON.stringify(v)); }catch(e){} };
const P = TEMA.pizarra = {abierta:false};
const movil = () => matchMedia("(max-width:700px),(max-height:500px)").matches;   // en el móvil la solución sale sola, a toda la pantalla
let caja, cv, cx, o = {}, trazos = [], rehacer = [], W = 0, H = 0, U = 1, color = 0, grosor = 1, goma = false, cuad = lee("piz:cuad", false), letra = lee("piz:letra", 1);
const vivos = {};
const $ = s => caja.querySelector(s);

function crear(){
  caja = document.createElement("div"); caja.className = "pzc"; caja.hidden = true;
  caja.setAttribute("role","dialog"); caja.setAttribute("aria-label","Pizarra");
  caja.innerHTML = `<header class="pzc-cab"><div class="pzc-lin"><button class="pzc-x" data-a="cerrar" aria-label="Cerrar la pizarra" title="Cerrar (Esc)">${ic("x")}</button><span class="pzc-tit"></span>
      <span class="sp"></span><span class="pzc-tpo"></span><button data-a="menor" aria-label="Enunciado más pequeño" title="Enunciado más pequeño">A−</button><button data-a="mayor" aria-label="Enunciado más grande" title="Enunciado más grande">A+</button></div>
      <div class="pzc-enun"></div></header>
    <div class="pzc-medio"><div class="pzc-zona"><canvas></canvas></div><div class="pzc-sol" hidden><div class="pzc-her"><button data-a="amplia">Pantalla completa</button><button class="solo-profe" data-a="imprime">Imprimir</button><button data-a="tapa">Quitar</button></div><div class="pzc-graf"></div><div class="pzc-res" aria-live="polite"></div></div></div>
    <div class="pzc-bot">
      <button class="pb ico" data-a="ant" aria-label="Enunciado anterior">${ic("ant")}</button>
      <span class="pzc-g">${COLORES.map((c,k)=>`<button class="pzc-c" data-c="${k}" style="--t:${c[0]}" aria-label="${c[1]}" title="${c[1]}"><i></i></button>`).join("")}</span>
      <span class="pzc-g">${GROSOR.map((g,k)=>`<button class="pzc-w" data-w="${k}" aria-label="Trazo ${g[1].toLowerCase()}" title="${g[1]}"><i style="height:${2+k*3}px"></i></button>`).join("")}</span>
      <span class="pzc-g"><button data-a="goma" title="Goma: borra el trazo que tocas">Goma</button><button data-a="deshacer" title="Deshacer (Ctrl + Z)">Deshacer</button><button data-a="limpiar" title="Borrar todo lo escrito">Borrar todo</button></span>
      <button class="pb paso-b" data-a="paso">Siguiente paso</button>
      <button class="pb" data-a="ver">Ver los pasos</button>
      <button class="pb paso-b" data-a="corregir">Corregir</button>
      <button class="pb ico" data-a="full" aria-label="Pantalla completa" title="Pantalla completa">${ic("full")}</button>
      <button class="pb ico" data-a="sig" aria-label="Enunciado siguiente">${ic("sig")}</button>
    </div>`;
  document.body.appendChild(caja);
  cv = $("canvas"); cx = cv.getContext("2d");
  caja.addEventListener("click", ev=>{
    const b = ev.target.closest("button"); if(!b || b.matches(".t-reloj")) return;
    if(b.dataset.c !== undefined){ color = +b.dataset.c; goma = false; }
    else if(b.dataset.w !== undefined){ grosor = +b.dataset.w; goma = false; }
    else ({cerrar, ant:()=>o.ant && o.ant(), sig:()=>o.sig && o.sig(), full:()=>(TEMA.pantallaCompleta || entera)(), goma:()=>{ goma = !goma; }, deshacer, limpiar, paso, tapa, ver:muestra, amplia, imprime,
      cuad:()=>{ cuad = !cuad; guarda("piz:cuad", cuad); }, menor:()=>tam(-1), mayor:()=>tam(1),
      corregir:()=>{ const f = o.corregir; cerrar(); f(); }})[b.dataset.a]();
    estado();
  });
  // mientras se escribe, la página de debajo no se entera (ni deslizar ni teclas)
  ["touchstart","touchmove","touchend"].forEach(t=>caja.addEventListener(t, e=>e.stopPropagation(), {passive:true}));
  document.addEventListener("keydown", e=>{
    if(!P.abierta) return;
    if(e.key==="Escape") cerrar();
    else if((e.ctrlKey||e.metaKey) && e.key.toLowerCase()==="z"){ e.preventDefault(); deshacer(); }
    else if(e.key==="ArrowRight" && o.sol){ e.preventDefault(); paso(); estado(); }
    else if(e.key==="PageDown" && o.sig) o.sig();
    else if(e.key==="PageUp" && o.ant) o.ant();
  });
  addEventListener("beforeprint", papel); addEventListener("afterprint", sinHoja);
  if(window.PointerEvent){
    cv.addEventListener("pointerdown", e=>{ if(e.pointerType==="mouse" && e.button) return; e.preventDefault(); try{ cv.setPointerCapture(e.pointerId); }catch(x){} baja(e.pointerId, e, e.pointerType==="pen" && (e.buttons & 32)); });
    cv.addEventListener("pointermove", e=>{ if(!vivos[e.pointerId]) return; e.preventDefault(); (e.getCoalescedEvents && e.getCoalescedEvents().length ? e.getCoalescedEvents() : [e]).forEach(x=>mueve(e.pointerId, x)); });
    ["pointerup","pointercancel"].forEach(t=>cv.addEventListener(t, e=>sube(e.pointerId)));
  } else {
    const cada = (e,f) => { e.preventDefault(); [...e.changedTouches].forEach(t=>f("t"+t.identifier, t)); };
    cv.addEventListener("touchstart", e=>cada(e, baja)); cv.addEventListener("touchmove", e=>cada(e, mueve)); cv.addEventListener("touchend", e=>cada(e, sube));
    cv.addEventListener("mousedown", e=>baja("m", e)); addEventListener("mousemove", e=>mueve("m", e)); addEventListener("mouseup", ()=>sube("m"));
  }
  addEventListener("resize", ()=>{ if(P.abierta){ estrecha($(".pzc-enun")); letraSol(); } });
  if(document.fonts && document.fonts.addEventListener) document.fonts.addEventListener("loadingdone", ()=>P.abierta && letraSol());
  if(window.ResizeObserver) new ResizeObserver(medir).observe($(".pzc-zona")); else addEventListener("resize", medir);
}

/* puntos en proporción a U, que es el ancho; si la pizarra se hace más pequeña (al abrir la solución o girar la
   tableta), U baja hasta que todo lo escrito cabe: nada se tapa, y al volver al tamaño de antes queda como estaba */
const punto = e => { const r = cv.getBoundingClientRect(); return [(e.clientX-r.left)/U, (e.clientY-r.top)/U]; };
const redondo = p => p.map(v=>Math.round(v*1e4)/1e4);
function baja(id, e, borra){
  const p = redondo(punto(e));
  vivos[id] = goma || borra ? {goma:true} : {c:color, g:grosor, p:[p]};
  if(vivos[id].goma) borrar(p); else { trazos.push(vivos[id]); rehacer = []; traza(vivos[id]); }
}
function mueve(id, e){
  const t = vivos[id]; if(!t) return; const p = redondo(punto(e));
  if(t.goma){ borrar(p); return; }
  const u = t.p[t.p.length-1]; if(Math.hypot(p[0]-u[0], p[1]-u[1]) < .0008) return;
  t.p.push(p); traza(t, true);
}
function sube(id){ if(vivos[id]){ delete vivos[id]; salvar(); estado(); } }
function borrar(p){
  const r = .014, dist = (a,b) => { const dx = b[0]-a[0], dy = b[1]-a[1], l = dx*dx+dy*dy, k = l ? Math.max(0, Math.min(1, ((p[0]-a[0])*dx+(p[1]-a[1])*dy)/l)) : 0; return Math.hypot(p[0]-a[0]-k*dx, p[1]-a[1]-k*dy); };
  const n = trazos.length;
  trazos = trazos.filter(t=>!t.p.some((q,k)=>dist(t.p[k-1]||q, q) < r));
  if(trazos.length !== n) pinta();
}
function traza(t, ultimo){
  const P2 = t.p, n = P2.length; cx.strokeStyle = cx.fillStyle = COLORES[t.c][0]; cx.lineWidth = Math.max(1.5, GROSOR[t.g][0]*U); cx.lineCap = cx.lineJoin = "round";
  if(n===1){ cx.beginPath(); cx.arc(P2[0][0]*U, P2[0][1]*U, cx.lineWidth/2, 0, 7); cx.fill(); return; }
  // curva suave por los puntos medios
  const m = (a,b) => [(a[0]+b[0])/2*U, (a[1]+b[1])/2*U];
  cx.beginPath();
  const ini = ultimo ? Math.max(1, n-2) : 1, q = ini===1 ? [P2[0][0]*U, P2[0][1]*U] : m(P2[ini-2], P2[ini-1]);
  cx.moveTo(q[0], q[1]);
  for(let k=ini; k<n; k++){ const a = P2[k-1], b = m(a, P2[k]); cx.quadraticCurveTo(a[0]*U, a[1]*U, b[0], b[1]); }
  cx.lineTo(P2[n-1][0]*U, P2[n-1][1]*U); cx.stroke();
}
function pinta(){ cx.clearRect(0,0,W,H); trazos.forEach(t=>traza(t)); }
function medir(){
  if(!P.abierta) return;
  const z = $(".pzc-zona"), d = window.devicePixelRatio || 1; W = z.clientWidth; H = z.clientHeight; if(!W || !H) return;
  let x = 1, y = 0; trazos.forEach(t=>t.p.forEach(q=>{ x = Math.max(x, q[0]+.01); y = Math.max(y, q[1]+.01); })); U = Math.min(W/x, y ? H/y : W);
  cv.width = Math.round(W*d); cv.height = Math.round(H*d); cx.setTransform(d,0,0,d,0,0); pinta();
}
/* el siguiente paso de la solución; la letra baja lo justo para que quepan todos */
const faltan = () => caja.querySelectorAll(".pzc-sol .paso.oculto");
/* tablas de Estadística que se rellenan celda a celda (desliza.js): el botón avanza primero la que está a la vista */
const tablaAMedias = () => [...caja.querySelectorAll(".pzc-res .paso:not(.oculto) .desl")].find(d=>+d.dataset.v < +d.querySelector("input").max) || [...caja.querySelectorAll(".pzc-res .paso:not(.oculto) .sim")].find(d=>+d.dataset.i < +d.dataset.s);   /* o la calculadora y la hoja de cálculo, tecla a tecla */
function llena(d){ EST.avanza(d.parentNode); const c = d.querySelector(".dz-t .dz-ahora,.sim-cuerpo"); if(c) c.scrollIntoView({block:"nearest"}); }
function paso(){
  if(o.entera){ faltan().forEach(p=>p.classList.remove("oculto")); if($(".pzc-sol").hidden) muestra(); if(o.graf) grafica(99); return; }
  if($(".pzc-sol").hidden && caja.querySelector(".pzc-res .paso:not(.oculto)")) muestra();
  const t = tablaAMedias(); if(t) return llena(t);
  const s = $(".pzc-sol"), p = faltan()[0]; if(!p) return;
  if(s.hidden) muestra();
  s.querySelectorAll(".actual").forEach(x=>x.classList.remove("actual"));
  p.classList.remove("oculto"); p.classList.add("nuevo","actual"); if(o.graf) grafica(caja.querySelectorAll(".pzc-sol .paso:not(.oculto)").length);
  p.scrollIntoView({block:"nearest"}); const d = tablaAMedias(); if(d) llena(d);
}
function muestra(){ if(window.TIEMPO) TIEMPO.para(); $(".pzc-sol").hidden = false; caja.classList.add("con-sol"); if(movil()) caja.classList.add("toda"); letraSol(); medir(); }
/* la solución: a la derecha para consultarla, a toda la pantalla o quitada; al volver a sacarla sigue por donde iba */
function tapa(){ $(".pzc-sol").hidden = true; caja.classList.remove("con-sol","toda"); medir(); }
function amplia(){ caja.classList.toggle("toda"); letraSol(); medir(); }
/* se imprimen el enunciado y la solución entera, también con Ctrl + P; solo en el navegador de la profesora, como el resto de la web (profe.js) */
function papel(){
  if(!P.abierta || document.querySelector(".pzc-impr")) return;
  const h = document.createElement("div"); h.className = "pzc-impr";
  h.innerHTML = `<h1>${o.tit || ""}</h1><div class="pzc-enun">${o.enun}</div>${o.graf ? `<div class="pzc-graf">${o.graf(99)}</div>` : ""}<div class="pzc-res">${$(".pzc-res").innerHTML}</div>`;
  h.querySelectorAll(".oculto,.actual,.nuevo").forEach(e=>e.classList.remove("oculto","actual","nuevo"));
  h.querySelectorAll(".dz-msgs,.dz-ctl,.zz-svg").forEach(e=>e.remove());
  h.querySelectorAll(".dz-off,.dz-ahora,.dz-luz").forEach(e=>e.classList.remove("dz-off","dz-ahora","dz-luz"));
  document.body.appendChild(h);
}
function sinHoja(){ const h = document.querySelector(".pzc-impr"); if(h) h.remove(); }
function imprime(){ papel(); print(); }
function grafica(n){ const h = o.graf ? o.graf(n) : "", g = $(".pzc-graf"); g.innerHTML = h; g.hidden = !h; caja.classList.toggle("con-graf", !!h); if(h && $(".pzc-sol").hidden) muestra(); else if(h) letraSol(); }
function letraSol(){
  const s = $(".pzc-sol"), r = $(".pzc-res"); if(s.hidden) return;
  const no = () => r.scrollHeight > r.clientHeight+1 || r.scrollWidth > r.clientWidth+1, min = 17;
  let f = movil() ? 18 : Math.min(40, Math.max(19, innerWidth/42));   // la mitad de la pizarra queda siempre para escribir: si no cabe, se desliza
  do s.style.fontSize = f+"px"; while(no() && (f -= 1) >= min);
  estrecha(r);
  while(r.scrollWidth > r.clientWidth+1 && f > 12){ s.style.fontSize = (f -= 1)+"px"; estrecha(r); }
}
/* una cuenta que no cabe a lo ancho se escribe un poco más pequeña, para verla entera sin deslizar */
function estrecha(r){
  const q = getComputedStyle(r), R = r.getBoundingClientRect().left + r.clientWidth - parseFloat(q.paddingRight), L = [...r.querySelectorAll("p,.katex-display")].filter(x => x.offsetParent && x.querySelector(".base") && !x.closest("table,.dz,.zz-w") && !x.querySelector("p,.katex-display"));
  L.forEach(x => { x.style.fontSize = ""; });
  for(let i = 0; i < 3; i++) L.forEach(x => { const a = x.getBoundingClientRect().left, m = Math.max(...[...x.querySelectorAll(".base")].map(e => e.getBoundingClientRect().right)); if(m > R + 1) x.style.fontSize = Math.max(9.5, parseFloat(getComputedStyle(x).fontSize) * Math.max(.6, (R - a) / (m - a) * .99)) + "px"; });
}
const salvar = () => guarda("piz:"+location.pathname+":"+o.id, trazos);
function deshacer(){ if(trazos.length) trazos.pop(); else if(rehacer.length) trazos = rehacer; rehacer = []; pinta(); salvar(); estado(); }
function limpiar(){ if(!trazos.length) return; rehacer = trazos; trazos = []; pinta(); salvar(); }   // «Deshacer» lo recupera
function tam(d){ letra = Math.max(.6, Math.min(1.8, letra + d*.15)); guarda("piz:letra", letra); caja.style.setProperty("--letra", letra); estrecha($(".pzc-enun")); }
function estado(){
  caja.querySelectorAll(".pzc-c").forEach(b=>b.classList.toggle("on", !goma && +b.dataset.c===color));
  caja.querySelectorAll(".pzc-w").forEach(b=>b.classList.toggle("on", !goma && +b.dataset.w===grosor));
  const a = k => $(`[data-a="${k}"]`);
  a("goma").classList.toggle("on", goma); 
  a("deshacer").disabled = !trazos.length && !rehacer.length; a("limpiar").disabled = !trazos.length;
  a("ant").hidden = a("sig").hidden = !o.ant && !o.sig; a("ant").disabled = !o.ant; a("sig").disabled = !o.sig; a("corregir").hidden = !o.corregir;
  const q = o.sol ? faltan().length || tablaAMedias() : 0, visto = o.sol && caja.querySelector(".pzc-res .paso:not(.oculto)");
  a("paso").hidden = !o.sol || (o.entera && visto); a("paso").disabled = !q; a("paso").textContent = o.entera ? "Ver la solución" : q || !o.sol ? "Siguiente paso" : "Resuelto";
  a("ver").hidden = !visto || !$(".pzc-sol").hidden; a("ver").textContent = o.entera ? "Ver la solución" : "Ver los pasos";
  a("amplia").textContent = caja.classList.contains("toda") ? movil() ? "Ver la pizarra" : "A la derecha" : "Pantalla completa";
  $(".pzc-zona").classList.toggle("cuad", cuad); cv.style.cursor = goma ? "cell" : "crosshair";
}
function quita(){ if(!P.abierta) return; P.abierta = false; caja.hidden = true; document.documentElement.classList.remove("con-pzc"); }
function cerrar(){ quita(); if(window.ATRAS) ATRAS.quita(); }
P.cerrar = cerrar;
P.solucion = function(){ if(P.abierta && o.sol){ paso(); estado(); } };
P.abrir = function(op){
  if(!caja) crear();
  o = op; trazos = lee("piz:"+location.pathname+":"+o.id, []); rehacer = [];
  if(window.TIEMPO){ TIEMPO.para(); $(".pzc-tpo").innerHTML = ""; if(o.min) $(".pzc-tpo").append(TIEMPO.boton(o.min)); }
  $(".pzc-tit").textContent = o.tit || ""; $(".pzc-enun").innerHTML = o.enun; $(".pzc-res").innerHTML = o.sol || ""; $(".pzc-sol").hidden = true; caja.classList.remove("con-sol","toda"); $(".pzc-res").scrollTop = 0;
  caja.style.setProperty("--letra", letra);
  if(window.ATRAS) ATRAS.capa(quita);
  P.abierta = true; caja.hidden = false; document.documentElement.classList.add("con-pzc");
  grafica(0); estrecha($(".pzc-enun")); medir(); estado();
  if(document.fonts && document.fonts.ready) document.fonts.ready.then(() => { estrecha($(".pzc-enun")); letraSol(); });
};
})();
