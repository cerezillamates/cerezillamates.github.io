/* 4.º ESO · Combinatoria y probabilidad */
(function(){
var R = String.raw, I = K.it, C = L.comb;
K.tema("4.º ESO B", "4eso.html", "Combinatoria y probabilidad", "Contar sin escribirlo todo, la regla de Laplace, los árboles y la probabilidad condicionada.", [
{t:"Combinatoria", d:"Cuántas formas hay de elegir y de ordenar.",
 f:[
 ["Tres preguntas", R`<ol class='tc-pasosf'><li><b>¿Importa el orden?</b> Si no importa, son <b>combinaciones</b>.</li><li><b>¿Están todos los elementos?</b> Si están todos y se ordenan, son <b>permutaciones</b>. Si solo algunos, <b>variaciones</b>.</li><li><b>¿Se pueden repetir?</b></li></ol><p>Ante la duda, el <b>principio del producto</b>: multiplico las opciones de cada paso.</p><div class='tc-ej'><p>3 camisas y 4 pantalones:</p>$$3 \cdot 4 = 12 \text{ formas de vestirse}$$</div>`],
 ["Las fórmulas", R`<p><b>Variaciones</b> de $m$ elementos, de $n$ en $n$:</p><div class='tc-reg'>$$V_{m,n} = m \cdot (m - 1) \cdot \ldots \quad (n \text{ factores})$$$$VR_{m,n} = m^n$$</div><p><b>Permutaciones</b>:</p><div class='tc-reg'>$$P_n = n! = n \cdot (n - 1) \cdot \ldots \cdot 2 \cdot 1$$</div><p><b>Combinaciones</b>:</p><div class='tc-reg'>$$C_{m,n} = \dbinom{m}{n} = \dfrac{m!}{n! \cdot (m - n)!}$$</div><div class='tc-ej'>$$${C(6,2)}$$</div><p class='tc-ojo'>$0! = 1$</p>`]],
 e:[
 ["Podio y equipo", "Hay 8 corredoras. <ol><li>a) ¿De cuántas formas se pueden repartir el oro, la plata y el bronce?</li><li>b) ¿De cuántas formas se pueden elegir 3 para una foto?</li></ol>", [R`a) Importa el orden, no están todas y no se repiten: variaciones.$$V_{8,3} = 8 \cdot 7 \cdot 6 = 336$$`, R`b) No importa el orden: combinaciones.$$${C(8,3)}$$`]],
 ["Con repetición", "Una clave tiene 4 cifras. <ol><li>a) ¿Cuántas hay?</li><li>b) ¿Cuántas con todas las cifras distintas?</li></ol>", [R`a) Se pueden repetir.$$VR_{10,4} = 10^4 = 10\,000$$`, R`b) No se pueden repetir.$$V_{10,4} = 10 \cdot 9 \cdot 8 \cdot 7 = 5040$$`]],
 ["Permutaciones", "¿De cuántas formas se pueden sentar 5 amigos en una fila de 5 butacas? ¿Y si Ana y Luis quieren estar juntos?", [R`Todos, en orden:$$P_5 = 5! = 5 \cdot 4 \cdot 3 \cdot 2 \cdot 1 = 120$$`, R`Ana y Luis juntos son un bloque: quedan 4 cosas, y dentro del bloque se pueden colocar de 2 formas.$$4! \cdot 2 = 24 \cdot 2 = 48$$`]],
 ["En dos pasos", "En una clase hay 12 chicas y 10 chicos. ¿Cuántos grupos de 2 chicas y 2 chicos se pueden formar?", [R`Chicas:$$${C(12,2)}$$`, R`Chicos:$$${C(10,2)}$$`, R`Cada pareja de chicas con cada pareja de chicos.$$66 \cdot 45 = 2970$$Se pueden formar <b>2970 grupos</b>.`]]],
 o:[[],[1,2,3,4]],
 c:[
 ["Un menú tiene 4 primeros, 5 segundos y 3 postres. ¿Cuántos menús distintos hay?", [R`$$4 \cdot 5 \cdot 3 = 60$$Hay <b>60 menús</b>.`]],
 I("Calcula:", [["$6!$",R`$6 \cdot 5 \cdot 4 \cdot 3 \cdot 2 \cdot 1 = 720$`],[R`$\dfrac{8!}{6!}$`,R`$8 \cdot 7 = 56$`],[R`$\dbinom{7}{3}$`,"$" + C(7,3) + "$"]]),
 ["¿Cuántos números de 3 cifras distintas se pueden hacer con 1, 3, 5, 7 y 9?", [R`Importa el orden y no se repiten.$$V_{5,3} = 5 \cdot 4 \cdot 3 = 60$$`]],
 ["¿De cuántas formas se pueden colocar 6 libros distintos en una estantería?", [R`$$P_6 = 6! = 720$$`]],
 ["En una reunión de 10 personas, todas se dan la mano. ¿Cuántos apretones hay?", [R`Cada apretón es una pareja, sin orden.$$${C(10,2)}$$Hay <b>45 apretones</b>.`]],
 ["Una quiniela tiene 5 partidos y en cada uno se pone 1, X o 2. ¿Cuántas quinielas distintas hay?", [R`$$VR_{3,5} = 3^5 = 243$$`]],
 ["En una pizzería hay 7 ingredientes. ¿Cuántas pizzas distintas de 4 ingredientes se pueden pedir?", [R`No importa el orden.$$${C(7,4)}$$Hay <b>35 pizzas</b>.`]],
 ["¿Cuántas palabras, con sentido o sin él, se pueden formar con las letras de MAR? ¿Y con las de ANA?", [R`MAR:$$P_3 = 3! = 6$$`, "ANA tiene dos letras iguales: solo hay <b>3</b>, ANA, AAN y NAA."]]]},
{t:"Probabilidad de un suceso", d:"Sucesos, regla de Laplace y propiedades.",
 f:[
 ["Sucesos y operaciones", R`<p><b>Espacio muestral</b>, $E$: todos los resultados. <b>Suceso</b>: un grupo de resultados.</p><ul><li><b>Unión</b>, $A \cup B$: ocurre A <b>o</b> B.</li><li><b>Intersección</b>, $A \cap B$: ocurren A <b>y</b> B.</li><li><b>Contrario</b>, $\overline{A}$: no ocurre A.</li><li><b>Incompatibles</b>: no pueden ocurrir a la vez, $A \cap B = \varnothing$.</li></ul><p>Con un dado, $A$ = par y $B$ = mayor que 3:</p>$$A \cup B = \{2, 4, 5, 6\}$$$$A \cap B = \{4, 6\}$$`, G.venn("A","B",["2","4, 6","5","1, 3"])],
 ["Regla de Laplace y propiedades", R`<p>Si todos los resultados son igual de probables:</p><div class='tc-reg'>$$P(A) = \dfrac{\text{casos favorables}}{\text{casos posibles}}$$</div><p>Está siempre entre 0 y 1. Y se cumple:</p><div class='tc-reg'>$$P(\overline{A}) = 1 - P(A)$$$$P(A \cup B) = P(A) + P(B) - P(A \cap B)$$</div><p class='tc-ojo'>Se resta la intersección porque se ha contado dos veces.</p>`]],
 e:[
 ["Cartas", "Se saca una carta de una baraja española de 40. Halla la probabilidad de que sea: <ol><li>a) un rey</li><li>b) de oros</li><li>c) rey o de oros</li><li>d) ni rey ni de oros</li></ol>", [R`a) $$\dfrac{4}{40} = \dfrac{1}{10}$$`, R`b) $$\dfrac{10}{40} = \dfrac{1}{4}$$`, R`c) El rey de oros está en los dos: resto la intersección.$$\dfrac{4}{40} + \dfrac{10}{40} - \dfrac{1}{40} = \dfrac{13}{40}$$`, R`d) Es el contrario de c).$$1 - \dfrac{13}{40} = \dfrac{27}{40}$$`]],
 ["Dos dados", "Se lanzan dos dados y se suman los puntos. Halla la probabilidad de que la suma sea: <ol><li>a) 7</li><li>b) mayor que 9</li></ol>", [R`Hay $6 \cdot 6 = 36$ resultados.` + G.dados(), R`a) Hay seis sietes.$$\dfrac{6}{36} = \dfrac{1}{6}$$`, R`b) 10, 11 y 12: $3 + 2 + 1 = 6$ casos.$$\dfrac{6}{36} = \dfrac{1}{6}$$`]],
 ["Con las propiedades", R`$P(A) = 0,5$, $P(B) = 0,4$ y $P(A \cap B) = 0,2$. Halla $P(A \cup B)$, $P(\overline{A})$ y la probabilidad de que no ocurra ninguno.`, [R`$$P(A \cup B) = 0,5 + 0,4 - 0,2 = 0,7$$`, R`$$P(\overline{A}) = 1 - 0,5 = 0,5$$`, R`Que no ocurra ninguno es lo contrario de la unión.$$1 - 0,7 = 0,3$$`], G.venn("A","B",["0,3","0,2","0,2","0,3"])],
 ["Con combinatoria", "En una caja hay 5 bombones de leche y 4 negros. Se cogen 3 a la vez. ¿Qué probabilidad hay de que los 3 sean de leche?", [R`Casos posibles, 3 de 9:$$${C(9,3)}$$`, R`Favorables, 3 de los 5 de leche:$$${C(5,3)}$$`, R`$$\dfrac{10}{84} = \dfrac{5}{42} \approx 0,12$$`]]],
 o:[[3],[1,2,4]],
 c:[
 [R`Se lanza un dado. $A$ = «impar» y $B$ = «menor que 3». Escribe $A \cup B$, $A \cap B$ y $\overline{A}$.`, [R`$A = \{1, 3, 5\}$ y $B = \{1, 2\}$.$$A \cup B = \{1, 2, 3, 5\}$$$$A \cap B = \{1\}$$$$\overline{A} = \{2, 4, 6\}$$`]],
 ["Una urna tiene 6 bolas rojas, 5 azules y 9 blancas. Halla la probabilidad de sacar una que no sea blanca.", [R`$$\dfrac{6 + 5}{20} = \dfrac{11}{20}$$`]],
 ["Se elige al azar un número del 1 al 30. ¿Qué probabilidad hay de que sea múltiplo de 5? ¿Y de que sea múltiplo de 2 o de 5?", [R`Múltiplos de 5: hay 6.$$\dfrac{6}{30} = \dfrac{1}{5}$$`, R`Múltiplos de 2, 15; de los dos, los de 10: 3.$$\dfrac{15 + 6 - 3}{30} = \dfrac{18}{30} = \dfrac{3}{5}$$`]],
 [R`$P(A) = 0,6$, $P(B) = 0,3$ y $P(A \cup B) = 0,8$. Halla $P(A \cap B)$. ¿Son incompatibles?`, [R`$$0,8 = 0,6 + 0,3 - P(A \cap B)$$$$P(A \cap B) = 0,1$$No es 0: <b>no son incompatibles</b>.`]],
 ["Se lanzan tres monedas. ¿Qué probabilidad hay de sacar al menos una cara?", [R`Hay $2^3 = 8$ resultados. Lo contrario es sacar tres cruces.$$1 - \dfrac{1}{8} = \dfrac{7}{8}$$`]],
 ["Un dado está trucado: el 6 sale el doble que cada uno de los demás. ¿Qué probabilidad tiene el 6?", [R`Los otros cinco, $x$; el 6, $2x$. Todos suman 1.$$5x + 2x = 1$$$$x = \dfrac{1}{7}$$`, R`El 6 tiene probabilidad $\dfrac{2}{7}$.`]],
 ["De una baraja de 40 se sacan 2 cartas a la vez. ¿Qué probabilidad hay de que las dos sean ases?", [R`$$${C(40,2)}$$$$${C(4,2)}$$`, R`$$\dfrac{6}{780} = \dfrac{1}{130}$$`]],
 ["Se lanza una chincheta 500 veces y cae con la punta hacia arriba 310. ¿Qué probabilidad le das a ese suceso?", [R`No se puede usar Laplace: los dos resultados no son igual de probables. Uso la frecuencia relativa.$$\dfrac{310}{500} = 0,62$$`]]]},
{t:"Experimentos compuestos", d:"Dos o más experimentos seguidos: el árbol.",
 f:[
 ["El diagrama de árbol", R`<p>En cada rama pongo su probabilidad.</p><ul><li>Por un camino, se <b>multiplica</b>.</li><li>Si valen varios caminos, se <b>suman</b>.</li></ul><p>Urna con 3 bolas rojas y 2 azules. Saco dos <b>sin devolver</b>:</p>$$P(\text{dos rojas}) = \dfrac{3}{5} \cdot \dfrac{2}{4} = \dfrac{3}{10}$$<p class='tc-ojo'>Sin devolver, en la segunda hay una bola menos. Las ramas que salen del mismo punto suman 1.</p>`, G.arbol([["R","3/5",[["R","2/4"],["A","2/4"]]],["A","2/5",[["R","3/4"],["A","1/4"]]]])],
 ["Dependientes e independientes", R`<p><b>Independientes</b>: lo que sale en uno no cambia el otro. Dos dados, o sacar <b>con devolución</b>.</p><div class='tc-reg'>$$P(A \cap B) = P(A) \cdot P(B)$$</div><p><b>Dependientes</b>: sacar <b>sin devolución</b>.</p><p><b>Al menos uno</b>: es más corto con el contrario.</p><div class='tc-ej'><p>Al menos un 6 al lanzar 3 dados:</p>$$1 - \left(\dfrac{5}{6}\right)^3 = 1 - \dfrac{125}{216} = \dfrac{91}{216}$$</div>`]],
 e:[
 ["Sin devolver", "Una urna tiene 4 bolas rojas y 6 azules. Se sacan dos sin devolver. Halla la probabilidad de que sean: <ol><li>a) las dos azules</li><li>b) de distinto color</li></ol>", ["Hago el árbol." + G.arbol([["R","4/10",[["R","3/9"],["A","6/9"]]],["A","6/10",[["R","4/9"],["A","5/9"]]]]), R`a) $$\dfrac{6}{10} \cdot \dfrac{5}{9} = \dfrac{30}{90} = \dfrac{1}{3}$$`, R`b) Dos caminos: RA y AR.$$\dfrac{4}{10} \cdot \dfrac{6}{9} + \dfrac{6}{10} \cdot \dfrac{4}{9} = \dfrac{48}{90} = \dfrac{8}{15}$$`]],
 ["Con devolución", "La misma urna, con 4 rojas y 6 azules, pero devolviendo la primera. ¿Qué probabilidad hay de que sean del mismo color?", [R`Son independientes: siempre hay 10 bolas.$$\dfrac{4}{10} \cdot \dfrac{4}{10} + \dfrac{6}{10} \cdot \dfrac{6}{10}$$`, R`$$\dfrac{16 + 36}{100} = \dfrac{52}{100} = \dfrac{13}{25}$$`]],
 ["Al menos uno", "Una jugadora mete el 80 % de los tiros libres. Lanza 3. ¿Qué probabilidad hay de que falle alguno?", [R`Lo contrario es meter los tres.$$0,8^3 = 0,512$$`, R`$$1 - 0,512 = 0,488$$La probabilidad es <b>0,488</b>.`]],
 ["Dos urnas", "Se lanza una moneda. Si sale cara, se saca una bola de una urna con 3 rojas y 1 azul. Si sale cruz, de otra con 1 roja y 4 azules. ¿Qué probabilidad hay de sacar una roja?", ["Hago el árbol, con C cara y X cruz." + G.arbol([["C","1/2",[["R","3/4"],["A","1/4"]]],["X","1/2",[["R","1/5"],["A","4/5"]]]]), R`Dos caminos llevan a la roja.$$\dfrac{1}{2} \cdot \dfrac{3}{4} + \dfrac{1}{2} \cdot \dfrac{1}{5} = \dfrac{3}{8} + \dfrac{1}{10} = \dfrac{19}{40}$$`]]],
 o:[[1,4],[2,3]],
 c:[
 ["Se lanza un dado y una moneda. ¿Qué probabilidad hay de sacar un 5 y cara?", [R`Independientes:$$\dfrac{1}{6} \cdot \dfrac{1}{2} = \dfrac{1}{12}$$`]],
 ["De una baraja de 40 se sacan dos cartas sin devolver. ¿Qué probabilidad hay de que las dos sean de copas?", [R`$$\dfrac{10}{40} \cdot \dfrac{9}{39} = \dfrac{90}{1560} = \dfrac{3}{52}$$`]],
 ["¿Y si se devuelve la primera?", [R`$$\dfrac{10}{40} \cdot \dfrac{10}{40} = \dfrac{1}{16}$$`]],
 ["En una bolsa hay 5 caramelos de menta y 3 de limón. Se cogen dos. ¿Qué probabilidad hay de que haya uno de cada?", [R`Menta y limón, o limón y menta.$$\dfrac{5}{8} \cdot \dfrac{3}{7} + \dfrac{3}{8} \cdot \dfrac{5}{7} = \dfrac{30}{56} = \dfrac{15}{28}$$`]],
 ["Un examen tipo test tiene 4 preguntas de verdadero o falso. Si se contesta al azar, ¿qué probabilidad hay de acertarlas todas? ¿Y de fallar alguna?", [R`$$\left(\dfrac{1}{2}\right)^4 = \dfrac{1}{16}$$`, R`$$1 - \dfrac{1}{16} = \dfrac{15}{16}$$`]],
 ["La probabilidad de que llueva el sábado es 0,3 y el domingo, 0,4, y son independientes. ¿Qué probabilidad hay de que no llueva en todo el fin de semana?", [R`$$0,7 \cdot 0,6 = 0,42$$La probabilidad es <b>0,42</b>.`]],
 ["Se lanza un dado dos veces. ¿Qué probabilidad hay de sacar al menos un 1?", [R`$$1 - \dfrac{5}{6} \cdot \dfrac{5}{6} = 1 - \dfrac{25}{36} = \dfrac{11}{36}$$`]],
 ["En una familia con tres hijos, ¿qué probabilidad hay de que haya exactamente dos niñas? Niño y niña son igual de probables.", [R`Tres caminos: NNO, NON y ONN, cada uno con $\dfrac{1}{8}$.$$3 \cdot \dfrac{1}{8} = \dfrac{3}{8}$$`]]]},
{t:"Probabilidad condicionada", d:"Cuando ya sé algo de lo que ha pasado.",
 f:[
 ["Tablas de contingencia", R`<p>$P(A/B)$ es la probabilidad de A <b>sabiendo que ha ocurrido B</b>. Los casos posibles son solo los de B.</p><div class='tc-reg'>$$P(A/B) = \dfrac{P(A \cap B)}{P(B)}$$</div>${TABLA([["","Hace deporte","No hace","Total"],["Chicas",9,6,"<b>15</b>"],["Chicos",8,7,"<b>15</b>"],["Total","<b>17</b>","<b>13</b>","<b>30</b>"]])}<div class='tc-ej'><p>Si es chica, ¿qué probabilidad hay de que haga deporte?</p>$$P(\text{deporte/chica}) = \dfrac{9}{15} = \dfrac{3}{5}$$</div><p class='tc-ojo'>No es lo mismo que $P(\text{chica/deporte}) = \dfrac{9}{17}$.</p>`]],
 e:[
 ["Con la tabla", "En una empresa trabajan 100 personas:" + TABLA([["","Fuma","No fuma","Total"],["Hombres",12,28,40],["Mujeres",15,45,60],["Total",27,73,100]]) + "Se elige una al azar. Halla la probabilidad de que: <ol><li>a) fume</li><li>b) sea mujer y fume</li><li>c) fume, sabiendo que es mujer</li><li>d) sea hombre, sabiendo que no fuma</li></ol>", [R`a) $$\dfrac{27}{100} = 0,27$$`, R`b) $$\dfrac{15}{100} = 0,15$$`, R`c) Solo miro a las 60 mujeres.$$\dfrac{15}{60} = 0,25$$`, R`d) Solo miro a los 73 que no fuman.$$\dfrac{28}{73} \approx 0,38$$`]],
 ["Hacer la tabla", "En un instituto, el 60 % son chicas. El 30 % son chicas que van en autobús y el 10 %, chicos que van en autobús. Si alguien va en autobús, ¿qué probabilidad hay de que sea chico?", ["De cada 100:" + TABLA([["","Autobús","No","Total"],["Chicas",30,30,60],["Chicos",10,30,40],["Total",40,60,100]]), R`$$\dfrac{10}{40} = 0,25$$La probabilidad es <b>0,25</b>.`]],
 ["¿Independientes?", R`$P(A) = 0,4$, $P(B) = 0,5$ y $P(A \cap B) = 0,2$. Halla $P(A/B)$. ¿Son independientes?`, [R`$$P(A/B) = \dfrac{0,2}{0,5} = 0,4$$`, R`Saber que ha ocurrido B no cambia la probabilidad de A, $P(A/B) = P(A)$: <b>son independientes</b>.`]]],
 o:[[1,2,3]],
 c:[
 ["Se lanza un dado y ha salido par. ¿Qué probabilidad hay de que sea un 6?", [R`Los casos posibles son 2, 4 y 6.$$\dfrac{1}{3}$$`]],
 ["Completa la tabla:" + TABLA([["","Gafas","Sin gafas","Total"],["Chicos",7,"?",16],["Chicas","?",9,"?"],["Total",12,"?",30]]), [TABLA([["","Gafas","Sin gafas","Total"],["Chicos",7,"<b>9</b>",16],["Chicas","<b>5</b>",9,"<b>14</b>"],["Total",12,"<b>18</b>",30]])]],
 ["Con la tabla anterior, halla la probabilidad de que lleve gafas, sabiendo que es chica, y de que sea chica, sabiendo que lleva gafas.", [R`$$P(\text{gafas/chica}) = \dfrac{5}{14}$$`, R`$$P(\text{chica/gafas}) = \dfrac{5}{12}$$`]],
 [R`$P(B) = 0,8$ y $P(A \cap B) = 0,2$. Calcula $P(A/B)$.`, [R`$$\dfrac{0,2}{0,8} = 0,25$$`]],
 [R`$P(A) = 0,3$ y $P(B/A) = 0,6$. Calcula $P(A \cap B)$.`, [R`Despejo de la fórmula.$$P(A \cap B) = P(A) \cdot P(B/A) = 0,3 \cdot 0,6 = 0,18$$`]],
 ["De una baraja de 40 se saca una carta y es una figura (sota, caballo o rey). ¿Qué probabilidad hay de que sea un rey de oros? ¿Y de que sea de oros?", [R`Hay 12 figuras.$$P(\text{rey de oros/figura}) = \dfrac{1}{12}$$`, R`$$P(\text{oros/figura}) = \dfrac{3}{12} = \dfrac{1}{4}$$`]],
 ["En una clase, el 70 % aprueba Lengua, el 60 % aprueba Matemáticas y el 50 % aprueba las dos. Si alguien ha aprobado Lengua, ¿qué probabilidad hay de que haya aprobado Matemáticas?", [R`$$P(M/L) = \dfrac{0,5}{0,7} \approx 0,71$$La probabilidad es <b>0,71</b>.`]],
 [R`$P(A) = 0,5$, $P(B) = 0,6$ y $P(A \cap B) = 0,35$. ¿Son independientes?`, [R`$$P(A) \cdot P(B) = 0,5 \cdot 0,6 = 0,3$$No da $0,35$: <b>son dependientes</b>.`]]]}
]);
})();
window.TEMA.num = 10;
