/* Junta la batería de un tema nuevo: TEMA.control (enunciado, pasos, gráfica) + TEMA.preguntas (lo que se contesta).
   Pregunta: [texto, opciones | número, opción correcta | unidad, pista]. En las opciones, una gráfica se da como objeto. */
(function(){
var D = window.TEMA, sec = [], G = window.TCGRAF, X = window.TCTEXTO;
D.secciones.forEach(function(s, i){ for(var j = 0; j < s; j++) sec.push((i + 1) + ". " + D.apartados[i].t); });
function visible(g){ return g && (typeof g === "string" || Array.isArray(g) || g.e.some(function(e){ var o = e[e.length - 1]; return !(o && typeof o === "object" && !Array.isArray(o) && o.k); })); }
D.test = D.preguntas.map(function(q, i){ var c = D.control[i], p = {sec: sec[i], pista: X(q[3])};
  p.q = '<div class="tc-texto">' + X(q[0]) + "</div>" + (visible(c[2]) ? G(c[2], 0) : "");
  p.explic = '<ol class="bt-pasos tc-texto">' + c[1].map(function(t){ return "<li>" + X(t) + "</li>"; }).join("") + "</ol>" + (c[2] ? G(c[2], 99) : "");
  if(Array.isArray(q[1])){ p.opciones = q[1].map(function(o){ return typeof o === "string" ? X(o) : G(o, 0); }); p.ok = q[2]; } else { p.sol = q[1]; p.unidad = q[2]; }
  return p; });
D.info = {curso: D.curso, tema: D.tema, bateria: {k: "Batería para el control"}};
})();
