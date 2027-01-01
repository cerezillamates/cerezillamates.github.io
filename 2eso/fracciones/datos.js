/* 2.º ESO · Fracciones. Problemas como los de la relación y el control de clase. Las soluciones las hace K (assets/v2/calculos.js) */
(function(){
var I = K.it, B = K.barras;
K.tema("2.º ESO", "2eso.html", "Fracciones", "Operar con fracciones, también negativas, las operaciones combinadas con paréntesis y corchetes, y los problemas.", [
{t:"Operaciones con fracciones", d:"Simplificar, sumar, restar, multiplicar y dividir, con signos.",
 f:[
 ["Simplificar y comparar", "<p><b>Irreducible</b>: divido arriba y abajo entre el MCD.</p>$$\\dfrac{42}{56} = \\dfrac{42 : 14}{56 : 14} = \\dfrac{3}{4}$$<p><b>El signo</b> se pone delante o en el numerador:</p>$$\\dfrac{3}{-5} = \\dfrac{-3}{5} = -\\dfrac{3}{5}$$<p>Para <b>comparar</b>, denominador común. Con negativas, es mayor la que está más a la derecha.</p>", K.recta(-1,1,4,[[-.75,"-3/4"],[-.25,"-1/4"],[.5,"1/2"]])],
 ["Sumar y restar", "<ol><li>Quito paréntesis: $-\\left(-\\dfrac{a}{b}\\right) = +\\dfrac{a}{b}$</li><li>Denominador común: el <b>mcm</b>.</li><li>Opero los numeradores con sus signos.</li><li>Simplifico.</li></ol>", K.g("\\dfrac{1}{6} - \\dfrac{3}{4}||\\text{mcm}(6, 4) = 12||\\dfrac{2}{12} - \\dfrac{9}{12} = -\\dfrac{7}{12}")],
 ["Multiplicar y dividir", "<ul><li><b>Multiplicar</b>: en línea.</li><li><b>Dividir</b>: en cruz.</li></ul>$$\\dfrac{3}{4} \\cdot \\dfrac{2}{5} = \\dfrac{6}{20} = \\dfrac{3}{10}$$$$\\dfrac{3}{4} : \\dfrac{2}{5} = \\dfrac{15}{8}$$<p><b>Signos</b>: iguales, más; distintos, menos.</p><p><b>Inversa</b> de $\\dfrac{2}{5}$: es $\\dfrac{5}{2}$, porque al multiplicarlas da 1.</p><p class='tc-ojo'>Se puede simplificar antes de multiplicar.</p>"]],
 e:[
 ["Sumas con signos", ...K.sum("Calcula:", "5/12 - 7/8 + 1/6")],
 ["Productos y divisiones", ...I("Calcula y simplifica:", ["(-4/9)*3/8","(-5/6) : (-10/3)"])],
 ["Ordenar", "Ordena de menor a mayor:$$-\\dfrac{2}{3} \\qquad \\dfrac{1}{4} \\qquad -\\dfrac{5}{6}$$", ["$$\\text{mcm}(3, 4, 6) = 12$$","$$-\\dfrac{8}{12} \\qquad \\dfrac{3}{12} \\qquad -\\dfrac{10}{12}$$","$$-\\dfrac{5}{6} < -\\dfrac{2}{3} < \\dfrac{1}{4}$$"], K.recta(-1,1,12,[[-10/12,"-5/6"],[-8/12,"-2/3"],[3/12,"1/4"]])]],
 o:[[3],[1],[2]],
 c:[
 I("Simplifica hasta la irreducible:", [["$\\dfrac{36}{60}$","Entre 12: $\\dfrac{36}{60} = \\dfrac{3}{5}$"],["$\\dfrac{45}{75}$","Entre 15: $\\dfrac{45}{75} = \\dfrac{3}{5}$"],["$-\\dfrac{28}{70}$","Entre 14: $-\\dfrac{28}{70} = -\\dfrac{2}{5}$"]]),
 K.sum("Calcula:", "3/4 - 5/6"), K.sum("Calcula:", "2/9 + 1/6 - 1/2"),
 I("Calcula y simplifica:", ["(-2/3)*(-9/10)","5/7 : (-15/14)"]),
 I("Calcula:", [["$-\\dfrac{1}{2} - \\left(-\\dfrac{3}{5}\\right)$","$-\\dfrac{1}{2} + \\dfrac{3}{5} = -\\dfrac{5}{10} + \\dfrac{6}{10} = \\dfrac{1}{10}$"],["$\\dfrac{1}{4} + \\left(-\\dfrac{2}{3}\\right)$","$\\dfrac{1}{4} - \\dfrac{2}{3} = \\dfrac{3}{12} - \\dfrac{8}{12} = -\\dfrac{5}{12}$"]]),
 I("¿Cuál es mayor?", [["$\\dfrac{7}{10}$ o $\\dfrac{2}{3}$","$\\dfrac{21}{30}$ y $\\dfrac{20}{30}$: $\\dfrac{7}{10}$."],["$-\\dfrac{1}{2}$ o $-\\dfrac{3}{8}$","$-\\dfrac{4}{8}$ y $-\\dfrac{3}{8}$: está más a la derecha $-\\dfrac{3}{8}$."]]),
 K.sum("Calcula:", "3 - 7/4 + 1/8"),
 ["¿Por qué número hay que multiplicar $\\dfrac{4}{7}$ para que dé 1?", ["Por su inversa.$$\\dfrac{4}{7} \\cdot \\dfrac{7}{4} = \\dfrac{28}{28} = 1$$Es $\\dfrac{7}{4}$."]]]},
{t:"Operaciones combinadas", d:"La prioridad, los paréntesis y los corchetes.",
 f:[
 ["Prioridad de las operaciones", "<ol><li><b>Paréntesis</b> de dentro.</li><li><b>Corchetes</b>.</li><li><b>Potencias y raíces</b>.</li><li><b>Multiplicaciones y divisiones</b>, de izquierda a derecha.</li><li><b>Sumas y restas</b>.</li></ol><p>Una línea debajo de otra, copiando lo que aún no he hecho. Simplifica en cuanto puedas: las cuentas salen más pequeñas.</p><p class='tc-ojo'>$2 + 3 \\cdot \\dfrac{1}{5}$ no es $5 \\cdot \\dfrac{1}{5}$: primero multiplico.<br>El menos cambia el signo del paréntesis: $1 - \\left(\\dfrac{1}{2} - \\dfrac{3}{4}\\right) = 1 - \\left(-\\dfrac{1}{4}\\right) = 1 + \\dfrac{1}{4}$</p>", K.g("\\dfrac{1}{2} + \\dfrac{3}{4} \\cdot \\dfrac{2}{3}||= \\dfrac{1}{2} + \\dfrac{1}{2}||= 1")]],
 e:[
 ["Sin paréntesis", ...K.una("Calcula:", "2/3 + 5/6 : 5/2 - 1/4")],
 ["Con paréntesis", ...K.una("Calcula:", "(3/4 - 1/3) * 6/5 + 1/2")],
 ["Con corchetes", ...K.una("Calcula paso a paso y simplifica:", "8/3 + 1/2 : [2 - (1/3 + 5/6)]")],
 ["Otro con corchetes", ...K.una("Calcula paso a paso y simplifica:", "3/4 : [6 * (2/3 + 1/6) - 3]")]],
 o:[[1,2,3,4]],
 c:[
 K.una("Calcula:", "1/2 + 3/5 * 5/6"), K.una("Calcula:", "7/4 - 1/2 : 2/3"), K.una("Calcula:", "(1/2 + 1/3) : 5/4"), K.una("Calcula:", "1/2 - 3 * (1/4 - 2/3)"),
 K.una("Calcula:", "(2 - 3/5) * (1 - 2/7)"), K.una("Calcula:", "(1/2)^2 + 3/8 : 3/4"), K.una("Calcula:", "1 - [1/2 * (3/4 - 1/6)]"), K.una("Calcula:", "2/3 : [1/2 + (1 - 1/3)]")]},
{t:"Problemas: la parte y el total", d:"Fracción de una cantidad, hallar el total y cuántas veces cabe.",
 f:[
 ["Los pasos de siempre", "<ol><li>Leo y comprendo el enunciado.</li><li>Lo traduzco a fracciones.</li><li>Opero respetando la prioridad.</li><li>Interpreto y compruebo la solución, y la escribo con una frase.</li></ol><p class='tc-ojo'>La pregunta clave: ¿el número que me dan es el <b>total</b> o es una <b>parte</b>?</p>"],
 ["Conozco el total o conozco la parte", "<p><b>Conozco el total.</b> $\\dfrac{3}{4}$ de 80:</p>$$80 : 4 = 20$$$$20 \\cdot 3 = 60$$<p><b>Conozco la parte.</b> $\\dfrac{3}{4}$ del total son 60:</p>$$60 : 3 = 20$$$$20 \\cdot 4 = 80$$<p>En los dos casos busco primero <b>cuánto vale una parte</b>.</p>", B([[3,4,"3/4"]])],
 ["¿Cuántas veces cabe?", "<p>Llenar vasos, cortar trozos, dar pasos: es una <b>división</b>.</p><p>Frascos de $\\dfrac{1}{20}$ de litro con una botella de $\\dfrac{3}{4}$ de litro:</p>$$\\dfrac{3}{4} : \\dfrac{1}{20} = \\dfrac{3 \\cdot 20}{4 \\cdot 1} = \\dfrac{60}{4} = 15$$<p>Se llenan 15 frascos.</p>"]],
 e:[
 ["Fracción de una cantidad", "En una excursión de senderismo los alumnos han hecho los $\\dfrac{2}{3}$ de una marcha de 6 000 metros. ¿Qué distancia han recorrido? ¿Cuánto les falta?", ["Conozco el total." + K.de(2,3,6000,"m"), "Falta:$$6000 - 4000 = 2000 \\text{ m}$$Han recorrido <b>4 000 m</b> y les faltan <b>2 000 m</b>."], B([[2,3]])],
 ["El total, conociendo la parte", "Los $\\dfrac{2}{5}$ de los alumnos de mi clase de baile son 24. ¿Cuántos alumnos hay?", ["Conozco la parte: 2 de las 5 partes son 24 alumnos. " + K.total(2,5,24,"alumnos"), "Compruebo.$$60 : 5 \\cdot 2 = 24$$", "En la clase hay <b>60 alumnos</b>."], B([[2,5]])],
 ["Primero el total", "Los $\\dfrac{5}{6}$ de una mercancía cuestan 870 €. ¿Cuánto cuestan los $\\dfrac{2}{3}$ de esa mercancía?", ["Busco el total. " + K.total(5,6,870,"€"), "Ahora $\\dfrac{2}{3}$ del total." + K.de(2,3,1044,"€") + "Cuestan <b>696 €</b>."]],
 ["Cuántas veces cabe", "Un carpintero tiene un listón de $\\dfrac{14}{5}$ de metro. ¿Cuántas tablillas de $\\dfrac{2}{5}$ de metro puede cortar?", ["Cuántas veces cabe: división.$$\\dfrac{14}{5} : \\dfrac{2}{5} = \\dfrac{14 \\cdot 5}{5 \\cdot 2} = \\dfrac{70}{10} = 7$$Puede cortar <b>7 tablillas</b>."]]],
 o:[[1],[2,3],[4]],
 c:[
 ["Se dice que pasamos un tercio de la vida durmiendo. Si una persona vive 81 años, ¿cuántos años duerme?", ["$$81 : 3 = 27$$Duerme <b>27 años</b>."]],
 ["Anastasio se ha gastado $\\dfrac{3}{5}$ de su paga, que son 24 €. ¿Cuál es su paga?", ["Conozco la parte. " + K.total(3,5,24,"€"), "Su paga es de <b>40 €</b>."]],
 ["Un ciclista tiene que recorrer 42 km y ya ha hecho $\\dfrac{3}{7}$. ¿Cuántos kilómetros le faltan?", ["Ha hecho:" + K.de(3,7,42,"km"), "Le faltan:$$42 - 18 = 24 \\text{ km}$$", "Le faltan <b>24 km</b>."]],
 ["¿Cuántos vasos de $\\dfrac{1}{8}$ de litro se llenan con una botella de $\\dfrac{3}{4}$ de litro?", [...K.entre(3,4,1,8), "Se llenan <b>6 vasos</b>."]],
 ["Los $\\dfrac{7}{10}$ de un cine son 350 butacas. ¿Cuántas butacas hay en $\\dfrac{2}{5}$ del cine?", ["Primero el total. " + K.total(7,10,350,"butacas"), "Ahora $\\dfrac{2}{5}$ del total." + K.de(2,5,500,"butacas"), "En esa parte del cine hay <b>200 butacas</b>."]],
 ["Eva da pasos de $\\dfrac{3}{5}$ de metro. ¿Cuántos pasos da para recorrer 3 km?", ["3 km son 3 000 m. Cuántas veces cabe:$$3000 : \\dfrac{3}{5} = \\dfrac{3000 \\cdot 5}{3} = 5000$$Da <b>5 000 pasos</b>."]],
 ["He comprado $\\dfrac{3}{5}$ de un queso, que pesan 0,75 kg. ¿Cuánto pesa el queso entero?", ["Conozco la parte. $\\dfrac{1}{5}$ pesa:$$0,75 : 3 = 0,25 \\text{ kg}$$","El queso entero:$$0,25 \\cdot 5 = 1,25 \\text{ kg}$$", "El queso entero pesa <b>1,25 kg</b>."]],
 ["En una clase de 36 alumnos, $\\dfrac{1}{3}$ ha elegido Francés y $\\dfrac{1}{6}$ Alemán. ¿Cuántos alumnos estudian uno de esos idiomas?", ["$$\\dfrac{1}{3} + \\dfrac{1}{6} = \\dfrac{2}{6} + \\dfrac{1}{6} = \\dfrac{3}{6} = \\dfrac{1}{2}$$","La mitad de la clase:$$36 : 2 = 18 \\text{ alumnos}$$", "Estudian uno de esos idiomas <b>18 alumnos</b>."]]]},
{t:"Problemas: el resto", d:"Lo que queda, el resto de la suma, la diferencia y los repartos.",
 f:[
 ["La unidad menos lo gastado", "<p>El todo es <b>1</b>. Lo que queda es 1 menos lo que se ha usado.</p><p>«He gastado $\\dfrac{3}{8}$ y me quedan 20 €»:</p>$$1 - \\dfrac{3}{8} = \\dfrac{5}{8}$$<p>20 € son $\\dfrac{5}{8}$, no $\\dfrac{3}{8}$:</p>$$20 : 5 = 4$$$$4 \\cdot 8 = 32 \\text{ €}$$", B([[3,8,"gasto"],[5,8,"queda"]])],
 ["¿Del total o de lo que queda?", "<p>Lee despacio:</p><ul><li>«$\\dfrac{1}{3}$ y después $\\dfrac{1}{4}$ <b>del total</b>»: las <b>sumo</b>.</li></ul>$$\\dfrac{1}{3} + \\dfrac{1}{4} = \\dfrac{7}{12}$$<ul><li>«$\\dfrac{1}{3}$ y después $\\dfrac{1}{4}$ <b>de lo que queda</b>»: es fracción de fracción, se <b>multiplica</b>. Quedan $\\dfrac{2}{3}$:</li></ul>$$\\dfrac{1}{4} \\cdot \\dfrac{2}{3} = \\dfrac{2}{12} = \\dfrac{1}{6}$$"],
 ["La diferencia y las partes", "<p><b>Pasa de una fracción a otra</b>: lo añadido es la <b>resta</b>.</p><p>De $\\dfrac{1}{4}$ a $\\dfrac{1}{2}$ al echar 30 litros:</p>$$\\dfrac{1}{2} - \\dfrac{1}{4} = \\dfrac{1}{4}$$$$30 \\cdot 4 = 120 \\text{ L}$$<p><b>Una cantidad es fracción de otra</b>: cuento las <b>partes</b>.</p><p>Un pantalón y una gorra cuestan 50 €. La gorra, $\\dfrac{1}{4}$ del pantalón: 4 partes y 1 parte, en total 5.</p>$$50 : 5 = 10 \\text{ €}$$<p>La gorra cuesta 10 € y el pantalón, 40 €.</p>"]],
 e:[
 ["El total, conociendo lo que queda", "Juan ha gastado $\\dfrac{5}{12}$ del dinero que llevaba y vuelve a casa con 28 €. ¿Cuánto dinero tenía al salir? ¿Cuánto ha gastado?", ["Le queda:$$1 - \\dfrac{5}{12} = \\dfrac{12}{12} - \\dfrac{5}{12} = \\dfrac{7}{12}$$", "Los 28 € son $\\dfrac{7}{12}$. " + K.total(7,12,28,"€"), "Ha gastado:$$48 - 28 = 20 \\text{ €}$$Tenía <b>48 €</b> y ha gastado <b>20 €</b>."], B([[5,12,"gasto"],[7,12,"queda"]])],
 ["Suma de fracciones y el resto", "Un aventurero hace $\\dfrac{2}{5}$ de un viaje en todoterreno, $\\dfrac{1}{3}$ a caballo y el resto andando. Si andando recorre 80 km, ¿cuál es la longitud total?", ["Todoterreno y caballo:$$\\dfrac{2}{5} + \\dfrac{1}{3} = \\dfrac{6}{15} + \\dfrac{5}{15} = \\dfrac{11}{15}$$","Andando:$$1 - \\dfrac{11}{15} = \\dfrac{4}{15}$$","Los 80 km son $\\dfrac{4}{15}$. " + K.total(4,15,80,"km"), "El viaje tiene <b>300 km</b>."], B([[6,15,"viaje",5]])],
 ["Diferencia de fracciones", "Un silo está lleno de trigo hasta los $\\dfrac{3}{8}$ de su capacidad. Si se añaden 132 toneladas, se llena hasta los $\\dfrac{5}{6}$. ¿Cuál es la capacidad del silo?", ["Lo añadido es la diferencia.$$\\dfrac{5}{6} - \\dfrac{3}{8} = \\dfrac{20}{24} - \\dfrac{9}{24} = \\dfrac{11}{24}$$","Las 132 toneladas son $\\dfrac{11}{24}$. " + K.total(11,24,132,"t"), "La capacidad del silo es de <b>288 toneladas</b>."]],
 ["Una cantidad es fracción de otra", "Un ordenador y una impresora cuestan juntos 1 200 €. La impresora cuesta $\\dfrac{1}{5}$ del precio del ordenador. ¿Cuánto cuesta cada uno?", ["Si el ordenador son 5 partes, la impresora es 1 parte. En total, 6 partes.","$$1200 : 6 = 200 \\text{ €}$$","La impresora cuesta <b>200 €</b> y el ordenador:$$5 \\cdot 200 = 1000 \\text{ €}$$","Compruebo.$$1000 + 200 = 1200$$", "El ordenador cuesta <b>1000 €</b> y la impresora, <b>200 €</b>."], B([[5,5,"PC"],[1,5,"imp"]])],
 ["De lo que queda", "Luis gasta $\\dfrac{1}{4}$ de su paga en el cine y después $\\dfrac{2}{3}$ <b>de lo que le queda</b> en un juego. ¿Qué fracción de la paga le sobra? Si la paga es de 40 €, ¿cuánto dinero es?", ["Después del cine le queda:$$1 - \\dfrac{1}{4} = \\dfrac{3}{4}$$","Si gasta $\\dfrac{2}{3}$ de lo que le queda, le sobra $\\dfrac{1}{3}$ de $\\dfrac{3}{4}$.$$\\dfrac{1}{3} \\cdot \\dfrac{3}{4} = \\dfrac{1}{4}$$","$$40 : 4 = 10 \\text{ €}$$Le sobra $\\dfrac{1}{4}$ de la paga, <b>10 €</b>."]]],
 o:[[1,2],[5],[3,4]],
 c:[
 ["En una excursión van $\\dfrac{3}{4}$ de los alumnos de 2.º y se quedan 36. ¿Cuántos alumnos hay en 2.º?", ["Se quedan $1 - \\dfrac{3}{4} = \\dfrac{1}{4}$, que son 36.","$$36 \\cdot 4 = 144 \\text{ alumnos}$$", "En 2.º hay <b>144 alumnos</b>."]],
 ["La familia de Silvia gasta $\\dfrac{1}{3}$ de sus ingresos en vivienda y $\\dfrac{3}{7}$ en alimentación. ¿Qué fracción le queda?", ["$$\\dfrac{1}{3} + \\dfrac{3}{7} = \\dfrac{7}{21} + \\dfrac{9}{21} = \\dfrac{16}{21}$$","$$1 - \\dfrac{16}{21} = \\dfrac{5}{21}$$", "Le quedan $\\dfrac{5}{21}$ de sus ingresos."]],
 ["Una camisa rebajada $\\dfrac{1}{5}$ de su precio cuesta 24 €. ¿Cuánto costaba antes?", ["Pago $1 - \\dfrac{1}{5} = \\dfrac{4}{5}$ del precio. " + K.total(4,5,24,"€"), "La camisa costaba <b>30 €</b>."]],
 ["En un hotel, $\\dfrac{1}{2}$ de las habitaciones están en la primera planta, $\\dfrac{1}{3}$ en la segunda y las 10 restantes en el ático. ¿Cuántas habitaciones hay?", ["$$\\dfrac{1}{2} + \\dfrac{1}{3} = \\dfrac{3}{6} + \\dfrac{2}{6} = \\dfrac{5}{6}$$","Ático: $1 - \\dfrac{5}{6} = \\dfrac{1}{6}$, que son 10.$$10 \\cdot 6 = 60 \\text{ habitaciones}$$", "En el hotel hay <b>60 habitaciones</b>."]],
 ["Ana, Álex y Raquel se reparten 1 800 €: a Ana le toca $\\dfrac{1}{3}$, a Álex $\\dfrac{2}{5}$ y a Raquel el resto. ¿Cuánto recibe Raquel?", ["Ana:$$1800 : 3 = 600 \\text{ €}$$Álex:" + K.de(2,5,1800,"€"), "Raquel:$$1800 - 600 - 720 = 480 \\text{ €}$$", "Raquel recibe <b>480 €</b>."]],
 ["Un tonel tiene aceite hasta $\\dfrac{1}{4}$ de su capacidad. Se echan 40 litros y queda lleno hasta los $\\dfrac{2}{3}$. ¿Cuál es su capacidad?", ["Lo añadido es la diferencia.$$\\dfrac{2}{3} - \\dfrac{1}{4} = \\dfrac{8}{12} - \\dfrac{3}{12} = \\dfrac{5}{12}$$","Los 40 litros son $\\dfrac{5}{12}$. " + K.total(5,12,40,"L"), "La capacidad del tonel es de <b>96 litros</b>."]],
 ["Un abrigo y una falda cuestan juntos 150 €. La falda cuesta $\\dfrac{2}{3}$ de lo que cuesta el abrigo. ¿Cuánto cuesta cada prenda?", ["Si el abrigo son 3 partes, la falda son 2. En total, 5 partes.$$150 : 5 = 30 \\text{ €}$$","$$3 \\cdot 30 = 90 \\text{ €}$$$$2 \\cdot 30 = 60 \\text{ €}$$", "El abrigo cuesta <b>90 €</b> y la falda, <b>60 €</b>."]],
 ["De un depósito de 600 litros se saca $\\dfrac{1}{6}$ y después $\\dfrac{3}{4}$ <b>de lo que queda</b>. ¿Cuántos litros quedan al final?", ["Saco:$$600 : 6 = 100 \\text{ L}$$Quedan 500 L.","Ahora $\\dfrac{3}{4}$ de 500." + K.de(3,4,500,"L"), "$$500 - 375 = 125 \\text{ L}$$Quedan <b>125 litros</b>."]]]}
]);
var V = "https://www.youtube.com/watch?v=";
TEMA.videos = [["Operaciones combinadas con fracciones (Susi Profe)", V+"LPU8VKaCZ8U"],["Fracción de una cantidad (Susi Profe)", V+"LcbJWMqiWl4"],["Problemas con fracciones (Susi Profe)", V+"2tIvQrO2gps"],["Consejos para resolver problemas (Profe Alex)", V+"ZBMUyM_dsx8"]];
})();
window.TEMA.num = 3;   /* número del tema en el curso */
