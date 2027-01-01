/* 1.º ESO · Álgebra y ecuaciones */
(function(){
var I = K.it;
K.tema("1.º ESO", "1eso.html", "Álgebra y ecuaciones", "", [
{t:"Lenguaje algebraico", d:"Escribir con letras, valor numérico y sumar términos semejantes.",
 f:[
 ["Escribir con letras", "<p>Uso una letra para un número que no conozco o que puede cambiar.</p>" + TABLA([["Un número","$x$"],["El doble de un número","$2x$"],["La mitad","$\\dfrac{x}{2}$"],["El siguiente","$x + 1$"],["El triple, menos 5","$3x - 5$"],["El cuadrado","$x^2$"]]) + "<p>Entre un número y una letra no se escribe el signo de multiplicar: $2 \\cdot x = 2x$.</p><p class='tc-ojo'>«El doble de la suma de $x$ y 3» es $2 \\cdot (x + 3)$. No es $2x + 3$.</p>"],
 ["Valor numérico", "<p>Cambio la letra por el número y opero.</p><p>Valor de $3x - 4$ para $x = 5$:</p>$$3 \\cdot 5 - 4 = 15 - 4 = 11$$<p>Para $x = -2$, con <b>paréntesis</b>:</p>$$3 \\cdot (-2) - 4 = -6 - 4 = -10$$"],
 ["Términos semejantes", "<p>Solo se suman los que tienen la <b>misma parte literal</b>: las mismas letras con los mismos exponentes.</p>$$5x + 2x = 7x$$$$4x + 6 - x + 1 = 3x + 7$$<p>Para multiplicar por un número, multiplico <b>todos</b> los términos del paréntesis:</p>$$2 \\cdot (x + 3) = 2x + 6$$<p class='tc-ojo'>$3x + 2$ no se puede sumar. No es $5x$.</p>"]],
 e:[
 ["Traducir", ...I("Escribe en lenguaje algebraico:", [["El triple de un número, más 4","$3x + 4$"],["La cuarta parte de un número","$\\dfrac{x}{4}$"],["La edad de Ana dentro de 6 años, si ahora tiene $x$","$x + 6$"],["El perímetro de un cuadrado de lado $x$","$4x$"]])],
 ["Valor numérico", ...I("Halla el valor de $2x + 7$ para:", [["$x = 4$","$2 \\cdot 4 + 7 = 8 + 7 = 15$"],["$x = 0$","$2 \\cdot 0 + 7 = 7$"],["$x = -3$","$2 \\cdot (-3) + 7 = -6 + 7 = 1$"]])],
 ["Reducir", ...I("Reduce:", [["$6x + 3x - 2x$","$7x$"],["$8 + 5x - 3 + x$","$6x + 5$"],["$3 \\cdot (2x - 1)$","$6x - 3$"]])]],
 o:[[1],[2],[3]],
 c:[
 I("Escribe en lenguaje algebraico:", [["El doble de un número, menos 1","$2x - 1$"],["El cuadrado de un número, más 3","$x^2 + 3$"],["El anterior de un número entero","$x - 1$"]]),
 I("Halla el valor numérico:", [["$5x - 2$ para $x = 3$","$5 \\cdot 3 - 2 = 13$"],["$x^2 + 1$ para $x = 4$","$4^2 + 1 = 17$"],["$10 - x$ para $x = -2$","$10 - (-2) = 10 + 2 = 12$"]]),
 I("Reduce:", [["$4x + 9x$","$13x$"],["$x + x + x$","$3x$"],["$5x^2 + 3x - 2x^2 + x$","$3x^2 + 4x$"]]),
 I("Quita el paréntesis:", [["$4 \\cdot (x + 2)$","$4x + 8$"],["$5 \\cdot (3 - x)$","$15 - 5x$"],["$-2 \\cdot (x + 1)$","$-2x - 2$"]]),
 ["Una entrada de cine cuesta 7 € y unas palomitas 4 €. ¿Qué expresión da lo que cuestan $x$ entradas y unas palomitas? ¿Cuánto es con 5 entradas?", ["$$7x + 4$$","$$7 \\cdot 5 + 4 = 39$$Con 5 entradas cuesta <b>39 €</b>."]],
 ["Escribe el perímetro de un rectángulo de base $2x$ y altura $x$. ¿Cuánto mide si $x = 3$ cm?", ["$$2x + x + 2x + x = 6x$$","$$6 \\cdot 3 = 18$$El perímetro mide <b>18 cm</b>."]],
 I("¿Qué está mal?", [["$2x + 5 = 7x$","No son semejantes: $2x + 5$ se queda así."],["$3 \\cdot (x + 4) = 3x + 4$","Falta multiplicar el 4: es $3x + 12$."]]),
 ["Reduce y halla el valor para $x = 2$:$$3 \\cdot (x + 1) + 2x - 5$$", ["$$= 3x + 3 + 2x - 5$$$$= 5x - 2$$","$$5 \\cdot 2 - 2 = 8$$"]]]},
{t:"Ecuaciones de primer grado", d:"Qué es resolver, pasar términos y paréntesis.",
 f:[
 ["Qué es una ecuación", "<p>Es una igualdad con un número desconocido, la <b>incógnita</b>. <b>Resolver</b> es hallar el valor que la hace verdadera: la <b>solución</b>.</p>$$x + 3 = 10$$<p>La solución es $x = 7$, porque $7 + 3 = 10$.</p><p>Las dos partes que separa el igual se llaman <b>miembros</b>. Puedo hacer la misma operación en los dos.</p>"],
 ["Despejar", "<p>Lo que hago en un miembro lo hago en el otro:</p><ul><li>Está <b>sumando</b>: resto. Está <b>restando</b>: sumo.</li><li>Está <b>multiplicando</b>: divido. Está <b>dividiendo</b>: multiplico.</li></ul>$$x - 4 = 9$$$$x = 9 + 4 = 13$$$$5x = 30$$$$x = \\dfrac{30}{5} = 6$$<p>Si suma y multiplica, primero resto: $2x + 3 = 11$, $2x = 8$, $x = 4$.</p><p class='tc-ojo'>En $5x = 30$ el 5 multiplica: divido entre 5, no resto 5.</p>"],
 ["Pasos", "<div class='tc-par'><div><ol><li>Quito los paréntesis.</li><li>Paso las $x$ a un miembro y los números al otro.</li><li>Reduzco.</li><li>Despejo.</li><li>Compruebo en la ecuación del principio.</li></ol></div><div>$$2 \\cdot (x + 3) = 14 - 2x$$$$2x + 6 = 14 - 2x$$$$2x + 2x = 14 - 6$$$$4x = 8$$$$x = 2$$<p>Comprobación:</p>$$2 \\cdot (2 + 3) = 10$$$$14 - 2 \\cdot 2 = 10$$</div></div>"]],
 e:[
 ["¿Es solución?", ...I("¿Es $x = 3$ solución?", [["$4x - 5 = 7$","$4 \\cdot 3 - 5 = 7$: <b>sí</b>."],["$2x + 1 = 9$","$2 \\cdot 3 + 1 = 7$, que no es 9: <b>no</b>."]])],
 ["De un paso", ...I("Resuelve:", [["$x + 8 = 5$","$x = 5 - 8 = -3$"],["$7x = 42$","$x = \\dfrac{42}{7} = 6$"],["$\\dfrac{x}{4} = 5$","$x = 5 \\cdot 4 = 20$"]])],
 ["De dos pasos", ...I("Resuelve:", [["$3x + 4 = 19$","$3x = 19 - 4 = 15$, así que $x = \\dfrac{15}{3} = 5$"],["$10 - 2x = 4$","$-2x = 4 - 10 = -6$, así que $x = \\dfrac{-6}{-2} = 3$"]])],
 ["Con x en los dos miembros", "Resuelve:$$5 \\cdot (x - 1) = 3x + 7$$", ["Quito el paréntesis.$$5x - 5 = 3x + 7$$","Las $x$ a un lado y los números al otro.$$5x - 3x = 7 + 5$$$$2x = 12$$","$$x = 6$$","Compruebo.$$5 \\cdot (6 - 1) = 25$$$$3 \\cdot 6 + 7 = 25$$"]]],
 o:[[1],[2,3],[4]],
 c:[
 I("Resuelve:", [["$x + 6 = 15$","$x = 15 - 6 = 9$"],["$x - 7 = 2$","$x = 2 + 7 = 9$"],["$4 + x = 1$","$x = 1 - 4 = -3$"]]),
 I("Resuelve:", [["$6x = 48$","$x = \\dfrac{48}{6} = 8$"],["$-3x = 12$","$x = \\dfrac{12}{-3} = -4$"],["$\\dfrac{x}{5} = 3$","$x = 3 \\cdot 5 = 15$"]]),
 I("Resuelve:", [["$2x + 9 = 21$","$2x = 21 - 9 = 12$, así que $x = \\dfrac{12}{2} = 6$"],["$\\dfrac{x}{3} - 2 = 4$","$\\dfrac{x}{3} = 4 + 2 = 6$, así que $x = 6 \\cdot 3 = 18$"]]),
 ["Resuelve:$$7x - 3 = 4x + 12$$", ["$$7x - 4x = 12 + 3$$$$3x = 15$$","$$x = 5$$"]],
 ["Resuelve:$$3 \\cdot (x + 2) = 24$$", ["$$3x + 6 = 24$$","$$3x = 24 - 6$$$$3x = 18$$","$$x = 6$$"]],
 ["Resuelve:$$8 - x = 2x - 1$$", ["$$8 + 1 = 2x + x$$$$9 = 3x$$","$$x = 3$$"]],
 ["Resuelve:$$2 \\cdot (x - 4) + 3x = 7$$", ["$$2x - 8 + 3x = 7$$$$5x = 7 + 8$$$$5x = 15$$","$$x = 3$$"]],
 ["Un alumno resuelve $4x + 2 = 10$ así: $4x = 12$, $x = 3$. ¿Dónde está el error?", ["El 2 está sumando: hay que restarlo.$$4x = 10 - 2$$$$4x = 8$$","$$x = 2$$"]]]},
{t:"Problemas con ecuaciones", d:"Del enunciado a la ecuación.",
 f:[
 ["Los pasos", "<ol><li>Digo <b>qué es</b> $x$.</li><li>Escribo lo demás con $x$.</li><li>Planteo la ecuación.</li><li>Resuelvo.</li><li>Contesto a <b>lo que preguntan</b> y compruebo.</li></ol><p>Un número más su triple suman 48:</p>$$x + 3x = 48$$$$4x = 48$$$$x = 12$$<p>El número es 12, porque $12 + 36 = 48$.</p>"],
 ["Escribir lo demás con x", TABLA([["Lo que dice","Lo que escribo"],["Dos números seguidos","$x$ y $x + 1$"],["Ana tiene $x$ y Luis, 5 más: lo de Luis","$x + 5$"],["Ancho $x$ y largo, el doble: el largo","$2x$"],["Entre dos suman 30","$x$ y $30 - x$"],["Tiene 10 años: dentro de $x$ años","$10 + x$"]]) + "<p>Conviene llamar $x$ a la cantidad <b>más pequeña</b>.</p><p class='tc-ojo'>La solución no siempre es la respuesta: vuelve a leer la pregunta.</p>"]],
 e:[
 ["Números", "Si al doble de un número le resto 7, sale 15. ¿Qué número es?", ["Número: $x$.$$2x - 7 = 15$$","$$2x = 22$$$$x = 11$$","Compruebo.$$2 \\cdot 11 - 7 = 15$$El número es el <b>11</b>."]],
 ["Reparto", "Entre Ana y Luis tienen 34 €. Luis tiene 6 € más que Ana. ¿Cuánto tiene cada uno?", ["Ana: $x$. Luis: $x + 6$.$$x + x + 6 = 34$$","$$2x = 28$$$$x = 14$$","Ana tiene <b>14 €</b> y Luis $14 + 6 = 20$, <b>20 €</b>."]],
 ["Geometría", "El largo de un rectángulo es el triple del ancho y el perímetro mide 40 cm. ¿Cuánto miden los lados?", ["Ancho: $x$. Largo: $3x$.$$x + 3x + x + 3x = 40$$","$$8x = 40$$$$x = 5$$","El ancho mide <b>5 cm</b> y el largo, $3 \\cdot 5 = 15$, <b>15 cm</b>."], G.f([["p",[[0,0],[15,0],[15,5],[0,5]],{lados:["3x","x","",""]}]],{alto:220})]],
 o:[[1],[2,3]],
 c:[
 ["La suma de dos números seguidos es 35. ¿Cuáles son?", ["Números: $x$ y $x + 1$.$$x + x + 1 = 35$$","$$2x = 34$$$$x = 17$$","Son <b>17</b> y <b>18</b>."]],
 ["Si a la mitad de un número le sumo 4, sale 11. ¿Qué número es?", ["$$\\dfrac{x}{2} + 4 = 11$$$$\\dfrac{x}{2} = 7$$","$$x = 7 \\cdot 2 = 14$$El número es el <b>14</b>."]],
 ["Un libro y un cuaderno cuestan 18 €. El libro cuesta 5 veces lo que el cuaderno. ¿Cuánto cuesta cada uno?", ["Cuaderno: $x$. Libro: $5x$.$$x + 5x = 18$$","$$6x = 18$$$$x = 3$$","El cuaderno cuesta <b>3 €</b> y el libro, <b>15 €</b>."]],
 ["En una clase de 27 alumnos hay 3 chicas más que chicos. ¿Cuántas chicas hay?", ["Chicos: $x$. Chicas: $x + 3$.$$x + x + 3 = 27$$","$$2x = 24$$$$x = 12$$","Chicas: $12 + 3 = 15$. Hay <b>15 chicas</b>."]],
 ["Pago 23 € por 4 entradas iguales y una bebida de 3 €. ¿Cuánto cuesta cada entrada?", ["$$4x + 3 = 23$$$$4x = 20$$","$$x = 5$$Cada una cuesta <b>5 €</b>."]],
 ["Un triángulo isósceles tiene 31 cm de perímetro. Los lados iguales miden cada uno 5 cm más que el desigual. ¿Cuánto miden los lados?", ["Desigual: $x$. Iguales: $x + 5$.$$x + x + 5 + x + 5 = 31$$","$$3x + 10 = 31$$$$3x = 21$$$$x = 7$$","Miden <b>7 cm</b>, <b>12 cm</b> y <b>12 cm</b>."]],
 ["Marta tiene 12 años y su padre 40. ¿Dentro de cuántos años el padre tendrá el doble que Marta?", ["Dentro de $x$ años: Marta, $12 + x$; el padre, $40 + x$.$$40 + x = 2 \\cdot (12 + x)$$","$$40 + x = 24 + 2x$$$$40 - 24 = 2x - x$$$$x = 16$$","Será dentro de <b>16 años</b>: tendrán 28 y 56."]],
 ["Tres hermanos se reparten 50 €. El segundo recibe el doble que el primero, y el tercero, 10 € más que el primero. ¿Cuánto recibe cada uno?", ["Primero: $x$. Segundo: $2x$. Tercero: $x + 10$.$$x + 2x + x + 10 = 50$$","$$4x = 40$$$$x = 10$$","Reciben <b>10 €</b>, <b>20 €</b> y <b>20 €</b>."]]]}
]);
TEMA.num = 7;
})();
