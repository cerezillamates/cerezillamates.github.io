/* Tablas que se construyen con un deslizador (Estadística 2.º y 3.º ESO).
   EST.desliza({datos, cab, filas, total, pasos, marcas, ini})
     datos  : lista de datos sueltos (opcional): salen como fichas encima de la tabla
     cab    : cabecera (siempre a la vista)
     filas  : celdas: "texto" (siempre a la vista) o ["texto", k] (aparece en el paso k)
     total  : fila de totales con el mismo formato (opcional)
     pasos  : pasos[k] es el bocadillo del paso k (pasos[0], lo que se ve al principio)
     marcas : marcas[k] = valor de las fichas que se resaltan en el paso k (al contar)
   EST.tablaFrec({datos | valores+ns, cols:["n","N","f","F","%"], frac, nombre, ini})
     construye la tabla de frecuencias paso a paso con sus bocadillos.
   El deslizador, los botones ◀ ▶ y «Todo» van debajo. En proyectar, la barra espaciadora también avanza. */
(function(){
if(!window.EST) window.EST = {};
const F = EST.F || ((x,d=4)=>(Math.round(x*Math.pow(10,d))/Math.pow(10,d)).toLocaleString("es-ES",{maximumFractionDigits:d}));
const celda = c => Array.isArray(c) ? c : [c, 0];

EST.desliza = function(o){
  const S = o.pasos.length - 1;
  const td = (c, tag) => { const [t, k, cls, luz] = celda(c); const l = luz && luz.length ? ` data-l=" ${luz.join(" ")} "` : "";
    return `<${tag}${l}${k?` data-k="${k}" class="dz-off${cls?" "+cls:""}"`:(cls?` class="${cls}"`:"")}>${t}</${tag}>`; };
  const claves = o.datos ? [...new Set(o.datos)] : [];
  const fichas = o.datos ? `<div class="dz-datos">${o.datos.map(d=>`<span data-x="${claves.indexOf(d)}">${typeof d==="number"?F(d):d}</span>`).join("")}</div>` : "";
  const mk = {}; if(o.marcas) for(const k in o.marcas) mk[k] = claves.indexOf(o.marcas[k]);
  const marcas = o.marcas ? ` data-m="${Object.entries(mk).map(([k,x])=>k+":"+x).join(",")}"` : "";
  const tabla = `<table class="t tfr dz-t">${o.cab?`<tr>${o.cab.map(c=>td(c,"th")).join("")}</tr>`:""}${o.filas.map(f=>`<tr>${f.map(c=>td(c,"td")).join("")}</tr>`).join("")}${o.total?`<tr class="tot">${o.total.map(c=>{ const [t,k,cl,lz]=celda(c); return td([`<b>${t}</b>`,k,cl,lz],"td"); }).join("")}</tr>`:""}</table>`;
  const msgs = `<div class="dz-msgs">${o.pasos.map((m,k)=>`<div class="boc dz-msg${k?" dz-off":""}" data-k="${k}">${m}</div>`).join("")}</div>`;
  const ctl = `<div class="dz-ctl"><button type="button" class="dz-ant" aria-label="Paso anterior">◀</button><input type="range" min="0" max="${S}" value="0" step="1" aria-label="Construir la tabla paso a paso"><button type="button" class="dz-sig" aria-label="Paso siguiente">▶</button><span class="dz-n">0 / ${S}</span><button type="button" class="dz-todo">Todo</button></div>`;
  return `<div class="desl" data-v="0"${marcas}>${fichas}<div class="dz-cuerpo">${zzEnvolver(tabla, o.zz, !!o.cab, o.fl)}${msgs}</div>${ctl}</div>`;
};
/* Zigzag para las acumuladas: de la N_i de arriba a la n_i de la fila y de ahí a la N_i (igual con f_i y F_i).
   zz: [[paso, [[fila, col, "d"|"i"], …]], …]  (fila contada sin la cabecera; "d": borde derecho, "i": izquierdo) */
function zzEnvolver(tabla, zz, conCab, fl){
  if((!zz || !zz.length) && (!fl || !fl.length)) return tabla;
  const h = conCab ? 1 : 0;
  const d = (zz||[]).map(([k, pts])=>k+":"+pts.map(([r,c,l])=>(r+h)+","+c+","+(l||"i")).join("|")).join(";");
  /* flechas con la operación: [paso, [fila, col] de donde sale, [fila, col] a donde llega, "texto"] */
  const f = (fl||[]).map(([k, a, b, t])=>[k, a[0]+h, a[1], b[0]+h, b[1], encodeURIComponent(t||"")].join(",")).join(";");
  return `<div class="zz-w" data-zz="${d}" data-fl="${f}">${tabla}<svg class="zz-svg" aria-hidden="true"></svg></div>`;
}
function zzDibujar(w){
  const t = w.querySelector("table"), svg = w.querySelector("svg"); if(!t || !svg) return;
  const R = w.getBoundingClientRect(); if(!R.width) return;
  const box = w.closest(".desl"), v = box ? +box.dataset.v : 1e9;
  svg.setAttribute("width", R.width); svg.setAttribute("height", R.height); svg.setAttribute("viewBox", `0 0 ${R.width} ${R.height}`);
  const fs = parseFloat(getComputedStyle(t).fontSize) || 16;
  let h = "";
  (w.dataset.fl||"").split(";").filter(Boolean).forEach(seg=>{
    const [k, r1, c1, r2, c2, lab] = seg.split(","); if(+k > v) return;
    const A = t.rows[+r1] && t.rows[+r1].cells[+c1], B = t.rows[+r2] && t.rows[+r2].cells[+c2]; if(!A || !B) return;
    const a = A.getBoundingClientRect(), b = B.getBoundingClientRect(), T = t.getBoundingClientRect();
    const X = x => x - R.left, Y = y => y - R.top;
    const ahora = +k === v, col = ahora ? "#c2410c" : "#f59e0b", sw = ahora ? 3 : 2.2;
    let p1, p2, q;
    const misma = Math.abs((a.left+a.right)-(b.left+b.right)) < 2, fila = Math.abs((a.top+a.bottom)-(b.top+b.bottom)) < 2;
    if(misma){ /* misma columna: flecha recta por el borde derecho de la columna */
      const x = X(a.right) - fs*.3;
      p1 = [x, Y(a.top + a.height/2)]; p2 = [x, Y(b.top + b.height/2)];
      q = [X(a.right) + fs*1.1, (p1[1]+p2[1])/2];
    } else if(fila){ /* misma fila: arco por encima, del centro de una casilla al de la otra */
      const s = b.left < a.left ? -1 : 1;
      p1 = [X(a.left + a.width/2) + s*a.width*.18, Y(a.top) + a.height*.2];
      p2 = [X(b.left + b.width/2) - s*b.width*.18, Y(b.top) + b.height*.2];
      q = [(p1[0]+p2[0])/2, Y(a.top) - a.height*.5];
    } else {
      const ca = [X(a.left + a.width/2), Y(a.top + a.height/2)], cb = [X(b.left + b.width/2), Y(b.top + b.height/2)];
      p1 = [ca[0] + (cb[0]>ca[0] ? a.width*.3 : -a.width*.3), ca[1]]; p2 = [cb[0] + (ca[0]>cb[0] ? b.width*.3 : -b.width*.3), cb[1]];
      q = [(p1[0]+p2[0])/2, Math.min(p1[1], p2[1]) - fs*.4];
    }
    const ang = Math.atan2(p2[1]-q[1], p2[0]-q[0]), al = fs*.5;
    const pa = [p2[0]-al*Math.cos(ang-.5), p2[1]-al*Math.sin(ang-.5)], pb = [p2[0]-al*Math.cos(ang+.5), p2[1]-al*Math.sin(ang+.5)];
    h += `<path d="M${p1[0].toFixed(1)},${p1[1].toFixed(1)} Q${q[0].toFixed(1)},${q[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" style="fill:none;stroke:${col};stroke-width:${sw};stroke-linecap:round"/>`
       + `<path d="M${pa[0].toFixed(1)},${pa[1].toFixed(1)} L${p2[0].toFixed(1)},${p2[1].toFixed(1)} L${pb[0].toFixed(1)},${pb[1].toFixed(1)}" style="fill:none;stroke:${col};stroke-width:${sw};stroke-linecap:round;stroke-linejoin:round"/>`
       + `<circle cx="${p1[0].toFixed(1)}" cy="${p1[1].toFixed(1)}" r="${(sw*1.1).toFixed(1)}" style="fill:${col}"/>`;
  });
  (w.dataset.zz||"").split(";").filter(Boolean).forEach(seg=>{
    const [k, lista] = seg.split(":"); if(+k > v) return;
    const pts = lista.split("|").map(p=>{ const [r,c,l] = p.split(","); const cel = t.rows[+r] && t.rows[+r].cells[+c]; if(!cel) return null;
      const b = cel.getBoundingClientRect(); const dx = Math.min(b.width*.3, fs*.9);
      return [(l==="d" ? b.right - dx*.55 : b.left + dx*.55) - R.left, b.top + b.height/2 - R.top]; }).filter(Boolean);
    if(pts.length<2) return;
    const ahora = +k === v;
    h += `<polyline points="${pts.map(p=>p.map(x=>x.toFixed(1)).join(",")).join(" ")}" style="fill:none;stroke:${ahora?"#ea580c":"#f59e0b"};stroke-width:${ahora?3.2:2.2};stroke-linejoin:round;stroke-linecap:round;opacity:${ahora?1:.75}"/>`;
    const [x,y] = pts[pts.length-1]; h += `<circle cx="${x}" cy="${y}" r="${ahora?4:3}" style="fill:${ahora?"#ea580c":"#f59e0b"}"/>`;
  });
  svg.innerHTML = h;
}
function zzTodos(raiz){ (raiz||document).querySelectorAll(".zz-w").forEach(w=>{ if(!w._ro && window.ResizeObserver){ w._ro = new ResizeObserver(()=>zzDibujar(w)); w._ro.observe(w); } zzDibujar(w); }); }
if(window.MutationObserver) new MutationObserver(ms=>{
  if(ms.some(m=>[...m.addedNodes].some(n=>n.nodeType===1 && (n.matches(".zz-w") || n.querySelector(".zz-w"))))) zzTodos();
}).observe(document.documentElement, {childList:true, subtree:true});
document.addEventListener("DOMContentLoaded", ()=>zzTodos());
/* tabla fija con zigzag (soluciones) */
EST.tablaZZ = function(cab, filas, total, zz, fl){
  const tabla = EST.tabla ? EST.tabla(cab, filas, total) : "";
  return zzEnvolver(tabla, (zz||[]).map(p=>[0,p]), true, (fl||[]).map(x=>[0].concat(x)));
};
/* Tabla de frecuencias completa con las acumuladas por zigzag: columnas x, n, N, f, F, %, % acum. (las que se pidan) */
EST.tablaAcum = function(xs, ns, o={}){
  const cols = o.cols || ["n","N","f","%","F%"], N = ns.reduce((a,b)=>a+b,0);
  const fr = ns.map(n=>Math.round(n/N*1e4)/1e4); let a = 0; const Ns = ns.map(n=>a+=n);
  let b = 0; const Fs = fr.map(f=>b=Math.round((b+f)*1e4)/1e4);
  const usaF = Math.abs(Fs[Fs.length-1]-1) < 1e-9;
  const pc = ns.map(n=>Math.round(n/N*1e4)/100); let c3 = 0; const Ps = pc.map(x=>c3 = Math.round((c3+x)*100)/100);
  const usaP = Math.abs(Ps[Ps.length-1]-100) < 1e-9;
  const cab = [o.xi||"$x_i$"].concat(cols.map(c=>({n:"$n_i$",N:"$N_i$",f:"$f_i$",F:"$F_i$","%":"%","%a":"% acum.","F%":"$F_i$ (%)"}[c])));
  const filas = xs.map((x,i)=>[typeof x==="number"?F(x):x].concat(cols.map(c=>
    c==="n"?ns[i]: c==="N"?Ns[i]: c==="f"?(o.frac?`$\\frac{${ns[i]}}{${N}} = ${F(fr[i],4)}$`:F(fr[i],4)): c==="F"?F(usaF?Fs[i]:Ns[i]/N,4): c==="%"?F(ns[i]/N*100,2)+" %": c==="F%"?F(usaP?Ps[i]:Ns[i]/N*100,2)+" %": F(Ns[i]/N*100,2)+" %")));
  const total = ["Total"].concat(cols.map(c=>c==="n"?N:c==="f"?"1":c==="%"?"100 %":""));
  const zz = [], col = c => 1 + cols.indexOf(c);
  const zig = (src, dst) => { if(cols.indexOf(dst) !== cols.indexOf(src)+1) return;
    const pts = []; xs.forEach((_,i)=>{ if(i) pts.push([i-1, col(dst), "i"]); pts.push([i, col(src), "d"]); pts.push([i, col(dst), "i"]); }); zz.push(pts); };
  zig("n","N"); if(usaF) zig("f","F"); if(usaP) zig("%","F%");
  return EST.tablaZZ(cab, filas, total, zz);
};

function poner(box, v){
  const inp = box.querySelector("input[type=range]"), S = +inp.max;
  v = Math.max(0, Math.min(S, v)); inp.value = v; box.dataset.v = v;
  box.querySelectorAll("[data-k]").forEach(e=>{
    const k = +e.dataset.k;
    if(e.classList.contains("dz-msg")){ e.classList.toggle("dz-off", k!==v); return; }
    e.classList.toggle("dz-off", k>v); e.classList.toggle("dz-ahora", k===v && v>0);
  });
  box.querySelectorAll("[data-l]").forEach(e=>e.classList.toggle("dz-luz", e.dataset.l.includes(" "+v+" ")));
  const m = box.dataset.m ? Object.fromEntries(box.dataset.m.split(",").map(t=>t.split(":"))) : null;
  if(m){
    const ya = new Set(); for(let k=1;k<v;k++) if(m[k]!=null) ya.add(String(m[k]));
    const ahora = m[v]!=null ? String(m[v]) : null;
    box.querySelectorAll(".dz-datos span").forEach(s=>{ s.classList.toggle("on", s.dataset.x===ahora); s.classList.toggle("ya", ya.has(s.dataset.x) && s.dataset.x!==ahora); });
  }
  box.querySelector(".dz-n").textContent = `${v} / ${S}`;
  box.querySelectorAll(".zz-w").forEach(zzDibujar);
  box.querySelector(".dz-ant").disabled = v===0; box.querySelector(".dz-sig").disabled = v===S;
}
EST.avanza = function(raiz){ /* barra espaciadora en proyectar: avanza el primer deslizador que no ha terminado */
  const box = [...(raiz||document).querySelectorAll(".desl")].find(b=>+b.dataset.v < +b.querySelector("input").max);
  if(!box) return false; poner(box, +box.dataset.v + 1); return true;
};
document.addEventListener("input", e=>{ const b = e.target.closest(".desl"); if(b && e.target.type==="range") poner(b, +e.target.value); });
document.addEventListener("click", e=>{
  const b = e.target.closest(".desl"); if(!b) return;
  if(e.target.closest(".dz-sig")) poner(b, +b.dataset.v + 1);
  else if(e.target.closest(".dz-ant")) poner(b, +b.dataset.v - 1);
  else if(e.target.closest(".dz-todo")) poner(b, +b.dataset.v === +b.querySelector("input").max ? 0 : 99);
  else return;
  e.stopPropagation();
});
/* que las flechas del deslizador no cambien de pantalla */
document.addEventListener("keydown", e=>{ if(e.target.closest && e.target.closest(".desl") && /Arrow|Home|End|Page/.test(e.key)) e.stopPropagation(); }, true);

/* Tabla de frecuencias paso a paso */
EST.tablaFrec = function(o){
  let valores = o.valores, ns = o.ns;
  if(o.datos && !ns){ valores = valores || [...new Set(o.datos)].sort((a,b)=>a-b); ns = valores.map(v=>o.datos.filter(d=>d===v).length); }
  const N = ns.reduce((a,b)=>a+b,0), cols = o.cols || ["n","f","%"], nom = o.nombre || "datos";
  const cabs = {n:"$n_i$", N:"$N_i$", f:"$f_i$", F:"$F_i$", "%":"%", "%a":"% acum.", "F%":"$F_i$ (%)"};
  const cab = [o.xi || "$x_i$"].concat(cols.map(c=>cabs[c]));
  const filas = valores.map(v=>[typeof v==="number"?F(v):v]), total = ["Total"];
  const pasos = [o.ini || (o.datos ? `Hay ${N} datos sin ordenar. Voy contando cuántas veces sale cada valor.` : `Las $n_i$ ya están contadas: hay ${N} datos.`)], marcas = {};
  const nuevo = (msg, m) => { pasos.push(msg); if(m!=null) marcas[pasos.length-1] = m; return pasos.length-1; };
  const vx = v => typeof v==="number" ? F(v) : `«${v}»`;
  let acc = 0; const Ns = ns.map(n=>acc+=n); const celN = [], celA = [], celf = [], zz = []; let celT = null;
  const fr = ns.map(n=>Math.round(n/N*1e4)/1e4); let ac2 = 0; const Fs = fr.map(f=>ac2 = Math.round((ac2+f)*1e4)/1e4);
  const zF = cols.indexOf("F") === cols.indexOf("f")+1 && cols.includes("f") && Math.abs(Fs[Fs.length-1]-1) < 1e-9;
  const pc = ns.map(n=>Math.round(n/N*1e4)/100); let ac3 = 0; const Ps = pc.map(x=>ac3 = Math.round((ac3+x)*100)/100);
  const celP = [];
  const luz = (c, k) => { if(c) c[3].push(k); };
  cols.forEach(c=>{
    if(c==="n"){
      if(o.datos) valores.forEach((v,i)=>{ const k = nuevo(`Cuento los ${vx(v)}: salen <b>${ns[i]}</b> veces. Es su <b>frecuencia absoluta</b> $n_i$.`, v); filas[i].push(celN[i] = [String(ns[i]), k, "", []]); });
      else valores.forEach((v,i)=>filas[i].push(celN[i] = [String(ns[i]), 0, "", []]));
      const k = nuevo(`Sumo la columna: $${ns.join(" + ")} = ${N}$. Es $N$, el total de ${nom}.`); total.push(celT = [`$N = ${N}$`, k, "", []]);
      celN.forEach(c=>c[3].push(k));
    }
    if(c==="N"){
      const zN = cols.indexOf("N") === cols.indexOf("n")+1;
      valores.forEach((v,i)=>{ const txt = (i===0 || zN) ? String(Ns[i]) : `$${Ns[i-1]} + ${ns[i]} = ${Ns[i]}$`;
        const msg = i===0 ? `$N_i$: voy sumando las $n_i$. La primera es igual: <b>${Ns[0]}</b>.`
          : i===valores.length-1 ? `Última: $${Ns[i-1]} + ${ns[i]} = ${Ns[i]}$. Sale $N$: ✓ están todos.`
          : `Sumo la $n_i$ de esta fila a la $N_i$ de arriba: $${Ns[i-1]} + ${ns[i]} = ${Ns[i]}$. Hay ${Ns[i]} ${nom} ${o.menos ? o.menos[i] : "con valor "+vx(v)+" o menos"}.`;
        const k = nuevo(msg); filas[i].push(celA[i] = [txt, k, "", []]); luz(celN[i], k); if(i) luz(celA[i-1], k);
        if(zN){ const cn = 1 + cols.indexOf("n"), cN = 1 + cols.indexOf("N"); zz.push([k, (i ? [[i-1, cN, "i"]] : []).concat([[i, cn, "d"], [i, cN, "i"]])]); } });
      total.push("");
    }
    if(c==="F%"){
      const zP = cols.indexOf("F%") === cols.indexOf("%")+1 && Math.abs(Ps[Ps.length-1]-100) < 1e-9;
      const cp = 1 + cols.indexOf("%"), cF = 1 + cols.indexOf("F%"); const celQ = [];
      valores.forEach((v,i)=>{
        const val = zP ? Ps[i] : Math.round(Ns[i]/N*1e4)/100;
        const msg = !zP ? (i===0 ? `$F_i$ en %: cada $N_i$ entre ${N}, por 100. Primera fila: ${F(val,2)} %.` : `$\\frac{${Ns[i]}}{${N}} \\cdot 100 = ${F(val,2)}$ %.`)
          : i===0 ? `$F_i$ en %: voy sumando los %, igual que la $N_i$. La primera es igual: <b>${F(val,2)} %</b>.`
          : i===valores.length-1 ? `Última: $${F(Ps[i-1],2)} + ${F(pc[i],2)} = 100$ % ✓`
          : `$${F(Ps[i-1],2)} + ${F(pc[i],2)} = ${F(val,2)}$ %: el ${F(val,2)} % de los ${nom} ${o.menos ? o.menos[i] : "tiene valor "+vx(v)+" o menos"}.`;
        const k = nuevo(msg); filas[i].push(celQ[i] = [`${F(val,2)} %`, k, "", []]); luz(celP[i], k); if(i) luz(celQ[i-1], k);
        if(zP) zz.push([k, (i ? [[i-1, cF, "i"]] : []).concat([[i, cp, "d"], [i, cF, "i"]])]); });
      total.push(""); return;
    }
    if(c==="F" && zF){
      const cf = 1 + cols.indexOf("f"), cF = 1 + cols.indexOf("F"); const celF = [];
      valores.forEach((v,i)=>{
        const msg = i===0 ? `$F_i$: voy sumando las $f_i$, igual que la $N_i$. La primera es igual: <b>${F(Fs[0],4)}</b>.`
          : i===valores.length-1 ? `Última: $${F(Fs[i-1],4)} + ${F(fr[i],4)} = 1$ ✓`
          : `$${F(Fs[i-1],4)} + ${F(fr[i],4)} = ${F(Fs[i],4)}$: la parte de ${nom} ${o.menos ? o.menos[i] : "con valor "+vx(v)+" o menos"}.`;
        const k = nuevo(msg); filas[i].push(celF[i] = [`$${F(Fs[i],4)}$`, k, "", []]); luz(celf[i], k); if(i) luz(celF[i-1], k);
        zz.push([k, (i ? [[i-1, cF, "i"]] : []).concat([[i, cf, "d"], [i, cF, "i"]])]); });
      total.push(""); return;
    }
    if(c==="f" || c==="F" || c==="%" || c==="%a"){
      const base = c==="f"||c==="%" ? ns : Ns;
      const txt = i => { const q = base[i]/N;
        if(c==="f"||c==="F") return o.frac ? `$\\frac{${base[i]}}{${N}} = ${F(q,4)}$` : `$${F(q,4)}$`;
        return `${F(q*100,2)} %`; };
      const sym = {f:"$f_i$", F:"$F_i$", "%":"%", "%a":"% acumulado"}[c];
      const m1 = c==="f" ? `$f_i$: divido cada $n_i$ entre ${N}. Primera fila: $\\frac{${ns[0]}}{${N}} = ${F(ns[0]/N,4)}$.`
        : c==="F" ? `$F_i$: divido cada $N_i$ entre ${N}. Primera fila: $\\frac{${Ns[0]}}{${N}} = ${F(Ns[0]/N,4)}$.`
        : c==="%" ? `%: multiplico cada $f_i$ por 100. Primera fila: $${F(ns[0]/N,4)} \\cdot 100 = ${F(ns[0]/N*100,2)}$ %.`
        : `% acumulado: $F_i$ por 100. Primera fila: ${F(Ns[0]/N*100,2)} %.`;
      const k1 = nuevo(m1); const c0 = [txt(0), k1, "", []]; filas[0].push(c0); if(c==="f") celf[0] = c0; if(c==="%") celP[0] = c0; luz(c==="f"||c==="%" ? celN[0] : celA[0], k1); luz(celT, k1);
      const k2 = nuevo(c==="F"||c==="%a" ? `Igual en el resto. La última es ${c==="F"?"1":"100 %"}: ✓.` : `Igual en el resto de filas.`);
      for(let i=1;i<valores.length;i++){ const ci = [txt(i), k2, "", []]; filas[i].push(ci); if(c==="f") celf[i] = ci; if(c==="%") celP[i] = ci; }
      if(c==="f"){ const k = nuevo(`Las $f_i$ suman 1: son todos los ${nom}.`); total.push(["1", k]); }
      else if(c==="%"){ const k = nuevo(`Los % suman 100.`); total.push(["100 %", k]); }
      else total.push("");
    }
  });
  if(o.fin) nuevo(o.fin);
  return EST.desliza({datos:o.datos, cab, filas, total, pasos, marcas, zz});
};
})();
(function(){ if(document.getElementById("dz-css")) return; const st = document.createElement("style"); st.id = "dz-css"; st.textContent = `
.desl{margin:.3em auto;max-width:100%}
.zz-w{position:relative;width:max-content;max-width:100%;margin:.3em auto;padding:0 2.2em}
.zz-w>table{margin:0!important}
.zz-w .tfr td,.zz-w .tfr th{padding-left:.8em!important;padding-right:.8em!important}
.pasos li:has(.zz-w),.pasos li:has(.desl),.pasos li:has(table){column-span:all}
.zz-svg{position:absolute;left:0;top:0;pointer-events:none;overflow:visible}
.dz-t td.dz-hueco{color:#be123c;font-weight:900;position:relative}
.desl[data-v="0"] .dz-t td.dz-hueco.dz-off::after{content:""}
.dz-t td.dz-hueco.dz-off::after{content:"?";position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);text-align:center;color:#be123c;visibility:visible}
.dz-datos{display:flex;flex-wrap:wrap;justify-content:center;gap:.22em;margin:0 auto .45em;max-width:44em}
.dz-datos span{min-width:1.6em;padding:.08em .3em;text-align:center;border:2px solid var(--line,#d6d3e8);border-radius:8px;font-weight:800;background:#fff;transition:all .2s}
.dz-datos span.on{border-color:#f59e0b;background:#fde68a;color:#7c2d12;transform:translateY(-.12em)}
.dz-datos span.ya{opacity:.35;text-decoration:line-through}
.dz-cuerpo{display:flex;align-items:center;justify-content:center;gap:1em;flex-wrap:wrap}
.dz-t{margin:0!important}
.dz-t .dz-off{color:transparent!important}.dz-t .dz-off *{visibility:hidden}
.dz-t td.dz-c{background:var(--rose-bg,#ffe4e6)!important;color:var(--rose,#be123c);font-weight:900}
.dz-t td.dz-c.dz-off{background:transparent!important}
.dz-t.dz-sin th{display:none}
.dz-t td.dz-luz{background:#e0f2fe!important;box-shadow:inset 0 0 0 2px #38bdf8}
.dz-t td.dz-ahora,.dz-t th.dz-ahora{background:#fde68a!important;box-shadow:inset 0 0 0 2px #f59e0b}
.dz-msgs{display:grid;width:13em;max-width:100%}
.dz-msg{grid-area:1/1;align-self:center;max-width:none!important;font-size:.95em!important;padding:.45em .65em!important;text-align:left}
.dz-msg.dz-off{visibility:hidden}
.dz-msg::after{content:"";position:absolute;top:50%;right:100%;margin-top:-.45em;border:.45em solid transparent;border-right-color:#f59e0b}
.dz-ctl{display:flex;align-items:center;justify-content:center;gap:.4em;margin-top:.5em}
.dz-ctl input{width:12em;accent-color:#1c3dc2;height:1.4em;cursor:pointer}
.dz-ctl button{font:800 .85em var(--f-b);border:2px solid #1c3dc2;background:#fff;color:#1c3dc2;border-radius:8px;padding:.15em .55em;cursor:pointer}
.dz-ctl button:disabled{opacity:.3;cursor:default}
.dz-ctl .dz-sig{background:#1c3dc2;color:#fff}
.dz-n{font-weight:800;color:var(--muted,#6b6880);font-size:.8em;min-width:3.2em;text-align:center}
@media (max-width:700px){.dz-msgs{width:100%}.dz-msg::after{display:none}}
`; document.head.appendChild(st); })();
