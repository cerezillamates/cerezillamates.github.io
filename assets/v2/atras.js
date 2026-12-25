/* Volver atrás: el botón del navegador y las flechas de volver dejan en la misma ficha y en la misma hoja.
   ATRAS.capa(cierra)  se llama al abrir un ejercicio encima de la ficha: atrás lo cierra en vez de salir de la página
   ATRAS.quita()       se llama al cerrarlo con su botón
   ATRAS.anota(url, e) apunta en el historial dónde se está; si cambia la dirección o e.v, atrás vuelve a lo anterior
   ATRAS.sitio()       lo apuntado, al volver a la página con atrás o con la flecha de la hoja de ejercicios */
(function(){
  var cierra = null, solo = false, CLAVE = "sitio:" + location.pathname.replace(/[^\/]*$/, "");
  function mete(o, quita){ var s = Object.assign({}, history.state, o); if(quita) delete s[quita]; return s; }
  function lee(){ try { return JSON.parse(sessionStorage.getItem(CLAVE)); } catch(e){ return null; } }
  if(history.state && history.state.capa) history.replaceState(mete({}, "capa"), "");
  window.addEventListener("popstate", function(ev){
    if(solo){ solo = false; return; }
    if(ev.state && ev.state.capa){ if(!cierra) history.replaceState(mete({}, "capa"), ""); return; }
    if(cierra){ var f = cierra; cierra = null; f(); } });
  window.ATRAS = {
    capa: function(f){ if(!cierra) history.pushState(mete({capa: 1}), ""); cierra = f; },
    quita: function(){ if(!cierra) return; cierra = null; if(history.state && history.state.capa){ solo = true; history.back(); } },
    anota: function(url, e, tit){
      var s = history.state || {}, nueva = s.sitio && (url !== (decodeURIComponent(location.hash) || "#") || (s.v || 0) !== (e.v || 0));
      e.sitio = 1; if(s.capa && !nueva) e.capa = 1;
      history[nueva ? "pushState" : "replaceState"](e, "", url);
      try { sessionStorage.setItem(CLAVE, JSON.stringify({url: location.pathname + location.hash, e: {sitio: 1, h: e.h, v: e.v}, tit: tit || ""})); } catch(x){} },
    sitio: function(){ var s = history.state, g; if(s && s.sitio) return s;
      try { if(sessionStorage.getItem("vuelve") === location.pathname + location.hash && (g = lee()) && g.url === location.pathname + location.hash) s = g.e; sessionStorage.removeItem("vuelve"); } catch(x){}
      return s && s.sitio ? s : null; }
  };
  /* desde la ficha se pasa a la hoja con todos los ejercicios: su flecha vuelve a la ficha */
  document.addEventListener("DOMContentLoaded", function(){
    var a = document.querySelector("header.m-cab>a.m-volver"), g = lee(), de = document.referrer.replace(location.origin, "").replace(/[?#].*$/, "");
    if(!a || !g || !g.tit || g.url.replace(/#.*$/, "") !== de || de === location.pathname) return;
    a.href = g.url; a.textContent = g.tit; a.title = "Volver a " + g.tit;
    a.addEventListener("click", function(){ try { sessionStorage.setItem("vuelve", g.url); } catch(x){} }); });
})();
