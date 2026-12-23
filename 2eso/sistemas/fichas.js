/* Fichas de resumen de cada apartado: salen al final de la explicación, antes de los ejercicios de clase,
   y con el botón «Ficha» mientras se hacen los ejercicios y las tareas.
   {t:título, ini:pregunta, r:[[cabecera, texto], …], p:[pasos], ojo:aviso} */
(function(){
const R = String.raw;
window.FICHAS = {
1: [{t:"Resolver un sistema", ini:"¿Cómo son los coeficientes?",
  r:[["Una letra con 1 o −1", "<b>Sustitución</b><br>La despejo y la sustituyo en la otra ecuación."], ["La misma letra es fácil de despejar en las dos", "<b>Igualación</b><br>La despejo en las dos e igualo."], ["Una letra con coeficientes iguales u opuestos", "<b>Reducción</b><br>Sumo o resto las ecuaciones."]],
  ojo:"La solución son dos números, x e y, y cumplen las dos ecuaciones"}],
2: [{t:"Problemas con sistemas", p:["Escribo qué es la <b>x</b> y qué es la <b>y</b>.", "Una <b>ecuación</b> con cada dato.", "<b>Resuelvo</b> el sistema.", "<b>Compruebo</b> y contesto con una frase."]},
  {t:"¿De dónde salen las dos ecuaciones?", ini:"¿De qué trata?",
  r:[["Animales, monedas, vehículos", "Cuántos hay<br>Patas, euros o ruedas"], ["Compras", "Cada compra es una ecuación"], ["Edades", "Ahora<br>Dentro de unos años"], ["Mezclas", "Litros o kilos<br>Dinero"]],
  ojo:"En la misma ecuación no se mezclan unidades"}]
};
})();
