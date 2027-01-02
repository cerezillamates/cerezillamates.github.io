/* Simulacro de la PAU (2.º Bach Ciencias): un examen entero de Andalucía con reloj de 90 minutos, la solución y la nota por apartados.
   Datos: exam.js (lo escribe genera.py). El examen a medias y las notas se guardan en este aparato. */
(function(){
"use strict";
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], S = window.SIMU, MIN = 90;
const lee = (k, d) => { try{ return JSON.parse(localStorage.getItem(k)) || d; }catch(e){ return d; } }, pon = (k, v) => { try{ v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); }catch(e){} };
const K = "mates:simulacro-cie", N = v => String(Math.round(v * 100) / 100).replace(".", ","), PT = [2, 2, 2, 2, 2];
const TEMA_ = {"Matrices": "matrices", "Sistemas": "sistemas", "Geometría": "geometria", "Análisis": "analisis", "Probabilidad": "probabilidad"};
let E = lee(K, null), rel = 0; const hoja = $("#hoja"), cab = $("#reloj");
const guarda = () => pon(K, E), tex = h => PPAU.conTex(h);
/* coma decimal y cada apartado con su puntuación detrás de la letra */
const enun = id => tex(S.E[id].b);

function inicio(){
  clearInterval(rel); cab.innerHTML = ""; const notas = lee(K + ":notas", {});
  hoja.innerHTML = `<h1 class="m-tit"><span>Simulacro de la PAU</span></h1>
    <p>Son 5 ejercicios de 2 puntos en 1 hora y 30 minutos. Los tres primeros son obligatorios. En el 4 y en el 5 eliges una de las dos opciones: si haces las dos, solo se corrige la primera.</p>
    <p>Hazlo en papel, con la calculadora que vas a llevar al examen. Justifica todos los resultados.</p>
    <ul class="si-lista">${S.ex.map((x, i) => `<li><button data-i="${i}"><b>${x.n}</b><small>${notas[x.n] !== undefined ? "Tu nota: " + N(notas[x.n]) : ""}</small></button></li>`).join("")}<li><button data-i="m"><b>Mezclado</b><small>Ejercicios de varios exámenes</small></button></li></ul>
    <p class="si-nota">La estructura es la de las <a href="https://www.juntadeandalucia.es/economiaconocimientoempresasyuniversidad/sguit/examanes_anios_anteriores/selectividad/sel_2026-2027-Orientaciones_matematicas.pdf" target="_blank" rel="noopener">orientaciones de la PAU de Andalucía para 2027</a>. Los exámenes de 2024, 2025 y 2026 tenían otra: los ejercicios son los suyos, colocados como en 2027, y los puntos de cada apartado son orientativos. En 2024 no entraba Probabilidad: el ejercicio 1 es de otro modelo oficial. En 2026 el ejercicio 5 no tiene opciones.</p>`;
  $$(".si-lista button").forEach(b => b.onclick = () => empieza(b.dataset.i)); arriba();
}
const arriba = () => { hoja.scrollTop = 0; scrollTo(0, 0); };
function mezcla(){ const B = {}; Object.keys(S.E).forEach(id => { const q = S.E[id].k, t = q > 4 ? "p" : q < 2 ? "l" : q === 2 ? "g" : q === 3 ? "d" : "i"; (B[t] = B[t] || []).push(id); }); const saca = t => B[t].splice(Math.floor(Math.random() * B[t].length), 1)[0], e = [[saca("p")], [saca("g")], [saca("d")], [saca("l"), saca("l")], [saca("i"), saca("i")]]; return {n: "Mezclado", e, de: e.map(o => o.map(id => S.E[id].de).join(" / "))}; }
function empieza(i){ const x = i === "m" ? mezcla() : S.ex[+i]; E = {n: x.n, e: x.e, de: x.de, resta: MIN * 6e4, fin: Date.now() + MIN * 6e4, fase: "examen", op: {}, p: {}}; guarda(); examen(); arriba(); }
const queda = () => E.fin ? Math.max(0, E.fin - Date.now()) : E.resta;

