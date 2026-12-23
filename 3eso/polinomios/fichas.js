/* Fichas de resumen de cada apartado: salen al final de la explicación, antes de los ejercicios de clase,
   y con el botón «Ficha» mientras se hacen los ejercicios y las tareas.
   {t:título, ini:pregunta, r:[[cabecera, texto], …], p:[pasos], ojo:aviso} */
(function(){
const R = String.raw;
window.FICHAS = {
1: [{t:"Operar con polinomios", ini:"¿Qué operación hago?",
  r:[["Sumar", "Junto los términos semejantes. Los exponentes no cambian."], ["Restar", R`Cambio <b>todos</b> los signos del que resta.`], ["Multiplicar", R`Todos por todos. Los exponentes se suman.<br>$2x^3 \cdot 5x = 10x^4$`]],
  p:["Productos.", "Quito paréntesis.", "Junto semejantes y ordeno."],
  ojo:R`Grado del producto: la suma de los grados`}],
2: [{t:"Identidades notables", ini:"¿Qué tengo?",
  r:[["Suma al cuadrado", R`$(a + b)^2 = a^2 + 2ab + b^2$`], ["Resta al cuadrado", R`$(a - b)^2 = a^2 - 2ab + b^2$`], ["Suma por diferencia", R`$(a + b)(a - b) = a^2 - b^2$`]],
  ojo:R`El cuadrado es de todo: $(2x^2)^2 = 4x^4$`},
  {t:"Reconocer una identidad", ini:"¿Cuántos términos tiene?",
  r:[["Dos, restando", R`¿Son dos cuadrados?<br>$x^2 - 25 = (x + 5)(x - 5)$`], ["Tres", R`¿Dos cuadrados y el doble producto?<br>$x^2 + 14x + 49 = (x + 7)^2$`]],
  ojo:R`$x^2 + 9$ no es ninguna identidad`}],
3: [{t:"Dividir polinomios", ini:"¿Cómo es el divisor?",
  r:[[R`$x - a$`, "<b>Ruffini</b>, poniendo a la izquierda el número que lo anula."], ["Cualquier otro", "<b>División en caja</b>, hasta que el resto tenga menos grado que el divisor."]],
  p:["Ordeno el dividendo y pongo los <b>ceros</b> que falten.", "Divido.", R`Compruebo: $D = d \cdot C + R$`],
  ojo:R`Entre $x + 3$, en Ruffini se pone $-3$`},
  {t:"¿Solo me piden el resto?", ini:R`$P(x) : (x - a)$`,
  r:[["Teorema del resto", R`El resto es $P(a)$`], [R`Si $P(a) = 0$`, R`La división es exacta y $a$ es <b>raíz</b>`]]}],
4: [{t:"Factorizar un polinomio", p:["Factor <b>común</b>.", "¿Es una <b>identidad</b>?", R`<b>Grado 2</b>: la fórmula<br>$a(x - x_1)(x - x_2)$`, R`<b>Grado 3 o más</b>: Ruffini con los divisores del número`],
  ojo:R`Si la raíz es $-1$, el factor es $x + 1$`},
  {t:"Fracciones algebraicas", ini:"¿Qué operación hago?",
  r:[["Simplificar", "Factorizo arriba y abajo y tacho factores."], ["Multiplicar", "En línea. Dejo los paréntesis sin multiplicar."], ["Dividir", "En cruz."], ["Sumar o restar", "Mismo denominador: m.c.m."]],
  ojo:"Se tachan factores, nunca sumandos"}]
};
})();
