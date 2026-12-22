/* Cuenta atrás para la PAU de Andalucía (1, 2 y 3 de junio de 2027): etiqueta pequeña en la barra
   de arriba, siempre a la vista, en las páginas de 2.º Bach CCSS. Al pulsarla lleva al calendario de entregas.
   Se carga justo después de la barra. Para otro curso, cambia PRIMERO y ULTIMO. */
(function(){
  var PRIMERO = new Date(2027,5,1), ULTIMO = new Date(2027,5,3);
  var raiz = document.currentScript.src.replace(/assets\/v2\/cuenta-pau\.js.*$/, "");
  var a = document.createElement("a");
  a.className = "cuenta-pau";
  a.href = raiz + "2bach-ccss/entregas.html#calendario";
  a.title = "PAU de Andalucía: 1, 2 y 3 de junio de 2027. Pulsa para ver el calendario de entregas semanales";
  function pinta(){
    var h = new Date(); h.setHours(0,0,0,0);
    var d = Math.round((PRIMERO - h)/864e5);
    a.hidden = h > ULTIMO;
    a.innerHTML = d > 1 ? '<span class="cp-l">Faltan </span><b>' + d + ' días</b><span class="cp-l"> para la PAU</span>'
      : d === 1 ? '<span class="cp-l">Falta </span><b>1 día</b><span class="cp-l"> para la PAU</span>'
      : d === 0 ? '<b>Hoy<span class="cp-l"> empieza la</span> PAU</b>' : '<b>PAU en marcha</b>';
  }
  var st = document.createElement("style");
  st.textContent = '.cuenta-pau{margin-left:auto;flex:none;font:400 .8rem/1.3 "Atkinson Hyperlegible Next",system-ui,sans-serif;color:#525b6c;background:#fff;border:1px solid #d9dee8;border-radius:999px;padding:3px 10px;text-decoration:none;white-space:nowrap}'
    + '.cuenta-pau[hidden]{display:none}.cuenta-pau b{color:#d2232a;font-weight:700}.cuenta-pau:hover{border-color:#1c3dc2}'
    + '.barra .cuenta-pau+.acciones{margin-left:0}'
    + '.cuenta-pau.suelta{position:fixed;top:calc(8px + env(safe-area-inset-top,0px));right:12px;z-index:40}'
    + '@media (max-width:1150px){.cuenta-pau .cp-l{display:none}}'
    + '@media (max-width:760px){.cuenta-pau{padding:8px 10px}.brand .cuenta-pau{padding:4px 10px}}@media (max-width:560px){.barra-in:has(.volver) .marca span{display:none}}@media (max-width:350px){.barra .cuenta-pau{padding:8px 5px}.barra-in{gap:8px}}'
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
