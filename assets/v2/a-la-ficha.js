/* Direcciones de antes (apuntes.html, clase.html y tareas.html): llevan a su ficha o a su ejercicio.
   La página dice en window.VA cuántos apartados tiene el tema y, si alguno ha cambiado de sitio, en window.PASA:
   {"6.2": [apartado, ficha, ejercicios de clase que van antes, tareas que van antes]} o {"21": "bateria.html"} */
(function(){
  var q = new URLSearchParams(location.search), v = q.get("ap") || "1", a = parseInt(v, 10) || 1, n = parseInt(location.hash.replace(/\D/g, ""), 10) || 0, p = location.pathname, h,
      P = (window.PASA || {})[v] || (a > window.VA ? null : [a, 0, 0, 0]);
  if(typeof P === "string") return location.replace(P);
  if(!P) h = a >= 20 ? (window.VA + 1) + (n && !/apuntes/.test(p) ? "-corregir-" + n : "-clase-1") : "";
  else if(/clase/.test(p)) h = P[0] + (n ? "-corregir-" + (P[2] + n) : "-clase-" + (Math.floor(P[2] / 4) + 1));
  else if(/tareas/.test(p)) h = P[0] + (n ? "-tarea-" + (P[3] + n) : "-detras-" + (P[1] || 1));
  else h = P[0] + "-ficha-" + (P[1] || parseInt(q.get("s"), 10) || 1);
  location.replace("index.html" + (h ? "#" + h : ""));
})();
