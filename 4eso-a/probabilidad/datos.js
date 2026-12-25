/* 4.º ESO A · Probabilidad */
(function(){
var R = String.raw, I = K.it, F = K.fl, C = K.co, A = K.ra, O = K.ob, n = L.n;
K.tema("4.º ESO A", "4eso-a.html", "Probabilidad", "Contar, regla de Laplace, árboles y tablas.", [
{t:"Contar casos", d:"Principio del producto, orden y grupos.",
 tp:[
 ["Principio del producto", F(["¿Cuántos pasos hay?", "Opciones de cada paso", "Multiplico"]) + C(["Se pueden repetir", R`Clave de 4 cifras:$$10 \cdot 10 \cdot 10 \cdot 10 = 10\,000$$3 camisetas y 4 pantalones:$$3 \cdot 4 = 12$$`], ["No se pueden repetir", R`Cada vez queda uno menos. Podio con 8 atletas:$$8 \cdot 7 \cdot 6 = 336$$`]) + O("Si son pocos casos, un árbol o una lista ordenada también valen."), 0,
  [["Matrículas y menús", "<ol><li>a) Un menú tiene 3 primeros, 4 segundos y 2 postres. ¿Cuántos menús hay?</li><li>b) ¿Cuántas claves hay de 2 letras de 27 seguidas de 3 cifras?</li></ol>", [R`a) $$3 \cdot 4 \cdot 2 = 24$$`, R`b) $$27 \cdot 27 \cdot 10 \cdot 10 \cdot 10 = 729\,000$$`]]]],
 ["Ordenar y hacer grupos", A(["Ordenar todos", R`$n!$ $$5! = 5 \cdot 4 \cdot 3 \cdot 2 \cdot 1 = 120$$`, "a"], ["Elegir y ordenar", R`uno menos cada vez$$6 \cdot 5 \cdot 4 = 120$$`, "v"], ["Hacer grupos", R`divido entre las formas de ordenarlo$$\dfrac{6 \cdot 5 \cdot 4}{3 \cdot 2 \cdot 1} = 20$$`, "r"]) + C(["¿Importa el orden?", "<ul><li>Presidenta y secretaria: <b>sí</b>.</li><li>Dos representantes: <b>no</b>. Ana y Luis es lo mismo que Luis y Ana.</li></ul>"], ["Así", R`De 8 personas, 2 representantes:$$\dfrac{8 \cdot 7}{2 \cdot 1} = 28$$`]) + O("Pregúntate: si cambio el orden, ¿sale algo distinto?"), 0,
  [["El mismo grupo, dos preguntas", "En una clase de 25 se eligen 3 personas. ¿De cuántas formas, si son <ol><li>a) delegada, subdelegado y secretaria</li><li>b) tres ayudantes iguales</li></ol>", [R`a) Importa el orden.$$25 \cdot 24 \cdot 23 = 13\,800$$`, R`b) No importa.$$\dfrac{25 \cdot 24 \cdot 23}{3 \cdot 2 \cdot 1} = 2300$$`]]]]],
 ojo:{ojo:["En una clave de 3 cifras vale el 007: el 0 también cuenta."], truco:["Haz primero la cuenta con números pequeños y una lista: así ves si hay que dividir."]},
 c:[
 ["Tengo 5 camisetas, 3 pantalones y 2 pares de zapatillas. ¿De cuántas formas me puedo vestir?", [R`$$5 \cdot 3 \cdot 2 = 30$$`]],
 ["¿Cuántos números de 3 cifras se pueden escribir con 1, 2, 3, 4 y 5, si se pueden repetir?", [R`$$5 \cdot 5 \cdot 5 = 125$$`]],
 ["¿Y si no se pueden repetir? (Con 1, 2, 3, 4 y 5, números de 3 cifras).", [R`$$5 \cdot 4 \cdot 3 = 60$$`]],
 ["¿De cuántas formas se pueden poner 4 fotos en fila?", [R`$$4! = 4 \cdot 3 \cdot 2 \cdot 1 = 24$$`]],
 ["En una liga de 10 equipos, cada uno juega una vez con cada uno de los demás. ¿Cuántos partidos hay?", ["No importa el orden." + R`$$\dfrac{10 \cdot 9}{2} = 45$$`]],
 ["Una heladería tiene 9 sabores. ¿Cuántas tarrinas de 3 sabores distintos se pueden hacer?", [R`$$\dfrac{9 \cdot 8 \cdot 7}{3 \cdot 2 \cdot 1} = 84$$`]],
 ["Se lanza una moneda 5 veces y se apunta lo que sale. ¿Cuántos resultados distintos hay?", [R`$$2 \cdot 2 \cdot 2 \cdot 2 \cdot 2 = 32$$`]],
 ["Escribe todos los resultados al lanzar 3 monedas. ¿En cuántos salen exactamente dos caras?", ["CCC, CCX, CXC, XCC, CXX, XCX, XXC, XXX: 8 resultados.", "Con dos caras: CCX, CXC y XCC. En <b>3</b>."]]]},
{t:"Regla de Laplace", d:"Sucesos y probabilidad de un experimento.",
 tp:[
 ["Favorables entre posibles", F(["¿Todos los casos son igual de probables?", "Cuento todos", "Cuento los que me valen", "Divido"], R`$P(A) = \dfrac{\text{favorables}}{\text{posibles}}$`) + C(["Con un dado", R`Múltiplo de 3: 3 y 6.$$P = \dfrac{2}{6} = \dfrac{1}{3}$$`], ["Con dos dados: 36 casos", R`Suma 4: $(1, 3)$, $(2, 2)$, $(3, 1)$.$$P = \dfrac{3}{36} = \dfrac{1}{12}$$`]) + O("Está entre 0, imposible, y 1, seguro."), 0,
  [["Una bolsa", "Una bolsa tiene 4 bolas rojas, 6 azules y 5 verdes. Halla la probabilidad de sacar: <ol><li>a) una azul</li><li>b) una que no sea verde</li></ol>", ["Hay 15 bolas.", R`a) $$\dfrac{6}{15} = \dfrac{2}{5}$$`, R`b) Rojas y azules:$$\dfrac{10}{15} = \dfrac{2}{3}$$`]]]],
 ["Contrario, unión e intersección", F(["¿Qué me piden: no, y, o?", "Fórmula"]) + C(["", TABLA([["No A",R`$P(\overline{A}) = 1 - P(A)$`],["A y B",R`$A \cap B$: los de los dos`],["A o B",R`$P(A) + P(B) - P(A \cap B)$`]]) + R`Dado: $A$ = par, $B$ = mayor que 3.$$A \cap B = \{4, 6\}$$$$P(A \cup B) = \dfrac{3}{6} + \dfrac{3}{6} - \dfrac{2}{6} = \dfrac{2}{3}$$`]) + O("Se resta lo común porque se ha contado dos veces."), G.venn("A","B",["2","4, 6","5","1, 3"]),
  [["Con cartas", "Se saca una carta de una baraja de 40. Halla la probabilidad de que sea: <ol><li>a) una copa</li><li>b) una figura (sota, caballo o rey)</li><li>c) una copa o una figura</li></ol>", [R`a) $$\dfrac{10}{40} = \dfrac{1}{4}$$`, R`b) $$\dfrac{12}{40} = \dfrac{3}{10}$$`, R`c) Hay 3 figuras de copas.$$\dfrac{10}{40} + \dfrac{12}{40} - \dfrac{3}{40} = \dfrac{19}{40}$$`]]]],
 ["Probabilidad con datos: frecuencias", F(["Repito muchas veces", "Veces que ha salido entre el total"]) + C(["Así", R`Una chincheta cae de punta 130 veces de 200:$$\dfrac{130}{200} = 0,65$$Cuantas más veces, más me fío.`], ["Cuántas espero", R`Si $P = 0,65$, de 1000 lanzamientos:$$0,65 \cdot 1000 = 650$$`]) + O("Laplace no sirve con una chincheta: los dos casos no son igual de probables."), 0,
  [["Una ruleta trucada", "Se gira una ruleta 500 veces y sale rojo 210. ¿Qué probabilidad le das al rojo? ¿Cuántas veces esperas que salga en 60 tiradas?", [R`$$\dfrac{210}{500} = 0,42$$`, R`$$0,42 \cdot 60 = 25,2$$Unas <b>25 veces</b>.`]]]]],
 ojo:{ojo:["Una probabilidad nunca es mayor que 1 ni negativa."], truco:["«Al menos uno» es 1 menos la probabilidad de ninguno."]},
 c:[
 I("Se lanza un dado. Halla la probabilidad de sacar:", [["Un 5",R`$\dfrac{1}{6}$`],["Un número menor que 5",R`$\dfrac{4}{6} = \dfrac{2}{3}$`],["Un 7","$0$"]]),
 ["En una clase hay 12 chicas y 16 chicos. Se elige a alguien al azar. ¿Qué probabilidad hay de que sea chica?", [R`$$\dfrac{12}{28} = \dfrac{3}{7}$$`]],
 ["Se elige un número del 1 al 20. ¿Qué probabilidad hay de que sea primo?", ["2, 3, 5, 7, 11, 13, 17 y 19: son 8." + R`$$\dfrac{8}{20} = \dfrac{2}{5}$$`]],
 ["Se lanzan dos dados. ¿Qué probabilidad hay de que los dos números sean iguales?", ["Hay 6 parejas iguales de 36." + R`$$\dfrac{6}{36} = \dfrac{1}{6}$$`]],
 ["La probabilidad de que llueva mañana es 0,35. ¿Cuál es la de que no llueva?", [R`$$1 - 0,35 = 0,65$$`]],
 ["$P(A) = 0,5$, $P(B) = 0,3$ y $P(A \\cap B) = 0,1$. Calcula $P(A \\cup B)$.", [R`$$0,5 + 0,3 - 0,1 = 0,7$$`]],
 ["Se elige un número del 1 al 12. $A$ = «par» y $B$ = «múltiplo de 3». Escribe $A \\cap B$ y calcula $P(A \\cup B)$.", [R`$$A \cap B = \{6, 12\}$$`, R`$$\dfrac{6}{12} + \dfrac{4}{12} - \dfrac{2}{12} = \dfrac{8}{12} = \dfrac{2}{3}$$`]],
 ["Una fábrica revisa 400 bombillas y 12 no funcionan. ¿Qué probabilidad hay de que una falle? ¿Cuántas fallarán de 5000?", [R`$$\dfrac{12}{400} = 0,03$$$$0,03 \cdot 5000 = 150$$Unas <b>150</b>.`]]]},
{t:"Experimentos compuestos", d:"Árboles, con y sin devolución, y tablas.",
 tp:[
 ["Diagrama de árbol", F(["Un piso por cada paso", "Probabilidad en cada rama", "Por el camino, multiplico", "Varios caminos, sumo"]) + C(["", R`4 rojas y 2 azules, sin devolver.<br>Dos rojas:$$\dfrac{4}{6} \cdot \dfrac{3}{5} = \dfrac{12}{30} = \dfrac{2}{5}$$Una de cada:$$\dfrac{4}{6} \cdot \dfrac{2}{5} + \dfrac{2}{6} \cdot \dfrac{4}{5} = \dfrac{8}{15}$$`]) + O("Las ramas que salen del mismo punto suman 1."), G.arbol([["R","4/6",[["R","3/5"],["A","2/5"]]],["A","2/6",[["R","4/5"],["A","1/5"]]]]),
  [["Con y sin devolución", "Una bolsa tiene 5 caramelos de fresa y 3 de limón. Se cogen dos. ¿Qué probabilidad hay de que sean los dos de fresa: <ol><li>a) si no se devuelve el primero</li><li>b) si se devuelve</li></ol>", [R`a) $$\dfrac{5}{8} \cdot \dfrac{4}{7} = \dfrac{20}{56} = \dfrac{5}{14}$$`, R`b) $$\dfrac{5}{8} \cdot \dfrac{5}{8} = \dfrac{25}{64}$$`]]]],
 ["Independientes y «al menos uno»", A(["Independientes", R`lo primero no cambia lo segundo$$P(A \cap B) = P(A) \cdot P(B)$$`, "v"], ["Al menos uno", R`lo contrario es ninguno$$1 - P(\text{ninguno})$$`, "a"]) + C(["Dado y moneda", R`Un 6 y cara:$$\dfrac{1}{6} \cdot \dfrac{1}{2} = \dfrac{1}{12}$$`], ["Al menos una cara en 3 tiradas", R`Ninguna:$$\left(\dfrac{1}{2}\right)^3 = \dfrac{1}{8}$$$$1 - \dfrac{1}{8} = \dfrac{7}{8}$$`]) + O("La moneda no tiene memoria: después de 5 caras, cara sigue siendo ½."), 0,
  [["Dos alarmas", "Una alarma falla con probabilidad 0,1 y otra, con 0,2, sin depender una de otra. ¿Qué probabilidad hay de que suene alguna?", [R`Fallan las dos:$$0,1 \cdot 0,2 = 0,02$$`, R`$$1 - 0,02 = 0,98$$`]]]],
 ["Con tablas: «sabiendo que»", F(["Completo la tabla", "Solo cuento la fila o la columna que ya sé", "Divido"]) + C(["Así", TABLA([["","Aprueba","Suspende","Total"],["Chicas",14,4,"<b>18</b>"],["Chicos",7,5,"<b>12</b>"],["Total","<b>21</b>","<b>9</b>","<b>30</b>"]])], ["", R`Es chica y aprueba:$$\dfrac{14}{30} = \dfrac{7}{15}$$<b>Sabiendo que</b> es chica, aprueba:$$\dfrac{14}{18} = \dfrac{7}{9}$$`]) + O("«Si es chica», «de las chicas», «sabiendo que es chica»: los posibles son solo las chicas."), 0,
  [["Una encuesta", "De 80 personas, 50 tienen coche. De ellas, 20 tienen también moto. Tienen moto 32 en total. Haz la tabla. ¿Qué probabilidad hay de que alguien tenga moto? ¿Y sabiendo que no tiene coche?", [TABLA([["","Moto","Sin moto","Total"],["Coche","20","<b>30</b>","50"],["Sin coche","<b>12</b>","<b>18</b>","<b>30</b>"],["Total","32","<b>48</b>","80"]]), R`$$\dfrac{32}{80} = \dfrac{2}{5}$$`, R`$$\dfrac{12}{30} = \dfrac{2}{5}$$Es igual: tener moto no depende de tener coche.`]]]]],
 ojo:{ojo:["Coger dos a la vez es como coger una y otra <b>sin devolver</b>."], truco:["Suma las probabilidades de todos los caminos: tiene que dar 1."]},
 c:[
 ["Se lanzan dos monedas. Haz el árbol y halla la probabilidad de sacar una cara y una cruz.", [G.arbol([["C","1/2",[["C","1/2"],["X","1/2"]]],["X","1/2",[["C","1/2"],["X","1/2"]]]]), R`$$\dfrac{1}{4} + \dfrac{1}{4} = \dfrac{1}{2}$$`]],
 ["Una urna tiene 3 bolas blancas y 7 negras. Se sacan dos sin devolver. ¿Qué probabilidad hay de que las dos sean negras?", [R`$$\dfrac{7}{10} \cdot \dfrac{6}{9} = \dfrac{42}{90} = \dfrac{7}{15}$$`]],
 ["La misma urna, con 3 blancas y 7 negras, devolviendo la primera. ¿Qué probabilidad hay de que las dos sean blancas?", [R`$$\dfrac{3}{10} \cdot \dfrac{3}{10} = \dfrac{9}{100}$$`]],
 ["Se saca una carta de una baraja de 40 y se lanza un dado. ¿Qué probabilidad hay de sacar un as y un número par?", [R`$$\dfrac{4}{40} \cdot \dfrac{3}{6} = \dfrac{1}{20}$$`]],
 ["Un jugador mete el 70 % de los penaltis. Tira 2. ¿Qué probabilidad hay de que meta alguno?", [R`$$1 - 0,3 \cdot 0,3 = 1 - 0,09 = 0,91$$`]],
 ["En una familia con tres hijos, ¿qué probabilidad hay de que sean todas niñas?", [R`$$\dfrac{1}{2} \cdot \dfrac{1}{2} \cdot \dfrac{1}{2} = \dfrac{1}{8}$$`]],
 ["De 100 clientes, 60 son mujeres. Pagan con tarjeta 45 mujeres y 20 hombres. ¿Qué probabilidad hay de que un cliente pague con tarjeta, sabiendo que es hombre?", ["Hay 40 hombres." + R`$$\dfrac{20}{40} = \dfrac{1}{2}$$`]],
 ["Con los mismos datos (60 mujeres y 40 hombres; con tarjeta, 45 mujeres y 20 hombres), un cliente ha pagado con tarjeta. ¿Qué probabilidad hay de que sea mujer?", ["Han pagado con tarjeta 65." + R`$$\dfrac{45}{65} = \dfrac{9}{13}$$`]]]}
]);
})();
window.TEMA.num = 10;
