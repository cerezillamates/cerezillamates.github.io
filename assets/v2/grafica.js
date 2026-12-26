/* ==========================================================================
   grafica.js — gráficas SVG propias y laboratorios interactivos de Análisis
   Sin dependencias externas: todo se dibuja aquí, con el estilo de la web.
   ========================================================================== */
(function(){
"use strict";
const NS = "http://www.w3.org/2000/svg";
const fmt = (v, d=2) => {                 // número con coma decimal y sin ceros sobrantes
  if(!isFinite(v)) return v > 0 ? "+∞" : "−∞";
  let s = (Math.round(v*10**d)/10**d).toString().replace(".", ",");
  return s.replace("-", "−");
};

/* ---------- Lienzo ---------- */
function Graf(svg, o){
  /* en la pizarra, los números de los ejes de un laboratorio crecen con la letra de la hoja */
  const lab = innerWidth > 820 && svg.closest(".m-flujo .lab"), crece = lab ? Math.max(1, Math.min(2, parseFloat(getComputedStyle(lab).fontSize)/15)) : 1;
  const real = Math.round(svg.getBoundingClientRect().width / crece) || 640;
  const W = o.ancho || Math.max(300, Math.min(900, real)), H = Math.round((o.alto || 380) * Math.min(1.1, Math.max(0.8, W/640))), m = o.margen || {i:44, d:16, a:16, b:34};
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.classList.add("graf");
  const g = {svg, W, H, x0:o.x[0], x1:o.x[1], y0:o.y[0], y1:o.y[1], capas:""};
  g.X = x => m.i + (x - g.x0) / (g.x1 - g.x0) * (W - m.i - m.d);
  g.Y = y => H - m.b - (y - g.y0) / (g.y1 - g.y0) * (H - m.a - m.b);
  g.dentro = (x,y) => x>=g.x0 && x<=g.x1 && y>=g.y0-1e-9 && y<=g.y1+1e-9;
  g.add = s => { g.capas += s; return g; };
  g.ejes = (op={}) => {
    const px = op.px || pasoBonito(g.x1-g.x0), py = op.py || pasoBonito(g.y1-g.y0);
    let s = "";
    for(let x=Math.ceil(g.x0/px)*px; x<=g.x1+1e-9; x+=px) s += `<line class="rejilla" x1="${g.X(x)}" x2="${g.X(x)}" y1="${g.Y(g.y0)}" y2="${g.Y(g.y1)}"/>`;
    for(let y=Math.ceil(g.y0/py)*py; y<=g.y1+1e-9; y+=py) s += `<line class="rejilla" x1="${g.X(g.x0)}" x2="${g.X(g.x1)}" y1="${g.Y(y)}" y2="${g.Y(y)}"/>`;
    const ex = (g.y0<=0 && g.y1>=0) ? 0 : g.y0, ey = (g.x0<=0 && g.x1>=0) ? 0 : g.x0;
    s += `<line class="eje" x1="${g.X(g.x0)}" x2="${g.X(g.x1)}" y1="${g.Y(ex)}" y2="${g.Y(ex)}"/>`;
    s += `<line class="eje" x1="${g.X(ey)}" x2="${g.X(ey)}" y1="${g.Y(g.y0)}" y2="${g.Y(g.y1)}"/>`;
    for(let x=Math.ceil(g.x0/px)*px; x<=g.x1+1e-9; x+=px){ if(Math.abs(x-ey)<1e-9 && !op.cero || (op.sinX||[]).some(v=>Math.abs(v-x)<1e-9)) continue;
      s += `<text class="marca-eje" x="${g.X(x)}" y="${g.Y(ex)+17}" text-anchor="middle">${fmt(x,3)}</text>`; }
    for(let y=Math.ceil(g.y0/py)*py; y<=g.y1+1e-9; y+=py){ if(Math.abs(y-ex)<1e-9 || (op.sinY||[]).some(v=>Math.abs(v-y)<1e-9)) continue;
      s += `<text class="marca-eje" x="${g.X(ey)-7}" y="${g.Y(y)+4}" text-anchor="end">${fmt(y,3)}</text>`; }
    if(op.nx) s += `<text class="etq" x="${g.X(g.x1)-2}" y="${g.Y(ex)-8}" text-anchor="end">${op.nx}</text>`;
    if(op.ny) s += `<text class="etq" x="${g.X(ey)+8}" y="${g.Y(g.y1)+14}">${op.ny}</text>`;
    return g.add(s);
  };
  g.curva = (f, a, b, cls="", n=400) => {
    let d = "", pluma = false;
    for(let k=0;k<=n;k++){
      const x = a + (b-a)*k/n, y = f(x);
      if(!isFinite(y) || y < g.y0 - (g.y1-g.y0) || y > g.y1 + (g.y1-g.y0)){ pluma = false; continue; }
      const yc = Math.max(g.y0-(g.y1-g.y0)*0.2, Math.min(g.y1+(g.y1-g.y0)*0.2, y));
      d += (pluma ? "L" : "M") + g.X(x).toFixed(2) + " " + g.Y(yc).toFixed(2);
      pluma = true;
    }
    return g.add(`<path class="curva ${cls}" d="${d}" clip-path="url(#recorte-${g.id})"/>`);
  };
  g.recta = (x1,y1,x2,y2,cls="guia") => g.add(`<line class="${cls}" x1="${g.X(x1)}" y1="${g.Y(y1)}" x2="${g.X(x2)}" y2="${g.Y(y2)}" clip-path="url(#recorte-${g.id})"/>`);
  g.punto = (x,y,hueco=false,r=5.5) => g.dentro(x,y) ? g.add(`<circle class="${hueco?"hueco":"lleno"}" cx="${g.X(x)}" cy="${g.Y(y)}" r="${r}"/>`) : g;
  g.texto = (x,y,t,cls="etq",anc="start",dx=0,dy=0) => g.add(`<text class="${cls}" x="${g.X(x)+dx}" y="${g.Y(y)+dy}" text-anchor="${anc}">${t}</text>`);
  g.area = (f,a,b,n=120) => { let d = `M${g.X(a)} ${g.Y(0)}`;
    for(let k=0;k<=n;k++){ const x=a+(b-a)*k/n; d += `L${g.X(x)} ${g.Y(f(x))}`; }
    return g.add(`<path class="area" d="${d}L${g.X(b)} ${g.Y(0)}Z"/>`); };
  g.entre = (f,h,a,b,n=120) => { let d = `M${g.X(a)} ${g.Y(f(a))}`;
    for(let k=1;k<=n;k++){ const x=a+(b-a)*k/n; d += `L${g.X(x)} ${g.Y(f(x))}`; }
    for(let k=n;k>=0;k--){ const x=a+(b-a)*k/n; d += `L${g.X(x)} ${g.Y(h(x))}`; }
    return g.add(`<path class="area" d="${d}Z"/>`); };
  g.id = Math.random().toString(36).slice(2,8);
  g.pinta = () => { svg.innerHTML = `<defs><clipPath id="recorte-${g.id}"><rect x="${g.X(g.x0)}" y="${g.Y(g.y1)}" width="${g.X(g.x1)-g.X(g.x0)}" height="${g.Y(g.y0)-g.Y(g.y1)}"/></clipPath></defs>` + g.capas; };
  g.limpia = () => { g.capas = ""; return g; };
  return g;
}
function pasoBonito(r){ const p = Math.pow(10, Math.floor(Math.log10(r/6))); const n = r/6/p; return (n<1.5?1:n<3.5?2:n<7.5?5:10)*p; }
window.Graf = Graf; window.fmtNum = fmt;

/* ---------- Ayudas de interfaz ---------- */
const lab = (el) => ({
  svg: el.querySelector("svg.graf") || (()=>{ const s=document.createElementNS(NS,"svg"); s.setAttribute("class","graf"); s.setAttribute("role","img"); el.querySelector(".lienzo").appendChild(s); return s; })(),
  lectura: el.querySelector(".lectura"),
  mandos: el.querySelector(".mandos")
});
const tx = (s) => window.Mates ? s.replace(/\$([^$]+)\$/g, (_,m)=>Mates.tex(m,false)) : s;

/* ==========================================================================
   LAB 1 · Los tipos de discontinuidad
   ========================================================================== */
function labTipos(el){
  const L = lab(el);
  const casos = {
    continua:{t:"Continua", f:x=> x<=2 ? 0.5*x*x-x+1 : 0.5*x+0, ok:true,
      txt:"Los dos límites laterales valen $1$ y $f(2)=1$. Se dibuja sin levantar el lápiz: <span class='ok'>continua en $x=2$</span>."},
    evitable:{t:"Evitable", f:x=> x<2 ? 0.5*x*x-x+1 : 0.5*x, hueco:[2,1], aislado:[2,2.5],
      txt:"Los dos límites laterales valen $1$, así que el límite existe; pero $f(2)=2{,}5$. <span class='mal'>Discontinuidad evitable</span>: bastaría con redefinir $f(2)=1$."},
    salto:{t:"Salto finito", f:x=> x<=2 ? 0.5*x*x-x+1 : 0.5*x+1.5, lleno:[2,1], hueco:[2,2.5],
      txt:"$\\lim_{x\\to2^-}f(x)=1$ y $\\lim_{x\\to2^+}f(x)=2{,}5$: existen pero no coinciden. <span class='mal'>Salto finito</span> de $1{,}5$ unidades."},
    infinito:{t:"Salto infinito", f:x=> x<2 ? 0.5*x*x-x+1 : 1.4/(x-2)+0.6, lleno:[2,1],
      txt:"Por la derecha $f(x)\\to+\\infty$. Uno de los límites laterales es infinito: <span class='mal'>salto infinito</span> (la gráfica se escapa por la recta $x=2$)."}
  };
  const seg = document.createElement("div"); seg.className = "segmentado"; seg.setAttribute("role","group"); seg.setAttribute("aria-label","Tipo de discontinuidad");
  seg.innerHTML = Object.entries(casos).map(([k,c])=>`<button type="button" data-k="${k}" aria-pressed="false">${c.t}</button>`).join("");
  L.mandos.appendChild(seg);
  const pon = (k) => {
    const c = casos[k];
    const g = Graf(L.svg, {x:[-0.5,5], y:[-0.6,5], alto:340}).ejes({px:1, py:1});
    if(c.ok){ g.curva(c.f,-0.5,5); g.punto(2,1); }
    else if(k==="infinito"){ g.curva(c.f,-0.5,1.9999); g.curva(c.f,2.0001,5); g.recta(2,-0.6,2,5,"salto"); g.punto(2,1); }
    else { g.curva(c.f,-0.5,1.9999); g.curva(c.f,2.0001,5); }
    if(c.hueco) g.punto(...c.hueco,true);
    if(c.lleno) g.punto(...c.lleno);
    if(c.aislado) g.punto(...c.aislado);
    g.recta(2,-0.6,2,0,"guia");
    g.texto(2,0,"a = 2","etq","middle",0,30);
    g.pinta();
    L.svg.setAttribute("aria-label", "Gráfica: " + c.t);
    L.lectura.innerHTML = tx(c.txt);
    seg.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed", b.dataset.k===k));
  };
  seg.addEventListener("click", e=>{ const b=e.target.closest("button"); if(b) pon(b.dataset.k); });
  pon("evitable");
}

/* ==========================================================================
   LAB 2 · Coser la función: el parámetro que la hace continua
   Andalucía, PEvAU junio 2019, opción B, ejercicio 2
   f(x) = 1/(x−1) si x<0 ;  x² + a si x ≥ 0
   ========================================================================== */
function labCoser(el){
  const L = lab(el);
  L.mandos.innerHTML = `<label class="campo"><span>Valor de $a$</span> <input type="range" data-p="a" min="-3" max="2" step="0.25" value="1" aria-describedby="${el.id}-lect"><output>1</output></label>`;
  window.Mates && Mates.formulas(L.mandos);
  L.lectura.id = el.id + "-lect";
  const r = L.mandos.querySelector("input"), out = L.mandos.querySelector("output");
  const pon = () => {
    const a = +r.value; out.textContent = fmt(a);
    const g = Graf(L.svg, {x:[-3,2.5], y:[-3.5,5], alto:360}).ejes({px:1, py:1, sinY:[-1]});
    g.curva(x=>1/(x-1), -3, -0.0001);
    g.curva(x=>x*x+a, 0, 2.5, "b");
    const cosida = Math.abs(a+1) < 1e-9;
    g.punto(0,a);                                     // f(0)=a (trozo derecho incluye el 0)
    if(!cosida){ g.punto(0,-1,true); g.recta(0,-1,0,a,"salto");
      g.texto(0,(a-1)/2,`salto de ${fmt(Math.abs(a+1))}`,"etq mano","start",10,0); }
    else g.texto(0,-1,"¡cosida!","etq mano verde","start",16,-18);
    g.pinta();
    L.lectura.innerHTML = tx(`Por la izquierda: $\\lim_{x\\to0^-}\\frac{1}{x-1}=-1$. Por la derecha: $\\lim_{x\\to0^+}(x^2+a)=${fmt(a).replace(",","{,}")}$, y $f(0)=${fmt(a).replace(",","{,}")}$. `) +
      (cosida ? tx(`<span class="ok">Coinciden: con $a=-1$ la función es continua en $x=0$.</span> Mira el ángulo que queda en el punto: eso lo estudia la derivabilidad.`)
              : `<span class="mal">No coinciden: hay un salto.</span> Mueve $a$ hasta que el trozo negro llegue al hueco.`.replace(/\$a\$/, tx("$a$")));
  };
  r.addEventListener("input", pon); pon();
}

/* ==========================================================================
   LAB 3 · La tangente que pasa de un trozo al otro: cómo cambia su pendiente en x = a
   ========================================================================== */
function labLupa(el){
  const L = lab(el);
  const casos = {
    taller:{t:"Suave", a:1, x:[-0.2,2.2], y:[-4,12], fI:x=>6*x-3, dI:x=>6, fD:x=>5*x*x-4*x+2, dD:x=>10*x-4, H:0.9,
      fin:"$f'(1^-)=f'(1^+)=6\\Rightarrow\\exists\\,f'(1)=6$", ok:true, nota:"Andalucía, PEvAU ordinaria 2022"},
    almazara:{t:"Pico", a:40, x:[18,62], y:[0,48], fI:t=>-0.04*t*t+2.4*t, dI:t=>-0.08*t+2.4, fD:t=>40-320/t, dD:t=>320/(t*t), H:18,
      fin:"$f'(40^-)=-0{,}8\\ne f'(40^+)=0{,}2\\Rightarrow\\nexists\\,f'(40)$", ok:false, nota:"Andalucía, PEvAU septiembre 2018"},
    vertical:{t:"Tangente vertical", a:0, x:[-1.4,2.2], y:[-0.6,2], fI:x=>x*x, dI:x=>2*x, fD:x=>Math.sqrt(Math.max(x,0)), dD:x=>x>0?1/(2*Math.sqrt(x)):Infinity, H:1.2,
      fin:"$f'(0^-)=0,\\ f'(0^+)=+\\infty\\Rightarrow\\nexists\\,f'(0)$", ok:false, nota:"$f(x)=x^2$ si $x\\le0$; $\\sqrt{x}$ si $x>0$"}
  };
  L.mandos.innerHTML = `<div class="segmentado" role="group" aria-label="Función">${Object.entries(casos).map(([k,c])=>`<button type="button" data-k="${k}" aria-pressed="false">${c.t}</button>`).join("")}</div>
    <label class="campo"><span>Mueve el punto</span> <input type="range" data-p="x" min="-1" max="1" step="0.01" value="-1"><output></output></label>`;
  window.Mates && Mates.formulas(L.mandos);
  const r = L.mandos.querySelector("input"), out = L.mandos.querySelector("output");
  let k = "taller";
  const n = (v,d=2) => isFinite(v) ? fmt(v,d).replace(",","{,}") : "+\\infty";
  const pon = () => {
    const c = casos[k], v = +r.value, a = c.a, x = a + c.H*Math.sign(v)*v*v, en = Math.abs(v) < 0.005;
    out.innerHTML = tx(`$x=${n(x)}$`);
    const g = Graf(L.svg, {x:c.x, y:c.y, alto:340}).ejes({px:pasoBonito(c.x[1]-c.x[0]), py:pasoBonito(c.y[1]-c.y[0])});
    g.curva(c.fI, c.x[0], a, "", 300); g.curva(c.fD, a, c.x[1], "b", 300);
    g.recta(a, c.y[0], a, c.y[1], "guia");
    const tg = (x0, y0, m, cls) => { if(!isFinite(m)){ g.recta(x0, c.y[0], x0, c.y[1], cls); return; }
      g.recta(c.x[0], y0 + m*(c.x[0]-x0), c.x[1], y0 + m*(c.x[1]-x0), cls); };
    if(!en){
      const izq = x < a, y = izq ? c.fI(x) : c.fD(x), m = izq ? c.dI(x) : c.dD(x);
      tg(x, y, m, "tangente"); g.punto(x, y);
      g.texto(c.x[1], c.y[0], `m = ${isFinite(m)?fmt(m,2):"+∞"}`, "etq mano", "end", -6, -10);
      g.pinta();
      L.lectura.innerHTML = tx(`$m=f'(${n(x)})=${n(m)}$. `) + "Pasa el punto de un trozo al otro y mira qué hace la tangente." + ` <span class="tenue">(${tx(c.nota)})</span>`;
    } else {
      const y = c.fI(a), mI = c.dI(a), mD = c.dD(a);
      tg(a, y, mI, "tangente"); if(!(Math.abs(mI - mD) < 1e-9)) tg(a, y, mD, "tangente"); g.punto(a, y);
      g.pinta();
      L.lectura.innerHTML = tx(`<span class="${c.ok?"ok":"mal"}">${c.fin}</span>`) + ` <span class="tenue">(${tx(c.nota)})</span>`;
    }
    L.mandos.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed", b.dataset.k===k));
  };
  L.mandos.addEventListener("click", e=>{ const b=e.target.closest("button[data-k]"); if(b){ k=b.dataset.k; pon(); }});
  r.addEventListener("input", pon); pon();
}

/* ==========================================================================
   LAB 4 · De la secante a la tangente (beneficio de la almazara en t = 20)
   ========================================================================== */
function labSecante(el){
  const L = lab(el);
  const f = t => -0.04*t*t + 2.4*t, t0 = 20;
  L.mandos.innerHTML = `<label class="campo"><span>$h$</span> <input type="range" data-p="h" min="0" max="1" step="0.005" value="0.4"><output></output></label>`;
  window.Mates && Mates.formulas(L.mandos);
  const r = L.mandos.querySelector("input"), out = L.mandos.querySelector("output");
  const pon = () => {
    const h = 20 * Math.pow(1 - +r.value, 2) + 0.01;      // de 20 años a casi 0
    out.textContent = fmt(h);
    const m = (f(t0+h)-f(t0))/h;
    const g = Graf(L.svg, {x:[0,50], y:[0,42], alto:360}).ejes({px:10, py:10, nx:"t (años)", ny:"B (miles de €)"});
    g.curva(f, 0, 50);
    g.recta(0, f(t0)-m*t0, 50, f(t0)+m*(50-t0), "secante");
    g.recta(0, f(t0)-0.8*t0, 50, f(t0)+0.8*(50-t0), "guia");
    g.recta(t0, 0, t0, f(t0)); g.recta(t0+h, 0, t0+h, f(t0+h));
    g.punto(t0, f(t0)); g.punto(t0+h, f(t0+h), true);
    g.pinta();
    L.lectura.innerHTML = tx(`Tasa de variación media en $[20;\\,${fmt(20+h).replace(",","{,}")}]$: $\\dfrac{B(${fmt(20+h).replace(",","{,}")})-B(20)}{${fmt(h).replace(",","{,}")}}=${fmt(m,4).replace(",","{,}").replace("−","-")}$ miles de euros por año. `) +
      (h < 0.2 ? tx(`<span class="ok">Al hacer $h\\to0$ la secante (roja) se pega a la tangente (discontinua): $B'(20)=0{,}8$.</span>`) : "Acerca el segundo punto con el deslizador.");
  };
  r.addEventListener("input", pon); pon();
}

/* ==========================================================================
   LAB 5 · Dos parámetros, dos condiciones (PEvAU ordinaria 2022)
   f(x) = 6x − 3 si x ≤ 1 ;  ax² + bx + 2 si x > 1
   ========================================================================== */
function labDos(el){
  const L = lab(el);
  L.mandos.innerHTML = `<label class="campo"><span>$a$</span> <input type="range" min="0" max="8" step="0.5" value="2" data-p="a"><output></output></label>
    <label class="campo"><span>$b$</span> <input type="range" min="-8" max="4" step="0.5" value="1" data-p="b"><output></output></label>`;
  window.Mates && Mates.formulas(L.mandos);
  const [ra, rb] = L.mandos.querySelectorAll("input"), [oa, ob] = L.mandos.querySelectorAll("output");
  const pon = () => {
    const a = +ra.value, b = +rb.value; oa.textContent = fmt(a); ob.textContent = fmt(b);
    const g = Graf(L.svg, {x:[-0.5,2.5], y:[-4,14], alto:340}).ejes({px:0.5, py:2});
    g.curva(x=>6*x-3, -0.5, 1);
    g.curva(x=>a*x*x+b*x+2, 1.0001, 2.5, "b");
    const dcha = a+b+2, cont = Math.abs(dcha-3)<1e-9, der = cont && Math.abs(2*a+b-6)<1e-9;
    g.punto(1,3);
    if(!cont) g.punto(1,dcha,true);
    g.texto(1,3, der ? "continua y derivable" : cont ? "continua, con esquina" : "", "etq mano"+(der?" verde":""), "start", 12, 26);
    g.pinta();
    L.lectura.innerHTML = tx(`Continuidad: $a+b+2=${fmt(a).replace(",","{,}")}+${b<0?"("+fmt(b).replace(",","{,}").replace("−","-")+")":fmt(b).replace(",","{,}")}+2=${fmt(dcha).replace(",","{,}").replace("−","-")}$, ${cont ? "igual a $3$ ✓" : "distinto de $3$"}. Derivabilidad: $2a+b=${fmt(2*a+b).replace(",","{,}").replace("−","-")}$, ${Math.abs(2*a+b-6)<1e-9 ? "igual a $6$ ✓" : "distinto de $6$"}. `) +
      (der ? `<span class="ok">Las dos condiciones a la vez: es el sistema que resuelve el ejercicio.</span>` : "Busca los valores que cumplen las dos ecuaciones.");
  };
  ra.addEventListener("input", pon); rb.addEventListener("input", pon); pon();
}

/* ==========================================================================
   LAB 6 · La tangente que se desliza (Andalucía, junio 2019: f(x) = x³ − 9x + 2)
   Se arrastra el punto sobre la curva o se mueve el deslizador.
   ========================================================================== */
function labTangente(el){
  const L = lab(el);
  const f = x => x*x*x - 9*x + 2, d = x => 3*x*x - 9, r3 = Math.sqrt(3);
  const especiales = [[-2,"par"],[2,"par"],[-r3,"max"],[r3,"min"],[0,"inf"]];
  L.mandos.innerHTML = `<div class="segmentado" role="group" aria-label="Qué se ve"><button type="button" data-k="tan" aria-pressed="true">Tangente</button><button type="button" data-k="signo" aria-pressed="false">Signo de $f'$</button><button type="button" data-k="deriv" aria-pressed="false">Gráfica de $f'$</button><button type="button" data-k="curv" aria-pressed="false">Curvatura</button></div>
    <label class="campo"><span>$a$</span> <input type="range" data-p="x0" min="-3.5" max="3.5" step="0.01" value="-0.8"><output></output></label>`;
  window.Mates && Mates.formulas(L.mandos);
  const r = L.mandos.querySelector("input"), out = L.mandos.querySelector("output");
  let modo = "tan", g = null;
  const n = v => fmt(v,2).replace(",","{,}");
  const sg = v => v < 0 ? "-" + n(-v) : "+" + n(v);
  const pon = () => {
    let a = +r.value;
    for(const [p] of especiales) if(Math.abs(a-p) < 0.05){ a = p; }
    out.textContent = fmt(a,2);
    const m = d(a), y0 = f(a), c = y0 - m*a;
    g = Graf(L.svg, {x:[-3.6,3.6], y:[-14,18], alto:370}).ejes({px:1, py:4});
    if(modo === "signo"){
      const tr = [[-3.6,-r3,"mas"],[-r3,r3,"menos"],[r3,3.6,"mas"]];
      g.add(tr.map(([u,v,s])=>`<line class="cinta ${s}" x1="${g.X(u)}" x2="${g.X(v)}" y1="${g.Y(0)}" y2="${g.Y(0)}"/>`).join(""));
      g.texto(-2.65,0,"f′ > 0","etq verde","middle",0,-10); g.texto(-0.95,0,"f′ < 0","etq roja","middle",0,-10); g.texto(2.65,0,"f′ > 0","etq verde","middle",0,-10);
      g.recta(-r3,0,-r3,f(-r3)); g.recta(r3,0,r3,f(r3));
    }
    if(modo === "curv"){
      g.add(`<line class="cinta menos" x1="${g.X(-3.6)}" x2="${g.X(0)}" y1="${g.Y(0)}" y2="${g.Y(0)}"/><line class="cinta curv" x1="${g.X(0)}" x2="${g.X(3.6)}" y1="${g.Y(0)}" y2="${g.Y(0)}"/>`);
      g.texto(-2.65,0,"f″ < 0  ∩","etq roja","middle",0,-10); g.texto(2.65,0,"f″ > 0  ∪","etq azul","middle",0,-10);
      g.punto(0,2,true,6); g.texto(0,2,"inflexión","etq mano","start",10,-10);
    }
    if(modo === "deriv"){ g.curva(d,-3.6,3.6,"r"); g.texto(2.75,d(2.75),"f′","etq roja","start",8,4); g.punto(a,m,false,4.5); g.recta(a,y0,a,m); }
    g.recta(-3.6, 3*-3.6-3, 3.6, 3*3.6-3, "guia");
    g.curva(f,-3.6,3.6);
    g.recta(-3.6, m*-3.6+c, 3.6, m*3.6+c, "secante");
    g.punto(a, y0, false, 7);
    g.add(`<circle class="asa" cx="${g.X(a)}" cy="${g.Y(y0)}" r="18"/>`);
    g.pinta();
    let que;
    if(Math.abs(m) < 1e-9) que = `<span class="ok">Tangente horizontal: $f'(a)=0$. La función pasa de ${a<0?"crecer a decrecer: <b>máximo relativo</b>":"decrecer a crecer: <b>mínimo relativo</b>"}.</span>`;
    else if(Math.abs(m-3) < 1e-9) que = `<span class="ok">Pendiente $3$: la tangente es paralela a $y=3x-3$ (la discontinua). Es una de las dos que pide el apartado a).</span>`;
    else que = m > 0 ? "$f'(a)>0$: aquí la función crece." : "$f'(a)<0$: aquí la función decrece.";
    if(modo === "curv") que = Math.abs(a) < 1e-9 ? `<span class="ok">En $x=0$ cambia la curvatura: <b>punto de inflexión</b> $(0,2)$. La tangente atraviesa la curva.</span>`
      : (a > 0 ? "$f''(a)=6a>0$: la curva queda por encima de la tangente. <b>Convexa</b> $(\\cup)$." : "$f''(a)=6a<0$: la curva queda por debajo de la tangente. <b>Cóncava</b> $(\\cap)$.");
    L.lectura.innerHTML = tx(`$f(${n(a)})=${n(y0)}$ y $f'(${n(a)})=${n(m)}$. Tangente: $y=${Math.abs(m)<1e-9 ? n(c) : n(m)+"x"+(Math.abs(c)<0.005?"":sg(c))}$. `) + tx(que) +
      ` <span class="tenue">Arrastra el punto o usa el deslizador.</span>`;
    L.mandos.querySelectorAll(".segmentado button").forEach(b=>b.setAttribute("aria-pressed", b.dataset.k===modo));
  };
  L.mandos.addEventListener("click", e=>{ const b=e.target.closest("button[data-k]"); if(b){ modo=b.dataset.k; pon(); }});
  r.addEventListener("input", pon);
  arrastre(L.svg, () => g, v => { r.value = Math.max(-3.5, Math.min(3.5, v)).toFixed(2); pon(); });
  pon();
}
/* arrastrar sobre la gráfica: traduce la posición horizontal del puntero a la abscisa */
function arrastre(svg, dameG, alMover){
  let activo = false, ini = null;
  const x = e => { const g = dameG(), t = svg.getScreenCTM(), b = svg.getBoundingClientRect(), px = t ? (e.clientX - t.e) / t.a : (e.clientX - b.left) * g.W / b.width;   /* si el dibujo no llena su hueco, el punto sigue debajo del dedo */
    const m = g.X(g.x0), M = g.X(g.x1); return g.x0 + (px - m) / (M - m) * (g.x1 - g.x0); };
  /* Con ratón, el punto sigue al puntero desde el primer clic. Con el dedo, solo un gesto horizontal mueve el punto;
     un gesto vertical deja que la página haga scroll (touch-action: pan-y). */
  svg.addEventListener("pointerdown", e => {
    if(e.pointerType === "touch"){ ini = {x:e.clientX, y:e.clientY, id:e.pointerId}; return; }
    activo = true; svg.setPointerCapture(e.pointerId); alMover(x(e)); });
  svg.addEventListener("pointermove", e => {
    if(!activo && ini && e.pointerId === ini.id){
      const dx = Math.abs(e.clientX - ini.x), dy = Math.abs(e.clientY - ini.y);
      if(dx > 8 && dx > dy){ activo = true; try{ svg.setPointerCapture(e.pointerId); }catch(_){} } else if(dy > 8){ ini = null; }
    }
    if(activo) alMover(x(e)); });
  ["pointerup","pointercancel"].forEach(t => svg.addEventListener(t, () => { activo = false; ini = null; }));
}

/* ==========================================================================
   LAB 7 · La ventana: extremos absolutos en [a, b] (precio del oro)
   ========================================================================== */
function labVentana(el){
  const L = lab(el);
  const P = d => d*d*d/3 - 15*d*d + 144*d + 1500;
  L.mandos.innerHTML = `<label class="campo"><span>Desde el día</span> <input type="range" data-p="a" min="1" max="30" step="1" value="1"><output></output></label>
    <label class="campo"><span>hasta el día</span> <input type="range" data-p="b" min="2" max="31" step="1" value="31"><output></output></label>`;
  window.Mates && Mates.formulas(L.mandos);
  const [ra, rb] = L.mandos.querySelectorAll("input"), [oa, ob] = L.mandos.querySelectorAll("output");
  const e = v => fmt(v,2).replace(",","{,}");
  const pon = (ev) => {
    let a = +ra.value, b = +rb.value;
    if(a >= b){ if(ev && ev.target === ra){ b = a+1; rb.value = b; } else { a = b-1; ra.value = a; } }
    oa.textContent = a; ob.textContent = b;
    const g = Graf(L.svg, {x:[0,32], y:[800,2000], alto:350}).ejes({px:5, py:200, nx:"d (día)", ny:"€/kg"});
    g.add(`<rect class="ventana" x="${g.X(a)}" y="${g.Y(2000)}" width="${g.X(b)-g.X(a)}" height="${g.Y(800)-g.Y(2000)}"/>`);
    g.curva(P,1,31,"tenue"); g.curva(P,a,b);
    const cand = [[a,"extremo"],[b,"extremo"]];
    [6,24].forEach(c => { if(c>a && c<b) cand.push([c,"P′ = 0"]); });
    const vals = cand.map(([d,t])=>({d,t,v:P(d)}));
    const max = vals.reduce((p,q)=>q.v>p.v?q:p), min = vals.reduce((p,q)=>q.v<p.v?q:p);
    vals.forEach(c => g.punto(c.d, c.v, false, (c===max||c===min) ? 6.5 : 4.5));
    g.texto(max.d, max.v, "máximo", "etq mano verde", "middle", 0, -14);
    g.texto(min.d, min.v, "mínimo", "etq mano", "start", 10, -10);
    g.pinta();
    vals.sort((p,q)=>p.d-q.d);
    L.lectura.innerHTML = tx(`Candidatos en $[${a},${b}]$: ` + vals.map(c=>`$P(${c.d})=${e(c.v)}$`).join(", ") + ". ") +
      `<span class="ok">Máximo: día ${max.d}, ${fmt(max.v,2)} €/kg.</span> <span class="mal">Mínimo: día ${min.d}, ${fmt(min.v,2)} €/kg.</span>` +
      ((6>a&&6<b)||(24>a&&24<b) ? "" : ` <span class="tenue">No hay ningún punto con $P'=0$ en el interior de la ventana: los extremos absolutos están en los bordes.</span>`.replace(/\$([^$]+)\$/g,(_,m)=>window.Mates?Mates.tex(m,false):m));
  };
  ra.addEventListener("input", pon); rb.addEventListener("input", pon); pon();
}

/* ==========================================================================
   LAB 8 · Acércate: el límite como lo que «se ve venir»
   ========================================================================== */
function labAcercate(el){
  const L = lab(el);
  const casos = {
    hueco:{t:"0/0 en x = 1", f:x=>(x*x+x-2)/(x*x-x), a:1, x:[-0.5,3], y:[-2,6], lim:"3",
      tex:"\\lim\\limits_{x\\to1}\\dfrac{x^2+x-2}{x^2-x}", fin:"Por los dos lados los valores se acercan a $3$, aunque $f(1)$ no existe (hay un hueco): el límite es $3$.", que:"Discontinuidad evitable en $x=1$: un hueco, no hay asíntota."},
    polo:{t:"k/0 en x = 2", f:x=>(6-2*x)/(x-2), a:2, x:[-1,5], y:[-12,10],
      tex:"\\lim\\limits_{x\\to2}\\dfrac{6-2x}{x-2}", fin:"Por la izquierda los valores bajan sin parar ($-\\infty$) y por la derecha suben ($+\\infty$): no existe el límite en $x=2$.", que:"Asíntota vertical: $x=2$."},
    inf:{t:"t → +∞", f:t=>(12*t-24)/(t+3), inf:true,
      tex:"\\lim\\limits_{t\\to+\\infty}\\dfrac{12t-24}{t+3}", fin:"Por muy lejos que vayas, los valores se pegan a $12$ por debajo: el límite es $12$ y nunca se alcanza.", que:"Asíntota horizontal: $y=12$."}
  };
  L.mandos.innerHTML = `<div class="segmentado" role="group" aria-label="Límite">${Object.entries(casos).map(([k,c])=>`<button type="button" data-k="${k}" aria-pressed="false">${c.t}</button>`).join("")}</div>
    <label class="campo"><span>Acércate</span> <input type="range" data-p="p" min="0" max="1" step="0.01" value="0.2"><output></output></label>`;
  window.Mates && Mates.formulas(L.mandos);
  const r = L.mandos.querySelector("input"), out = L.mandos.querySelector("output");
  let k = "hueco";
  const n = (v,d=4) => { const s = fmt(v,d); return s.replace(",","{,}").replace("−","-"); };
  const pon = () => {
    const c = casos[k], p = +r.value;
    if(c.inf){
      const T = Math.pow(10, 1 + 4*p), f = c.f(T);
      out.textContent = "t = " + fmt(T,0);
      const g = Graf(L.svg, {x:[0, T*1.15], y:[-10,16], alto:340}).ejes({py:4, nx:"t", ny:"f(t)"});
      g.recta(0,12,T*1.15,12,"guia"); g.curva(c.f, 0, T*1.15, "", 500); g.punto(T, f);
      g.texto(T*1.15, 12, "y = 12", "etq mano", "end", -4, -8); g.pinta();
      L.lectura.innerHTML = tx(`$${c.tex}$. Para $t=${fmt(T,0).replace(/\s/g,"\\,")}$: $f(t)=${n(f,6)}$, a $${n(12-f,6)}$ de $12$. `) + (p > 0.9 ? tx(`<span class="ok">${c.fin}</span> <b>${c.que}</b>`) : "Lleva el deslizador hacia la derecha.");
    } else {
      const h = Math.pow(10, -0.3 - 3.2*p), a = c.a, iz = c.f(a-h), de = c.f(a+h);
      out.textContent = "h = " + fmt(h, 4);
      const g = Graf(L.svg, {x:c.x, y:c.y, alto:340}).ejes({px:1, py:2});
      g.curva(c.f, c.x[0], a-1e-6, "", 300); g.curva(c.f, a+1e-6, c.x[1], "", 300);
      if(k==="hueco") g.punto(1,3,true);
      g.recta(a,c.y[0],a,c.y[1],"guia");
      [[a-h,iz],[a+h,de]].forEach(([u,v])=>{ if(v>c.y[1]) g.texto(u,c.y[1],"↑ "+fmt(v,0),"etq mano","middle",0,16);
        else if(v<c.y[0]) g.texto(u,c.y[0],"↓ "+fmt(v,0),"etq mano","middle",0,-6); else g.punto(u,v,false,6); });
      g.pinta();
      L.lectura.innerHTML = tx(`$${c.tex}$. Por la izquierda, $f(${n(a-h)})=${n(iz,4)}$; por la derecha, $f(${n(a+h)})=${n(de,4)}$. `) + (p > 0.9 ? tx(`<span class="${k==="hueco"?"ok":"mal"}">${c.fin}</span> <b>${c.que}</b>`) : "Acerca los dos puntos a la recta discontinua.");
    }
    L.mandos.querySelectorAll(".segmentado button").forEach(b=>b.setAttribute("aria-pressed", b.dataset.k===k));
  };
  L.mandos.addEventListener("click", e=>{ const b=e.target.closest("button[data-k]"); if(b){ k=b.dataset.k; pon(); }});
  r.addEventListener("input", pon); pon();
}

/* ==========================================================================
   LAB 9 · Capas: la gráfica se construye paso a paso (Andalucía, extraordinaria 2024)
   f(x) = (2x − 6)/(2 − x)
   ========================================================================== */
function labCapas(el){
  const L = lab(el);
  const f = x => (2*x-6)/(2-x);
  const pasos = [
    ["Dominio", "$2-x=0\\Rightarrow x=2$. $\\;\\text{Dom}\\,f=\\mathbb{R}-\\{2\\}$: la gráfica no puede cortar la recta $x=2$."],
    ["Cortes", "Con el eje $OY$: $f(0)=-3$, punto $(0,-3)$. Con el eje $OX$: $2x-6=0$, punto $(3,0)$."],
    ["Signo", "Ceros y puntos fuera del dominio: $x=2$ y $x=3$. $f<0$ en $(-\\infty,2)$ y en $(3,+\\infty)$; $f>0$ en $(2,3)$. Lo sombreado es donde la gráfica no puede estar."],
    ["Asíntotas", "$\\lim\\limits_{x\\to2^-}f=-\\infty$ y $\\lim\\limits_{x\\to2^+}f=+\\infty$: asíntota vertical $x=2$. $\\lim\\limits_{x\\to\\pm\\infty}f=-2$ (mismo grado): asíntota horizontal $y=-2$. Los extremos del dibujo ya están decididos."],
    ["Monotonía", "$f'(x)=\\dfrac{-2}{(2-x)^2}<0$: decrece en $(-\\infty,2)$ y en $(2,+\\infty)$. Sin extremos relativos."],
    ["Curvatura", "$f''(x)=\\dfrac{-4}{(2-x)^3}$: cóncava $(\\cap)$ en $(-\\infty,2)$ y convexa $(\\cup)$ en $(2,+\\infty)$. Sin inflexión: en $x=2$ no hay punto."],
    ["Gráfica", "Uniendo todo sale una hipérbola. Cada trazo respeta lo que dijeron los pasos anteriores."]
  ];
  L.mandos.innerHTML = `<div class="segmentado capas" role="group" aria-label="Paso del estudio">${pasos.map((p,i)=>`<button type="button" data-k="${i}" aria-pressed="false">${i+1}. ${p[0]}</button>`).join("")}</div>`;
  let k = 0;
  const pon = () => {
    const g = Graf(L.svg, {x:[-3,7], y:[-10,8], alto:350}).ejes({px:1, py:2});
    if(k>=0) g.recta(2,-10,2,8,"prohibida");
    if(k>=2){ const z = (a,b,arriba) => g.add(`<rect class="tachado" x="${g.X(a)}" y="${g.Y(arriba?8:0)}" width="${g.X(b)-g.X(a)}" height="${arriba?g.Y(0)-g.Y(8):g.Y(-10)-g.Y(0)}"/>`);
      z(-3,2,true); z(2,3,false); z(3,7,true); }
    if(k>=1){ g.punto(0,-3); g.punto(3,0); }
    if(k>=3){ g.recta(-3,-2,7,-2,"guia"); g.texto(2,8,"↑ +∞","etq mano","start",8,18); g.texto(2,-10,"↓ −∞","etq mano","end",-8,-6); g.texto(-2.6,-2,"→ −2","etq mano","start",0,22); g.texto(7,-2,"−2 ←","etq mano","end",-4,22); }
    if(k>=4){ g.texto(-1.5,0,"↘","etq grande","middle",0,-12); g.texto(5,0,"↘","etq grande","middle",0,-12); }
    if(k>=5){ g.texto(0.6,-6.5,"∩","etq roja grande","middle"); g.texto(2.6,5,"∪","etq azul grande","middle"); }
    if(k>=6){ g.curva(f,-3,1.999,"",300); g.curva(f,2.001,7,"",300); }
    g.pinta();
    L.lectura.innerHTML = tx(`<b>${k+1}. ${pasos[k][0]}.</b> ${pasos[k][1]}`);
    L.mandos.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed", +b.dataset.k===k));
  };
  L.mandos.addEventListener("click", e=>{ const b=e.target.closest("button[data-k]"); if(b){ k=+b.dataset.k; pon(); }});
  pon();
}

/* ==========================================================================
   LAB 10 · De f′ a f: dibujar la función leyendo su derivada (Andalucía, sept. 2019)
   f′(x) = 3x² − 3 ;  f(x) = x³ − 3x + 1
   ========================================================================== */
function labDoble(el){
  const L = lab(el);
  const svgs = el.querySelectorAll("svg.graf"), arriba = svgs[0], abajo = svgs[1];
  const d = x => 3*x*x-3, f = x => x*x*x-3*x+1;
  L.mandos.innerHTML = `<label class="campo"><span>Hasta $x=$</span> <input type="range" data-p="x" min="-2.2" max="2.2" step="0.01" value="-1.6"><output></output></label>`;
  window.Mates && Mates.formulas(L.mandos);
  const r = L.mandos.querySelector("input"), out = L.mandos.querySelector("output");
  let ga, gb;
  const pon = () => {
    let a = +r.value; for(const p of [-1,0,1]) if(Math.abs(a-p)<0.04) a = p;
    out.textContent = fmt(a,2);
    ga = Graf(arriba, {x:[-2.3,2.3], y:[-4,10], alto:220}).ejes({px:1, py:2, ny:"f′"});
    ga.add(`<line class="cinta mas" x1="${ga.X(-2.3)}" x2="${ga.X(-1)}" y1="${ga.Y(0)}" y2="${ga.Y(0)}"/><line class="cinta menos" x1="${ga.X(-1)}" x2="${ga.X(1)}" y1="${ga.Y(0)}" y2="${ga.Y(0)}"/><line class="cinta mas" x1="${ga.X(1)}" x2="${ga.X(2.3)}" y1="${ga.Y(0)}" y2="${ga.Y(0)}"/>`);
    ga.curva(d,-2.3,2.3,"r"); ga.recta(a,-4,a,10,"guia"); ga.punto(a,d(a),false,5); ga.pinta();
    gb = Graf(abajo, {x:[-2.3,2.3], y:[-3,5], alto:240}).ejes({px:1, py:1, ny:"f"});
    gb.curva(f,-2.3,2.3,"tenue"); gb.curva(f,-2.3,a); gb.recta(a,-3,a,5,"guia"); gb.punto(a,f(a),false,6);
    if(a>=-1) gb.texto(-1,3,"máx.","etq mano verde","middle",0,-10);
    if(a>=1) gb.texto(1,-1,"mín.","etq mano","middle",0,24);
    gb.pinta();
    const m = d(a);
    let t = `En $x=${fmt(a,2).replace(",","{,}").replace("−","-")}$: $f'(x)=${fmt(m,2).replace(",","{,}").replace("−","-")}$. `;
    t += Math.abs(m)<1e-9 ? `<span class="ok">$f'=0$ y cambia de signo: ${a<0?"máximo":"mínimo"} de $f$.</span>` : (m>0 ? "Arriba, $f'$ está por encima del eje: abajo, $f$ sube." : "Arriba, $f'$ está por debajo del eje: abajo, $f$ baja.");
    if(Math.abs(a)<1e-9) t += ` <span class="ok">Aquí $f'$ tiene su mínimo: $f$ cambia de curvatura (inflexión).</span>`;
    L.lectura.innerHTML = tx(t);
  };
  r.addEventListener("input", pon);
  arrastre(abajo, () => gb, v => { r.value = Math.max(-2.2, Math.min(2.2, v)).toFixed(2); pon(); });
  arrastre(arriba, () => ga, v => { r.value = Math.max(-2.2, Math.min(2.2, v)).toFixed(2); pon(); });
  pon();
}

/* ==========================================================================
   LAB 11 · La familia de primitivas: el papel de la constante C
   c′(t) = 0,03t² − 0,9t + 6  →  c(t) = 0,01t³ − 0,45t² + 6t + C
   ========================================================================== */
function labFamilia(el){
  const L = lab(el);
  const F = (t,C) => 0.01*t*t*t - 0.45*t*t + 6*t + C;
  L.mandos.innerHTML = `<label class="campo"><span>$C$</span> <input type="range" data-p="C" min="0" max="100" step="1" value="20"><output></output></label>`;
  window.Mates && Mates.formulas(L.mandos);
  const r = L.mandos.querySelector("input"), out = L.mandos.querySelector("output");
  const pon = () => {
    const C = +r.value; out.textContent = C;
    const g = Graf(L.svg, {x:[0,25], y:[0,140], alto:340}).ejes({px:2, py:20, nx:"t (h)", ny:"€"});
    for(let k=0;k<=100;k+=20) g.curva(t=>F(t,k),0,24,"tenue");
    g.curva(t=>F(t,C),0,24);
    g.punto(0,50,true,7); g.texto(0,50,"dato: c(0) = 50","etq mano","start",12,4);
    g.punto(0,C,false,5);
    if(C===50){ g.punto(24,F(24,50)); g.texto(24,F(24,50),"c(24) = 73,04","etq mano verde","end",-12,26); }
    g.pinta();
    L.lectura.innerHTML = tx(`Todas estas curvas tienen la misma derivada $c'(t)=0{,}03t^2-0{,}9t+6$: son paralelas en vertical. Con $C=${C}$, $c(0)=${C}$. `) +
      (C===50 ? tx(`<span class="ok">$C=50$: es la única que cumple el dato del enunciado.</span>`) : "Busca la que pasa por el punto hueco: es el dato del enunciado.");
  };
  r.addEventListener("input", pon); pon();
}

/* ==========================================================================
   LAB 12 · El rectángulo de los ingresos (Cataluña 2026: n(p) = 480 − 20p)
   Ingresos = precio × asistentes: el área del rectángulo bajo la recta de demanda
   ========================================================================== */
function labIngresos(el){
  const L = lab(el);
  const n = p => Math.min(320, Math.max(0, 480-20*p));
  L.mandos.innerHTML = `<label class="campo"><span>Precio $p$ (€)</span> <input type="range" data-p="p" min="0" max="24" step="0.5" value="18"><output></output></label>`;
  window.Mates && Mates.formulas(L.mandos);
  const r = L.mandos.querySelector("input"), out = L.mandos.querySelector("output");
  let g;
  const pon = () => {
    const p = +r.value, q = n(p), I = p*q;
    out.textContent = fmt(p,1) + " €";
    g = Graf(L.svg, {x:[0,25], y:[0,360], alto:340}).ejes({px:2, py:40, nx:"p (€)", ny:"personas"});
    g.add(`<rect class="ingreso" x="${g.X(0)}" y="${g.Y(q)}" width="${g.X(p)-g.X(0)}" height="${g.Y(0)-g.Y(q)}"/>`);
    g.recta(0,320,8,320,"guia"); g.curva(n,0,24); g.punto(p,q,false,7);
    g.add(`<circle class="asa" cx="${g.X(p)}" cy="${g.Y(q)}" r="18"/>`);
    g.texto(p/2, q/2, "I = " + fmt(I,0) + " €", "etq mano"+(Math.abs(p-12)<1e-9?" verde":""), "middle", 0, 6);
    g.texto(8,320,"aforo: 320","etq","start",8,-8);
    g.pinta();
    L.lectura.innerHTML = tx(`Con $p=${fmt(p,1).replace(",","{,}")}$ € acuden $${fmt(q,0)}$ personas: $I=${fmt(p,1).replace(",","{,}")}\\cdot${fmt(q,0)}=${fmt(I,0)}$ €. El ingreso es el área del rectángulo. `) +
      (Math.abs(p-12)<1e-9 ? tx(`<span class="ok">Es el rectángulo más grande: $I(p)=p(480-20p)$ tiene su máximo en $p=12$, con $2880$ €.</span>`)
        : (p<8 ? "Con este precio el local está lleno: bajar más el precio solo pierde dinero." : "Mueve el punto por la recta y busca el rectángulo de mayor área."));
  };
  r.addEventListener("input", pon);
  arrastre(L.svg, () => g, v => { r.value = Math.max(0, Math.min(24, Math.round(v*2)/2)); pon(); });
  pon();
}

/* ==========================================================================
   LAB 13 · Integral frente a área (Andalucía, ordinaria 2023: f(x) = x³ − 3x² + 2x)
   ========================================================================== */
function labArea(el){
  const L = lab(el);
  const f = x => x*x*x - 3*x*x + 2*x, F = x => x**4/4 - x**3 + x*x;
  L.mandos.innerHTML = `<label class="campo"><span>Hasta $b=$</span> <input type="range" data-p="b" min="0.1" max="2.4" step="0.01" value="1.6"><output></output></label>`;
  window.Mates && Mates.formulas(L.mandos);
  const r = L.mandos.querySelector("input"), out = L.mandos.querySelector("output");
  let g;
  const pon = () => {
    let b = +r.value; for(const p of [1,2]) if(Math.abs(b-p)<0.03) b = p;
    out.textContent = fmt(b,2);
    g = Graf(L.svg, {x:[-0.3,2.5], y:[-0.6,1.6], alto:330}).ejes({px:0.5, py:0.5});
    const trozo = (a, c, cls) => { let d = `M${g.X(a)} ${g.Y(0)}`; for(let k=0;k<=80;k++){ const x=a+(c-a)*k/80; d += `L${g.X(x)} ${g.Y(f(x))}`; } g.add(`<path class="${cls}" d="${d}L${g.X(c)} ${g.Y(0)}Z"/>`); };
    const cortes = [0,1,2].filter(c=>c<b);
    const tramos = []; let a = 0;
    [1,2].forEach(c=>{ if(c<b){ tramos.push([a,c]); a=c; } }); tramos.push([a,b]);
    tramos.forEach(([u,v])=>trozo(u, v, f((u+v)/2)>=0 ? "area" : "area neg"));
    g.curva(f,-0.3,2.5); g.recta(b,-0.6,b,1.6,"guia"); [0,1,2].forEach(c=>g.punto(c,0,false,4));
    g.pinta();
    const integral = F(b), area = tramos.reduce((s,[u,v])=>s+Math.abs(F(v)-F(u)),0);
    const n = v => fmt(v,4).replace(",","{,}").replace("−","-");
    L.lectura.innerHTML = tx(`$\\int_0^{${n(b)}} f(x)\\,dx=${n(integral)}$. Área sombreada: $${n(area)}$. `) +
      (b>1 ? tx(`<span class="mal">Lo rojo está bajo el eje: la integral lo resta, el área lo suma.</span>`) : "Mientras $f\\ge0$, integral y área coinciden.".replace(/\$([^$]+)\$/g,(_,m)=>window.Mates?Mates.tex(m,false):m)) +
      (b===2 ? tx(` <span class="ok">Con $b=2$ la integral vale $0$, pero el área es $\\frac14+\\frac14=\\frac12$.</span>`) : "");
  };
  r.addEventListener("input", pon);
  arrastre(L.svg, () => g, v => { r.value = Math.max(0.1, Math.min(2.4, v)).toFixed(2); pon(); });
  pon();
}

/* ---------- Gráficas estáticas descritas en HTML: data-graf="nombre" ---------- */
const ESTATICAS = {
  /* Límites (soluciones a mano): la parábola con sus puntos de corte y el signo a cada lado */
  limPar4(svg){ const g = Graf(svg,{x:[-4,4],y:[-5,6],alto:230}).ejes({px:1,py:2});
    g.curva(x=>x*x-4,-3.4,3.4); g.punto(-2,0); g.punto(2,0);
    g.texto(-3.3,1.2,"+","etq mano","middle"); g.texto(0,-2.2,"−","etq mano","middle"); g.texto(3.3,1.2,"+","etq mano","middle");
    g.texto(1.2,4.8,"y = x² − 4","etq","start"); g.pinta(); },
  /* signo de un 2.º grado: boceto de la parábola con sus cortes; en el eje, en verde, donde se cumple la desigualdad.
     data-a: 1 (∪) o -1 (∩); data-r: los dos cortes separados por ";"; data-c: > ≥ < ≤ (de la expresión frente a 0) */
  signo2(svg){ const a = +(svg.dataset.a || 1) > 0 ? 1 : -1, r = (svg.dataset.r || "a;b").split(";"), c = svg.dataset.c || ">";
    const W = 260, H = 96, ye = a > 0 ? 66 : 30, x1 = 88, x2 = 172, P = u => { const t = (u - 130) / 42; return ye - a * (t * t - 1) * 20; };
    let d = ""; for(let u = 48; u <= 212; u += 4) d += (d ? "L" : "M") + u + " " + P(u).toFixed(1);
    const dentro = (c === "<" || c === "≤") === (a > 0), cerr = c === "≥" || c === "≤";
    const tramo = (u, v) => `<line class="sol-eje" x1="${u}" x2="${v}" y1="${ye}" y2="${ye}"/>`;
    let s = `<line class="eje" x1="16" x2="${W - 16}" y1="${ye}" y2="${ye}"/>` + (dentro ? tramo(x1, x2) : tramo(20, x1) + tramo(x2, W - 20)) + `<path class="curva" d="${d}"/>`;
    const yr = a > 0 ? ye + 22 : ye - 10;
    s += `<text class="marca-eje" style="font-size:17px" x="${x1 - 5}" y="${yr}" text-anchor="end">${r[0]}</text><text class="marca-eje" style="font-size:17px" x="${x2 + 5}" y="${yr}" text-anchor="start">${r[1]}</text>`;
    [x1, x2].forEach(u => { s += `<circle class="${cerr ? "lleno" : "hueco"}" cx="${u}" cy="${ye}" r="5"/>`; });
    const fuera = a > 0 ? ["+", ye - 9] : ["−", ye + 21], medio = a > 0 ? ["−", ye + 16] : ["+", ye - 5];
    s += [[62, fuera], [198, fuera], [130, medio]].map(([u, [t, y]]) => `<text class="etq mano" style="font-size:34px;font-weight:700" x="${u}" y="${y + 6}" text-anchor="middle">${t}</text>`).join("");
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.classList.add("graf", "signo2"); svg.innerHTML = s; },
  expLim(svg){ const g = Graf(svg,{x:[-4.2,2.4],y:[-0.8,6.4],alto:260}).ejes({px:1,py:1});
    g.recta(-4.2,0,2.4,0,"prohibida"); g.curva(Math.exp,-4.2,1.86,"",300); g.punto(0,1);
    g.texto(0.9,3.4,"y = eˣ","etq mano","end"); g.texto(1.7,6.0,"+∞ ↑","etq mano","end");
    g.texto(-4.0,0.5,"← A.H. y = 0","etq mano","start"); g.pinta(); },
  expCrec(svg){ const g = Graf(svg,{x:[-4.2,3.2],y:[-0.8,6.4],alto:190}).ejes({px:1,py:1});
    g.recta(-4.2,0,3.2,0,"prohibida"); g.curva(Math.exp,-4.2,1.86,"",300); g.curva(x=>Math.pow(2,x),-4.2,2.6,"b",300); g.punto(0,1);
    g.texto(1.75,6.0,"eˣ","etq mano","end"); g.texto(2.45,4.2,"2ˣ","etq mano","start",4,0); g.texto(0,1,"(0, 1)","etq","start",8,16);
    g.texto(-4.0,2.2,"A.H. y = 0 en −∞","etq mano","start"); g.pinta(); },
  expDecr(svg){ const g = Graf(svg,{x:[-3.2,4.2],y:[-0.8,6.4],alto:190}).ejes({px:1,py:1});
    g.recta(-3.2,0,4.2,0,"prohibida"); g.curva(x=>Math.exp(-x),-1.86,4.2,"",300); g.curva(x=>Math.pow(0.5,x),-2.6,4.2,"b",300); g.punto(0,1);
    g.texto(-1.75,6.0,"e⁻ˣ","etq mano","start"); g.texto(-2.45,4.2,"(½)ˣ","etq mano","end",-4,0); g.texto(0,1,"(0, 1)","etq","end",-8,-8);
    g.texto(4.0,2.2,"A.H. y = 0 en +∞","etq mano","end"); g.pinta(); },
  lnX(svg){ const g = Graf(svg,{x:[-1.2,6.2],y:[-3.4,2.4],alto:190}).ejes({px:1,py:1});
    g.recta(0,-3.4,0,2.4,"prohibida"); g.curva(Math.log,0.035,6.2,"",300); g.punto(1,0);
    g.texto(5.9,1.75,"ln x","etq mano","end",0,-10); g.texto(1,0,"(1, 0)","etq","start",8,18);
    g.texto(0,-3.0,"A.V. x = 0 (por la derecha)","etq mano","start",8,0); g.pinta(); },
  lnX2(svg){ const g = Graf(svg,{x:[-0.6,8.2],y:[-3.4,2.6],alto:190}).ejes({px:1,py:1});
    g.recta(2,-3.4,2,2.6,"prohibida"); g.curva(x=>Math.log(x-2),2.035,8.2,"",300); g.punto(3,0);
    g.texto(8.0,1.8,"ln(x − 2)","etq mano","end",0,-8); g.texto(3,0,"(3, 0)","etq","start",8,18);
    g.texto(2,-3.0,"A.V. x = 2","etq mano","start",8,0); g.pinta(); },
  limPar1(svg){ const g = Graf(svg,{x:[-3,3],y:[-2,5],alto:230}).ejes({px:1,py:1});
    g.curva(x=>x*x-1,-2.4,2.4); g.punto(-1,0); g.punto(1,0);
    g.texto(-2.3,0.8,"+","etq mano","middle"); g.texto(0,-0.6,"−","etq mano","middle"); g.texto(2.3,0.8,"+","etq mano","middle");
    g.texto(0.6,4.3,"y = x² − 1","etq","start"); g.pinta(); },
  limParCuad(svg){ const g = Graf(svg,{x:[-2,4],y:[-1,5],alto:230}).ejes({px:1,py:1});
    g.curva(x=>(x-1)*(x-1),-1.2,3.2); g.punto(1,0);
    g.texto(-1,1.6,"+","etq mano","middle"); g.texto(3,1.6,"+","etq mano","middle");
    g.texto(1,0,"solo corta en x = 1","etq mano","middle",0,22); g.texto(1.8,4.3,"y = (x − 1)²","etq","start"); g.pinta(); },
  ingresos26(svg){ const g = Graf(svg,{x:[0,6.6],y:[50,70],alto:320}).ejes({px:1,py:5,nx:"t (años)",ny:"miles de €"});
    const f=t=>-t*t*t+10.5*t*t-30*t+80; g.curva(f,1,6);
    [[1,59.5],[2,54],[3.5,60.75],[5,67.5],[6,62]].forEach(([u,v])=>g.punto(u,v));
    g.texto(2,54,"mín (2, 54)","etq","middle",0,22); g.texto(5,67.5,"máx (5; 67,5)","etq","middle",0,-12);
    g.texto(3.5,60.75,"P.I. (3,5; 60,75)","etq mano","end",-10,-4); g.pinta(); },
  racional26(svg){ const g = Graf(svg,{x:[-9,9],y:[-8,8],alto:340}).ejes({px:2,py:2});
    const f=x=>(6-x)/(x+2); g.recta(-2,-8,-2,8,"prohibida"); g.recta(-9,-1,9,-1,"guia");
    g.curva(f,-9,-2.47,"",300); g.curva(f,-1.53,9,"",300); g.punto(0,3); g.punto(6,0);
    g.texto(0,3,"(0, 3)","etq","start",8,-6); g.texto(6,0,"(6, 0)","etq","middle",0,-12);
    g.texto(-2,8,"x = −2","etq mano","start",6,16); g.texto(9,-1,"y = −1","etq mano","end",-4,18); g.pinta(); },
  canarias26(svg){ const g = Graf(svg,{x:[0,60],y:[0,320],alto:300}).ejes({px:10,py:50,nx:"t (horas)",ny:"palabras"});
    g.recta(0,300,60,300,"guia"); g.curva(t=>27*t,0,10); g.curva(t=>300*(1-1/t),10,60,"b");
    g.punto(0,0); g.punto(10,270); g.texto(10,270,"(10, 270)","etq","start",8,14); g.texto(60,300,"V = 300","etq mano","end",-4,-8); g.pinta(); },
  repTrozos(svg){ const g = Graf(svg,{x:[0,5.6],y:[0,5.2],alto:280}).ejes({px:1,py:1});
    g.curva(x=>-(x-1)*(x-1)+3,0,2); g.curva(x=>0.5*x+2,2,5,"b");
    g.punto(0,2); g.punto(1,3); g.punto(2,2); g.punto(2,3,true); g.punto(5,4.5);
    g.texto(1,3,"vértice (1, 3)","etq","middle",0,-14); g.texto(2,2,"f(2) = 2","etq","start",10,16); g.texto(2,3,"límite por la derecha: 3","etq","start",12,22); g.pinta(); },
  clm24e(svg){ const g = Graf(svg,{x:[0,11.6],y:[0,26],alto:300}).ejes({px:1,py:5,nx:"x (años)",ny:"R"});
    g.curva(x=>2*x+4,0,2); g.curva(x=>5*x-1,2,5,"b"); g.curva(x=>-x*x+14*x-30,5,11);
    g.punto(0,4); g.punto(2,8); g.punto(2,9,true); g.punto(5,24); g.punto(5,15,true); g.punto(7,19); g.punto(11,3);
    g.texto(7,19,"vértice (7, 19)","etq","middle",0,-12); g.texto(5,24,"(5, 24)","etq","end",-8,-6); g.pinta(); },
  clm24o(svg){ const g = Graf(svg,{x:[0,7.6],y:[0,12],alto:300}).ejes({px:1,py:1,nx:"x (horas)",ny:"A (m)"});
    g.curva(x=>-4*x*x+4*x+9,0,2); g.curva(x=>x*x-8*x+18,2,7,"b");
    g.punto(0,9); g.punto(0.5,10); g.punto(2,1,true); g.punto(2,6); g.punto(4,2); g.punto(7,11);
    g.texto(0.5,10,"(0,5; 10)","etq","start",8,-6); g.texto(4,2,"(4, 2)","etq","middle",0,22); g.pinta(); },
  ast20e(svg){ const g = Graf(svg,{x:[0,10.6],y:[0,110],alto:280}).ejes({px:1,py:10,nx:"x (GB)",ny:"céntimos"});
    g.curva(x=>25,0,2); g.curva(x=>10*x+5,2,10.4,"b");
    g.punto(0,25,true); g.punto(2,25); g.punto(4,45); g.texto(2,25,"(2, 25)","etq","start",6,-8); g.pinta(); },
  can24e(svg){ const g = Graf(svg,{x:[-7,9],y:[-6,8],alto:320}).ejes({px:2,py:2});
    const f=x=>(x-3)/(x-1); g.recta(1,-6,1,8,"prohibida"); g.recta(-7,1,9,1,"guia");
    g.curva(f,-7,0.71,"",300); g.curva(f,1.29,9,"",300); g.punto(0,3); g.punto(3,0); g.punto(-1,2,true);
    g.texto(-1,2,"hueco (−1, 2)","etq","end",-8,-8); g.texto(0,3,"(0, 3)","etq","start",8,-6); g.texto(3,0,"(3, 0)","etq","middle",0,-12);
    g.texto(1,8,"x = 1","etq mano","start",6,16); g.texto(9,1,"y = 1","etq mano","end",-4,18); g.pinta(); },
  /* gráfica de una función a trozos descrita en data-t (la usa el botón «Ver la gráfica» de la pizarra) */
  trozos(svg){ let T; try { T = JSON.parse(svg.dataset.t); } catch(err) { return; }
    const v = T.v || "x", fs = T.p.map(q => { try { return new Function(v, "return " + q.f); } catch(err) { return () => NaN; } });
    let lo = Infinity, hi = -Infinity; T.p.forEach(q => { if(q.a != null){ lo = Math.min(lo, q.a); hi = Math.max(hi, q.a); } if(q.b != null){ lo = Math.min(lo, q.b); hi = Math.max(hi, q.b); } });
    (T.ar || []).forEach(r => { lo = Math.min(lo, r.a); hi = Math.max(hi, r.b); }); (T.pt || []).forEach(([x]) => { lo = Math.min(lo, x); hi = Math.max(hi, x); });
    if(!isFinite(lo)){ lo = -5; hi = 5; } const span = Math.max(2, hi - lo), ext = Math.max(4, span * .6);
    if(T.p.some(q => q.a == null)) lo -= ext; if(T.p.some(q => q.b == null)) hi += ext;
    const dom = (q, x) => (q.a == null || x >= q.a) && (q.b == null || x <= q.b);
    const ys = []; T.p.forEach((q, k) => { const a = q.a == null ? lo : q.a, b = q.b == null ? hi : q.b; for(let j = 0; j <= 200; j++){ const x = a + (b - a) * j / 200; if(q.av.some(r => Math.abs(x - r) < (hi - lo) / 60)) continue; const y = fs[k](x); if(isFinite(y)) ys.push(y); } });
    ys.sort((p, q) => p - q); let y0 = ys[Math.floor(ys.length * .03)] ?? -5, y1 = ys[Math.ceil(ys.length * .97) - 1] ?? 5;
    y0 = Math.min(0, y0); y1 = Math.max(0, y1); const pad = (y1 - y0) * .12 || 1; y0 -= pad; y1 += pad; if(T.y){ y0 = T.y[0]; y1 = T.y[1]; }
    const pad2 = (hi - lo) * .03; const g = Graf(svg, {x:[lo - pad2, hi + pad2], y:[y0, y1], alto:340}).ejes({});
    /* área pedida: T.ar = [{a, b, f?, g?}] (f, g: índice del trozo; sin f, la función a trozos; sin g, el eje X) */
    const fval = x => { for(let k = 0; k < T.p.length; k++) if(dom(T.p[k], x)) return fs[k](x); return NaN; };
    (T.ar || []).forEach(r => { const F = r.f != null ? fs[r.f] : fval, G = r.g != null ? fs[r.g] : () => 0; g.entre(F, G, r.a, r.b, 160); });
    /* T.disc: cada trozo se prolonga en discontinua por donde no se ve (así se ve de dónde sale cada trozo) */
    if(T.disc) T.p.forEach((q, k) => { const A = lo - pad2, B = hi + pad2, avs = (q.avd || q.av).filter(r => r > A && r < B), cortes = [A, ...avs, B];
      for(let j = 0; j < cortes.length - 1; j++){ const u = cortes[j], w = cortes[j + 1], e = (w - u) * 1e-4;
        [[u, q.a == null ? u : Math.min(q.a, w)], [q.b == null ? w : Math.max(q.b, u), w]].forEach(([p0, p1]) => { if(p1 - p0 > 1e-9) g.curva(fs[k], p0 + (j && p0 === u ? e : 0), p1 - (j < cortes.length - 2 && p1 === w ? e : 0), "oculta" + (k % 2 ? " b" : ""), 300); }); } });
    T.p.forEach((q, k) => { const a = q.a == null ? lo - pad2 : q.a, b = q.b == null ? hi + pad2 : q.b, cortes = [a, ...q.av.filter(r => r > a && r < b), b];
      for(let j = 0; j < cortes.length - 1; j++){ const e = (cortes[j + 1] - cortes[j]) * 1e-4; g.curva(fs[k], cortes[j] + (j ? e : 0), cortes[j + 1] - (j < cortes.length - 2 ? e : 0), k % 2 ? "b" : "", 500); }
      q.av.forEach(r => g.recta(r, y0, r, y1, "prohibida")); (q.ah || []).forEach(h => g.recta(a, h, b, h, "prohibida")); });
    /* primero los ○ y después los ●: si coinciden, se ve el ● (no levantas el lápiz) */
    [false, true].forEach(lleno => T.p.forEach((q, k) => { [[q.a, q.ai], [q.b, q.bi]].forEach(([x, cerrado]) => { if(x == null || q.sin || (x === q.a && q.sinA) || (x === q.b && q.sinB) || cerrado !== lleno) return; const y = fs[k](x); if(isFinite(y)) g.punto(x, y, !cerrado); }); }));
    /* puntos de corte con nombre: T.pt = [[x, y, "texto"]] */
    (T.pt || []).forEach(([x, y, t, dx, dy]) => { g.punto(x, y, false, 4.5); if(t) g.texto(x, y, t, "etq pt", dx ? (dx > 0 ? "start" : "end") : "middle", dx || 0, dy != null ? dy : (y > y0 + (y1 - y0) * .8 ? 22 : -11)); });
    g.pinta(); },
  rio20e(svg){ const g = Graf(svg,{x:[0,3.4],y:[0,5.8],alto:280}).ejes({px:0.5,py:1,nx:"t (h)",ny:"miles"});
    g.curva(t=>2*t*t,0,1); g.curva(t=>3*t-1,1,2,"b"); g.curva(t=>-5*t+15,2,3);
    [[0,0],[0.5,0.5],[1,2],[2,5],[3,0]].forEach(([u,v])=>g.punto(u,v)); g.texto(2,5,"máx (2, 5)","etq","middle",0,-12); g.pinta(); },
  can18j(svg){ const g = Graf(svg,{x:[0,10.6],y:[0,7],alto:280}).ejes({px:1,py:1,nx:"años",ny:"A"});
    g.curva(x=>x*x+2,0,2); g.curva(x=>(30-3*x)/4,2,10,"b");
    [[0,2],[1,3],[2,6],[8,1.5],[10,0]].forEach(([u,v])=>g.punto(u,v)); g.texto(2,6,"máx (2, 6)","etq","middle",0,-12); g.texto(8,1.5,"(8; 1,5)","etq","middle",0,-12); g.pinta(); },
  can22o(svg){ const g = Graf(svg,{x:[0,15.8],y:[0,4.8],alto:280}).ejes({px:1,py:1,nx:"m (meses)",ny:"c"});
    g.curva(m=>(m*m-9*m+30)/10,0,10); g.curva(m=>(m*m-25*m+170)/5,10,15,"b"); g.recta(0,1,15.8,1,"guia");
    [[0,3],[4.5,0.975],[10,4],[12.5,2.75],[15,4],[4,1],[5,1]].forEach(([u,v])=>g.punto(u,v));
    g.texto(4.5,0.975,"mín (4,5; 0,975)","etq","middle",0,22); g.texto(10,4,"(10, 4)","etq","middle",0,-12); g.texto(12.5,2.75,"(12,5; 2,75)","etq","middle",0,22); g.pinta(); },
  derPico(svg){ const g = Graf(svg,{x:[-1.6,3.2],y:[-0.6,2.8],alto:220}).ejes({px:1,py:1});
    g.curva(x=>x*x,-1.5,1); g.curva(x=>-x+2,1,3,"b"); g.punto(1,1); g.texto(1,1,"esquina","etq","start",8,-10); g.pinta(); },
  derSuave(svg){ const g = Graf(svg,{x:[-1.6,3.2],y:[-0.6,4.6],alto:220}).ejes({px:1,py:1});
    g.curva(x=>x*x,-1.5,1); g.curva(x=>2*x-1,1,2.6,"b"); g.punto(1,1); g.texto(1,1,"sin esquina","etq","start",10,14); g.pinta(); },
  derVertical(svg){ const g = Graf(svg,{x:[-1.6,3.2],y:[-0.6,2.8],alto:220}).ejes({px:1,py:1});
    g.curva(x=>x*x,-1.5,0); g.curva(x=>Math.sqrt(x),0.0001,3,"b"); g.recta(0,-0.5,0,2.6,"guia"); g.punto(0,0); g.texto(0,1.6,"tangente vertical","etq","start",6,0); g.pinta(); },
  derSalto(svg){ const g = Graf(svg,{x:[-1.6,3.2],y:[-0.6,2.8],alto:220}).ejes({px:1,py:1});
    g.curva(x=>0.5*x*x,-1.5,1); g.curva(x=>x+1,1,1.75,"b"); g.recta(1,0.5,1,2,"salto"); g.punto(1,0.5); g.punto(1,2,true); g.texto(1,1.25,"salto","etq","start",8,0); g.pinta(); },
  extMax(svg){ const g = Graf(svg,{x:[-0.5,4.2],y:[-0.6,3.4],alto:200}).ejes({px:1,py:1});
    g.curva(x=>-0.6*(x-2)*(x-2)+2.6,0.2,3.8); g.recta(1,2.6,3,2.6,"salto"); g.punto(2,2.6); g.texto(2,2.6,"f′(a) = 0","etq","middle",0,-12); g.texto(0.7,1.4,"↗","etq","middle",0,0); g.texto(3.3,1.4,"↘","etq","middle",0,0); g.pinta(); },
  extSilla(svg){ const g = Graf(svg,{x:[-0.5,4.2],y:[-0.6,3.4],alto:200}).ejes({px:1,py:1});
    g.curva(x=>0.45*Math.pow(x-2,3)+1.5,0.4,3.75); g.recta(1,1.5,3,1.5,"salto"); g.punto(2,1.5); g.texto(2,1.5,"f′(a) = 0","etq","start",8,16); g.texto(0.9,1.4,"↗","etq","middle",0,0); g.texto(3.1,2.6,"↗","etq","middle",0,0); g.pinta(); },
  tanPunto(svg){ const g = Graf(svg,{x:[-0.6,3.4],y:[-13,8],alto:220}).ejes({px:1,py:4,sinX:[1,2],sinY:[4]});
    const f=x=>x*x*x-9*x+2; g.curva(f,-0.5,3.25); g.recta(-0.3,1.8,2.15,-12.9,"tangente"); g.recta(1,0,1,-6,"guia"); g.punto(1,-6);
    g.recta(1,-6,1.5,-6,"guia"); g.recta(1.5,-6,1.5,-9,"guia"); g.texto(1,-4.7,"m = f′(1) = −6","etq","start",10,0);
    g.texto(1,-6,"(1, −6)","etq","end",-10,18); g.texto(1,0,"a = 1","etq","middle",0,-8); g.texto(2.2,-11.5,'r<tspan baseline-shift="sub" font-size="70%">tg</tspan>: y = −6x',"etq roja","start",4,0); g.pinta(); },
  curvConvexa(svg){ const g = Graf(svg,{x:[-0.3,4.2],y:[-0.3,3.2],alto:170}).ejes({px:1,py:1});
    const f=x=>0.5*(x-2)*(x-2)+1.1, d=x=>x-2; g.curva(f,0.1,3.9);
    [1,2,3].forEach(t=>{ g.recta(t-0.75,f(t)-0.75*d(t),t+0.75,f(t)+0.75*d(t),"tangente"); g.punto(t,f(t)); });
    g.texto(1,f(1),"m = −1","etq","end",-8,26); g.texto(2,f(2),"m = 0","etq","middle",0,22); g.texto(3,f(3),"m = 1","etq","start",8,26); g.pinta(); },
  curvConcava(svg){ const g = Graf(svg,{x:[-0.3,4.2],y:[-0.3,3.2],alto:170}).ejes({px:1,py:1});
    const f=x=>-0.5*(x-2)*(x-2)+2.3, d=x=>-(x-2); g.curva(f,0.1,3.9);
    [1,2,3].forEach(t=>{ g.recta(t-0.75,f(t)-0.75*d(t),t+0.75,f(t)+0.75*d(t),"tangente"); g.punto(t,f(t)); });
    g.texto(1,f(1),"m = 1","etq","end",-8,-14); g.texto(2,f(2),"m = 0","etq","middle",0,-12); g.texto(3,f(3),"m = −1","etq","start",8,-14); g.pinta(); },
  curvInflexion(svg){ const g = Graf(svg,{x:[-0.3,4.2],y:[-0.3,3.2],alto:170}).ejes({px:1,py:1});
    const f=x=>0.4*Math.pow(x-2,3)-0.5*(x-2)+1.5; g.curva(f,0.35,3.7); g.recta(1.2,1.9,2.8,1.1,"tangente"); g.punto(2,1.5);
    g.texto(0.9,2.75,"∩  f″ < 0","etq","middle",0,0); g.texto(3.2,0.45,"∪  f″ > 0","etq","middle",0,0); g.texto(2,1.5,"f″(a) = 0","etq","start",10,-12); g.pinta(); },
  discEvitable(svg){ const g = Graf(svg,{x:[-0.5,4.2],y:[-0.6,3.4],alto:200}).ejes({px:1,py:1});
    const f=x=>0.5*x*x-x+1; g.curva(f,-0.5,2); g.curva(x=>0.5*x,2,4.2,"b"); g.punto(2,1,true); g.punto(2,2.5); g.pinta(); },
  discSalto(svg){ const g = Graf(svg,{x:[-0.5,4.2],y:[-0.6,3.4],alto:200}).ejes({px:1,py:1});
    g.curva(x=>0.5*x*x-x+1,-0.5,2); g.curva(x=>0.5*x+1.5,2,3.6,"b"); g.recta(2,1,2,2.5,"salto"); g.punto(2,1); g.punto(2,2.5,true); g.pinta(); },
  discInfinito(svg){ const g = Graf(svg,{x:[-0.5,4.2],y:[-0.6,3.4],alto:200}).ejes({px:1,py:1});
    g.curva(x=>0.5*x*x-x+1,-0.5,2); g.curva(x=>0.7/(x-2)+0.4,2.0001,4.2,"b"); g.recta(2,-0.6,2,3.4,"salto"); g.punto(2,1); g.pinta(); },
  bal18j(svg){ const g = Graf(svg,{x:[0,8.6],y:[0,33],alto:280}).ejes({px:1,py:5,nx:"x (miles €)",ny:"B"});
    g.curva(x=>5*x+15,0,3); g.curva(x=>-(x-3)*(x-3)+30,3,8,"b");
    [[0,15],[3,30],[8,5]].forEach(([u,v])=>g.punto(u,v)); g.texto(3,30,"pico (3, 30)","etq","middle",0,-12); g.texto(8,5,"(8, 5)","etq","end",-8,-6); g.pinta(); },
  nav17j(svg){ const g = Graf(svg,{x:[-4.2,3.4],y:[-7.5,4.8],alto:320}).ejes({px:1,py:1});
    g.curva(x=>2*x+5,-4,-2); g.curva(x=>(x+1)*(x+1),-2,1,"b"); g.curva(x=>-x*x+2,1,3);
    g.punto(-2,1); g.punto(-1,0); g.punto(1,4,true); g.punto(1,1); g.punto(3,-7);
    g.texto(-2,1,"pico (−2, 1)","etq","end",-8,-8); g.texto(1,4,"○ (1, 4)","etq","start",8,-6); g.texto(1,1,"● (1, 1)","etq","start",8,10); g.pinta(); },
  clm23e(svg){ const g = Graf(svg,{x:[-4.4,1.6],y:[-0.5,10],alto:280}).ejes({px:1,py:1});
    g.curva(x=>(x+2)*(x+2),-4.2,0); g.curva(x=>6*x+3,0,1.1,"b");
    g.punto(-2,0); g.punto(0,4); g.punto(0,3,true); g.punto(1,9);
    g.texto(-2,0,"vértice (−2, 0)","etq","middle",0,22); g.texto(0,4,"● (0, 4)","etq","end",-10,-4); g.texto(0,3,"○ (0, 3)","etq","start",10,14); g.pinta(); },
  ast24e(svg){ const g = Graf(svg,{x:[0,318],y:[0,55],alto:280}).ejes({px:50,py:10,nx:"x (horas)",ny:"minutos"});
    g.curva(x=>-x*x/2000+50,0,200); g.curva(x=>x*x/1000-0.6*x+110,200,300,"b");
    [[0,50],[100,45],[200,30],[300,20]].forEach(([u,v])=>g.punto(u,v)); g.texto(0,50,"máx (0, 50)","etq","start",8,-10); g.texto(300,20,"mín (300, 20)","etq","end",-6,-12); g.pinta(); },
  pri15_5(svg){ const g = Graf(svg,{x:[-1.6,4.6],y:[-5.6,4.8],alto:300}).ejes({px:1,py:1});
    const f=x=>-x*x+4*x; g.area(f,-1,3); g.curva(f,-1.4,4.4);
    [[0,0],[4,0],[2,4],[-1,-5],[3,3]].forEach(([u,v])=>g.punto(u,v)); g.texto(2,4,"máx (2, 4)","etq","middle",0,-12); g.pinta(); },
  pri15_25(svg){ const g = Graf(svg,{x:[-3.2,3.2],y:[-2.8,2.8],alto:280}).ejes({px:1,py:1});
    const f=x=>8*x/(3*x*x+1), r=Math.sqrt(3)/3; g.area(f,-1,1); g.curva(f,-3.2,3.2);
    g.punto(r,f(r)); g.punto(-r,f(-r)); g.punto(0,0); g.texto(r,f(r),"máx","etq","start",8,-6); g.texto(-r,f(-r),"mín","etq","end",-8,14); g.pinta(); },
  pri15_22(svg){ const g = Graf(svg,{x:[-3.2,2.4],y:[0,10],alto:300}).ejes({px:1,py:2});
    const f=x=>Math.exp(x)+2; g.area(f,-1,2); g.curva(f,-3.2,2.2); g.recta(-3.2,2,2.4,2,"salto");
    g.punto(0,3); g.texto(-3,2,"y = 2","etq","start",4,-8); g.pinta(); },
  /* Asíntota en el punto frontera (Castilla y León): el área cae en el otro trozo */
  cyl23eArea(svg){ const g = Graf(svg,{x:[-1,10.8],y:[-4.2,3],alto:280}).ejes({px:1,py:1});
    const f=x=>1/x; g.area(f,1,10); g.curva(x=>6*x-1,-0.5,0); g.curva(f,0.34,10.6,"b"); g.recta(0,-4.2,0,3,"salto");
    g.punto(0,-1); g.punto(1,1); g.punto(10,0.1); g.texto(0,2.6,"x = 0","etq","start",6,0); g.texto(0,-1,"(0, −1)","etq","start",8,10); g.pinta(); },
  cyl17sArea(svg){ const g = Graf(svg,{x:[-0.3,4.3],y:[0,9],alto:280}).ejes({px:1,py:1});
    const f=x=>2*x; g.area(f,2,3); g.curva(x=>1/(4-x*x),0,1.97); g.curva(f,2,4,"b"); g.recta(2,0,2,9,"salto");
    g.punto(0,0.25,true); g.punto(2,4); g.punto(4,8,true); g.texto(2,8.6,"x = 2","etq","end",-6,0); g.texto(2,4,"(2, 4)","etq","start",8,10); g.pinta(); },
  pri15_30(svg){ const g = Graf(svg,{x:[-4,4],y:[0,12],alto:300}).ejes({px:1,py:2});
    const f=x=>10/((x+1)*(x+1)); g.area(f,1,3); g.curva(f,-4,-1.05); g.curva(f,-0.95,4); g.recta(-1,0,-1,12,"salto");
    g.punto(0,10); g.texto(-1,11,"x = −1","etq","end",-6,0); g.pinta(); },
  bar16_35(svg){ const g = Graf(svg,{x:[-2.4,4.4],y:[-1,10.5],alto:300}).ejes({px:1,py:1});
    const f=x=>x*x, h=x=>2*x+3; let d=`M${g.X(-1)} ${g.Y(1)}`;
    for(let k=0;k<=80;k++){ const x=-1+4*k/80; d+=`L${g.X(x)} ${g.Y(h(x))}`; } for(let k=80;k>=0;k--){ const x=-1+4*k/80; d+=`L${g.X(x)} ${g.Y(f(x))}`; }
    g.add(`<path class="area" d="${d}Z"/>`); g.curva(f,-2.4,3.3); g.curva(h,-2.4,4.4,"b");
    g.punto(-1,1); g.punto(3,9); g.texto(-1,1,"(−1, 1)","etq","end",-8,-4); g.texto(3,9,"(3, 9)","etq","start",8,10); g.pinta(); },
  ar17_26(svg){ const g = Graf(svg,{x:[-0.6,3.4],y:[-11,9.5],alto:300}).ejes({px:0.5,py:2});
    const f=x=>-8*x*x+24*x-10; g.entre(f,x=>4,1,2); g.curva(f,-0.6,3.4); g.recta(-0.6,4,3.4,4,"guia"); g.curva(x=>4,-0.6,3.4,"b");
    [[0.5,0],[2.5,0],[0,-10],[1.5,8]].forEach(([u,v])=>g.punto(u,v)); g.texto(1.5,8,"máx (1,5; 8)","etq","middle",0,-12); g.texto(3.3,4,"y = 4","etq","end",0,-8); g.pinta(); },
  ar17_11(svg){ const g = Graf(svg,{x:[-2,7],y:[-3,12],alto:300}).ejes({px:1,py:2});
    const f=x=>(x-1)*(x-4); g.entre(x=>10,f,-1,6); g.curva(f,-1.6,6.6); g.curva(x=>10,-2,7,"b");
    [[1,0],[4,0],[0,4],[2.5,-2.25],[-1,10],[6,10]].forEach(([u,v])=>g.punto(u,v)); g.texto(2.5,-2.25,"mín (2,5; −2,25)","etq","middle",0,20); g.pinta(); },
  ar17_48(svg){ const g = Graf(svg,{x:[-3,4.6],y:[-6,22],alto:300}).ejes({px:1,py:4});
    const f=x=>(x+2)*(x-3)*(x-3); g.area(f,-2,3); g.curva(f,-2.6,4.6);
    [[-2,0],[3,0],[0,18],[-1/3,500/27]].forEach(([u,v])=>g.punto(u,v)); g.texto(-1/3,500/27,"máx","etq","end",-8,-6); g.texto(3,0,"mín (3, 0)","etq","start",6,-10); g.pinta(); },
  ar17_67(svg){ const g = Graf(svg,{x:[-5,3],y:[-12,12],alto:300}).ejes({px:1,py:2});
    const f=x=>10/(x+1); g.area(f,-3,-2); g.curva(f,-5,-1.05); g.curva(f,-0.95,3); g.recta(-1,-12,-1,12,"salto");
    g.punto(0,10); g.texto(-1,11,"x = −1","etq","start",6,0); g.pinta(); },
  ar17_70(svg){ const g = Graf(svg,{x:[-3,3],y:[-1.2,1.2],alto:260}).ejes({px:1,py:0.5});
    const f=x=>x/(x*x+1), h=x=>x/2; g.entre(f,h,-1,1); g.curva(f,-3,3); g.curva(h,-2.4,2.4,"b");
    [[1,0.5],[-1,-0.5],[0,0]].forEach(([u,v])=>g.punto(u,v)); g.texto(1,0.5,"máx (1, ½)","etq","start",8,-8); g.texto(-1,-0.5,"mín (−1, −½)","etq","end",-8,16); g.pinta(); },
  ar18_38(svg){ const g = Graf(svg,{x:[-2.8,5],y:[-6.5,8.5],alto:300}).ejes({px:1,py:2});
    const f=x=>-x*x+3*x+5, h=x=>x-3; g.entre(f,h,-2,4); g.curva(f,-2.6,5); g.curva(h,-2.8,5,"b");
    [[-2,-5],[4,1],[1.5,7.25],[0,5]].forEach(([u,v])=>g.punto(u,v)); g.texto(1.5,7.25,"máx (1,5; 7,25)","etq","middle",0,-12); g.pinta(); },
  ar18_45(svg){ const g = Graf(svg,{x:[-1.5,6.5],y:[-2,10],alto:300}).ejes({px:1,py:2});
    const f=x=>-x*x+6*x, h=x=>x*x-2*x; g.entre(f,h,0,4); g.curva(f,-0.4,6.3); g.curva(h,-1.3,4.6,"b");
    [[0,0],[6,0],[2,0],[4,8],[3,9],[1,-1]].forEach(([u,v])=>g.punto(u,v)); g.texto(3,9,"máx (3, 9)","etq","middle",0,-12); g.texto(1,-1,"mín (1, −1)","etq","middle",0,20); g.pinta(); },
  ar18_20(svg){ const g = Graf(svg,{x:[-1,6],y:[-2,22],alto:300}).ejes({px:1,py:4});
    const f=x=>x*(x-3)*(x-3), h=x=>x*x-x; g.entre(f,h,0,5); g.curva(f,-0.6,5.8); g.curva(h,-1,5.2,"b");
    [[0,0],[3,0],[1,4],[2,2],[5,20],[1,0]].forEach(([u,v])=>g.punto(u,v)); g.texto(1,4,"máx (1, 4)","etq","end",-6,-8); g.texto(5,20,"(5, 20)","etq","end",-8,0); g.pinta(); },
  ar18_28(svg){ const g = Graf(svg,{x:[-3,3],y:[-5,14],alto:300}).ejes({px:1,py:2});
    const f=x=>x**4-4, h=x=>3*x*x; g.entre(h,f,-2,2); g.curva(f,-2.2,2.2); g.curva(h,-2.2,2.2,"b");
    [[-2,12],[2,12],[0,-4],[0,0]].forEach(([u,v])=>g.punto(u,v)); g.texto(2,12,"(2, 12)","etq","start",8,0); g.pinta(); },
  ar19_23(svg){ const g = Graf(svg,{x:[-2,4],y:[-2,7.5],alto:280}).ejes({px:1,py:1});
    g.area(x=>x<2?x-1:3*x-5,1,3); g.curva(x=>-2*x,-2,0); g.curva(x=>x-1,0,2,"b"); g.curva(x=>3*x-5,2,4);
    g.punto(0,0); g.punto(0,-1,true); g.punto(2,1); g.punto(3,4); g.texto(0,0,"(0, 0)","etq","start",8,-6); g.pinta(); },
  s2_10(svg){ const g = Graf(svg,{x:[0,52],y:[0,40],alto:280}).ejes({px:10,py:5});
    g.curva(t=>-0.04*t*t+2.4*t,0,40); g.curva(t=>(40*t-320)/t,40,50);
    [[0,0],[30,36],[40,32],[50,33.6]].forEach(([u,v])=>g.punto(u,v)); g.texto(30,36,"máx (30, 36)","etq","middle",0,-12); g.texto(40,32,"pico","etq","start",6,14); g.pinta(); },
  s2_22(svg){ const g = Graf(svg,{x:[0,25],y:[0,5],alto:260}).ejes({px:2,py:1});
    g.curva(t=>t*t/10-1.2*t+4,0,8); g.curva(t=>-36/t+6,8,24,"b");
    g.punto(0,4); g.punto(6,0.4); g.punto(8,0.8); g.punto(8,1.5,true); g.punto(24,4.5);
    g.texto(8,1.5,"salto de 0,7","etq","start",8,-6); g.texto(6,0.4,"mín (6; 0,4)","etq","middle",0,18); g.pinta(); },
  s3_78(svg){ const g = Graf(svg,{x:[-2.3,2.3],y:[0,8],alto:280}).ejes({px:1,py:1});
    g.curva(x=>3-2*x,-2,-1/3); g.curva(x=>x+4,-1/3,1,"b"); g.curva(x=>5/x,1,2);
    g.punto(-2,7); g.punto(-1/3,11/3); g.punto(1,5); g.punto(2,2.5);
    g.texto(-1/3,11/3,"x = −1/3","etq","end",-6,14); g.texto(1,5,"x = 1","etq","start",6,-6); g.pinta(); },
  s4_6(svg){ const g = Graf(svg,{x:[-2.5,4.5],y:[-6,5],alto:280}).ejes({px:1,py:1});
    const f=x=>2/(x*(x-2)); g.curva(f,-2.5,-0.05); g.curva(f,0.05,1.95); g.curva(f,2.05,4.5);
    g.recta(0,-6,0,5,"salto"); g.recta(2,-6,2,5,"salto"); g.punto(1,-2); g.texto(1,-2,"máx (1, −2)","etq","middle",0,18);
    g.texto(2,4.6,"x = 2","etq","start",6,0); g.texto(-2.4,0,"y = 0","etq","start",0,-8); g.pinta(); },
  s4_26(svg){ const g = Graf(svg,{x:[-16,10],y:[0,14],alto:280}).ejes({px:2,py:2});
    const f=x=>3*x*x/((x+4)*(x+4)); g.curva(f,-16,-4.6); g.curva(f,-3.6,10);
    g.recta(-4,0,-4,14,"salto"); g.recta(-16,3,10,3,"salto"); g.punto(0,0); g.punto(2,1/3); g.punto(-16,f(-16));
    g.texto(0,0,"mín (0, 0)","etq","start",6,-6); g.texto(2,1/3,"PI","etq","start",6,8); g.texto(9.5,3,"y = 3","etq","end",0,-8); g.texto(-4,13.5,"x = −4","etq","start",6,0); g.pinta(); },
  s4_38(svg){ const g = Graf(svg,{x:[-5,9],y:[-6,9],alto:280}).ejes({px:1,py:1});
    const f=x=>(5-x)/(1-x); g.curva(f,-5,0.65); g.curva(f,1.45,9);
    g.recta(1,-6,1,9,"salto"); g.recta(-5,1,9,1,"salto"); g.punto(0,5); g.punto(5,0);
    g.texto(1,8.6,"x = 1","etq","start",6,0); g.texto(8.8,1,"y = 1","etq","end",0,-8); g.pinta(); },
  s5_4(svg){ const g = Graf(svg,{x:[-3,2],y:[0,5.5],alto:260}).ejes({px:1,py:1});
    const h=x=>x*x+x+1; g.area(h,-0.5,0); g.curva(h,-2.8,1.8);
    g.punto(-0.5,0.75); g.punto(0,1); g.texto(-0.5,0.75,"V (−½, ¾)","etq","end",-8,10); g.texto(0,1,"(0, 1)","etq","start",6,-4); g.pinta(); },
  s6_10(svg){ const g = Graf(svg,{x:[-9,5],y:[-1,6],alto:260}).ejes({px:1,py:1});
    const f=x=>(x+1)/((x-1)*(x-1)); g.curva(f,-9,0.55); g.curva(f,1.45,5);
    g.recta(1,-1,1,6,"salto"); g.punto(-3,-1/8); g.punto(-1,0); g.punto(0,1);
    g.texto(-3,-1/8,"mín (−3, −1/8)","etq","middle",0,18); g.texto(1,5.7,"x = 1","etq","start",6,0); g.pinta(); },
  s7_6(svg){ const g = Graf(svg,{x:[0,25],y:[0,130],alto:280}).ejes({px:2,py:20});
    g.curva(t=>t*t-8*t+60,0,10); g.curva(t=>-t*t+32*t-140,10,24); g.recta(0,100,25,100,"salto");
    [[0,60],[4,44],[10,80],[16,116],[24,52]].forEach(([u,v])=>g.punto(u,v));
    g.texto(4,44,"mín (4, 44)","etq","middle",0,18); g.texto(16,116,"máx (16, 116)","etq","middle",0,-12); g.texto(0.5,100,"100 km/h","etq","start",0,-8); g.pinta(); },
  s9_9(svg){ const g = Graf(svg,{x:[0,70],y:[-16,8],alto:280}).ejes({px:10,py:4});
    const B=x=>-0.02*x*x+1.3*x-15; g.curva(B,0,68); [[0,-15],[15,0],[50,0],[32.5,6.125]].forEach(([u,v])=>g.punto(u,v));
    g.texto(32.5,6.125,"máx (32,5; 6,125)","etq","middle",0,-12); g.texto(15,0,"15","etq","end",-6,-8); g.texto(50,0,"50","etq","start",6,-8); g.pinta(); },
  s1_9(svg){ const g = Graf(svg,{x:[0,42],y:[-1300,2300],alto:280}).ejes({px:5,py:500});
    const f=x=>-5*x*x+250*x-1125; g.curva(f,0,40); [[0,-1125],[5,0],[25,2000],[40,875]].forEach(([u,v])=>g.punto(u,v));
    g.texto(25,2000,"máx (25, 2000)","etq","middle",0,-12); g.texto(5,0,"5","etq","start",6,16); g.pinta(); },
  s10_14(svg){ const g = Graf(svg,{x:[0,4.4],y:[0,5],alto:260}).ejes({px:1,py:1});
    const B=t=>(4-t)*(t-1)*(t-1); g.curva(B,0,4); [[0,4],[1,0],[2,2],[3,4],[4,0]].forEach(([u,v])=>g.punto(u,v));
    g.texto(1,0,"mín","etq","middle",0,-10); g.texto(2,2,"PI (2, 2)","etq","start",8,6); g.texto(3,4,"máx (3, 4)","etq","middle",0,-12); g.pinta(); },
  s10_71(svg){ const g = Graf(svg,{x:[-0.8,4.6],y:[-2,6],alto:260}).ejes({px:1,py:1});
    const f=x=>x*(x-3)*(x-3); g.area(f,0,3); g.curva(f,-0.4,4.4); [[0,0],[3,0],[1,4]].forEach(([u,v])=>g.punto(u,v));
    g.texto(1,4,"máx (1, 4)","etq","middle",0,-12); g.texto(3,0,"mín (3, 0)","etq","start",6,-8); g.pinta(); },
  s11_34(svg){ const g = Graf(svg,{x:[0,320],y:[0,13],alto:260}).ejes({px:50,py:2});
    const f=x=>2+300/(x+30); g.curva(f,0,320); g.recta(0,2,320,2,"salto"); g.punto(0,12); g.punto(120,4);
    g.texto(0,12,"(0, 12)","etq","start",8,-4); g.texto(120,4,"(120, 4)","etq","start",8,-8); g.texto(315,2,"y = 2","etq","end",0,-8); g.pinta(); },
  s11_45(svg){ const g = Graf(svg,{x:[-6,6],y:[-6,6],alto:280}).ejes({px:1,py:1});
    const f=x=>(x*x+1)/(x*x-4); g.curva(f,-6,-2.15); g.curva(f,-1.85,1.85); g.curva(f,2.15,6);
    g.recta(-2,-6,-2,6,"salto"); g.recta(2,-6,2,6,"salto"); g.recta(-6,1,6,1,"salto"); g.punto(0,-0.25);
    g.texto(0,-0.25,"máx (0, −¼)","etq","middle",0,-10); g.texto(5.9,1,"y = 1","etq","end",0,-8); g.pinta(); },
  s12_4(svg){ const g = Graf(svg,{x:[0,32],y:[0,560],alto:260}).ejes({px:5,py:100});
    g.curva(t=>500*(1-Math.exp(-0.2*t)),0,32); g.recta(0,500,32,500,"salto"); g.punto(0,0);
    g.texto(31,500,"y = 500 (miles)","etq","end",0,-8); g.pinta(); },
  s13_9(svg){ const g = Graf(svg,{x:[0,62],y:[0,40],alto:260}).ejes({px:10,py:5});
    g.curva(t=>-0.01*t*t+0.8*t+20,0,60); [[0,20],[40,36],[60,32]].forEach(([u,v])=>g.punto(u,v));
    g.texto(40,36,"máx (40, 36)","etq","middle",0,-12); g.pinta(); },
  s13_27(svg){ const g = Graf(svg,{x:[0,12.6],y:[0,120],alto:260}).ejes({px:1,py:20});
    g.curva(t=>t*(t-9)*(t-9),0,12); [[0,0],[3,108],[6,54],[9,0],[12,108]].forEach(([u,v])=>g.punto(u,v));
    g.texto(3,108,"(3, 108)","etq","middle",0,-12); g.texto(12,108,"(12, 108)","etq","end",-8,-6); g.texto(6,54,"PI","etq","start",8,0); g.pinta(); },
  s13_40(svg){ const g = Graf(svg,{x:[-8,8],y:[-10,12],alto:280}).ejes({px:1,py:2});
    const f=x=>3*x*x/(x*x-2*x-3); g.curva(f,-8,-1.12); g.curva(f,-0.9,2.88); g.curva(f,3.12,8);
    g.recta(-1,-10,-1,12,"salto"); g.recta(3,-10,3,12,"salto"); g.recta(-8,3,8,3,"salto"); g.punto(-3,2.25); g.punto(0,0);
    g.texto(-1,11.5,"x = −1","etq","end",-6,0); g.texto(3,11.5,"x = 3","etq","start",6,0); g.pinta(); },
  s16_13(svg){ const g = Graf(svg,{x:[-9,3],y:[-6,6],alto:280}).ejes({px:1,py:1});
    const f=x=>(x+3)/((x+1)*(x+5)); g.curva(f,-9,-5.15); g.curva(f,-4.85,-1.15); g.curva(f,-0.85,3);
    g.recta(-5,-6,-5,6,"salto"); g.recta(-1,-6,-1,6,"salto"); g.punto(-3,0);
    g.texto(-5,5.6,"x = −5","etq","end",-6,0); g.texto(-1,5.6,"x = −1","etq","start",6,0); g.pinta(); },
  s17_52(svg){ const g = Graf(svg,{x:[-3.6,1.8],y:[-13,5],alto:280}).ejes({px:1,py:2});
    const f=x=>-2*x**3-4*x*x+6*x, a=(-2-Math.sqrt(13))/3, b=(-2+Math.sqrt(13))/3; g.area(f,-3,1); g.curva(f,-3.4,1.6);
    [[-3,0],[0,0],[1,0],[a,f(a)],[b,f(b)],[-2/3,f(-2/3)]].forEach(([u,v])=>g.punto(u,v));
    g.texto(a,f(a),"mín","etq","middle",0,18); g.texto(b,f(b),"máx","etq","middle",0,-10); g.texto(-2/3,f(-2/3),"PI","etq","end",-8,0); g.pinta(); },
  s17_54(svg){ const g = Graf(svg,{x:[-5,5],y:[-4,4],alto:260}).ejes({px:1,py:1});
    const f=x=>2/(3*(x-1)); g.curva(f,-5,0.85); g.curva(f,1.15,5); g.recta(1,-4,1,4,"salto"); g.punto(-2,-2/9);
    g.texto(-2,-2/9,"(−2, −2/9)","etq","middle",0,18); g.texto(1,3.7,"x = 1","etq","start",6,0); g.pinta(); },
  s18_31(svg){ const g = Graf(svg,{x:[-3,3.5],y:[-4,6],alto:260}).ejes({px:1,py:1});
    const p=x=>-x*x+5, r=x=>-x+3; g.entre(p,r,-1,2); g.curva(p,-3,3.2); g.curva(r,-3,3.5,"b");
    g.punto(-1,4); g.punto(2,1); g.texto(-1,4,"(−1, 4)","etq","end",-8,-4); g.texto(2,1,"(2, 1)","etq","start",8,-4); g.pinta(); },
  s18_52(svg){ const g = Graf(svg,{x:[-2.6,2.6],y:[-4,4],alto:280}).ejes({px:1,py:1});
    const f=x=>x**3-3*x, r=x=>x; g.entre(f,r,-2,0); g.entre(r,f,0,2); g.curva(f,-2.4,2.4); g.curva(r,-2.6,2.6,"b");
    [[-2,-2],[2,2],[-1,2],[1,-2],[0,0]].forEach(([u,v])=>g.punto(u,v)); g.texto(-1,2,"máx (−1, 2)","etq","middle",0,-10); g.texto(1,-2,"mín (1, −2)","etq","middle",0,18); g.pinta(); },
  s19_3(svg){ const g = Graf(svg,{x:[-5.5,5.5],y:[0,11],alto:260}).ejes({px:1,py:1});
    const f=x=>x<=-2?10+2.5*x:(x<2?x*x+1:10-2.5*x); g.area(f,-4,4); g.curva(f,-5.5,5.5);
    [[-4,0],[4,0],[-2,5],[2,5],[0,1]].forEach(([u,v])=>g.punto(u,v)); g.texto(-2,5,"(−2, 5)","etq","end",-8,-4); g.texto(2,5,"(2, 5)","etq","start",8,-4); g.pinta(); },
  s3_97(svg){ const g = Graf(svg,{x:[0,7.5],y:[0,36],alto:260}).ejes({px:1,py:5});
    g.curva(t=>-2*t*t+16*t+2,0,5); g.curva(t=>72-8*t,5,7,"b"); [[0,2],[4,34],[5,32],[7,16]].forEach(([u,v])=>g.punto(u,v));
    g.texto(4,34,"máx (4, 34)","etq","middle",0,-12); g.pinta(); },
  leerDer(svg){ const g = Graf(svg,{x:[-2.4,2.4],y:[-3.5,4.5],alto:300}).ejes({px:1,py:1});
    g.curva(x=>3*x*x-3,-2,2,"b"); g.curva(x=>x*x*x-3*x,-2.2,2.2);
    g.punto(-1,2); g.punto(1,-2); g.punto(-1,0,false,4); g.punto(1,0,false,4);
    g.texto(-1,2,"máx","etq","middle",0,-12); g.texto(1,-2,"mín","etq","middle",0,22); g.pinta(); },
  dron26(svg){ const g = Graf(svg,{x:[0,8.6],y:[0,8],alto:300}).ejes({px:1,py:1,nx:"t (h)",ny:"R"});
    g.curva(t=>2.5*t,0,2); g.curva(t=>-t*t/2+4*t-1,2,6,"b"); g.curva(t=>8-t/2,6,8);
    [[0,0],[2,5],[4,7],[6,5],[8,4]].forEach(([u,v])=>g.punto(u,v)); g.texto(4,7,"máx (4, 7)","etq","middle",0,-12); g.pinta(); },
  and26s1(svg){ const g = Graf(svg,{x:[-6,8],y:[-6,8],alto:320}).ejes({px:2,py:2});
    const f=x=>(x-3)/(x-1); g.recta(1,-6,1,8,"prohibida"); g.recta(-6,1,8,1,"guia");
    g.curva(f,-6,0.6,"",300); g.curva(f,1.25,8,"",300); g.punto(0,3); g.punto(3,0);
    g.texto(0,3,"(0, 3)","etq","end",-8,-6); g.texto(3,0,"(3, 0)","etq","start",6,16);
    g.texto(1,8,"x = 1","etq mano","start",6,16); g.texto(8,1,"y = 1","etq mano","end",-4,-8); g.pinta(); },
  and26o(svg){ const g = Graf(svg,{x:[0,62],y:[0,24],alto:300}).ejes({px:10,py:5});
    g.area(x=>x<20?x*x/20:(x<50?26-0.3*x:36-x*x/100),0,60);
    g.curva(x=>x*x/20,0,20); g.curva(x=>26-0.3*x,20,50,"b"); g.curva(x=>36-x*x/100,50,60);
    [[0,0],[20,20],[50,11],[60,0]].forEach(([u,v])=>g.punto(u,v)); g.texto(20,20,"(20, 20)","etq","middle",0,-12); g.texto(50,11,"(50, 11)","etq","start",8,-6); g.texto(32,5,"A = 655","etq mano","middle"); g.pinta(); },
  and26s1b(svg){ const g = Graf(svg,{x:[-0.8,12],y:[-7,5.5],alto:320}).ejes({px:1,py:1});
    const f=x=>x<=3?x*x*x-6*x*x+9*x:(-6*x+18)/(x+1); g.recta(-0.8,-6,12,-6,"guia");
    g.curva(f,-0.4,3); g.curva(f,3,12,"b"); g.punto(1,4); g.punto(0,0); g.punto(3,0);
    g.texto(1,4,"máx (1, 4)","etq","middle",0,-12); g.texto(12,-6,"y = −6","etq mano","end",-4,-8); g.pinta(); },
  cant26e(svg){ const g = Graf(svg,{x:[-10,10],y:[-2,14],alto:320}).ejes({px:2,py:2});
    const f=x=>(3*x*x+12*x)/((x-2)*(x-2)); g.recta(2,-2,2,14,"prohibida"); g.recta(-10,3,10,3,"guia");
    g.curva(f,-10,1.2,"",300); g.curva(f,2.9,10,"",300); g.punto(-1,-1); g.punto(0,0); g.punto(-4,0);
    g.texto(-1,-1,"mín (−1, −1)","etq","middle",0,22); g.texto(-4,0,"(−4, 0)","etq","middle",0,-10);
    g.texto(2,14,"x = 2","etq mano","start",6,16); g.texto(10,3,"y = 3","etq mano","end",-4,-8); g.pinta(); },
  gal26e(svg){ const g = Graf(svg,{x:[0,12.6],y:[0,105],alto:300}).ejes({px:1,py:10,nx:"t (meses)",ny:"%"});
    g.curva(t=>96-2*(t-3)*(t-3),0,6); g.curva(t=>5*(t-9)*(t-9)+33,6,12,"b");
    [[0,78],[3,96],[6,78],[9,33],[12,78]].forEach(([u,v])=>g.punto(u,v));
    g.texto(3,96,"máx (3, 96)","etq","middle",0,-12); g.texto(9,33,"mín (9, 33)","etq","middle",0,22); g.pinta(); },
  cat26o(svg){ const g = Graf(svg,{x:[0,10.5],y:[0,3400],alto:300}).ejes({px:1,py:500,nx:"t (semanas)",ny:"seguidores"});
    g.curva(t=>10*t*t*t-120*t*t+450*t+700,0,10); [[0,700],[3,1240],[5,1200],[10,3200]].forEach(([u,v])=>g.punto(u,v));
    g.texto(3,1240,"máx (3, 1240)","etq","end",-4,-14); g.texto(5,1200,"mín (5, 1200)","etq","start",6,22); g.pinta(); },
  cv26ee(svg){ const g = Graf(svg,{x:[-8,8],y:[-1,2],alto:300}).ejes({px:2,py:0.5});
    const f=x=>(x*x-x)/(x*x+1); g.recta(-8,1,8,1,"guia"); g.curva(f,-8,8,"",300);
    const a=-1-Math.SQRT2, b=-1+Math.SQRT2; g.punto(a,f(a)); g.punto(b,f(b)); g.punto(0,0); g.punto(1,0);
    g.texto(a,f(a),"máx","etq","middle",0,-12); g.texto(b,f(b),"mín","etq","middle",0,22); g.texto(8,1,"y = 1","etq mano","end",-4,-8); g.pinta(); },
  cv26oe(svg){ const g = Graf(svg,{x:[-8,12],y:[-6,6],alto:320}).ejes({px:2,py:2});
    const f=x=>(x*x-2*x+4)/(x*x-4); g.recta(-2,-6,-2,6,"prohibida"); g.recta(2,-6,2,6,"prohibida"); g.recta(-8,1,12,1,"guia");
    g.curva(f,-8,-2.2,"",300); g.curva(f,-1.6,1.75,"",300); g.curva(f,2.35,12,"",300);
    const a=4-2*Math.sqrt(3), b=4+2*Math.sqrt(3); g.punto(a,f(a)); g.punto(b,f(b)); g.punto(0,-1);
    g.texto(a,f(a),"máx","etq","start",6,-8); g.texto(b,f(b),"mín","etq","middle",0,22); g.pinta(); },
  cv26o(svg){ const g = Graf(svg,{x:[-9,11],y:[-10,16],alto:320}).ejes({px:2,py:4});
    const f=x=>(4*x*x-36)/(x*x-2*x-8); g.recta(-2,-10,-2,16,"prohibida"); g.recta(4,-10,4,16,"prohibida"); g.recta(-9,4,11,4,"guia");
    g.curva(f,-9,-2.9,"",300); g.curva(f,-1.55,3.75,"",300); g.curva(f,4.6,11,"",300);
    [[-3,0],[0,4.5],[3,0]].forEach(([u,v])=>g.punto(u,v)); g.texto(11,4,"y = 4","etq mano","end",-4,-8); g.pinta(); },
  bal26e(svg){ const g = Graf(svg,{x:[0,5],y:[-3,3],alto:300}).ejes({px:1,py:1});
    g.curva(x=>Math.log(2*x),0.03,5,"",300); g.curva(x=>x-1+Math.log(2),0,3.2,"r");
    g.punto(0.5,0); g.punto(1,Math.log(2)); g.texto(1,Math.log(2),"(1, ln 2)","etq","start",8,14); g.texto(3,2.4,'r<tspan baseline-shift="sub" font-size="70%">tg</tspan>: m = 1',"etq roja","end"); g.pinta(); },
  bal26o(svg){ const g = Graf(svg,{x:[0,16],y:[0,6],alto:300}).ejes({px:2,py:1});
    g.curva(x=>1+Math.sqrt(x-1),1,16,"",300); g.curva(x=>x/6+7/3,2,16,"r");
    g.punto(1,1); g.punto(10,4); g.texto(1,1,"mín (1, 1)","etq","start",8,16); g.texto(10,4,"(10, 4)","etq","middle",0,22); g.pinta(); },
  can26m(svg){ const g = Graf(svg,{x:[0,40],y:[0,66],alto:300}).ejes({px:5,py:10,nx:"t (meses)",ny:"%"});
    g.recta(0,8,40,8,"guia"); g.curva(t=>-0.6*t*t+12*t,0,15); g.curva(t=>(8*t-75)/(t-14),15,40,"b");
    g.punto(10,60); g.punto(15,45); g.texto(10,60,"máx (10, 60)","etq","middle",0,-12); g.texto(40,8,"y = 8","etq mano","end",-4,-8); g.pinta(); },
  pv26o(svg){ const g = Graf(svg,{x:[0,3.6],y:[-0.5,4.6],alto:300}).ejes({px:1,py:1});
    let d=`M${g.X(1)} ${g.Y(0)}`; for(let k=0;k<=40;k++){const x=1+2*k/40; d+=`L${g.X(x)} ${g.Y(2*x-2)}`;}
    for(let k=40;k>=0;k--){const x=1+2*k/40, y=x<=2?x-1:(x-1)*(x-1); d+=`L${g.X(x)} ${g.Y(y)}`;}
    g.add(`<path class="area" d="${d}Z"/>`); g.curva(x=>2*x-2,0.8,3.3,"r"); g.curva(x=>x-1,0.6,3.6,"b"); g.curva(x=>(x-1)*(x-1),0,3.1);
    [[1,0],[2,1],[3,4]].forEach(([u,v])=>g.punto(u,v)); g.pinta(); },
  cyl26o(svg){ const g = Graf(svg,{x:[3.6,6.3],y:[-1.4,3.4],alto:280}).ejes({px:1,py:1});
    const f=x=>(x-4)*(x-4)-1; g.area(f,4,6); g.curva(f,3.6,6.2); g.punto(5,0); g.texto(4.5,-0.6,"2/3","etq mano","middle"); g.texto(5.75,0.5,"4/3","etq mano","middle"); g.pinta(); },
  cyl26m(svg){ const g = Graf(svg,{x:[-0.3,2.4],y:[-1.4,5.6],alto:280}).ejes({px:0.5,py:1});
    const f=x=>3*x-1; g.area(f,0,2); g.curva(f,-0.2,2.2); g.punto(1/3,0); g.punto(2,5); g.texto(2,5,"(2, 5)","etq","end",-8,-4); g.pinta(); },
  almazara(svg){ const g = Graf(svg,{x:[0,50],y:[0,40],alto:330}).ejes({px:10,py:10,nx:"t",ny:"B(t)"});
    g.curva(t=>-0.04*t*t+2.4*t,0,40); g.curva(t=>(40*t-320)/t,40,50,"b");
    g.punto(40,32); g.punto(30,36); g.recta(30,0,30,36); g.texto(30,36,"máximo (30, 36)","etq","middle",0,-12);
    g.texto(40,32,"esquina","etq mano","middle",0,28); g.pinta(); },
  covid(svg){ const g = Graf(svg,{x:[0,10.5],y:[-0.5,6.5],alto:330}).ejes({px:1,py:1,nx:"t (meses)",ny:"miles"});
    const f=t=> t<=1.8? -t*t+2*t-0.3 : t<=5 ? 0.1*t-0.12 : -0.5*t*t+8.3*t-28.62;
    g.curva(f,0.2,1.8); g.curva(f,1.8,5,"b"); g.curva(f,5,10);
    g.punto(0.2,f(0.2)); g.punto(10,f(10)); g.punto(1.8,f(1.8)); g.punto(5,f(5)); g.punto(8.3,f(8.3));
    g.texto(8.3,f(8.3),"(8,3; 5,825)","etq","middle",0,-12); g.pinta(); },
  trinidad(svg){ const g = Graf(svg,{x:[0,5],y:[4900,6200],alto:300}).ejes({px:1,py:200,nx:"t (años)",ny:"€"});
    g.curva(t=>5000*(1+0.05*t),0,1); g.curva(t=>5000*Math.pow(1.05,t),1,5,"b");
    g.punto(0,5000); g.punto(1,5250); g.punto(3.5,5931.1); g.recta(3.5,4900,3.5,5931.1); g.texto(3.5,5931.1,"5931,10 €","etq","middle",0,-12); g.pinta(); },
  hotel(svg){ const g = Graf(svg,{x:[0,40],y:[0,100],alto:300}).ejes({px:5,py:10,nx:"t (meses)",ny:"%"});
    g.curva(t=>-2.5*t*t+20*t,0,6); g.curva(t=>(90*t-240)/(t+4),6,40,"b"); g.recta(0,90,40,90,"guia"); g.texto(40,90,"se acerca a 90 %","etq mano","end",-4,-8);
    g.punto(6,30); g.punto(4,40); g.punto(8,40); g.recta(0,40,8,40); g.pinta(); },
  absclm23(svg){ const g = Graf(svg,{x:[-4,4],y:[-1,13],alto:330}).ejes({px:1,py:1});
    g.curva(x=>-x+1,-4,-1); g.curva(x=>x+3,-1,0); g.curva(x=>-x*x*x+2*x*x+4*x+3,0,3.4,"b");
    g.punto(-1,2); g.punto(0,3); g.punto(2,11);
    g.texto(-1,2,"pico en x = −1","etq mano","middle",0,24); g.texto(2,11,"máximo (2, 11)","etq mano","start",10,-4); g.pinta(); },
  and23e(svg){ const g = Graf(svg,{x:[0,40],y:[-10,14],alto:320}).ejes({px:5,py:2,nx:"t (años)",ny:"millones €"});
    const f=t=>(12*t-24)/(t+3); g.recta(0,12,40,12,"guia"); g.curva(f,0,40,"",200);
    g.punto(0,-8); g.punto(2,0); g.texto(0,-8,"(0, −8)","etq","start",8,4); g.texto(2,0,"(2, 0)","etq","start",8,-10);
    g.texto(40,12,"y = 12","etq mano","end",-4,-8); g.pinta(); },
  and24e(svg){ const g = Graf(svg,{x:[-8,10],y:[-10,8],alto:340}).ejes({px:2,py:2});
    const f=x=>(2*x-6)/(2-x); g.recta(2,-10,2,8,"prohibida"); g.recta(-8,-2,10,-2,"guia");
    g.curva(f,-8,1.75,"",300); g.curva(f,2.2,10,"",300); g.punto(0,-3); g.punto(3,0);
    g.texto(0,-3,"(0, −3)","etq","end",-10,20); g.texto(3,0,"(3, 0)","etq","start",6,-8);
    g.texto(2,8,"x = 2","etq mano","start",6,16); g.texto(10,-2,"y = −2","etq mano","end",-4,18); g.pinta(); },
  cesio25(svg){ const g = Graf(svg,{x:[0,150],y:[0,11],alto:300}).ejes({px:30,py:1,nx:"t (años)",ny:"mg"});
    g.curva(t=>10*Math.pow(0.5,t/30),0,150,"",200); g.recta(0,9.771,53.3,0,"secante");
    g.punto(0,10); g.punto(30,5); g.punto(10,7.937);
    g.texto(30,5,"(30, 5)","etq","start",8,-6); g.texto(10,7.937,'r<tspan baseline-shift="sub" font-size="70%">tg</tspan> en t = 10',"etq mano","start",10,-8); g.pinta(); },
  derivadaGraf(svg){ const g = Graf(svg,{x:[-1,4],y:[-3,4],alto:320}).ejes({px:1,py:1});
    const f=x=>x*x*x/3-x*x+0.5, d=x=>x*x-2*x;
    g.curva(f,-1,4); g.curva(d,-1,4,"r"); g.punto(0,f(0)); g.punto(2,f(2)); g.punto(0,0); g.punto(2,0);
    g.texto(3.3,f(3.3),"f","etq","start",8,0); g.texto(3.6,d(3.6),"f′","etq","start",-26,0); g.pinta(); },
  tangentes(svg){ const g = Graf(svg,{x:[-3.6,3.6],y:[-14,18],alto:340}).ejes({px:1,py:4});
    g.curva(x=>x*x*x-9*x+2,-3.6,3.6); g.recta(-3.6,3*-3.6+18,3.6,3*3.6+18,"secante"); g.recta(-3.6,3*-3.6-14,3.6,3*3.6-14,"secante");
    g.recta(-3.6,3*-3.6-3,3.6,3*3.6-3,"guia"); g.punto(-2,12); g.punto(2,-8);
    g.texto(-2,12,'r<tspan baseline-shift="sub" font-size="70%">tg</tspan>: y = 3x + 18',"etq mano","end",-10,-6); g.texto(2,-8,'r<tspan baseline-shift="sub" font-size="70%">tg</tspan>: y = 3x − 14',"etq mano","start",12,20); g.texto(3.2,3*3.2-3,"s","etq mano","start",6,4); g.pinta(); },
  paralelas(svg){ const g = Graf(svg,{x:[-0.5,5],y:[-8,14],alto:330}).ejes({px:1,py:2});
    g.curva(x=>5-16/x,0.6,5); g.curva(x=>x*x,-0.5,4,"b");
    g.recta(-0.5,4*-0.5-11,5,4*5-11,"secante"); g.recta(-0.5,4*-0.5-4,5,4*5-4,"secante");
    g.punto(2,-3); g.punto(2,4); g.texto(4.2,4.2*4.2,"g","etq","start",8,10); g.texto(4.8,5-16/4.8,"f","etq","start",4,18);
    g.texto(2,-3,"m = 4","etq mano","start",12,22); g.texto(2,4,"m = 4","etq mano","end",-12,-4); g.pinta(); },
  glucosa(svg){ const g = Graf(svg,{x:[0,24.5],y:[0,360],alto:330}).ejes({px:2,py:50,nx:"t (h)",ny:"mg/dl"});
    const f1=t=>5/6*(t*t*t/3-12*t*t+108*t+108), f2=t=>t*t-40*t+546;
    g.curva(f1,0,12); g.curva(f2,12,24,"b"); g.recta(0,155,24,155,"guia");
    g.punto(0,90); g.punto(6,330); g.punto(12,210); g.punto(20,146); g.punto(24,162); g.punto(17,155,false,4); g.punto(23,155,false,4);
    g.texto(6,330,"máx. (6, 330)","etq","middle",0,-12); g.texto(0,90,"mín. (0, 90)","etq","start",10,22);
    g.texto(17,155,"155","etq mano","middle",0,26); g.pinta(); },
  viento(svg){ const g = Graf(svg,{x:[0,24.5],y:[0,150],alto:330}).ejes({px:2,py:20,nx:"t (h)",ny:"km/h"});
    const v=t=>t<=10?t*t-8*t+60:-t*t+32*t-140;
    g.add(`<rect class="franja" x="${g.X(0)}" y="${g.Y(140)}" width="${g.X(24.5)-g.X(0)}" height="${g.Y(100)-g.Y(140)}"/>`);
    g.curva(v,0,10); g.curva(v,10,24,"b");
    g.punto(0,60); g.punto(4,44); g.punto(10,80); g.punto(16,116); g.punto(24,52); g.punto(12,100,false,4); g.punto(20,100,false,4);
    g.texto(16,116,"(16, 116)","etq","middle",0,26); g.texto(4,44,"(4, 44)","etq","middle",0,26);
    g.texto(24.5,140,"alerta naranja","etq mano","end",-4,22); g.pinta(); },
  oro(svg){ const g = Graf(svg,{x:[0,32],y:[800,2000],alto:330}).ejes({px:5,py:200,nx:"d (día)",ny:"€/kg"});
    const P=d=>d*d*d/3-15*d*d+144*d+1500; g.curva(P,1,31);
    g.punto(1,P(1)); g.punto(6,1896); g.punto(24,924); g.punto(31,P(31));
    g.texto(6,1896,"(6, 1896)","etq","middle",0,-12); g.texto(24,924,"(24, 924)","etq","middle",0,26); g.pinta(); },
  beneficios(svg){ const g = Graf(svg,{x:[0,40],y:[-10,14],alto:320}).ejes({px:5,py:2,nx:"t (años)",ny:"millones €"});
    g.recta(0,12,40,12,"guia"); g.curva(t=>(12*t-24)/(t+3),0,40); g.punto(0,-8); g.punto(2,0);
    g.texto(40,12,"y = 12, nunca se alcanza","etq mano","end",-4,-8); g.texto(2,0,"(2, 0)","etq","start",8,20); g.texto(0,-8,"(0, −8)","etq","start",10,4); g.pinta(); },
  ipr(svg){ const g = Graf(svg,{x:[0,64],y:[0,50000],alto:330}).ejes({px:10,py:10000,nx:"t (años desde 1932)",ny:"IPR"});
    const I=t=>-t*t*t+54*t*t+480*t+6000; g.curva(I,0,18); g.curva(I,18,62,"b");
    g.punto(0,6000); g.punto(18,26304); g.punto(40,47600); g.punto(62,5008);
    g.texto(18,26304,"inflexión (18, 26 304)","etq mano","start",10,24); g.texto(40,47600,"máx. (40, 47 600)","etq","middle",0,-12);
    g.texto(9,I(9),"∪","etq azul","middle",-14,-6); g.texto(52,I(52),"∩","etq roja","middle",16,0); g.pinta(); },
  cereales(svg){ const g = Graf(svg,{x:[0,12.5],y:[0,350],alto:330}).ejes({px:1,py:50,nx:"t",ny:"miles de t"});
    const c=t=>t*t*t-15*t*t+63*t+10; g.curva(c,0,12);
    [[0,10],[3,91],[5,75],[7,59],[12,334]].forEach(([u,v])=>g.punto(u,v));
    g.texto(3,91,"máx. rel. (3, 91)","etq","middle",0,-12); g.texto(7,59,"mín. rel. (7, 59)","etq","middle",0,24); g.texto(5,75,"inflexión","etq mano","start",8,-4);
    g.texto(12,334,"máx. abs. (12, 334)","etq","end",-10,4); g.pinta(); },
  noticia(svg){ const g = Graf(svg,{x:[0,30],y:[0,550000],alto:320,margen:{i:64,d:16,a:16,b:34}}).ejes({px:5,py:100000,nx:"t (h)",ny:"personas"});
    g.recta(0,500000,30,500000,"guia"); g.curva(t=>500000*(1-Math.exp(-0.2*t)),0,30); g.recta(0,450000,5*Math.log(10),450000); g.recta(5*Math.log(10),0,5*Math.log(10),450000);
    g.punto(5*Math.log(10),450000); g.texto(5*Math.log(10),450000,"t ≈ 11,5 h","etq mano","start",8,26); g.texto(30,500000,"tiende a 500 000","etq mano","end",-4,-8); g.pinta(); },
  emprende(svg){ const g = Graf(svg,{x:[0,10.5],y:[-1.2,2.6],alto:300}).ejes({px:1,py:0.5,nx:"t (años)",ny:"millones €"});
    g.recta(0,2,10.5,2,"guia"); g.curva(t=>3*t/(t+2)-1,0,10); g.punto(0,-1); g.punto(1,0); g.punto(3,0.8); g.punto(10,1.5);
    g.texto(10,1.5,"(10; 1,5)","etq","end",-8,-8); g.texto(3,0.8,"(3; 0,8)","etq","start",8,18); g.texto(10.5,2,"y = 2 (límite)","etq mano","end",-4,-8); g.pinta(); },
  acciones(svg){ const g = Graf(svg,{x:[0,6.3],y:[8,30],alto:300}).ejes({px:1,py:4,nx:"t (h)",ny:"€"});
    const v=t=>t*t*t/3-2.5*t*t+6*t+10; g.curva(v,0,6);
    [[0,10],[2,44/3],[3,14.5],[4,46/3],[6,28]].forEach(([u,w])=>g.punto(u,w));
    g.texto(0,10,"compra (0, 10)","etq mano","start",8,-8); g.texto(6,28,"venta (6, 28)","etq mano verde","end",-10,4); g.pinta(); },
  fprima(svg){ const g = Graf(svg,{x:[-3,5],y:[-5,6],alto:300}).ejes({px:1,py:1,ny:"f′"});
    g.curva(x=>x*x-2*x-3,-3,5,"r"); g.punto(-1,0); g.punto(3,0); g.texto(-2.9,5.2,"y = f′(x)","etq roja","start",14,0); g.pinta(); },
  toneladas(svg){ const g = Graf(svg,{x:[0,560],y:[-6000,12000],alto:320,margen:{i:56,d:16,a:16,b:34}}).ejes({px:100,py:2000,nx:"x (t)",ny:"€"});
    const B=x=>-0.2*x*x+110*x-5000; g.recta(0,4000,560,4000,"guia"); g.curva(B,0,550);
    [[0,-5000],[50,0],[275,10125],[500,0],[100,4000],[450,4000]].forEach(([u,v])=>g.punto(u,v));
    g.texto(275,10125,"máx. (275, 10 125)","etq","middle",0,-12); g.texto(560,4000,"B = 4000","etq mano","end",-4,-8); g.pinta(); },
  aceitunas(svg){ const g = Graf(svg,{x:[0,66],y:[-16,8],alto:300}).ejes({px:10,py:4,nx:"x (miles de kg)",ny:"miles de €"});
    const B=x=>-0.02*x*x+1.3*x-15; g.recta(0,5,66,5,"guia"); g.curva(B,0,65);
    [[0,-15],[15,0],[50,0],[32.5,6.125],[25,5],[40,5]].forEach(([u,v])=>g.punto(u,v));
    g.texto(32.5,6.125,"máx. (32,5; 6,125)","etq","middle",0,-12); g.texto(66,5,"B = 5","etq mano","end",-4,18); g.pinta(); },
  asintotas(svg){ const g = Graf(svg,{x:[-10,9],y:[-2,2],alto:320}).ejes({px:2,py:0.5});
    const f=x=>(3*x-15)/(4*x*x+4*x-120); g.recta(-6,-2,-6,2,"prohibida"); g.recta(-10,0,9,0,"guia");
    g.curva(f,-10,-6.0005,"",400); g.curva(f,-5.9995,4.999,"",400); g.curva(f,5.001,9,"",200); g.punto(5,3/44,true,6);
    g.texto(-6,2,"x = −6 (A.V.)","etq mano","start",6,16); g.texto(5,3/44,"hueco","etq mano","end",-10,-12); g.texto(-10,0,"y = 0 (A.H.)","etq mano","start",4,-10); g.pinta(); },
  parabola(svg){ const g = Graf(svg,{x:[-1.6,3.6],y:[-1,4.6],alto:300}).ejes({px:1,py:1});
    const h=x=>-x*x+2*x+3; g.area(h,-1,3); g.curva(h,-1.6,3.6); g.punto(-1,0); g.punto(3,0); g.punto(1,4); g.texto(1,1.5,"A = 32/3","etq mano","middle"); g.pinta(); },
  siembra(svg){ const g = Graf(svg,{x:[-3,3.5],y:[-2,10],alto:320}).ejes({px:1,py:2});
    const f=x=>(x-1)*(x-1), q=x=>5-2*x; let d=`M${g.X(-2)} ${g.Y(q(-2))}`;
    for(let k=0;k<=80;k++){const x=-2+4*k/80; d+=`L${g.X(x)} ${g.Y(q(x))}`;} for(let k=80;k>=0;k--){const x=-2+4*k/80; d+=`L${g.X(x)} ${g.Y(f(x))}`;}
    g.add(`<path class="area" d="${d}Z"/>`); g.curva(f,-3,3.5); g.curva(q,-3,3.5,"r"); g.punto(-2,9); g.punto(2,1);
    g.texto(-2,9,"(−2, 9)","etq","start",10,4); g.texto(2,1,"(2, 1)","etq","start",10,4); g.texto(0.5,9.3,"g = 5 − 2x","etq roja","start"); g.texto(0.5,8,"f = (x − 1)²","etq","start"); g.pinta(); },
  trozosArea(svg){ const g = Graf(svg,{x:[-5,5],y:[-1,6],alto:300}).ejes({px:1,py:1});
    const f=x=>x<=-2?10+2.5*x:(x<2?x*x+1:10-2.5*x); g.area(f,-4,4); g.curva(f,-5,5); [[-4,0],[-2,5],[2,5],[4,0]].forEach(([u,v])=>g.punto(u,v));
    g.texto(4.9,5.6,"A = 58/3","etq mano","end"); g.pinta(); },
  cubicaArea(svg){ const g = Graf(svg,{x:[-0.5,2.5],y:[-0.8,0.8],alto:280}).ejes({px:0.5,py:0.4});
    const f=x=>x*x*x-3*x*x+2*x, r=Math.sqrt(3)/3; g.curva(f,-0.5,2.5);
    [[0,0],[1,0],[2,0],[1-r,f(1-r)],[1+r,f(1+r)]].forEach(([u,v])=>g.punto(u,v)); g.texto(1,0,"inflexión","etq mano","start",8,-10); g.pinta(); },
  audiencia(svg){ const g = Graf(svg,{x:[0,63],y:[0,40],alto:300}).ejes({px:10,py:5,nx:"t (min)",ny:"índice"});
    const f=t=>-0.01*t*t+0.8*t+20; g.curva(f,0,60); g.punto(0,20); g.punto(40,36); g.punto(60,32);
    g.texto(40,36,"máx. (40, 36)","etq","middle",0,-12); g.texto(0,20,"(0, 20)","etq","start",10,18); g.texto(60,32,"(60, 32)","etq","end",-8,22); g.pinta(); },
  sep2017p(svg){ const g = Graf(svg,{x:[-4.6,1.2],y:[-6,4],alto:300}).ejes({px:1,py:1});
    const f=x=>x*x*x+6*x*x+9*x; g.curva(f,-4.6,1.2); [[-3,0],[-1,-4],[0,0],[-2,-2]].forEach(([u,v])=>g.punto(u,v));
    g.texto(-3,0,"máx. (−3, 0)","etq","middle",0,-12); g.texto(-1,-4,"mín. (−1, −4)","etq","middle",0,24); g.texto(-2,-2,"inflexión","etq mano","end",-10,4); g.pinta(); },
  dosCurvas(svg){ const g = Graf(svg,{x:[-2.6,2.6],y:[-4,7],alto:300}).ejes({px:1,py:1});
    g.curva(x=>x*x*x-3*x,-2.6,2.6); g.curva(x=>3*x*x-3,-2.6,2.6,"r");
    g.texto(2.2,4.05,"A","etq azul","end",-10,4); g.texto(-1.5,3.75,"B","etq roja","end",-10,4); g.pinta(); },
  jun2019(svg){ const g = Graf(svg,{x:[-3,2.5],y:[-3.5,5],alto:330}).ejes({px:1,py:1});
    g.curva(x=>1/(x-1),-3,0); g.curva(x=>x*x-1,0,2.5,"b"); g.punto(0,-1); g.texto(0,-1,"esquina","etq mano","start",12,22); g.pinta(); }
};

document.addEventListener("mates:listo", ()=>{
  const vigila = (el, fn) => { let w = el.getBoundingClientRect().width;
    new ResizeObserver(()=>{ const n = el.getBoundingClientRect().width; if(Math.abs(n-w) > 8){ w = n; fn(); } }).observe(el); };
  const yo = document.querySelector('script[src*="assets/v2/grafica.js"]');
  const base = yo ? yo.getAttribute("src").replace(/assets\/v2\/grafica\.js.*$/, "") : "";
  let cargaKatex = null;
  const katexListo = () => cargaKatex || (cargaKatex = new Promise(ok=>{
    if(window.katex) return ok();
    const sc = document.createElement("script"); sc.src = base + "assets/katex/katex.min.js"; sc.onload = sc.onerror = () => ok();
    document.head.appendChild(sc); }));
  const arranca = el => {
    if(el._listo) return; el._listo = true;
    katexListo().then(()=>{
      ({tipos:labTipos, coser:labCoser, lupa:labLupa, secante:labSecante, dos:labDos, tangente:labTangente, ventana:labVentana, acercate:labAcercate, capas:labCapas, doble:labDoble, familia:labFamilia, ingresos:labIngresos, area:labArea}[el.dataset.lab]||(()=>{}))(el);
      vigila(el, ()=>{ const inp = el.querySelector("input[type=range]"); if(inp) inp.dispatchEvent(new Event("input"));
        else { const s = el.querySelector(".segmentado button[aria-pressed=true]"); if(s) s.click(); } });
      el.dispatchEvent(new Event("lab:listo", {bubbles:true}));
    });
  };
  const labs = document.querySelectorAll("[data-lab]");
  if("IntersectionObserver" in window){
    const io = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ io.unobserve(e.target); arranca(e.target); } }), {rootMargin:"600px 0px"});
    labs.forEach(el=>io.observe(el));
  } else labs.forEach(arranca);
  window.arrancaLab = arranca;
  /* Los deslizadores anuncian su valor con unidades (lo que muestra su <output>) */
  const anuncia = inp => { const o = inp.parentElement && inp.parentElement.querySelector("output"); if(o) inp.setAttribute("aria-valuetext", o.textContent.trim()); };
  document.addEventListener("input", e => { if(e.target.matches && e.target.matches(".lab input[type=range]")) anuncia(e.target); });
  document.addEventListener("lab:listo", e => e.target.querySelectorAll("input[type=range]").forEach(anuncia));
  /* Gráficas de las soluciones: que ninguna etiqueta se salga ni pise a otra, y que los números del eje no queden debajo de una etiqueta ni pegados */
  const acomoda = svg => { if(!svg.closest(".hoja-graf") || svg.dataset.graf === "signo2") return;
    const vb = svg.viewBox.baseVal; if(!vb || !vb.width) return;
    const caja = t => { const b = t.getBBox(); return {t, x:b.x, y:b.y + b.height*.18, w:b.width, h:b.height*.64}; };
    const choca = (a, b, m) => a.x < b.x + b.w + m && b.x < a.x + a.w + m && a.y < b.y + b.h + m && b.y < a.y + a.h + m;
    const mueve = (c, dx, dy) => { const t = c.t; if(!t.hasAttribute("x")) return; t.setAttribute("x", +t.getAttribute("x") + dx); t.setAttribute("y", +t.getAttribute("y") + dy); c.x += dx; c.y += dy; };
    const ets = [...svg.querySelectorAll("text.etq")].filter(t => !t.hasAttribute("transform")).map(caja).filter(c => c.w);
    ets.forEach(c => { const d = c.x < vb.x + 3 ? vb.x + 3 - c.x : c.x + c.w > vb.x + vb.width - 3 ? vb.x + vb.width - 3 - c.x - c.w : 0;
      const e = c.y < vb.y + 3 ? vb.y + 3 - c.y : c.y + c.h > vb.y + vb.height - 3 ? vb.y + vb.height - 3 - c.y - c.h : 0; if(d || e) mueve(c, d, e); });
    ets.forEach((c, i) => { const mal = dy => ets.some((o, j) => j < i && choca({...c, y:c.y + dy}, o, 0)) || c.y + dy < vb.y + 3 || c.y + dy + c.h > vb.y + vb.height - 3;
      if(ets.some((o, j) => j < i && choca(c, o, 0))) for(let k = 2; k <= 34; k += 2){ if(!mal(-k)){ mueve(c, 0, -k); break; } if(!mal(k)){ mueve(c, 0, k); break; } } });
    const ms = [...svg.querySelectorAll("text.marca-eje")].map(caja).filter(c => c.w), puestas = [];
    ms.forEach(m => { if(ets.some(c => choca(m, c, 1)) || puestas.some(o => choca(m, o, 3))) m.t.setAttribute("visibility", "hidden"); else puestas.push(m); }); };
  const pintaGrafs = (raiz=document) => raiz.querySelectorAll("svg[data-graf]:not([data-pintada])").forEach(svg=>{ const f = ESTATICAS[svg.dataset.graf]; if(f){ svg.dataset.pintada = "1"; const pon = ()=>{ f(svg); acomoda(svg); }; pon(); vigila(svg, pon); if(document.fonts && document.fonts.status !== "loaded") document.fonts.ready.then(pon); } });
  window.pintaGrafs = pintaGrafs;
  pintaGrafs();
});
})();
