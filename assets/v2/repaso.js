/* repaso.js — repaso mezclado del curso: 10 preguntas de las baterías de los temas que se elijan, distintas cada vez,
   o cuatro para empezar la clase: salen juntas en la pizarra, con la respuesta tapada, y no se guarda nota.
   Con #cuatro se abren directamente, con los temas de la última vez.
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
  '<h1 class="m-tit"><span>Repaso mezclado</span></h1><p>Elige los temas que habéis dado. Las preguntas son distintas cada vez: cuatro para empezar la clase en la pizarra, o ' + N + ' con nota.</p><div class="rp-temas">' +
  R.temas.map(function(t, i){ return '<label><input type="checkbox" value="' + t[0] + '"' + (sel.indexOf(t[0]) >= 0 ? " checked" : "") + "><b>" + t[1] + "</b><span>" + t[2] + "</span></label>"; }).join("") +
  '</div><p class="bt-aviso" id="av" hidden>Marca al menos un tema.</p></section></div><div class="bt-pie"><button class="bt-b" id="todos">Marcar todos</button><button class="bt-b" id="cuatro">Cuatro para empezar</button><button class="bt-b main" id="ya">Repaso con nota</button></div></main></div></div>';
var C = [].slice.call(raiz.querySelectorAll("input"));
C.forEach(function(c){ c.onchange = function(){ document.getElementById("av").hidden = true; }; });
document.getElementById("todos").onclick = function(){ var si = !C.every(function(c){ return c.checked; }); C.forEach(function(c){ c.checked = si; }); document.getElementById("av").hidden = true; };
function empieza(boton, sigue){ var E = C.filter(function(c){ return c.checked; }).map(function(c){ return c.value; }); document.getElementById("av").hidden = E.length > 0; if(!E.length) return;
  M.temas = E; guarda(); document.getElementById("ya").disabled = document.getElementById("cuatro").disabled = true; boton.textContent = "Cargando…"; var T = R.temas.filter(function(t){ return E.indexOf(t[0]) >= 0; });
  T.reduce(function(p, t){ return p.then(function(P){ return tema(t).then(function(L){ P.push(L); return P; }); }); }, Promise.resolve([])).then(function(P){ sigue(T, P); }); }
document.getElementById("ya").onclick = function(){ empieza(this, junta); };
document.getElementById("cuatro").onclick = function(){ empieza(this, function(T, P){ history.replaceState(null, "", "#cuatro"); cuatro(P); }); };

function carga(src){ return new Promise(function(ok, no){ var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
/* las preguntas de un tema, con su enlace a la primera ficha del apartado */
function tema(t){ var X = null; window.TEMA = {registrar: function(a){ X = a.test; }};
  return t[3].reduce(function(p, f){ return p.then(function(){ return carga("../" + t[0] + "/" + f + "?v=" + R.v); }); }, Promise.resolve()).then(function(){
    if(X) return X; if(!window.TEMA.preguntas) return []; return carga("../../assets/v2/bateria-tema.js?v=" + R.v).then(function(){ return window.TEMA.test; }); }).then(function(L){
    return (L || []).map(function(q, i){ var a = /^(\d+)\. /.exec(q.sec), n = {}; for(var k in q) n[k] = q[k]; n.id = t[0] + i; n.sec = t[1] + ". " + t[2]; n.url = "../" + t[0] + "/index.html" + (a && !X ? "#" + a[1] + "-ficha-1" : ""); return n; }); }, function(){ return []; }); }
function baraja(L){ for(var k = L.length - 1; k > 0; k--){ var j = Math.floor(Math.random() * (k + 1)), x = L[k]; L[k] = L[j]; L[j] = x; } return L; }
/* n preguntas por turnos, una de cada tema; las que salieron hace poco, al final */
function reparte(P, n, vistas){ var U = []; P = baraja(P.filter(function(L){ return L.length; })).map(function(L){ return baraja(L.slice()).sort(function(a, b){ return vistas.indexOf(a.id) - vistas.indexOf(b.id); }); });
  while(U.length < n && P.some(function(L){ return L.length; })) P.forEach(function(L){ if(U.length < n && L.length) U.push(L.shift()); }); return U; }
function anota(k, U){ M[k] = (M[k] || []).filter(function(v){ return !U.some(function(u){ return u.id === v; }); }).concat(U.map(function(u){ return u.id; })).slice(-120); guarda(); }
function junta(T, P){ var U = reparte(P, N, M.vistas || []); anota("vistas", U);
  /* el mismo tema no sale dos veces seguidas si se puede: van por turnos */
  window.TEMA = {test: U, info: {curso: R.curso, tema: "Repaso", vuelve: R.vuelve, color: R.color, bateria: {k: "Repaso mezclado", mezcla: R.curso + ", " + (T.length === R.temas.length ? "todos los temas" : T.length === 1 ? "tema " + T[0][1] : "temas " + T.slice(0, -1).map(function(t){ return t[1]; }).join(", ") + " y " + T[T.length - 1][1])}}};
  return carga("../../assets/v2/bateria.js?v=" + R.v); }

