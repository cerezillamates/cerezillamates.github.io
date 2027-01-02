/* bateria.js — batería tipo test para preparar el trabajo final.
   · El alumno escribe su nombre y hace las preguntas de una en una. Si no sabe una, primero sale una pista (cuenta como intento) y solo después puede ver la solución (0 puntos).
   · Si sale de la pantalla (otra pestaña, otra ventana u otra aplicación) o la recarga, empieza de nuevo.
   · Si falla: retroalimentación de esa respuesta (o una pista); al segundo fallo, una pista más clara.
   · Puntos: 0,5 a la primera, 0,25 a la segunda y 0 después. Al terminar: nota sobre 10 y un CÓDIGO
     que se pega en la tarea de Moodle. La profesora comprueba el código (nombre + nota) en modo profesora.
   · No se guarda nada fuera del navegador (localStorage, para no perder lo hecho si se recarga).
   · Cada pregunta tiene su dirección, bateria.html#7: se practica sola, sin nota ni nombre, y pasando la hoja se va a las demás.
   · Sale en la ficha de la carpeta (marco.css y pasa-hoja.js): lo que no cabe sigue en la hoja siguiente.
   Datos: contenido/ap21.js → TEMA.registrar({ test:[ {sec, q, opciones?, ok?, sol?, tol?, unidad?, retro?, pista, pista2?, explic} ] }) */
