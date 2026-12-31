/* 1.º ESO · Números enteros. f: fichas · e: ejercicios · o: qué ejercicios van detrás de cada ficha · c: 8 de clase */
(function(){
var I = K.it, R = K.recta;
K.tema("1.º ESO", "1eso.html", "Números enteros", "", [
{t:"Qué son los números enteros", d:"Positivos y negativos, la recta, el valor absoluto y el orden.",
 f:[
 ["Positivos, negativos y cero", "<p>Los <b>números enteros</b> son los positivos, el cero y los negativos.</p>$$\\ldots, -3, -2, -1, 0, 1, 2, 3, \\ldots$$<p>Sirven para lo que está a los dos lados de un cero:</p><ul><li>5 grados bajo cero: $-5$</li><li>Segundo sótano: $-2$</li><li>Tengo 20 €: $+20$, o solo 20</li><li>Debo 20 €: $-20$</li></ul>", R(-5,5,1,[[-4,"−4"],[3,"3"]])],
 ["Valor absoluto y opuesto", "<p>El <b>valor absoluto</b> es la distancia al cero. Nunca es negativo.</p>$$|{-4}| = 4 \\qquad |4| = 4$$<p>El <b>opuesto</b> está a la misma distancia del cero, al otro lado.</p>$$\\text{El opuesto de } 4 \\text{ es }{-4}$$$$\\text{El opuesto de }{-4} \\text{ es } 4$$<p class='tc-ojo'>El 0 es su propio opuesto.</p>", R(-5,5,1,[[-4,"−4"],[4,"4"]])],
 ["Ordenar", "<p>En la recta, es <b>mayor</b> el que está más a la <b>derecha</b>.</p>$$-4 < -1 < 0 < 3$$<ul><li>Cualquier positivo es mayor que cualquier negativo.</li><li>Entre dos negativos, es mayor el que está <b>más cerca</b> del cero.</li></ul><p class='tc-ojo'>$-1$ es mayor que $-4$: hace menos frío a −1 °C que a −4 °C.</p>", R(-5,5,1,[[-4,"−4"],[-1,"−1"],[3,"3"]])]],
 e:[
 ["Escribir con enteros", ...I("Escribe el número entero:", [["El submarino está a 120 m de profundidad","$-120$"],["El avión vuela a 9 000 m de altura","$+9000$"],["Aparco en el tercer sótano","$-3$"],["No me queda dinero ni debo nada","$0$"]])],
 ["Valor absoluto y opuesto", ...I("Calcula:", [["$|{-9}|$","$|{-9}| = 9$"],["$|6|$","$|6| = 6$"],["El opuesto de $-7$","$7$"],["Los números con valor absoluto 5","Hay dos, a distancia 5 del cero: $5$ y $-5$"]])],
 ["Ordenar", "Ordena de menor a mayor:$$3 \\qquad -5 \\qquad 0 \\qquad -2 \\qquad 1$$", ["Los negativos primero. El más alejado del cero es el menor.$$-5 < -2$$","Después el 0 y los positivos.$$-5 < -2 < 0 < 1 < 3$$"], R(-5,5,1,[])]],
 o:[[1],[2],[3]],
 c:[
 I("Escribe el número entero:", [["Debo 15 €","$-15$"],["Estamos a 8 °C bajo cero","$-8$"],["Subo 4 pisos desde la calle","$4$"]]),
 I("Calcula:", [["$|{-12}|$","$|{-12}| = 12$"],["$|0|$","$|0| = 0$"],["$|{+7}|$","$|{+7}| = 7$"]]),
 I("Escribe el opuesto:", [["de $8$","$-8$"],["de $-11$","$11$"],["de $0$","$0$"]]),
 I("Escribe $<$ o $>$:", [["$-3 \\;\\square\\; -8$","$-3 > -8$: el $-3$ está más cerca del cero."],["$-6 \\;\\square\\; 2$","$-6 < 2$"],["$0 \\;\\square\\; -1$","$0 > -1$"]]),
 ["Ordena de menor a mayor:$$-7 \\qquad 4 \\qquad -1 \\qquad 6 \\qquad -10$$", ["$$-10 < -7 < -1 < 4 < 6$$"]],
 ["¿Qué números señalan los puntos A, B y C?", ["A está 6 lugares a la izquierda del 0: $-6$.","B está 2 lugares a la izquierda: $-2$.","C está 5 a la derecha: $5$."], R(-7,6,1,[[-6,"A"],[-2,"B"],[5,"C"]])],
 ["Escribe todos los números enteros que hay entre $-4$ y $3$, sin contar los extremos.", ["$$-3, -2, -1, 0, 1, 2$$Son <b>6</b> números."]],
 I("¿Verdadero o falso?", [["Todo número negativo es menor que cero.","<b>Verdadero</b>."],["El valor absoluto de un número puede ser negativo.","<b>Falso</b>: es una distancia."],["$-20$ es mayor que $-2$.","<b>Falso</b>: está más a la izquierda."]])]},
{t:"Sumar y restar", d:"Con dos números, con varios y con paréntesis.",
 f:[
 ["Sumar dos enteros", "<ul><li><b>Mismo signo</b>: sumo los valores absolutos y dejo el signo.</li></ul>$$-3 - 5 = -8$$<ul><li><b>Distinto signo</b>: resto los valores absolutos, el mayor menos el menor, y pongo el signo del que tiene <b>mayor valor absoluto</b>.</li></ul>$$-7 + 4 = -3$$$$-2 + 6 = 4$$<p>Pensado con dinero: debo 7 € y tengo 4 €, así que todavía debo 3 €.</p>", R(-8,2,1,[[-7,"sale"],[-3,"llega"]])],
 ["Quitar paréntesis", "<ul><li>Delante hay un <b>más</b>: los signos de dentro no cambian.</li><li>Delante hay un <b>menos</b>: cambian todos los signos de dentro.</li></ul>$$5 + (-3) = 5 - 3 = 2$$$$5 - (-3) = 5 + 3 = 8$$<p class='tc-ojo'>Restar un número es sumar su opuesto.</p>", K.g("-(-3) = +3||-(+3) = -3||+(-3) = -3||+(+3) = +3")],
 ["Sumas y restas seguidas", "<p>Agrupo: los positivos por un lado y los negativos por otro.</p>$$4 - 9 + 6 - 3$$$$\\text{Positivos: } 4 + 6 = 10$$$$\\text{Negativos: } 9 + 3 = 12$$$$10 - 12 = -2$$<p>También puedo ir de izquierda a derecha. Sale lo mismo.</p>"]],
 e:[
 ["Dos números", ...I("Calcula:", ["-6-3","-9+4","8-13","-5+5"])],
 ["Con paréntesis", ...I("Quita el paréntesis y calcula:", [["$7 + (-10)$","$7 + (-10) = 7 - 10 = -3$"],["$-4 - (-9)$","$-4 - (-9) = -4 + 9 = 5$"],["$-2 - (+6)$","$-2 - (+6) = -2 - 6 = -8$"]])],
 ["Varios números", "Calcula agrupando: $-5 + 8 - 12 + 3 - 1$", ["Positivos:$$8 + 3 = 11$$","Negativos:$$5 + 12 + 1 = 18$$","$$11 - 18 = -7$$"]],
 ["Paréntesis con una operación dentro", ...K.una("Calcula:", "6-(4-9)+(-3+1)")]],
 o:[[1],[2,4],[3]],
 c:[
 I("Calcula:", ["-8+3","5-11","-4-7"]), I("Calcula:", ["-15+20","9-9-6","-1-1-1"]),
 I("Quita el paréntesis y calcula:", [["$3 - (-8)$","$3 + 8 = 11$"],["$-6 + (-2)$","$-6 - 2 = -8$"],["$-10 - (-4)$","$-10 + 4 = -6$"]]),
 ["Calcula agrupando: $7 - 10 + 2 - 5 + 4$", ["Positivos:$$7 + 2 + 4 = 13$$","Negativos:$$10 + 5 = 15$$","$$13 - 15 = -2$$"]],
 K.una("Calcula:", "10-(3+9)"), K.una("Calcula:", "-7+(2-6)-(-5)"),
 I("¿Qué número falta?", [["$-3 + \\square = 5$","$5 - (-3) = 5 + 3 = 8$. Falta el <b>8</b>."],["$4 - \\square = 9$","$4 - (-5) = 9$. Falta el <b>−5</b>."]]),
 ["Un alumno escribe $-8 + 3 = -11$. ¿Qué ha hecho mal?", ["Los signos son distintos: no se suman, se restan.","$8 - 3 = 5$, y el signo es el del 8, negativo.$$-8 + 3 = -5$$"]]]},
{t:"Multiplicar, dividir y combinar", d:"La regla de los signos y el orden de las operaciones.",
 f:[
 ["La regla de los signos", "<ul><li>Signos <b>iguales</b>: el resultado es <b>positivo</b>.</li><li>Signos <b>distintos</b>: el resultado es <b>negativo</b>.</li></ul>$$(-4) \\cdot (-3) = 12$$$$(-4) \\cdot 3 = -12$$$$(-20) : (-5) = 4$$$$20 : (-5) = -4$$<p class='tc-ojo'>Esta regla es para multiplicar y dividir, no para sumar: $-4 - 3 = -7$.</p>", K.g("(+) \\cdot (+) = +||(-) \\cdot (-) = +||(+) \\cdot (-) = -||(-) \\cdot (+) = -")],
 ["El orden de las operaciones", "<ol><li><b>Paréntesis</b>.</li><li><b>Multiplicaciones y divisiones</b>, de izquierda a derecha.</li><li><b>Sumas y restas</b>, de izquierda a derecha.</li></ol><p>En cada línea copio lo que aún no he hecho.</p>", K.g("5 - 3 \\cdot (-2)||= 5 - (-6)||= 5 + 6||= 11")]],
 e:[
 ["Multiplicar y dividir", ...I("Calcula:", ["(-7)*6","(-8)*(-5)","(-36) : 9","(-42) : (-6)"])],
 ["Varios factores", "Calcula: $(-2) \\cdot 5 \\cdot (-3)$", ["De izquierda a derecha.$$(-2) \\cdot 5 = -10$$","$$(-10) \\cdot (-3) = 30$$"]],
 ["Sin paréntesis de operación", ...K.una("Calcula:", "12 - 4*(-3) + (-10) : 5")],
 ["Con paréntesis", ...K.una("Calcula:", "(3-8)*(-4) - 6*(-1+3)")]],
 o:[[1,2],[3,4]],
 c:[
 I("Calcula:", ["(-9)*3","(-6)*(-7)","5*(-12)"]), I("Calcula:", ["(-45) : 5","(-28) : (-4)","60 : (-10)"]),
 I("¿Positivo o negativo? No hace falta calcular.", [["$(-31) \\cdot (-17)$","Signos iguales: <b>positivo</b>."],["$(-84) : 12$","Signos distintos: <b>negativo</b>."],["$(-2) \\cdot (-5) \\cdot (-7)$","Los dos primeros dan positivo, y por negativo da <b>negativo</b>."]]),
 K.una("Calcula:", "7 + 2*(-6)"), K.una("Calcula:", "-20 : 4 - 3*5"), K.una("Calcula:", "(-3)*(5-9) + 8"), K.una("Calcula:", "15 : (-3) - (-2)*(-4)"),
 ["¿Qué número multiplicado por $-6$ da 54?", ["Divido.$$54 : (-6) = -9$$","Compruebo.$$(-9) \\cdot (-6) = 54$$"]]]},
{t:"Problemas con números enteros", d:"Temperaturas, dinero, altura y profundidad.",
 f:[
 ["Traducir el enunciado", "<ul><li><b>Sube, gana, ingresa, avanza</b>: sumo.</li><li><b>Baja, pierde, gasta, retrocede</b>: resto.</li><li><b>Diferencia</b> entre dos valores: el mayor menos el menor.</li></ul><p>De $-4$ °C a 11 °C hay:</p>$$11 - (-4) = 11 + 4 = 15 \\text{ grados}$$<p class='tc-ojo'>Si hay valores a los dos lados del cero, la diferencia es mayor que cada uno de ellos.</p>", R(-6,12,1,[[-4,"−4"],[11,"11"]])],
 ["Si algo se repite, multiplico", "<p>Un buzo sale de la superficie y baja 3 metros cada minuto. A los 5 minutos:</p>$$5 \\cdot (-3) = -15$$<p>Está a 15 m de profundidad.</p><ol><li>Escribo el punto de partida.</li><li>Escribo los cambios con su signo.</li><li>Opero.</li><li>Contesto con una frase y sin signo raro: «a 15 m de profundidad», no «a −15 m de profundidad».</li></ol>"]],
 e:[
 ["Temperatura", "A las 7:00 hay $-3$ °C. Hasta mediodía sube 12 grados y por la noche baja 14. ¿Qué temperatura hay por la noche?", ["Parto de $-3$, sumo 12 y resto 14.$$-3 + 12 - 14$$","$$9 - 14 = -5$$Hay <b>5 grados bajo cero</b>."]],
 ["Diferencia", "Un pájaro vuela a 25 m sobre el mar y, justo debajo, un pez nada a 8 m de profundidad. ¿Qué distancia los separa?", ["El pájaro está a 25 y el pez a $-8$.$$25 - (-8) = 25 + 8 = 33$$Los separan <b>33 metros</b>."]],
 ["Cambios que se repiten", "Lola tiene 60 € en su hucha. Gasta 15 € cada semana durante 3 semanas y después le regalan 20 €. ¿Cuánto tiene?", ["Tres gastos de 15 €.$$60 - 3 \\cdot 15 + 20$$","$$60 - 45 + 20 = 35$$Tiene <b>35 €</b>."]]],
 o:[[1,2],[3]],
 c:[
 ["Un ascensor está en el segundo sótano y sube 7 plantas. ¿A qué planta llega?", ["$$-2 + 7 = 5$$Llega a la <b>quinta planta</b>."]],
 ["En Moscú hay $-11$ °C y en Málaga 14 °C. ¿Cuántos grados de diferencia hay?", ["$$14 - (-11) = 14 + 11 = 25$$Hay <b>25 grados</b> de diferencia."]],
 ["Tengo 18 € y debo 25 €. Si pago todo lo que puedo, ¿cómo me quedo?", ["$$18 - 25 = -7$$Todavía debo <b>7 €</b>."]],
 ["Un submarino está a 90 m de profundidad. Sube 35 m y después baja 20 m. ¿A qué profundidad está?", ["$$-90 + 35 - 20$$","$$-55 - 20 = -75$$Está a <b>75 m de profundidad</b>."]],
 ["Una cámara frigorífica está a 6 °C y baja 4 grados cada hora. ¿Qué temperatura marca a las 3 horas?", ["$$6 - 3 \\cdot 4 = 6 - 12 = -6$$Marca <b>−6 °C</b>."]],
 ["En un concurso se ganan 5 puntos por acierto y se pierden 3 por fallo. Marcos acierta 6 y falla 8. ¿Cuántos puntos tiene?", ["$$6 \\cdot 5 + 8 \\cdot (-3)$$","$$30 - 24 = 6$$Tiene <b>6 puntos</b>."]],
 ["La temperatura ha pasado de 4 °C a $-8$ °C en 6 horas, bajando lo mismo cada hora. ¿Cuánto ha bajado cada hora?", ["Ha cambiado:$$-8 - 4 = -12$$","$$-12 : 6 = -2$$Ha bajado <b>2 grados</b> cada hora."]],
 ["El emperador Augusto nació en el año 63 a. C. y murió en el 14 d. C., un poco antes de su cumpleaños. No hubo año 0. ¿Con cuántos años murió?", ["Si hubiera año 0, habrían pasado:$$14 - (-63) = 77$$","Como no lo hubo, es uno menos: 76. Y aún no los había cumplido, así que murió con <b>75 años</b>."]]]}
]);
TEMA.num = 2;
})();
