/* bateria.js — batería tipo test para preparar el trabajo final.
   · El alumno escribe su nombre y hace las preguntas de una en una. Si no sabe una, puede saltarla (0 puntos).
   · Si sale de la pantalla (otra pestaña, otra ventana u otra aplicación) o la recarga, empieza de nuevo.
   · Si falla: retroalimentación de esa respuesta (o una pista); al segundo fallo, una pista más clara.
   · Puntos: 0,5 a la primera, 0,25 a la segunda y 0 después. Al terminar: nota sobre 10 y un CÓDIGO
     que se pega en la tarea de Moodle. La profesora comprueba el código (nombre + nota) en modo profesora.
   · No se guarda nada fuera del navegador (localStorage, para no perder lo hecho si se recarga).
   Datos: contenido/ap21.js → TEMA.registrar({ test:[ {sec, q, opciones?, ok?, sol?, tol?, unidad?, retro?, pista, pista2?, explic} ] }) */
(function(){
const info = TEMA.info, B = info.bateria || null;   // B: batería de otro tema {k, h1, intro, pista}; sin B, la de Estadística de siempre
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
const guarda = () => { try { localStorage.setItem(CLAVE, JSON.stringify(E)); } catch(e){} };
let E = null;   // {nombre, i, intentos:[], cuartos:[], hecho:[]}

const raiz = document.getElementById("bat");
function pinta(h){ raiz.innerHTML = h; window.scrollTo(0,0); }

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
  pinta(`<section class="bt-card">
    <p class="bt-k">${info.curso} · ${info.tema} · ${B ? B.k : "Trabajo final"}</p>
    <h1>Batería: ${T.test.length} preguntas para preparar ${B ? "el control" : "el trabajo"}</h1>
    <p>Van en el orden del ${B ? "tema. Ten a mano papel, bolígrafo y calculadora" : "trabajo"}. Si fallas, lee la pista y vuelve a intentarlo. Si no la sabes, pulsa «No la sé, sigo».</p>
    <p><b>Puntos:</b> 0,5 si aciertas a la primera, 0,25 a la segunda y 0 si la aciertas después o la saltas. Al final tendrás tu nota sobre 10 y un <b>código</b> para pegar en la tarea de Moodle.</p>
    <p class="bt-regla"><b>No salgas de esta pantalla.</b> Si cambias de pestaña, de ventana o de aplicación, o recargas la página, la batería empieza de nuevo desde la pregunta 1.</p>
    <label class="bt-l">Nombre y apellidos <input id="nom" autocomplete="name" value="${prev&&prev.nombre?esc(prev.nombre):""}"></label>
    ${salio ? `<p class="bt-aviso">Saliste de la pantalla durante la batería: empiezas de nuevo.</p>` : ""}
    <div class="bt-bots"><button class="bt-b main" id="empezar">Empezar</button></div>
    <p class="bt-aviso" id="av" hidden>Escribe tu nombre y tus apellidos: el código va unido a tu nombre.</p>
  </section>${verificador()}`);
  const nom = () => document.getElementById("nom").value.trim();
  const ok = () => { if(nom().split(/\s+/).length < 2){ document.getElementById("av").hidden = false; return false; } return true; };
  document.getElementById("empezar").onclick = () => { if(!ok()) return; E = nuevo(nom()); guarda(); pregunta(); };
  activaVerificador();
}
const esc = s => String(s).replace(/[&<>"]/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

/* en los temas nuevos las opciones salen en distinto orden cada vez */
function orden(p){ const r = p.opciones.map((_,k)=>k); if(B) for(let k=r.length-1;k>0;k--){ const j = Math.floor(Math.random()*(k+1)); [r[k],r[j]] = [r[j],r[k]]; } return r; }
function pregunta(){
  while(E.i < T.test.length && E.hecho[E.i]) E.i++;   // si recargó después de acertar
  if(E.i >= T.test.length){ guarda(); final(); return; }
  const i = E.i, p = T.test[i], N = T.test.length;
  const total = E.cuartos.reduce((a,b)=>a+b,0);
  enCurso = true;
  const campo = p.opciones
    ? `<div class="bt-ops">${orden(p).map(k=>`<button class="bt-op" data-k="${k}">${tx(p.opciones[k])}</button>`).join("")}</div>`
    : `<div class="bt-num"><input id="r" inputmode="decimal" autocomplete="off" placeholder="tu resultado">${p.unidad?`<span>${p.unidad}</span>`:""}<button class="bt-b main" id="comp">Comprobar</button></div>`;
  pinta(`<section class="bt-card">
    <div class="bt-cab"><span class="bt-sec">${p.sec}</span><span class="bt-cont">Pregunta ${i+1} de ${N} · llevas ${notaTxt(total)} puntos</span></div>
    <div class="bt-barra"><i style="width:${i/N*100}%"></i></div>
    <div class="bt-q">${tx(p.q)}</div>
    ${campo}
    <div class="bt-fb" id="fb" hidden></div>
    <div class="bt-bots bt-salta"><button class="bt-b" id="nolase">No la sé, sigo ▶</button></div>
  </section>`);
  document.getElementById("nolase").onclick = salta;
  if(p.opciones) raiz.querySelectorAll(".bt-op").forEach(b=>b.onclick = () => responde(+b.dataset.k === p.ok, +b.dataset.k, b));
  else {
    const r = document.getElementById("r"); r.focus();
    const comp = () => { const v = parseFloat(r.value.replace(/\s/g,"").replace(",", ".").replace("−","-")); if(isNaN(v)){ fb("aviso","Escribe un número (con coma para los decimales)."); return; }
      responde(Math.abs(v - p.sol) <= (p.tol!=null ? p.tol : 0.01), null, null); };
    document.getElementById("comp").onclick = comp; r.addEventListener("keydown", e=>{ if(e.key==="Enter") comp(); });
  }
}
function salta(){
  const i = E.i, p = T.test[i];
  if(E.hecho[i]) return;
  E.cuartos[i] = 0; E.hecho[i] = true; E.saltada[i] = true; guarda();
  raiz.querySelectorAll(".bt-op").forEach(b=>{ b.disabled = true; if(+b.dataset.k === p.ok) b.classList.add("bien"); });
  const inp = document.getElementById("r"); if(inp){ inp.disabled = true; inp.value = String(p.sol).replace(".", ","); document.getElementById("comp").disabled = true; }
  document.getElementById("nolase").parentNode.remove();
  fb("aviso", `<b>La solución:</b> <span class="bt-pts">+0</span>
    <div class="bt-ex">${tx(p.explic)}</div>
    <button class="bt-b main" id="sig">${i+1 < T.test.length ? "Siguiente pregunta ▶" : "Ver mi nota ▶"}</button>`);
  document.getElementById("sig").onclick = () => { E.i++; guarda(); E.i < T.test.length ? pregunta() : final(); };
  document.getElementById("sig").focus();
}
function fb(cls, h){ const f = document.getElementById("fb"); f.className = "bt-fb " + cls; f.innerHTML = h; f.hidden = false; }

function responde(bien, k, boton){
  const i = E.i, p = T.test[i];
  if(E.hecho[i]) return;
  E.intentos[i]++;
  if(bien){
    const n = E.intentos[i], q = n===1 ? 2 : n===2 ? 1 : 0;     // en cuartos de punto: 0,5 · 0,25 · 0
    E.cuartos[i] = q; E.hecho[i] = true; guarda();
    if(boton) boton.classList.add("bien");
    raiz.querySelectorAll(".bt-op").forEach(b=>b.disabled = true);
    const inp = document.getElementById("r"); if(inp){ inp.disabled = true; document.getElementById("comp").disabled = true; }
    const sl = document.getElementById("nolase"); if(sl) sl.parentNode.remove();
    fb("bien", `<b>${n===1 ? "¡Bien, a la primera!" : "¡Ahora sí!"}</b> <span class="bt-pts">+${notaTxt(q)}</span>
      <div class="bt-ex">${tx(p.explic)}</div>
      <button class="bt-b main" id="sig">${i+1 < T.test.length ? "Siguiente pregunta ▶" : "Ver mi nota ▶"}</button>`);
    document.getElementById("sig").onclick = () => { E.i++; guarda(); E.i < T.test.length ? pregunta() : final(); };
    document.getElementById("sig").focus();
  } else {
    guarda();
    if(boton){ boton.classList.add("mal"); boton.disabled = true; }
    const n = E.intentos[i];
    const r = (k!=null && p.retro && p.retro[k]) ? p.retro[k] : null;
    const pista = n >= 2 && p.pista2 ? p.pista2 : p.pista;
    fb("mal", `<b>Todavía no.</b> ${r ? tx(r)+" " : ""}<div class="bt-pista"><b>Pista:</b> ${tx(pista)}</div><small>Si la aciertas ahora: ${n===1 ? "0,25 puntos" : "0 puntos"}. Si no la sabes, pulsa «No la sé, sigo».</small>`);
    const inp = document.getElementById("r"); if(inp){ inp.select(); }
  }
}

function final(){
  enCurso = false;
  const total = E.cuartos.reduce((a,b)=>a+b,0), cod = codigo(E.nombre, total);
  const secs = [...new Set(T.test.map(p=>p.sec))].map(s=>{ const idx = T.test.map((p,k)=>p.sec===s?k:-1).filter(k=>k>=0);
    return `<tr><td>${s}</td><td>${notaTxt(idx.reduce((a,k)=>a+E.cuartos[k],0))} de ${notaTxt(idx.length*2)}</td></tr>`; }).join("");
  pinta(`<section class="bt-card bt-fin">
    <p class="bt-k">${esc(E.nombre)}</p>
    <h1>Tu nota: ${notaTxt(total)} sobre 10</h1>
    <table class="bt-t">${secs}</table>
    <div class="bt-cod"><span>Tu código</span><b id="cod">${cod}</b><button class="bt-b" id="copiar">Copiar</button></div>
    <p>Pega en la tarea de Moodle esta línea:</p>
    <p class="bt-linea" id="linea">${esc(E.nombre)} · ${notaTxt(total)} · ${cod}</p>
    <p class="bt-peq">El código solo vale para tu nombre y tu nota. Si repites la batería, te saldrá otro código con la nota nueva.</p>
    <div class="bt-bots"><button class="bt-b" id="rep">Repetir la batería</button><a class="bt-b main" href="./">Volver al tema</a></div>
  </section>`);
  document.getElementById("copiar").onclick = () => { const t = document.getElementById("linea").textContent; (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(()=>{ document.getElementById("copiar").textContent = "¡Copiado!"; }).catch(()=>{}); };
  document.getElementById("rep").onclick = () => { E = nuevo(E.nombre); guarda(); pregunta(); };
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
if(TEMA.test){   // batería de un tema nuevo: las preguntas ya están en la página
  T = {test:TEMA.test};
  ["copy","cut","contextmenu","dragstart"].forEach(t=>document.addEventListener(t, e=>{ if(enCurso) e.preventDefault(); }));
  inicio(); return;
}
const sc = document.createElement("script"); sc.src = "contenido/ap21.js?v=" + (window.VBAT||"1");
sc.onload = () => { if(!T || !T.test){ pinta("<p>No se ha podido cargar la batería.</p>"); return; } inicio(); };
document.head.appendChild(sc);
})();
