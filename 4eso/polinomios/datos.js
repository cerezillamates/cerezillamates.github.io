/* 4.º ESO · Polinomios y fracciones algebraicas */
(function(){
var R = String.raw, I = K.it, A = window.ALG;
K.tema("4.º ESO B", "4eso.html", "Polinomios y fracciones algebraicas", "Operar, dividir, factorizar y simplificar fracciones con letras.", [
{t:"Operaciones y Ruffini", d:"Producto, identidades, división y teorema del resto.",
 f:[
 ["Productos e identidades notables", R`<div class='tc-reg'>$$(a + b)^2 = a^2 + 2ab + b^2$$$$(a - b)^2 = a^2 - 2ab + b^2$$$$(a + b)(a - b) = a^2 - b^2$$</div><p>Primero los productos, después los paréntesis y al final junto semejantes.</p><div class='tc-ej'>$$(2x - 1)^2 - 3x(x - 2)$$$$4x^2 - 4x + 1 - 3x^2 + 6x$$$$x^2 + 2x + 1$$</div><p class='tc-ojo'>Un menos delante de un paréntesis cambia todos sus signos.</p>`],
 ["División y regla de Ruffini", R`<p><b>División</b>: ordeno y dejo un hueco si falta un término. Paro cuando el resto tiene menos grado que el divisor.</p><p><b>Ruffini</b>: solo si el divisor es $x - a$. Con $(x^3 - 4x + 5) : (x + 3)$:</p>` + A.ruffini([1,0,-4,5],-3) + R`$$C(x) = x^2 - 3x + 5 \qquad R = -10$$<p class='tc-ojo'>Entre $x + 3$ se pone $-3$, y un 0 por cada término que falte.</p>`],
 ["Teorema del resto", R`<div class='tc-reg'><p>El resto de dividir $P(x)$ entre $x - a$ es $P(a)$.</p></div><p>Si $P(a) = 0$:</p><ul><li>$a$ es una <b>raíz</b> de $P(x)$.</li><li>La división es exacta.</li><li>$x - a$ es un <b>factor</b> de $P(x)$.</li></ul><div class='tc-ej'><p>¿Es $x^3 - 2x - 4$ divisible entre $x - 2$?</p>$$P(2) = 2^3 - 2 \cdot 2 - 4 = 0$$<p>Sí.</p></div>`]],
 e:[
 ["Operaciones combinadas", R`Opera y simplifica: $\;(x^2 - 2x + 3)(2x + 1) - (4x - 1)^2$`, [R`Multiplico todos por todos.$$2x^3 + x^2 - 4x^2 - 2x + 6x + 3 = 2x^3 - 3x^2 + 4x + 3$$`, R`Cuadrado de una resta.$$(4x - 1)^2 = 16x^2 - 8x + 1$$`, R`Resto: cambian todos los signos.$$2x^3 - 3x^2 + 4x + 3 - 16x^2 + 8x - 1 = 2x^3 - 19x^2 + 12x + 2$$`]],
 ["División", R`Divide: $\;(4x^3 - 2x^2 + 5x + 3) : (x^2 - 2)$`, [A.division([4,-2,5,3],[1,0,-2]), R`$$C(x) = 4x - 2 \qquad R(x) = 13x - 1$$`]],
 ["Ruffini", R`Divide por Ruffini: $\;(5x^4 - x^3 + 2x - 1) : (x + 2)$`, ["Falta la $x^2$: pongo un 0. A la izquierda, $-2$." + A.ruffini([5,-1,0,2,-1],-2), R`$$C(x) = 5x^3 - 11x^2 + 22x - 42 \qquad R = 83$$`]],
 ["Hallar un parámetro", R`Halla $k$ para que $P(x) = x^3 + kx^2 - 5x + 6$ sea divisible entre $x - 2$.`, [R`Teorema del resto: $P(2) = 0$.$$2^3 + k \cdot 2^2 - 5 \cdot 2 + 6 = 0$$`, R`$$8 + 4k - 10 + 6 = 0$$$$4k = -4$$$$k = -1$$`]],
 ["Hallar dos parámetros", R`Halla $a$ y $b$ para que $P(x) = x^3 + x^2 - ax - b$ sea divisible entre $x + 1$ y dé resto $-3$ al dividirlo entre $x - 2$.`, [R`$P(-1) = 0$:$$-1 + 1 + a - b = 0$$$$a = b$$`, R`$P(2) = -3$:$$8 + 4 - 2a - b = -3$$$$2a + b = 15$$`, R`Sustituyo $b = a$.$$3a = 15$$$$a = 5$$Por tanto, $a = 5$ y $b = 5$.`]]],
 o:[[1],[2,3],[4,5]],
 c:[
 [R`Opera y simplifica: $\;(3x + 2)^2 - (x - 4)(x + 4)$`, [R`$$9x^2 + 12x + 4 - (x^2 - 16)$$`, R`$$8x^2 + 12x + 20$$`]],
 [R`Opera y simplifica: $\;x(x - 1)^2 - (x^3 - 2x + 5)$`, [R`$$x(x^2 - 2x + 1) = x^3 - 2x^2 + x$$`, R`$$x^3 - 2x^2 + x - x^3 + 2x - 5 = -2x^2 + 3x - 5$$`]],
 [R`Divide: $\;(2x^4 - 3x^3 + 2x - 1) : (x^2 - x + 1)$`, [A.division([2,-3,0,2,-1],[1,-1,1]), R`$$C(x) = 2x^2 - x - 3 \qquad R(x) = 2$$`]],
 [R`Divide por Ruffini: $\;(x^4 - 3x^3 + 2x^2 + 5) : (x + 1)$`, [A.ruffini([1,-3,2,0,5],-1), R`$$C(x) = x^3 - 4x^2 + 6x - 6 \qquad R = 11$$`]],
 [R`Halla el valor numérico de $P(x) = 2x^3 + x^2 + 3x - 6$ para $x = 1$. ¿Es divisible entre $x - 1$?`, [R`$$P(1) = 2 + 1 + 3 - 6 = 0$$<b>Sí</b>: por el teorema del resto, el resto es 0.`]],
 [R`Sin dividir, halla el resto de $(x^{10} - 3x^5 + 1) : (x + 1)$.`, [R`Teorema del resto, con $x = -1$.$$(-1)^{10} - 3 \cdot (-1)^5 + 1 = 1 + 3 + 1 = 5$$`]],
 [R`Halla $m$ para que el resto de $(2x^3 - mx + 4) : (x - 3)$ sea 10.`, [R`$$2 \cdot 27 - 3m + 4 = 10$$$$-3m = -48$$$$m = 16$$`]],
 [R`Un jardín rectangular tiene $x^2 + 7x + 10$ m² y uno de sus lados mide $x + 2$ metros. ¿Cuánto mide el otro?`, ["Divido el área entre el lado." + A.ruffini([1,7,10],-2), R`El resto es 0. El otro lado mide <b>$x + 5$ metros</b>.`]]]},
{t:"Factorizar polinomios", d:"Escribir un polinomio como producto.",
 f:[
 ["El orden para factorizar", R`<ol class='tc-pasosf'><li><b>Factor común</b>.</li><li>¿Es una <b>identidad notable</b>?</li><li><b>Grado 2</b>: la fórmula. Si las raíces son $x_1$ y $x_2$:<div class='tc-reg'>$$ax^2 + bx + c = a(x - x_1)(x - x_2)$$</div></li><li><b>Grado 3 o más</b>: Ruffini, con los divisores del término independiente.</li></ol><p class='tc-ojo'>Si la raíz es $-3$, el factor es $x + 3$. Y no olvides el número $a$ de delante.</p>`],
 ["Con Ruffini", R`<div class='tc-ej'><p>$P(x) = x^3 + 3x^2 - 4x - 12$. Pruebo con $\pm 1, \pm 2, \pm 3\ldots$</p></div>` + A.ruffini([1,3,-4,-12],2) + R`$$P(x) = (x - 2)(x^2 + 5x + 6)$$<p>El de grado 2, con la fórmula: raíces $-2$ y $-3$.</p>$$P(x) = (x - 2)(x + 2)(x + 3)$$<p>Un polinomio es <b>irreducible</b> si no se puede factorizar más, como $x^2 + 1$.</p>`]],
 e:[
 ["Común e identidades", ...I("Factoriza:", [["$x^3 + 12x^2 + 36x$",R`$x(x^2 + 12x + 36) = x(x + 6)^2$`],["$5x^4 - 45x^2$",R`$5x^2(x^2 - 9) = 5x^2(x + 3)(x - 3)$`]])],
 ["De grado 2", R`Factoriza: $\;2x^2 + 3x - 2$`, ["Busco las raíces." + L.ec2(2,3,-2), R`Cada raíz da un factor, con el 2 delante.$$2\left(x - \dfrac{1}{2}\right)(x + 2) = (2x - 1)(x + 2)$$`]],
 ["De grado 3", R`Factoriza: $\;x^3 + 7x^2 + 7x - 15$`, ["Pruebo con los divisores de 15." + A.ruffini([1,7,7,-15],1), R`$$(x - 1)(x^2 + 8x + 15)$$`, "El de grado 2, con la fórmula." + L.ec2(1,8,15), R`$$(x - 1)(x + 3)(x + 5)$$`]],
 ["Primero el común", R`Factoriza y di las raíces: $\;x^4 - x^3 - 25x^2 + 25x$`, [R`Factor común.$$x(x^3 - x^2 - 25x + 25)$$`, "Ruffini con 1." + A.ruffini([1,-1,-25,25],1), R`$$x(x - 1)(x^2 - 25) = x(x - 1)(x + 5)(x - 5)$$`, R`Raíces: <b>0, 1, −5 y 5</b>.`]],
 ["Construir un polinomio", R`Escribe un polinomio de tercer grado con raíces 1, 2 y $-1$ y coeficiente principal 3.`, [R`Cada raíz da un factor.$$3(x - 1)(x - 2)(x + 1)$$`, R`Multiplico.$$3(x^2 - 1)(x - 2) = 3(x^3 - 2x^2 - x + 2) = 3x^3 - 6x^2 - 3x + 6$$`]]],
 o:[[1,2],[3,4,5]],
 c:[
 I("Saca factor común:", [["$6x^3 - 9x^2$","$3x^2(2x - 3)$"],["$x(x - 2) + 5(x - 2)$","$(x - 2)(x + 5)$"]]),
 I("Factoriza con identidades notables:", [["$x^2 - 14x + 49$","$(x - 7)^2$"],["$9x^2 - 16$","$(3x + 4)(3x - 4)$"],["$x^4 - 1$",R`$(x^2 + 1)(x^2 - 1) = (x^2 + 1)(x + 1)(x - 1)$`]]),
 [R`Factoriza: $\;3x^2 - 9x - 30$`, [R`Factor común.$$3(x^2 - 3x - 10)$$`, L.ec2(1,-3,-10), R`$$3(x - 5)(x + 2)$$`]],
 [R`Factoriza: $\;x^3 - 2x^2 + x$`, [R`$$x(x^2 - 2x + 1) = x(x - 1)^2$$`]],
 [R`Factoriza: $\;x^5 + x^4 - 2x^3$`, [R`$$x^3(x^2 + x - 2)$$`, L.ec2(1,1,-2), R`$$x^3(x - 1)(x + 2)$$`]],
 [R`Factoriza: $\;x^3 - 3x + 2$`, ["Falta la $x^2$." + A.ruffini([1,0,-3,2],1), R`$$(x - 1)(x^2 + x - 2)$$`, R`$x^2 + x - 2$ tiene raíces 1 y −2.$$(x - 1)^2(x + 2)$$`]],
 [R`Factoriza: $\;2x^3 + x^2 - 13x + 6$`, ["Ruffini con 2." + A.ruffini([2,1,-13,6],2), "$$(x - 2)(2x^2 + 5x - 3)$$", L.ec2(2,5,-3), R`$$2(x - 2)\left(x - \dfrac{1}{2}\right)(x + 3) = (x - 2)(2x - 1)(x + 3)$$`]],
 [R`El volumen de una caja es $x^3 + 6x^2 + 11x + 6$. Sus tres lados son polinomios de grado 1. ¿Cuáles son?`, ["Factorizo." + A.ruffini([1,6,11,6],-1), R`$$(x + 1)(x^2 + 5x + 6) = (x + 1)(x + 2)(x + 3)$$Los lados miden <b>$x + 1$, $x + 2$ y $x + 3$</b>.`]]]},
{t:"Fracciones algebraicas", d:"Simplificar y operar como con las fracciones de números.",
 f:[
 ["Simplificar, multiplicar y dividir", R`<p><b>Simplificar</b>: factorizo arriba y abajo y tacho los <b>factores</b> repetidos.</p><div class='tc-ej'>$$\dfrac{x^2 - 9}{x^2 + 3x} = \dfrac{(x + 3)(x - 3)}{x(x + 3)} = \dfrac{x - 3}{x}$$</div><p><b>Multiplicar</b>: en línea. <b>Dividir</b>: en cruz. Factorizo y simplifico antes de multiplicar.</p><p class='tc-ojo'>En $\dfrac{x + 3}{x}$ no se tacha nada: la $x$ de arriba está sumando.</p>`],
 ["Sumar y restar", R`<ol class='tc-pasosf'><li>Factorizo los denominadores.</li><li><b>mcm</b>: comunes y no comunes con el mayor exponente.</li><li>Divido el mcm entre cada denominador y multiplico por el numerador.</li><li>Opero arriba y simplifico.</li></ol><div class='tc-ej'>$$\dfrac{2}{x} + \dfrac{3}{x - 1} = \dfrac{2(x - 1) + 3x}{x(x - 1)} = \dfrac{5x - 2}{x(x - 1)}$$</div><p class='tc-ojo'>Con un menos delante, el numerador entre paréntesis.</p>`]],
 e:[
 ["Simplificar", R`Simplifica: $\;\dfrac{x^2 + x - 6}{x^3 - 4x}$`, [R`Factorizo. Arriba, raíces 2 y −3. Abajo, factor común e identidad.$$\dfrac{(x - 2)(x + 3)}{x(x + 2)(x - 2)}$$`, R`Tacho $x - 2$.$$\dfrac{x + 3}{x(x + 2)}$$`]],
 ["Dividir", R`Opera y simplifica: $\;\dfrac{x^2 - 6x + 9}{x^2 + 2x - 15} : \dfrac{2x - 10}{x^2 - 25}$`, [R`Factorizo todo.$$\dfrac{(x - 3)^2}{(x - 3)(x + 5)} : \dfrac{2(x - 5)}{(x + 5)(x - 5)}$$`, R`En cruz.$$\dfrac{(x - 3)^2 \cdot (x + 5)(x - 5)}{(x - 3)(x + 5) \cdot 2(x - 5)}$$`, R`Tacho factores.$$\dfrac{x - 3}{2}$$`]],
 ["Sumar", R`Opera y simplifica: $\;\dfrac{x + 2}{x - 2} - \dfrac{8x}{x^2 - 4}$`, [R`$x^2 - 4 = (x + 2)(x - 2)$ es el mcm.$$\dfrac{(x + 2)^2 - 8x}{(x + 2)(x - 2)}$$`, R`Opero arriba.$$\dfrac{x^2 + 4x + 4 - 8x}{(x + 2)(x - 2)} = \dfrac{x^2 - 4x + 4}{(x + 2)(x - 2)}$$`, R`Es una identidad y se simplifica.$$\dfrac{(x - 2)^2}{(x + 2)(x - 2)} = \dfrac{x - 2}{x + 2}$$`]],
 ["Combinadas", R`Opera y simplifica: $\;\left(x + \dfrac{x}{x - 1}\right) : \dfrac{x^2}{x^2 - 1}$`, [R`Paréntesis, con denominador común.$$\dfrac{x(x - 1) + x}{x - 1} = \dfrac{x^2}{x - 1}$$`, R`Divido en cruz.$$\dfrac{x^2 \cdot (x + 1)(x - 1)}{(x - 1) \cdot x^2} = x + 1$$`]]],
 o:[[1,2],[3,4]],
 c:[
 I("Simplifica:", [[R`$\dfrac{3x^2 - 6x}{9x}$`,R`$\dfrac{3x(x - 2)}{9x} = \dfrac{x - 2}{3}$`],[R`$\dfrac{x^2 - 1}{x^2 - 2x + 1}$`,R`$\dfrac{(x + 1)(x - 1)}{(x - 1)^2} = \dfrac{x + 1}{x - 1}$`]]),
 [R`Simplifica: $\;\dfrac{3x^3 - 3x}{x^5 - x}$`, [R`$$\dfrac{3x(x^2 - 1)}{x(x^4 - 1)} = \dfrac{3x(x^2 - 1)}{x(x^2 + 1)(x^2 - 1)}$$`, R`$$\dfrac{3}{x^2 + 1}$$`]],
 [R`Opera y simplifica: $\;\dfrac{x^2 - 4}{x + 5} \cdot \dfrac{3x + 15}{x - 2}$`, [R`$$\dfrac{(x + 2)(x - 2) \cdot 3(x + 5)}{(x + 5)(x - 2)} = 3(x + 2) = 3x + 6$$`]],
 [R`Opera y simplifica: $\;\dfrac{x^2 + 2x}{x - 1} : \dfrac{x + 2}{x^2 - x}$`, [R`$$\dfrac{x(x + 2) \cdot x(x - 1)}{(x - 1)(x + 2)} = x^2$$`]],
 [R`Opera y simplifica: $\;\dfrac{3}{x} - \dfrac{2}{x + 1}$`, [R`$$\dfrac{3(x + 1) - 2x}{x(x + 1)} = \dfrac{x + 3}{x(x + 1)}$$`]],
 [R`Opera y simplifica: $\;\dfrac{2x}{x^2 - 9} - \dfrac{1}{x - 3}$`, [R`mcm: $(x + 3)(x - 3)$.$$\dfrac{2x - (x + 3)}{(x + 3)(x - 3)} = \dfrac{x - 3}{(x + 3)(x - 3)} = \dfrac{1}{x + 3}$$`]],
 [R`Opera y simplifica: $\;\dfrac{1 + 2x}{1 - 2x} - \dfrac{1 - 2x}{1 + 2x}$`, [R`mcm: $(1 - 2x)(1 + 2x)$.$$\dfrac{(1 + 2x)^2 - (1 - 2x)^2}{(1 - 2x)(1 + 2x)}$$`, R`$$\dfrac{1 + 4x + 4x^2 - 1 + 4x - 4x^2}{1 - 4x^2} = \dfrac{8x}{1 - 4x^2}$$`]],
 [R`Un grifo llena un depósito en $x$ horas y otro, en $x + 3$ horas. ¿Qué fracción del depósito llenan juntos en una hora?`, [R`En una hora, el primero llena $\dfrac{1}{x}$ y el segundo, $\dfrac{1}{x + 3}$.`, R`$$\dfrac{1}{x} + \dfrac{1}{x + 3} = \dfrac{x + 3 + x}{x(x + 3)} = \dfrac{2x + 3}{x(x + 3)}$$En una hora llenan juntos $\dfrac{2x + 3}{x(x + 3)}$ del depósito.`]]]}
]);
})();
window.TEMA.num = 3;
