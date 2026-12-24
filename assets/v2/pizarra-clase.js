/* ==========================================================================
   Pizarra de clase: el enunciado arriba y el resto en blanco para escribir.
   Funciona con lápiz, dedo y ratón (y con pizarras digitales antiguas).
   TEMA.pizarra.abrir({id, tit, enun, ant, sig, sol, graf, corregir})
     id        cada ejercicio guarda su propio dibujo mientras la pestaña esté abierta
     ant, sig  funciones para pasar al enunciado anterior o siguiente (opcionales)
     sol       los pasos ya escritos en HTML (con .paso.oculto): salen uno a uno, a mano, al lado de lo que se escribe
     graf      n => HTML de la gráfica cuando se han visto n pasos (opcional; con n = 0, la del enunciado o "")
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
let caja, cv, cx, o = {}, trazos = [], rehacer = [], W = 0, H = 0, color = 0, grosor = 1, goma = false, cuad = lee("piz:cuad", false), letra = lee("piz:letra", 1);
const vivos = {};
const $ = s => caja.querySelector(s);

function crear(){
  caja = document.createElement("div"); caja.className = "pzc"; caja.hidden = true;
  caja.setAttribute("role","dialog"); caja.setAttribute("aria-label","Pizarra");
  caja.innerHTML = `<header class="pzc-cab"><div class="pzc-lin"><button class="pzc-x" data-a="cerrar" aria-label="Cerrar la pizarra" title="Cerrar (Esc)">${ic("x")}</button><span class="pzc-tit"></span>
      <span class="sp"></span><button data-a="menor" aria-label="Enunciado más pequeño" title="Enunciado más pequeño">A−</button><button data-a="mayor" aria-label="Enunciado más grande" title="Enunciado más grande">A+</button></div>
      <div class="pzc-enun"></div></header>
    <div class="pzc-medio"><div class="pzc-zona"><canvas></canvas></div><div class="pzc-sol" hidden><div class="pzc-graf"></div><div class="pzc-res" aria-live="polite"></div></div></div>
    <div class="pzc-bot">
      <button class="pb ico" data-a="ant" aria-label="Enunciado anterior">${ic("ant")}</button>
      <span class="pzc-g">${COLORES.map((c,k)=>`<button class="pzc-c" data-c="${k}" style="--t:${c[0]}" aria-label="${c[1]}" title="${c[1]}"><i></i></button>`).join("")}</span>
      <span class="pzc-g">${GROSOR.map((g,k)=>`<button class="pzc-w" data-w="${k}" aria-label="Trazo ${g[1].toLowerCase()}" title="${g[1]}"><i style="height:${2+k*3}px"></i></button>`).join("")}</span>
      <span class="pzc-g"><button data-a="goma" title="Goma: borra el trazo que tocas">Goma</button><button data-a="deshacer" title="Deshacer (Ctrl + Z)">Deshacer</button><button data-a="limpiar" title="Borrar todo lo escrito">Borrar todo</button><button data-a="cuad" title="Cuadrícula">Cuadrícula</button></span>
      <button class="pb paso-b" data-a="paso">Siguiente paso</button>
      <button class="pb paso-b" data-a="corregir">Corregir</button>
      <button class="pb ico" data-a="full" aria-label="Pantalla completa" title="Pantalla completa">${ic("full")}</button>
      <button class="pb ico" data-a="sig" aria-label="Enunciado siguiente">${ic("sig")}</button>
    </div>`;
  document.body.appendChild(caja);
  cv = $("canvas"); cx = cv.getContext("2d");
  caja.addEventListener("click", ev=>{
    const b = ev.target.closest("button"); if(!b) return;
    if(b.dataset.c !== undefined){ color = +b.dataset.c; goma = false; }
    else if(b.dataset.w !== undefined){ grosor = +b.dataset.w; goma = false; }
    else ({cerrar, ant:()=>o.ant && o.ant(), sig:()=>o.sig && o.sig(), full:()=>(TEMA.pantallaCompleta || entera)(), goma:()=>{ goma = !goma; }, deshacer, limpiar, paso,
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
  if(window.PointerEvent){
    cv.addEventListener("pointerdown", e=>{ if(e.pointerType==="mouse" && e.button) return; e.preventDefault(); try{ cv.setPointerCapture(e.pointerId); }catch(x){} baja(e.pointerId, e, e.pointerType==="pen" && (e.buttons & 32)); });
    cv.addEventListener("pointermove", e=>{ if(!vivos[e.pointerId]) return; e.preventDefault(); (e.getCoalescedEvents && e.getCoalescedEvents().length ? e.getCoalescedEvents() : [e]).forEach(x=>mueve(e.pointerId, x)); });
    ["pointerup","pointercancel"].forEach(t=>cv.addEventListener(t, e=>sube(e.pointerId)));
  } else {
    const cada = (e,f) => { e.preventDefault(); [...e.changedTouches].forEach(t=>f("t"+t.identifier, t)); };
    cv.addEventListener("touchstart", e=>cada(e, baja)); cv.addEventListener("touchmove", e=>cada(e, mueve)); cv.addEventListener("touchend", e=>cada(e, sube));
    cv.addEventListener("mousedown", e=>baja("m", e)); addEventListener("mousemove", e=>mueve("m", e)); addEventListener("mouseup", ()=>sube("m"));
  }
  addEventListener("resize", ()=>P.abierta && letraSol());
  if(document.fonts && document.fonts.addEventListener) document.fonts.addEventListener("loadingdone", ()=>P.abierta && letraSol());
  if(window.ResizeObserver) new ResizeObserver(medir).observe($(".pzc-zona")); else addEventListener("resize", medir);
}

/* puntos en proporción al ancho: al cambiar el tamaño de la ventana lo escrito se conserva */
const punto = e => { const r = cv.getBoundingClientRect(); return [(e.clientX-r.left)/W, (e.clientY-r.top)/W]; };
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
  const P2 = t.p, n = P2.length; cx.strokeStyle = cx.fillStyle = COLORES[t.c][0]; cx.lineWidth = Math.max(1.5, GROSOR[t.g][0]*W); cx.lineCap = cx.lineJoin = "round";
  if(n===1){ cx.beginPath(); cx.arc(P2[0][0]*W, P2[0][1]*W, cx.lineWidth/2, 0, 7); cx.fill(); return; }
  // curva suave por los puntos medios
  const m = (a,b) => [(a[0]+b[0])/2*W, (a[1]+b[1])/2*W];
  cx.beginPath();
  const ini = ultimo ? Math.max(1, n-2) : 1, q = ini===1 ? [P2[0][0]*W, P2[0][1]*W] : m(P2[ini-2], P2[ini-1]);
  cx.moveTo(q[0], q[1]);
  for(let k=ini; k<n; k++){ const a = P2[k-1], b = m(a, P2[k]); cx.quadraticCurveTo(a[0]*W, a[1]*W, b[0], b[1]); }
  cx.lineTo(P2[n-1][0]*W, P2[n-1][1]*W); cx.stroke();
}
function pinta(){ cx.clearRect(0,0,W,H); trazos.forEach(t=>traza(t)); }
function medir(){
  if(!P.abierta) return;
  const z = $(".pzc-zona"), d = window.devicePixelRatio || 1; W = z.clientWidth; H = z.clientHeight;
  cv.width = Math.round(W*d); cv.height = Math.round(H*d); cx.setTransform(d,0,0,d,0,0); pinta();
}
/* el siguiente paso de la solución; la letra baja lo justo para que quepan todos */
const faltan = () => caja.querySelectorAll(".pzc-sol .paso.oculto");
function paso(){
  const s = $(".pzc-sol"), p = faltan()[0]; if(!p) return;
  if(s.hidden) muestra();
  s.querySelectorAll(".actual").forEach(x=>x.classList.remove("actual"));
  p.classList.remove("oculto"); p.classList.add("nuevo","actual"); if(o.graf) grafica(caja.querySelectorAll(".pzc-sol .paso:not(.oculto)").length);
  p.scrollIntoView({block:"nearest"});
}
function muestra(){ $(".pzc-sol").hidden = false; caja.classList.add("con-sol"); letraSol(); }
function grafica(n){ const h = o.graf ? o.graf(n) : "", g = $(".pzc-graf"); g.innerHTML = h; g.hidden = !h; caja.classList.toggle("con-graf", !!h); if(h && $(".pzc-sol").hidden) muestra(); else if(h) letraSol(); }
function letraSol(){
  const s = $(".pzc-sol"), r = $(".pzc-res"); if(s.hidden) return;
  const no = () => r.scrollHeight > r.clientHeight+1 || r.scrollWidth > r.clientWidth+1, alto = innerHeight > innerWidth;
  const ajusta = min => { let f = Math.min(40, Math.max(19, innerWidth/42)); do s.style.fontSize = f+"px"; while(no() && (f -= 1) >= min); };
  caja.classList.remove("largo"); ajusta(alto ? 13 : 19);
  if(no() && !alto){ caja.classList.add("largo"); ajusta(14); }   // si es largo, más sitio para los pasos
}
const salvar = () => guarda("piz:"+location.pathname+":"+o.id, trazos);
function deshacer(){ if(trazos.length) trazos.pop(); else if(rehacer.length) trazos = rehacer; rehacer = []; pinta(); salvar(); estado(); }
function limpiar(){ if(!trazos.length) return; rehacer = trazos; trazos = []; pinta(); salvar(); }   // «Deshacer» lo recupera
function tam(d){ letra = Math.max(.6, Math.min(1.8, letra + d*.15)); guarda("piz:letra", letra); caja.style.setProperty("--letra", letra); }
function estado(){
  caja.querySelectorAll(".pzc-c").forEach(b=>b.classList.toggle("on", !goma && +b.dataset.c===color));
  caja.querySelectorAll(".pzc-w").forEach(b=>b.classList.toggle("on", !goma && +b.dataset.w===grosor));
  const a = k => $(`[data-a="${k}"]`);
  a("goma").classList.toggle("on", goma); a("cuad").classList.toggle("on", cuad);
  a("deshacer").disabled = !trazos.length && !rehacer.length; a("limpiar").disabled = !trazos.length;
  a("ant").hidden = a("sig").hidden = !o.ant && !o.sig; a("ant").disabled = !o.ant; a("sig").disabled = !o.sig; a("corregir").hidden = !o.corregir;
  const q = o.sol ? faltan().length : 0; a("paso").hidden = !o.sol; a("paso").disabled = !q; a("paso").textContent = q || !o.sol ? "Siguiente paso" : "Resuelto";
  $(".pzc-zona").classList.toggle("cuad", cuad); cv.style.cursor = goma ? "cell" : "crosshair";
}
function cerrar(){ if(!P.abierta) return; P.abierta = false; caja.hidden = true; document.documentElement.classList.remove("con-pzc"); }
P.cerrar = cerrar;
P.abrir = function(op){
  if(!caja) crear();
  o = op; trazos = lee("piz:"+location.pathname+":"+o.id, []); rehacer = [];
  $(".pzc-tit").textContent = o.tit || ""; $(".pzc-enun").innerHTML = o.enun; $(".pzc-res").innerHTML = o.sol || ""; $(".pzc-sol").hidden = true; caja.classList.remove("con-sol"); $(".pzc-res").scrollTop = 0;
  caja.style.setProperty("--letra", letra);
  P.abierta = true; caja.hidden = false; document.documentElement.classList.add("con-pzc");
  grafica(0); medir(); estado();
  if(document.fonts && document.fonts.ready) document.fonts.ready.then(letraSol);
};
})();
