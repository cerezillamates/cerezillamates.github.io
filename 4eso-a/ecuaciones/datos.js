/* 4.º ESO A · Ecuaciones e inecuaciones */
(function(){
var R = String.raw, I = K.it, F = K.fl, C = K.co, A = K.ra, O = K.ob, n = L.n;
K.tema("4.º ESO A", "4eso-a.html", "Ecuaciones e inecuaciones", "Primer y segundo grado, problemas e inecuaciones.", [
{t:"Ecuaciones de primer grado", d:"Con paréntesis y denominadores.",
 tp:[
 ["Con paréntesis", F(["Quito paréntesis", "Las $x$ a un lado", "Junto", "Despejo"]) + C(["Así", R`$$3(x - 2) - 5 = 2x - (x - 7)$$$$3x - 6 - 5 = 2x - x + 7$$$$3x - 11 = x + 7$$$$2x = 18$$$$x = 9$$`], ["Compruebo", R`$$3 \cdot 7 - 5 = 16$$$$18 - 2 = 16$$`]) + O("Un menos delante del paréntesis cambia todos los signos."), 0,
  [["Resolver", R`Resuelve: $\;5 - 2(3x + 1) = 4(x - 3) + 5$`, [R`$$5 - 6x - 2 = 4x - 12 + 5$$`, R`$$3 - 6x = 4x - 7$$$$-10x = -10$$`, R`$$x = 1$$`]]]],
 ["Con denominadores", F(["mcm de los denominadores", "Multiplico todos los términos", "Paréntesis", "Despejo"]) + C(["Así", R`$$\dfrac{x + 1}{2} - \dfrac{x - 3}{4} = 3$$mcm: 4.$$2(x + 1) - (x - 3) = 12$$$$2x + 2 - x + 3 = 12$$$$x = 7$$`], ["Cuidado", "El 3 no tiene denominador, pero también se multiplica por 4."]) + O("Los numeradores con dos términos van entre paréntesis."), 0,
  [["Con tres fracciones", R`Resuelve: $\;\dfrac{2x - 1}{3} + \dfrac{x}{6} = \dfrac{x + 4}{2}$`, ["mcm: 6." + R`$$2(2x - 1) + x = 3(x + 4)$$`, R`$$4x - 2 + x = 3x + 12$$$$2x = 14$$`, R`$$x = 7$$`]]]],
 ["¿Cuántas soluciones?", F(["Resuelvo", "Miro cómo queda"]) + A(["$2x = 6$", "una: $x = 3$", "v"], ["$0 = 0$", "infinitas: vale cualquier número", "a"], ["$0 = 5$", "ninguna", "r"]) + C(["Infinitas", R`$$2(x + 1) = 2x + 2$$$$0 = 0$$Es una identidad.`], ["Ninguna", R`$$2x + 1 = 2x - 4$$$$0 = -5$$Es imposible.`]) + O("$5x = 0$ sí tiene solución: $x = 0$."), 0,
  [["Clasificar", ...I("Resuelve y di cuántas soluciones tiene:", [["$3(x - 1) = 3x + 2$","$-3 = 2$: <b>ninguna</b>"],["$4x - 8 = 4(x - 2)$","$0 = 0$: <b>infinitas</b>"],["$7x = 2x$","$5x = 0$: <b>una</b>, $x = 0$"]])]]]],
 ojo:{ojo:["Lo que está sumando pasa restando; lo que multiplica, dividiendo, con su signo."], truco:["Sustituye la solución en la ecuación del principio."]},
 c:[
 [R`Resuelve: $\;4x - 7 = x + 8$`, [R`$$3x = 15$$$$x = 5$$`]],
 [R`Resuelve: $\;2(x + 3) = 5x - 9$`, [R`$$2x + 6 = 5x - 9$$$$-3x = -15$$$$x = 5$$`]],
 [R`Resuelve: $\;3 - (2x - 4) = 1 - 5x$`, [R`$$3 - 2x + 4 = 1 - 5x$$$$3x = -6$$$$x = -2$$`]],
 [R`Resuelve: $\;\dfrac{x}{3} + \dfrac{x}{4} = 7$`, ["mcm: 12." + R`$$4x + 3x = 84$$$$x = 12$$`]],
 [R`Resuelve: $\;\dfrac{x - 2}{5} = \dfrac{x + 1}{8}$`, [R`$$8(x - 2) = 5(x + 1)$$$$8x - 16 = 5x + 5$$$$x = 7$$`]],
 [R`Resuelve: $\;x - \dfrac{3x + 1}{4} = 2$`, ["mcm: 4." + R`$$4x - (3x + 1) = 8$$$$x = 9$$`]],
 [R`Resuelve: $\;\dfrac{x + 3}{2} - \dfrac{2x - 1}{5} = 2$`, ["mcm: 10." + R`$$5(x + 3) - 2(2x - 1) = 20$$$$5x + 15 - 4x + 2 = 20$$$$x = 3$$`]],
 I("¿Cuántas soluciones tiene?", [["$6x - 2 = 2(3x - 1)$","$0 = 0$: <b>infinitas</b>"],["$x + 5 = x$","$5 = 0$: <b>ninguna</b>"]])]},
{t:"Ecuaciones de segundo grado", d:"Completas, incompletas y con productos.",
 tp:[
 ["Completas", F(["$ax^2 + bx + c = 0$", "Digo $a$, $b$ y $c$", "Fórmula"], R`$x = \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}$`) + C(["Así", L.ec2(1,-3,-10)], ["¿Cuántas?", TABLA([["$b^2 - 4ac$",""],["positivo","dos"],["cero","una, doble"],["negativo","ninguna"]])]) + O("Si $b$ es negativo, $-b$ es positivo."), 0,
  [["Con orden", R`Resuelve: $\;2x^2 = 5x + 3$`, ["Todo a un lado." + L.ec2(2,-5,-3)]]]],
 ["Incompletas", A(["$ax^2 + c = 0$", R`despejo $x^2$ $$2x^2 - 18 = 0$$$$x^2 = 9 \qquad x = \pm 3$$`, "a"], ["$ax^2 + bx = 0$", R`factor común$$3x^2 - 12x = 0$$$$3x(x - 4) = 0$$$$x = 0 \qquad x = 4$$`, "v"]) + O("No olvides el ±, ni la solución $x = 0$."), 0,
  [["De los dos tipos", ...I("Resuelve:", [["$5x^2 - 80 = 0$",R`$x^2 = 16$: $\;x = \pm 4$`],["$x^2 + 7x = 0$","$x(x + 7) = 0$: $\\;x = 0$ y $x = -7$"],["$x^2 + 9 = 0$","$x^2 = -9$: no tiene solución"]])]]],
 ["Con paréntesis y productos", F(["¿Es un producto igual a 0?", "Cada factor, igual a 0", "Si no, quito paréntesis y ordeno"]) + C(["Producto igual a 0", R`$$(x - 4)(2x + 6) = 0$$$$x - 4 = 0 \qquad x = 4$$$$2x + 6 = 0 \qquad x = -3$$`], ["Si no es 0", R`$$(x - 1)(x + 2) = 4$$$$x^2 + x - 2 = 4$$$$x^2 + x - 6 = 0$$$$x = 2 \qquad x = -3$$`]) + O("$(x - 1)(x + 2) = 4$ no es $x - 1 = 4$. Si me piden una ecuación con soluciones 4 y −3: $(x - 4)(x + 3) = 0$."), 0,
  [["Primero, desarrollar", R`Resuelve: $\;(x + 3)^2 = 2x + 14$`, [R`$$x^2 + 6x + 9 = 2x + 14$$$$x^2 + 4x - 5 = 0$$`, L.ec2(1,4,-5)]]]]],
 ojo:{ojo:["Sin raíz exacta, se deja con la raíz o se da con decimales: lee el enunciado."], truco:["Si $a = 1$: las dos soluciones multiplicadas dan $c$ y sumadas, $-b$."]},
 c:[
 [R`Resuelve: $\;x^2 - 8x + 15 = 0$`, [L.ec2(1,-8,15)]],
 I("Resuelve:", [["$3x^2 - 75 = 0$",R`$x^2 = 25$: $\;x = \pm 5$`],["$2x^2 - 10x = 0$","$2x(x - 5) = 0$: $\\;x = 0$ y $x = 5$"]]),
 [R`Resuelve: $\;3x^2 + 5x - 2 = 0$`, [L.ec2(3,5,-2)]],
 I("Sin resolver, di cuántas soluciones tiene:", [["$x^2 + 6x + 9 = 0$",R`$36 - 4 \cdot 9 = 0$: <b>una</b>, doble`],["$x^2 + 2x + 5 = 0$",R`$4 - 4 \cdot 5 = -16$: <b>ninguna</b>`],["$2x^2 - x - 4 = 0$",R`$1 + 4 \cdot 2 \cdot 4 = 33$: <b>dos</b>`]]),
 [R`Resuelve y da las soluciones con dos decimales: $\;x^2 - 4x + 1 = 0$`, [L.ec2(1,-4,1), R`$$x_1 \approx 3,73 \qquad x_2 \approx 0,27$$`]],
 [R`Resuelve: $\;(x + 5)(3x - 12) = 0$`, [R`$$x + 5 = 0 \qquad x = -5$$$$3x - 12 = 0 \qquad x = 4$$`]],
 [R`Resuelve: $\;x(x - 3) = 10$`, ["$$x^2 - 3x - 10 = 0$$" + L.ec2(1,-3,-10)]],
 ["Escribe una ecuación de segundo grado con soluciones 2 y −6.", ["$$(x - 2)(x + 6) = 0$$$$x^2 + 4x - 12 = 0$$"]]]},
{t:"Problemas con ecuaciones", d:"Del enunciado a la ecuación.",
 tp:[
 ["De números, edades y dinero", F(["Qué es $x$", "Lo demás, con $x$", "Ecuación", "Resuelvo", "Frase"]) + C(["Traducir", TABLA([["El doble de un número más 5","$2x + 5$"],["La tercera parte",R`$\dfrac{x}{3}$`],["Tres seguidos","$x$, $x + 1$, $x + 2$"],["Edad hace 4 años","$x - 4$"],["El 20 % de $x$","$0,2x$"]])], ["Así", R`Ana tiene el triple que Luis y entre los dos, 48 €.<br>Luis: $x$. Ana: $3x$.$$x + 3x = 48$$$$x = 12$$Luis, 12 €; Ana, 36 €.`]) + O("Contesta a lo que preguntan, no solo «$x = 12$»."), 0,
  [["Edades", "Un padre tiene 41 años y su hijo, 9. ¿Dentro de cuántos años tendrá el padre el triple que el hijo?", ["$x$: años que tienen que pasar." + TABLA([["","Ahora","Dentro de $x$"],["Padre","41","$41 + x$"],["Hijo","9","$9 + x$"]]), R`$$41 + x = 3(9 + x)$$$$41 + x = 27 + 3x$$$$-2x = -14$$$$x = 7$$`, "Dentro de <b>7 años</b>: 48 y 16."]]]],
 ["De figuras", F(["Dibujo", "Lados con $x$", "Fórmula", "Resuelvo", "Quito las negativas"]) + C(["Área", R`Un rectángulo mide 3 cm más de largo que de ancho y su área es 40 cm².$$x(x + 3) = 40$$$$x^2 + 3x - 40 = 0$$$$x = 5 \qquad x = -8$$Mide 5 por 8 cm.`], ["Pitágoras", R`Catetos $x$ y $x + 1$, hipotenusa 5:$$x^2 + (x + 1)^2 = 25$$$$2x^2 + 2x - 24 = 0$$$$x = 3$$`]) + O("Una longitud no puede ser negativa."), 0,
  [["Un marco", "Una foto de 10 cm por 15 cm tiene alrededor un marco de anchura constante. Foto y marco ocupan 300 cm². ¿Cuánto mide de ancho el marco?", ["$x$: ancho del marco. Se suma por los dos lados.", R`$$(10 + 2x)(15 + 2x) = 300$$$$150 + 50x + 4x^2 = 300$$$$4x^2 + 50x - 150 = 0$$`, R`Divido entre 2:$$2x^2 + 25x - 75 = 0$$` + L.ec2(2,25,-75), "Mide <b>2,5 cm</b>."]]]]],
 ojo:{ojo:["Las dos partes de la ecuación tienen que estar en las mismas unidades."], truco:["Comprueba con el enunciado, no con la ecuación: puede estar mal planteada."]},
 c:[
 ["La suma de tres números seguidos es 72. ¿Cuáles son?", [R`$$x + x + 1 + x + 2 = 72$$$$3x = 69$$$$x = 23$$Son <b>23, 24 y 25</b>.`]],
 ["Un número más su mitad es 45. ¿Qué número es?", [R`$$x + \dfrac{x}{2} = 45$$$$3x = 90$$$$x = 30$$Es el <b>30</b>.`]],
 ["Una madre tiene 38 años y su hija, 14. ¿Hace cuántos años tenía la madre el cuádruple que la hija?", [R`$$38 - x = 4(14 - x)$$$$38 - x = 56 - 4x$$$$3x = 18$$$$x = 6$$Hace <b>6 años</b>: 32 y 8.`]],
 ["He gastado un tercio de mi dinero en un libro y la mitad en el cine, y me quedan 7 €. ¿Cuánto tenía?", [R`$$x - \dfrac{x}{3} - \dfrac{x}{2} = 7$$$$6x - 2x - 3x = 42$$$$x = 42$$Tenía <b>42 €</b>.`]],
 ["Un número al cuadrado menos el triple del número es 28. ¿Qué número es?", ["$$x^2 - 3x - 28 = 0$$" + L.ec2(1,-3,-28), "Hay dos: <b>7 y −4</b>."]],
 ["Un rectángulo tiene 34 cm de perímetro y 70 cm² de área. ¿Cuánto miden los lados?", [R`Un lado, $x$. El otro, $17 - x$.$$x(17 - x) = 70$$$$x^2 - 17x + 70 = 0$$`, L.ec2(1,-17,70), "Miden <b>10 cm y 7 cm</b>."]],
 ["En un triángulo rectángulo, un cateto mide 2 cm más que el otro y la hipotenusa, 10 cm. ¿Cuánto miden los catetos?", [R`$$x^2 + (x + 2)^2 = 100$$$$2x^2 + 4x - 96 = 0$$$$x^2 + 2x - 48 = 0$$`, L.ec2(1,2,-48), "Miden <b>6 cm y 8 cm</b>."]],
 ["Se mezclan 20 kg de café de 9 €/kg con café de 14 €/kg y sale a 12 €/kg. ¿Cuántos kilos del segundo se han usado?", [TABLA([["","kg","€/kg","€"],["A","20","9","180"],["B","$x$","14","$14x$"],["Mezcla","$20 + x$","12","$12(20 + x)$"]]), R`$$180 + 14x = 240 + 12x$$$$2x = 60$$$$x = 30$$Se han usado <b>30 kg</b> del segundo.`]]]},
{t:"Inecuaciones de primer grado", d:"Resolver, dibujar y problemas.",
 tp:[
 ["Resolver", F(["Como una ecuación", "¿Divido por un negativo?", "Doy la vuelta al signo", "Intervalo"]) + C(["", R`$$5 - 2x \le 1$$$$-2x \le -4$$$$x \ge 2$$$$[2, +\infty)$$`]) + O("Multiplicar o dividir por un <b>negativo</b> da la vuelta al signo. Sumar o restar, no."), L.int(-2, 6, [[2, null, 1, 0, "azul"]]),
  [["Con denominadores", R`Resuelve y dibuja la solución: $\;\dfrac{x - 1}{2} > \dfrac{2x + 1}{3}$`, ["mcm: 6." + R`$$3(x - 1) > 2(2x + 1)$$$$3x - 3 > 4x + 2$$`, R`$$-x > 5$$$$x < -5$$$$(-\infty, -5)$$`, L.int(-8, 0, [[null, -5, 0, 0]])]]]],
 ["Sistemas con una incógnita", F(["Resuelvo cada una", "Las dibujo juntas", "Lo común"]) + C(["", R`$$\left\{\begin{array}{l}x + 3 > 1\\2x \le 6\end{array}\right.$$$$x > -2 \qquad x \le 3$$$$(-2, 3]$$`]) + O("Si no tienen nada en común, no hay solución."), L.int(-5, 5, [[-2, null, 0, 0, "azul"], [null, 3, 0, 1, "rojo"]]),
  [["Un sistema", R`Resuelve: $\left\{\begin{array}{l}3x - 1 < 8\\4 - x \le 5\end{array}\right.$`, [R`$$3x < 9 \qquad x < 3$$`, R`$$-x \le 1 \qquad x \ge -1$$`, "$$[-1, 3)$$" + L.int(-4, 5, [[-1, null, 1, 0], [null, 3, 0, 0, "rojo"]])]]]],
 ["Problemas", F(["Qué es $x$", "Inecuación", "Resuelvo", "¿Solo enteros?", "Frase"]) + C(["Traducir", TABLA([["como mucho, máximo",R`$\le$`],["al menos, mínimo",R`$\ge$`],["más de","$>$"],["menos de","$<$"]])], ["Así", R`Con 60 € compro cuadernos de 2,50 € y una mochila de 35 €:$$35 + 2,5x \le 60$$$$x \le 10$$Como mucho, 10 cuadernos.`]) + O("Si son cosas enteras, $x \\le 7,4$ quiere decir 7 como mucho."), 0,
  [["Comparar ofertas", "Un gimnasio cobra 40 € de matrícula y 25 € al mes. Otro, sin matrícula, 33 € al mes. ¿A partir de cuántos meses es más barato el primero?", ["$x$: número de meses." + R`$$40 + 25x < 33x$$`, R`$$-8x < -40$$$$x > 5$$`, "A partir del <b>sexto mes</b>. En 5 meses cuestan lo mismo."]]]]],
 ojo:{ojo:["$3 < x$ es lo mismo que $x > 3$: léelo empezando por la $x$."], truco:["Prueba un número de tu solución en la inecuación del principio."]},
 c:[
 [R`Resuelve: $\;3x - 5 < 7$`, [R`$$3x < 12$$$$x < 4$$$$(-\infty, 4)$$`]],
 [R`Resuelve: $\;-4x \ge 20$`, [R`$$x \le -5$$$$(-\infty, -5]$$`]],
 [R`Resuelve y dibuja la solución: $\;2(x - 3) \le 5x + 6$`, [R`$$2x - 6 \le 5x + 6$$$$-3x \le 12$$$$x \ge -4$$$$[-4, +\infty)$$` + L.int(-7, 2, [[-4, null, 1, 0]])]],
 [R`Resuelve: $\;\dfrac{x}{2} + 1 > \dfrac{x}{5} - 2$`, ["mcm: 10." + R`$$5x + 10 > 2x - 20$$$$3x > -30$$$$x > -10$$$$(-10, +\infty)$$`]],
 [R`Resuelve: $\left\{\begin{array}{l}x - 2 \ge 0\\3x < 15\end{array}\right.$`, [R`$$x \ge 2 \qquad x < 5$$$$[2, 5)$$`]],
 [R`Resuelve: $\left\{\begin{array}{l}2x + 1 > 9\\x + 4 < 6\end{array}\right.$`, [R`$$x > 4 \qquad x < 2$$No hay ningún número que cumpla las dos: <b>no tiene solución</b>.`]],
 ["Un ascensor admite 600 kg. Sube una persona de 80 kg con cajas de 35 kg. ¿Cuántas cajas puede llevar?", [R`$$80 + 35x \le 600$$$$35x \le 520$$$$x \le 14,86$$Puede llevar, como mucho, <b>14 cajas</b>.`]],
 ["Un taxi cobra 3 € de salida y 1,20 € por kilómetro. ¿Cuántos kilómetros puedo hacer si tengo 15 €?", [R`$$3 + 1,2x \le 15$$$$1,2x \le 12$$$$x \le 10$$Puedo hacer, como mucho, <b>10 km</b>.`]]]}
]);
})();
window.TEMA.num = 5;
