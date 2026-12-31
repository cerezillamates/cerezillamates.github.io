/* Modo profesora: solo en el navegador de la profesora se puede imprimir (salvo la tabla de ejercicios de selectividad, que imprime quien tiene la clave de clase, tablas-pau.js), seleccionar y copiar, y se ven los enlaces de descarga
   de los apuntes propios (PDF y Word de la web). Las soluciones de otros profes (enlaces externos) se ven siempre.
   Se activa una vez abriendo cualquier página con ?profe=FRASE (y se desactiva con ?profe=salir).
   La frase no está aquí: solo su huella SHA-256. En su navegador se guarda la frase y en cada visita
   se comprueba su huella, así que no basta con copiar la huella del código.
   Es una barrera para el alumnado, no una protección total. */
/* La versión para cada pantalla (ordenador, tablet, pizarra o móvil) y la app van en aparato.js. Se carga desde aquí porque
   este archivo está en la cabecera de todas las páginas, y así la página ya sale con su tamaño. */
if(document.currentScript && document.readyState === "loading") document.write('<script src="' + document.currentScript.src.replace(/profe\.js.*$/, "aparato.js?v=20261231a") + '"><\/script>');
(function(){
  var H = "f7e6daeb0dae4f1b74c7a526fc04c7e1917ec55a8e7b9343f9b5291f1d3887f3", K = "mates:profe", d = document.documentElement;
  var css = 'html:not(.profe) [data-imprimir],html:not(.profe) .solo-profe,html:not(.profe) button[onclick="print()"],html:not(.profe) a[href$="apuntes.pdf"],html:not(.profe) a[href*="Apuntes_"],html:not(.profe) a[href$=".pdf"]:not([href^="http"]),html:not(.profe) a[href$=".docx"]:not([href^="http"]),html:not(.profe) a[download],html:not(.profe) [data-descarga]{display:none!important}'
    + '@media print{html:not(.profe):not(.imprime-tabla):not(.imprime-pau) body>*{display:none!important}html:not(.profe):not(.imprime-tabla):not(.imprime-pau) body::before{content:"Estos materiales no se pueden imprimir desde la web. Puedes estudiarlos en cerezillamates.github.io.";display:block;font:16pt/1.5 sans-serif;padding:2cm;color:#1b2130}}';
  /* el alumnado no puede seleccionar ni copiar los ejercicios; sí escribir en los campos, copiar el código de las baterías, usar los enlaces y el lector de pantalla */
  var CAMPO = "input,textarea,select,[contenteditable],.bt-linea,.bt-cod,#linea";
  css += 'html:not(.profe) body,html:not(.profe) body :not(input,textarea,select,[contenteditable],[contenteditable] *,.bt-linea,.bt-linea *,.bt-cod,.bt-cod *,#linea){-webkit-user-select:none!important;user-select:none!important}html:not(.profe) :is(input,textarea,[contenteditable],.bt-linea,.bt-cod,#linea){-webkit-user-select:text!important;user-select:text!important}html:not(.profe) img{-webkit-touch-callout:none}';
  ["copy", "cut", "dragstart", "contextmenu"].forEach(function(t){ document.addEventListener(t, function(ev){
    var e = ev.target.nodeType === 1 ? ev.target : ev.target.parentElement; if(d.classList.contains("profe") || !e || !e.closest || e.closest(CAMPO)) return;
    if(t === "contextmenu" && (e.closest("a") || !e.closest("img,svg,canvas"))) return;
    if(t === "dragstart" && e.closest("[draggable=true]")) return;
    ev.preventDefault(); }); });
  var st = document.createElement("style"); st.textContent = css; (document.head || d).appendChild(st);
  function huella(frase){
    return crypto.subtle.digest("SHA-256", new TextEncoder().encode("cerezillamates:" + frase)).then(function(b){
      return Array.from(new Uint8Array(b)).map(function(x){ return x.toString(16).padStart(2,"0"); }).join("");
    });
  }
  if(!(window.crypto && crypto.subtle)) return;
  var q, guardada = null;
  try{ q = new URLSearchParams(location.search).get("profe"); }catch(e){}
  try{ guardada = localStorage.getItem(K); }catch(e){}
  if(q === "salir"){ try{ localStorage.removeItem(K); }catch(e){} d.classList.remove("profe"); return; }
  var frase = q || guardada;
  if(!frase) return;
  huella(frase).then(function(h){
    if(h === H){ d.classList.add("profe"); try{ localStorage.setItem(K, frase); }catch(e){} }
    else if(!q){ try{ localStorage.removeItem(K); }catch(e){} }
    if(q){ try{ history.replaceState(null, "", location.pathname + location.hash); }catch(e){} }
  });
})();
