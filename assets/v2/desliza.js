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
  return `<div class="desl" data-v="0"${marcas}>${fichas}<div class="dz-cuerpo">${tabla}${msgs}</div>${ctl}</div>`;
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
  const cabs = {n:"$n_i$", N:"$N_i$", f:"$f_i$", F:"$F_i$", "%":"%", "%a":"% acum."};
  const cab = [o.xi || "$x_i$"].concat(cols.map(c=>cabs[c]));
  const filas = valores.map(v=>[typeof v==="number"?F(v):v]), total = ["Total"];
  const pasos = [o.ini || (o.datos ? `Hay ${N} datos sin ordenar. Voy contando cuántas veces sale cada valor.` : `Las $n_i$ ya están contadas: hay ${N} datos.`)], marcas = {};
  const nuevo = (msg, m) => { pasos.push(msg); if(m!=null) marcas[pasos.length-1] = m; return pasos.length-1; };
  const vx = v => typeof v==="number" ? F(v) : `«${v}»`;
  let acc = 0; const Ns = ns.map(n=>acc+=n); const celN = [], celA = []; let celT = null;
  const luz = (c, k) => { if(c) c[3].push(k); };
  cols.forEach(c=>{
    if(c==="n"){
      if(o.datos) valores.forEach((v,i)=>{ const k = nuevo(`Cuento los ${vx(v)}: salen <b>${ns[i]}</b> veces. Es su <b>frecuencia absoluta</b> $n_i$.`, v); filas[i].push(celN[i] = [String(ns[i]), k, "", []]); });
      else valores.forEach((v,i)=>filas[i].push(celN[i] = [String(ns[i]), 0, "", []]));
      const k = nuevo(`Sumo la columna: $${ns.join(" + ")} = ${N}$. Es $N$, el total de ${nom}.`); total.push(celT = [`$N = ${N}$`, k, "", []]);
      celN.forEach(c=>c[3].push(k));
    }
    if(c==="N"){
      valores.forEach((v,i)=>{ const txt = i===0 ? String(Ns[0]) : `$${Ns[i-1]} + ${ns[i]} = ${Ns[i]}$`;
        const msg = i===0 ? `$N_i$: voy sumando las $n_i$. La primera es igual: <b>${Ns[0]}</b>.`
          : i===valores.length-1 ? `Última: $${Ns[i-1]} + ${ns[i]} = ${Ns[i]}$. Sale $N$: ✓ están todos.`
          : `Sumo la $n_i$ de esta fila a la $N_i$ de arriba: $${Ns[i-1]} + ${ns[i]} = ${Ns[i]}$. Hay ${Ns[i]} ${nom} ${o.menos ? o.menos[i] : "con valor "+vx(v)+" o menos"}.`;
        const k = nuevo(msg); filas[i].push(celA[i] = [txt, k, "", []]); luz(celN[i], k); if(i) luz(celA[i-1], k); });
      total.push("");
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
      const k1 = nuevo(m1); filas[0].push([txt(0), k1]); luz(c==="f"||c==="%" ? celN[0] : celA[0], k1); luz(celT, k1);
      const k2 = nuevo(c==="F"||c==="%a" ? `Igual en el resto. La última es ${c==="F"?"1":"100 %"}: ✓.` : `Igual en el resto de filas.`);
      for(let i=1;i<valores.length;i++) filas[i].push([txt(i), k2]);
      if(c==="f"){ const k = nuevo(`Las $f_i$ suman 1: son todos los ${nom}.`); total.push(["1", k]); }
      else if(c==="%"){ const k = nuevo(`Los % suman 100.`); total.push(["100 %", k]); }
      else total.push("");
    }
  });
  if(o.fin) nuevo(o.fin);
  return EST.desliza({datos:o.datos, cab, filas, total, pasos, marcas});
};
})();
(function(){ if(document.getElementById("dz-css")) return; const st = document.createElement("style"); st.id = "dz-css"; st.textContent = `
.desl{margin:.3em auto;max-width:100%}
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