function examen(){
  hoja.innerHTML = `<h1 class="m-tit"><span>${E.n}</span></h1>` + E.e.map((o, i) => `<section class="si-ej"><h2>Ejercicio ${i + 1} <small>${PT[i]} puntos${E.de ? ". " + E.de[i] : ""}</small></h2>${o.length > 1 ? `<p class=si-el>Elige ${i + 1}.1 o ${i + 1}.2</p>` : ""}${o.map((id, k) => `<div class="si-op">${o.length > 1 ? `<b class="si-ab">${i + 1}.${k + 1}</b>` : ""}<div>${enun(id)}</div></div>`).join("")}</section>`).join("") + `<p class="si-bots"><button class="main" id="fin">Terminar y corregir</button><button id="sal">Salir sin corregir</button></p>`;
  cab.innerHTML = `<output id="t" aria-label="Tiempo que queda"></output><button id="pausa"></button><button id="normal">Tabla normal</button>`;
  $("#normal").onclick = tabla; $("#fin").onclick = corrige;
  let seguro = false; $("#sal").onclick = ev => { if(!seguro){ seguro = true; ev.target.textContent = "Se borra este examen. Pulsa otra vez para salir"; return; } E = null; guarda(); inicio(); };
  $("#pausa").onclick = () => { if(E.fin){ E.resta = queda(); E.fin = 0; } else E.fin = Date.now() + E.resta; guarda(); tic(); };
  clearInterval(rel); rel = setInterval(tic, 500); tic();
}
function tic(){ const q = Math.ceil(queda() / 1000), t = $("#t"); if(!t) return; t.textContent = Math.floor(q / 60) + ":" + String(q % 60).padStart(2, "0"); t.className = q <= 600 ? "poco" : ""; $("#pausa").textContent = E.fin ? "Pausa" : "Seguir"; $("#pausa").disabled = !q;
  if(!q && !$("#ya")){ const a = document.createElement("p"); a.id = "ya"; a.setAttribute("role", "status"); a.textContent = "Se ha acabado el tiempo. En el examen se entrega ahora."; hoja.prepend(a); arriba(); } }

/* ---------- Corregir ---------- */
const sol = id => { const s = S.E[id].sol; return typeof s === "string" ? tex(s) : `<div class="pl pl-piz">${s.map(z => `<section class="solstep"><h4>${z.t}</h4>${tex(z.h)}${z.plot ? region(z.plot) : ""}</section>`).join("")}</div>`; };
function region(p){ const s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("viewBox", "0 0 400 330"); s.setAttribute("class", "plot solplot"); s.setAttribute("role", "img"); s.setAttribute("aria-label", "Región factible"); PLdrawSol(s, p); return s.outerHTML; }
function corrige(){ E.fase = "corrige"; E.resta = queda(); E.fin = 0; guarda(); pintaCor(); arriba(); }
function pintaCor(){
  clearInterval(rel);
  hoja.innerHTML = `<h1 class="m-tit"><span>Corrige tu examen</span></h1><p>Compara cada apartado con la solución y ponte los puntos. Si el fallo es de cálculo y el resto está bien razonado, no te quites el apartado entero.</p>` + E.e.map((o, i) => `<section class="si-ej" data-e="${i}"></section>`).join("") + `<section id="total"></section>`;
  cab.innerHTML = `<output id="nota"></output><button id="normal">Tabla normal</button>`; $("#normal").onclick = tabla; E.e.forEach((_, i) => ejer(i)); suma();
}
function ejer(i){ const o = E.e[i], k = E.op[i] || 0, id = o[k], z = S.E[id], s = $(`[data-e="${i}"]`), p = E.p[id] = E.p[id] || z.p.map(() => 0);
  s.innerHTML = `<h2>Ejercicio ${i + 1} <small>${PT[i]} puntos. ${z.t}</small></h2>${o.length > 1 ? `<p class="si-bots">${o.map((_, q) => `<button data-q="${q}" aria-pressed="${q === k}">He hecho el ${i + 1}.${q + 1}</button>`).join("")}</p>` : ""}
    <details><summary>Enunciado</summary>${enun(id)}</details><details class="si-sol"><summary>Solución</summary><div class="si-caja"></div></details>
    <div class="si-pts">${z.p.map((a, q) => `<div><span>${a[0] ? a[0].replace(/^(\w+)( (\w+))?$/, (_, l, __, r) => l + ")" + (r ? " " + r + ")" : "")) : "Ejercicio"}</span><button data-m="-1" data-q="${q}" aria-label="Quitar puntos">−</button><output></output><button data-m="1" data-q="${q}" aria-label="Poner puntos">+</button><button data-m="9" data-q="${q}">Bien</button></div>`).join("")}</div>`;
  const v = () => { $$(".si-pts output", s).forEach((x, q) => x.textContent = N(p[q]) + " / " + N(z.p[q][1])); };
  $$("[aria-pressed]", s).forEach(b => b.onclick = () => { E.op[i] = +b.dataset.q; guarda(); ejer(i); suma(); });
  $$("[data-m]", s).forEach(b => b.onclick = () => { const q = +b.dataset.q, m = +b.dataset.m, t = z.p[q][1]; p[q] = m === 9 ? t : Math.max(0, Math.min(t, m < 0 && p[q] === t && t % .25 > 1e-9 ? Math.floor(t / .25) * .25 : p[q] + m * .25)); guarda(); v(); suma(); });
  $(".si-sol", s).addEventListener("toggle", ev => { const c = $(".si-caja", s); if(ev.target.open && !c.innerHTML){ c.innerHTML = sol(id); if(window.pintaGrafs) pintaGrafs(c); } }); v(); }
