/* Para la PAU (2.º Bach Ciencias): «Tres al día» (tres.html). Los simulacros están en ../simulacro/.
   Los ejercicios salen de banco.js, que hace genera.py con los que ya están en la web.
   Escribe las tarjetas de #teoria antes de que fichas.js y marco.js las repartan en hojas. Las notas se guardan solo en este dispositivo. */
(function(){
"use strict";
var B = window.BANCO, teo = document.getElementById("teoria"), CLAVE = "mates:pau2c-tres", S;
function lee(){ try { return JSON.parse(localStorage.getItem(CLAVE)) || {}; } catch(e){ return {}; } }
function guarda(){ try { localStorage.setItem(CLAVE, JSON.stringify(S)); } catch(e){} }
function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }
function dos(n){ return n < 10 ? "0" + n : "" + n; }
function dentroDe(n){ var d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return d.getFullYear() + "-" + dos(d.getMonth() + 1) + "-" + dos(d.getDate()); }
/* fórmulas $…$ y $$…$$ */
function compone(raiz){ var w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT, null), N = [], n; while((n = w.nextNode())) if(n.data.indexOf("$") >= 0 && !n.parentNode.closest(".katex")) N.push(n);
  N.forEach(function(n){ var t = n.data, re = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g, m, i = 0, f = document.createDocumentFragment();
    while((m = re.exec(t))){ f.append(t.slice(i, m.index)); var s = document.createElement("span"); s.className = "m"; katex.render(m[1] || m[2], s, {displayMode: !!m[1], throwOnError: false, strict: false}); f.append(s); i = re.lastIndex; }
    f.append(t.slice(i)); n.replaceWith(f); }); }
function tarjeta(id, tit, html, c){ return '<div class="tarjeta-tipo c' + (c || 0) + '" id="' + id + '"><h3>' + tit + "</h3>" + html + "</div>"; }
function escribe(T){ teo.innerHTML = "<h2>" + document.querySelector(".portada-pag h1").textContent + "</h2>" + T.join(""); compone(teo); }
function enun(b){ return '<div class="dorso pa-enun">' + b + "</div>"; }
function otra(h){ guarda(); if(h !== undefined) history.replaceState(null, "", location.pathname + h); location.reload(); }

