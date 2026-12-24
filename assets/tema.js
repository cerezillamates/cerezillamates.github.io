/* ==========================================================================
   Motor de apuntes · modo PROYECTAR (pantallas) y modo ESTUDIAR (continuo)
   Los dos modos se construyen con el MISMO contenido (contenido/apN.js),
   así nunca se desincronizan.
   ========================================================================== */
(function(){
"use strict";
const TEMA = window.TEMA = window.TEMA || {};

/* ---------- Fórmulas: $...$ en línea, $$...$$ centradas (KaTeX) ---------- */
function tex(src, display){
  // coma decimal española sin espacio: 6,30 -> 6{,}30
  const s = src.replace(/(\d),(\d)/g, "$1{,}$2");
  try { return katex.renderToString(s, {displayMode:!!display, throwOnError:false, strict:false}); }
  catch(e){ return src; }
}
// un número y su unidad nunca se separan de línea (8 €, 25 %, 3 km…)
const NBSP = /(\d) (?=(€|%|km\/h|km|kg|cm|min|m²|m³|L\b|h\b|m\b|g\b|°|años|días|horas|meses))/g;
// los temas se escribieron con emojis de adorno: aquí se quitan (se quedan ✓ ✗ ★, los números en círculo y los que son un dato: 🧊 🟢 🟡 🔴)
const EMOJI = /(?!🧊|🟢|🟡|🔴)(?:[\u{1F000}-\u{1FAFF}]|[\u2600-\u2604\u2607-\u26FF\u2702-\u2712\u2728\u2753-\u2757\u2795-\u2797\u274C\u274E\u2B50])[\uFE0F\u{1F3FB}-\u{1F3FF}]*(?:\u200D[\u2600-\u27BF\u{1F000}-\u{1FAFF}][\uFE0F\u{1F3FB}-\u{1F3FF}]*)*[ \u00a0]?/gu;
const sinEmoji = t => String(t).replace(EMOJI, "");
TEMA.sinEmoji = sinEmoji;
function tx(html){
  if(html == null) return "";
  return sinEmoji(html).split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/).map((t,k)=>k%2 ? t : t.replace(NBSP,"$1\u00a0")).join("")
    .replace(/\$\$([\s\S]+?)\$\$/g, (_,m)=>tex(m,true))
    // el punto o la coma de después de una fórmula no pasa solo a la línea siguiente
    .replace(/\$([^$\n]+?)\$([.,;:)?]?)/g, (_,m,p)=> p ? `<span class="nw">${tex(m,false)}${p}</span>` : tex(m,false));
}
TEMA.tx = tx;

/* ---------- Bloques ---------- */
const CAJAS = {def:"Definición", prop:"Propiedad", aviso:"Cuidado", nota:"Fíjate", resumen:"Resumen", truco:"Truco"};
/* Iconos de línea (heredan el color del botón) */
const ICO = {ant:"M15 5l-7 7 7 7", sig:"M9 5l7 7-7 7", x:"M6 6l12 12M18 6L6 18", full:"M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5", menu:"M4 7h16M4 12h16M4 17h10",
  lapiz:"M4 20l1-4L16 5l3 3L8 19l-4 1zM14 7l3 3", voz:"M4 10v4h4l5 4V6L8 10H4zM16 9.5a3.5 3.5 0 010 5M18.5 7a7 7 0 010 10", play:"M8 5l11 7-11 7z", pausa:"M8 5v14M16 5v14", otra:"M5 12a7 7 0 107-7H7M10 2L7 5l3 3",
  ficha:"M4 6h16v13H4zM4 10h16M8 14h8", arriba:"M12 19V5M6 11l6-6 6 6", menos:"M6 12h12", mas:"M6 12h12M12 6v12"};
const ic = k => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICO[k]}"/></svg>`;
function bloque(b, modo){
  if(typeof b === "string") return `<p>${tx(b)}</p>`;
  if(b.estudio) return modo==="estudiar" ? b.estudio.map(x=>bloque(x,modo)).join("") : "";
  if(b.proy)    return modo==="proyectar" ? b.proy.map(x=>bloque(x,modo)).join("") : "";
  if(b.p)       return `<p>${tx(b.p)}</p>`;
  if(b.html)    return tx(b.html);
  if(b.formula) return `<div class="b-formula">${tex(b.formula,true)}</div>`;
  if(b.lista)   return `<ul class="lista">${b.lista.map(l=>`<li>${tx(l)}</li>`).join("")}</ul>`;
  if(b.cols)    return `<div class="cols${b.cols2?" cols-32":""}">${b.cols.map(c=>`<div>${[].concat(c).map(x=>bloque(x,modo)).join("")}</div>`).join("")}</div>`;
  if(b.ej)      return ejemplo(b.ej, modo);
  if(b.ficha)   return fichaHTML(b.ficha);
  if(b.comp)    return modo==="estudiar" ? comprueba(b.comp) : "";
  for(const k in CAJAS){
    if(b[k] !== undefined){
      const cuerpo = [].concat(b[k]).map(x=>bloque(x,modo)).join("");
      return `<div class="b-${k}"><span class="etq">${tx(b.etq||CAJAS[k])}</span><div class="b-c">${cuerpo}</div></div>`;
    }
  }
  return "";
}
function ejemplo(e, modo){
  const pasos = pasosHTML(e.pasos, false);
  return `<div class="b-ej"><span class="etq">${e.etq?tx(e.etq):"Ejemplo"}</span><div class="b-c">
    ${e.enun ? enunciado(e.enun, modo==="proyectar" && !e.sinMarca, "enun", "") : ""}
    ${pasos?`<ol class="pasos${lineal(e)}">${pasos}</ol>`:""}
    ${resultado(e, "")}
    ${modo==="estudiar" && e.clave ? claveHTML(tx(e.clave), false) : ""}</div></div>`;
}
// el resultado; si es solo la fórmula con la que acaba el último paso, no se repite
function resultado(e, oculto){
  if(!e.res) return "";
  const u = String(pT((e.pasos||[]).slice(-1)[0]) || ""), f = e.res.match(/^\$([^$]+)\$$/);
  if(f && u.endsWith(f[1]+"$")) return "";
  return `<div class="res paso${oculto}">${tx(cortarFlechas(e.res))}</div>`;
}
/* ---------- Ficha de resumen (fichas.js de cada tema): mapa con la pregunta, las ramas, los pasos y el aviso.
   {t:título, ini:pregunta, r:[[cabecera, texto], …], p:[pasos], ojo:aviso, svg:dibujo, dos:ramas en dos filas} ---------- */
function fichaHTML(f){
  const r = f.r || [], n = r.length;
  return `<div class="ficha"><div class="fi-t">${tx(f.t)}</div><div class="fi-c">
    ${f.ini ? `<div class="fi-ini"><span>${tx(f.ini)}</span></div>` : ""}
    ${n ? `<div class="fi-r${f.dos?" dos":f.ini?" con":""}">${r.map(x=>`<div class="fi-k"><b>${tx(x[0])}</b><div>${tx(x[1])}</div></div>`).join("")}</div>` : ""}
    ${f.svg || ""}
    ${f.p ? `<ol class="fi-p">${f.p.map(x=>`<li><span>${tx(x)}</span></li>`).join("")}</ol>` : ""}
    ${f.ojo ? `<div class="fi-o">${tx(f.ojo)}</div>` : ""}</div></div>`;
}
// Las fichas van al final de la explicación, justo antes de los ejercicios de clase, y sustituyen al antiguo resumen
function ponerFichas(ap){
  const T = window.FICHAS || {};
  // El repaso para el control lleva las fichas de todos los apartados, en orden
  const F = ap.num==="R" && !T.R ? [].concat(...Object.keys(T).sort((a,b)=>a-b).map(k=>T[k])) : [].concat(T[ap.num] || []), C = (window.CLAVES||{})[ap.num] || [];
  (ap.clase||[]).forEach((e,k)=>{ if(C[k]) e.clave = C[k]; });
  ap.fichas = F;
  if(!F.length) return;
  const comp = [];
  ap.laminas = ap.laminas.filter(l=>{
    if(l.portada || !/Resumen/.test(l.titulo||"")) return true;
    l.cuerpo.forEach(b=>{ if(b && (b.estudio || b.comp)) comp.push(b); });
    return false;
  });
  F.forEach((f,k)=>ap.laminas.push({titulo: ap.num==="R" ? "Ficha: "+f.t : F.length>1 ? `Ficha de resumen ${k+1} de ${F.length}` : "Ficha de resumen", esFicha:true, cuerpo:[{ficha:f}].concat(k===F.length-1 ? comp : [])}));
}
function verFichas(ap){
  if(document.querySelector(".fi-velo")) return;
  const v = document.createElement("div"); v.className = "fi-velo"; v.setAttribute("role","dialog"); v.setAttribute("aria-label","Ficha de resumen");
  v.innerHTML = `<button class="pb ico fi-x" type="button" aria-label="Cerrar la ficha">${ic("x")}</button><div class="fi-l">${ap.fichas.map(fichaHTML).join("")}</div>`;
  const fuera = ()=>{ v.remove(); document.removeEventListener("keydown", tecla, true); };
  const tecla = e=>{ e.stopPropagation(); if(e.key==="Escape" || e.key==="r" || e.key==="R"){ e.preventDefault(); fuera(); } };
  v.addEventListener("click", e=>{ if(e.target===v || e.target.closest(".fi-x") || e.target.classList.contains("fi-l")) fuera(); });
  document.addEventListener("keydown", tecla, true);
  document.body.appendChild(v); v.querySelector(".fi-x").focus();
}
const lineal = e => (e.lineal !== undefined ? e.lineal : TEMA.info.lineal) ? " lineal" : "";
const esc = t => String(t).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const pT = p => (p && typeof p==="object") ? p.t : p;
// El enunciado: si tiene datos o pregunta que señalar, el primer paso los marca
function enunciado(t, marcado, cls, oculto){
  const m = marcado ? marcar(t) : t;
  return m !== t ? `<div class="${cls} paso marca${oculto}">${tx(m)}</div>` : `<div class="${cls}">${tx(t)}</div>`;
}

