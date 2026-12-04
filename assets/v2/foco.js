/* foco.js — Un ejercicio a pantalla completa para resolverlo en la pizarra.
   · Sin «En esta página» (el margen), para poder ampliar.
   · Al pulsar un enunciado: solo ese ejercicio, arriba, y espacio en blanco debajo.
   · La corrección no se ve: «Corrección» la muestra paso a paso (→ siguiente, ← anterior, Esc cierra). */
(function(){
"use strict";
const css = `
.hoja>.margen{display:none!important}
.hoja{grid-template-columns:minmax(0,1fr)!important}
.hoja::before{display:none!important}
.hoja>.cuerpo{grid-column:1!important}
.tpau-enun,.pp-enun{cursor:zoom-in}
.tpau-enun:hover,.pp-enun:hover{outline:2px dashed #c9c3b5;outline-offset:6px;border-radius:4px}
#foco{position:fixed;inset:0;z-index:9999;background:#fff;color:#1b2130;display:flex;flex-direction:column;overflow:auto}
#foco .f-enun{font-size:1.55rem;line-height:1.5;padding:22px 34px 10px;max-width:1500px}
#foco .f-enun p{margin:.3em 0}
#foco .f-enun img{max-width:100%;height:auto}
#foco .f-cab{font-size:1rem;color:#667;padding:14px 34px 0}
#foco .f-pasos{padding:0 34px;font-size:1.35rem;max-width:1500px}
#foco .f-pasos .r{animation:fAparece .25s ease-out}
@keyframes fAparece{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}
#foco .f-blanco{flex:1;min-height:55vh}
#foco .f-mandos{position:fixed;right:18px;bottom:16px;display:flex;gap:8px;opacity:.35;transition:opacity .2s}
#foco .f-mandos:hover,#foco .f-mandos:focus-within{opacity:1}
#foco .f-mandos button{font:inherit;font-size:1rem;padding:.45em .9em;border:1px solid #bbb;background:#fafafa;border-radius:6px;cursor:pointer}
#foco .f-mandos .f-n{align-self:center;font-size:.95rem;color:#667;min-width:4.5em;text-align:center}
html.foco-abierto,html.foco-abierto body{overflow:hidden}
`;
const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

/* los pasos de la corrección: las filas de la solución a mano o, si no las hay, sus bloques */
function pasosDe(ej){
  const sol = ej.querySelector(".tpau-sol .mano, .pp-ej details .mano, .mano") || ej.querySelector(".tpau-sol, .pp-res");
  if(!sol) return [];
  let filas = [...sol.querySelectorAll(":scope .r, :scope > .r")];
  if(!filas.length) filas = [...sol.children].filter(x => !x.matches("summary"));
  if(!filas.length) filas = [sol];
  return filas.map(f => f.cloneNode(true));
}

function abre(ej, enun){
  cierra();
  const pasos = pasosDe(ej); let n = 0;
  const caja = document.createElement("div"); caja.id = "foco"; caja.setAttribute("role", "dialog"); caja.setAttribute("aria-label", "Ejercicio en la pizarra");
  const cab = ej.querySelector("header, .tpau-origen, .tpau-cab");
  caja.innerHTML = `${cab ? `<div class="f-cab">${cab.textContent.replace(/\s+/g, " ").trim()}</div>` : ""}<div class="f-enun"></div><div class="f-pasos mano"></div><div class="f-blanco"></div>
    <div class="f-mandos">${pasos.length ? `<button type="button" data-f="ant" title="Paso anterior (←)">←</button><span class="f-n"></span><button type="button" data-f="sig" title="Siguiente paso (→)">Corrección →</button><button type="button" data-f="todo">Todo</button>` : ""}<button type="button" data-f="cerrar" title="Cerrar (Esc)">Cerrar</button></div>`;
  caja.querySelector(".f-enun").append(...[...enun.childNodes].map(x => x.cloneNode(true)));
  const zona = caja.querySelector(".f-pasos"), cuenta = caja.querySelector(".f-n");
  const pinta = () => { zona.replaceChildren(...pasos.slice(0, n)); if(cuenta) cuenta.textContent = n ? `${n} / ${pasos.length}` : "";
    const s = caja.querySelector('[data-f="sig"]'); if(s) s.textContent = n ? "→" : "Corrección →";
    if(n) zona.lastElementChild.scrollIntoView({block:"nearest"}); };
  caja.addEventListener("click", e => { const b = e.target.closest("[data-f]"); if(!b) return;
    const f = b.dataset.f; if(f === "cerrar") cierra(); if(f === "sig" && n < pasos.length){ n++; pinta(); } if(f === "ant" && n > 0){ n--; pinta(); } if(f === "todo"){ n = pasos.length; pinta(); } });
  caja._tecla = e => { if(e.key === "Escape") cierra();
    else if((e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") && n < pasos.length){ n++; pinta(); e.preventDefault(); }
    else if((e.key === "ArrowLeft" || e.key === "PageUp") && n > 0){ n--; pinta(); e.preventDefault(); } };
  document.addEventListener("keydown", caja._tecla, true);
  document.body.appendChild(caja); document.documentElement.classList.add("foco-abierto"); pinta();
  caja.querySelector('[data-f="cerrar"]').focus({preventScroll:true});
}
function cierra(){ const c = document.getElementById("foco"); if(!c) return;
  document.removeEventListener("keydown", c._tecla, true); c.remove(); document.documentElement.classList.remove("foco-abierto"); }

document.addEventListener("click", e => {
  if(e.target.closest("a,button,summary,input,select,textarea,label,#foco")) return;
  const enun = e.target.closest(".tpau-enun, .pp-enun"); if(!enun) return;
  if(window.getSelection && String(window.getSelection()).length) return;
  const ej = enun.closest(".tpau-ej, .pp-ej, article, .tpau-hueco") || enun.parentElement;
  abre(ej, enun);
});
})();