function suma(){ const L = E.e.map((o, i) => { const id = o[E.op[i] || 0]; return {i, t: S.E[id].t, v: E.p[id].reduce((a, b) => a + b, 0), m: PT[i]}; }), n = L.reduce((a, x) => a + x.v, 0), alg = L.some(x => x.v);
  $("#nota").textContent = "NOTA = " + N(n); if(alg && !E.de){ const q = lee(K + ":notas", {}); q[E.n] = n; pon(K + ":notas", q); }
  const f = L.filter(x => x.v < x.m * .6).sort((a, b) => a.v / a.m - b.v / b.m);
  $("#total").innerHTML = `<h2>NOTA = ${N(n)}</h2>` + (alg && f.length ? "<p>Para repasar:</p><ul>" + f.map(x => `<li><a href="../${TEMA_[x.t]}/selectividad.html">${x.t}</a>: ${N(x.v)} de ${x.m}</li>`).join("") + "</ul>" : "") + `<p class="si-bots"><button class="main" id="otro">Otro examen</button><button id="ver">Volver al enunciado</button></p>`;
  $("#otro").onclick = () => { E = null; guarda(); inicio(); }; $("#ver").onclick = () => { E.fase = "examen"; guarda(); examen(); arriba(); }; }

/* ---------- Tabla N(0, 1), como la que dan en el examen ---------- */
function fi(z){ let s = z, t = z, k; for(k = 1; k < 120; k++){ t *= -z * z / (2 * k); s += t / (2 * k + 1); } return .5 + s / Math.sqrt(2 * Math.PI); }
function tabla(){ let d = $("#tn"); if(!d){ d = document.createElement("dialog"); d.id = "tn"; let h = "<tr><th>z</th>", a, b; for(b = 0; b < 10; b++) h += `<th>0,0${b}</th>`; h += "</tr>"; for(a = 0; a < 40; a++){ h += `<tr><th>${(a / 10).toFixed(1).replace(".", ",")}</th>`; for(b = 0; b < 10; b++) h += `<td>${fi(a / 10 + b / 100).toFixed(4).replace(".", ",")}</td>`; h += "</tr>"; }
    d.innerHTML = `<p><b>${tex("$P(Z \\le z)$, con $Z \\sim N(0, 1)$")}</b><button>Cerrar</button></p><div><table>${h}</table></div>`; $("button", d).onclick = () => d.close(); document.body.append(d); } d.showModal(); }

function arranca(){ if(E && E.e && E.e.every(o => o.every(id => S.E[id]))) E.fase === "corrige" ? pintaCor() : examen(); else { E = null; inicio(); } }
if(document.readyState === "complete") arranca(); else addEventListener("load", arranca);
})();