/* ---------- La profe: una sola vez por ejercicio, al terminar, y solo dice lo importante.
   En los ejercicios es el campo «clave»; en la explicación, la clave de la pantalla o sus «Fíjate», trucos y avisos. ---------- */
function claveHTML(html, paso){
  return `<div class="clave${paso?" paso":""}"><img src="${AVATAR}" alt="" width="44" height="44"><div><b>Lo importante</b><div class="clave-t">${html}</div></div>${"speechSynthesis" in window ? `<button class="clave-voz" type="button" aria-label="Escuchar" title="Escuchar">${ic("voz")}</button>` : ""}</div>`;
}

// Una fórmula no se parte nunca en dos filas: las cadenas «… ⇒ … ⇒ …» se escriben una debajo de otra, empezando por ⇒.
function cortarFlechas(t){
  const FLECHA = /(?:\s|\\[;,!:]|\\q?quad)*\\(?:Rightarrow|Longrightarrow|to|rightarrow|longrightarrow)(?:\s|\\[;,!:]|\\q?quad)*/;
  const ENT = '<br><span class="entonces">⇒</span> ';
  let s = String(t==null?"":t)
    // 1) dentro de una fórmula: cada ⇒ (o →) empieza una fila nueva
    .replace(/\$([^$]+?)\$/g, (m, f)=>{
      const trozos = f.split(FLECHA);
      return trozos.length < 2 ? m : trozos.map((x,k)=>(k ? ENT : "") + "$" + x.trim() + "$").join("");
    })
    // 2) entre dos fórmulas: «$…$ → $…$» o «$…$ ⇒ $…$» también en filas
    .replace(/\$\s*(?:→|⟶|⇒|=>)\s*\$/g, "$" + ENT + "$")
    // 3) «$…$. En cruz: $…$», «$…$ · $…$», «$…$; …»: cada operación en su fila
    .replace(/\$\s*(?:[.;]|·|&nbsp;·&nbsp;)\s+(?=[^$<]{0,40}\$)/g, "$<br>");
  return s;
}
TEMA.cortarFlechas = cortarFlechas;
function pasosHTML(pasos, ocultar){
  return (pasos||[]).map(p=>`<li class="paso${ocultar?" oculto":""}"><span>${tx(cortarFlechas(pT(p)))}</span></li>`).join("");
}
TEMA.pasosHTML = pasosHTML;
// Enunciado: datos en azul, datos de la pregunta en verde y la pregunta subrayada (se ve al pulsar el primer paso)
const NO_UNI = /^(de|del|y|e|en|a|al|con|por|para|que|es|son|se|lo|la|el|los|las|un|una|o|u|más|menos|veces|cada|si|le|les|su|sus|ha|han|hay)$/i;
const NUM = /(\d+(?:[.,]\d+)*(?:[  ]\d{3})*)((?:[  ]?(?:%|€|°|º))|(?:[  ][a-záéíóúñü²³\/]+))?/gi;
function marcar(s){
  let enQ = false;
  const marcaNum = t => t.replace(NUM, (m, n, u)=>{
    let resto = "";
    if(u && /^[  ][a-z]/i.test(u) && NO_UNI.test(u.trim())){ resto = u; u = ""; }
    return `<span class="${enQ?"dato-p":"dato"}">${n}${u||""}</span>${resto}`;
  });
  return String(s).split(/(<svg[\s\S]*?<\/svg>|\$\$[\s\S]+?\$\$|\$[^$\n]+?\$|<[^>]+>)/).map((t,k)=>{
    if(k%2) return t;
    let out = enQ ? '<span class="preg">' : "";
    t.split(/(¿|\?)/).forEach(part=>{
      if(part==="¿"){ if(!enQ){ enQ = true; out += '<span class="preg">'; } out += "¿"; }
      else if(part==="?"){ out += "?"; if(enQ){ out += "</span>"; enQ = false; } }
      else out += marcaNum(part);
    });
    if(enQ) out += "</span>";
    return out;
  }).join("");
}
TEMA.marcar = marcar;

/* ---------- Cuadro de la compuesta: un arco de cada magnitud hasta la de la x, con D o I ---------- */
function prepArcos(root, comoPaso){
  root.querySelectorAll("table.cmp").forEach(t=>{
    if(t.parentNode.classList.contains("arcos-w")) return;
    const fila = t.querySelector("tr.rel");
    const rel = t.dataset.rel ? t.dataset.rel.split(",") : fila ? [...fila.querySelectorAll("span")].map(x=>x.textContent.trim()[0]).filter(x=>x==="D"||x==="I") : [];
    if(fila) fila.remove();
    if(!rel.length) return;
    const w = document.createElement("div"); w.className = "arcos-w"; w.dataset.rel = rel.join(",");
    w.style.paddingTop = (1.25 + 0.9*(rel.length-1)) + "em";
    t.parentNode.insertBefore(w, t); w.appendChild(t);
    const sv = document.createElementNS("http://www.w3.org/2000/svg","svg");
    sv.setAttribute("class", "arcos" + (comoPaso ? " paso" : ""));
    w.insertBefore(sv, t);
  });
  dibujaArcos(root);
}
function dibujaArcos(root){
  (root||document).querySelectorAll(".arcos-w").forEach(w=>{
    const sv = w.querySelector("svg.arcos"), t = w.querySelector("table"); if(!sv||!t) return;
    const ths = [...t.querySelectorAll("tr:first-child th")]; if(ths.length<2) return;
    const rel = w.dataset.rel.split(","), W = w.getBoundingClientRect(), em = parseFloat(getComputedStyle(w).fontSize);
    const cx = th => { const r = th.getBoundingClientRect(); return {x:r.left - W.left + r.width/2, w:r.width}; };
    const y0 = t.getBoundingClientRect().top - W.top + 2, X = cx(ths[ths.length-1]), n = rel.length;
    sv.setAttribute("width", W.width); sv.setAttribute("height", W.height); sv.setAttribute("viewBox", `0 0 ${W.width} ${W.height}`);
    let h = "";
    rel.forEach((r,j)=>{
      const d = n - j, s = cx(ths[j]).x, e = X.x - X.w*0.28 + (n>1 ? X.w*0.56*(d-1)/(n-1) : X.w*0.28);
      const alto = em*(0.75 + 0.9*(d-1)), c = r==="I" ? "#e11d48" : "#16a34a", my = y0 - alto, mx = (s+e)/2;
      h += `<path d="M${s},${y0} C${s},${y0-alto*1.33} ${e},${y0-alto*1.33} ${e},${y0-3}" fill="none" stroke="${c}" stroke-width="${em*0.13}" stroke-linecap="round"/>
        <path d="M${e-em*0.28},${y0-em*0.42} L${e},${y0-2} L${e+em*0.28},${y0-em*0.42}" fill="none" stroke="${c}" stroke-width="${em*0.13}" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="${mx}" cy="${my}" r="${em*0.48}" fill="${c}"/><text x="${mx}" y="${my+em*0.2}" text-anchor="middle" font-size="${em*0.62}" font-weight="900" fill="#fff" font-family="Atkinson Hyperlegible Next,system-ui,sans-serif">${r}</text>`;
    });
    sv.innerHTML = h;
  });
}
if(window.ResizeObserver){ const ro = new ResizeObserver(()=>dibujaArcos()); window.addEventListener("load", ()=>ro.observe(document.body)); }

/* ---------- Ejercicios «Compruébalo» (solo en modo estudiar) ---------- */
let nComp = 0;
function comprueba(c){
  const id = "c" + (++nComp);
  TEMA._comp = TEMA._comp || {}; TEMA._comp[id] = c;
  const entrada = c.opciones
    ? `<div class="fila opc">${c.opciones.map((o,i)=>`<button type="button" data-c="${id}" data-i="${i}">${tx(o)}</button>`).join("")}</div>`
    : `<div class="fila"><input inputmode="decimal" id="${id}-in" aria-label="Tu respuesta" placeholder="Tu respuesta">${c.unidad?`<span>${tx(c.unidad)}</span>`:""}
        <button class="btn" type="button" data-c="${id}">Comprobar</button></div>`;
  return `<div class="comp"><div class="q">Compruébalo · ${tx(c.q)}</div>${entrada}<div class="fb" id="${id}-fb"></div></div>`;
}
function num(s){ return parseFloat(String(s).replace(/\s/g,"").replace(",", ".")); }
document.addEventListener("click", ev=>{
  const b = ev.target.closest("[data-c]"); if(!b) return;
  const c = TEMA._comp[b.dataset.c], fb = document.getElementById(b.dataset.c+"-fb");
  let ok;
  if(c.opciones){ ok = (+b.dataset.i === c.ok); }
  else {
    const v = num(document.getElementById(b.dataset.c+"-in").value);
    if(isNaN(v)){ fb.className="fb mal"; fb.innerHTML="Escribe un número (puedes usar coma decimal)."; return; }
    ok = [].concat(c.sol).some(s=>Math.abs(v - s) <= ((c.tol != null ? c.tol : 0.005)));
  }
  TEMA._res = TEMA._res || {};
  if(TEMA._res[b.dataset.c] === undefined){ TEMA._res[b.dataset.c] = ok; if(TEMA.marcador) TEMA.marcador(); }
  fb.className = "fb " + (ok ? "ok" : "mal");
  fb.innerHTML = (ok ? "<b>Bien.</b> " : "<b>Todavía no.</b> ") + tx(ok ? c.explic : (c.pista || c.explic));
});