/* ---------- Cuatro para empezar la clase ---------- */
function tx(h){ return String(h == null ? "" : h).replace(/\$\$([\s\S]+?)\$\$/g, function(_, m){ return tex(m, true); }).replace(/\$([^$\n]+?)\$/g, function(_, m){ return tex(m, false); }); }
function tex(m, d){ try { return katex.renderToString(m, {displayMode: d, throwOnError: false}); } catch(e){ return m; } }
function cuatro(P){
  /* cuatro caben en una pantalla: fuera las que tienen un dibujo en cada opción, y con dibujo o tabla, una como mucho */
  P = P.map(function(L){ return L.filter(function(q){ return !(q.opciones || []).some(function(o){ return /<svg/.test(o); }); }); });
  function grande(q){ return /<svg|<table|<img/.test(q.q) || q.q.replace(/<[^>]*>/g, "").length > 210; }
  function elige(){ var U = [], g = 0, usados = M.cuatro || []; reparte(P, 400, usados).forEach(function(q){ if(U.length === 4 || grande(q) && g) return; if(grande(q)) g++; U.push(q); }); anota("cuatro", U); return U; }
  var papel = raiz.querySelector(".m-papel"), U, v_ = 0, ajusta;
  function valor(q){ return q.opciones ? "<b>" + "abcdef"[q.pos.indexOf(q.ok)] + ")</b> " + tx(q.opciones[q.ok]) : tx(String(q.sol).replace(".", ",").replace("-", "−") + (q.unidad ? " " + q.unidad : "")); }
  function pinta(){ U = elige(); papel.innerHTML = '<h1 class="m-tit"><span>Para empezar</span></h1><div class="rp-4">' + U.map(function(q, i){ q.pos = q.opciones ? baraja(q.opciones.map(function(_, k){ return k; })) : [];
      return '<section><h2>' + (i + 1) + ' <small>Tema ' + q.sec + '</small><button class="bt-b" type="button">Respuesta</button></h2><div class="rp-q">' + tx(q.q) + (q.opciones ? '<ol class="rp-o">' + q.pos.map(function(k){ return "<li>" + tx(q.opciones[k]) + "</li>"; }).join("") + "</ol>" : "") + '</div><p class="rp-r" aria-live="polite"></p><div class="rp-pasos" hidden></div></section>'; }).join("") +
      '</div><div class="bt-pie"><button class="bt-b" id="todas">Ver las respuestas</button><button class="bt-b main" id="otras">Otras cuatro</button></div>';
    var S = [].slice.call(papel.querySelectorAll(".rp-4>section"));
    /* si no cabe, la letra de esa pregunta se hace más pequeña */
    function cabe(i){ var q = S[i].querySelector(".rp-q"), k = 1; S[i].style.fontSize = ""; if(innerWidth <= 760 || S[i].classList.contains("sola")) return true; while((q.scrollHeight > q.clientHeight + 2 || q.scrollWidth > q.clientWidth + 2) && k > .72){ k -= .04; S[i].style.fontSize = k + "em"; } return q.scrollHeight <= q.clientHeight + 2; }
    ajusta = function(){ S.forEach(function(_, i){ cabe(i); }); };
    if(!S.every(function(_, i){ return cabe(i); }) && (v_ = v_ + 1) < 12) return pinta(); v_ = 0;
    function ensena(i){ S[i].querySelector(".rp-r").innerHTML = valor(U[i]); S[i].querySelector("button").textContent = "Ver los pasos"; cabe(i); }
    S.forEach(function(s, i){ s.querySelector("button").onclick = function(){ if(!s.querySelector(".rp-r").innerHTML){ ensena(i); return; }
      var sola = s.classList.toggle("sola"), p = s.querySelector(".rp-pasos"); s.parentNode.classList.toggle("una", sola); if(!p.innerHTML) p.innerHTML = tx(U[i].explic); p.hidden = !sola; cabe(i); this.textContent = sola ? "Volver a las cuatro" : "Ver los pasos"; }; });
    document.getElementById("todas").onclick = function(){ U.forEach(function(_, i){ if(!S[i].querySelector(".rp-r").innerHTML) ensena(i); }); this.disabled = true; };
    document.getElementById("otras").onclick = pinta; }
  var v = raiz.querySelector(".m-volver"); v.href = location.pathname; v.title = "Elegir los temas"; pinta(); window.addEventListener("resize", function(){ ajusta(); }); if(document.fonts && document.fonts.ready) document.fonts.ready.then(function(){ ajusta(); }); }
if(location.hash === "#cuatro" && sel.length) document.getElementById("cuatro").click();
})();
