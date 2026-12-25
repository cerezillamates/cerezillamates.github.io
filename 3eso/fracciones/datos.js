/* 3.º ESO · MCD, mcm y fracciones. Las soluciones las hace K (assets/v2/calculos.js) */
(function(){
var I = K.it, B = K.barras, q = (a, b) => K.sim(a, b);
K.tema("3.º ESO", "3eso.html", "MCD, mcm y fracciones", "Repaso rápido de la divisibilidad, operaciones combinadas con potencias, paso de decimal a fracción y problemas.", [
{t:"MCD y mcm", d:"Repaso de la factorización y problemas para decidir cuál se usa.",
 f:[
 ["La regla", "<ol><li>Descompongo en factores primos.</li><li><b>MCD</b>: factores <b>comunes</b> con el <b>menor</b> exponente.</li><li><b>mcm</b>: factores <b>comunes y no comunes</b> con el <b>mayor</b> exponente.</li></ol><p>Con dos números:</p>$$\\text{MCD} \\cdot \\text{mcm} = a \\cdot b$$<p>El <b>MCD</b> sirve para simplificar una fracción de una vez. El <b>mcm</b>, para sumar y restar.</p>", K.gr(90, 168)],
 ["Problemas", "<ul><li><b>MCD</b>: partes iguales, las mayores posibles, sin que sobre.</li><li><b>mcm</b>: cosas que se repiten y vuelven a coincidir.</li></ul><p class='tc-ojo'>Si las unidades no son iguales, primero las paso a la misma.</p><p>Con decimales, cambio de unidad para trabajar con enteros: 1,2 m y 0,9 m son 120 cm y 90 cm.</p>"]],
 e:[
 ["Tres números", "Calcula el MCD y el mcm de 90, 126 y 168.", K.ambos(90,126,168)],
 ["Con decimales", "Se quiere cubrir una pared de 4,2 m por 2,7 m con placas cuadradas iguales, lo más grandes posible, sin cortar ninguna. ¿Cuánto mide el lado y cuántas hacen falta?", ["Paso a centímetros: 420 cm y 270 cm. Partes iguales: <b>MCD</b>.", ...K.mcd(420,270), "Lado: <b>30 cm</b>. A lo ancho caben $420 : 30 = 14$ y a lo alto $270 : 30 = 9$.$$14 \\cdot 9 = 126 \\text{ placas}$$", "El lado mide 30 cm y hacen falta <b>126 placas</b>."]],
 ["Con horas", "Tres autobuses salen de la estación cada 15, 20 y 36 minutos. Coinciden a las 8:00. ¿A qué hora vuelven a coincidir los tres?", ["Coincidir: <b>mcm</b>.", ...K.mcm(15,20,36), "180 minutos son 3 horas: a las <b>11:00</b>."]]],
 o:[[1],[2,3]],
 c:[
 ["Calcula el MCD y el mcm de 132 y 220.", K.ambos(132,220)], ["Calcula el MCD y el mcm de 54, 72 y 108.", K.ambos(54,72,108)],
 ["Simplifica $\\dfrac{168}{252}$ usando el MCD.", [...K.mcd(168,252), "Divido arriba y abajo entre 84.$$\\dfrac{168}{252} = \\dfrac{2}{3}$$"]],
 ["El producto de dos números es 1 944 y su mcm es 108. ¿Cuál es su MCD?", ["$$\\text{MCD} \\cdot \\text{mcm} = a \\cdot b$$","$$\\text{MCD} = 1944 : 108 = 18$$"]],
 ["Se tienen 2,4 m de cinta roja y 1,8 m de cinta azul. Se cortan en trozos iguales, lo más largos posible, sin que sobre nada. ¿Cuántos trozos salen?", ["240 cm y 180 cm. Partes iguales: <b>MCD</b>.", ...K.mcd(240,180), "$$240 : 60 = 4 \\qquad 180 : 60 = 3$$Salen <b>7 trozos</b> de 60 cm."]],
 ["Un satélite da una vuelta a la Tierra en 90 minutos y otro en 2 horas. ¿Cada cuántas horas vuelven a coincidir?", ["2 horas son 120 minutos. Coincidir: <b>mcm</b>.", ...K.mcm(90,120), "360 minutos son <b>6 horas</b>."]],
 ["En una biblioteca hay menos de 500 libros. Si se agrupan de 8 en 8, de 12 en 12 o de 18 en 18, siempre sobran 5. ¿Cuál es el mayor número de libros que puede haber?", ["Sin los 5, es múltiplo de los tres.", ...K.mcm(8,12,18), "El mayor múltiplo de 72 que no se pasa:$$72 \\cdot 6 = 432$$$$432 + 5 = 437 \\text{ libros}$$", "Puede haber <b>437 libros</b>, como mucho."]],
 ["Hay 180 botellas de agua, 144 bocadillos y 108 piezas de fruta. Se hacen bolsas iguales, el mayor número posible, sin que sobre nada. ¿Qué lleva cada una?", ["Partes iguales: <b>MCD</b>.", ...K.mcd(180,144,108), "36 bolsas. Cada una lleva 5 botellas, 4 bocadillos y 3 piezas de fruta."]]]},
{t:"Operaciones combinadas", d:"Con paréntesis, corchetes y potencias.",
 f:[
 ["El orden", "<ol><li>Paréntesis y corchetes, de dentro hacia fuera.</li><li>Potencias y raíces.</li><li>Multiplicaciones y divisiones, de izquierda a derecha.</li><li>Sumas y restas.</li></ol><p class='tc-ojo'>En las divisiones seguidas mandan las de la izquierda:</p>$$\\dfrac{1}{2} : \\dfrac{1}{3} \\cdot \\dfrac{1}{4} = \\dfrac{3}{2} \\cdot \\dfrac{1}{4} = \\dfrac{3}{8}$$", K.g("\\left(\\dfrac{1}{2}\\right)^2 + \\dfrac{3}{4} : \\dfrac{3}{5}||= \\dfrac{1}{4} + \\dfrac{5}{4}||= \\dfrac{6}{4} = \\dfrac{3}{2}")],
 ["Fracción de fracciones", "<p>Un «castillo» es una <b>división</b>: lo de arriba entre lo de abajo.</p>$$\\dfrac{\\;\\dfrac{2}{3}\\;}{\\;\\dfrac{4}{5}\\;} = \\dfrac{2}{3} : \\dfrac{4}{5} = \\dfrac{10}{12} = \\dfrac{5}{6}$$<ol><li>Calculo todo el numerador.</li><li>Calculo todo el denominador.</li><li>Divido.</li></ol>"]],
 e:[
 ["Con potencias", ...K.una("Calcula:", "(2/3)^2 : 4/3 + 1/2 * (1 - 5/6)")],
 ["Con corchetes", ...K.una("Calcula:", "3/2 - [1/4 + 2*(1/3 - 1/2)] : 1/6")],
 ["Un castillo", "Calcula:$$\\dfrac{\\;1 - \\dfrac{1}{4}\\;}{\\;\\dfrac{1}{2} + \\dfrac{1}{3}\\;}$$", ["Numerador:$$1 - \\dfrac{1}{4} = \\dfrac{3}{4}$$","Denominador:$$\\dfrac{1}{2} + \\dfrac{1}{3} = \\dfrac{3}{6} + \\dfrac{2}{6} = \\dfrac{5}{6}$$","Divido.$$\\dfrac{3}{4} : \\dfrac{5}{6} = \\dfrac{18}{20} = \\dfrac{9}{10}$$"]]],
 o:[[1,2],[3]],
 c:[
 K.una("Calcula:", "5/6 - 2/3 * 3/8 + 1/4"), K.una("Calcula:", "(-1/2)^3 + 3/4 : 2"), K.una("Calcula:", "(3/5 - 1/2) : (1/4 - 3/10)"), K.una("Calcula:", "2/3 : 4/9 * 1/6"),
 K.una("Calcula:", "1/3 - [2 - (1/2 + 3/4)]"), K.una("Calcula:", "[(1/2 - 1/3)^2 + 1/4] : 5/9"), K.una("Calcula:", "(1 - 1/3)^2 * 9/8 - 3/4"),
 ["Calcula:$$\\dfrac{\\;2 - \\dfrac{1}{5}\\;}{\\;\\dfrac{3}{10}\\;}$$", ["Numerador:$$2 - \\dfrac{1}{5} = \\dfrac{9}{5}$$","Divido.$$\\dfrac{9}{5} : \\dfrac{3}{10} = \\dfrac{90}{15} = 6$$"]]]},
{t:"Decimales y fracciones", d:"Decimales exactos y periódicos, y su fracción generatriz.",
 f:[
 ["Tipos de decimales", "<p>Al dividir numerador entre denominador sale un decimal:</p><ul><li><b>Exacto</b>: termina. $\\dfrac{3}{8} = 0,375$</li><li><b>Periódico puro</b>: se repite desde la coma. $\\dfrac{5}{11} = 0{,}\\overgroup{45}$</li><li><b>Periódico mixto</b>: hay cifras antes del periodo. $\\dfrac{7}{6} = 1,1\\overgroup{6}$</li></ul><p>Con la fracción <b>irreducible</b>, miro los factores del denominador:</p>" + TABLA([["Solo 2 y 5","exacto"],["Ni 2 ni 5","periódico puro"],["2 o 5, y otros","periódico mixto"]])],
 ["Fracción generatriz", "<p><b>Exacto</b>: el número sin coma, entre un 1 y tantos ceros como decimales.</p>$$2,35 = \\dfrac{235}{100} = \\dfrac{47}{20}$$<p><b>Periódico</b>: el número entero sin coma, <b>menos</b> lo que va antes del periodo, entre tantos <b>9</b> como cifras del periodo y tantos <b>0</b> como cifras entre la coma y el periodo.</p>$$1{,}\\overgroup{24} = \\dfrac{124 - 1}{99} = \\dfrac{123}{99} = \\dfrac{41}{33}$$$$0,1\\overgroup{6} = \\dfrac{16 - 1}{90} = \\dfrac{15}{90} = \\dfrac{1}{6}$$"],
 ["De dónde sale", "<p>Con $x = 1{,}\\overgroup{24}$, multiplico por 100 para que pase un periodo delante de la coma, y resto.</p>", K.g("100x = 124{,}\\overgroup{24}||\\phantom{100}x = \\phantom{12}1{,}\\overgroup{24}||99x = 123||x = \\dfrac{123}{99} = \\dfrac{41}{33}")]],
 e:[
 ["¿Qué tipo de decimal es?", ...I("Sin hacer la división, di qué tipo de decimal sale:", [["$\\dfrac{7}{40}$","$40 = 2^3 \\cdot 5$, solo 2 y 5: <b>exacto</b>."],["$\\dfrac{4}{21}$","$21 = 3 \\cdot 7$, ni 2 ni 5: <b>periódico puro</b>."],["$\\dfrac{9}{12}$","Primero simplifico: $\\dfrac{9}{12} = \\dfrac{3}{4}$, y $4 = 2^2$: <b>exacto</b>."]])],
 ["Hallar la generatriz", ...I("Escribe como fracción irreducible:", [["$0,48$",`$\\dfrac{48}{100} = \\dfrac{12}{25}$`],["$2{,}\\overgroup{3}$","$\\dfrac{23 - 2}{9} = \\dfrac{21}{9} = \\dfrac{7}{3}$"],["$0,2\\overgroup{7}$","$\\dfrac{27 - 2}{90} = \\dfrac{25}{90} = \\dfrac{5}{18}$"]])],
 ["Operar con decimales periódicos", "Calcula y da el resultado como fracción:$$1{,}\\overgroup{6} + 0,25 \\cdot 0{,}\\overgroup{4}$$", ["Paso todo a fracción.$$1{,}\\overgroup{6} = \\dfrac{16 - 1}{9} = \\dfrac{15}{9} = \\dfrac{5}{3}$$$$0,25 = \\dfrac{1}{4}$$$$0{,}\\overgroup{4} = \\dfrac{4}{9}$$","Primero la multiplicación.$$\\dfrac{5}{3} + \\dfrac{1}{4} \\cdot \\dfrac{4}{9} = \\dfrac{5}{3} + \\dfrac{1}{9}$$","$$\\dfrac{15}{9} + \\dfrac{1}{9} = \\dfrac{16}{9}$$"]],
 ["Con la x", "Halla la fracción generatriz de $2,\\overgroup{36}$ multiplicando por 100 y restando.", ["Llamo $x$ al número.$$x = 2{,}\\overgroup{36}$$","El periodo tiene dos cifras: multiplico por 100.$$100x = 236{,}\\overgroup{36}$$","Resto y se va el periodo.$$99x = 234$$","Despejo y simplifico.$$x = \\dfrac{234}{99} = \\dfrac{26}{11}$$"]]],
 o:[[1],[2,3],[4]],
 c:[
 I("¿Qué tipo de decimal sale?", [["$\\dfrac{11}{25}$","$25 = 5^2$: <b>exacto</b>."],["$\\dfrac{5}{9}$","$9 = 3^2$: <b>periódico puro</b>."],["$\\dfrac{7}{15}$","$15 = 3 \\cdot 5$: <b>periódico mixto</b>."]]),
 I("Escribe como fracción irreducible:", [["$0,36$","$\\dfrac{36}{100} = \\dfrac{9}{25}$"],["$3,2$","$\\dfrac{32}{10} = \\dfrac{16}{5}$"]]),
 I("Escribe como fracción irreducible:", [["$0{,}\\overgroup{5}$","$\\dfrac{5}{9}$"],["$1{,}\\overgroup{8}$","$\\dfrac{18 - 1}{9} = \\dfrac{17}{9}$"],["$0{,}\\overgroup{27}$","$\\dfrac{27}{99} = \\dfrac{3}{11}$"]]),
 I("Escribe como fracción irreducible:", [["$0,8\\overgroup{3}$","$\\dfrac{83 - 8}{90} = \\dfrac{75}{90} = \\dfrac{5}{6}$"],["$1,2\\overgroup{4}$","$\\dfrac{124 - 12}{90} = \\dfrac{112}{90} = \\dfrac{56}{45}$"]]),
 ["Pasa $\\dfrac{13}{6}$ a decimal y di qué tipo es.", ["$13 : 6$ da 2 y resto 1; sigo: 1, resto 4; 6, resto 4; 6…$$\\dfrac{13}{6} = 2,1\\overgroup{6}$$","Hay un 1 antes del periodo: <b>periódico mixto</b>."]],
 ["Calcula como fracción: $0{,}\\overgroup{3} + 0,5$", ["$$0{,}\\overgroup{3} = \\dfrac{3}{9} = \\dfrac{1}{3} \\qquad 0,5 = \\dfrac{1}{2}$$","$$\\dfrac{1}{3} + \\dfrac{1}{2} = \\dfrac{2}{6} + \\dfrac{3}{6} = \\dfrac{5}{6}$$"]],
 ["Calcula como fracción: $2{,}\\overgroup{6} : 0,8$", ["$$2{,}\\overgroup{6} = \\dfrac{26 - 2}{9} = \\dfrac{24}{9} = \\dfrac{8}{3} \\qquad 0,8 = \\dfrac{4}{5}$$","$$\\dfrac{8}{3} : \\dfrac{4}{5} = \\dfrac{40}{12} = \\dfrac{10}{3}$$"]],
 ["¿Es verdad que $0{,}\\overgroup{9} = 1$? Compruébalo con la generatriz.", ["$$0{,}\\overgroup{9} = \\dfrac{9 - 0}{9} = \\dfrac{9}{9} = 1$$<b>Sí</b>, son el mismo número."]]]},
{t:"Problemas de fracciones", d:"Del total, de lo que queda y problemas de trabajo.",
 f:[
 ["Tres preguntas antes de operar", "<ol><li>¿Me dan el <b>total</b> o una <b>parte</b>?</li><li>¿La segunda fracción es del <b>total</b> o de <b>lo que queda</b>?</li><li>¿Qué fracción representa el dato con unidades?</li></ol><p>«De lo que queda» se <b>multiplica</b>. Gasto $\\dfrac{1}{4}$ y después $\\dfrac{1}{3}$ de lo que queda:</p>$$\\dfrac{1}{3} \\cdot \\dfrac{3}{4} = \\dfrac{1}{4}$$", B([[1,4,"1.º"],[1,4,"2.º",1]])],
 ["El método de lo que va quedando", "<p>En vez de calcular lo gastado cada vez, sigo <b>lo que queda</b>:</p><ul><li>Gasto $\\dfrac{1}{4}$: me quedan $\\dfrac{3}{4}$.</li><li>Gasto $\\dfrac{1}{3}$ de lo que queda: me quedan $\\dfrac{2}{3}$ de $\\dfrac{3}{4}$.</li></ul>$$\\dfrac{2}{3} \\cdot \\dfrac{3}{4} = \\dfrac{6}{12} = \\dfrac{1}{2}$$<p class='tc-ojo'>Es más corto y se falla menos.</p>"]],
 e:[
 ["De lo que queda", "Marta gasta $\\dfrac{2}{5}$ de su dinero en ropa y $\\dfrac{1}{3}$ <b>de lo que le queda</b> en un libro. Aún tiene 36 €. ¿Cuánto tenía al principio?", ["Después de la ropa quedan:$$1 - \\dfrac{2}{5} = \\dfrac{3}{5}$$","Después del libro quedan $\\dfrac{2}{3}$ de eso.$$\\dfrac{2}{3} \\cdot \\dfrac{3}{5} = \\dfrac{6}{15} = \\dfrac{2}{5}$$","Los 36 € son $\\dfrac{2}{5}$. " + K.total(2,5,36,"€") + "Tenía <b>90 €</b>."], B([[2,5,"ropa"],[2,5,"libro",1]])],
 ["El resto", "En un congreso, $\\dfrac{1}{6}$ de los científicos son españoles, $\\dfrac{1}{4}$ franceses, $\\dfrac{3}{8}$ alemanes y los 25 restantes, italianos. ¿Cuántos científicos hay?", ["$$\\dfrac{1}{6} + \\dfrac{1}{4} + \\dfrac{3}{8} = \\dfrac{4}{24} + \\dfrac{6}{24} + \\dfrac{9}{24} = \\dfrac{19}{24}$$","Italianos:$$1 - \\dfrac{19}{24} = \\dfrac{5}{24}$$","Los 25 son $\\dfrac{5}{24}$. " + K.total(5,24,25,"científicos"), "Hay <b>120 científicos</b>."]],
 ["Dos grifos", "Un grifo llena un depósito en 3 horas y otro en 6 horas. ¿Cuánto tardan los dos juntos?", ["En 1 hora el primero llena $\\dfrac{1}{3}$ y el segundo $\\dfrac{1}{6}$.$$\\dfrac{1}{3} + \\dfrac{1}{6} = \\dfrac{2}{6} + \\dfrac{1}{6} = \\dfrac{3}{6} = \\dfrac{1}{2}$$","Llenan medio depósito cada hora.$$1 : \\dfrac{1}{2} = 2 \\text{ horas}$$", "Juntos tardan <b>2 horas</b>."]]],
 o:[[2,3],[1]],
 c:[
 ["De una finca se vende $\\dfrac{3}{8}$ y se alquila $\\dfrac{2}{5}$ <b>de lo que queda</b>. ¿Qué fracción de la finca queda libre?", ["Después de vender quedan $\\dfrac{5}{8}$.","Después de alquilar quedan $\\dfrac{3}{5}$ de eso.$$\\dfrac{3}{5} \\cdot \\dfrac{5}{8} = \\dfrac{15}{40} = \\dfrac{3}{8}$$", "Queda libre $\\dfrac{3}{8}$ de la finca."]],
 ["Un viajero hace $\\dfrac{2}{7}$ de su viaje el primer día, $\\dfrac{3}{10}$ el segundo y $\\dfrac{5}{14}$ el tercero. El cuarto termina con 20 km. ¿Cuánto mide el viaje?", ["$$\\dfrac{2}{7} + \\dfrac{3}{10} + \\dfrac{5}{14} = \\dfrac{20}{70} + \\dfrac{21}{70} + \\dfrac{25}{70} = \\dfrac{66}{70}$$","Quedan $\\dfrac{4}{70} = \\dfrac{2}{35}$. " + K.total(2,35,20,"km"), "El viaje mide <b>350 km</b>."]],
 ["Una pelota rebota cada vez hasta $\\dfrac{3}{5}$ de la altura anterior. Si cae desde 125 cm, ¿a qué altura llega en el tercer rebote?", ["Tres veces fracción de fracción.$$125 \\cdot \\left(\\dfrac{3}{5}\\right)^3 = 125 \\cdot \\dfrac{27}{125}$$","$$= 27 \\text{ cm}$$", "En el tercer rebote llega a <b>27 cm</b>."]],
 ["Un pintor pinta una casa en 10 días y otro en 15. ¿Cuántos días tardan juntos?", ["En un día:$$\\dfrac{1}{10} + \\dfrac{1}{15} = \\dfrac{3}{30} + \\dfrac{2}{30} = \\dfrac{5}{30} = \\dfrac{1}{6}$$","Tardan <b>6 días</b>."]],
 ["Un depósito está lleno hasta $\\dfrac{2}{3}$. Se sacan 40 litros y queda en $\\dfrac{1}{4}$. ¿Qué capacidad tiene?", ["Los 40 litros son la diferencia.$$\\dfrac{2}{3} - \\dfrac{1}{4} = \\dfrac{8}{12} - \\dfrac{3}{12} = \\dfrac{5}{12}$$", K.total(5,12,40,"L"), "El depósito tiene una capacidad de <b>96 litros</b>."]],
 ["He leído $\\dfrac{1}{4}$ de un libro, después $\\dfrac{2}{3}$ de lo que me quedaba y me faltan 60 páginas. ¿Cuántas páginas tiene?", ["Me quedan $\\dfrac{3}{4}$, y después $\\dfrac{1}{3}$ de eso.$$\\dfrac{1}{3} \\cdot \\dfrac{3}{4} = \\dfrac{3}{12} = \\dfrac{1}{4}$$","60 páginas son $\\dfrac{1}{4}$.$$60 \\cdot 4 = 240 \\text{ páginas}$$", "El libro tiene <b>240 páginas</b>."]],
 ["Los $\\dfrac{3}{4}$ de los $\\dfrac{2}{5}$ de una cantidad son 27. ¿Cuál es la cantidad?", ["$$\\dfrac{3}{4} \\cdot \\dfrac{2}{5} = \\dfrac{6}{20} = \\dfrac{3}{10}$$","27 son $\\dfrac{3}{10}$. " + K.total(3,10,27), "La cantidad es <b>90</b>."]],
 ["Con 6 litros de aceite se llenan botellas de $\\dfrac{3}{4}$ de litro. Si se vende $\\dfrac{5}{8}$ de las botellas, ¿cuántas quedan?", ["$$6 : \\dfrac{3}{4} = \\dfrac{24}{3} = 8 \\text{ botellas}$$","Quedan $1 - \\dfrac{5}{8} = \\dfrac{3}{8}$ de 8: <b>3 botellas</b>."]]]}
]);
})();
window.TEMA.num = 1;   /* número del tema en el curso */