/* ---------- Al proyectar, los «Fíjate», trucos y avisos salen de la pantalla y los dice la profe al terminar ---------- */
const NOTAS = ["nota","truco","aviso"];
function esNota(b){ return b && typeof b === "object" && NOTAS.some(k=>b[k]!==undefined) && !b.formula; }
function separar(cuerpo){
  const main = [], notas = [];
  (cuerpo||[]).forEach(b=>{
    if(esNota(b)){ notas.push(b); return; }
    if(b && b.cols){
      const cols = b.cols.map(c=>[].concat(c).filter(x=>{ if(esNota(x)){ notas.push(x); return false; } return true; })).filter(c=>c.length);
      if(cols.length===1) cols[0].forEach(x=>main.push(x));
      else if(cols.length) main.push(Object.assign({}, b, {cols}));
      return;
    }
    main.push(b);
  });
  return main.length ? {main, notas} : {main: cuerpo, notas: []};
}
// texto para leer en voz alta (sin HTML y con las fórmulas en palabras)
function aVoz(t){
  return String(t)
    .replace(/<[^>]+>/g," ")
    .replace(/\$([^$]+)\$/g,(_,m)=>" "+m
      .replace(/C_\{\\text\{final\}\}/g,"ce final").replace(/C_\{\\text\{inicial\}\}/g,"ce inicial").replace(/I_\{\\text\{variaci[oó]n\}\}/g,"i de variación").replace(/C_F/g,"ce final").replace(/C_I/g,"ce inicial").replace(/I_V/g,"i de variación")
      .replace(/\\[dt]?frac\{([^}]*)\}\{([^}]*)\}/g,"$1 entre $2")
      .replace(/\\cdot|\\times/g," por ").replace(/\\approx/g," aproximadamente ").replace(/\\,|\;|\\quad|\\qquad/g," ")
      .replace(/\\text\{([^}]*)\}/g,"$1").replace(/\\overline\{([^}]*)\}/g,"$1 periódico")
      .replace(/\\%/g," por ciento").replace(/[{}\\]/g," ")
      .replace(/:/g," entre ").replace(/=/g," igual a ").replace(/−|-(?=\s*\d)/g," menos ")+" ")
    .replace(/(\d)\s*%/g,"$1 por ciento").replace(/×/g," por ").replace(/→/g,", ").replace(/✓/g," ")
    .replace(/&[a-z]+;/g," ").replace(/\s+/g," ").trim();
}
let VOZ = null;
function hablar(t){
  if(!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(t);
  u.lang = "es-ES"; u.rate = 0.95;
  const vs = speechSynthesis.getVoices();
  VOZ = VOZ || vs.find(v=>/es-ES/i.test(v.lang) && /female|mujer|m[oó]nica|helena|elvira|lucia|paulina|google/i.test(v.name)) || vs.find(v=>/^es/i.test(v.lang));
  if(VOZ) u.voice = VOZ;
  speechSynthesis.speak(u);
}
if("speechSynthesis" in window && speechSynthesis.addEventListener) speechSynthesis.addEventListener("voiceschanged", ()=>{ VOZ = null; });
// Junta la clave de una pantalla: la suya, la de su ejemplo o sus notas
function claveDe(l, notas){
  const ej = l.cuerpo.flatMap(b=>b.cols ? b.cols.flat() : [b]).map(b=>b.ej && b.ej.clave).filter(Boolean);
  const T = l.clave ? [].concat(l.clave) : ej.length ? ej : null;
  if(T) return T.map(t=>`<p>${tx(t)}</p>`).join("");
  return notas.map(b=>{ for(const k of NOTAS) if(b[k]!==undefined) return [].concat(b[k]).map(x=>bloque(x,"proyectar")).join(""); return ""; }).join("");
}
// El altavoz lee la frase solo si se pulsa
document.addEventListener("click", ev=>{
  const b = ev.target.closest(".clave-voz"); if(!b) return;
  if(speechSynthesis.speaking){ speechSynthesis.cancel(); return; }
  const c = b.parentNode.querySelector(".clave-t").cloneNode(true);
  c.querySelectorAll(".katex").forEach(k=>{ const a = k.querySelector("annotation"); k.textContent = a ? "$"+a.textContent+"$" : ""; });
  hablar(aVoz(c.textContent));
});
const callar = () => { if("speechSynthesis" in window) speechSynthesis.cancel(); };
const AVATAR = (window.TEMA_AVATAR || (document.querySelector('script[src*="tema.js"]')||{src:""}).src.replace(/tema\.js.*$/,"avatar.svg"));

/* ---------- Carga de un apartado ---------- */
const qs = new URLSearchParams(location.search);
// el apartado puede tener subapartados: ap=5.1, 5.2… (si se pide ap=5 y existe 5.1, se va al 5.1)
let AP = (qs.get("ap") || "1").replace(/[^0-9.]/g, "") || "1";
(function(){ const L = (TEMA.info && TEMA.info.apartados) || [];
  if(!L.some(a=>String(a.num)===AP) && L.some(a=>String(a.num)===AP+".1")) AP = AP + ".1"; })();
const MODO = ["proyectar","estudiar","clase","casa","sesion"].includes(qs.get("modo")) ? qs.get("modo") : (window.PAGINA || "estudiar");
TEMA.registrar = function(ap){ TEMA.ap = ap; ponerFichas(ap); arrancar(); };
function cargar(){
  const s = document.createElement("script");
  s.src = `contenido/ap${AP}.js?v=${(document.querySelector('script[src*="tema.js"]')||{src:""}).src.split("v=")[1]||""}`;
  s.onerror = ()=>{ document.body.innerHTML = `<div class="wrap"><p>Este apartado todavía no está disponible.</p><p><a href="./">← Volver al tema</a></p></div>`; };
  document.head.appendChild(s);
}
function url(modo, extra){
  if(modo==="clase") return `clase.html?ap=${AP}`;
  if(modo==="casa")  return `tareas.html?ap=${AP}`;
  return `apuntes.html?ap=${AP}&modo=${modo}${extra||""}`;
}
TEMA.url = url;
/* Despeje paso a paso, con letras: filas alternas [fórmula TeX, "lo que hago", fórmula TeX, …].
   Cada fórmula en su fila y, entre medias, una flecha hacia abajo con palabras. */
window.despeje = function(filas){
  return `<div class="despeje">${filas.map((f,k)=> k%2
    ? `<div class="dsp-a"><i>⬇</i><span>${f}</span></div>`
    : `<div class="dsp-f${k===filas.length-1?" fin":""}">$${f}$</div>`).join("")}</div>`;
};
/* Porcentajes encadenados: diagrama de flechas curvas. Arriba ➡ multiplico por el índice; abajo ⬅ divido entre el índice.
   curvas(['200 €','220 €','165 €'], [{up:true,pct:'+10 %',idx:'1,10'},{up:false,pct:'−25 %',idx:'0,75'}], {total:'…', dir:'F'|'B', subs:[…]}) */
/* Diagrama de flechas curvas: hacia delante × índice, hacia atrás : índice */
window.curvas = function(vals, steps, o){
  o = o || {};
  const id = o.id || ('cv' + Math.random().toString(36).slice(2,7));
  const n = vals.length, BW = 136, GAP = 64, PAD = 16, BH = 58;
  const W = PAD*2 + n*BW + (n-1)*GAP;
  const yT = 104, yB = yT + BH;              // parte de arriba y de abajo de las cajas
  const soloF = o.solo === 'F';               // solo hacia delante (2.º ESO): sin flechas de abajo
  const H0 = soloF ? yB + 22 : yB + 110;      // alto sin fila de total
  const fwOp = o.dir === 'B' ? 0.28 : 1, bkOp = o.dir === 'F' ? 0.28 : 1;
  const cx = i => PAD + BW/2 + i*(BW+GAP);
  const t = (x, y, s, size, w, fill, extra) =>
    `<text x="${x}" y="${y}" font-size="${size}" font-weight="${w}" text-anchor="middle" style="fill:${fill}"${extra||''}>${s}</text>`;
  const head = (x, y, ux, uy, c) => { const L = Math.hypot(ux, uy); ux /= L; uy /= L;
    const p = (a, b) => `${(x + a).toFixed(1)},${(y + b).toFixed(1)}`;
    return `<polygon points="${p(0,0)} ${p(-13*ux + 6*uy, -13*uy - 6*ux)} ${p(-13*ux - 6*uy, -13*uy + 6*ux)}" style="fill:${c}"/>`; };
  let g = '';
  vals.forEach((v, i) => {
    const x = cx(i) - BW/2, first = i === 0, last = i === n-1;
    const fill = first ? 'var(--ind-bg)' : 'var(--card)';
    g += `<rect x="${x}" y="${yT}" width="${BW}" height="${BH}" rx="14" style="fill:${fill};stroke:${last && n>1 ? 'var(--ink)' : 'var(--line)'};stroke-width:${last && n>1 ? 3 : 2.5}"/>`;
    g += t(cx(i), yT + 30, v, 20, 800, 'var(--ink)');
    const sub = (o.subs && o.subs[i] != null) ? o.subs[i] : (first ? 'inicial' : last ? 'final' : '');
    if (sub) g += t(cx(i), yT + 49, sub, 12, 700, 'var(--muted)');
  });
  steps.forEach((s, i) => {
    const a = cx(i) + 30, b = cx(i+1) - 30, m = (a + b) / 2;
    const col = s.up ? 'var(--ok)' : 'var(--rose)';
    // hacia delante (arriba): multiplico
    g += `<g style="opacity:${fwOp}"><path d="M${a} ${yT-4} Q${m} ${yT-92} ${b} ${yT-4}" style="fill:none;stroke:var(--sky);stroke-width:3.2"/>` + head(b, yT-4, b - m, 88, 'var(--sky)');
    g += t(m, 24, s.pct, 16, 800, col) + t(m, 46, s.op || ('× ' + s.idx), 18, 800, s.op ? col : 'var(--sky)') + '</g>';
    // hacia atrás (abajo): divido
    if (!soloF) g += `<g style="opacity:${bkOp}"><path d="M${b} ${yB+4} Q${m} ${yB+92} ${a} ${yB+4}" style="fill:none;stroke:var(--amb);stroke-width:3.2;stroke-dasharray:9 6"/>` + head(a, yB+4, a - m, -88, 'var(--amb)');
    if (!soloF) g += t(m, yB + 72, ': ' + s.idx, 18, 800, 'var(--amb)') + t(m, yB + 93, '(' + s.pct + ')', 13, 700, col) + '</g>';
  });
  let H = H0;
  if (o.total) {
    const bw = Math.min(W - 40, 470);
    g += `<rect x="${(W-bw)/2}" y="${H0+2}" width="${bw}" height="44" rx="12" style="fill:var(--amb-bg);stroke:var(--amb-hi);stroke-width:2.5"/>`;
    g += t(W/2, H0 + 30, o.total, 15, 800, 'var(--ink)');
    H += 54;
  }
  // leyenda (dos líneas)
  if (o.leyenda !== false) g += t(W/2, H + 10, o.leyenda || '➜ hacia delante: multiplico por el índice', 13, 800, 'var(--sky)');
  if (!soloF) g += t(W/2, H + 28, '⟵ hacia atrás: divido entre el índice', 13, 800, 'var(--amb)');
  H += soloF ? 22 : 40;
  const minW = Math.max(W, 340);
  return `<svg class="fig cv" viewBox="${(W-minW)/2} 0 ${minW} ${H}" role="img" aria-label="${o.label || 'Diagrama de porcentajes encadenados con flechas'}" style="width:100%;max-width:${(minW/17).toFixed(1)}em;height:auto;display:block;margin:.3em auto;font-family:var(--f-b)">${g}</svg>`;
};
function siguienteAp(){ const L = TEMA.info.apartados||[], i = L.findIndex(a=>String(a.num)===AP); const s = i>=0 ? L[i+1] : null; return s && s.listo ? s : null; }

/* Mayor tamaño de letra con el que la pantalla cabe sin scroll. Si los pasos en una sola columna
   obligan a una letra pequeña, se reparten en dos: la figura o la tabla a la derecha, o la segunda mitad. */
function tamLetra(z, lam, max){
  const alto = z.clientHeight - parseFloat(getComputedStyle(z).paddingTop) - 12;
  const cabe = f => { lam.style.fontSize = f+"px"; return lam.offsetHeight <= alto && z.scrollWidth <= z.clientWidth + 1; };
  const mejor = () => {
    if(cabe(max)) return max;
    let lo = Math.min(max, 15), hi = max;   // más pequeña no se lee: entonces se baja con el dedo
    for(let k=0;k<14;k++){ const m=(lo+hi)/2; cabe(m) ? lo=m : hi=m; }
    return lo;
  };
  const ol = lam.querySelector(".pasos.lineal"), li = ol ? [...ol.children] : [];
  if(ol){ ol.classList.remove("en-dos","con-fig","fig-izq"); li.forEach(x=>x.classList.remove("p-fig")); }
  const suelta = () => lam.querySelectorAll("[data-enc]").forEach(k=>{ k.style.fontSize = ""; delete k.dataset.enc; });
  lam.querySelectorAll(".pasos.una").forEach(x=>x.classList.remove("una")); suelta();
  let f = mejor();
  if(li.length > 2 && z.clientWidth >= 900 && f < max*.7){
    const svg = li.filter(x=>[...x.querySelectorAll("svg")].some(s=>!s.closest(".katex"))), fig = svg.length ? svg : li.filter(x=>x.querySelector("table"));
    const poner = q => { ol.classList.toggle("en-dos",q); ol.classList.toggle("con-fig",q && fig.length===1); if(fig.length===1){ fig[0].classList.toggle("p-fig",q); ol.classList.toggle("fig-izq",q && fig[0]===li[0]); } };
    ol.style.setProperty("--filas", li.length);
    poner(true);
    const g = mejor();
    if(g > f*1.1) f = g; else poner(false);
  }
  cabe(f);
  encogeFormulas(lam);
  // si en dos columnas una fórmula queda muy pequeña, mejor una sola columna
  const dos = lam.querySelector(".pasos:not(.lineal):not(.una)");
  if(dos && z.clientWidth >= 900 && [...dos.querySelectorAll("[data-enc]")].some(k=>k.dataset.enc < .7)){ dos.classList.add("una"); suelta(); cabe(mejor()); encogeFormulas(lam); }
}
/* Una fórmula más ancha que su hueco (móvil) no se parte ni se corta: se hace un poco más pequeña */
function encogeFormulas(raiz){
  const K = [...raiz.querySelectorAll(".katex")].filter(k=>!k.closest(".ficha,svg"));
  K.forEach(k=>{ if(k.dataset.enc){ k.style.fontSize = ""; delete k.dataset.enc; } });
  const tope = Math.min(raiz.getBoundingClientRect().right, document.documentElement.clientWidth) + (raiz === document.body ? -12 : 1);
  K.map(k=>{ const r = k.getBoundingClientRect(), li = k.closest(".pasos li"), t = li ? Math.min(tope, li.getBoundingClientRect().right + 1) : tope; return [k, r.width, t - r.left, r.right > t]; })
   .filter(([,w,,sobra])=>w>0 && sobra)
   .forEach(([k,w,hueco])=>{ const q = Math.max(.5, hueco*.95/w); k.dataset.enc = q; k.style.fontSize = q * parseFloat(getComputedStyle(k).fontSize) + "px"; });
}
/* Encaja el contenido en la pantalla sin scroll: ajusta el tamaño de letra */
function encajar(z, lam){
  const grande = lam.querySelector(".todos.grande");
  const max = grande ? Math.min(66, Math.max(20, z.clientHeight/12, z.clientWidth/26)) : Math.min(56, Math.max(18, z.clientHeight/17, z.clientWidth/40));
  tamLetra(z, lam, max);
  dibujaArcos(lam);
}


// pantalla completa compatible con navegadores antiguos (pizarras digitales)
function pantallaCompleta(){
  const d = document, e = d.documentElement;
  const dentro = d.fullscreenElement || d.webkitFullscreenElement || d.msFullscreenElement;
  try {
    if(dentro){ (d.exitFullscreen || d.webkitExitFullscreen || d.msExitFullscreen).call(d); }
    else { const r = (e.requestFullscreen || e.webkitRequestFullscreen || e.msRequestFullscreen).call(e); if(r && r.catch) r.catch(()=>{}); }
  } catch(err){ avisoPantalla(); }
  if(!(e.requestFullscreen || e.webkitRequestFullscreen || e.msRequestFullscreen)) avisoPantalla();
}
function avisoPantalla(){
  const ios = /iPhone|iPod/.test(navigator.userAgent);
  const t = ios
    ? "En el iPhone ningún navegador (ni Safari ni Chrome) permite la pantalla completa en una web. Para verla sin barras: botón Compartir ⬆️ → «Añadir a pantalla de inicio» y abre la web desde ese icono. También ayuda girar el móvil."
    : "Este navegador no permite la pantalla completa. Prueba con la tecla F11 o con otro navegador.";
  let a = document.getElementById("aviso-pc");
  if(!a){ a = document.createElement("div"); a.id = "aviso-pc"; document.body.appendChild(a); a.onclick = ()=>a.remove(); }
  a.textContent = t + "  ✕"; clearTimeout(a._t); a._t = setTimeout(()=>{ if(a.parentNode) a.remove(); }, 9000);
}
function arrancar(){
  const ap = TEMA.ap;
  // apartados numerados (1, 2…) o secciones especiales (repaso, autoevaluación…) con num de texto
  const esNum = typeof ap.num === "number" || /^\d+(\.\d+)?$/.test(ap.num);
  ap._nt = esNum ? `${ap.num}. ${ap.titulo}` : ap.titulo;
  ap._ap = esNum ? `Apartado ${ap.num}` : (ap.seccion || ap.titulo);
  ap._del = esNum ? `del apartado ${ap.num}` : `de «${ap.titulo}»`;
  // «a) fórmula» va siempre junto: en el móvil la letra no se queda sola al final de la línea
  const junta = t => typeof t !== "string" ? t : t.replace(/\s*\$\\qquad\$\s*(?=<b>[a-h]\))/g, " ").replace(/(<b>[a-h]\)<\/b>)\s*(\$[^$]+\$[.,]?)/g, '<span class="junto">$1 $2</span>');
  [].concat(ap.clase||[], ap.casa||[]).forEach(e=>{ e.enun = junta(e.enun); });
  ap._pre = esNum ? `${ap.num}.` : (ap.pref ? `${ap.pref}.` : "");
  ap._numSpan = esNum ? `<span class="num">${ap.num}</span> ` : "";
  document.title = `${ap._nt} · ${TEMA.info.curso}`;
  if(MODO === "sesion"){ sesionDe(ap); proyectar(ap); }
  else if(MODO === "proyectar") proyectar(ap);
  else if(MODO === "clase") clase(ap);
  else if(MODO === "casa") casa(ap);
  else estudiar(ap);
}