/* ==================== Tres al día: temas mezclados y sin decir el tipo; se vuelve a lo hecho a los 1, 3, 7, 14, 30 y 60 días ==================== */
var DIAS = [1, 3, 7, 14, 30, 60], N = 3;
function tres(){
  S = lee(); S.t = S.t || {};   /* S.t[tipo] = [nivel, día en que vuelve, veces que ha salido] */
  var K = B.tipos.map(function(t){ return t[0] + "|" + t[1]; }), hoy = dentroDe(0), IDX = {}; K.forEach(function(k, i){ if(!(k in IDX)) IDX[k] = i; });
  function ejs(k){ return B.tipos[IDX[k]][3]; }
  /* un ejercicio solo sale si se han dado todos los temas que toca */
  function vale(e){ return !e[3] || e[3].every(function(t){ return S.temas.indexOf(t) >= 0; }); }
  /* el orden de los nuevos depende solo del día: dos compañeros que empiezan a la vez tienen los mismos */
  function mezcla(k){ var h = 7, s = hoy + k; for(var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 1000003; return h; }
  function elige(){ var usados = S.hoy && S.hoy.d === hoy ? S.hoy.v : [], L = [], n = {}, E = [];
    var mia = Object.keys(IDX).filter(function(k){ return S.temas.indexOf(B.tipos[IDX[k]][0]) >= 0 && usados.indexOf(k) < 0; });
    var tocan = mia.filter(function(k){ return S.t[k] && S.t[k][1] <= hoy; }).sort(function(a, b){ return S.t[a][1] < S.t[b][1] ? -1 : S.t[a][1] > S.t[b][1] ? 1 : 0; });
    var nuevos = mia.filter(function(k){ return !S.t[k]; }).sort(function(a, b){ return mezcla(a) - mezcla(b); });
    function mete(C, max, tope){ C.forEach(function(k){ if(L.length >= max || L.some(function(x){ return x[0] === k; })) return; var t = B.tipos[IDX[k]][0], A = ejs(k), v = S.t[k] ? S.t[k][2] : 0, j; if((n[t] || 0) >= tope) return;
      for(j = 0; j < A.length && (E.indexOf(A[(v + j) % A.length][2]) >= 0 || !vale(A[(v + j) % A.length])); j++); if(j === A.length) return; v = (v + j) % A.length; E.push(A[v][2]); n[t] = (n[t] || 0) + 1; L.push([k, v, null, 0]); }); }
    mete(tocan, N - 1, 1); mete(nuevos, N, 1); mete(tocan, N, N); mete(nuevos, N, N);
    S.hoy = {d: hoy, v: usados.concat(L.map(function(x){ return x[0]; })), L: L}; guarda(); }
  /* x = [tipo, ejercicio, me ha salido o no, nivel que tenía] */
  function marca(j, si){ var x = S.hoy.L[j], t = S.t[x[0]] || [0, "", 0]; if(x[2] === null){ x[3] = t[0]; t[2]++; } t[0] = si ? Math.min(x[3] + 1, DIAS.length - 1) : 0; t[1] = dentroDe(DIAS[t[0]]); S.t[x[0]] = t; x[2] = si; guarda(); }
  function pie(j){ var x = S.hoy.L[j], t = B.tipos[IDX[x[0]]], e = t[3][x[1]], h = '<p class="pa-bot"><a class="pa-b" href="' + e[2] + '" target="_blank" rel="noopener">Pizarra y solución</a><button type="button" class="pa-b ve" data-nj="' + j + '" data-si="1" aria-pressed="' + (x[2] === true) + '">Me ha salido</button><button type="button" class="pa-b ro" data-nj="' + j + '" data-si="0" aria-pressed="' + (x[2] === false) + '">No me ha salido</button></p>';
    if(x[2] !== null){ var d = DIAS[S.t[x[0]][0]]; h += "<p>" + esc(t[4]) + ': <a href="' + t[2] + '">' + esc(t[1]) + "</a>. Vuelve " + (d === 1 ? "mañana" : "dentro de " + d + " días") + ".</p>"; }
    return h; }
  var ESTADO = ["sin ver", "no me salió", "en marcha", "me sale"];
  function estado(k){ var s = S.t[k]; return !s ? 0 : s[0] === 0 ? 1 : s[0] < 3 ? 2 : 3; }
  function mapa(){ var c = [0, 0, 0, 0], h = B.temas.map(function(nom, i){ return '<div class="pa-fila"><b>' + esc(nom) + "</b><span>" + B.tipos.map(function(t, k){ if(t[0] !== i) return ""; var e = estado(K[k]), n = esc(t[4] + ". " + t[1]) + ": " + ESTADO[e]; c[e]++; return '<a class="e' + e + '" href="' + t[2] + '" title="' + n + '" aria-label="' + n + '"></a>'; }).join("") + "</span></div>"; }).join("");
    return "<p>Cada cuadro es un tipo de ejercicio de la PAU. Al pulsarlo se abre su ficha.</p>" + h + '<p class="pa-ley">' + ESTADO.map(function(n, e){ return '<span><i class="e' + e + '"></i>' + n + ": " + c[e] + "</span>"; }).join("") + "</p>"; }
  function temas(){ return '<div class="pa-temas">' + B.temas.map(function(n, i){ return '<label><input type="checkbox" value="' + i + '"' + (S.temas && S.temas.indexOf(i) >= 0 ? " checked" : "") + "> " + esc(n) + "</label>"; }).join("") + "</div>"; }
  var T = [], como = "<p>Tres ejercicios de la PAU cada día, mezclados y sin decir de qué tipo son: decidirlo es parte del ejercicio.</p><p>Lo que te sale vuelve cada vez más tarde, a los 3, 7, 14, 30 y 60 días. Lo que no te sale, al día siguiente.</p>";
  if(!S.temas || !S.temas.length) T.push(tarjeta("hoy", "Tres al día", como + "<h4>Marca los temas que ya has dado</h4>" + temas() + '<p class="pa-bot"><button type="button" class="pa-b lleno" data-empieza>Empezar</button></p>'));
  else {
    if(!S.hoy || S.hoy.d !== hoy) elige();
    S.hoy.L = S.hoy.L.filter(function(x){ return x[0] in IDX && ejs(x[0])[x[1]]; });
    S.hoy.L.forEach(function(x, j){ var e = ejs(x[0])[x[1]]; T.push(tarjeta("e" + (j + 1), "Ejercicio " + (j + 1) + " <small>" + esc(e[0]) + "</small>", enun(e[1]) + '<div data-pie="' + j + '">' + pie(j) + "</div>")); });
    if(!S.hoy.L.length) T.push(tarjeta("e1", "Tres al día", "<p>Por hoy no queda ninguno de los temas que has marcado.</p>"));
    T.push(tarjeta("mapa", "¿Qué me sale?", '<div id="pa-mapa">' + mapa() + '</div><p class="pa-bot"><button type="button" class="pa-b" data-mas>Otros tres</button></p>', 1));
    T.push(tarjeta("temas", "Los temas que entran", temas() + '<p class="pa-bot"><button type="button" class="pa-b lleno" data-empieza>Guardar</button></p>' + como + "<p>Lo que marcas se guarda solo en este dispositivo.</p>", 2));
  }
  escribe(T);
  teo.addEventListener("click", function(ev){ var b = ev.target.closest("button"); if(!b) return;
    if(b.dataset.nj !== undefined){ marca(+b.dataset.nj, b.dataset.si === "1"); teo.querySelector('[data-pie="' + b.dataset.nj + '"]').innerHTML = pie(+b.dataset.nj); document.getElementById("pa-mapa").innerHTML = mapa(); window.dispatchEvent(new Event("resize")); }
    else if("empieza" in b.dataset){ var V = [].map.call(b.closest(".tarjeta-tipo").querySelectorAll("input:checked"), function(x){ return +x.value; }); if(!V.length) return; S.temas = V; if(S.hoy && S.hoy.L.every(function(x){ return x[2] === null; })) S.hoy = null; otra(""); }
    else if("mas" in b.dataset){ elige(); otra("#e1"); } });
}

tres();
})();
