/* Fichas de resumen de cada apartado: salen al final de la explicación, antes de los ejercicios de clase,
   y con el botón «Ficha» mientras se hacen los ejercicios y las tareas.
   {t:título, ini:pregunta, r:[[cabecera, texto], …], p:[pasos], ojo:aviso} */
(function(){
const R = String.raw;
window.FICHAS = {
1: [{t:"Ecuaciones de primer grado", p:["Quito <b>paréntesis</b>.", R`Las <b>x</b> a un lado y los <b>números</b> al otro.`, "Junto.", "Despejo.", "Compruebo."]},
  {t:"Pasar de un miembro a otro", ini:"¿Cómo está ese número?",
  r:[["Sumando", "pasa restando"], ["Restando", "pasa sumando"], ["Multiplicando", "pasa dividiendo, con su signo"], ["Dividiendo", "pasa multiplicando"]],
  ojo:R`Si se van las x: $0 = 5$, no hay solución. $0 = 0$, valen todos los números.`}],
2: [{t:"Ecuaciones con denominadores", p:["Calculo el <b>m.c.m.</b>", "Multiplico <b>todos</b> los términos por él.", "Quito paréntesis.", "Junto, despejo y compruebo."],
  r:[["Un menos delante de la fracción", R`$-\dfrac{x - 6}{7}$ por 35 es $-5(x - 6)$<br>$-5x + 30$`], ["Un término sin denominador", R`También se multiplica:<br>$1$ por 35 es $35$`]],
  ojo:"El numerador, siempre entre paréntesis"}],
3: [{t:"Ecuaciones de segundo grado", ini:R`$ax^2 + bx + c = 0$. ¿Qué falta?`,
  r:[[R`Falta la $x$`, R`Despejo y hago la raíz con $\pm$<br>$x^2 = 49 \;$, $\; x = \pm 7$`], ["Falta el número", R`Factor común<br>$x(x - 6) = 0 \;$, $\; x = 0$ o $x = 6$`], ["No falta nada", R`$x = \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}$`]],
  ojo:"Antes de la fórmula, ordena e iguala a 0"},
  {t:"¿Cuántas soluciones tiene?", ini:R`Miro $\;b^2 - 4ac$`,
  r:[["Positivo", "Dos soluciones"], ["Cero", "Una solución"], ["Negativo", "No tiene solución"]]}],
4: [{t:"Problemas con ecuaciones", p:["<b>Leo</b> y escribo qué es la x.", "Escribo lo demás <b>con la x</b>.", "Planteo la ecuación y la <b>resuelvo</b>.", "<b>Compruebo</b> y contesto con una frase."]},
  {t:"¿De qué trata el problema?", ini:"¿Qué escribo con la x?",
  r:[["Números y dinero", "Llamo x al más pequeño. <b>Es</b> se escribe ="], ["Edades", R`Dentro de 5 años: $+5$ a <b>todos</b>`], ["Geometría", "Dibujo la figura y pongo las medidas"], ["Fracciones de un total", "Partes + lo que queda = total"]],
  ojo:"Hallar la x no siempre es contestar: vuelve a leer la pregunta"}]
};
})();