/* ===================== MODO ESTUDIAR ===================== */
function estudiar(ap){
  document.body.className = "estudio";
  const secs = ap.laminas.filter(l=>!l.portada);
  const portada = ap.laminas.find(l=>l.portada);
  let h = `<header class="hero"><div class="wrap">
    <nav class="migas"><a href="../../index.html">Inicio</a><span>›</span><a href="../../${TEMA.info.cursoUrl||"3eso.html"}">${TEMA.info.curso}</a><span>›</span><a href="./">${TEMA.info.tema}</a></nav>
    <div class="kicker">Apuntes · ${ap._ap}</div>
    <h1>${ap._nt}</h1>
    <div class="est-cab">${sesionesAp().length ? sesionesAp().map(z=>`<a class="btn main" href="${urlSesion(z)}">Sesión ${TEMA.info.sesiones.indexOf(z)+1}</a>`).join("") : `<a class="btn main" href="${url("proyectar")}">Proyectar en clase</a>`}<button class="btn" onclick="print()">Imprimir</button>
      <details class="ind" ${innerWidth>700?"open":""}><summary>Índice del apartado</summary><div class="indice">${secs.map((l,i)=>`<a href="#s${i+1}">${tx(l.titulo)}</a>`).join("")}</div></details></div>
  </div></header><div class="wrap">`;
  if(portada) h += `<section class="est-sec">${portada.cuerpo.map(b=>bloque(b,"estudiar")).join("")}</section>`;
  secs.forEach((l,i)=>{
    h += `<section class="est-sec" id="s${i+1}"><h2><small>${ap._pre}${i+1}</small>${tx(l.titulo)}</h2>${l.cuerpo.map(b=>bloque(b,"estudiar")).join("")}</section>`;
  });
  if(ap.videos && ap.videos.length){
    h += `<section class="est-sec"><h2>Vídeos</h2><div class="video">${ap.videos.map(v=>`<a class="btn" href="${v.url}" target="_blank" rel="noopener">${v.t}</a>`).join("")}</div></section>`;
  }
  h += camino(ap, "estudiar") + `</div>`;
  h += `<a class="arriba" href="#" aria-label="Volver arriba">${ic("arriba")}</a>`;
  if(ap.autoeval) h += `<div class="marcador" id="marc"></div>`;
  document.body.innerHTML = h; prepArcos(document.body, false);
  if(ap.autoeval){
    const N = Object.keys(TEMA._comp||{}).length;
    TEMA.marcador = ()=>{
      const r = Object.values(TEMA._res||{}), hechas = r.length, bien = r.filter(Boolean).length;
      const fin = hechas === N;
      document.getElementById("marc").innerHTML = `<b>${fin?"Resultado final":"Tu marcador"}</b><span>Respondidas: ${hechas} / ${N}</span><span>Bien a la primera: <b>${bien}</b></span>` +
        (fin ? `<span class="nota">Nota: <b>${(bien/N*10).toFixed(1).replace(".",",")}</b> / 10</span>` : "") +
        `<button class="btn" onclick="location.reload()">Repetir</button>`;
    };
    TEMA.marcador();
  }
  if(location.hash.length > 1){ const d = document.getElementById(location.hash.slice(1)); if(d) setTimeout(()=>d.scrollIntoView(), 50); }
}

