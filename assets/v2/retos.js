/* Retos de Álgebra (2.º y 3.º ESO): tarjetas que se desbloquean y la pantalla de cada actividad
   (tres ejercicios con un hueco y cuatro fichas; sobra una). Las preguntas están en retos-banco.js.
   RETO.pagina(curso, nodo)                    → la página de todos los retos (2eso/retos y 3eso/retos)
   RETO.sesion(curso, dir, ap, [1,2], nodo)    → las actividades de una sesión, dentro de la clase
   RETO.hechas(curso, dir, ap, [1,2])          → cuántas de esas están superadas
   Lo superado se guarda solo en este navegador. En el modo profesora no hay candados. */
window.RETO = (function(){
"use strict";
const tx = s => String(s).replace(/\$([^$]+)\$/g, (_,t)=>{ try{ return katex.renderToString(t,{throwOnError:false,strict:false}); }catch(e){ return t; } });
const FALLOS = 1; // se supera con un fallo como mucho: 5 de 6 o 2 de 3
const pasa = (bien, total) => bien >= total - FALLOS;
const clave = c => "retos:"+c;
const lee = c => { try{ return JSON.parse(localStorage.getItem(clave(c))||"{}"); }catch(e){ return {}; } };
const guarda = (c, id, bien, total) => { const E = lee(c), a = E[id] || {}; E[id] = {b:Math.max(bien, a.b||0), t:total, ok:!!a.ok || pasa(bien,total)}; try{ localStorage.setItem(clave(c), JSON.stringify(E)); }catch(e){} return E[id].ok; };
const idA = (dir, ap, k) => `${dir}-${ap}-${k}`;
const profe = () => document.documentElement.classList.contains("profe");
const busca = (c, dir, ap) => { const N = RETOS[c].find(x=>x.dir===dir); return {N, r:N.retos.find(x=>x.ap===ap)}; };
const CANDADO = '<svg class="rt-can" viewBox="0 0 48 48" aria-hidden="true"><path d="M15 22v-7a9 9 0 0 1 18 0v7" fill="none" stroke="currentColor" stroke-width="4.5"/><rect x="9" y="21" width="30" height="22" rx="4" fill="currentColor"/><circle cx="24" cy="32" r="3.4" class="ojo"/></svg>';

function tarjeta(a, k, e, abierta){
  const est = e && e.ok ? "hecha" : abierta ? "abierta" : "cerrada";
  return `<article class="rt-t ${est}"><h3><small>Actividad ${k+1}</small>${a.t}</h3>
    <div class="rt-m">${est==="cerrada" ? `<p>Bloqueada</p>${CANDADO}` : `<p>${est==="hecha" ? `Superada: ${e.b} de ${e.t}` : e ? `Llevas ${e.b} de ${e.t}` : "Por hacer"}</p><div class="rt-s">${tx("$"+a.s+"$")}</div>`}</div>
    ${est==="cerrada" ? "" : `<button type="button" class="rt-b" data-k="${k}">${est==="hecha" ? "Repetir" : e ? "Otra vez" : "Empezar"}</button>`}</article>`;
}

/* ---------- Página de retos ---------- */
function pagina(c, nodo){
  const L = RETOS[c]; let nv = Math.min(Math.max(parseInt(location.hash.slice(1),10)||1,1),L.length)-1;
  const barras = (N, E) => { const T = N.retos.flatMap(r=>r.act.map((_,k)=>E[idA(N.dir,r.ap,k+1)])), h = T.filter(e=>e&&e.ok).length;
    return `<span class="rt-ba" role="img" aria-label="${h} de ${T.length} superadas">${T.map((_,k)=>`<i${k<h?' class="si"':""}></i>`).join("")}</span>`; };
  function pinta(){
    const E = lee(c), N = L[nv]; let previo = true;
    nodo.innerHTML = `<header class="rt-cab"><h1>Retos de Álgebra</h1>
        <nav class="rt-nv" aria-label="Niveles">${L.map((x,k)=>`<button type="button" class="n${k+1}" data-n="${k}"${k===nv?' aria-current="true"':""}><b>${x.t}</b>${barras(x,E)}</button>`).join("")}</nav>
        <a class="rt-x" href="../../${c}.html" aria-label="Salir">✕</a></header>
      <div class="rt-fila">${N.retos.map((r,j)=>{ const abierto = previo || profe();
        const ok = r.act.map((_,k)=>{ const e = E[idA(N.dir,r.ap,k+1)]; return !!(e&&e.ok); });
        const h = `<section class="rt-r" data-r="${j}"><div class="rt-ts">${r.act.map((a,k)=>tarjeta(a,k,E[idA(N.dir,r.ap,k+1)], abierto && (profe() || ok.slice(0,k).every(Boolean)))).join("")}</div>
          <div class="rt-pie"><h2>Reto ${j+1}. ${r.t}</h2><p>${ok.every(Boolean) ? "Superado" : abierto ? `${ok.filter(Boolean).length} de 3 actividades` : `Se abre al superar el reto ${j}`}</p></div></section>`;
        previo = ok.every(Boolean); return h; }).join("")}</div>`;
  }
  nodo.addEventListener("click", e=>{
    const n = e.target.closest("[data-n]"); if(n){ nv = +n.dataset.n; history.replaceState(null,"","#"+(nv+1)); pinta(); nodo.querySelector(`[data-n="${nv}"]`).focus(); return; }
    const b = e.target.closest("[data-k]"); if(b){ const r = L[nv].retos[+b.closest("[data-r]").dataset.r], x = nodo.querySelector(".rt-fila").scrollLeft; abre(c, L[nv].dir, r, +b.dataset.k, ()=>{ pinta(); nodo.querySelector(".rt-fila").scrollLeft = x; }); }
  });
  pinta(); // el modo profesora se comprueba un momento después de cargar
  new MutationObserver(()=>{ if(!document.querySelector(".rt-act")) pinta(); }).observe(document.documentElement,{attributes:true,attributeFilter:["class"]});
  const F = nodo.querySelector(".rt-fila"), a = [...F.children].find(s=>s.querySelector(".abierta")); if(a) F.scrollLeft = a.offsetLeft - F.offsetLeft;
}

/* ---------- Dentro de una sesión: solo se bloquean entre sí las de esa sesión ---------- */
function sesion(c, dir, ap, ks, nodo){
  const {r} = busca(c,dir,ap);
  const pinta = () => { const E = lee(c); let ab = true; nodo.className = "rt-ses"; nodo.innerHTML = `<div class="rt-ts">${ks.map(k=>{ const e = E[idA(dir,ap,k)], h = tarjeta(r.act[k-1],k-1,e,ab||profe()); ab = !!(e&&e.ok); return h; }).join("")}</div>`; };
  nodo.onclick = e => { const b = e.target.closest("[data-k]"); if(b) abre(c,dir,r,+b.dataset.k,pinta); };
  pinta();
}
const hechas = (c, dir, ap, ks) => { const E = lee(c); return ks.filter(k=>(E[idA(dir,ap,k)]||{}).ok).length; };

/* ---------- La actividad ---------- */
function abre(c, dir, r, k, alCerrar){
  const act = r.act[k], foco = document.activeElement, v = document.createElement("div"), total = act.k*3;
  let p = 0, bien = 0, vistos = [], P, puesto, corregido = false, sel = -1;
  v.className = "rt-act"; v.setAttribute("role","dialog"); v.setAttribute("aria-modal","true"); v.setAttribute("aria-label", act.t);
  document.body.appendChild(v);
  const cierra = () => { document.removeEventListener("keydown", tecla, true); v.remove(); alCerrar(); if(foco && foco.isConnected) foco.focus(); };
  const tecla = e => { e.stopPropagation(); if(e.key==="Escape"){ e.preventDefault(); cierra(); } };
  document.addEventListener("keydown", tecla, true);
  const cab = () => `<header><button type="button" class="rt-x" data-x aria-label="Salir de la actividad">✕</button><p><b>${act.t}</b> ${r.t}</p><span>${act.k>1 && !P.fin ? `Pantalla ${p+1} de ${act.k}` : ""}</span></header>`;
  function nueva(){ P = RETOS_PANTALLA(act, p*3, vistos); vistos.push(...P.q.map(q=>q.e)); puesto = [null,null,null]; corregido = false; sel = -1; pinta(); }
  function pinta(){
    const lleno = puesto.every(x=>x!==null);
    v.innerHTML = `${cab()}<div class="rt-zona"><ol class="rt-ejs">${P.q.map((q,i)=>{ const f = puesto[i], ok = corregido && P.fichas[f]===q.r;
      return `<li class="${corregido ? (ok?"bien":"mal") : ""}"><div class="rt-en"><span>${tx(q.e)}</span> <span class="rt-ho">${q.igual?"= ":""}${tx(q.antes)} <button type="button" class="rt-h${sel===i?" sel":""}${f===null?"":" con"}" data-h="${i}"${corregido?" disabled":""} aria-label="${f===null?"Hueco vacío del ejercicio "+(i+1):"Quitar la ficha del ejercicio "+(i+1)}">${f===null ? "" : tx(P.fichas[f])}</button>${q.unidad?" "+q.unidad:""}</span></div>
        ${corregido ? `<div class="rt-sol"><p class="rt-v">${ok ? "Bien" : `No. Era ${tx(q.r)}${q.unidad?" "+q.unidad:""}`}</p>${ok ? `<details><summary>Ver los pasos</summary>${pasos(q)}</details>` : pasos(q)}</div>` : ""}</li>`; }).join("")}</ol>
      ${corregido ? "" : `<div class="rt-fs" aria-label="Fichas">${P.fichas.map((t,f)=>`<button type="button" class="rt-f" data-f="${f}"${puesto.includes(f)?" disabled":""}>${tx(t)}</button>`).join("")}</div>`}
      </div><footer>${corregido ? `<button type="button" class="rt-b" data-sig>${p+1<act.k ? "Siguientes" : "Terminar"}</button>` : `<button type="button" class="rt-b" data-com${lleno?"":" disabled"}>Comprobar</button>`}</footer>`;
  }
  const pasos = q => `<ol class="rt-ps">${q.p.map(t=>`<li>${/^</.test(t)?t:tx(t)}</li>`).join("")}</ol>`;
  function pon(f, h){ if(h===undefined || h<0) h = sel>=0 && puesto[sel]===null ? sel : puesto.indexOf(null); if(h<0) return; puesto = puesto.map((x,i)=>i===h ? f : x===f ? null : x); sel = -1; pinta(); const s = v.querySelector(".rt-f:not(:disabled)"), l = puesto.every(x=>x!==null); (l ? v.querySelector("[data-com]") : s).focus({preventScroll:true}); }
  function corrige(){ corregido = true; bien += P.q.filter((q,i)=>P.fichas[puesto[i]]===q.r).length; pinta(); v.querySelector("[data-sig]").focus({preventScroll:true}); v.querySelector(".rt-zona").scrollTop = 0; }
  function final(){
    const antes = (lee(c)[idA(dir,r.ap,k+1)]||{}).ok; guarda(c, idA(dir,r.ap,k+1), bien, total); const ok = pasa(bien,total); P = {fin:1};
    v.innerHTML = `${cab()}<div class="rt-zona rt-fin"><p class="rt-n">${bien} de ${total}</p><h2>${ok ? "Actividad superada" : "Todavía no"}</h2><p>${ok ? (k<2 && !antes ? `Se abre la actividad ${k+2}.` : "") : `Se supera con ${total-FALLOS}. Al repetirla salen números nuevos.`}</p>
      <div>${ok ? "" : `<button type="button" class="rt-b" data-otra>Otra vez</button>`}<button type="button" class="rt-b${ok?"":" rt-b2"}" data-x>Volver a las actividades</button>
      <a class="rt-l" href="../${dir}/apuntes.html?ap=${r.ap}">Repasar los apuntes</a></div></div>`;
    v.querySelector(".rt-fin .rt-b").focus();
  }
  let quieto = false;
  v.addEventListener("click", e=>{
    if(quieto){ quieto = false; return; }
    const q = s => e.target.closest(s); let b;
    if(q("[data-x]")) return cierra();
    if(q("[data-otra]")){ p = 0; bien = 0; vistos = []; return nueva(); }
    if(q("[data-com]")) return corrige();
    if(q("[data-sig]")){ p++; return p<act.k ? nueva() : final(); }
    if((b = q("[data-f]"))) return pon(+b.dataset.f);
    if((b = q("[data-h]"))){ const h = +b.dataset.h; if(puesto[h]!==null) puesto[h] = null; sel = h; pinta(); v.querySelector(`[data-h="${h}"]`).focus({preventScroll:true}); }
  });
  /* arrastrar una ficha al hueco (ratón, dedo o pizarra) */
  let a = null;
  v.addEventListener("pointerdown", e=>{ quieto = false; const b = e.target.closest(".rt-f:not(:disabled)"); if(b) a = {b, x:e.clientX, y:e.clientY, va:false}; });
  v.addEventListener("pointermove", e=>{ if(!a) return; const dx = e.clientX-a.x, dy = e.clientY-a.y; if(!a.va && Math.hypot(dx,dy)<8) return; a.va = true; a.b.classList.add("va"); a.b.style.transform = `translate(${dx}px,${dy}px)`; });
  const suelta = e => { if(!a) return; const {b,va} = a; a = null; if(!va) return; quieto = true; setTimeout(()=>{ quieto = false; },60); b.classList.remove("va"); b.style.transform = ""; if(e.type==="pointercancel") return;
    const li = document.elementsFromPoint(e.clientX,e.clientY).map(x=>x.closest && x.closest(".rt-ejs>li")).find(Boolean); if(li) pon(+b.dataset.f, [...li.parentNode.children].indexOf(li)); };
  v.addEventListener("pointerup", suelta); v.addEventListener("pointercancel", suelta);
  /* que las flechas y el dedo no cambien la pantalla de la clase que hay detrás */
  ["touchstart","touchend"].forEach(t=>v.addEventListener(t, e=>e.stopPropagation(), {passive:true}));
  nueva(); v.querySelector(".rt-f").focus({preventScroll:true});
}
return {pagina, sesion, hechas};
})();
