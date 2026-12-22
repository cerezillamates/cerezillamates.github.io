/* Fichas de resumen de cada apartado: salen al final de la explicación, antes de los ejercicios de clase,
   y con el botón «Ficha» mientras se hacen los ejercicios y las tareas.
   {t:título, ini:pregunta, r:[[cabecera, texto], …], p:[pasos], ojo:aviso} */
(function(){
const R = String.raw;
window.FICHAS = {
1: [{t:"Resolver un sistema", ini:"¿Cómo son los coeficientes?",
  r:[["Una letra con 1 o −1", "<b>Sustitución</b>"], ["La misma letra, fácil de despejar en las dos", "<b>Igualación</b>"], ["Los demás", "<b>Reducción</b>, con el m.c.m. de los coeficientes"]],
  p:[R`Dejo cada ecuación así: $ax + by = c$`, "Resuelvo.", "Compruebo en las <b>dos</b>."]},
  {t:"¿Cuántas soluciones hay?", ini:"¿Cómo son las dos rectas?",
  r:[["Se cortan", "Una solución<br><small>compatible determinado</small>"], ["Paralelas", R`Ninguna. Queda $0 = 5$<br><small>incompatible</small>`], ["Son la misma", R`Infinitas. Queda $0 = 0$<br><small>compatible indeterminado</small>`]]}],
2: [{t:"Problemas con sistemas", p:["Escribo qué es la <b>x</b> y qué es la <b>y</b>.", "Una <b>ecuación</b> con cada dato.", "<b>Resuelvo</b> el sistema.", "<b>Compruebo</b> y contesto con una frase."]},
  {t:"¿De dónde salen las dos ecuaciones?", ini:"¿De qué trata?",
  r:[["Cantidades", "Cuántos hay<br>Ruedas, camas o euros"], ["Edades", "Ahora<br>Hace o dentro de unos años"], ["Mezclas", "Kilos<br>Dinero: kilos · precio"], ["Rebajas", R`Precio de antes<br>Precio final, con el índice: $0,80x$`]],
  ojo:"En la misma ecuación no se mezclan unidades"}]
};
})();