/* ===================== SESIONES =====================
   info.sesiones: la ficha y, al darle la vuelta, sus ejercicios; luego los de clase, todos seguidos, y las actividades.
   Al pinchar un ejercicio se abre en la pizarra y los pasos salen uno a uno.
   apuntes.html?ap=N&modo=sesion&s=K es la sesión K del apartado (1, 2…); con ap=20, la batería para el examen. */
const SES = +qs.get("s") || 1;
const sesionesAp = () => (TEMA.info.sesiones||[]).filter(x=>String(x.ap)===AP);
const urlSesion = z => `apuntes.html?ap=${z.ap}&modo=sesion&s=${TEMA.info.sesiones.filter(x=>x.ap===z.ap).indexOf(z)+1}`;
function sesionDe(ap){
  const T = TEMA.info.sesiones, lam = [], pre = ap._pre;
  /* lista de ejercicios para pinchar; cls: "detras" (de la ficha) o "clase" */
  const lista = (E, id, cls) => { const abre = k => TEMA.pizarra.abrir({id:`${AP}-${id}${k}`, tit:E[k].tit, enun:tx(E[k].enun),
      sol:`<ol class="pasos lineal">${pasosHTML(E[k].pasos, true)}</ol>${resultado(E[k], " oculto")}`,
      ant: k ? ()=>abre(k-1) : null, sig: k<E.length-1 ? ()=>abre(k+1) : null});
    return {html:`<ol class="se-l ${cls}">${E.map((e,k)=>`<li role="button" tabindex="0" data-e="${k}"><b>${e.n}</b><div>${tx(e.enun)}</div></li>`).join("")}</ol>`, abre}; };
  const deClase = k => Object.assign({}, ap.clase[k-1], {n:pre+k, tit:`Ejercicio ${pre}${k}`});
  /* E = ejercicio de clase; D = ejercicio con dibujos (ap.dibujos), con su propia numeración */
  const ejer = o => o[0]==="D" ? Object.assign({}, ap.dibujos[o.slice(1)-1], {n:o.slice(1), tit:`${ap.dibujos[o.slice(1)-1].t}`}) : deClase(+o.slice(1));
  if(ap.num === "R"){
    const E = ap.casa.map((e,k)=>Object.assign({}, e, {n:`${k+1}`, tit:`Batería para el examen · Ejercicio ${k+1} de ${ap.casa.length}`})), G = [];
    E.forEach(e=>{ const u = G[G.length-1]; if(u && u[0].nivel===e.nivel && u.length<4) u.push(e); else G.push([e]); });
    G.forEach((g,j)=>{ const q = lista(g, "b"+j+"-", "clase"); lam.push({titulo:g[0].nivel.replace(/^\d+\.\s*/,""), ejs:q, cuerpo:[{html:q.html}]}); });
    ap._ses = {tit:"Batería para el examen"};
  } else {
    const z = sesionesAp()[SES-1] || sesionesAp()[0]; if(!z) return;
    const n = T.indexOf(z), [f,e,a] = z.orden.split("|").map(x=>x.trim().split(/\s+/)), grupos = [];
    const ejemplos = l => { const L = [], mira = b => { if(!b || typeof b!=="object") return; if(b.ej && (b.ej.pasos||[]).length) L.push(b.ej); if(b.cols) b.cols.flat().forEach(mira); }; l.cuerpo.forEach(mira);
      return L.map(x=>Object.assign({}, x, {enun: !x.enun ? x.etq : /^\s*(\$[^$]*\$\s*)+$/.test(x.enun) ? `${/=/.test(x.enun) ? "Resuelve:" : "Calcula:"} ${x.enun}` : x.enun})); };
    f.forEach(o=>{ const k = +o.slice(1); if(o[0]==="F") grupos.push({f:ap.fichas[k-1], E:[]}); else grupos[grupos.length-1].E.push(...(/[ED]/.test(o[0]) ? [ejer(o)] : ejemplos(ap.laminas[k]))); });
    grupos.forEach((g,j)=>{
      const q = g.E.length && lista(g.E.map((x,k)=>Object.assign({}, x, {n:k+1, tit:`${g.f.t} · Ejercicio ${k+1}`})), `s${SES}f${j}-`, "detras");
      lam.push({titulo:`Sesión ${n+1}. ${z.titulo}`, cara:"delante", cuerpo:[{ficha:g.f}]});
      if(q) lam.push({titulo:g.f.t, cara:"detras", ejs:q, cuerpo:[{html:q.html}]});
    });
    const c = lista(e.map(ejer), "c", "clase");
    lam.push({titulo:"En clase", ejs:c, cuerpo:[{html:c.html}]});
    if(a && window.RETO) lam.push({titulo:"Actividades", retos:a.map(o=>+o.slice(1)), cuerpo:[{html:'<div id="retos"></div>'}]});
    ap._ses = {tit:`Sesión ${n+1}. ${z.titulo}`, sig:T[n+1], n:n+1};
  }
  ap.laminas = lam;
  document.title = `${ap._ses.tit} · ${TEMA.info.curso}`;
}

