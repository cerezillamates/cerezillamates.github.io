/* repaso.js — repaso mezclado del curso: 10 preguntas de las baterías de los temas que se elijan, distintas cada vez.
   La página (curso/repaso/index.html) trae REPASO = {curso, id, vuelve, color, v, temas: [[carpeta, número, nombre, archivos], …]}.
   Aquí se eligen los temas y se cargan sus preguntas; lo demás (nombre, nota, pistas y código) lo hace bateria.js. */
(function(){
"use strict";
var R = window.REPASO, CLAVE = "repaso-" + R.id, N = 10, raiz = document.getElementById("bat"), M = {};
try { M = JSON.parse(localStorage.getItem(CLAVE)) || {}; } catch(e){}
function guarda(){ try { localStorage.setItem(CLAVE, JSON.stringify(M)); } catch(e){} }
document.body.classList.add("marco"); document.body.style.setProperty("--tema", R.color);
var sel = M.temas || [];
raiz.innerHTML = '<header class="m-cab"><a class="m-volver" href="' + R.vuelve + '">' + R.curso + '</a></header><div class="m-carpeta"><div class="m-hoja"><main class="m-papel"><div class="m-flujo"><section class="bt-card rp">' +
  '<h1 class="m-tit"><span>Repaso mezclado</span></h1><p>Elige los temas que habéis dado. Salen ' + N + ' preguntas, distintas cada vez.</p><div class="rp-temas">' +
  R.temas.map(function(t, i){ return '<label><input type="checkbox" value="' + t[0] + '"' + (sel.indexOf(t[0]) >= 0 ? " checked" : "") + "><b>" + t[1] + "</b><span>" + t[2] + "</span></label>"; }).join("") +
  '</div><p class="bt-aviso" id="av" hidden>Marca al menos un tema.</p></section></div><div class="bt-pie"><button class="bt-b" id="todos">Marcar todos</button><button class="bt-b main" id="ya">Siguiente</button></div></main></div></div>';
var C = [].slice.call(raiz.querySelectorAll("input"));
C.forEach(function(c){ c.onchange = function(){ document.getElementById("av").hidden = true; }; });
document.getElementById("todos").onclick = function(){ var si = !C.every(function(c){ return c.checked; }); C.forEach(function(c){ c.checked = si; }); document.getElementById("av").hidden = true; };
document.getElementById("ya").onclick = function(){ var E = C.filter(function(c){ return c.checked; }).map(function(c){ return c.value; }); document.getElementById("av").hidden = E.length > 0; if(!E.length) return;
  M.temas = E; guarda(); this.disabled = true; this.textContent = "Cargando…"; junta(R.temas.filter(function(t){ return E.indexOf(t[0]) >= 0; })); };

function carga(src){ return new Promise(function(ok, no){ var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
/* las preguntas de un tema, con su enlace a la primera ficha del apartado */
function tema(t){ var X = null; window.TEMA = {registrar: function(a){ X = a.test; }};
  return t[3].reduce(function(p, f){ return p.then(function(){ return carga("../" + t[0] + "/" + f + "?v=" + R.v); }); }, Promise.resolve()).then(function(){
    if(X) return X; if(!window.TEMA.preguntas) return []; return carga("../../assets/v2/bateria-tema.js?v=" + R.v).then(function(){ return window.TEMA.test; }); }).then(function(L){
    return (L || []).map(function(q, i){ var a = /^(\d+)\. /.exec(q.sec), n = {}; for(var k in q) n[k] = q[k]; n.id = t[0] + i; n.sec = t[1] + ". " + t[2]; n.url = "../" + t[0] + "/index.html" + (a && !X ? "#" + a[1] + "-ficha-1" : ""); return n; }); }, function(){ return []; }); }
function baraja(L){ for(var k = L.length - 1; k > 0; k--){ var j = Math.floor(Math.random() * (k + 1)), x = L[k]; L[k] = L[j]; L[j] = x; } return L; }
function junta(T){ var P = []; T.reduce(function(p, t){ return p.then(function(){ return tema(t); }).then(function(L){ P.push(L); }); }, Promise.resolve()).then(function(){
  /* por turnos, una de cada tema; las que salieron hace poco, al final */
  var vistas = M.vistas || [], U = []; P = baraja(P.filter(function(L){ return L.length; })).map(function(L){ return baraja(L).sort(function(a, b){ return vistas.indexOf(a.id) - vistas.indexOf(b.id); }); });
  while(U.length < N && P.some(function(L){ return L.length; })) P.forEach(function(L){ if(U.length < N && L.length) U.push(L.shift()); });
  M.vistas = vistas.filter(function(v){ return !U.some(function(u){ return u.id === v; }); }).concat(U.map(function(u){ return u.id; })).slice(-120); guarda();
  /* el mismo tema no sale dos veces seguidas si se puede: van por turnos */
  window.TEMA = {test: U, info: {curso: R.curso, tema: "Repaso", vuelve: R.vuelve, color: R.color, bateria: {k: "Repaso mezclado", mezcla: R.curso + ", " + (T.length === R.temas.length ? "todos los temas" : T.length === 1 ? "tema " + T[0][1] : "temas " + T.slice(0, -1).map(function(t){ return t[1]; }).join(", ") + " y " + T[T.length - 1][1])}}};
  return carga("../../assets/v2/bateria.js?v=" + R.v); }); }
})();
