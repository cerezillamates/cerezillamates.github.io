/* Abre un separador cada vez, recuerda el último de cada curso y señala la última ficha que se abrió. Sin JavaScript se ven todos seguidos. */
(function(){
  var T = [].slice.call(document.querySelectorAll(".c-tema")), CLAVE = "carpeta-" + location.pathname;
  if(!T.length) return;
  function lee(){ try{ return localStorage.getItem(CLAVE); }catch(e){ return null; } }
  function abre(id){
    var hay = T.some(function(t){ return t.id === id; });
    if(!hay) id = T[0].id;
    T.forEach(function(t){ var si = t.id === id; t.classList.toggle("abierto", si); t.querySelector(".c-pest a").setAttribute("aria-expanded", si); });
    try{ localStorage.setItem(CLAVE, id); }catch(e){}
  }
  T.forEach(function(t){ var a = t.querySelector(".c-pest a"); a.setAttribute("role", "button");
    a.addEventListener("keydown", function(e){ if(e.key === " "){ e.preventDefault(); a.click(); } });
    a.addEventListener("click", function(e){ e.preventDefault(); abre(t.id); history.replaceState(null, "", "#" + t.id);
      if(a.getBoundingClientRect().top < 0 || window.innerWidth <= 680) a.scrollIntoView({block: "start"}); }); });
  /* «Por aquí vas», en la última ficha abierta */
  var F = [].slice.call(document.querySelectorAll(".c-fichas a")), ULTIMA = CLAVE + "-ficha";
  function vas(){ var u = null; try{ u = localStorage.getItem(ULTIMA); }catch(e){}
    F.forEach(function(a){ var m = a.querySelector("em"); if(m) m.remove();
      if(u && a.getAttribute("href") === u){ m = document.createElement("em"); m.textContent = "Por aquí vas"; a.appendChild(m); } }); }
  F.forEach(function(a){ a.addEventListener("click", function(){ try{ localStorage.setItem(ULTIMA, a.getAttribute("href")); }catch(e){} }); });
  addEventListener("pageshow", vas);
  addEventListener("hashchange", function(){ abre(location.hash.slice(1)); });
  abre(location.hash.slice(1) || lee());
})();
