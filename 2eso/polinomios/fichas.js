/* Fichas de resumen de cada apartado: salen al final de la explicación, antes de los ejercicios de clase,
   y con el botón «Ficha» mientras se hacen los ejercicios y las tareas.
   {t:título, ini:pregunta, r:[[cabecera, texto], …], p:[pasos], ojo:aviso} */
(function(){
const R = String.raw;
const D = window.DIB || {f:()=>""};
window.FICHAS = {
1: [{t:"Lenguaje algebraico", ini:"¿Qué dice la frase?",
  r:[["El doble de un número", R`$2x$`], ["Un número más 5", R`$x + 5$`], ["El cuadrado de un número", R`$x^2$`], ["La mitad de un número", R`$\dfrac{x}{2}$`], ["El número siguiente", R`$x + 1$`]],
  p:["Elijo qué es la <b>x</b>.", "Traduzco en el <b>orden</b> de las operaciones.", "Compruebo con un <b>número</b>."],
  ojo:R`El doble de $x + 3$ lleva paréntesis: $2(x + 3)$`},
  {t:"Valor numérico", p:["Cambio la letra por el número, con <b>paréntesis</b> si es negativo.", "Primero, las <b>potencias</b>.", "Después, los <b>productos</b>.", "Al final, <b>sumas y restas</b>."],
  ojo:R`$(-3)^2 = 9$, pero $-3^2 = -9$`},
  {t:"Juntar lo que es igual",
  r:[["Peces", D.f("pez = 1 pez", "pez pez = 2 pez", "pez pez pez pez pez pez = 6 pez") + "Si no hay número delante, es <b>uno</b>."], ["Manzanas y zanahorias", D.f("2 manzana + zanahoria + manzana") + D.f("= 3 manzana + zanahoria") + "Las manzanas con las manzanas y las zanahorias con las zanahorias."]],
  ojo:"No se pueden unir manzanas con zanahorias"}],
2: [{t:"Operar con monomios", ini:"¿Qué operación hago?",
  r:[["Sumar o restar", R`Solo si son <b>semejantes</b><br>$5x^2 + 3x^2 = 8x^2$`], ["Multiplicar", R`Los exponentes se <b>suman</b><br>$3x^2 \cdot 5x = 15x^3$`], ["Dividir", R`Los exponentes se <b>restan</b><br>$\dfrac{12x^5}{4x^2} = 3x^3$`]],
  ojo:R`Si no se ve el número, es un 1: $x = 1x^1$`}],
3: [{t:"Operar con polinomios", ini:"¿Qué operación hago?",
  r:[["Sumar", "Junto los términos semejantes."], ["Restar", R`Cambio <b>todos</b> los signos del segundo.`], ["Número por polinomio", R`$2(x + 5) = 2x + 10$`], ["Polinomio por polinomio", "Todos por todos y después junto."]],
  p:["Productos.", "Quito paréntesis.", "Junto semejantes."],
  ojo:R`El menos cambia todos los signos: $-(x^2 - 3x + 1) = -x^2 + 3x - 1$`}],
4: [{t:"Identidades notables", ini:"¿Qué tengo?",
  r:[["Suma al cuadrado", R`$(a + b)^2 = a^2 + 2ab + b^2$`], ["Resta al cuadrado", R`$(a - b)^2 = a^2 - 2ab + b^2$`], ["Suma por diferencia", R`$(a + b)(a - b) = a^2 - b^2$`]],
  ojo:R`$(x + 3)^2$ no es $x^2 + 9$: falta el doble, $6x$`},
  {t:"Descomponer en factores", p:[R`¿Hay algo que se repite en todos? <b>Factor común</b>:<br>$3x^2 + 6x = 3x(x + 2)$`, R`¿Lo que queda es una <b>identidad</b>?<br><small>$x^2 - 9 = (x + 3)(x - 3)$</small>`, R`Si es una fracción, <b>simplifico</b> lo que multiplica a todo.`],
  ojo:"Los sumandos no se tachan"}]
};
})();