/* ===================== MODO PROYECTAR ===================== */
function proyectar(ap){
  document.body.className = "proy";
  const L = ap.laminas.filter(l=>!l.soloEstudio);
  let i = Math.min(Math.max(parseInt(location.hash.slice(1)||"1",10)-1,0), L.length-1);
  document.body.innerHTML = `<div class="proy-app">
    <header class="proy-cab"><div class="linea"><a href="${ap._ses ? "./" : url("estudiar")}" title="${ap._ses ? "Volver al tema" : "Salir del modo proyectar"}">${ic("x")}</a>
      <span>${TEMA.info.curso} · ${ap._ses ? `${TEMA.info.tema} · ${ap._ses.tit}` : ap._nt}</span><span class="sp"></span><span id="cont" class="cont"></span></div>
      <h2 id="tit"></h2><div class="barra"><i id="bar"></i></div></header>
    <div class="lamina-zona" id="zona"><div class="lamina" id="lam"></div></div>
    <div class="proy-bot">
      <button class="pb ico" id="ant" aria-label="Pantalla anterior">${ic("ant")}</button>
      <button class="pb paso-b" id="paso">Siguiente paso</button>
      <button class="pb ico" id="sig" aria-label="Pantalla siguiente">${ic("sig")}</button>
      <span class="sep"></span>
      <button class="pb" id="piz" title="Pizarra en blanco con el enunciado (W)">${ic("lapiz")}Pizarra</button>
      <button class="pb ico" id="menu" aria-label="Índice de pantallas" title="Índice de pantallas">${ic("menu")}</button>
      <button class="pb ico" id="fs" aria-label="Pantalla completa" title="Pantalla completa (F)">${ic("full")}</button>
    </div></div>
    <div class="velo" id="velo" hidden></div>
    <div class="menu-p" id="menuP" hidden><div class="menu-c"><div class="menu-h"><b>Pantallas del apartado</b><button class="pb" id="cerrar" aria-label="Cerrar">${ic("x")}</button></div>
      <ol>${L.map((l,k)=>`<li><button data-k="${k}">${l.portada?"Portada":tx(l.titulo)}</button></li>`).join("")}</ol>
      <p class="atajos">Teclado: <b>→</b> o <b>espacio</b>: siguiente paso / pantalla · <b>←</b>: atrás · <b>Inicio/Fin</b>: primera / última · <b>F</b>: pantalla completa · <b>B</b>: pantalla en blanco · <b>W</b>: pizarra con el enunciado</p></div></div>`;
  const $ = id=>document.getElementById(id);
  // orden de aparición: data-o (texto y capas de una gráfica sincronizados) o, si no hay, el orden del documento
  function pasosOcultos(){ return [...$("lam").querySelectorAll(".paso.oculto")].map((e,k)=>[e, e.dataset.o!==undefined ? +e.dataset.o : 1000+k]).sort((a,b)=>a[1]-b[1]).map(x=>x[0]); }
  function pintar(){
    const l = L[i];
    $("tit").innerHTML = l.portada ? TEMA.info.tema : tx(l.titulo);
    const sep = l.portada ? {main:l.cuerpo, notas:[]} : separar(l.cuerpo);
    $("lam").innerHTML = l.portada
      ? `<div class="portada"><h2>${ap._numSpan}${ap.titulo}</h2>${sep.main.map(b=>bloque(b,"proyectar")).join("")}</div>`
      : sep.main.map(b=>bloque(b,"proyectar")).join("");
    const cl = l.portada ? "" : claveDe(l, sep.notas);
    if(cl) $("lam").insertAdjacentHTML("beforeend", claveHTML(cl, true));
    prepArcos($("lam"), true); callar();
    if(l.retos) RETO.sesion(location.pathname.split("/").slice(-3)[0], location.pathname.split("/").slice(-2)[0], ap.num, l.retos, $("retos"));
    if(l.cara || l.ejs) preparaSesion(l);
    $("lam").querySelectorAll(".paso").forEach(p=>p.classList.add("oculto"));
    $("zona").scrollTop = 0;
    ajustar();
    $("cont").textContent = `${i+1} / ${L.length}`;
    $("bar").style.width = ((i+1)/L.length*100)+"%";
    $("ant").disabled = i===0;
    history.replaceState(null,"","#"+(i+1));
    actualizar();
  }
  /* sesiones: la ficha se da la vuelta al pincharla y cada ejercicio se abre en la pizarra */
  let caraAntes = "";
  function preparaSesion(l){
    const lam = $("lam"), gira = l.cara && caraAntes && l.cara!==caraAntes && L[i+(l.cara==="detras"?-1:1)]; caraAntes = l.cara || "";
    lam.classList.remove("gira"); if(gira) requestAnimationFrame(()=>{ lam.classList.add("gira"); lam.onanimationend = ()=>{ lam.classList.remove("gira"); ajustar(); }; });   // la letra se mide sin el giro
    if(l.cara==="delante" && L[i+1] && L[i+1].cara==="detras"){ const c = lam.querySelector(".ficha"); c.classList.add("se-gira"); c.insertAdjacentHTML("beforeend",'<button type="button" class="se-v">Ejercicios</button>'); c.onclick = ()=>sig(); }
    if(l.cara==="detras"){ lam.insertAdjacentHTML("beforeend",'<button type="button" class="se-v fuera">Ver la ficha</button>'); lam.querySelector(".se-v").onclick = ant; }
    if(l.ejs) lam.querySelectorAll("[data-e]").forEach(x=>{ const abre = ()=>l.ejs.abre(+x.dataset.e); x.onclick = abre; x.onkeydown = e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); e.stopPropagation(); abre(); } }; });
  }
  // Ajuste automático: reduce la letra hasta que la pantalla quepa sin scroll
  // (los pasos ocultos ya ocupan su sitio, así que no salta al mostrarlos).
  function ajustar(){
    const lam = $("lam"), z = $("zona");
    const max = Math.min(54, Math.max(18, z.clientHeight/19, z.clientWidth/42));
    tamLetra(z, lam, max);
    dibujaArcos(lam);
  }
  if(window.ResizeObserver) new ResizeObserver(()=>ajustar()).observe(document.getElementById("zona")); else addEventListener("resize", ajustar);
  if(document.fonts && document.fonts.ready){ document.fonts.ready.then(ajustar); if(document.fonts.addEventListener) document.fonts.addEventListener("loadingdone", ajustar); } setTimeout(ajustar, 800);
  // al terminar: ejercicios de clase o, si el tema no los tiene, el destino que indique info.final (p. ej. un buscador)
  const fin = ap._ses ? (ap._ses.sig ? {t:`Sesión ${ap._ses.n+1}`, u:urlSesion(ap._ses.sig)} : ap._ses.n ? {t:"Batería para el examen", u:"apuntes.html?ap=20&modo=sesion"} : {t:"Volver al tema", u:"./"}) : ap.clase ? {t:"Ejercicios de clase", u:url("clase")} : (TEMA.info.final ? {t:TEMA.info.final.t, u:TEMA.info.final.url} : null);
  function actualizar(){
    const n = pasosOcultos().length;
    $("paso").style.display = $("lam").querySelector(".paso") ? "" : "none";
    $("paso").disabled = n===0;
    $("paso").textContent = n ? "Siguiente paso" : "Todo a la vista";
    const ult = i===L.length-1;
    $("sig").innerHTML = ult && fin ? fin.t : ic("sig");
    $("sig").classList.toggle("ir-clase", ult && !!fin);
  }
  function verPaso(){
    const p = pasosOcultos()[0]; if(!p) return false;
    $("lam").querySelectorAll(".actual").forEach(x=>x.classList.remove("actual"));
    // los elementos con el mismo número de orden salen a la vez (el paso escrito y su dibujo)
    const grupo = p.dataset.o!==undefined ? pasosOcultos().filter(q=>q.dataset.o===p.dataset.o) : [p];
    grupo.forEach(q=>{ q.classList.remove("oculto"); q.classList.add("nuevo"); if(q.tagName==="LI") q.classList.add("actual"); });
    if(grupo[0] && $("zona").scrollHeight > $("zona").clientHeight + 2) grupo[grupo.length-1].scrollIntoView({block:"nearest"});
    actualizar(); return true;
  }
  function sig(){ if(i<L.length-1){ i++; pintar(); } else if(fin) location.href = fin.u; }
  function ant(){ if(i>0){ i--; pintar(); } }
  function avanzar(){ if(window.EST && EST.avanza && EST.avanza($("lam"))) return; if(!verPaso()) sig(); }
  $("sig").onclick = sig; $("ant").onclick = ant; $("paso").onclick = verPaso;
  $("fs").onclick = pantallaCompleta;
  // pizarra: el enunciado del ejemplo de la pantalla; si no hay, el título
  const abrirPizarra = () => { const l = L[i], es = []; if(l.ejs) return l.ejs.abre(0); const busca = b => { if(b.ej && b.ej.enun) es.push(b.ej.enun); if(b.cols) b.cols.forEach(c=>[].concat(c).forEach(busca)); }; l.cuerpo.forEach(busca);
    TEMA.pizarra.abrir({id:`${AP}-l${i}`, tit:`${TEMA.info.curso} · ${ap._nt}`, enun: es.length ? es.map(tx).join("<hr>") : `<b>${l.portada ? ap.titulo : tx(l.titulo)}</b>`}); };
  $("piz").onclick = abrirPizarra;
  document.addEventListener("keydown", e=>{
    if(TEMA.pizarra.abierta || e.target.closest("input,textarea,.rt-ses")) return;
    if(e.key==="w"||e.key==="W"){ abrirPizarra(); return; }
    if(!$("velo").hidden){ $("velo").hidden = true; return; }
    if(e.key==="Escape" && !menuP.hidden){ menuP.hidden = true; return; }
    if(e.key==="b"||e.key==="B"){ $("velo").hidden = false; return; }
    if(e.key==="Home"){ i=0; pintar(); return; }
    if(e.key==="End"){ i=L.length-1; pintar(); return; }
    if(["ArrowRight","PageDown"," ","Enter"].includes(e.key)){ e.preventDefault(); e.key==="ArrowRight"||e.key==="PageDown" ? sig() : avanzar(); }
    else if(["ArrowLeft","PageUp"].includes(e.key)){ e.preventDefault(); ant(); }
    else if(e.key==="ArrowDown"){ e.preventDefault(); verPaso(); }
    else if(e.key==="f"||e.key==="F"){ $("fs").click(); }
  });
  // deslizar el dedo en tablet o pizarra táctil
  let x0=null; document.addEventListener("touchstart",e=>{ if(TEMA.pizarra.abierta) return; x0=e.touches[0].clientX},{passive:true});
  document.addEventListener("touchend",e=>{ if(x0===null) return; const dx=e.changedTouches[0].clientX-x0; if(Math.abs(dx)>70){ dx<0?sig():ant(); } x0=null; });
  // índice de pantallas
  const menuP = $("menuP");
  $("menu").onclick = ()=>{ menuP.hidden = false; menuP.querySelectorAll("li").forEach((li,k)=>li.classList.toggle("act",k===i)); };
  $("cerrar").onclick = ()=>{ menuP.hidden = true; };
  menuP.addEventListener("click", e=>{ const b=e.target.closest("[data-k]"); if(b){ i=+b.dataset.k; menuP.hidden=true; pintar(); } else if(e.target===menuP) menuP.hidden=true; });
  // pantalla en blanco (B) para que la clase mire a la pizarra
  $("velo").onclick = ()=>{ $("velo").hidden = true; };
  // ocultar el cursor si no se mueve
  let tm; addEventListener("mousemove", ()=>{ document.body.classList.remove("sin-cursor"); clearTimeout(tm); tm=setTimeout(()=>document.body.classList.add("sin-cursor"),2500); });
  pintar();
}


/* ---------- Camino de cada sesión: explicación → clase → casa ---------- */
function camino(ap, aqui){
  const sig = siguienteAp(), ses = sesionesAp();
  if(ses.length) return `<nav class="camino" aria-label="Sesiones de este apartado">
    ${ses.map(z=>`<a class="cam-p" href="${urlSesion(z)}"><b>Sesión ${TEMA.info.sesiones.indexOf(z)+1}</b><small>${z.titulo}</small></a>`).join("")}
    ${ap.casa ? `<a class="cam-p ${aqui==="casa"?"aqui":""}" href="${url("casa")}"><b>Tareas para casa</b><small>${ap.casa.length} ejercicios con soluciones</small></a>` : `<a class="cam-p" href="${url("clase")}"><b>Ejercicios resueltos</b><small>${(ap.clase||[]).length} ejercicios con la solución paso a paso</small></a>`}
  </nav>
  <div class="cam-pie"><a class="btn" href="./">Volver al tema</a>${sig?`<a class="btn main" href="apuntes.html?ap=${sig.num}">Apartado ${sig.num}: ${sig.titulo}</a>`:""}</div>`;
  const paso = (k, t, href, d) => `<a class="cam-p ${aqui===k?"aqui":""}" href="${href}"><b>${t}</b><small>${d}</small></a>`;
  return `<nav class="camino" aria-label="Pasos de la sesión">
    ${paso("estudiar","1. Explicación",url("estudiar"),"Apuntes del apartado")}
    ${ap.clase?paso("clase","2. Ejercicios de clase",url("clase"),`${ap.clase.length} ejercicios: todos juntos y corrección uno a uno`):""}
    ${ap.casa?(ap.bateria?paso("casa","2. Batería",url("casa"),`${ap.casa.length} ejercicios con soluciones para preparar el trabajo`):ap.num==="R"?paso("casa","2. Ejercicios de repaso",url("casa"),`${ap.casa.length} ejercicios con soluciones: de aquí sale el control`):paso("casa","3. Tareas para casa",url("casa"),`${ap.casa.length} ejercicios con soluciones`)):""}
    ${!ap.clase && TEMA.info.final ? paso("fin","2. "+TEMA.info.final.t,TEMA.info.final.url,TEMA.info.final.d||"") : ""}
  </nav>
  <div class="cam-pie"><a class="btn" href="./">Volver al tema</a>${sig?`<a class="btn main" href="apuntes.html?ap=${sig.num}">Apartado ${sig.num}: ${sig.titulo}</a>`:""}</div>`;
}

