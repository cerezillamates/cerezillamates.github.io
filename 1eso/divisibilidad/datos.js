/* 1.º ESO · Divisibilidad. Las soluciones las hace K (assets/v2/calculos.js). f: fichas · e: ejercicios para explicar · c: 8 de clase */
(function(){
var I = K.it, D = n => [`$${n}$`, `$${n} = ${K.F(n)}$`];
K.tema("1.º ESO", "1eso.html", "Divisibilidad: MCD y mcm", "Múltiplos y divisores, números primos, el máximo común divisor y el mínimo común múltiplo, y los problemas en los que se usan.", [
{t:"Múltiplos, divisores y criterios", d:"Saber si una división va a ser exacta sin hacerla.",
 f:[
 ["Múltiplo y divisor", "<p>Si la división $a : b$ es <b>exacta</b>:</p><ul><li>$a$ es <b>múltiplo</b> de $b$.</li><li>$b$ es <b>divisor</b> de $a$.</li></ul>$$12 : 3 = 4$$<p>12 es múltiplo de 3, y 3 es divisor de 12.</p><p class='tc-ojo'>Los múltiplos no se acaban nunca. Los divisores sí: el mayor es el propio número.</p>", K.g("\\begin{array}{l}\\text{Múltiplos de 6:} \\\\ 6, 12, 18, 24, 30\\ldots \\\\[14pt] \\text{Divisores de 12:} \\\\ 1, 2, 3, 4, 6, 12\\end{array}")],
 ["Criterios de divisibilidad", "<p>Miro el número sin dividir:</p>" + TABLA([["Entre","Es divisible si…"],["2","acaba en cifra par"],["3","la suma de las cifras es múltiplo de 3"],["5","acaba en 0 o en 5"],["9","la suma de las cifras es múltiplo de 9"],["10","acaba en 0"]]) + "<p>Con 11: sumo las cifras de lugar par, sumo las de lugar impar y resto. Tiene que dar 0 o un múltiplo de 11.</p>", K.g("\\begin{array}{l}\\text{Entre 3, con el 471:} \\\\[8pt] 4 + 7 + 1 = 12 \\\\ 12 \\text{ es múltiplo de } 3 \\\\ \\text{Sí lo es}\\end{array}")],
 ["Todos los divisores de un número", "<p>Los busco <b>por parejas</b>: 1, 2, 3… y paro cuando la pareja se repite o se cruza.</p><p>Divisores de 36:</p>" + TABLA([["1","36"],["2","18"],["3","12"],["4","9"],["6","6"]]) + "$$1, 2, 3, 4, 6, 9, 12, 18, 36$$<p class='tc-ojo'>El 5 no divide a 36: lo salto.</p>"]],
 e:[
 ["¿Múltiplo o divisor?", ...I("Completa con «múltiplo» o «divisor»:", [["45 es … de 9","$45 : 9 = 5$, exacta: 45 es <b>múltiplo</b> de 9."],["7 es … de 56","$56 : 7 = 8$, exacta: 7 es <b>divisor</b> de 56."],["1 es … de 13","$13 : 1 = 13$, exacta: 1 es <b>divisor</b> de 13. El 1 es divisor de todos los números."]])],
 ["Criterios", ...I("¿Entre cuáles de estos números es divisible cada uno: 2, 3, 5, 9 y 10?", [["$270$","Acaba en 0: entre 2, 5 y 10. Suma de cifras: $2 + 7 + 0 = 9$, entre 3 y 9. <b>Entre todos.</b>"],["$315$","Acaba en 5: entre 5, y no entre 2 ni 10. Suma: $3 + 1 + 5 = 9$, entre 3 y 9. <b>Entre 3, 5 y 9.</b>"],["$1\\,434$","Acaba en 4: entre 2, y no entre 5 ni 10. Suma: $1 + 4 + 3 + 4 = 12$, entre 3 y no entre 9. <b>Entre 2 y 3.</b>"]])],
 ["Divisores de un número", "Escribe todos los divisores de 40.", ["Pruebo por parejas.$$1 \\cdot 40 = 40$$$$2 \\cdot 20 = 40$$","El 3 no divide a 40. Sigo con el 4 y el 5.$$4 \\cdot 10 = 40$$$$5 \\cdot 8 = 40$$","El 6 y el 7 no dividen, y el 8 ya ha salido: paro.$$1, 2, 4, 5, 8, 10, 20, 40$$"]]],
 o:[[1],[2],[3]],
 c:[
 I("Escribe los cinco primeros múltiplos:", [["de 7","$7, 14, 21, 28, 35$"],["de 12","$12, 24, 36, 48, 60$"]]),
 I("Escribe todos los divisores:", [["de 18","$1, 2, 3, 6, 9, 18$"],["de 28","$1, 2, 4, 7, 14, 28$"]]),
 I("¿Verdadero o falso?", [["24 es múltiplo de 6","<b>Verdadero</b>: $24 : 6 = 4$."],["8 es divisor de 60","<b>Falso</b>: $60 : 8$ no es exacta, sobra 4."],["9 es múltiplo de 9","<b>Verdadero</b>: $9 : 9 = 1$."]]),
 I("Contesta sin dividir:", [["¿Es 582 divisible entre 3?","$5 + 8 + 2 = 15$: <b>sí</b>."],["¿Es 703 divisible entre 9?","$7 + 0 + 3 = 10$: <b>no</b>."],["¿Es $3\\,718$ divisible entre 11?","$3 + 1 = 4$ y $7 + 8 = 15$. Resto: $15 - 4 = 11$: <b>sí</b>."]]),
 ["De estos números, ¿cuáles son divisibles entre 2 y entre 3 a la vez?$$54 \\qquad 75 \\qquad 128 \\qquad 210$$", ["Entre 2 acaban en cifra par: 54, 128 y 210.","De esos, suma de cifras múltiplo de 3: $5 + 4 = 9$ sí; $1 + 2 + 8 = 11$ no; $2 + 1 + 0 = 3$ sí.","Son el <b>54</b> y el <b>210</b>."]],
 ["¿Qué cifras puedo poner en el hueco para que 4▢2 sea divisible entre 3?", ["Sumo lo que tengo.$$4 + 2 = 6$$","6 ya es múltiplo de 3, así que la cifra tiene que ser múltiplo de 3: <b>0, 3, 6 o 9</b>."]],
 ["Una caja tiene 126 bombones. ¿Se pueden repartir en bolsas de 9 sin que sobre ninguno?", ["Suma de cifras.$$1 + 2 + 6 = 9$$","Es divisible entre 9: <b>sí</b>. Salen $126 : 9 = 14$ bolsas."]],
 ["Escribe los múltiplos de 8 que hay entre 50 y 90.", ["Busco el primero que pasa de 50.$$8 \\cdot 7 = 56$$","Sumo 8 cada vez, sin pasar de 90.$$56, 64, 72, 80, 88$$"]]]},
{t:"Números primos y factorización", d:"Descomponer un número en primos con la raya vertical.",
 f:[
 ["Primos y compuestos", "<ul><li><b>Primo</b>: tiene exactamente <b>dos</b> divisores, el 1 y él mismo.</li><li><b>Compuesto</b>: tiene más de dos.</li></ul><p>Los primeros primos:</p>$$2, 3, 5, 7, 11, 13, 17, 19, 23, 29$$<p>Para saberlo, divido entre 2, 3, 5, 7… Si ninguna división es exacta y el cociente ya es menor que el divisor, es primo.</p><p class='tc-ojo'>El 1 no es primo ni compuesto: solo tiene un divisor. El 2 es el único primo par.</p>", K.g("\\begin{array}{l}7: \\text{ solo } 1 \\text{ y } 7 \\\\ \\text{es primo} \\\\[14pt] 9: \\; 1, 3 \\text{ y } 9 \\\\ \\text{es compuesto}\\end{array}")],
 ["Descomponer en factores primos", "<p><b>Factorizar</b> es escribir el número como producto de primos.</p><ol><li>Hago una raya vertical y pongo el número a la izquierda.</li><li>Busco el primo <b>más pequeño</b> que lo divide y lo pongo a la derecha.</li><li>Escribo el resultado debajo del número.</li><li>Sigo hasta llegar a <b>1</b>.</li></ol><p>Los que se repiten van como potencia.</p>", K.g(K.raya(60) + "||60 = " + K.F(60))]],
 e:[
 ["¿Primo o compuesto?", ...I("Di si es primo o compuesto y por qué:", [["$23$","No es divisible entre 2, 3 ni 5: <b>primo</b>."],["$51$","$5 + 1 = 6$, es divisible entre 3: $51 = 3 \\cdot 17$. <b>Compuesto</b>."],["$91$","No lo es entre 2, 3 ni 5, pero $91 = 7 \\cdot 13$. <b>Compuesto</b>."]])],
 ["Factorizar", "Descompón 84 en factores primos.", K.desc(84)],
 ["Factorizar un número grande", "Descompón 360 en factores primos.", K.desc(360)],
 ["Al revés", ...I("¿Qué número es?", [["$2^3 \\cdot 5$","$2^3 \\cdot 5 = 8 \\cdot 5 = 40$"],["$2^2 \\cdot 3^2$","$2^2 \\cdot 3^2 = 4 \\cdot 9 = 36$"],["$2 \\cdot 3 \\cdot 7$","$2 \\cdot 3 \\cdot 7 = 42$"]])]],
 o:[[1],[2,3,4]],
 c:[
 ["Escribe los números primos que hay entre 30 y 50.", ["Quito los pares, los que acaban en 5 y los que suman múltiplo de 3 (33, 39).","Quedan 31, 37, 41, 43, 47 y 49. Pero $49 = 7 \\cdot 7$.","Son <b>31, 37, 41, 43 y 47</b>."]],
 I("¿Primo o compuesto?", [["$17$","<b>Primo</b>: solo tiene el 1 y el 17."],["$27$","<b>Compuesto</b>: $27 = 3 \\cdot 9$."],["$57$","<b>Compuesto</b>: $5 + 7 = 12$, y $57 = 3 \\cdot 19$."]]),
 ["Descompón 48 en factores primos.", K.desc(48)],
 ["Descompón 90 en factores primos.", K.desc(90)],
 ["Descompón 126 en factores primos.", K.desc(126)],
 I("Descompón de cabeza:", [D(20), D(27), D(50)]),
 I("¿Qué número es?", [["$2^4 \\cdot 3$","$2^4 \\cdot 3 = 16 \\cdot 3 = 48$"],["$3^2 \\cdot 11$","$3^2 \\cdot 11 = 9 \\cdot 11 = 99$"]]),
 ["Un alumno ha escrito $72 = 8 \\cdot 9$ como factorización. ¿Qué le falta?", ["El 8 y el 9 no son primos: hay que seguir descomponiendo.","Como $8 = 2^3$ y $9 = 3^2$:$$72 = 2^3 \\cdot 3^2$$"]]]},
{t:"MCD y mcm", d:"Qué factores se cogen en cada uno y con qué exponente.",
 f:[
 ["Qué son", "<ul><li><b>MCD</b>, máximo común divisor: el <b>mayor</b> de los divisores comunes.</li><li><b>mcm</b>, mínimo común múltiplo: el <b>menor</b> de los múltiplos comunes (sin contar el 0).</li></ul><p>Con 12 y 18:</p><p>Divisores comunes: 1, 2, 3 y <b>6</b>.</p><p>Múltiplos comunes: <b>36</b>, 72, 108…</p><p class='tc-ojo'>El MCD nunca es mayor que los números. El mcm nunca es menor.</p>", K.g("\\text{MCD}(12, 18) = 6||\\text{mcm}(12, 18) = 36")],
 ["Cómo se calculan", "<ol><li>Descompongo los números en factores primos.</li><li><b>MCD</b>: factores <b>comunes</b> con el <b>menor</b> exponente.</li><li><b>mcm</b>: factores <b>comunes y no comunes</b> con el <b>mayor</b> exponente.</li></ol><p>Con 12 y 18:</p>$$12 = 2^2 \\cdot 3$$$$18 = 2 \\cdot 3^2$$$$\\text{MCD} = 2 \\cdot 3 = 6$$$$\\text{mcm} = 2^2 \\cdot 3^2 = 36$$", K.gr(12, 18)],
 ["Casos que se hacen de cabeza", "<ul><li>Si un número es <b>múltiplo</b> del otro, el MCD es el pequeño y el mcm es el grande.</li></ul>$$\\text{MCD}(5, 20) = 5$$$$\\text{mcm}(5, 20) = 20$$<ul><li>Si <b>no tienen factores comunes</b> (primos entre sí), el MCD es 1 y el mcm es su producto.</li></ul>$$\\text{MCD}(8, 9) = 1$$$$\\text{mcm}(8, 9) = 72$$"]],
 e:[
 ["MCD y mcm de dos números", "Calcula el MCD y el mcm de 24 y 36.", K.ambos(24,36)],
 ["Con un factor que no se repite", "Calcula el MCD y el mcm de 20 y 45.", K.ambos(20,45)],
 ["Tres números", "Calcula el MCD y el mcm de 12, 18 y 30.", K.ambos(12,18,30)],
 ["Con listas", "Escribe los divisores de 8 y de 20, y sus primeros múltiplos. ¿Cuáles son su MCD y su mcm?", ["Divisores de 8: 1, 2, 4, 8.<br>Divisores de 20: 1, 2, 4, 5, 10, 20.","El mayor que está en las dos listas es el <b>4</b>: es el MCD.","Múltiplos de 8: 8, 16, 24, 32, 40…<br>Múltiplos de 20: 20, 40, 60…","El menor que está en las dos listas es el <b>40</b>: es el mcm."]],
 ["De cabeza", ...I("Di el MCD y el mcm sin descomponer:", [["De 6 y 18","18 es múltiplo de 6: MCD $= 6$ y mcm $= 18$."],["De 5 y 9","No tienen factores comunes: MCD $= 1$ y mcm $= 45$."],["De 10 y 30","30 es múltiplo de 10: MCD $= 10$ y mcm $= 30$."]])]],
 o:[[4],[1,2,3],[5]],
 c:[
 ["Escribe todos los números que dividen a la vez a 28 y a 42. ¿Cuál es su MCD?", ["Divisores de 28: 1, 2, 4, 7, 14 y 28.<br>Divisores de 42: 1, 2, 3, 6, 7, 14, 21 y 42.","Los comunes son <b>1, 2, 7 y 14</b>. El mayor es el MCD: <b>14</b>."]],
 ["Calcula el MCD y el mcm de 16 y 24.", K.ambos(16,24)],
 ["Calcula el MCD y el mcm de 30 y 45.", K.ambos(30,45)],
 I("Hazlos de cabeza:", [["MCD y mcm de 6 y 24","24 es múltiplo de 6: MCD $= 6$ y mcm $= 24$."],["MCD y mcm de 7 y 10","No tienen factores comunes: MCD $= 1$ y mcm $= 70$."]]),
 ["Calcula el MCD de 60 y 84.", K.mcd(60,84)],
 ["Calcula el mcm de 15 y 25.", K.mcm(15,25)],
 ["Calcula el mcm de 4, 6 y 10.", K.mcm(4,6,10)],
 ["Si $a = 2^3 \\cdot 5$ y $b = 2 \\cdot 5^2$, ¿cuáles son su MCD y su mcm?", ["Ya están descompuestos. MCD: comunes con el menor exponente.$$2 \\cdot 5 = 10$$","mcm: comunes y no comunes con el mayor exponente.$$2^3 \\cdot 5^2 = 8 \\cdot 25 = 200$$"]]]},
{t:"Problemas de MCD y mcm", d:"Cómo saber cuál de los dos hay que calcular.",
 f:[
 ["¿MCD o mcm?", "<ul><li><b>MCD</b>: hay que <b>repartir, cortar o agrupar</b> varias cantidades en partes iguales <b>lo más grandes posible</b> y sin que sobre nada.</li><li><b>mcm</b>: varias cosas <b>se repiten</b> y pregunto cuándo <b>vuelven a coincidir</b>.</li></ul><p>Descompongo los números, lo calculo y contesto con una frase y sus unidades.</p><p class='tc-ojo'>Truco: el MCD es más pequeño que los datos (trozos) y el mcm es más grande (tiempo que pasa). Mira qué respuesta tiene sentido.</p>", K.g("\\begin{array}{l}\\text{Cortar cintas} \\\\ \\text{de 24 m y 36 m} \\\\ \\text{en trozos iguales: MCD} \\\\[14pt] \\text{Autobuses cada 12 min} \\\\ \\text{y cada 18 min: mcm}\\end{array}")]],
 e:[
 ["Cortar en trozos iguales", "Tengo una cuerda de 24 m y otra de 36 m. Quiero cortarlas en trozos iguales, lo más largos posible, sin que sobre nada. ¿Cuánto mide cada trozo? ¿Cuántos salen?", ["Trozos iguales y lo más largos posible: <b>MCD</b>.", ...K.mcd(24,36), "Cada trozo mide <b>12 m</b>. Salen:$$24 : 12 = 2$$$$36 : 12 = 3$$En total, <b>5 trozos</b>."]],
 ["Volver a coincidir", "Un autobús pasa cada 12 minutos y otro cada 18. Acaban de pasar los dos a las 9:00. ¿A qué hora vuelven a coincidir?", ["Se repiten y pregunto cuándo coinciden: <b>mcm</b>.", ...K.mcm(12,18), "Coinciden cada 36 minutos: a las <b>9:36</b>."]],
 ["Paquetes", "Hay 40 bolígrafos y 60 lápices. Se quieren hacer lotes iguales, el mayor número posible, sin que sobre nada. ¿Cuántos lotes salen y qué lleva cada uno?", ["Repartir en partes iguales, las máximas: <b>MCD</b>.", ...K.mcd(40,60), "Salen <b>20 lotes</b>. Cada uno lleva:$$40 : 20 = 2 \\text{ bolígrafos}$$$$60 : 20 = 3 \\text{ lápices}$$"]]],
 o:[[1,2,3]],
 c:[
 ["Ana va a la piscina cada 4 días y Luis cada 6. Hoy han coincidido. ¿Dentro de cuántos días vuelven a coincidir?", ["Coincidir: <b>mcm</b>.", ...K.mcm(4,6), "Dentro de <b>12 días</b>."]],
 ["Con 18 rosas y 30 claveles se hacen ramos iguales, el mayor número posible, sin que sobre ninguna flor. ¿Cuántos ramos salen?", ["Repartir en partes iguales: <b>MCD</b>.", ...K.mcd(18,30), "Salen <b>6 ramos</b>, cada uno con 3 rosas y 5 claveles."]],
 ["Un faro se enciende cada 15 segundos y otro cada 20. Acaban de encenderse a la vez. ¿Cuánto tardan en volver a hacerlo?", ["Coincidir: <b>mcm</b>.", ...K.mcm(15,20), "Tardan <b>60 segundos</b>, 1 minuto."]],
 ["Una pared mide 240 cm de ancho y 180 cm de alto. Se cubre con azulejos cuadrados iguales, lo más grandes posible y sin cortar ninguno. ¿Cuánto mide el lado?", ["Partes iguales lo más grandes posible: <b>MCD</b>.", ...K.mcd(240,180), "El lado mide <b>60 cm</b>."]],
 I("¿MCD o mcm? No hace falta calcularlo.", [["Dos alarmas que suenan cada 10 y cada 25 minutos: ¿cuándo suenan juntas?","Coincidir: <b>mcm</b>."],["Cortar dos listones en trozos iguales lo más largos posible.","Partes iguales: <b>MCD</b>."]]),
 ["Las salchichas vienen en paquetes de 6 y los panes en bolsas de 8. ¿Cuántas salchichas, como mínimo, hay que comprar para que haya las mismas que panes?", ["Busco una cantidad que sea múltiplo de 6 y de 8, la menor: <b>mcm</b>.", ...K.mcm(6,8), "Hay que comprar <b>24 salchichas</b>: 4 paquetes, y 3 bolsas de panes."]],
 ["Tengo 32 cromos de fútbol y 48 de baloncesto. Quiero montones iguales, todos con cromos del mismo deporte y lo más grandes posible. ¿Cuántos cromos tiene cada montón?", ["Partes iguales lo más grandes posible: <b>MCD</b>.", ...K.mcd(32,48), "Cada montón tiene <b>16 cromos</b>: 2 montones de fútbol y 3 de baloncesto."]],
 ["Tres amigas van al mismo gimnasio cada 2, 3 y 4 días. Hoy han ido las tres. ¿Cuándo vuelven a coincidir?", ["Coincidir: <b>mcm</b>.", ...K.mcm(2,3,4), "Dentro de <b>12 días</b>."]]]}
]);
})();
window.TEMA.num = 1;   /* número del tema en el curso */
