/* 4.º ESO A · Polinomios */
(function(){
var R = String.raw, I = K.it, F = K.fl, C = K.co, A = K.ra, O = K.ob, n = L.n;
var RU = ALG.ruffini;
K.tema("4.º ESO A", "4eso-a.html", "Polinomios", "Operaciones, identidades notables, Ruffini y factorizar.", [
{t:"Operaciones e identidades", d:"Sumar, multiplicar e identidades notables.",
 tp:[
 ["Valor numérico, sumar y multiplicar", F(["Quito paréntesis", "Multiplico término a término", "Junto los que tienen el mismo grado"]) + C(["Multiplicar", R`$$(2x - 3)(x^2 + 4x)$$$$2x^3 + 8x^2 - 3x^2 - 12x$$$$2x^3 + 5x^2 - 12x$$`], ["Valor numérico", R`$P(x) = x^2 - 3x + 1$, para $x = -2$:$$P(-2) = (-2)^2 - 3 \cdot (-2) + 1$$$$P(-2) = 4 + 6 + 1 = 11$$`]) + O("Un menos delante del paréntesis cambia <b>todos</b> los signos."), 0,
  [["Operar", R`Con $P(x) = 3x^2 - x + 2$ y $Q(x) = x^2 + 4x - 5$, calcula:<ol><li>a) $P(x) - Q(x)$</li><li>b) $2x \cdot P(x)$</li><li>c) $P(-1)$</li></ol>`, [R`a) $$3x^2 - x + 2 - x^2 - 4x + 5$$$$2x^2 - 5x + 7$$`, R`b) $$6x^3 - 2x^2 + 4x$$`, R`c) $$3 \cdot 1 + 1 + 2 = 6$$`]]]],
 ["Identidades notables", C(["Fórmulas", R`$$(a + b)^2 = a^2 + 2ab + b^2$$$$(a - b)^2 = a^2 - 2ab + b^2$$$$(a + b)(a - b) = a^2 - b^2$$`], ["Así", R`$$(3x + 2)^2 = 9x^2 + 12x + 4$$$$(x - 5)^2 = x^2 - 10x + 25$$$$(2x + 1)(2x - 1) = 4x^2 - 1$$`]) + F(["Cuadrado del primero", "Doble del primero por el segundo", "Cuadrado del segundo"]) + O("$(x + 3)^2$ no es $x^2 + 9$."), 0,
  [["Desarrollar", ...I("Desarrolla:", [["$(x + 7)^2$","$x^2 + 14x + 49$"],["$(4x - 1)^2$","$16x^2 - 8x + 1$"],["$(5 + x)(5 - x)$","$25 - x^2$"]])]]],
 ["Operaciones combinadas", F(["Productos e identidades", "Quito paréntesis", "Junto"]) + C(["Así", R`$$(x + 2)^2 - 3x(x - 1)$$$$x^2 + 4x + 4 - 3x^2 + 3x$$$$-2x^2 + 7x + 4$$`], ["Cuidado", R`$$5 - (x - 1)^2$$$$5 - (x^2 - 2x + 1)$$$$-x^2 + 2x + 4$$`]) + O("Desarrolla el cuadrado dentro de un paréntesis antes de restarlo."), 0,
  [["Simplificar", R`Opera y simplifica: $\;(2x - 3)^2 - (x + 4)(x - 4)$`, [R`$$4x^2 - 12x + 9 - (x^2 - 16)$$`, R`$$4x^2 - 12x + 9 - x^2 + 16$$`, R`$$3x^2 - 12x + 25$$`]], ["Con una fracción", R`Opera y simplifica: $\;\left(\dfrac{1}{2}x - 3\right)(4x + 6) + (x + 5)(x - 5)$`, [R`Todos por todos.$$2x^2 + 3x - 12x - 18 = 2x^2 - 9x - 18$$`, R`Suma por diferencia.$$x^2 - 25$$`, R`$$3x^2 - 9x - 43$$`]]]],
 ["Una fórmula para una sucesión", F(["¿Cómo paso de uno al siguiente?", "Fórmula con $n$", "Compruebo con $n = 1$ y $n = 2$"]) + A(["Sumo siempre lo mismo", R`4, 7, 10, 13…$$a_n = 4 + (n - 1) \cdot 3$$$$a_n = 3n + 1$$`, "v"], ["Multiplico siempre por lo mismo", R`5, 10, 20, 40…$$a_n = 5 \cdot 2^{n - 1}$$`, "a"], ["Ni una cosa ni otra", R`comparo con $n^2$: 2, 5, 10, 17…$$a_n = n^2 + 1$$`, "r"]) + O("$n$ es el lugar que ocupa; $a_n$, el término que está en ese lugar."), 0,
  [["Mesas y sillas", "En una mesa caben 4 personas; en dos mesas juntas, 6; en tres, 8. ¿Cuántas caben en $n$ mesas en fila? ¿Cuántas mesas hacen falta para 30 personas?", [R`Cada mesa añade 2 personas.$$a_n = 4 + (n - 1) \cdot 2 = 2n + 2$$`, R`$$2n + 2 = 30$$$$n = 14$$En $n$ mesas caben <b>$2n + 2$</b> personas. Para 30 hacen falta <b>14 mesas</b>.`]], ["Hallar el término general", ...I("Halla el término general:", [["$7, 12, 17, 22…$",R`Suma 5: $a_n = 7 + (n - 1) \cdot 5 = 5n + 2$`],["$3, 12, 48, 192…$",R`Multiplica por 4: $a_n = 3 \cdot 4^{n - 1}$`],["$0, 3, 8, 15…$","Uno menos que los cuadrados: $a_n = n^2 - 1$"]])]]]],
 ojo:{ojo:["$2x + 3x^2$ no se puede juntar: son de distinto grado."], truco:["Comprueba con $x = 1$: el principio y el final tienen que dar lo mismo."]},
 c:[
 ["Halla el valor numérico de $P(x) = 2x^3 - x + 4$ para $x = 2$.", [R`$$2 \cdot 8 - 2 + 4 = 18$$`]],
 [R`Calcula: $\;(5x^2 - 3x + 1) - (2x^2 + x - 6)$`, [R`$$5x^2 - 3x + 1 - 2x^2 - x + 6$$$$3x^2 - 4x + 7$$`]],
 [R`Multiplica: $\;(x + 3)(x^2 - 2x + 5)$`, [R`$$x^3 - 2x^2 + 5x + 3x^2 - 6x + 15$$$$x^3 + x^2 - x + 15$$`]],
 I("Desarrolla:", [["$(x - 6)^2$","$x^2 - 12x + 36$"],["$(3x + 1)^2$","$9x^2 + 6x + 1$"],["$(x + 8)(x - 8)$","$x^2 - 64$"]]),
 [R`Opera y simplifica: $\;x(x + 5) - (x - 2)^2$`, [R`$$x^2 + 5x - (x^2 - 4x + 4)$$$$9x - 4$$`]],
 [R`Opera y simplifica: $\;3(x - 1) + (x + 2)(x - 5)$`, [R`$$3x - 3 + x^2 - 5x + 2x - 10$$$$x^2 - 13$$`]],
 I("Completa:", [["$(x + \\ldots)^2 = x^2 + 8x + \\ldots$","$(x + 4)^2 = x^2 + 8x + 16$"],["$(\\ldots - 3)^2 = 4x^2 - \\ldots + 9$","$(2x - 3)^2 = 4x^2 - 12x + 9$"]]),
 ["Un rectángulo mide $x + 6$ de largo y $x - 1$ de ancho. Escribe su perímetro y su área.", [R`Perímetro:$$2(x + 6) + 2(x - 1) = 4x + 10$$`, R`Área:$$(x + 6)(x - 1) = x^2 + 5x - 6$$El perímetro es <b>$4x + 10$</b> y el área, <b>$x^2 + 5x - 6$</b>.`]]]},
{t:"División y Ruffini", d:"Dividir y calcular el resto sin dividir.",
 tp:[
 ["Dividir en caja", F(["Ordeno; un 0 si falta un grado", "Primer término entre primer término", "Multiplico y cambio el signo", "Sumo y repito"]) + C(["$(2x^2 + 7x + 5) : (x + 2)$", R`$$2x^2 : x = 2x$$$$2x \cdot (x + 2) = 2x^2 + 4x$$Quedan $3x + 5$.$$3x : x = 3$$$$3 \cdot (x + 2) = 3x + 6$$Queda $-1$.`], ["Resultado", R`Cociente: $2x + 3$. Resto: $-1$.$$D = d \cdot c + r$$`]) + O("Paro cuando el resto tiene menos grado que el divisor."), 0,
  [["Con divisor de grado 2", R`Divide: $\;(3x^3 + x^2 - 5x + 4) : (x^2 - 2)$`, [R`$$3x^3 : x^2 = 3x$$$$3x(x^2 - 2) = 3x^3 - 6x$$Quedan $x^2 + x + 4$.`, R`$$x^2 : x^2 = 1$$$$1 \cdot (x^2 - 2) = x^2 - 2$$Quedan $x + 6$.`, "Cociente: <b>$3x + 1$</b>. Resto: <b>$x + 6$</b>."]]]],
 ["Regla de Ruffini", F(["Solo entre $x - a$", "Coeficientes, con los 0", "Bajo, multiplico y sumo"]) + C(["$(x^3 - 5x + 3) : (x - 2)$", RU([1,0,-5,3],2)], ["Se lee", "Cociente: $x^2 + 2x - 1$, un grado menos.<br>Resto: $1$, el último."]) + O("Entre $x + 3$ se pone $-3$."), 0,
  [["Con un signo más", R`Divide por Ruffini: $\;(2x^3 + 5x^2 - 4) : (x + 3)$`, ["Falta la $x$: un 0. Y pongo $-3$." + RU([2,5,0,-4],-3), "Cociente: <b>$2x^2 - x + 3$</b>. Resto: <b>$-13$</b>."]]]],
 ["Teorema del resto y raíces", F(["Resto de dividir entre $x - a$", "Sustituyo: $P(a)$"], "Si $P(a) = 0$, $a$ es raíz y la división es exacta") + C(["Así", R`Resto de $(x^3 - 5x + 3) : (x - 2)$:$$P(2) = 8 - 10 + 3 = 1$$`], ["Es lo mismo decir", "<ul><li>$P(a) = 0$</li><li>$a$ es una <b>raíz</b></li><li>$x - a$ es un <b>factor</b></li><li>Es <b>divisible</b> entre $x - a$</li></ul>"]) + O("Entre $x + 1$: $P(-1)$."), 0,
  [["¿Es divisible?", R`Sin dividir, di si $P(x) = x^3 - 4x^2 + x + 6$ es divisible entre $x - 2$ y entre $x - 1$.`, [R`$$P(2) = 8 - 16 + 2 + 6 = 0$$Sí es divisible entre $x - 2$.`, R`$$P(1) = 1 - 4 + 1 + 6 = 4$$No es divisible entre $x - 1$: el resto es 4.`]]]]],
 ojo:{ojo:["Si falta un grado, su coeficiente es 0 y hay que ponerlo."], truco:["Comprueba: divisor por cociente más resto tiene que dar el dividendo."]},
 c:[
 [R`Divide: $\;(x^2 + 5x + 6) : (x + 1)$`, [RU([1,5,6],-1), "Cociente: $x + 4$. Resto: $2$."]],
 [R`Divide: $\;(4x^3 - 2x^2 + 3) : (x^2 + 1)$`, [R`$$4x^3 : x^2 = 4x$$Quedan $-2x^2 - 4x + 3$.`, R`$$-2x^2 : x^2 = -2$$Quedan $-4x + 5$.`, "Cociente: $4x - 2$. Resto: $-4x + 5$."]],
 [R`Divide por Ruffini: $\;(x^3 - 2x^2 + 4x - 1) : (x - 3)$`, [RU([1,-2,4,-1],3), "Cociente: $x^2 + x + 7$. Resto: $20$."]],
 [R`Divide por Ruffini: $\;(3x^4 - x^2 + 2) : (x + 1)$`, [RU([3,0,-1,0,2],-1), "Cociente: $3x^3 - 3x^2 + 2x - 2$. Resto: $4$."]],
 [R`Sin dividir, halla el resto de $\;(x^4 - 3x + 2) : (x - 1)$.`, [R`$$P(1) = 1 - 3 + 2 = 0$$El resto es <b>0</b>: es exacta.`]],
 [R`¿Es $x = -2$ raíz de $P(x) = x^3 + 3x^2 - 4$?`, [R`$$P(-2) = -8 + 12 - 4 = 0$$<b>Sí</b>.`]],
 [R`Halla $k$ para que $x^2 + kx - 8$ sea divisible entre $x - 2$.`, [R`$$P(2) = 0$$$$4 + 2k - 8 = 0$$$$k = 2$$`]],
 [R`En una división, el divisor es $x - 4$, el cociente, $x + 3$ y el resto, 5. ¿Cuál es el dividendo?`, [R`$$(x - 4)(x + 3) + 5$$$$x^2 - x - 12 + 5 = x^2 - x - 7$$`]]]},
{t:"Factorizar", d:"Escribir un polinomio como producto.",
 tp:[
 ["Factor común e identidades", F(["¿Hay algo común?", "Lo saco fuera", "¿Es una identidad notable?"]) + C(["Factor común", R`$$6x^3 - 9x^2 = 3x^2(2x - 3)$$Si sale entero, queda un 1:$$x^2 + x = x(x + 1)$$`], ["Identidades", R`$$x^2 - 25 = (x + 5)(x - 5)$$$$x^2 + 6x + 9 = (x + 3)^2$$$$4x^2 - 4x + 1 = (2x - 1)^2$$`]) + O("$x^2 + 25$ no se puede factorizar."), 0,
  [["Los dos pasos", ...I("Factoriza:", [["$5x^3 - 20x$","$5x(x^2 - 4) = 5x(x + 2)(x - 2)$"],["$x^3 - 8x^2 + 16x$","$x(x^2 - 8x + 16) = x(x - 4)^2$"]])], ["Con dos letras", R`Saca factor común: $\;12x^3y^2 - 18x^2y^3 + 6x^2y^2$`, [R`Está en los tres: 6, $x^2$ e $y^2$.$$6x^2y^2(2x - 3y + 1)$$`, "El último término sale entero: queda un 1."]]]],
 ["De segundo grado", F(["Igualo a 0", "Resuelvo la ecuación", R`$a(x - x_1)(x - x_2)$`]) + C(["Así", "$x^2 - 2x - 15$" + R`$$x = \dfrac{2 \pm \sqrt{4 + 60}}{2} = \dfrac{2 \pm 8}{2}$$$$x_1 = 5 \qquad x_2 = -3$$$$(x - 5)(x + 3)$$`], ["Con coeficiente", R`$2x^2 - 14x + 20$. Raíces: 5 y 2.$$2(x - 5)(x - 2)$$El 2 no se puede olvidar.`]) + O("La raíz $-3$ da el factor $x + 3$."), 0,
  [["Factorizar", R`Factoriza: $\;3x^2 + 3x - 18$`, [R`Saco el 3:$$3(x^2 + x - 6)$$` + L.ec2(1,1,-6), "$$3(x - 2)(x + 3)$$"]]]],
 ["De tercer grado, con Ruffini", F(["Factor común", "Pruebo divisores del último número", "Resto 0", "Lo que queda, ecuación"]) + C(["$x^3 - 2x^2 - 5x + 6$", "Divisores de 6: ±1, ±2, ±3, ±6." + RU([1,-2,-5,6],1)], ["Lo que queda", R`$$x^2 - x - 6 = 0$$$$x = 3 \qquad x = -2$$$$(x - 1)(x - 3)(x + 2)$$`]) + O("Si no hay número solo, primero se saca la $x$."), 0,
  [["Factorizar y raíces", R`Factoriza y di las raíces: $\;x^3 + 4x^2 + x - 6$`, ["Pruebo con 1." + RU([1,4,1,-6],1), R`$$x^2 + 5x + 6 = 0$$$$x = -2 \qquad x = -3$$`, R`$$(x - 1)(x + 2)(x + 3)$$Raíces: <b>1, −2 y −3</b>.`]]]],
 ["Simplificar una fracción", F(["Factorizo arriba y abajo", "Quito los factores iguales"]) + C(["Con números y letras", R`$$\dfrac{15a^3b}{20ab^2} = \dfrac{3a^2}{4b}$$`], ["Con polinomios", R`$$\dfrac{x^2 - 25}{x^2 + 5x} = \dfrac{(x + 5)(x - 5)}{x(x + 5)}$$$$= \dfrac{x - 5}{x}$$`]) + O(R`Se quitan <b>factores</b>, no sumandos: en $\dfrac{x + 5}{x}$ no se va la $x$.`), 0,
  [["Simplificar", ...I("Simplifica:", [[R`$\dfrac{12x^4}{18x^6}$`,R`$\dfrac{2}{3x^2}$`],[R`$\dfrac{x^2 - 6x + 9}{x^2 - 9}$`,R`$\dfrac{(x - 3)^2}{(x + 3)(x - 3)} = \dfrac{x - 3}{x + 3}$`],[R`$\dfrac{2x^2 - 8x}{x^2 - 16}$`,R`$\dfrac{2x(x - 4)}{(x + 4)(x - 4)} = \dfrac{2x}{x + 4}$`]])]]]],
 ojo:{ojo:["Factorizar es dejar un <b>producto</b>: $x(x + 2) + 3$ no está factorizado."], truco:["Multiplica los factores para comprobar."]},
 c:[
 I("Saca factor común:", [["$8x^2 + 12x$","$4x(2x + 3)$"],["$x^4 - x^3$","$x^3(x - 1)$"],["$10x^3 - 5x^2 + 15x$","$5x(2x^2 - x + 3)$"]]),
 I("Factoriza con identidades:", [["$x^2 - 49$","$(x + 7)(x - 7)$"],["$x^2 + 10x + 25$","$(x + 5)^2$"],["$9x^2 - 1$","$(3x + 1)(3x - 1)$"]]),
 [R`Factoriza: $\;x^2 - 7x + 10$`, [L.ec2(1,-7,10), "$$(x - 5)(x - 2)$$"]],
 [R`Factoriza: $\;2x^2 + 2x - 24$`, ["$$2(x^2 + x - 12)$$" + L.ec2(1,1,-12), "$$2(x - 3)(x + 4)$$"]],
 [R`Factoriza: $\;x^3 - 9x$`, ["$$x(x^2 - 9) = x(x + 3)(x - 3)$$"]],
 [R`Factoriza: $\;x^3 - 7x - 6$`, ["Falta la $x^2$: un 0. Con 1 no sale 0; pruebo con −1." + RU([1,0,-7,-6],-1), R`$$x^2 - x - 6 = 0$$$$x = 3 \qquad x = -2$$`, "$$(x + 1)(x - 3)(x + 2)$$"]],
 [R`Simplifica la fracción: $\;\dfrac{x^2 - 4}{x^2 + 2x}$`, [R`$$\dfrac{(x + 2)(x - 2)}{x(x + 2)} = \dfrac{x - 2}{x}$$`]],
 ["Un rectángulo tiene de área $x^2 + 9x + 20$ y un lado mide $x + 4$. ¿Cuánto mide el otro?", [RU([1,9,20],-4), "El otro lado mide <b>$x + 5$</b>."]]]}
]);
})();
window.TEMA.num = 4;