/* ===================== EJERCICIOS DE CLASE =====================
   1) Pantalla con TODOS los enunciados + cronómetro: el alumnado trabaja a su ritmo.
   2) CORRECCIÓN de uno en uno: la solución sale al pinchar (paso a paso o entera). */
function clase(ap){
  const E = ap.clase || [];
  const minTotal = E.reduce((t,e)=>t+(e.min||5),0);
  document.body.className = "proy act";
  // i = -1 → todos los enunciados; 0..n-1 → corrección; n → final
  const h0 = location.hash.slice(1);
  let i = (h0===""||h0.startsWith("todos")) ? -1 : Math.min(Math.max(parseInt(h0,10)-1,-1), E.length);
  if(isNaN(i)) i = -1;
  /* enunciados en grande: de 2 en 2 (se leen desde el fondo); «todos juntos» los pone en una pantalla */
  let juntos = false; try { juntos = localStorage.getItem("clase-juntos")==="1"; } catch(err){}
  const PP = TEMA.info.porPantalla || 2, POR = () => juntos ? E.length : PP, NP = () => Math.ceil(E.length/POR());
  let pg = /^todos-(\d+)$/.test(h0) ? Math.min(parseInt(h0.slice(6),10)-1, NP()-1) : 0;
  document.body.innerHTML = `<div class="proy-app">
    <header class="proy-cab"><div class="linea"><a href="./" title="Volver al tema">${ic("x")}</a>
      <span>Ejercicios de clase · ${ap._nt}</span><span class="sp"></span><span id="cont" class="cont"></span></div>
      <div class="cab-fila"><h2 id="tit"></h2>
        <div class="crono" id="crono" title="Cronómetro: una ayuda para organizarse, no un límite">
          <button id="cMenos" aria-label="Un minuto menos">${ic("menos")}</button><span id="cT">00:00</span><button id="cMas" aria-label="Un minuto más">${ic("mas")}</button>
          <button id="cPlay" class="c-play" aria-label="Iniciar o pausar">${ic("play")}</button><button id="cReset" aria-label="Reiniciar">${ic("otra")}</button></div></div>
      <div class="barra"><i id="bar"></i></div></header>
    <div class="lamina-zona" id="zona"><div class="lamina" id="lam"></div></div>
    <div class="proy-bot">
      <button class="pb ico" id="ant" aria-label="Anterior">${ic("ant")}</button>
      <button class="pb" id="todos">Enunciados</button>
      <button class="pb" id="tam" title="Enunciados por pantallas (grandes) o todos juntos">Todos juntos</button>
      <button class="pb" id="verTodo">Ver toda la solución</button>
      <button class="pb paso-b" id="paso">Siguiente paso</button>
      <button class="pb ico" id="sig" aria-label="Siguiente">${ic("sig")}</button>
      <span class="sep"></span>
      ${ap.fichas.length?`<button class="pb" id="ficha" title="Ficha de resumen (R)">${ic("ficha")}Ficha</button>`:""}
      <button class="pb" id="piz" title="Pizarra en blanco con el enunciado (W)">${ic("lapiz")}Pizarra</button>
      <button class="pb ico" id="fs" aria-label="Pantalla completa" title="Pantalla completa (F)">${ic("full")}</button>
    </div></div>`;
  const $ = id=>document.getElementById(id), z=$("zona"), lam=$("lam");

  /* --- cronómetro (uno para toda la sesión): cuenta atrás orientativa; al llegar a 0 sigue sumando --- */
  const T = {total:0, quedan:0, va:false, iv:null};
  const mmss = s => { const a=Math.abs(s); return (s<0?"+":"") + String(Math.floor(a/60)).padStart(2,"0")+":"+String(a%60).padStart(2,"0"); };
  function pintaT(){ $("cT").textContent = mmss(T.quedan); $("crono").classList.toggle("fin", T.quedan<=0 && T.total>0); $("crono").classList.toggle("va", T.va); $("cPlay").innerHTML = ic(T.va ? "pausa" : "play"); }
  function ponT(min){ clearInterval(T.iv); T.va=false; T.total=Math.round(min*60); T.quedan=T.total; pintaT(); }
  function playT(){ if(T.va){ clearInterval(T.iv); T.va=false; } else { T.va=true; T.iv=setInterval(()=>{ T.quedan--; pintaT(); },1000); } pintaT(); }
  $("cPlay").onclick = playT;
  $("cReset").onclick = ()=>ponT(T.total/60);
  $("cMas").onclick = ()=>{ T.total+=60; T.quedan+=60; pintaT(); };
  $("cMenos").onclick = ()=>{ if(T.total>=60){ T.total-=60; T.quedan-=60; } pintaT(); };
  ponT(minTotal);

  const nivel = e => e.nivel ? `<span class="nivel n-${e.nivel.toLowerCase()}">${e.nivel}</span>` : "";
  function ocultos(){ return [...lam.querySelectorAll(".paso.oculto")]; }
  function pintar(){
    z.scrollTop = 0;
    $("cont").textContent = i<0 ? (NP()>1 ? `Enunciados · pantalla ${pg+1} de ${NP()}` : "Enunciados") : i<E.length ? `Corrección ${ap._pre}${i+1} · ${i+1} de ${E.length}` : "✓";
    $("bar").style.width = (i<0 ? 0 : Math.min(i+1,E.length)/E.length*100)+"%";
    history.replaceState(null,"", i<0 ? (pg ? "#todos-"+(pg+1) : "#todos") : "#"+(i+1));
    if(i<0){
      const a = pg*POR(), b = Math.min(a+POR(), E.length);
      const rango = juntos || E.length<=PP ? `${E.length} ejercicios` : `${ap._pre}${a+1}${b-a>1?(b-a>2?"–":" y ")+ap._pre+b:""} de ${E.length}`;
      $("tit").innerHTML = `Ejercicios <span class="de">· ${rango} · unos ${minTotal} min</span>`;
      const pags = NP()>1 ? `<div class="t-pags">${Array.from({length:NP()},(_,k)=>`<button data-p="${k}" class="${k===pg?"on":""}">${ap._pre}${k*POR()+1}${Math.min((k+1)*POR(),E.length)>k*POR()+1?"–"+Math.min((k+1)*POR(),E.length):""}</button>`).join("")}</div>` : "";
      lam.innerHTML = `<div class="todos ${juntos?"":"grande"+(PP>2&&b-a>2?" cuatro":"")}">${E.slice(a,b).map((e,k)=>`<div class="t-ej"><div class="t-cab"><span class="t-n">${ap._pre}${a+k+1}</span>${nivel(e)}</div><div>${tx(e.enun)}</div><button class="t-piz" type="button" data-e="${a+k}" aria-label="Pizarra del ejercicio ${ap._pre}${a+k+1}" title="Pizarra en blanco con este enunciado">${ic("lapiz")}</button></div>`).join("")}</div>${pags}`;
      lam.querySelectorAll(".t-piz").forEach(x=>x.onclick=()=>pizarraDe(+x.dataset.e));
      lam.querySelectorAll(".t-pags button").forEach(x=>x.onclick=()=>{ pg=+x.dataset.p; pintar(); });
    } else if(i===E.length){
      $("tit").innerHTML = "Corrección terminada";
      const sig = siguienteAp();
      lam.innerHTML = `<div class="final-act"><p>Habéis hecho y corregido los <b>${E.length} ejercicios de clase</b> ${ap._del}.</p>
        ${TEMA.info.notaClase?`<p class="nota-clase">${TEMA.info.notaClase}</p>`:""}
        <div class="final-bot">${ap.casa?`<a class="pb paso-b" href="${url("casa")}">Tareas para casa</a>`:""}
        <a class="pb" href="${url("proyectar")}">Repasar la explicación</a>
        ${sig?`<a class="pb prim" href="apuntes.html?ap=${sig.num}&modo=proyectar">Apartado ${sig.num}</a>`:""}</div></div>`;
    } else {
      const e = E[i];
      $("tit").innerHTML = `Corrección · Ejercicio ${ap._pre}${i+1} ${nivel(e)}`;
      lam.innerHTML = `${enunciado(e.enun, true, "enun-act", " oculto")}
        <div class="sol-act"><ol class="pasos${lineal(e)}">${pasosHTML(e.pasos, true)}</ol>
          ${resultado(e, " oculto")}</div>
        ${e.clave ? claveHTML(tx(e.clave), true).replace('class="clave paso"','class="clave paso oculto"') : ""}`;
      prepArcos(lam, true);
      lam.querySelectorAll("svg.arcos").forEach(x=>x.classList.add("oculto"));
    }
    actualizar(); encajar(z, lam);
    callar();
  }
  function actualizar(){
    const corr = i>=0 && i<E.length, n = ocultos().length;
    $("ant").disabled = i<0;
    $("sig").disabled = i===E.length;
    $("ant").disabled = i<0 && pg===0;
    const masPags = i<0 && pg<NP()-1;
    $("sig").innerHTML = masPags ? "Siguientes" : i<0 ? "Corregir" : i===E.length-1 ? "Terminar" : ic("sig");
    $("piz").style.display = i===E.length ? "none" : "";
    $("sig").classList.toggle("ir-clase", i<0 && !masPags);
    $("todos").style.display = i<0 ? "none" : "";
    $("tam").style.display = i<0 && E.length>2 ? "" : "none";
    $("tam").textContent = juntos ? "Más grandes" : "Todos juntos";
    $("paso").style.display = corr ? "" : "none";
    $("verTodo").style.display = (corr && n) ? "" : "none";
    $("paso").disabled = n===0;
    $("paso").textContent = n ? "Siguiente paso" : "Corregido";
  }
  function verPaso(){
    const p = ocultos()[0]; if(!p) return false;
    lam.querySelectorAll(".actual").forEach(x=>x.classList.remove("actual"));
    // los elementos con el mismo número de orden salen a la vez (el paso escrito y su dibujo)
    const grupo = p.dataset.o!==undefined ? ocultos().filter(q=>q.dataset.o===p.dataset.o) : [p];
    grupo.forEach(q=>{ q.classList.remove("oculto"); q.classList.add("nuevo"); if(q.tagName==="LI") q.classList.add("actual"); });
    if(grupo[0] && $("zona").scrollHeight > $("zona").clientHeight + 2) grupo[grupo.length-1].scrollIntoView({block:"nearest"});
    actualizar(); return true;
  }
  function verTodo(){ lam.querySelectorAll(".actual").forEach(x=>x.classList.remove("actual")); ocultos().forEach(p=>p.classList.remove("oculto")); actualizar(); }
  const sig = ()=>{ if(i<0 && pg<NP()-1){ pg++; pintar(); } else if(i<E.length){ i++; pintar(); } },
        ant = ()=>{ if(i<0){ if(pg>0){ pg--; pintar(); } } else { i--; if(i<0) pg=NP()-1; pintar(); } };
  $("sig").onclick = sig; $("ant").onclick = ant; $("paso").onclick = verPaso; $("verTodo").onclick = verTodo;
  $("todos").onclick = ()=>{ i=-1; pg=0; pintar(); };
  $("tam").onclick = ()=>{ juntos=!juntos; pg=0; try{ localStorage.setItem("clase-juntos", juntos?"1":"0"); }catch(err){} pintar(); };
  $("fs").onclick = pantallaCompleta;
  // pizarra en blanco con el enunciado: se pasa de un ejercicio a otro sin salir y cada uno guarda lo escrito
  function pizarraDe(k){
    TEMA.pizarra.abrir({id:`${AP}-c${k}`, tit:`Ejercicio ${ap._pre}${k+1} de ${E.length}`, enun:tx(E[k].enun),
      ant: k>0 ? ()=>pizarraDe(k-1) : null, sig: k<E.length-1 ? ()=>pizarraDe(k+1) : null,
      corregir: ()=>{ if(i!==k){ i = k; pintar(); } }});
  }
  const abrirPizarra = ()=>pizarraDe(i<0 ? pg*POR() : Math.min(i, E.length-1));
  $("piz").onclick = abrirPizarra;
  if($("ficha")) $("ficha").onclick = ()=>verFichas(ap);
  document.addEventListener("keydown", e=>{
    if(TEMA.pizarra.abierta || e.target.closest("input,textarea")) return;
    if(e.key==="w"||e.key==="W"){ abrirPizarra(); return; }
    if((e.key==="r"||e.key==="R") && ap.fichas.length){ verFichas(ap); return; }
    if(e.key==="ArrowRight"||e.key==="PageDown"){ e.preventDefault(); sig(); }
    else if(e.key==="ArrowLeft"||e.key==="PageUp"){ e.preventDefault(); ant(); }
    else if(e.key===" "||e.key==="Enter"||e.key==="ArrowDown"){ e.preventDefault(); if(i<0||!verPaso()) sig(); }
    else if(e.key==="s"||e.key==="S"){ verTodo(); }
    else if(e.key==="t"||e.key==="T"){ playT(); }
    else if(e.key==="f"||e.key==="F"){ $("fs").click(); }
  });
  if(window.ResizeObserver) new ResizeObserver(()=>encajar(z, lam)).observe(z); else addEventListener("resize", ()=>encajar(z, lam));
  if(document.fonts && document.fonts.ready){ document.fonts.ready.then(()=>encajar(z, lam)); if(document.fonts.addEventListener) document.fonts.addEventListener("loadingdone", ()=>encajar(z, lam)); } setTimeout(()=>encajar(z, lam), 800);
  pintar();
}

