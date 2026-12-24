/* Direcciones de antes (apuntes.html, clase.html y tareas.html): llevan a su ficha o a su ejercicio.
   La página dice en window.VA cuántos apartados tiene el tema. */
(function(){
  var q = new URLSearchParams(location.search), a = parseInt(q.get("ap"), 10) || 1, n = parseInt(location.hash.replace(/\D/g, ""), 10) || 0, p = location.pathname, h;
  if(a > window.VA) h = a >= 20 ? (window.VA + 1) + (n && !/apuntes/.test(p) ? "-corregir-" + n : "-clase-1") : "";
  else if(/clase/.test(p)) h = a + (n ? "-corregir-" + n : "-clase-1");
  else if(/tareas/.test(p)) h = a + (n ? "-tarea-" + n : "-detras-1");
  else h = a + "-ficha-" + (parseInt(q.get("s"), 10) || 1);
  location.replace("index.html" + (h ? "#" + h : ""));
})();
