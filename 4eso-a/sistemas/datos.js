/* 4.º ESO A · Sistemas de ecuaciones */
(function(){
var R = String.raw, I = K.it, F = K.fl, C = K.co, A = K.ra, O = K.ob, n = L.n;
function S(a, b){ return "$\\left\\{\\begin{aligned}" + a + "\\\\" + b + "\\end{aligned}\\right.$ "; }
K.tema("4.º ESO A", "4eso-a.html", "Sistemas de ecuaciones", "Los métodos, el dibujo y los problemas.", [
{t:"Resolver un sistema", d:"Sustitución, igualación, reducción y gráfico.",
 tp:[
 ["Sustitución e igualación", A(["Sustitución", "despejo una letra y la cambio en la otra ecuación", "v"], ["Igualación", "despejo la misma en las dos y las igualo", "a"]) + C(["Sustitución", S("x + 2y &= 7","3x - y &= 7") + R`$$x = 7 - 2y$$$$3(7 - 2y) - y = 7$$$$21 - 7y = 7$$$$y = 2 \qquad x = 3$$`], ["Igualación", S("y &= 2x - 1","y &= -x + 5") + R`$$2x - 1 = -x + 5$$$$3x = 6$$$$x = 2 \qquad y = 3$$`]) + O("Lo que sustituyo va entre paréntesis."), 0,
  [["Por sustitución", "Resuelve por sustitución: " + S("2x + y &= 5","4x - 3y &= 25"), [R`$$y = 5 - 2x$$`, R`$$4x - 3(5 - 2x) = 25$$$$10x - 15 = 25$$$$x = 4$$`, R`$$y = 5 - 8 = -3$$Solución: <b>$(4, -3)$</b>.`]]]],
 ["Reducción", F(["Elijo la letra que quiero quitar", "Multiplico para que sean iguales y de distinto signo", "Sumo", "Hallo la otra"]) + C(["Directa", S("3x + 2y &= 16","5x - 2y &= 8") + R`$$8x = 24$$$$x = 3$$$$9 + 2y = 16 \qquad y = 3,5$$`], ["Multiplicando", S("2x + 3y &= 8","5x + y &= 7") + R`<br>La segunda, por −3:$$-15x - 3y = -21$$Sumo:$$-13x = -13$$$$x = 1 \qquad y = 2$$<p>Si hay paréntesis o denominadores, primero los quito.</p>`]) + O("Al multiplicar, toda la ecuación: también el número de la derecha."), 0,
  [["Multiplicando las dos", "Resuelve por reducción: " + S("3x + 4y &= 1","2x - 5y &= 16"), [R`Quito la $x$: la primera por 2 y la segunda por −3.$$6x + 8y = 2$$$$-6x + 15y = -48$$`, R`$$23y = -46$$$$y = -2$$`, R`$$3x - 8 = 1$$$$x = 3$$Solución: <b>$(3, -2)$</b>.`]],
   ["Con denominadores", "Resuelve: " + S("\\dfrac{x}{2} + \\dfrac{y}{3} &= 4","x - y &= 3"), [R`mcm: 6.$$3x + 2y = 24$$`, R`$$x = y + 3$$$$3(y + 3) + 2y = 24$$$$5y = 15$$$$y = 3 \qquad x = 6$$`]]]],
 ["Con el dibujo: cuántas soluciones", F(["Cada ecuación es una recta", "La solución es donde se cortan"]) + A(["Se cortan", "una: S.C.D.", "v"], ["La misma recta", "infinitas: S.C.I.", "a"], ["Paralelas", "ninguna: S.I.", "r"]) + C(["", R`$$y = x + 1$$$$y = -x + 5$$Solución: $(2, 3)$.`]) + O("Al resolver: $0 = 0$, infinitas; $0 = 4$, ninguna."), {x:[-2,6,1],y:[-1,6,1],e:[["r",1,1],["r",-1,5,{c:"rojo"}],["p",2,3,"(2, 3)",{c:"tinta",d:"e"}]]},
  [["Clasificar", "Resuelve y clasifica: " + S("x - 2y &= 3","-2x + 4y &= 1"), [R`La primera, por 2:$$2x - 4y = 6$$`, R`Sumo con la segunda:$$0 = 7$$Es imposible: <b>incompatible</b>, sin solución. Son dos rectas paralelas.`]]]]],
 ojo:{ojo:["La solución son <b>dos</b> números: $x$ e $y$."], truco:["¿Qué método uso? Si una letra está sola, sustitución; si no, reducción."]},
 c:[
 ["Resuelve: " + S("x + y &= 10","x - y &= 4"), [R`Sumo:$$2x = 14$$$$x = 7 \qquad y = 3$$`]],
 ["Resuelve: " + S("y &= 3x","2x + y &= 15"), [R`$$2x + 3x = 15$$$$x = 3 \qquad y = 9$$`]],
 ["Resuelve: " + S("4x + y &= 6","3x - 2y &= 10"), [R`La primera, por 2:$$8x + 2y = 12$$$$11x = 22$$$$x = 2 \qquad y = -2$$`]],
 ["Resuelve: " + S("5x + 2y &= 1","3x + 4y &= 9"), [R`La primera, por −2:$$-10x - 4y = -2$$$$-7x = 7$$$$x = -1 \qquad y = 3$$`]],
 ["Resuelve: " + S("2(x + 1) - y &= 3","x + 3y &= 4"), [R`$$2x - y = 1$$$$x = 4 - 3y$$`, R`$$2(4 - 3y) - y = 1$$$$8 - 7y = 1$$$$y = 1 \qquad x = 1$$`]],
 ["Clasifica: " + S("x + y &= 2","3x + 3y &= 6"), ["La segunda es la primera multiplicada por 3: la misma recta.<br><b>Compatible indeterminado</b>, infinitas soluciones."]],
 ["Resuelve con el dibujo de las dos rectas: " + S("y &= 2x","x + y &= 3"), ["Dos puntos de cada una:" + TABLA([["$y = 2x$","$(0, 0)$","$(2, 4)$"],["$y = 3 - x$","$(0, 3)$","$(3, 0)$"]]), "Se cortan en $(1, 2)$: <b>$x = 1$, $y = 2$</b>."], {x:[-3,5,1],y:[-2,5,1],e:[["r",2,0,{k:1}],["r",-1,3,{c:"rojo",k:1}],["p",1,2,"",{c:"tinta",k:2}]]}],
 ["¿Es $(2, -1)$ solución de este sistema? " + S("3x + y &= 5","x - 2y &= 3"), [R`$$3 \cdot 2 - 1 = 5$$$$2 + 2 = 4$$La segunda no se cumple: <b>no</b> es solución.`]]]},
{t:"Problemas con sistemas", d:"Dos incógnitas, dos ecuaciones.",
 tp:[
 ["De cantidades y precios", F(["Qué es $x$ y qué es $y$", "Una ecuación con cuántos", "Otra con cuánto", "Resuelvo", "Frase"]) + C(["Así", R`En un corral hay gallinas y conejos: 20 cabezas y 56 patas.<br>` + S("x + y &= 20","2x + 4y &= 56")], ["", R`Gallinas, $x$; conejos, $y$.$$x = 20 - y$$$$40 - 2y + 4y = 56$$$$y = 8 \qquad x = 12$$12 gallinas y 8 conejos.`]) + O("Escribe siempre qué es cada letra, con sus unidades."), 0,
  [["En el cine", "En un cine, la entrada normal cuesta 9 € y la reducida, 6 €. Se han vendido 150 y se han sacado 1140 €. ¿Cuántas de cada tipo?", ["$x$: normales. $y$: reducidas." + S("x + y &= 150","9x + 6y &= 1140"), R`La primera, por −6:$$-6x - 6y = -900$$$$3x = 240$$`, R`$$x = 80 \qquad y = 70$$Se han vendido <b>80 normales y 70 reducidas</b>.`]]]],
 ["De edades y números", F(["Tabla: ahora y antes o después", "Una ecuación por frase", "Resuelvo", "Frase"]) + C(["Edades", TABLA([["","Ahora","Hace 5 años"],["Ana","$x$","$x - 5$"],["Luis","$y$","$y - 5$"]])], ["Números de dos cifras", R`Decenas $x$ y unidades $y$:$$10x + y$$Al revés: $10y + x$.`]) + O("Si pasan años, pasan para los dos."), 0,
  [["Edades", "Hace 4 años, la edad de Marta era el doble que la de Pablo. Dentro de 6 años sumarán 41. ¿Qué edad tienen?", ["$x$: edad de Marta. $y$: edad de Pablo.", R`$$x - 4 = 2(y - 4)$$$$x + 6 + y + 6 = 41$$`, S("x - 2y &= -4","x + y &= 29") + R`$$3y = 33$$$$y = 11 \qquad x = 18$$`, "Marta tiene <b>18 años</b> y Pablo, <b>11</b>."]]]],
 ["De mezclas y porcentajes", F(["Tabla: cantidad, precio, total", "Suma de cantidades", "Suma de dinero", "Resuelvo"]) + C(["Mezclas", TABLA([["","kg","€/kg","Total"],["A","$x$","6","$6x$"],["B","$y$","10","$10y$"],["Mezcla","50","7","350"]]) + S("x + y &= 50","6x + 10y &= 350")], ["Porcentajes", R`Dos cosas cuestan 80 €. Con un 10 % de descuento en una y un 20 % en la otra, 68 €:<br>` + S("x + y &= 80","0,9x + 0,8y &= 68")]) + O("El precio de la mezcla está siempre entre los dos precios."), 0,
  [["Con descuento", "Un pantalón y una camisa cuestan 70 €. Con un 20 % de descuento en el pantalón y un 10 % en la camisa, se pagan 58 €. ¿Cuánto costaba cada cosa?", ["$x$: precio del pantalón. $y$: precio de la camisa." + S("x + y &= 70","0,8x + 0,9y &= 58"), R`La segunda, por 10:$$8x + 9y = 580$$La primera, por −8:$$-8x - 8y = -560$$`, R`$$y = 20 \qquad x = 50$$El pantalón, <b>50 €</b>; la camisa, <b>20 €</b>.`]]]]],
 ojo:{ojo:["Un sistema necesita dos datos: si solo has usado uno, falta una ecuación."], truco:["Comprueba leyendo otra vez el enunciado con tus números."]},
 c:[
 ["Dos números suman 58 y se diferencian en 12. ¿Cuáles son?", [S("x + y &= 58","x - y &= 12") + R`$$2x = 70$$$$x = 35 \qquad y = 23$$Son <b>35 y 23</b>.`]],
 ["Tres bolígrafos y dos cuadernos cuestan 9 €. Un bolígrafo y cuatro cuadernos, 13 €. ¿Cuánto cuesta cada cosa?", [S("3x + 2y &= 9","x + 4y &= 13") + R`<br>La primera, por −2:$$-6x - 4y = -18$$$$-5x = -5$$$$x = 1 \qquad y = 3$$`, "Un bolígrafo cuesta <b>1 €</b> y un cuaderno, <b>3 €</b>."]],
 ["En un aparcamiento hay coches y motos: 45 vehículos y 146 ruedas. ¿Cuántos de cada?", [S("x + y &= 45","4x + 2y &= 146") + R`$$-2x - 2y = -90$$$$2x = 56$$$$x = 28 \qquad y = 17$$`, "Hay <b>28 coches y 17 motos</b>."]],
 ["Un test tiene 30 preguntas. Cada acierto suma 1 punto y cada fallo resta 0,5. Marcos contesta todas y saca 18 puntos. ¿Cuántas ha acertado?", ["$x$: aciertos. $y$: fallos." + S("x + y &= 30","x - 0,5y &= 18"), R`Resto:$$1,5y = 12$$$$y = 8 \qquad x = 22$$Ha acertado <b>22 preguntas</b>.`]],
 ["Las edades de un padre y su hija suman 52 años. Dentro de 4 años, el padre tendrá el triple que ella. ¿Qué edad tienen?", [R`$$x + y = 52$$$$x + 4 = 3(y + 4)$$`, R`$$52 - y + 4 = 3y + 12$$$$44 = 4y$$$$y = 11 \qquad x = 41$$Tienen <b>41 y 11 años</b>.`]],
 ["Un rectángulo tiene 46 cm de perímetro y mide 7 cm más de largo que de ancho. ¿Cuánto mide?", [S("2x + 2y &= 46","x &= y + 7") + R`$$2(y + 7) + 2y = 46$$$$4y = 32$$$$y = 8 \qquad x = 15$$`, "Mide <b>15 cm por 8 cm</b>."]],
 ["Se mezcla leche de 0,80 €/L con otra de 1,20 €/L para tener 100 litros a 0,95 €/L. ¿Cuántos litros de cada una?", [S("x + y &= 100","0,8x + 1,2y &= 95") + R`$$x = 100 - y$$$$80 - 0,8y + 1,2y = 95$$$$0,4y = 15$$`, R`$$y = 37,5 \qquad x = 62,5$$Se mezclan <b>62,5 L</b> de la barata y <b>37,5 L</b> de la cara.`]],
 ["Las dos cifras de un número suman 9. Si se cambian de sitio, sale 27 más. ¿Qué número es?", [R`$$x + y = 9$$$$10y + x = 10x + y + 27$$`, R`$$-9x + 9y = 27$$$$-x + y = 3$$$$2y = 12$$$$y = 6 \qquad x = 3$$Es el <b>36</b>.`]]]}
]);
})();
window.TEMA.num = 6;