/* ===================== TAREAS PARA CASA ===================== */
function casa(ap){
  const E = ap.casa || ap.clase || [];
  document.body.className = "estudio casa";
  const rep = ap.num === "R";   // repaso para el control: una sola lista agrupada por apartados
  const bat = !!ap.bateria;     // batería para preparar el trabajo final (sin examen): por pasos del trabajo
  const NIV = [["Básico","Ejercicios básicos"],["Consolidación","Para consolidar"],["Problema","Problemas"],["Para pensar","Para pensar más"]];
  let h = `<header class="hero"><div class="wrap">
    <nav class="migas"><a href="../../index.html">Inicio</a><span>›</span><a href="../../${TEMA.info.cursoUrl||"3eso.html"}">${TEMA.info.curso}</a><span>›</span><a href="./">${TEMA.info.tema}</a></nav>
    <div class="kicker">${bat ? "Trabajo final" : rep ? ap.titulo : "Tareas para casa · "+ap._ap}</div>
    <h1>${bat ? `Batería: ${E.length} ejercicios para preparar el trabajo` : rep ? `Los ${E.length} ejercicios de repaso` : ap._nt}</h1>
    <p class="lead">${bat ? "Van en el orden del trabajo: preparar, limpiar, tabla, gráficos, medidas y conclusiones. " : rep ? "De aquí salen los ejercicios del control: hazlos todos. " : ""}Hazlos en tu cuaderno y después comprueba. Si te atascas, abre la solución <b>paso a paso</b>: mira solo el primer paso e intenta seguir tú.</p>
    <div class="est-cab"><a class="btn main" href="${url("estudiar")}">Repasar la explicación</a>${ap.fichas.length?`<button class="btn" id="ficha">Ficha de resumen</button>`:""}<button class="btn" onclick="print()">Imprimir</button></div>
  </div></header><div class="wrap">`;
  let n = 0;
  // niveles propios (Reto, N1, 1 punto…) después de los habituales, en el orden en que aparecen
  const propios = [...new Set(E.map(e=>e.nivel||"Básico"))].filter(k=>!NIV.some(x=>x[0]===k)).map(k=>[k,k]);
  const unico = !E.some(e=>NIV.some(x=>x[0]===(e.nivel||"Básico"))) && ap.casa === undefined;
  (unico ? [["*", "Ejercicios"]] : NIV.concat(propios)).forEach(([k,t])=>{
    const L = k==="*" ? E : E.filter(e=>(e.nivel||"Básico")===k); if(!L.length) return;
    h += `<section class="est-sec"><h2>${t}</h2>` + L.map(e=>{ n++; return `<div class="tarea" id="t${n}">
      <div class="t-enun"><span class="t-num">${ap._pre}${n}</span><div>${tx(e.enun)}</div></div>
      <div class="t-bot"><button class="btn t-paso" data-t="${n}">Ver el primer paso</button><button class="btn t-todo" data-t="${n}">Ver toda la solución</button><button class="btn t-pizb" data-t="${n}">${ic("lapiz")}Pizarra</button></div>
      <div class="t-sol" hidden><ol class="pasos">${pasosHTML(e.pasos, true)}</ol>${e.res?`<div class="res paso oculto">${tx(e.res)}</div>`:""}</div></div>`; }).join("") + `</section>`;
  });
  h += camino(ap, "casa") + `</div><a class="arriba" href="#" aria-label="Volver arriba">${ic("arriba")}</a>`;
  document.body.innerHTML = h; prepArcos(document.body, false);
  if(ap.fichas.length) document.getElementById("ficha").onclick = ()=>verFichas(ap);
  document.addEventListener("click", ev=>{
    const z = ev.target.closest(".t-pizb");
    if(z){ TEMA.pizarra.abrir({id:`${AP}-t${z.dataset.t}`, tit:`Tarea ${ap._pre}${z.dataset.t}`, enun:document.querySelector(`#t${z.dataset.t} .t-enun>div`).innerHTML}); return; }
    const b = ev.target.closest(".t-paso,.t-todo"); if(!b) return;
    const t = document.getElementById("t"+b.dataset.t), box = t.querySelector(".t-sol"); box.hidden = false;
    const oc = [...box.querySelectorAll(".paso.oculto")];
    if(b.classList.contains("t-todo")) oc.forEach(p=>p.classList.remove("oculto")); else if(oc[0]) oc[0].classList.remove("oculto");
    const quedan = box.querySelectorAll(".paso.oculto").length;
    t.querySelector(".t-paso").textContent = quedan ? `Siguiente paso (${quedan})` : "Solución completa";
    t.querySelector(".t-paso").disabled = !quedan; t.querySelector(".t-todo").style.display = quedan ? "" : "none";
  });
}

// páginas que se leen con el dedo (apuntes y tareas): lo mismo al cargar, al girar el móvil y al abrir una solución
const repasa = () => { if(!document.getElementById("lam") && innerWidth < 900) encogeFormulas(document.body); };
addEventListener("load", ()=>{ repasa(); if(document.fonts && document.fonts.ready) document.fonts.ready.then(repasa); setTimeout(repasa, 800); });
addEventListener("resize", repasa);
document.addEventListener("click", ()=>setTimeout(repasa, 60));
if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", cargar); else cargar();
TEMA.ic = ic; TEMA.pantallaCompleta = pantallaCompleta;
})();
