/* 2.º ESO · Polinomios: las fichas y los ejercicios que llevan detrás (ver assets/v2/tema-contenido.js) */
(function(){
const R = String.raw, D = window.DIB, A = window.ALG;
window.CARPETA = {
1: [
 {t:"Del español al álgebra", d:"L1 T1 L3 T3 L5 T4 T5 T6", en:{"L3.1":"Escribe en lenguaje algebraico: el doble de un número, más 3.", "L3.2":"Escribe en lenguaje algebraico: el doble de la suma de un número y 3."},
  g:TABLA([["Un número más 5","$x + 5$"],["El doble de un número","$2x$"],["La mitad de un número",R`$\dfrac{x}{2}$`],["El cuadrado de un número","$x^2$"],["El siguiente","$x + 1$"],["El anterior","$x - 1$"]]),
  h:R`<p>Una <b>expresión algebraica</b> combina números y letras con operaciones. La letra es un número que <b>no conocemos</b> o que puede <b>cambiar</b>.</p><ol><li>Escribo qué es la <b>x</b>.</li><li>Traduzco en el <b>orden</b> de las operaciones.</li><li>Compruebo con un <b>número</b>.</li></ol><p class="tc-ej">Un número y su triple: $x$ y $3x$</p><p class="tc-ojo">El doble de $x + 3$ lleva paréntesis: $2(x + 3)$</p><p class="tc-ojo">$2x = x + x$ y $x^2 = x \cdot x$</p>`},
 {t:"Valor numérico", d:"C4 T2 L4",
  h:R`<p>Es el número que sale al <b>cambiar la letra por un número</b> y hacer las operaciones.</p><ol><li>Cambio la letra por el número, con <b>paréntesis</b> si es negativo.</li><li>Hago las <b>potencias</b>.</li><li>Después, los <b>productos</b>.</li><li>Al final, <b>sumas y restas</b>.</li></ol><p class="tc-ej">$x^2 + 4x$ para $x = -3$:</p><div class="tc-ej">$$(-3)^2 + 4 \cdot (-3) = 9 - 12 = -3$$</div><p class="tc-ojo">$(-3)^2 = 9$, pero $-3^2 = -9$</p>`},
 {t:"Juntar lo que es igual", d:"D1 D2",
  h:"<div class='tc-par'><div><b>Peces</b>" + D.f("pez = 1 pez", "pez pez = 2 pez", "pez pez pez pez pez pez = 6 pez") + "<p>Si no hay número delante, es uno.</p></div><div><b>Manzanas y zanahorias</b>" + D.f("2 manzana + zanahoria + manzana") + D.f("= 3 manzana + zanahoria") + "<p>Las manzanas con las manzanas y las zanahorias con las zanahorias.</p></div></div><p class='tc-ojo'>No se pueden unir manzanas con zanahorias.</p>"}],
2: [
 {t:"Sumar y restar monomios", d:"L2 T1 C3 L3 T3 T6",
  g:TABLA([["Monomio","Coeficiente","Parte literal","Grado"],["$5x^2$","$5$","$x^2$","$2$"],["$-3x$","$-3$","$x$","$1$"],["$x^4$","$1$","$x^4$","$4$"],["$2a^2b$","$2$","$a^2b$","$2 + 1 = 3$"]]),
  h:R`<p>Un <b>monomio</b> es un número multiplicado por letras con exponente natural. El <b>coeficiente</b> es el número, con su signo. El <b>grado</b>, la suma de los exponentes.</p><p>Dos monomios son <b>semejantes</b> si tienen la misma parte literal: las mismas letras con los mismos exponentes.</p><p>Solo se suman los semejantes: <b>sumo los coeficientes</b> y dejo la parte literal.</p><div class="tc-ej">$$5x^2 + 3x^2 = 8x^2$$$$5x - x = 4x$$</div><p class="tc-ojo">$x^2 + x^2 = 2x^2$, no $x^4$</p><p class="tc-ojo">$3x + 2$ se queda así, no es $5x$</p>`},
 {t:"Multiplicar y dividir monomios", d:"L4 T2 T4 T5",
  h:R`<p>Primero el signo. Después, números con números y letras con letras.</p><div class="tc-par"><div><b>Multiplicar</b><p>Los exponentes se suman.</p>$$x^m \cdot x^n = x^{m+n}$$<div class="tc-ej">$$3x^2 \cdot 5x = 15x^3$$</div></div><div><b>Dividir</b><p>Los exponentes se restan.</p>$$\dfrac{x^m}{x^n} = x^{m-n}$$<div class="tc-ej">$$\dfrac{10x^6}{5x^2} = 2x^4$$</div></div></div><p class="tc-ojo">Si no se ve el número, es un 1: $x = 1x^1$, y por eso $x \cdot x^3 = x^4$</p>`}],
3: [
 {t:"Valor numérico, suma y resta", d:"L1 T1 L2 L3", en:{L1:R`Escribe los términos, el grado y el término independiente de $P(x) = 4x^3 - 2x^2 + 7$.`},
  h:R`<p>Un <b>polinomio</b> es una suma o resta de monomios. Cada monomio es un <b>término</b>. Se ordena de mayor a menor grado.</p><p class="tc-ej">$P(x) = 3x^3 - 4x + 2$ es de grado 3 y su término independiente es 2.</p><div class="tc-par"><div><b>Valor numérico</b><p>Cambio la $x$ por el número, con paréntesis si es negativo.</p><div class="tc-ej">$$P(-1) = 3 \cdot (-1)^3 - 4 \cdot (-1) + 2 = 3$$</div></div><div><b>Sumar</b><p>Quito los paréntesis y junto los semejantes.</p></div><div><b>Restar</b><p>Cambio todos los signos del segundo y junto los semejantes.</p></div></div><p class="tc-ojo">El menos cambia todos los signos: $-(x^2 - 3x + 1) = -x^2 + 3x - 1$</p>`},
 {t:"Producto de polinomios", d:"T2 L4 C6 T3 L5 T4 L6 T5 T6",
  g:A.area([["x",130],["+4",80]],[["x",100],["+2",62]],[["x^2","4x"],["2x","8"]]),
  h:R`<p>El de fuera multiplica a <b>cada uno</b> de los de dentro.</p>$$a \cdot (b + c) = a \cdot b + a \cdot c$$<p>Polinomio por polinomio: <b>todos por todos</b> y después junto los semejantes.</p><div class="tc-ej">$$(x + 4)(x + 2) = x^2 + 2x + 4x + 8 = x^2 + 6x + 8$$</div><p>En las operaciones combinadas:</p><ol><li><b>Productos</b>.</li><li>Quito <b>paréntesis</b>.</li><li>Junto <b>semejantes</b>.</li></ol><p class="tc-ojo">$2(x + 5) = 2x + 10$, no $2x + 5$</p><p class="tc-ojo">$(x + 4)(x + 2)$ no es $x^2 + 8$: faltan dos productos.</p>`}],
4: [
 {t:"Identidades notables", d:"L1 C3 L3 T1 L2 T7", en:{L1:R`Desarrolla $\;(x + 5)^2$`},
  g:A.area([["a",140],["b",74]],[["a",122],["b",64]],[["a^2","ab"],["ab","b^2"]]),
  h:R`<p><b>Cuadrado de una suma</b></p><div class="tc-reg">$$(a + b)^2 = a^2 + 2ab + b^2$$</div><p>El cuadrado del primero, más el doble del primero por el segundo, más el cuadrado del segundo.</p><p><b>Cuadrado de una resta</b></p><div class="tc-reg">$$(a - b)^2 = a^2 - 2ab + b^2$$</div><p><b>Suma por diferencia</b></p><div class="tc-reg">$$(a + b)(a - b) = a^2 - b^2$$</div><p class="tc-ojo">$(x + 3)^2$ no es $x^2 + 9$: falta el doble, $6x$</p><p class="tc-ojo">$(5x)^2 = 25x^2$, no $5x^2$</p>`},
 {t:"Factor común y descomponer", d:"T2 L4 T3 T4 L5.1 T5",
  h:R`<p>Sacar factor común es la propiedad distributiva <b>al revés</b>: lo que se repite en todos los términos sale fuera.</p><ol><li>¿Hay algo que se repite en todos? <b>Factor común</b>.<div class="tc-ej">$$3x^2 + 6x = 3x(x + 2)$$</div></li><li>¿Lo que queda es una <b>identidad</b>?<div class="tc-ej">$$x^2 - 9 = (x + 3)(x - 3)$$</div></li></ol><p class="tc-ojo">Al sacar un término entero queda un 1: $4x^2 + 4x = 4x(x + 1)$</p>`},
 {t:"Ampliación: simplificar fracciones", d:"L5.2 T6",
  h:R`<ol><li><b>Descompongo</b> arriba y abajo.</li><li><b>Tacho</b> lo que multiplica a todo.</li></ol><div class="tc-ej">$$\dfrac{3x^2 + 6x}{5x + 10} = \dfrac{3x(x + 2)}{5(x + 2)} = \dfrac{3x}{5}$$</div><p class="tc-ojo">Los sumandos no se tachan: en $\dfrac{x + 5}{x}$ no se simplifica nada.</p>`}]
};
})();
