/* 3.º ESO · Sucesiones y progresiones. Las soluciones repetidas las hacen ari(), sa() y geo() */
(function(){
var I = K.it, m = K.mil;
function pm(n){ return n < 0 ? "(" + m(n) + ")" : m(n); }
function lin(d, c){ return (d === 1 ? "" : d === -1 ? "-" : m(d)) + "n" + (c > 0 ? " + " + m(c) : c < 0 ? " - " + m(-c) : ""); }
/* término general de una aritmética */
function ari(a, d){ return "$$a_n = " + m(a) + " + (n - 1) \\cdot " + pm(d) + "$$$$a_n = " + lin(d, a - d) + "$$"; }
/* suma de los n primeros de una aritmética */
function sa(a, d, n){ var z = a + (n - 1) * d, S = (a + z) * n / 2; return ["Busco el último término.$$a_{" + n + "} = " + m(a) + " + " + (n - 1) + " \\cdot " + pm(d) + " = " + m(z) + "$$", "Aplico la fórmula de la suma.$$S_{" + n + "} = \\dfrac{\\left(" + m(a) + (z < 0 ? " - " + m(-z) : " + " + m(z)) + "\\right) \\cdot " + n + "}{2} = " + m(S) + "$$"]; }
function gn(a, r){ return "$$a_n = " + m(a) + " \\cdot " + pm(r) + "^{n-1}$$"; }
var gr = {x:[0,6,1],y:[0,18,3],xl:"Lugar que ocupa, n",yl:"Término",e:[["p",1,5,"5",{d:"no"}],["p",2,8,"8",{d:"no"}],["p",3,11,"11",{d:"no"}],["p",4,14,"14",{d:"no"}],["p",5,17,"17",{d:"no"}]]};
K.tema("3.º ESO", "3eso.html", "Sucesiones", "Listas de números que siguen una regla: el término general, las progresiones aritméticas y su suma, y las geométricas.", [
{t:"Sucesiones y término general", d:"Encontrar la regla, usar la fórmula y saber si un número está en la sucesión.",
 f:[
 ["Qué es una sucesión", "<p>Una <b>sucesión</b> es una lista ordenada de números. Cada número es un <b>término</b>, y el subíndice dice el <b>lugar</b> que ocupa.</p>$$5, 8, 11, 14, 17\\ldots$$$$a_1 = 5 \\qquad a_2 = 8 \\qquad a_3 = 11$$<p>Puede ser <b>finita</b> (se acaba) o <b>infinita</b>.</p><p class='tc-ojo'>$a_4 = 14$ significa «el cuarto término vale 14». El 4 es el lugar; el 14, el valor.</p>", gr],
 ["El término general", "<p>Es la <b>fórmula</b> que da cualquier término si sé su lugar $n$.</p>$$a_n = 3n + 2$$<p>Para el término 20, pongo $n = 20$:</p>$$a_{20} = 3 \\cdot 20 + 2 = 62$$<p>¿Está el 50? Igualo y resuelvo: $n$ tiene que salir <b>natural</b>.</p>$$3n + 2 = 50$$$$3n = 48$$$$n = 16$$<p>Sí, es el término 16.</p>"],
 ["Encontrar la regla", "<ul><li>Si <b>sube siempre lo mismo</b>, por ejemplo de 3 en 3, la fórmula lleva $3n$. Ajusto con el primer término.</li><li>Si salen <b>cuadrados</b> 1, 4, 9, 16: la fórmula es $n^2$.</li><li>Si es una fracción, busco la regla de arriba y la de abajo por separado.</li><li>Si los signos se alternan, hay un $(-1)^n$.</li></ul><p><b>Ley de recurrencia</b>: cada término se calcula con los anteriores. En la de Fibonacci sumo los dos anteriores:</p>$$1, 1, 2, 3, 5, 8, 13\\ldots$$$$a_n = a_{n-1} + a_{n-2}$$"]],
 e:[
 ["Calcular términos", ...I("Escribe los tres primeros términos y el décimo:", [["$a_n = 4n - 1$","$a_1 = 3$, $a_2 = 7$, $a_3 = 11$ y $a_{10} = 4 \\cdot 10 - 1 = 39$"],["$b_n = n^2 + 2$","$b_1 = 3$, $b_2 = 6$, $b_3 = 11$ y $b_{10} = 10^2 + 2 = 102$"]])],
 ["Encontrar el término general", ...I("Encuentra el término general:", [["$6, 11, 16, 21\\ldots$","Sube de 5 en 5: $5n$. Con $n = 1$ daría 5 y hay 6, sumo 1: $a_n = 5n + 1$"],["$\\dfrac{1}{2}, \\dfrac{2}{3}, \\dfrac{3}{4}, \\dfrac{4}{5}\\ldots$","Arriba $n$ y abajo $n + 1$: $a_n = \\dfrac{n}{n + 1}$"],["$2, 5, 10, 17\\ldots$","Son los cuadrados más 1: $a_n = n^2 + 1$"]])],
 ["¿Está en la sucesión?", "En la sucesión $a_n = 7n - 3$, ¿están el 60 y el 150?", ["Con el 60:$$7n - 3 = 60$$$$7n = 63$$$$n = 9$$Sale natural: <b>sí</b>, es el noveno término.","Con el 150:$$7n - 3 = 150$$$$7n = 153$$$$n = 21,86\\ldots$$No sale natural: <b>no está</b>."]],
 ["Figuras", "Observa las figuras. ¿Cuántos puntos tiene la figura 4? ¿Y la figura 20?", ["Cuento.$$3, 5, 7\\ldots$$Aumenta 2 cada vez: la cuarta tiene <b>9 puntos</b>.","La fórmula lleva $2n$. Con $n = 1$ daría 2 y hay 3: sumo 1.$$a_n = 2n + 1$$","$$a_{20} = 2 \\cdot 20 + 1 = 41 \\text{ puntos}$$"], K.puntos([[1,2],[1,1,3],[1,1,1,4]])],
 ["Seguir la sucesión", "En la sucesión $3, 7, 11, 15\\ldots$ ¿cuánto valen $a_1$ y $a_3$? ¿Qué lugar ocupa el 15? Escribe $a_5$ y $a_6$.", ["El primero y el tercero.$$a_1 = 3 \\qquad a_3 = 11$$","El 15 está en el cuarto lugar: $a_4 = 15$.","Suma 4 cada vez.$$a_5 = 19 \\qquad a_6 = 23$$"]]],
 o:[[5],[1,3],[2,4]],
 c:[
 I("Escribe los dos términos siguientes:", [["$4, 9, 14, 19\\ldots$","Suma 5: <b>24 y 29</b>"],["$1, 3, 9, 27\\ldots$","Multiplica por 3: <b>81 y 243</b>"],["$1, 4, 9, 16\\ldots$","Cuadrados: <b>25 y 36</b>"]]),
 I("Escribe los cuatro primeros términos:", [["$a_n = 2n + 5$","$7, 9, 11, 13$"],["$b_n = 10 - 3n$","$7, 4, 1, -2$"]]),
 I("Calcula el término que se pide:", [["$a_n = n^2 - n$, el $a_6$","$a_6 = 6^2 - 6 = 30$"],["$b_n = \\dfrac{n + 1}{2n}$, el $b_5$","$b_5 = \\dfrac{6}{10} = \\dfrac{3}{5}$"]]),
 I("Encuentra el término general:", [["$3, 6, 9, 12\\ldots$","$a_n = 3n$"],["$1, 5, 9, 13\\ldots$","Sube de 4 en 4 y empieza en 1: $a_n = 4n - 3$"]]),
 I("Encuentra el término general:", [["$1, \\dfrac{1}{2}, \\dfrac{1}{3}, \\dfrac{1}{4}\\ldots$","$a_n = \\dfrac{1}{n}$"],["$1, 8, 27, 64\\ldots$","Son los cubos: $a_n = n^3$"],["$-1, 2, -3, 4\\ldots$","Sin signos es $n$, y los impares son negativos: $a_n = (-1)^n \\cdot n$"]]),
 ["¿Es 100 un término de la sucesión $a_n = 6n + 4$? ¿Qué lugar ocupa?", ["$$6n + 4 = 100$$$$6n = 96$$$$n = 16$$Sí, ocupa el lugar <b>16</b>."]],
 ["Una sucesión empieza por $a_1 = 2$ y $a_2 = 3$, y cada término es la suma de los dos anteriores. Escribe los seis primeros.", ["$$2, 3, 5, 8, 13, 21$$"]],
 ["¿Cuántos puntos tendrá la figura 5? ¿Y la 10?", ["Son cuadrados: 1, 4 y 9 puntos.$$a_n = n^2$$","$$a_5 = 25 \\qquad a_{10} = 100$$"], K.puntos([[1],[2,2],[3,3,3]])]]},
{t:"Progresiones aritméticas", d:"Se suma siempre el mismo número: la diferencia.",
 f:[
 ["Qué es", "<p>Cada término se obtiene <b>sumando</b> al anterior un número fijo, la <b>diferencia</b> $d$.</p>$$5, 8, 11, 14, 17\\ldots$$$$d = 8 - 5 = 3$$<p>La diferencia es un término menos el <b>anterior</b>. Puede ser negativa:</p>$$20, 16, 12, 8\\ldots$$$$d = 16 - 20 = -4$$<p>En la gráfica, los puntos están <b>en línea recta</b>.</p>", gr],
 ["El término general", "$$a_n = a_1 + (n - 1) \\cdot d$$<p>Para llegar al término $n$ desde el primero sumo $d$ un total de $n - 1$ veces.</p><p>Con 5, 8, 11…:</p>$$a_n = 5 + (n - 1) \\cdot 3$$$$a_n = 5 + 3n - 3 = 3n + 2$$<p>Si conozco <b>otro</b> término $a_k$ en lugar del primero:</p>$$a_n = a_k + (n - k) \\cdot d$$<p class='tc-ojo'>Comprueba siempre con $n = 1$ y $n = 2$.</p>"]],
 e:[
 ["Término general", "En la progresión $7, 12, 17, 22\\ldots$ encuentra el término general y el término 40.", ["Diferencia.$$d = 12 - 7 = 5$$","Término general." + ari(7,5), "$$a_{40} = 5 \\cdot 40 + 2 = 202$$"]],
 ["Conociendo dos términos", "En una progresión aritmética, $a_4 = 19$ y $a_{10} = 43$. Halla $d$, $a_1$ y el término general.", ["Del 4.º al 10.º hay 6 saltos.$$43 = 19 + 6d$$$$6d = 24$$$$d = 4$$","Vuelvo atrás 3 saltos.$$a_1 = 19 - 3 \\cdot 4 = 7$$","Término general." + ari(7,4)]],
 ["¿Qué lugar ocupa?", "En la progresión $50, 47, 44\\ldots$ ¿qué lugar ocupa el 2?", ["$$d = 47 - 50 = -3$$","Término general." + ari(50,-3), "Igualo a 2.$$-3n + 53 = 2$$$$-3n = -51$$$$n = 17$$Es el término <b>17</b>."]],
 ["La diferencia", ...I("Di si es una progresión aritmética. Si lo es, da $d$ y el término siguiente:", [["$2, 9, 16, 23\\ldots$","<b>Sí</b>: $d = 9 - 2 = 7$. Sigue el 30."],["$12, 7, 2, -3\\ldots$","<b>Sí</b>: $d = 7 - 12 = -5$. Sigue el $-8$."],["$1, 2, 4, 7\\ldots$","<b>No</b>: suma 1, después 2 y después 3."]])]],
 o:[[4],[1,2,3]],
 c:[
 I("¿Es aritmética? Si lo es, da la diferencia.", [["$3, 10, 17, 24\\ldots$","<b>Sí</b>, $d = 7$."],["$2, 4, 8, 16\\ldots$","<b>No</b>: suma 2 y después 4."],["$9, 5, 1, -3\\ldots$","<b>Sí</b>, $d = -4$."]]),
 ["Encuentra el término general de $4, 13, 22, 31\\ldots$", ["$$d = 13 - 4 = 9$$", ari(4,9)]],
 ["Encuentra el término general de $15, 9, 3, -3\\ldots$ y calcula $a_{12}$.", ["$$d = 9 - 15 = -6$$", ari(15,-6), "$$a_{12} = -6 \\cdot 12 + 21 = -51$$"]],
 ["En una progresión aritmética, $a_1 = 8$ y $d = 2,5$. Calcula $a_{21}$.", ["$$a_{21} = 8 + 20 \\cdot 2,5 = 58$$"]],
 ["En una progresión aritmética, $a_3 = 11$ y $a_8 = 36$. Calcula $d$ y $a_1$.", ["5 saltos.$$36 = 11 + 5d$$$$d = 25 : 5 = 5$$","$$a_1 = 11 - 2 \\cdot 5 = 1$$"]],
 ["En la progresión $6, 14, 22\\ldots$ ¿qué lugar ocupa el 158?", ["$$d = 8$$" + ari(6,8), "$$8n - 2 = 158$$$$8n = 160$$$$n = 20$$Ocupa el lugar <b>20</b>."]],
 ["Coloca tres números entre 5 y 29 para que los cinco formen una progresión aritmética.", ["El 29 es $a_5$: hay 4 saltos.$$29 = 5 + 4d$$$$d = 24 : 4 = 6$$","$$5, 11, 17, 23, 29$$"]],
 ["Un taxi cobra 3 € al subir y 2 € por cada kilómetro. Escribe lo que cuesta un viaje de 1, 2, 3 y 4 km y la fórmula para $n$ km.", ["$$5, 7, 9, 11$$","Es aritmética, con $d = 2$.$$a_n = 2n + 3$$"]]]},
{t:"Suma de una progresión aritmética", d:"Sumar muchos términos sin escribirlos todos.",
 f:[
 ["La idea de Gauss", "<p>Para sumar $1 + 2 + 3 + \\ldots + 100$, junto el primero con el último, el segundo con el penúltimo…</p>$$1 + 100 = 101$$$$2 + 99 = 101$$$$3 + 98 = 101$$<p>Todas las parejas suman lo mismo, y hay 50 parejas:</p>$$50 \\cdot 101 = 5\\,050$$", K.puntos([[1,2,3,4,5]])],
 ["La fórmula", "$$S_n = \\dfrac{(a_1 + a_n) \\cdot n}{2}$$<p>Necesito tres datos: el <b>primero</b>, el <b>último</b> y <b>cuántos</b> hay.</p><p>Los 10 primeros de 5, 8, 11…:</p>$$a_{10} = 5 + 9 \\cdot 3 = 32$$$$S_{10} = \\dfrac{(5 + 32) \\cdot 10}{2} = 185$$<p class='tc-ojo'>Si no conozco el último, lo calculo antes con el término general.</p>"]],
 e:[
 ["Sumar los primeros términos", "Suma los 20 primeros términos de $3, 7, 11, 15\\ldots$", ["$$d = 7 - 3 = 4$$", ...sa(3,4,20)]],
 ["Sumar entre dos números", "Suma todos los múltiplos de 6 que hay entre 1 y 200.", ["Son 6, 12, 18… hasta 198. Es aritmética, con $d = 6$.","¿Cuántos hay?$$6n = 198$$$$n = 33$$","$$S_{33} = \\dfrac{(6 + 198) \\cdot 33}{2} = 3\\,366$$"]],
 ["Problema", "Un teatro tiene 18 filas. En la primera hay 16 butacas y en cada fila hay 2 más que en la anterior. ¿Cuántas butacas hay en total?", ["Es aritmética: $a_1 = 16$ y $d = 2$.", ...sa(16,2,18), "Hay <b>594 butacas</b>."]],
 ["Por parejas", "Suma los números del 1 al 50 haciendo parejas, como Gauss.", ["Junto el primero con el último, el segundo con el penúltimo…$$1 + 50 = 51$$$$2 + 49 = 51$$","Con 50 números salen 25 parejas.$$25 \\cdot 51 = 1\\,275$$"]]],
 o:[[4],[1,2,3]],
 c:[
 ["Suma los números del 1 al 60.", ["$$S_{60} = \\dfrac{(1 + 60) \\cdot 60}{2} = 1\\,830$$"]],
 ["Suma los 15 primeros términos de $4, 9, 14\\ldots$", ["$$d = 5$$", ...sa(4,5,15)]],
 ["Suma los 12 primeros términos de $30, 26, 22\\ldots$", ["$$d = 26 - 30 = -4$$", ...sa(30,-4,12)]],
 ["Suma los 25 primeros números impares.", ["Son 1, 3, 5… con $d = 2$.", ...sa(1,2,25), "Sale $25^2$: la suma de los $n$ primeros impares es siempre $n^2$."]],
 ["Suma los múltiplos de 5 que hay entre 1 y 101.", ["5, 10… hasta 100.$$5n = 100$$$$n = 20$$","$$S_{20} = \\dfrac{(5 + 100) \\cdot 20}{2} = 1\\,050$$"]],
 ["Ahorro 5 € la primera semana, 7 € la segunda, 9 € la tercera… ¿Cuánto he ahorrado en 10 semanas?", ["$$a_1 = 5 \\qquad d = 2$$", ...sa(5,2,10), "He ahorrado <b>140 €</b>."]],
 ["Se apilan troncos: 20 en la fila de abajo, 19 en la siguiente… y 6 en la de arriba. ¿Cuántos troncos hay?", ["Filas: de 20 a 6 hay $20 - 6 + 1 = 15$.","$$S_{15} = \\dfrac{(20 + 6) \\cdot 15}{2} = 195 \\text{ troncos}$$", "Hay <b>195 troncos</b>."]],
 ["Una progresión aritmética tiene $a_1 = 4$ y $S_{10} = 265$. ¿Cuánto vale $a_{10}$?", ["$$\\dfrac{(4 + a_{10}) \\cdot 10}{2} = 265$$","$$(4 + a_{10}) \\cdot 5 = 265$$$$4 + a_{10} = 53$$$$a_{10} = 49$$"]]]},
{t:"Progresiones geométricas", d:"Se multiplica siempre por el mismo número: la razón.",
 f:[
 ["Qué es", "<p>Cada término se obtiene <b>multiplicando</b> el anterior por un número fijo, la <b>razón</b> $r$.</p>$$3, 6, 12, 24, 48\\ldots$$$$r = 6 : 3 = 2$$<p>La razón es un término <b>entre</b> el anterior. Puede ser una fracción:</p>$$80, 40, 20, 10\\ldots$$$$r = 40 : 80 = \\dfrac{1}{2}$$<p class='tc-ojo'>Aritmética: suma. Geométrica: multiplica.</p>", {x:[0,6,1],y:[0,50,10],xl:"Lugar que ocupa, n",yl:"Término",e:[["p",1,3,"3",{d:"no"}],["p",2,6,"6",{d:"no"}],["p",3,12,"12",{d:"no"}],["p",4,24,"24",{d:"no"}],["p",5,48,"48",{d:"no"}]]}],
 ["El término general", "$$a_n = a_1 \\cdot r^{n-1}$$<p>Con 3, 6, 12…:</p>$$a_n = 3 \\cdot 2^{n-1}$$$$a_8 = 3 \\cdot 2^7 = 3 \\cdot 128 = 384$$<p class='tc-ojo'>Primero la potencia y después la multiplicación: $3 \\cdot 2^7$ no es $6^7$.</p>"],
 ["Ampliación: la suma", "<p>Suma de los $n$ primeros términos, si $r$ no es 1:</p>$$S_n = \\dfrac{a_1 \\cdot (r^n - 1)}{r - 1}$$<p>Los 6 primeros de 3, 6, 12…:</p>$$S_6 = \\dfrac{3 \\cdot (2^6 - 1)}{2 - 1} = 3 \\cdot 63 = 189$$<p>Compruebo sumando:</p>$$3 + 6 + 12 + 24 + 48 + 96 = 189$$"]],
 e:[
 ["Término general", "En la progresión $5, 15, 45\\ldots$ encuentra el término general y calcula $a_6$.", ["Razón.$$r = 15 : 5 = 3$$", "Término general." + gn(5,3), "$$a_6 = 5 \\cdot 3^5 = 5 \\cdot 243 = 1\\,215$$"]],
 ["Conociendo dos términos", "En una progresión geométrica de términos positivos, $a_2 = 12$ y $a_4 = 48$. Halla $r$ y $a_1$.", ["Del 2.º al 4.º multiplico dos veces por $r$.$$48 = 12 \\cdot r^2$$$$r^2 = 4$$$$r = 2$$","$$a_1 = 12 : 2 = 6$$La progresión es 6, 12, 24, 48…"]],
 ["Problema: la población", "Un cultivo tiene 200 bacterias y se duplica cada hora. ¿Cuántas hay al cabo de 5 horas? ¿Cuándo habrá 25 600?", ["Empiezo con 200. Pasadas $n$ horas he multiplicado $n$ veces por 2.$$200 \\cdot 2^n$$","Con 5 horas:$$200 \\cdot 2^5 = 200 \\cdot 32 = 6\\,400$$","Para 25 600:$$200 \\cdot 2^n = 25\\,600$$$$2^n = 128 = 2^7$$Habrá 25 600 al cabo de <b>7 horas</b>."]],
 ["¿Aritmética o geométrica?", ...I("Clasifica y da la diferencia o la razón:", [["$2, 6, 10, 14\\ldots$","Suma 4: <b>aritmética</b>, $d = 4$."],["$2, 6, 18, 54\\ldots$","Multiplica por 3: <b>geométrica</b>, $r = 3$."],["$2, 6, 12, 20\\ldots$","Ni suma ni multiplica por lo mismo: <b>ninguna de las dos</b>."]])],
 ["Sumar", "Ampliación. Suma los 6 primeros términos de $5, 10, 20, 40\\ldots$", ["Es geométrica.$$r = 10 : 5 = 2$$","$$S_6 = \\dfrac{5 \\cdot (2^6 - 1)}{2 - 1} = 5 \\cdot 63 = 315$$"]]],
 o:[[4],[1,2,3],[5]],
 c:[
 I("Di si es geométrica y da la razón:", [["$7, 14, 28, 56\\ldots$","<b>Sí</b>, $r = 2$."],["$5, 10, 15, 20\\ldots$","<b>No</b>: es aritmética."],["$1, -3, 9, -27\\ldots$","<b>Sí</b>, $r = -3$."]]),
 ["Escribe el término general de $4, 20, 100\\ldots$ y calcula $a_5$.", ["$$r = 20 : 4 = 5$$" + gn(4,5), "$$a_5 = 4 \\cdot 5^4 = 4 \\cdot 625 = 2\\,500$$"]],
 ["Escribe los cinco primeros términos si $a_1 = 81$ y $r = \\dfrac{1}{3}$.", ["$$81, 27, 9, 3, 1$$"]],
 ["En una progresión geométrica, $a_1 = 6$ y $a_4 = 162$. ¿Cuál es la razón?", ["$$162 = 6 \\cdot r^3$$$$r^3 = 27$$$$r = 3$$"]],
 ["En la progresión $3, 6, 12\\ldots$ ¿qué lugar ocupa el 768?", ["$$3 \\cdot 2^{n-1} = 768$$$$2^{n-1} = 256 = 2^8$$","$$n - 1 = 8$$$$n = 9$$Ocupa el lugar <b>9</b>."]],
 ["Un vídeo tiene hoy 50 visitas y cada día se triplican. ¿Cuántas visitas tendrá dentro de 4 días?", ["$$50 \\cdot 3^4 = 50 \\cdot 81 = 4\\,050 \\text{ visitas}$$", "Dentro de 4 días tendrá <b>4 050 visitas</b>."]],
 ["Un coche cuesta 20 000 € y cada año vale el 80 % del anterior. ¿Cuánto vale dentro de 3 años?", ["Razón:$$80 \\% = 0,8$$","$$20\\,000 \\cdot 0,8^3 = 20\\,000 \\cdot 0,512 = 10\\,240 \\text{ €}$$", "Dentro de 3 años vale <b>10 240 €</b>."]],
 ["Ampliación. Suma los 8 primeros términos de $1, 2, 4, 8\\ldots$", ["$$S_8 = \\dfrac{1 \\cdot (2^8 - 1)}{2 - 1} = 256 - 1 = 255$$"]]]}
]);
})();
window.TEMA.num = 7;   /* número del tema en el curso */
