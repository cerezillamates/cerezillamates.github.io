/* 2.º ESO · Azar y probabilidad */
(function(){
var I = K.it, q = K.sim, F = (a, b) => K.fr(a, b);
function lap(f, p, extra){ return "$P = " + K.sim(f, p) + "$" + (extra || ""); }
K.tema("2.º ESO", "2eso.html", "Azar y probabilidad", "", [
{t:"Experimentos y sucesos", d:"El espacio muestral y los sucesos seguro, imposible y contrario.",
 f:[
 ["Experimento aleatorio", "<p>Un experimento es <b>aleatorio</b> si no se sabe qué va a salir, aunque se repita en las mismas condiciones: lanzar un dado, sacar una carta.</p><p>Es <b>determinista</b> si se sabe el resultado: soltar una piedra y ver si cae.</p><p>El <b>espacio muestral</b>, $E$, es el conjunto de <b>todos</b> los resultados posibles. Al lanzar un dado:</p>$$E = \\{1, 2, 3, 4, 5, 6\\}$$", G.ruleta([["1","rojo"],["2","azul"],["3","verde"],["4","rojo"],["5","azul"],["6","verde"]])],
 ["Sucesos", "<p>Un <b>suceso</b> es un conjunto de resultados. Con un dado:</p>$$\\text{«Salir par»} = \\{2, 4, 6\\}$$<ul><li><b>Seguro</b>: ocurre siempre. «Salir menos de 7».</li><li><b>Imposible</b>: no ocurre nunca. «Salir 8».</li><li><b>Contrario</b> de $A$, escrito $\\overline{A}$: ocurre cuando <b>no</b> ocurre $A$.</li></ul>$$A = \\{1, 2\\} \\qquad \\overline{A} = \\{3, 4, 5, 6\\}$$<p class='tc-ojo'>El contrario de «salir más de 4» no es «salir menos de 4»: también cuenta el 4.</p>"]],
 e:[
 ["Espacio muestral", ...I("Escribe el espacio muestral:", [["Lanzar una moneda","$E = \\{\\text{cara}, \\text{cruz}\\}$"],["Sacar una bola de una bolsa con bolas rojas, azules y verdes y mirar el color","$E = \\{\\text{roja}, \\text{azul}, \\text{verde}\\}$"],["Lanzar dos monedas distintas (C cara, X cruz)","$E = \\{CC, CX, XC, XX\\}$"]])],
 ["Sucesos", ...I("Se saca una bola de una urna con bolas numeradas del 1 al 10. Escribe el suceso:", [["Múltiplo de 3","$\\{3, 6, 9\\}$"],["Primo","$\\{2, 3, 5, 7\\}$. El 1 no es primo."],["El contrario de «mayor que 6»","$\\{1, 2, 3, 4, 5, 6\\}$"]])]],
 o:[[1],[2]],
 c:[
 I("¿Es aleatorio?", [["Lanzar una chincheta y ver cómo cae.","<b>Sí</b>."],["Calentar agua a 100 °C al nivel del mar y ver si hierve.","<b>No</b>: se sabe el resultado."],["Que toque tu número en una rifa.","<b>Sí</b>."]]),
 ["Se gira una ruleta con las letras A, B, C, D y E. Escribe el espacio muestral y el suceso «salir vocal».", ["$$E = \\{A, B, C, D, E\\}$$","$$\\text{«Vocal»} = \\{A, E\\}$$"]],
 I("Con un dado, ¿seguro, posible o imposible?", [["Salir un número positivo","<b>Seguro</b>."],["Salir un múltiplo de 5","<b>Posible</b>: el 5."],["Salir 0","<b>Imposible</b>."]]),
 I("Se lanza un dado. Escribe el suceso contrario:", [["$A = \\{1, 3, 5\\}$","$\\overline{A} = \\{2, 4, 6\\}$"],["«Salir como mucho 2»","$\\{3, 4, 5, 6\\}$, «salir más de 2»"]]),
 ["En una bolsa hay papeles con las letras de la palabra MARTES. ¿Cuántos resultados hay? Escribe el suceso «salir consonante».", ["Seis letras distintas: 6 resultados.","$$\\{M, R, T, S\\}$$"]],
 ["Se lanzan una moneda y un dado. ¿Cuántos resultados tiene el espacio muestral?", ["Con cara, 6 resultados; con cruz, otros 6.$$2 \\cdot 6 = 12$$"]],
 ["Escribe el espacio muestral de las parejas mixtas que se pueden formar con Ana y Eva, y con Luis, Juan y Hugo.", ["Con Ana: Ana-Luis, Ana-Juan, Ana-Hugo.","Con Eva: Eva-Luis, Eva-Juan, Eva-Hugo.$$2 \\cdot 3 = 6 \\text{ parejas}$$"]],
 I("¿Verdadero o falso?", [["Un suceso y su contrario pueden ocurrir a la vez.","<b>Falso</b>."],["El contrario del suceso seguro es el imposible.","<b>Verdadero</b>."],["Al lanzar un dado, el contrario de «salir 6» es «salir 1».","<b>Falso</b>: es «no salir 6», $\\{1, 2, 3, 4, 5\\}$."]])]},
{t:"La regla de Laplace", d:"Casos favorables entre casos posibles, y la probabilidad con frecuencias.",
 f:[
 ["La regla", "<p>Si todos los resultados son <b>igual de probables</b>:</p>$$P(A) = \\dfrac{\\text{casos favorables}}{\\text{casos posibles}}$$<p>Sacar una bola azul de esta urna: hay 5 azules y 8 bolas.</p>$$P(\\text{azul}) = \\dfrac{5}{8} = 0,625$$<p>También se da en porcentaje: 62,5 %.</p><p class='tc-ojo'>Los «casos» son las bolas, no los colores.</p>", G.urna([["rojo",3],["azul",5]])],
 ["Entre 0 y 1", "<ul><li>Suceso <b>imposible</b>: $P = 0$</li><li>Suceso <b>seguro</b>: $P = 1$</li><li>Los demás, entre 0 y 1. Cuanto más cerca de 1, más probable.</li></ul><p>Un suceso y su <b>contrario</b> suman 1:</p>$$P(\\overline{A}) = 1 - P(A)$$<p>Si la probabilidad de que llueva es 0,3, la de que no llueva es:</p>$$1 - 0,3 = 0,7$$", K.recta(0,1,4,[[0,"0"],[.5,"1/2"],[1,"1"]])],
 ["Frecuencia y probabilidad", "<p>Si los resultados <b>no</b> son igual de probables (una chincheta, un dado trucado), no vale Laplace. Se repite muchas veces y se mira la <b>frecuencia relativa</b>:</p>$$f_r = \\dfrac{\\text{veces que ocurre}}{\\text{veces que se repite}}$$<p>Una chincheta cae de punta 620 veces de 1 000:</p>$$P(\\text{punta}) \\approx \\dfrac{620}{1000} = 0,62$$<p>Cuantas más veces se repite, la frecuencia relativa <b>tiende</b> a acercarse a la probabilidad.</p>"]],
 e:[
 ["Un dado", ...I("Se lanza un dado. Halla la probabilidad de:", [["salir par","Favorables: 2, 4 y 6. " + lap(3,6)],["salir más de 4","Favorables: 5 y 6. " + lap(2,6)],["salir múltiplo de 7","Ninguno. $P = 0$"]])],
 ["Una baraja", ...I("Se saca una carta de una baraja española de 40 cartas. Halla la probabilidad de que sea:", [["un as","Hay 4 ases. " + lap(4,40)],["de copas","Hay 10 copas. " + lap(10,40)],["una figura (sota, caballo o rey)","Hay $3 \\cdot 4 = 12$. " + lap(12,40)]])],
 ["El contrario", "En una rifa se han vendido 200 papeletas y tengo 5. El único premio se sortea entre las vendidas. ¿Qué probabilidad tengo de ganarlo? ¿Y de no ganarlo?", ["$$P(\\text{ganar}) = \\dfrac{5}{200} = \\dfrac{1}{40} = 0,025$$","$$P(\\text{no ganar}) = 1 - 0,025 = 0,975$$"]],
 ["Con frecuencias", "Un dado trucado se lanza 500 veces y sale 6 en 140. ¿Qué probabilidad le damos al 6? Si se lanza 50 veces más, ¿cuántos seises se esperan?", ["$$P(6) \\approx \\dfrac{140}{500} = 0,28$$","$$50 \\cdot 0,28 = 14$$Se esperan unos <b>14</b>. No tiene por qué ser ese número exacto."]]],
 o:[[1,2],[3],[4]],
 c:[
 ["¿Qué probabilidad hay de sacar cada color de esta urna?", ["Hay 10 bolas.$$P(\\text{roja}) = \\dfrac{2}{10} = \\dfrac{1}{5}$$$$P(\\text{azul}) = \\dfrac{5}{10} = \\dfrac{1}{2}$$$$P(\\text{verde}) = \\dfrac{3}{10}$$","Compruebo que suman 1.$$\\dfrac{2}{10} + \\dfrac{5}{10} + \\dfrac{3}{10} = \\dfrac{10}{10} = 1$$"], G.urna([["rojo",2],["azul",5],["verde",3]])],
 I("Se elige al azar un número del 1 al 20. Halla la probabilidad de que sea:", [["múltiplo de 5","5, 10, 15 y 20. " + lap(4,20)],["primo","2, 3, 5, 7, 11, 13, 17 y 19. " + lap(8,20)],["menor que 1","Ninguno. $P = 0$"]]),
 ["Se elige una letra al azar de la palabra PROBABILIDAD. ¿Qué probabilidad hay de que sea vocal?", ["Tiene 12 letras. Vocales: O, A, I, I, A. Son 5.","$$P = \\dfrac{5}{12}$$"]],
 ["La probabilidad de que un autobús llegue tarde es 0,15. ¿Cuál es la de que no llegue tarde? Exprésala en porcentaje.", ["$$1 - 0,15 = 0,85$$No llega tarde el <b>85 %</b> de las veces."]],
 ["Esta ruleta tiene 8 sectores iguales. ¿Qué es más probable, que salga rojo o que salga un número mayor que 5?", ["Rojos: 1, 4 y 7.$$P(\\text{rojo}) = \\dfrac{3}{8}$$","Mayores que 5: 6, 7 y 8.$$P = \\dfrac{3}{8}$$Son <b>igual de probables</b>."], G.ruleta([["1","rojo"],["2","azul"],["3","verde"],["4","rojo"],["5","azul"],["6","verde"],["7","rojo"],["8","azul"]])],
 ["Se elige al azar a una persona de una clase:" + TABLA([["","Chicas","Chicos"],["Con gafas",6,4],["Sin gafas",8,7]]) + "¿Qué probabilidad hay de que lleve gafas? ¿Y de que sea una chica con gafas?", ["En total:$$6 + 4 + 8 + 7 = 25$$","Con gafas hay $6 + 4 = 10$.$$P = \\dfrac{10}{25} = \\dfrac{2}{5}$$","Chicas con gafas hay 6.$$P = \\dfrac{6}{25}$$"]],
 ["Una fábrica revisa 800 bombillas y encuentra 12 defectuosas. ¿Qué probabilidad le damos a que una bombilla sea defectuosa? ¿Cuántas se esperan en 5 000?", ["$$\\dfrac{12}{800} = 0,015$$","$$5000 \\cdot 0,015 = 75$$Se esperan unas <b>75</b>."]],
 ["En una urna hay 6 bolas rojas y algunas azules. La probabilidad de sacar roja es $\\dfrac{2}{5}$. ¿Cuántas bolas azules hay?", ["Las 6 rojas son $\\dfrac{2}{5}$ del total.$$6 : 2 = 3 \\qquad 3 \\cdot 5 = 15 \\text{ bolas}$$","$$15 - 6 = 9$$Hay <b>9 bolas azules</b>."]]]},
{t:"Dos experimentos a la vez", d:"Tablas y diagramas de árbol para contar todos los casos.",
 f:[
 ["Tabla de doble entrada", "<p>Con <b>dos dados</b> hay $6 \\cdot 6 = 36$ resultados, todos igual de probables. La tabla da la <b>suma</b>:</p>" + G.dados() + "<p>La suma 7 sale en 6 casillas:</p>$$P(\\text{suma } 7) = \\dfrac{6}{36} = \\dfrac{1}{6}$$<p class='tc-ojo'>Las sumas no son igual de probables: el 2 sale en una casilla y el 7 en seis.</p>"],
 ["Diagrama de árbol", "<p>Cada resultado es un <b>camino</b> de izquierda a derecha.</p><p>Al lanzar tres monedas hay $2 \\cdot 2 \\cdot 2 = 8$ caminos, todos igual de probables.</p><p>Exactamente dos caras: CCX, CXC y XCC.</p>$$P = \\dfrac{3}{8}$$", G.arbol([["C","",[["C","",[["C",""],["X",""]]],["X","",[["C",""],["X",""]]]]],["X","",[["C","",[["C",""],["X",""]]],["X","",[["C",""],["X",""]]]]]])],
 ["«Al menos uno»", "<p>Es más corto por el <b>contrario</b>.</p><p>Al lanzar tres monedas, el contrario de «al menos una cara» es «ninguna cara», XXX:</p>$$P(\\text{ninguna}) = \\dfrac{1}{8}$$$$P(\\text{al menos una}) = 1 - \\dfrac{1}{8} = \\dfrac{7}{8}$$"]],
 e:[
 ["Dos dados", ...I("Se lanzan dos dados. Halla la probabilidad de que:", [["la suma sea 10","4+6, 5+5 y 6+4. " + lap(3,36)],["salga el mismo número en los dos","Las 6 de la diagonal. " + lap(6,36)],["la suma sea mayor que 9","Suma 10: 3 casos; 11: 2; 12: 1. " + lap(6,36)]])],
 ["Árbol", "Un menú tiene 2 primeros, 3 segundos y 2 postres. ¿Cuántos menús distintos hay? Si se elige uno al azar, ¿qué probabilidad hay de que lleve un primero concreto y un postre concreto?", ["$$2 \\cdot 3 \\cdot 2 = 12 \\text{ menús}$$","Fijados el primero y el postre, solo cambia el segundo: 3 menús.$$P = \\dfrac{3}{12} = \\dfrac{1}{4}$$"]],
 ["Al menos uno", "Se lanzan dos dados. ¿Qué probabilidad hay de sacar al menos un 6?", ["Contrario: ningún 6. Son $5 \\cdot 5 = 25$ casillas de 36.$$P(\\text{ninguno}) = \\dfrac{25}{36}$$","$$1 - \\dfrac{25}{36} = \\dfrac{11}{36}$$"]]],
 o:[[1],[2],[3]],
 c:[
 I("Se lanzan dos monedas. Halla la probabilidad de:", [["dos caras","CC, uno de cuatro. " + lap(1,4)],["una cara y una cruz","CX y XC. " + lap(2,4)]]),
 I("Se lanzan dos dados. Halla la probabilidad de que la suma sea:", [["4","1+3, 2+2 y 3+1. " + lap(3,36)],["menor que 4","Suma 2: 1 caso; suma 3: 2 casos. " + lap(3,36)],["12","Solo 6+6. " + lap(1,36)]]),
 ["Se lanzan un dado y una moneda. ¿Qué probabilidad hay de que salga cara y un número par?", ["Hay $6 \\cdot 2 = 12$ resultados.","Favorables: 2, 4 y 6 con cara.$$P = \\dfrac{3}{12} = \\dfrac{1}{4}$$"]],
 ["Se lanzan dos dados y se multiplican los números. ¿Qué probabilidad hay de que el producto sea 12?", ["2·6, 3·4, 4·3 y 6·2.$$P = \\dfrac{4}{36} = \\dfrac{1}{9}$$"]],
 ["Una familia tiene tres hijos. Si chico y chica son igual de probables, ¿qué probabilidad hay de que los tres sean chicas?", ["$2 \\cdot 2 \\cdot 2 = 8$ casos y solo uno favorable.$$P = \\dfrac{1}{8}$$"]],
 ["Con las cifras 1, 2 y 3, sin repetir, se forman números de tres cifras. Se elige uno al azar. ¿Qué probabilidad hay de que sea par?", ["$$123, 132, 213, 231, 312, 321$$Son 6.","Pares: 132 y 312.$$P = \\dfrac{2}{6} = \\dfrac{1}{3}$$"]],
 ["Se lanzan cuatro monedas. ¿Qué probabilidad hay de sacar al menos una cruz?", ["Hay $2^4 = 16$ resultados. Contrario: cuatro caras, 1 caso.","$$1 - \\dfrac{1}{16} = \\dfrac{15}{16}$$"]],
 ["Ana y Leo lanzan dos dados. Gana Ana si la suma es par y Leo si es impar. ¿Es un juego justo?", ["Suma par: los dos pares ($3 \\cdot 3 = 9$) o los dos impares (9).$$P(\\text{par}) = \\dfrac{18}{36} = \\dfrac{1}{2}$$","Los dos tienen la misma probabilidad: <b>sí</b>."]]]}
]);
TEMA.num = 13;
})();
