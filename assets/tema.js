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
function tx(html){
  if(html == null) return "";
  return String(html).split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/).map((t,k)=>k%2 ? t : t.replace(NBSP,"$1\u00a0")).join("")
    .replace(/\$\$([\s\S]+?)\$\$/g, (_,m)=>tex(m,true))
    .replace(/\$([^$\n]+?)\$/g, (_,m)=>tex(m,false));
}
TEMA.tx = tx;

/* ---------- Bloques ---------- */
const CAJAS = {def:"Definición", prop:"Propiedad", aviso:"⚠️ Cuidado", nota:"💡 Fíjate", resumen:"📝 Resumen", truco:"🪄 Truco"};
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
  if(b.comp)    return modo==="estudiar" ? comprueba(b.comp) : "";
  for(const k in CAJAS){
    if(b[k] !== undefined){
      const cuerpo = [].concat(b[k]).map(x=>bloque(x,modo)).join("");
      return `<div class="b-${k}"><span class="etq">${b.etq||CAJAS[k]}</span>${cuerpo}</div>`;
    }
  }
  return "";
}
function ejemplo(e, modo){
  const proy = modo==="proyectar";
  const pasos = pasosHTML(e.pasos, false);
  const enun = e.enun ? (proy && !e.sinMarca ? `<div class="enun paso marca" data-g="${esc(GUIA_LEER)}">${tx(marcar(e.enun))}</div>` : `<div class="enun">${tx(e.enun)}</div>`) : "";
  return `<div class="b-ej"><span class="etq">${e.etq?tx(e.etq):"✍️ Ejemplo resuelto"}</span>
    ${enun}
    ${pasos?`<ol class="pasos${e.lineal?" lineal":""}">${pasos}</ol>`:""}
    ${e.res?`<div class="res paso" data-g="${esc(GUIA_RES)}">${tx(cortarFlechas(e.res))}</div>`:""}</div>`;
}

/* ---------- Pasos: texto o {t:"…", g:"lo que dice la profe antes de este paso"} ---------- */
const GUIA_LEER = "Leemos el enunciado. ¿Qué datos nos dan y qué nos preguntan?";
const GUIA_RES  = "Respondemos con una frase.";
const GUIA_ARCO = "Comparamos cada magnitud con la de la x. ¿Directa o inversa?";
const esc = t => String(t).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
const pT = p => (p && typeof p==="object") ? p.t : p;
// verbos en primera persona → lo que dice la profe en plural («Divido…» → «Dividimos…»)
const VERBOS = {divido:"Dividimos",multiplico:"Multiplicamos",sumo:"Sumamos",resto:"Restamos",paso:"Pasamos",simplifico:"Simplificamos",
  escribo:"Escribimos",compruebo:"Comprobamos",calculo:"Calculamos",hago:"Hacemos",tapo:"Tapamos",busco:"Buscamos",pongo:"Ponemos",
  comparo:"Comparamos",despejo:"Despejamos",reparto:"Repartimos",cuento:"Contamos",miro:"Miramos",igualo:"Igualamos",quito:"Quitamos",
  redondeo:"Redondeamos",reduzco:"Reducimos",doy:"Damos",le:"",lo:"",elijo:"Elegimos",sustituyo:"Sustituimos",aplico:"Aplicamos",uso:"Usamos",
  coloco:"Colocamos",ordeno:"Ordenamos",convierto:"Convertimos",averiguo:"Averiguamos",completo:"Completamos",planteo:"Planteamos",
  "le doy":"Le damos","lo paso":"Lo pasamos"};