(function(){
const info = TEMA.info, B = info.bateria || null;   // B: batería de otro tema {k, h1, intro, pista}; sin B, la de Estadística de siempre
/* B.mezcla: repaso de varios temas (repaso.js); en cada pregunta, url es la ficha de su tema */
const AMBITO = info.curso + (B ? "|" + info.tema : ""), CLAVE = "bateria-" + AMBITO;
const SAL = "cerezo-mates-2026";
let T = null;
TEMA.registrar = ap => { T = ap; };

/* ---------- KaTeX ---------- */
function tex(s, d){ try { return katex.renderToString(s, {displayMode:!!d, throwOnError:false}); } catch(e){ return s; } }
function tx(h){ return String(h==null?"":h).replace(/\$\$([\s\S]+?)\$\$/g,(_,m)=>tex(m,true)).replace(/\$([^$\n]+?)\$/g,(_,m)=>tex(m,false)); }

/* ---------- código de comprobación ---------- */
const norm = s => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-zñ ]/g," ").replace(/\s+/g," ").trim();
function fnv(s){ let h = 0x811c9dc5; for(let i=0;i<s.length;i++){ h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h >>> 0; }
const ALF = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
function codigo(nombre, cuartos){
  let h = fnv(`${SAL}|${AMBITO}|${norm(nombre)}|${cuartos}`), c = "";
  for(let k=0;k<6;k++){ c += ALF[h % 32]; h = Math.floor(h/32) ^ fnv(c+SAL); h >>>= 0; }
  return c.slice(0,3) + "-" + c.slice(3);
}
const notaTxt = q => (q/4).toLocaleString("es-ES",{maximumFractionDigits:2});

/* ---------- estado ---------- */
const lee = () => { try { return JSON.parse(localStorage.getItem(CLAVE)) || null; } catch(e){ return null; } };
const guarda = () => { if(practica) return; try { localStorage.setItem(CLAVE, JSON.stringify(E)); } catch(e){} };
let E = null;   // {nombre, i, intentos:[], cuartos:[], hecho:[]}

const raiz = document.getElementById("bat");
const curso = (location.pathname.match(/([1-4]eso(?:-a)?|1bach-ccss|1bach-ciencias)\/[^/]*\/[^/]*$/) || [])[1];
document.body.classList.add("marco"); document.body.style.setProperty("--tema", info.color || COLOR_TEMA(curso, (TEMA.info && TEMA.info.num) || TEMA.num));
raiz.innerHTML = `<header class="m-cab"><a class="m-volver" href="${info.vuelve || "index.html"}">${info.tema}</a></header><div class="m-carpeta"><div class="m-hoja"><main class="m-papel"><div class="m-flujo"></div><div class="bt-pie"></div></main></div></div>`;
const flujo = raiz.querySelector(".m-flujo"), pie = raiz.querySelector(".bt-pie"), papel = raiz.querySelector(".m-papel");
let H = {n:1, i:0, pon(){}}, practica = false;
const vigila = vigilaHojas(() => flujo, () => reparte(H.i));
function reparte(i){ vigila(); H = reparteHojas(flujo); H.pon(i || 0); papel.classList.toggle("m-sigue", H.i < H.n - 1); hojas.esquina(); }
const vecina = d => practica && T.test[E.i + d];
const hojas = pasaHoja({hoja: raiz.querySelector(".m-hoja"), papel: () => papel, hay: d => (H.i + d >= 0 && H.i + d < H.n) || !!vecina(d), libre: () => true, fuera: () => "",
  ir(d){ const de = H.i, e = E, a = k => { H.pon(k); papel.classList.toggle("m-sigue", H.i < H.n - 1); hojas.esquina(); };
    if(de + d >= 0 && de + d < H.n){ a(de + d); return () => a(de); }
    const otra = (k, h) => { E = nuevo(""); E.i = k; history.replaceState(null, "", "#" + (k + 1)); pregunta(); if(h) a(h); };
    otra(e.i + d); return () => otra(e.i, de); }});
let cambio; addEventListener("resize", () => { clearTimeout(cambio); cambio = setTimeout(() => reparte(H.i), 120); });
function pinta(h, botones){ flujo.innerHTML = h; pie.innerHTML = botones || ""; reparte(0); }
/* lo que se acaba de escribir puede haber quedado en otra hoja */
function ensena(x){ reparte(H.i); const f = flujo.getBoundingClientRect(), y = x.getBoundingClientRect().top - f.top + flujo.scrollTop; const k = Math.floor((y + 2) / flujo.clientHeight); if(k !== H.i){ H.pon(k); papel.classList.toggle("m-sigue", H.i < H.n - 1); hojas.esquina(); } }

/* lo que vale una pregunta a la primera, en cuartos de punto: 2 si son 20 y 4 si son 10 */
const vale = () => 40 / T.test.length;
const nuevo = nombre => ({nombre, i:0, intentos:T.test.map(()=>0), cuartos:T.test.map(()=>0), hecho:T.test.map(()=>false), saltada:T.test.map(()=>false)});

/* ---------- si sale de la pantalla, empieza de nuevo ---------- */
let enCurso = false;
function salir(){
  if(!enCurso) return;
  enCurso = false; E = null;
  try { const prev = lee(); localStorage.setItem(CLAVE, JSON.stringify({nombre: prev && prev.nombre, salio:true})); } catch(e){}
  inicio();
}
document.addEventListener("visibilitychange", () => { if(document.hidden) salir(); });
window.addEventListener("blur", salir);
window.addEventListener("pagehide", salir);

function inicio(){
  enCurso = false;
  const prev = lee(), salio = !!(prev && (prev.salio || (prev.i>0 && prev.i<T.test.length)));
  let ult = null; try { ult = JSON.parse(localStorage.getItem(CLAVE + "-ult")); } catch(e){}   // la última nota, por si se cerró antes de copiar el código
  practica = false;
  pinta(`<section class="bt-card">
    <h1 class="m-tit"><span>${B ? B.k : "Batería para el trabajo final"}</span></h1>
    <p>${B && B.mezcla ? B.mezcla : info.curso + ", " + info.tema}. Son ${T.test.length} preguntas de ${notaTxt(vale())} punto${vale() === 4 ? "" : "s"}. ${B ? "Ten a mano papel y calculadora. " : ""}Si fallas, lee la pista: a la segunda vale ${notaTxt(vale()/2)}.</p>
    <p>Al final sale tu nota y un <b>código</b> para la tarea de Moodle.</p>
    <p class="bt-regla">No salgas de esta pantalla: si cambias de pestaña o recargas, empiezas de nuevo.</p>
    ${ult ? `<p class="bt-ult">${esc(ult.n)}, tu última nota: <b>${notaTxt(ult.t)}</b>. Código: <b>${codigo(ult.n, ult.t)}</b></p>` : ""}
    ${salio ? `<p class="bt-aviso">Saliste de la pantalla durante la batería: empiezas de nuevo.</p>` : ""}
    <label class="bt-l">Nombre y apellidos <input id="nom" autocomplete="name" value="${prev&&prev.nombre?esc(prev.nombre):""}"></label>
    <p class="bt-aviso" id="av" hidden>Escribe tu nombre y tus apellidos: el código va unido a tu nombre.</p>
  </section>${verificador()}`, `<a class="bt-b" href="#1">Practicar sin nota</a><button class="bt-b main" id="empezar">Empezar</button>`);
  const nom = () => document.getElementById("nom").value.trim();
  const ok = () => { if(nom().split(/\s+/).length < 2){ document.getElementById("av").hidden = false; reparte(H.i); return false; } return true; };
  document.getElementById("empezar").onclick = () => { if(!ok()) return; E = nuevo(nom()); guarda(); pregunta(); };
  activaVerificador();
}
const esc = s => String(s).replace(/[&<>"]/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

/* lo que escribe el alumno: coma o punto, fracción (3/4), número mixto (2 1/2), miles (12.000 o 12 000), signo menos de cualquier tipo,
   con su unidad o sin ella, con «x =» delante; en las probabilidades, también en %. Lo que no es un solo número da NaN: se avisa y no cuenta como fallo */
const UNI = [["%"], ["°","º","grados"], ["°c","ºc","grados","°","º"], ["€","euros","euro"], ["h","horas","hora"], ["min","minutos","minuto"], ["s","segundos","segundo"], ["l","litros","litro"],
  ["cm","centímetros","centimetros"], ["m","metros","metro"], ["km","kilómetros","kilometros"], ["mm","milímetros","milimetros"], ["kg","kilos","kilo","kilogramos"], ["g","gramos"], ["ha","hectáreas","hectareas"],
  ["cm²","cm2","cm^2"], ["m²","m2","m^2"], ["cm³","cm3","cm^3"], ["€/día","€/dia"], ["unidades cuadradas","u²","u2"]];
const un1 = "(?:\\d+(?:[.,]\\d+)?|[.,]\\d+)";
function numero(s){
  if(/^-?\d{1,3}([. ]\d{3})+(,\d+)?$/.test(s)) s = s.replace(/[. ]/g, "");      // miles
  let q = new RegExp("^(-?) ?(" + un1 + ") ?/ ?(-?) ?(" + un1 + ")$").exec(s); const n = x => parseFloat(x.replace(",", "."));
  if(q) return (q[1] ? -1 : 1) * (q[3] ? -1 : 1) * n(q[2]) / n(q[4]);
  q = /^(-?) ?(\d+) (\d+) ?\/ ?(\d+)$/.exec(s); if(q) return (q[1] ? -1 : 1) * (+q[2] + q[3]/q[4]);
  q = new RegExp("^(-?) ?(" + un1 + ")$").exec(s); return q ? (q[1] ? -1 : 1) * n(q[2]) : NaN; }
function lee1(s, p){
  s = s.toLowerCase().replace(/[−–—‐‑]/g, "-").replace(/\s+/g, " ").trim();
  const nom = (/\$([a-zσ])\$[^$]*$/.exec(p.q) || [, "x"])[1]; if(s.startsWith(nom) && /^. ?=/.test(s)) s = s.slice(1).trim();
  s = s.replace(/^= ?/, "").replace(/^\+ ?/, "");
  const u = (p.unidad || "").toLowerCase(), suyas = u ? [u, u.replace(/s$/, ""), ...[].concat(...UNI.filter(g => g[0] === u || g.slice(1).includes(u) && !u.startsWith("°")))] : [];
  const q = /^([-\d.,\/ ]*\d)(?: ?([^\d.,\/ -].*))?$/.exec(s); if(!q) return NaN;
  const v = numero(q[1].trim());
  if(!q[2] || suyas.includes(q[2])) return /^-?\d{1,3}\.\d{3}$/.test(q[1].trim()) && Math.abs(p.sol) < 1000 ? parseFloat(q[1]) : v;
  if(q[2] === "%" && !u && p.sol > 0 && p.sol < 1) return v/100;
  return NaN; }
const acierta = (v, p) => Math.abs(v - p.sol) <= (p.tol || 0) + 1e-9;
/* en los temas nuevos las opciones salen en distinto orden cada vez */
function orden(p){ const r = p.opciones.map((_,k)=>k); if(B) for(let k=r.length-1;k>0;k--){ const j = Math.floor(Math.random()*(k+1)); [r[k],r[j]] = [r[j],r[k]]; } return r; }
function pregunta(){
  while(E.i < T.test.length && E.hecho[E.i]) E.i++;   // si recargó después de acertar
  if(E.i >= T.test.length){ guarda(); final(); return; }
  const i = E.i, p = T.test[i], N = T.test.length;
  const total = E.cuartos.reduce((a,b)=>a+b,0);
  enCurso = !practica;
  const campo = p.opciones
    ? `<div class="bt-ops">${orden(p).map(k=>`<button class="bt-op" data-k="${k}">${tx(p.opciones[k])}</button>`).join("")}</div>`
    : `<div class="bt-num"><input id="r" inputmode="decimal" autocomplete="off" placeholder="tu resultado"><button class="bt-b bt-signo" id="signo" type="button" aria-label="Cambiar el signo">+/−</button>${p.unidad?`<span>${p.unidad}</span>`:""}<button class="bt-b main" id="comp">Comprobar</button></div>`;
  pinta(`<section class="bt-card">
    <div class="bt-cab"><span class="bt-sec">${p.sec}</span><span class="bt-cont">Pregunta ${i+1} de ${N}${practica ? "" : ` · llevas ${notaTxt(total)} punto${total === 4 ? "" : "s"}`}</span></div>
    <div class="bt-q">${tx(p.q)}</div>
    ${campo}
    <div class="bt-fb" id="fb" hidden></div>
  </section>`, vecinas(i) + `<button class="bt-b" id="nolase">${E.intentos[i] ? "Ver la solución" : "No la sé: una pista"}</button>`);
  document.getElementById("nolase").onclick = salta;
  if(p.opciones) raiz.querySelectorAll(".bt-op").forEach(b=>b.onclick = () => responde(+b.dataset.k === p.ok, +b.dataset.k, b));
  else {
    const r = document.getElementById("r"); if(innerWidth > 760) r.focus({preventScroll:true});
    document.getElementById("signo").onclick = () => { r.value = /^\s*[-−]/.test(r.value) ? r.value.replace(/^\s*[-−]/, "") : "-" + r.value; r.focus({preventScroll:true}); };   // el teclado de números del iPhone no tiene el menos
    const comp = () => { const v = lee1(r.value, p); if(isNaN(v)){ fb("aviso","Escribe solo un número (con coma para los decimales)."); return; }
      responde(acierta(v, p), null, null); };
    document.getElementById("comp").onclick = comp; r.addEventListener("keydown", e=>{ if(e.key==="Enter") comp(); });
  }
}
/* practicando se pasa de pregunta como se pasa la hoja; en la última, la batería con nota */
function vecinas(i){ return practica && i + 1 === T.test.length ? `<a class="bt-b" href="#">Hacer la batería</a>` : ""; }
function sigue(i){ pie.innerHTML = practica ? vecinas(i) : `<button class="bt-b main" id="sig">${i+1 < T.test.length ? "Siguiente" : "Ver mi nota"}</button>`;
  const b = document.getElementById("sig"); if(b){ b.onclick = () => { E.i++; guarda(); E.i < T.test.length ? pregunta() : final(); }; b.focus({preventScroll:true}); } }
function verSolucion(){ const b = document.getElementById("nolase"); if(b) b.textContent = "Ver la solución"; }
function salta(){
  const i = E.i, p = T.test[i];
  if(E.hecho[i]) return;
  if(!E.intentos[i]){ E.intentos[i] = 1; guarda(); verSolucion(); fb("mal", `<b>Inténtalo antes de ver la solución.</b> <div class="bt-pista"><b>Pista:</b> ${tx(p.pista)}</div>${practica ? "" : `<small>Si la aciertas ahora: ${notaTxt(vale()/2)} puntos.</small>`}`); return; }   // nunca la solución a la primera
  E.cuartos[i] = 0; E.hecho[i] = true; E.saltada[i] = true; guarda();
  raiz.querySelectorAll(".bt-op").forEach(b=>{ b.disabled = true; if(+b.dataset.k === p.ok) b.classList.add("bien"); });
  const inp = document.getElementById("r"); if(inp){ inp.disabled = true; inp.value = String(p.sol).replace(".", ",").replace("-", "−"); document.getElementById("comp").disabled = true; }
  sigue(i);
  fb("aviso", `<b>La solución</b>
    <div class="bt-ex">${tx(p.explic)}</div>`);
}
function fb(cls, h){ const f = document.getElementById("fb"); f.className = "bt-fb " + cls; f.innerHTML = h; f.hidden = false; ensena(f); }

function responde(bien, k, boton){
  const i = E.i, p = T.test[i];
  if(E.hecho[i]) return;
  E.intentos[i]++;
  if(bien){
    const n = E.intentos[i], q = n===1 ? vale() : n===2 ? vale()/2 : 0;     // en cuartos de punto
    E.cuartos[i] = q; E.hecho[i] = true; guarda();
    if(boton) boton.classList.add("bien");
    raiz.querySelectorAll(".bt-op").forEach(b=>b.disabled = true);
    const inp = document.getElementById("r"); if(inp){ inp.disabled = true; document.getElementById("comp").disabled = true; }
    sigue(i);
    fb("bien", `<b>${n===1 ? "Bien, a la primera." : "Ahora sí."}</b>${practica ? "" : ` <span class="bt-pts">+${notaTxt(q)}</span>`}
      <div class="bt-ex">${tx(p.explic)}</div>`);
  } else {
    guarda(); verSolucion();
    if(boton){ boton.classList.add("mal"); boton.disabled = true; }
    const n = E.intentos[i];
    const r = (k!=null && p.retro && p.retro[k]) ? p.retro[k] : null;
    const pista = n >= 2 && p.pista2 ? p.pista2 : p.pista;
    fb("mal", `<b>Todavía no.</b> ${r ? tx(r)+" " : ""}<div class="bt-pista"><b>Pista:</b> ${tx(pista)}</div>${practica ? "" : `<small>Si la aciertas ahora: ${n===1 ? notaTxt(vale()/2) : 0} puntos.</small>`}`);
    const inp = document.getElementById("r"); if(inp){ inp.select(); }
  }
}

function final(){
  enCurso = false;
  const total = E.cuartos.reduce((a,b)=>a+b,0), cod = codigo(E.nombre, total); try { localStorage.setItem(CLAVE + "-ult", JSON.stringify({n: E.nombre, t: total})); } catch(e){}
  /* cada parte, con su ficha y las preguntas que no han salido a la primera, para repetirlas */
  const lista = L => L.length < 2 ? L.join("") : L.slice(0,-1).join(", ") + " y " + L[L.length-1];
  const secs = [...new Set(T.test.map(p=>p.sec))].map(s=>{ const idx = T.test.map((p,k)=>p.sec===s?k:-1).filter(k=>k>=0), m = B && /^(\d+)\. ([\s\S]*)/.exec(s), mal = idx.filter(k=>E.cuartos[k] < vale()), url = T.test[idx[0]].url || (m ? "index.html#" + m[1] + "-ficha-1" : "");
    return `<tr><td>${url ? `<a href="${url}">${s}</a>` : s}${mal.length ? `<small>Repite la ${lista(mal.map(k=>`<a href="#${k+1}">${k+1}</a>`))}</small>` : ""}</td><td>${notaTxt(idx.reduce((a,k)=>a+E.cuartos[k],0))} de ${notaTxt(idx.length*vale())}</td></tr>`; }).join("");
  pinta(`<section class="bt-card bt-fin">
    <p class="bt-k">${esc(E.nombre)}</p>
    <h1 class="m-tit"><span>Tu nota: ${notaTxt(total)} sobre 10</span></h1>
    <table class="bt-t${B && B.mezcla ? " bt-t2" : ""}">${secs}</table>
    <div class="bt-cod"><span>Tu código</span><b id="cod">${cod}</b><button class="bt-b" id="copiar">Copiar</button></div>
    <p>Pega en la tarea de Moodle esta línea:</p>
    <p class="bt-linea" id="linea">${esc(E.nombre)} · ${notaTxt(total)} · ${cod}</p>
    <p class="bt-peq">El código solo vale para tu nombre y tu nota. Si ${B && B.mezcla ? "haces otro repaso" : "repites la batería"}, te saldrá otro código con la nota nueva.</p>
  </section>`, `<button class="bt-b" id="rep">${B && B.mezcla ? "Otras preguntas" : "Repetir la batería"}</button><a class="bt-b main" href="${info.vuelve || "index.html"}">${B && B.mezcla ? "Volver al curso" : "Volver al tema"}</a>`);
  document.getElementById("copiar").onclick = () => { const t = document.getElementById("linea").textContent; (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(()=>{ document.getElementById("copiar").textContent = "Copiado"; }).catch(()=>{}); };
  document.getElementById("rep").onclick = () => { if(B && B.mezcla){ history.replaceState(null, "", location.pathname); location.reload(); return; } E = nuevo(E.nombre); guarda(); pregunta(); };
}

/* ---------- comprobación para la profesora (solo se ve en modo profesora) ---------- */
function verificador(){
  return `<section class="bt-card solo-profe"><h2>Comprobar un código</h2>
    <p>Copia la línea que te ha pegado el alumno en Moodle (nombre · nota · código).</p>
    <input id="vlin" placeholder="Nombre Apellido · 7,75 · ABC-DEF"><button class="bt-b main" id="vok">Comprobar</button>
    <p id="vres"></p></section>`;
}
function activaVerificador(){
  const b = document.getElementById("vok"); if(!b) return;
  b.onclick = () => {
    const partes = document.getElementById("vlin").value.split("·").map(s=>s.trim());
    const res = document.getElementById("vres");
    if(partes.length < 3){ res.textContent = "Tiene que tener tres partes separadas por «·»."; return; }
    const cuartos = Math.round(parseFloat(partes[1].replace(",", "."))*4);
    const bien = codigo(partes[0], cuartos) === partes[2].toUpperCase().replace(/\s/g,"");
    res.innerHTML = bien ? `<b style="color:var(--ok)">✓ Correcto:</b> ${esc(partes[0])} ha sacado un ${notaTxt(cuartos)}.` : `<b style="color:var(--rose)">✗ No coincide:</b> el nombre, la nota o el código no son los que dio la batería.`;
  };
}

/* ---------- arranque ---------- */
/* #7: la pregunta 7, sin nota */
function entra(){ const k = +location.hash.slice(1); if(k >= 1 && k <= T.test.length){ practica = true; enCurso = false; E = nuevo(""); E.i = k - 1; pregunta(); } else inicio(); }
addEventListener("hashchange", () => { if(T && T.test) entra(); });
if(TEMA.test){   // batería de un tema nuevo: las preguntas ya están en la página
  T = {test:TEMA.test};
  ["copy","cut","contextmenu","dragstart"].forEach(t=>document.addEventListener(t, e=>{ if(enCurso) e.preventDefault(); }));
  entra(); return;
}
const sc = document.createElement("script"); sc.src = "contenido/ap21.js?v=" + (window.VBAT||"1");
sc.onload = () => { if(!T || !T.test){ pinta("<p>No se ha podido cargar la batería.</p>"); return; } entra(); };
document.head.appendChild(sc);
})();
