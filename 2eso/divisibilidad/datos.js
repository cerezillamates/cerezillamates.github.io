/* 2.º ESO · Divisibilidad: MCD y mcm. Las soluciones las hace K (assets/v2/calculos.js) */
(function(){
var I = K.it, D = n => [`$${n}$`, `$${n} = ${K.F(n)}$`];
K.tema("2.º ESO", "2eso.html", "Divisibilidad: MCD y mcm", "Factorizar deprisa, calcular el MCD y el mcm de dos o tres números y decidir cuál hace falta en cada problema.", [
{t:"Divisibilidad y factorización", d:"Criterios, números primos y descomposición en factores primos.",
 f:[
 ["Lo que hay que recordar", "<ul><li>Si $a : b$ es exacta, $a$ es <b>múltiplo</b> de $b$ y $b$ es <b>divisor</b> de $a$.</li><li><b>Primo</b>: solo tiene dos divisores, 1 y él mismo.</li><li>Los divisores salen por <b>parejas</b>: $12 = 1 \\cdot 12 = 2 \\cdot 6 = 3 \\cdot 4$.</li></ul>" + TABLA([["Entre","Criterio"],["2","acaba en cifra par"],["3 y 9","la suma de las cifras es múltiplo de 3 o de 9"],["4","las dos últimas cifras son múltiplo de 4"],["5 y 10","acaba en 0 o 5; acaba en 0"],["11","lugar par menos lugar impar da 0 o múltiplo de 11"]]), K.g("\\begin{array}{l}\\text{Entre 11, con el } 2\\,728: \\\\[8pt] 2 + 2 = 4 \\\\ 7 + 8 = 15 \\\\ 15 - 4 = 11 \\\\[8pt] \\text{Sí es divisible}\\end{array}")],
 ["Factorizar", "<ol><li>Raya vertical, el número a la izquierda.</li><li>Divido entre el primo <b>más pequeño</b> posible: 2, 3, 5, 7, 11…</li><li>Sigo hasta llegar a 1.</li></ol><p>Si acaba en ceros, voy más deprisa: cada 0 es un $2 \\cdot 5$.</p>$$600 = 6 \\cdot 10^2 = 2 \\cdot 3 \\cdot 2^2 \\cdot 5^2$$$$600 = 2^3 \\cdot 3 \\cdot 5^2$$", K.g(K.raya(504) + "||504 = " + K.F(504))],
 ["¿Es primo?", "<p>Pruebo a dividir entre los primos 2, 3, 5, 7, 11… y paro cuando el <b>cuadrado</b> del primo ya pasa del número.</p><p>¿Es primo 113?</p><ul><li>Acaba en 3: no entre 2 ni 5.</li><li>$1 + 1 + 3 = 5$: no entre 3.</li><li>$113 : 7$ da 16 y sobra 1.</li><li>$11^2 = 121$, ya se pasa: paro.</li></ul><p><b>113 es primo.</b></p>"]],
 e:[
 ["Criterios", ...I("¿Entre cuáles de estos es divisible: 2, 3, 4, 5, 9, 11?", [["$1\\,980$","Acaba en 0: 2 y 5. 80 es múltiplo de 4. $1 + 9 + 8 + 0 = 18$: 3 y 9. $(9 + 0) - (1 + 8) = 0$: 11. <b>Entre todos.</b>"],["$732$","Par: 2. 32 es múltiplo de 4. $7 + 3 + 2 = 12$: 3 y no 9. $(7 + 2) - 3 = 6$: no 11. <b>Entre 2, 3 y 4.</b>"]])],
 ["Factorizar", "Descompón 756 en factores primos.", K.desc(756)],
 ["Primo o compuesto", ...I("Razona si es primo:", [["$127$","No entre 2, 3 ni 5. $127 : 7$ sobra 1, $127 : 11$ sobra 6. $13^2 = 169$ ya se pasa: <b>primo</b>."],["$143$","$(1 + 3) - 4 = 0$: es divisible entre 11. $143 = 11 \\cdot 13$: <b>compuesto</b>."]])]],
 o:[[1],[2],[3]],
 c:[
 I("¿Entre cuáles de estos es divisible: 2, 3, 4, 5, 9, 11?", [["$3\\,465$","Acaba en 5: 5. $3 + 4 + 6 + 5 = 18$: 3 y 9. $(4 + 5) - (3 + 6) = 0$: 11. <b>Entre 3, 5, 9 y 11.</b>"],["$2\\,936$","Par: 2. 36 es múltiplo de 4. $2 + 9 + 3 + 6 = 20$: ni 3 ni 9. $(9 + 6) - (2 + 3) = 10$: no 11. <b>Entre 2 y 4.</b>"]]),
 ["Descompón 180 en factores primos.", K.desc(180)], ["Descompón 1 050 en factores primos.", K.desc(1050)],
 I("Factoriza de cabeza:", [D(100), D(64), D(300)]),
 I("¿Primo o compuesto?", [["$97$","No entre 2, 3, 5 ni 7, y $11^2 = 121$ ya se pasa: <b>primo</b>."],["$119$","$119 = 7 \\cdot 17$: <b>compuesto</b>."]]),
 ["¿Qué cifras puedo poner en el hueco para que 5▢4 sea divisible entre 9?", ["$$5 + 4 = 9$$","La suma ya es 9: la cifra tiene que ser <b>0 o 9</b>. Los números son 504 y 594."]],
 ["Escribe todos los divisores de 60.", ["Por parejas:$$1 \\cdot 60 \\quad 2 \\cdot 30 \\quad 3 \\cdot 20 \\quad 4 \\cdot 15 \\quad 5 \\cdot 12 \\quad 6 \\cdot 10$$","$$1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30, 60$$Son 12 divisores."]],
 I("Si $a = 2^3 \\cdot 3 \\cdot 7$, ¿verdadero o falso?", [["6 es divisor de $a$","$6 = 2 \\cdot 3$ y los dos están: <b>verdadero</b>."],["9 es divisor de $a$","$9 = 3^2$ y solo hay un 3: <b>falso</b>."],["$a = 168$","$8 \\cdot 3 \\cdot 7 = 168$: <b>verdadero</b>."]])]},
{t:"Calcular el MCD y el mcm", d:"De dos y de tres números.",
 f:[
 ["La regla", "<ol><li>Descompongo en factores primos.</li><li><b>MCD</b>: factores <b>comunes</b> con el <b>menor</b> exponente.</li><li><b>mcm</b>: factores <b>comunes y no comunes</b> con el <b>mayor</b> exponente.</li></ol><p>Con 72 y 60:</p>$$72 = 2^3 \\cdot 3^2$$$$60 = 2^2 \\cdot 3 \\cdot 5$$$$\\text{MCD} = 2^2 \\cdot 3 = 12$$$$\\text{mcm} = 2^3 \\cdot 3^2 \\cdot 5 = 360$$", K.gr(72, 60)],
 ["Comprobar el resultado", "<p>Con <b>dos</b> números se cumple siempre:</p>$$\\text{MCD} \\cdot \\text{mcm} = a \\cdot b$$<p>Con 72 y 60:</p>$$12 \\cdot 360 = 4\\,320$$$$72 \\cdot 60 = 4\\,320$$<p class='tc-ojo'>Con tres números esta comprobación no vale.</p><p>De cabeza:</p><ul><li>Si uno es múltiplo del otro: el MCD es el pequeño y el mcm, el grande.</li><li>Si son <b>primos entre sí</b> (ningún factor primo en común): el MCD es 1 y el mcm, el producto.</li></ul>"]],
 e:[
 ["Dos números", "Calcula el MCD y el mcm de 84 y 120, y compruébalo.", [...K.ambos(84,120), "Compruebo con el producto.$$12 \\cdot 840 = 10\\,080$$$$84 \\cdot 120 = 10\\,080$$"]],
 ["Tres números", "Calcula el MCD y el mcm de 36, 60 y 90.", K.ambos(36,60,90)],
 ["Encontrar un número", "El MCD de dos números es 6 y su mcm es 90. Uno de ellos es 18. ¿Cuál es el otro?", ["El producto de los dos es igual a MCD por mcm.$$18 \\cdot x = 6 \\cdot 90$$","$$18x = 540$$$$x = 540 : 18 = 30$$El otro es el <b>30</b>."]]],
 o:[[1,2],[3]],
 c:[
 ["Calcula el MCD y el mcm de 45 y 75.", K.ambos(45,75)], ["Calcula el MCD y el mcm de 108 y 144.", K.ambos(108,144)],
 I("De cabeza:", [["MCD y mcm de 15 y 60","60 es múltiplo de 15: MCD $= 15$, mcm $= 60$."],["MCD y mcm de 9 y 16","Primos entre sí: MCD $= 1$, mcm $= 144$."]]),
 ["Calcula el MCD y el mcm de 20, 30 y 50.", K.ambos(20,30,50)], ["Calcula el mcm de 8, 12 y 15.", K.mcm(8,12,15)],
 ["Si $a = 2^4 \\cdot 3 \\cdot 5$ y $b = 2^2 \\cdot 3^3$, calcula su MCD y su mcm.", ["Comunes con el menor exponente.$$\\text{MCD} = 2^2 \\cdot 3 = 12$$","Comunes y no comunes con el mayor.$$\\text{mcm} = 2^4 \\cdot 3^3 \\cdot 5 = 2\\,160$$"]],
 ["El producto de dos números es 960 y su MCD es 8. ¿Cuál es su mcm?", ["$$\\text{MCD} \\cdot \\text{mcm} = a \\cdot b$$","$$8 \\cdot \\text{mcm} = 960$$$$\\text{mcm} = 960 : 8 = 120$$", "El mcm es <b>120</b>."]],
 ["Escribe dos números que tengan MCD 14, sin que uno sea múltiplo del otro.", ["Multiplico 14 por dos números primos entre sí, como 2 y 3.$$14 \\cdot 2 = 28$$$$14 \\cdot 3 = 42$$","Valen el <b>28 y el 42</b>. Hay más soluciones."]]]},
{t:"Problemas", d:"Decidir si hace falta el MCD o el mcm.",
 f:[
 ["¿Cuál calculo?", "<ul><li><b>MCD</b>: repartir, cortar o agrupar en partes <b>iguales</b>, las <b>mayores</b> posibles, sin que sobre.</li><li><b>mcm</b>: cosas que se <b>repiten</b> y <b>vuelven a coincidir</b>, o una cantidad que se puede contar de varias formas.</li></ul><p class='tc-ojo'>Antes de calcular, piensa si la respuesta tiene que ser más <b>pequeña</b> que los datos (MCD) o más <b>grande</b> (mcm).</p>", K.g("\\begin{array}{l}\\text{Partes iguales: MCD} \\\\[10pt] \\text{Volver a coincidir: mcm}\\end{array}")],
 ["Cuando sobra siempre lo mismo", "<p>«Si cuento de 4 en 4 me sobran 3; de 5 en 5, también 3; de 6 en 6, también 3».</p><ol><li>Quito los 3 que sobran: lo que queda es múltiplo de 4, 5 y 6.</li><li>El más pequeño es el mcm.</li></ol>$$\\text{mcm}(4, 5, 6) = 60$$<ol start='3'><li>Vuelvo a añadir los 3.</li></ol>$$60 + 3 = 63$$"]],
 e:[
 ["Partes iguales", "Un carpintero tiene un tablero de 300 cm por 180 cm y quiere cortarlo en cuadrados iguales, lo más grandes posible, sin que sobre madera. ¿Cuánto mide el lado? ¿Cuántos cuadrados salen?", ["Partes iguales, las mayores: <b>MCD</b>.", ...K.mcd(300,180), "El lado mide <b>60 cm</b>. A lo largo caben 5 y a lo ancho 3.$$5 \\cdot 3 = 15 \\text{ cuadrados}$$", "El lado mide 60 cm y salen <b>15 cuadrados</b>."]],
 ["Coincidir", "Tres barcos salen hoy juntos de Málaga. Uno vuelve al puerto cada 6 días, otro cada 8 y otro cada 10. ¿Dentro de cuántos días coinciden otra vez los tres?", ["Volver a coincidir: <b>mcm</b>.", ...K.mcm(6,8,10), "Coinciden dentro de <b>120 días</b>."]],
 ["Sobra lo mismo", "Un pastor cuenta sus ovejas de 5 en 5, de 6 en 6 y de 8 en 8, y siempre le sobran 2. Tiene entre 100 y 200 ovejas. ¿Cuántas son?", ["Si quito 2, el número es múltiplo de 5, 6 y 8: <b>mcm</b>.", ...K.mcm(5,6,8), "El siguiente múltiplo es 240, que pasa de 200. Añado las 2.$$120 + 2 = 122 \\text{ ovejas}$$", "Tiene <b>122 ovejas</b>."]]],
 o:[[1,2],[3]],
 c:[
 I("¿MCD o mcm? Explica por qué.", [["Tres semáforos que cambian cada 30, 45 y 60 segundos: ¿cuándo cambian a la vez?","Vuelven a coincidir: <b>mcm</b>."],["Hacer collares iguales con 48 bolas rojas y 60 azules, todos los que se pueda.","Partes iguales: <b>MCD</b>."]]),
 ["Se quieren envasar 120 litros de aceite de oliva y 150 de girasol en garrafas iguales, lo más grandes posible, sin mezclar y sin que sobre nada. ¿Qué capacidad tiene cada garrafa? ¿Cuántas hacen falta?", ["Partes iguales: <b>MCD</b>.", ...K.mcd(120,150), "Garrafas de <b>30 litros</b>.$$120 : 30 = 4$$$$150 : 30 = 5$$En total, <b>9 garrafas</b>."]],
 ["Un cometa se ve cada 16 años y otro cada 24. Se vieron juntos en 2010. ¿En qué año se volverán a ver a la vez?", ["Coincidir: <b>mcm</b>.", ...K.mcm(16,24), "$$2010 + 48 = 2058$$En <b>2058</b>."]],
 ["En un instituto hay 96 alumnas y 72 alumnos que van a hacer grupos iguales, con las mismas alumnas y los mismos alumnos en cada uno. ¿Cuál es el mayor número de grupos?", ["Repartir en partes iguales: <b>MCD</b>.", ...K.mcd(96,72), "Se pueden hacer <b>24 grupos</b>, con 4 alumnas y 3 alumnos cada uno."]],
 ["Una rueda dentada de 18 dientes engrana con otra de 30. ¿Cuántas vueltas da cada una hasta volver a la posición inicial?", ["Vuelven a coincidir cuando pasan los mismos dientes: <b>mcm</b>.", ...K.mcm(18,30), "La pequeña:$$90 : 18 = 5 \\text{ vueltas}$$La grande:$$90 : 30 = 3 \\text{ vueltas}$$", "La pequeña da <b>5 vueltas</b> y la grande, <b>3</b>."]],
 ["Se quiere vallar un terreno rectangular de 84 m por 60 m con postes a la misma distancia, la mayor posible, y un poste en cada esquina. ¿Cada cuántos metros se ponen? ¿Cuántos postes hacen falta?", ["La distancia tiene que dividir a los dos lados: <b>MCD</b>.", ...K.mcd(84,60), "El contorno mide:$$2 \\cdot 84 + 2 \\cdot 60 = 288 \\text{ m}$$$$288 : 12 = 24$$", "Se pone un poste cada <b>12 metros</b> y hacen falta <b>24</b>."]],
 ["Tengo entre 100 y 150 cromos. Puedo hacer montones de 9 y también de 15 sin que sobre ninguno. ¿Cuántos cromos tengo?", ["El número es múltiplo de 9 y de 15.", ...K.mcm(9,15), "Los múltiplos de 45 son 45, 90, 135, 180… Entre 100 y 150 está el 135: tengo <b>135 cromos</b>."]],
 ["Un número da resto 1 al dividirlo entre 6 y también entre 9. ¿Cuál es el menor, aparte del 1?", ["Si quito 1, es múltiplo de 6 y de 9.", ...K.mcm(6,9), "$$18 + 1 = 19$$Es el <b>19</b>."]]]}
]);
})();
window.TEMA.num = 1;   /* número del tema en el curso */
