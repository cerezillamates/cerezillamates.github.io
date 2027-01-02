/* Cuenta atrás para la PAU de Andalucía (1, 2 y 3 de junio de 2027): pósit con el número de días en la barra
   de arriba, siempre a la vista, en las páginas de 2.º Bach CCSS. Al pulsarla lleva al calendario de entregas.
   Se carga justo después de la barra. Para otro curso, cambia PRIMERO y ULTIMO. */
(function(){
  var PRIMERO = new Date(2027,5,1), ULTIMO = new Date(2027,5,3);
  var raiz = document.currentScript.src.replace(/assets\/v2\/cuenta-pau\.js.*$/, "");
  var a = document.createElement("a");
  a.className = "cuenta-pau";
  var CIE = /2bach-ciencias/.test(location.pathname);
  a.title = "PAU de Andalucía: 1, 2 y 3 de junio de 2027. Pulsa para ver " + (CIE ? "cómo es el examen" : "el calendario de entregas semanales");
  a.href = raiz + (CIE ? "2bach-ciencias.html#examen" : "2bach-ccss/entregas.html#calendario");
  function pinta(){
    var h = new Date(); h.setHours(0,0,0,0);
    var d = Math.round((PRIMERO - h)/864e5);
    a.hidden = h > ULTIMO;
    a.innerHTML = d > 0 ? "<b>" + d + "</b>" + (d === 1 ? "día" : "días") : "<b>PAU</b>";
    a.setAttribute("aria-label", d > 0 ? d + (d === 1 ? " día" : " días") + " para la PAU" : "PAU");
  }
  var st = document.createElement("style");
  st.textContent = '.cuenta-pau{margin-left:auto;flex:none;box-sizing:border-box;width:46px;height:46px;display:grid;align-content:center;justify-items:center;font:700 .95rem/.8 Caveat,cursive;color:#1a2233;background:#ffb3cf;box-shadow:0 3px 6px rgba(20,28,50,.22);transform:rotate(-3deg);text-decoration:none}'
    + '.cuenta-pau b{font-size:1.65rem;line-height:.85}.cuenta-pau[hidden]{display:none}.cuenta-pau:hover{transform:none}'
    + '.barra .cuenta-pau+.acciones{margin-left:0}'
    + '.cuenta-pau.suelta{position:fixed;top:calc(8px + env(safe-area-inset-top,0px));right:12px;z-index:40}'
    + '@media (max-width:560px){.barra-in:has(.volver) .marca span{display:none}}@media (max-width:350px){.barra-in{gap:8px}}'
    + '@media print{.cuenta-pau{display:none!important}}';
  document.head.appendChild(st);
  pinta();
  var barra = document.querySelector(".barra-in"), marca = document.querySelector("header.top .brand");
  if(barra) barra.insertBefore(a, barra.querySelector(".acciones"));
  else if(marca) marca.appendChild(a);
  else { a.classList.add("suelta"); document.body.appendChild(a); }
  /* si la página se queda abierta de un día para otro */
  document.addEventListener("visibilitychange", function(){ if(!document.hidden) pinta(); });
})();
