/* Abre un separador cada vez y recuerda el último de cada curso. Sin JavaScript se ven todos seguidos. */
(function(){
  var T = [].slice.call(document.querySelectorAll(".c-tema")), CLAVE = "carpeta-" + location.pathname;
  if(!T.length) return;
  function lee(){ try{ return sessionStorage.getItem(CLAVE); }catch(e){ return null; } }
  function abre(id){
    var hay = T.some(function(t){ return t.id === id; });
    if(!hay) id = T[0].id;
    T.forEach(function(t){ var si = t.id === id; t.classList.toggle("abierto", si); t.querySelector(".c-pest a").setAttribute("aria-expanded", si); });
    try{ sessionStorage.setItem(CLAVE, id); }catch(e){}
  }
  T.forEach(function(t){ var a = t.querySelector(".c-pest a"); a.setAttribute("role", "button");
    a.addEventListener("keydown", function(e){ if(e.key === " "){ e.preventDefault(); a.click(); } });
    a.addEventListener("click", function(e){ e.preventDefault(); abre(t.id); history.replaceState(null, "", "#" + t.id);
      if(a.getBoundingClientRect().top < 0 || window.innerWidth <= 680) a.scrollIntoView({block: "start"}); }); });
  addEventListener("hashchange", function(){ abre(location.hash.slice(1)); });
  abre(location.hash.slice(1) || lee());
})();