function guiaVerbo(t){
  const plano = t.replace(/<[^>]+>/g,"").replace(/\$[^$]*\$/g," ").replace(/^\s*[a-e]\)\s*/i,"").replace(/^[➊➋➌➍➎\s]+/,"").trim();
  const m = plano.match(/^(le doy|lo paso|[A-Za-zÁÉÍÓÚáéíóúñ]+)\b([^:→.]*)/i);
  if(!m) return "";
  const v = VERBOS[m[1].toLowerCase()]; if(!v) return "";
  const resto = m[2].replace(/\s+/g," ").trim().replace(/[,;]$/,"");
  return (v + (resto ? " " + resto : "")).replace(/\bmi\b/g,"nuestro").trim() + ".";
}
function guiaAuto(t){
  t = String(t||"");
  if(/<table/.test(t)) return "Colocamos los datos en una tabla.";
  if(/tiene sentido|Comprueba|Compruebo/i.test(t)) return "Comprobamos si el resultado tiene sentido.";
  const v = guiaVerbo(t); if(v) return v;
  if(/<b>[DIN]<\/b>|DIRECTA|INVERSA|\(D\)|\(I\)/.test(t)) return "¿Directa o inversa? Pensamos qué pasa si una magnitud se duplica.";
  if(/^\s*Significa/i.test(t)) return "¿Qué significa el número que nos ha salido?";
  if(/^\s*Extremos/i.test(t)) return "Multiplicamos los extremos y los medios.";
  if(/I_V\s*=/.test(t)) return "Calculamos el índice de variación.";
  if(/C_F\s*=|C_I\s*=/.test(t)) return "Aplicamos la fórmula.";
  if(/x\s*=/.test(t) && !/\{x\}/.test(t)) return "Despejamos la x.";
  if(/\{x\}/.test(t)) return "Planteamos la proporción y despejamos la x.";
  if(/^\s*(Total|En total)/i.test(t)) return "Calculamos el total.";
  const plano = t.replace(/<[^>]+>/g,"").replace(/^\s*[a-e]\)\s*/i,"").replace(/^[➊➋➌➍➎\s]+/,"").trim();
  if(/datos nuevos/i.test(plano)) return "Primero calculamos los datos nuevos.";
  if(/^Otra forma/i.test(plano)) return "Lo resolvemos de otra forma.";
  if(/^¡Ojo!/.test(plano)) return "¡Cuidado con este detalle!";
  if(/^Ahora\b/i.test(plano)) return "Vemos qué cambia ahora.";
  if(/^\d[\d\s.,]*:\s*\d+[\d\s.,]*=.*(cada parte|por cada)/i.test(plano)) return "Calculamos cuánto vale cada parte.";
  if(/·.*=.*·.*=/.test(plano) && /€|partes|caramelos|balones/.test(plano)) return "Multiplicamos cada uno por sus partes.";
  const et = plano.match(/^([A-Za-zÁÉÍÓÚáéíóúñ][^:$→=]{2,32}):\s/);
  if(et) return "Ahora: " + et[1].trim().replace(/^./, c=>c.toLowerCase()).replace(/^(banco|tienda) (\w)$/i,(m,x,y)=>x+" "+y.toUpperCase()) + ".";
  if(/\$/.test(t)) return "Hacemos las operaciones.";
  return "";
}
const pG = p => (p && typeof p==="object" && p.g!==undefined) ? p.g : guiaAuto(pT(p));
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
  return (pasos||[]).map(p=>{ const g = pG(p); return `<li class="paso${ocultar?" oculto":""}"${g?` data-g="${esc(g)}"`:""}><span>${tx(cortarFlechas(pT(p)))}</span></li>`; }).join("");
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
  return String(s).split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$|<[^>]+>)/).map((t,k)=>{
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
    sv.setAttribute("class", "arcos" + (comoPaso ? " paso" : "")); if(comoPaso) sv.setAttribute("data-g", GUIA_ARCO);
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
        <circle cx="${mx}" cy="${my}" r="${em*0.48}" fill="${c}"/><text x="${mx}" y="${my+em*0.2}" text-anchor="middle" font-size="${em*0.62}" font-weight="900" fill="#fff" font-family="Nunito,system-ui,sans-serif">${r}</text>`;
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
  return `<div class="comp"><div class="q">🎯 Compruébalo · ${tx(c.q)}</div>${entrada}<div class="fb" id="${id}-fb"></div></div>`;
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
  fb.innerHTML = (ok ? "✅ <b>¡Bien!</b> " : "❌ <b>Todavía no.</b> ") + tx(ok ? c.explic : (c.pista || c.explic));
});


/* ---------- Asistente (la profe): en PROYECTAR los «Fíjate», trucos y avisos salen de la pantalla
   y los dice el asistente (bocadillo + voz). Así cada pantalla queda solo con el enunciado y la solución. ---------- */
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
    .replace(/(\d)\s*%/g,"$1 por ciento").replace(/×/g," por ").replace(/→/g,", ").replace(/[⚠️💡🪄🛒🍕🚌⚽📈📉👟🔧🛴👕📱🎮🚲🎒🧾📺🫒🏷✓]/gu," ")
    .replace(/&[a-z]+;/g," ").replace(/\s+/g," ").trim();
}
function textoBloque(b){
  if(b==null) return "";
  if(typeof b === "string") return b;
  if(b.lista) return b.lista.map(textoBloque).join(". ");
  if(b.html) return b.html;
  if(b.formula) return "$"+b.formula+"$";
  for(const k of NOTAS) if(b[k]!==undefined) return [].concat(b[k]).map(textoBloque).join(". ");
  return "";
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
let VOZ_ON = true; try{ VOZ_ON = localStorage.getItem("voz") !== "no"; }catch(e){}
function asistenteHTML(){
  return `<button class="asis" id="asis" hidden aria-label="La profe te dice algo"><img src="${AVATAR}" alt=""><span class="asis-n" id="asisN"></span></button>
    <div class="bocadillo" id="boca" hidden role="status" aria-label="La profe dice"><div class="boca-cab"><b>💬 La profe dice</b><span class="sp"></span><button class="pb" id="bocaVoz" aria-label="Voz encendida o apagada" title="Voz encendida / apagada">${VOZ_ON?"🔊":"🔇"}</button><button class="pb" id="bocaX" aria-label="Cerrar">✕</button></div><div id="bocaC"></div></div>`;
}
// La profe: antes de cada paso dice lo que hay que hacer; al terminar la pantalla dice el «Fíjate».
function asistente($){
  // La profe HABLA en cada paso, pero el bocadillo solo se abre si se pincha en ella (no tapa la pizarra).
  let notas = [], guia = "", hubo = false, ultimo = "";
  const decir = t => { ultimo = t; if(VOZ_ON) hablar(t); };
  const txtNotas = () => notas.map(textoBloque).join(". ");
  function pintarBoca(){
    const html = (guia ? `<p class="guia">👉 ${tx(guia)}</p>` : "") + notas.map(b=>bloque(b,"proyectar")).join("");
    $("bocaC").innerHTML = html;
    $("boca").classList.toggle("es-guia", !notas.length);
  }
  function abrir(){ pintarBoca(); $("boca").hidden = false; }
  function cerrar(){ $("boca").hidden = true; }
  function callar(){ if("speechSynthesis" in window) speechSynthesis.cancel(); }
  function visible(){
    $("asis").hidden = !(guia || notas.length);
    $("asisN").textContent = notas.length > 1 ? notas.length : "";
    $("asis").classList.toggle("habla", !!guia);
    if(!$("boca").hidden) pintarBoca();
  }
  $("asis").onclick = ()=>{
    if(!$("boca").hidden){ cerrar(); return; }
    abrir();
    decir(aVoz([guia, txtNotas()].filter(Boolean).join(". ")));
  };
  $("bocaX").onclick = cerrar;
  $("bocaVoz").onclick = ()=>{
    VOZ_ON = !VOZ_ON; try{ localStorage.setItem("voz", VOZ_ON ? "si" : "no"); }catch(e){}
    $("bocaVoz").textContent = VOZ_ON ? "🔊" : "🔇";
    if(!VOZ_ON) callar(); else if(ultimo) hablar(ultimo);
  };
  return {
    pantalla(n, sigEl){
      notas = n || []; hubo = !!sigEl; cerrar(); callar();
      guia = sigEl && sigEl.dataset.g ? sigEl.dataset.g : "";
      visible();
      $("asis").classList.remove("salta"); void $("asis").offsetWidth; if(!$("asis").hidden) $("asis").classList.add("salta");
      if(guia) decir(aVoz(guia));
    },
    paso(sigEl){
      guia = sigEl && sigEl.dataset.g ? sigEl.dataset.g : "";
      visible();
      if(guia) decir(aVoz(guia));
      else if(!sigEl && hubo && notas.length){ decir(aVoz(txtNotas())); $("asis").classList.remove("salta"); void $("asis").offsetWidth; $("asis").classList.add("salta"); }
      else callar();
    },
    cerrar(){ cerrar(); callar(); }
  };
}
const AVATAR = (window.TEMA_AVATAR || (document.querySelector('script[src*="tema.js"]')||{src:""}).src.replace(/tema\.js.*$/,"avatar.svg"));

/* ---------- Carga de un apartado ---------- */
const qs = new URLSearchParams(location.search);
// el apartado puede tener subapartados: ap=5.1, 5.2… (si se pide ap=5 y existe 5.1, se va al 5.1)
let AP = (qs.get("ap") || "1").replace(/[^0-9.]/g, "") || "1";
(function(){ const L = (TEMA.info && TEMA.info.apartados) || [];
  if(!L.some(a=>String(a.num)===AP) && L.some(a=>String(a.num)===AP+".1")) AP = AP + ".1"; })();
const MODO = ["proyectar","estudiar","clase","casa"].includes(qs.get("modo")) ? qs.get("modo") : (window.PAGINA || "estudiar");
TEMA.registrar = function(ap){ TEMA.ap = ap; arrancar(); };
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

/* Encaja el contenido en la pantalla sin scroll: ajusta el tamaño de letra */
function encajar(z, lam){
  const alto = z.clientHeight - parseFloat(getComputedStyle(z).paddingTop) - 12;
  const cabe = f => { lam.style.fontSize = f+"px"; return lam.offsetHeight <= alto && z.scrollWidth <= z.clientWidth + 1; };
  const grande = lam.querySelector(".todos.grande");
  const max = grande ? Math.min(66, Math.max(20, z.clientHeight/12, z.clientWidth/26)) : Math.min(56, Math.max(18, z.clientHeight/17, z.clientWidth/40));
  if(!cabe(max)){
    let lo = 8, hi = max;
    for(let k=0;k<14;k++){ const m=(lo+hi)/2; cabe(m) ? lo=m : hi=m; }
    cabe(lo);
  }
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
  ap._pre = esNum ? `${ap.num}.` : (ap.pref ? `${ap.pref}.` : "");
  ap._numSpan = esNum ? `<span class="num">${ap.num}.</span> ` : "";
  document.title = `${ap._nt} · ${TEMA.info.curso}`;
  if(MODO === "proyectar") proyectar(ap);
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
    <div class="est-cab"><a class="btn main" href="${url("proyectar")}">🖥 Proyectar en clase</a><button class="btn" onclick="print()">🖨 Imprimir</button>
      <details class="ind" ${innerWidth>700?"open":""}><summary>Índice del apartado</summary><div class="indice">${secs.map((l,i)=>`<a href="#s${i+1}">${tx(l.titulo)}</a>`).join("")}</div></details></div>
  </div></header><div class="wrap">`;
  if(portada) h += `<section class="est-sec">${portada.cuerpo.map(b=>bloque(b,"estudiar")).join("")}</section>`;
  secs.forEach((l,i)=>{
    h += `<section class="est-sec" id="s${i+1}"><h2><small>${ap._pre}${i+1}</small>${tx(l.titulo)}</h2>${l.cuerpo.map(b=>bloque(b,"estudiar")).join("")}</section>`;
  });
  if(ap.videos && ap.videos.length){
    h += `<section class="est-sec"><h2>▶ Vídeos explicativos</h2><div class="video">${ap.videos.map(v=>`<a class="btn" href="${v.url}" target="_blank" rel="noopener">▶ ${v.t}</a>`).join("")}</div></section>`;
  }
  h += camino(ap, "estudiar") + `</div>`;
  h += `<a class="arriba" href="#" aria-label="Volver arriba">↑</a>`;
  if(ap.autoeval) h += `<div class="marcador" id="marc"></div>`;
  document.body.innerHTML = h; prepArcos(document.body, false);
  if(ap.autoeval){
    const N = Object.keys(TEMA._comp||{}).length;
    TEMA.marcador = ()=>{
      const r = Object.values(TEMA._res||{}), hechas = r.length, bien = r.filter(Boolean).length;
      const fin = hechas === N;
      document.getElementById("marc").innerHTML = `<b>${fin?"🏁 Resultado final":"📊 Tu marcador"}</b><span>Respondidas: ${hechas} / ${N}</span><span>Bien a la primera: <b>${bien}</b></span>` +
        (fin ? `<span class="nota">Nota: <b>${(bien/N*10).toFixed(1).replace(".",",")}</b> / 10</span>` : "") +
        `<button class="btn" onclick="location.reload()">🔄 Repetir</button>`;
    };
    TEMA.marcador();
  }
  if(location.hash.length > 1){ const d = document.getElementById(location.hash.slice(1)); if(d) setTimeout(()=>d.scrollIntoView(), 50); }
}

/* ===================== MODO PROYECTAR ===================== */
function proyectar(ap){
  document.body.className = "proy";
  const L = ap.laminas.filter(l=>!l.soloEstudio);
  let i = Math.min(Math.max(parseInt(location.hash.slice(1)||"1",10)-1,0), L.length-1);
  document.body.innerHTML = `<div class="proy-app">
    <header class="proy-cab"><div class="linea"><a href="${url("estudiar")}" title="Salir del modo proyectar">✕</a>
      <span>${TEMA.info.curso} · ${ap._nt}</span><span class="sp"></span><span id="cont" class="cont" style="color:#fff"></span></div>
      <h2 id="tit"></h2><div class="barra"><i id="bar"></i></div></header>
    <div class="lamina-zona" id="zona"><div class="lamina" id="lam"></div></div>
    <div class="proy-bot">
      <button class="pb" id="ant" aria-label="Pantalla anterior">◀</button>
      <button class="pb paso-b" id="paso" aria-label="Mostrar el siguiente paso">👣 Siguiente paso</button>
      <button class="pb prim" id="sig" aria-label="Pantalla siguiente">▶</button>
      <button class="pb" id="fs" aria-label="Pantalla completa" title="Pantalla completa (F)">⛶</button>
      <button class="pb" id="menu" aria-label="Índice de pantallas" title="Índice de pantallas">☰</button>
    </div></div>
    ${asistenteHTML()}
    <div class="velo" id="velo" hidden></div>
    <div class="menu-p" id="menuP" hidden><div class="menu-c"><div class="menu-h"><b>Pantallas del apartado</b><button class="pb" id="cerrar" aria-label="Cerrar">✕</button></div>
      <ol>${L.map((l,k)=>`<li><button data-k="${k}">${l.portada?"Portada":tx(l.titulo)}</button></li>`).join("")}</ol>
      <p class="atajos">⌨️ <b>→</b> o <b>espacio</b>: siguiente paso / pantalla · <b>←</b>: atrás · <b>Inicio/Fin</b>: primera / última · <b>F</b>: pantalla completa · <b>B</b>: pantalla en blanco · <b>P</b>: la profe te dice algo (💬)</p></div></div>`;
  const $ = id=>document.getElementById(id);
  // orden de aparición: data-o (texto y capas de una gráfica sincronizados) o, si no hay, el orden del documento
  function pasosOcultos(){ return [...$("lam").querySelectorAll(".paso.oculto")].map((e,k)=>[e, e.dataset.o!==undefined ? +e.dataset.o : 1000+k]).sort((a,b)=>a[1]-b[1]).map(x=>x[0]); }
  const A = asistente($);
  function pintar(){
    const l = L[i];
    $("tit").innerHTML = l.portada ? TEMA.info.tema : tx(l.titulo);
    const sep = l.portada ? {main:l.cuerpo, notas:[]} : separar(l.cuerpo);
    $("lam").innerHTML = l.portada
      ? `<div class="portada"><h2>${ap._numSpan}${ap.titulo}</h2>${sep.main.map(b=>bloque(b,"proyectar")).join("")}</div>`
      : sep.main.map(b=>bloque(b,"proyectar")).join("");
    prepArcos($("lam"), true);
    $("lam").querySelectorAll(".paso").forEach(p=>p.classList.add("oculto"));
    A.pantalla(sep.notas, pasosOcultos()[0]);
    $("zona").scrollTop = 0;
    ajustar();
    $("cont").textContent = `${i+1} / ${L.length}`;
    $("bar").style.width = ((i+1)/L.length*100)+"%";
    $("ant").disabled = i===0;
    history.replaceState(null,"","#"+(i+1));
    actualizar();
  }
  // Ajuste automático: reduce la letra hasta que la pantalla quepa sin scroll
  // (los pasos ocultos ya ocupan su sitio, así que no salta al mostrarlos).
  function ajustar(){
    const lam = $("lam"), z = $("zona");
    const alto = z.clientHeight - parseFloat(getComputedStyle(z).paddingTop) - 12;
    const cabe = f => { lam.style.fontSize = f+"px"; return lam.offsetHeight <= alto && z.scrollWidth <= z.clientWidth + 1; };
    const max = Math.min(54, Math.max(18, z.clientHeight/19, z.clientWidth/42));
    if(!cabe(max)){
      let lo = 8, hi = max;
      for(let k=0;k<14;k++){ const m=(lo+hi)/2; cabe(m) ? lo=m : hi=m; }
      cabe(lo);
    }
    dibujaArcos(lam);
  }
  if(window.ResizeObserver) new ResizeObserver(()=>ajustar()).observe(document.getElementById("zona")); else addEventListener("resize", ajustar);
  if(document.fonts && document.fonts.ready){ document.fonts.ready.then(ajustar); if(document.fonts.addEventListener) document.fonts.addEventListener("loadingdone", ajustar); } setTimeout(ajustar, 800);
  // al terminar: ejercicios de clase o, si el tema no los tiene, el destino que indique info.final (p. ej. un buscador)
  const fin = ap.clase ? {t:"✏️ Ejercicios de clase ▶", u:url("clase")} : (TEMA.info.final ? {t:TEMA.info.final.t+" ▶", u:TEMA.info.final.url} : null);
  function actualizar(){
    const n = pasosOcultos().length;
    $("paso").style.display = $("lam").querySelector(".paso") ? "" : "none";
    $("paso").disabled = n===0;
    $("paso").textContent = n ? `👣 Siguiente paso (${n})` : "✓ Todo a la vista";
    const ult = i===L.length-1;
    $("sig").textContent = ult && fin ? fin.t : "▶";
    $("sig").classList.toggle("ir-clase", ult && !!fin);
  }
  function verPaso(){
    const p = pasosOcultos()[0]; if(!p) return false;
    $("lam").querySelectorAll(".actual").forEach(x=>x.classList.remove("actual"));
    // los elementos con el mismo número de orden salen a la vez (el paso escrito y su dibujo)
    const grupo = p.dataset.o!==undefined ? pasosOcultos().filter(q=>q.dataset.o===p.dataset.o) : [p];
    grupo.forEach(q=>{ q.classList.remove("oculto"); q.classList.add("nuevo"); if(q.tagName==="LI") q.classList.add("actual"); });
    actualizar(); A.paso(pasosOcultos()[0]); return true;
  }
  function sig(){ if(i<L.length-1){ i++; pintar(); } else if(fin) location.href = fin.u; }
  function ant(){ if(i>0){ i--; pintar(); } }
  function avanzar(){ if(window.EST && EST.avanza && EST.avanza($("lam"))) return; if(!verPaso()) sig(); }
  $("sig").onclick = sig; $("ant").onclick = ant; $("paso").onclick = verPaso;
  $("fs").onclick = pantallaCompleta;
  document.addEventListener("keydown", e=>{
    if(e.target.closest("input,textarea")) return;
    if(!$("velo").hidden){ $("velo").hidden = true; return; }
    if(e.key==="Escape" && !menuP.hidden){ menuP.hidden = true; return; }
    if(e.key==="b"||e.key==="B"){ $("velo").hidden = false; return; }
    if(e.key==="Home"){ i=0; pintar(); return; }
    if(e.key==="End"){ i=L.length-1; pintar(); return; }
    if(["ArrowRight","PageDown"," ","Enter"].includes(e.key)){ e.preventDefault(); e.key==="ArrowRight"||e.key==="PageDown" ? sig() : avanzar(); }
    else if(["ArrowLeft","PageUp"].includes(e.key)){ e.preventDefault(); ant(); }
    else if(e.key==="ArrowDown"){ e.preventDefault(); verPaso(); }
    else if(e.key==="f"||e.key==="F"){ $("fs").click(); }
    else if(e.key==="p"||e.key==="P"){ $("asis").click(); }
  });
  // deslizar el dedo en tablet o pizarra táctil
  let x0=null; document.addEventListener("touchstart",e=>{x0=e.touches[0].clientX},{passive:true});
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
  const sig = siguienteAp();
  const paso = (k, ico, t, href, d) => `<a class="cam-p ${aqui===k?"aqui":""}" href="${href}"><span class="cam-i">${ico}</span><b>${t}</b><small>${d}</small></a>`;
  return `<nav class="camino" aria-label="Pasos de la sesión">
    ${paso("estudiar","📘","1. Explicación",url("estudiar"),"Apuntes del apartado")}
    ${ap.clase?paso("clase","✏️","2. Ejercicios de clase",url("clase"),`${ap.clase.length} ejercicios: todos juntos y corrección uno a uno`):""}
    ${ap.casa?(ap.bateria?paso("casa","📋","2. Batería",url("casa"),`${ap.casa.length} ejercicios con soluciones para preparar el trabajo`):ap.num==="R"?paso("casa","📋","2. Ejercicios de repaso",url("casa"),`${ap.casa.length} ejercicios con soluciones: de aquí sale el control`):paso("casa","🏠","3. Tareas para casa",url("casa"),`${ap.casa.length} ejercicios con soluciones`)):""}
    ${!ap.clase && TEMA.info.final ? paso("fin","🔎","2. "+TEMA.info.final.t,TEMA.info.final.url,TEMA.info.final.d||"") : ""}
  </nav>
  <div class="cam-pie"><a class="btn" href="./">← Volver al tema</a>${sig?`<a class="btn main" href="apuntes.html?ap=${sig.num}">Apartado ${sig.num}: ${sig.titulo} →</a>`:""}</div>`;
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
    <header class="proy-cab"><div class="linea"><a href="./" title="Volver al tema">✕</a>
      <span>✏️ Ejercicios de clase · ${ap._nt}</span><span class="sp"></span><span id="cont" class="cont" style="color:#fff"></span></div>
      <div class="cab-fila"><h2 id="tit"></h2>
        <div class="crono" id="crono" title="Cronómetro: una ayuda para organizarse, no un límite">
          <button id="cMenos" aria-label="Un minuto menos">−</button><span id="cT">00:00</span><button id="cMas" aria-label="Un minuto más">+</button>
          <button id="cPlay" class="c-play" aria-label="Iniciar o pausar">▶</button><button id="cReset" aria-label="Reiniciar">↺</button></div></div>
      <div class="barra"><i id="bar"></i></div></header>
    <div class="lamina-zona" id="zona"><div class="lamina" id="lam"></div></div>
    <div class="proy-bot">
      <button class="pb" id="ant" aria-label="Anterior">◀</button>
      <button class="pb" id="todos">📋 Enunciados</button>
      <button class="pb" id="tam" title="Enunciados por pantallas (grandes) o todos juntos">🔍 Todos juntos</button>
      <button class="pb paso-b" id="paso">👣 Siguiente paso</button>
      <button class="pb ver-sol" id="verTodo">👁 Ver toda la solución</button>
      <button class="pb prim" id="sig" aria-label="Siguiente">▶</button>
      <button class="pb" id="fs" aria-label="Pantalla completa" title="Pantalla completa (F)">⛶</button>
    </div></div>${asistenteHTML()}`;
  const $ = id=>document.getElementById(id), z=$("zona"), lam=$("lam");
  const A = asistente($);

  /* --- cronómetro (uno para toda la sesión): cuenta atrás orientativa; al llegar a 0 sigue sumando --- */
  const T = {total:0, quedan:0, va:false, iv:null};
  const mmss = s => { const a=Math.abs(s); return (s<0?"+":"") + String(Math.floor(a/60)).padStart(2,"0")+":"+String(a%60).padStart(2,"0"); };
  function pintaT(){ $("cT").textContent = mmss(T.quedan); $("crono").classList.toggle("fin", T.quedan<=0 && T.total>0); $("crono").classList.toggle("va", T.va); $("cPlay").textContent = T.va ? "⏸" : "▶"; }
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
    $("cont").textContent = i<0 ? (NP()>1 ? `Enunciados · pantalla ${pg+1} de ${NP()}` : "Enunciados") : i<E.length ? `Corrección ${ap._pre}${i+1} · ${i+1} de ${E.length}` : "✓";
    $("bar").style.width = (i<0 ? 0 : Math.min(i+1,E.length)/E.length*100)+"%";
    history.replaceState(null,"", i<0 ? (pg ? "#todos-"+(pg+1) : "#todos") : "#"+(i+1));
    if(i<0){
      const a = pg*POR(), b = Math.min(a+POR(), E.length);
      const rango = juntos || E.length<=PP ? `${E.length} ejercicios` : `${ap._pre}${a+1}${b-a>1?(b-a>2?"–":" y ")+ap._pre+b:""} de ${E.length}`;
      $("tit").innerHTML = `Ejercicios <span class="de">· ${rango} · unos ${minTotal} min</span>`;
      const pags = NP()>1 ? `<div class="t-pags">${Array.from({length:NP()},(_,k)=>`<button data-p="${k}" class="${k===pg?"on":""}">${ap._pre}${k*POR()+1}${Math.min((k+1)*POR(),E.length)>k*POR()+1?"–"+Math.min((k+1)*POR(),E.length):""}</button>`).join("")}</div>` : "";
      lam.innerHTML = `<div class="todos ${juntos?"":"grande"+(PP>2&&b-a>2?" cuatro":"")}">${E.slice(a,b).map((e,k)=>`<div class="t-ej"><div class="t-cab"><span class="t-n">${ap._pre}${a+k+1}</span>${nivel(e)}</div><div>${tx(e.enun)}</div></div>`).join("")}</div>${pags}`;
      lam.querySelectorAll(".t-pags button").forEach(x=>x.onclick=()=>{ pg=+x.dataset.p; pintar(); });
    } else if(i===E.length){
      $("tit").innerHTML = "¡Corrección terminada!";
      const sig = siguienteAp();
      lam.innerHTML = `<div class="final-act"><div class="gran">🎉</div><p>Habéis hecho y corregido los <b>${E.length} ejercicios de clase</b> ${ap._del}.</p>
        ${TEMA.info.notaClase?`<p class="nota-clase">${TEMA.info.notaClase}</p>`:""}
        <div class="final-bot">${ap.casa?`<a class="pb paso-b" href="${url("casa")}">🏠 Tareas para casa</a>`:""}
        <a class="pb" href="${url("proyectar")}">📘 Repasar la explicación</a>
        ${sig?`<a class="pb prim" href="apuntes.html?ap=${sig.num}&modo=proyectar">Apartado ${sig.num} ▶</a>`:""}</div></div>`;
    } else {
      const e = E[i];
      $("tit").innerHTML = `Corrección · Ejercicio ${ap._pre}${i+1} ${nivel(e)}`;
      lam.innerHTML = `<div class="enun-act paso oculto marca" data-g="${esc(GUIA_LEER)}">${tx(marcar(e.enun))}</div>
        <div class="sol-act"><span class="etq">✅ Solución</span>
          <ol class="pasos${e.lineal?" lineal":""}">${pasosHTML(e.pasos, true)}</ol>
          ${e.res?`<div class="res paso oculto" data-g="${esc(GUIA_RES)}">${tx(e.res)}</div>`:""}</div>`;
      prepArcos(lam, true);
      lam.querySelectorAll("svg.arcos").forEach(x=>x.classList.add("oculto"));
    }
    actualizar(); encajar(z, lam);
    if(i>=0 && i<E.length) A.pantalla([], ocultos()[0]); else A.pantalla([], null);
  }
  function actualizar(){
    const corr = i>=0 && i<E.length, n = ocultos().length;
    $("ant").disabled = i<0;
    $("sig").disabled = i===E.length;
    $("ant").disabled = i<0 && pg===0;
    const masPags = i<0 && pg<NP()-1;
    $("sig").textContent = masPags ? "Siguientes ▶" : i<0 ? "✅ Empezar a corregir ▶" : i===E.length-1 ? "Terminar ▶" : "▶";
    $("sig").classList.toggle("ir-clase", i<0 && !masPags);
    $("todos").style.display = i<0 ? "none" : "";
    $("tam").style.display = i<0 && E.length>2 ? "" : "none";
    $("tam").textContent = juntos ? "🔍 Más grandes" : "🔍 Todos juntos";
    $("paso").style.display = corr ? "" : "none";
    $("verTodo").style.display = (corr && n) ? "" : "none";
    $("paso").disabled = n===0;
    $("paso").textContent = n ? "👣 Siguiente paso" : "✓ Corregido";
  }
  function verPaso(){
    const p = ocultos()[0]; if(!p) return false;
    lam.querySelectorAll(".actual").forEach(x=>x.classList.remove("actual"));
    // los elementos con el mismo número de orden salen a la vez (el paso escrito y su dibujo)
    const grupo = p.dataset.o!==undefined ? ocultos().filter(q=>q.dataset.o===p.dataset.o) : [p];
    grupo.forEach(q=>{ q.classList.remove("oculto"); q.classList.add("nuevo"); if(q.tagName==="LI") q.classList.add("actual"); });
    actualizar(); A.paso(ocultos()[0]); return true;
  }
  function verTodo(){ lam.querySelectorAll(".actual").forEach(x=>x.classList.remove("actual")); ocultos().forEach(p=>p.classList.remove("oculto")); actualizar(); A.cerrar(); }
  const sig = ()=>{ if(i<0 && pg<NP()-1){ pg++; pintar(); } else if(i<E.length){ i++; pintar(); } },
        ant = ()=>{ if(i<0){ if(pg>0){ pg--; pintar(); } } else { i--; if(i<0) pg=NP()-1; pintar(); } };
  $("sig").onclick = sig; $("ant").onclick = ant; $("paso").onclick = verPaso; $("verTodo").onclick = verTodo;
  $("todos").onclick = ()=>{ i=-1; pg=0; pintar(); };
  $("tam").onclick = ()=>{ juntos=!juntos; pg=0; try{ localStorage.setItem("clase-juntos", juntos?"1":"0"); }catch(err){} pintar(); };
  $("fs").onclick = pantallaCompleta;
  document.addEventListener("keydown", e=>{
    if(e.target.closest("input,textarea")) return;
    if(e.key==="ArrowRight"||e.key==="PageDown"){ e.preventDefault(); sig(); }
    else if(e.key==="ArrowLeft"||e.key==="PageUp"){ e.preventDefault(); ant(); }
    else if(e.key===" "||e.key==="Enter"||e.key==="ArrowDown"){ e.preventDefault(); if(i<0||!verPaso()) sig(); }
    else if(e.key==="s"||e.key==="S"){ verTodo(); }
    else if(e.key==="t"||e.key==="T"){ playT(); }
    else if(e.key==="f"||e.key==="F"){ $("fs").click(); }
    else if(e.key==="p"||e.key==="P"){ $("asis").click(); }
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
  const NIV = [["Básico","🟢 Ejercicios básicos"],["Consolidación","🔵 Para consolidar"],["Problema","🟠 Problemas"],["Para pensar","🔴 Para pensar más"]];
  let h = `<header class="hero"><div class="wrap">
    <nav class="migas"><a href="../../index.html">Inicio</a><span>›</span><a href="../../${TEMA.info.cursoUrl||"3eso.html"}">${TEMA.info.curso}</a><span>›</span><a href="./">${TEMA.info.tema}</a></nav>
    <div class="kicker">${bat ? "Trabajo final" : rep ? "📋 Repaso para el control" : "🏠 Tareas para casa · "+ap._ap}</div>
    <h1>${bat ? `Batería: ${E.length} ejercicios para preparar el trabajo` : rep ? `Los ${E.length} ejercicios de repaso` : ap._nt}</h1>
    <p class="lead">${bat ? "Van en el orden del trabajo: preparar, limpiar, tabla, gráficos, medidas y conclusiones. " : rep ? "De aquí salen los ejercicios del control: hazlos todos. " : ""}Hazlos en tu cuaderno y después comprueba. Si te atascas, abre la solución <b>paso a paso</b>: mira solo el primer paso e intenta seguir tú.</p>
    <div class="est-cab"><a class="btn main" href="${url("estudiar")}">📘 Repasar la explicación</a><button class="btn" onclick="print()">🖨 Imprimir</button></div>
  </div></header><div class="wrap">`;
  let n = 0;
  // niveles propios (Reto, N1, 1 punto…) después de los habituales, en el orden en que aparecen
  const propios = [...new Set(E.map(e=>e.nivel||"Básico"))].filter(k=>!NIV.some(x=>x[0]===k)).map(k=>[k,(rep||bat?"":"⭐ ")+k]);
  const unico = !E.some(e=>NIV.some(x=>x[0]===(e.nivel||"Básico"))) && ap.casa === undefined;
  (unico ? [["*", "📝 Ejercicios"]] : NIV.concat(propios)).forEach(([k,t])=>{
    const L = k==="*" ? E : E.filter(e=>(e.nivel||"Básico")===k); if(!L.length) return;
    h += `<section class="est-sec"><h2>${t}</h2>` + L.map(e=>{ n++; return `<div class="tarea" id="t${n}">
      <div class="t-enun"><span class="t-num">${ap._pre}${n}</span><div>${tx(e.enun)}</div></div>
      <div class="t-bot"><button class="btn t-paso" data-t="${n}">👣 Ver el primer paso</button><button class="btn t-todo" data-t="${n}">Ver toda la solución</button></div>
      <div class="t-sol" hidden><ol class="pasos">${pasosHTML(e.pasos, true)}</ol>${e.res?`<div class="res paso oculto">${tx(e.res)}</div>`:""}</div></div>`; }).join("") + `</section>`;
  });
  h += camino(ap, "casa") + `</div><a class="arriba" href="#" aria-label="Volver arriba">↑</a>`;
  document.body.innerHTML = h; prepArcos(document.body, false);
  document.addEventListener("click", ev=>{
    const b = ev.target.closest(".t-paso,.t-todo"); if(!b) return;
    const t = document.getElementById("t"+b.dataset.t), box = t.querySelector(".t-sol"); box.hidden = false;
    const oc = [...box.querySelectorAll(".paso.oculto")];
    if(b.classList.contains("t-todo")) oc.forEach(p=>p.classList.remove("oculto")); else if(oc[0]) oc[0].classList.remove("oculto");
    const quedan = box.querySelectorAll(".paso.oculto").length;
    t.querySelector(".t-paso").textContent = quedan ? `👣 Siguiente paso (${quedan})` : "✓ Solución completa";
    t.querySelector(".t-paso").disabled = !quedan; t.querySelector(".t-todo").style.display = quedan ? "" : "none";
  });
}

if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", cargar); else cargar();
})();
