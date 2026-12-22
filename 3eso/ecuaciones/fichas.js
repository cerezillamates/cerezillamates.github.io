/* Fichas de resumen de cada apartado: salen al final de la explicación, antes de los ejercicios de clase,
   y con el botón «Ficha» mientras se hacen los ejercicios y las tareas.
   {t:título, ini:pregunta, r:[[cabecera, texto], …], p:[pasos], ojo:aviso} */
(function(){
const R = String.raw;
window.FICHAS = {
1: [{t:"Ecuaciones de primer grado", p:["Quito <b>denominadores</b>: todo por el m.c.m.", "Quito <b>paréntesis</b>.", "Las <b>x</b> a un lado y los números al otro.", "<b>Despejo</b> y compruebo."]},
  {t:"¿Y si…?", ini:"¿Qué ha pasado?",
  r:[[R`Queda $0 = 5$`, "No tiene solución"], [R`Queda $0 = 0$`, "Valen todos los números"], ["Un producto igual a 0", R`Cada factor igual a 0<br>$x(x - 7) = 0 \;$, $\; x = 0$ o $x = 7$`]],
  ojo:"También se multiplican por el m.c.m. los términos sin denominador"}],
2: [{t:"Ecuaciones de segundo grado", ini:R`$ax^2 + bx + c = 0$. ¿Qué falta?`,
  r:[[R`Falta la $x$`, R`Despejo y hago la raíz con $\pm$<br>$x^2 = 9 \;$, $\; x = \pm 3$`], ["Falta el número", R`Factor común<br>$x(4x - 5) = 0$`], ["No falta nada", R`$x = \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}$`]],
  ojo:"Primero ordena e iguala a 0. Después, la fórmula."},
  {t:"¿Cuántas soluciones tiene?", ini:R`Discriminante $\;\Delta = b^2 - 4ac$`,
  r:[[R`$\Delta > 0$`, "Dos soluciones"], [R`$\Delta = 0$`, "Una solución (doble)"], [R`$\Delta < 0$`, "No tiene solución"]]}],
3: [{t:"Problemas con ecuaciones", p:["Escribo qué es la <b>x</b>.", "Escribo lo demás con la x: <b>dibujo o tabla</b>.", "Planteo y <b>resuelvo</b>.", "¿Tiene <b>sentido</b>? Contesto con una frase."]},
  {t:"¿De qué trata el problema?", ini:"¿Qué ecuación planteo?",
  r:[["Mezclas", "Dinero del 1.º + dinero del 2.º = dinero de la mezcla"], ["Uno hacia el otro", "Las distancias <b>suman</b> lo que los separa"], ["Uno alcanza al otro", "Las distancias son <b>iguales</b>"], ["Geometría", "Dibujo, fórmula del área o Pitágoras"]],
  ojo:R`Distancia = velocidad · tiempo. Y 0,5 h son 30 min.`}]
};
})();
