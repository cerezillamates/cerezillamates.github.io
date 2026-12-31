/* 2.º ESO · Números enteros */
(function(){
var I = K.it, R = K.recta;
K.tema("2.º ESO", "2eso.html", "Números enteros", "", [
{t:"Sumas, restas y paréntesis", d:"Repaso del orden y del valor absoluto, y quitar paréntesis y corchetes.",
 f:[
 ["Orden y valor absoluto", "<p>En la recta, es mayor el que está más a la derecha.</p>$$-6 < -2 < 0 < 5$$<p>El <b>valor absoluto</b> es la distancia al cero:</p>$$|{-6}| = 6$$<p>La <b>distancia</b> entre dos números es el valor absoluto de su resta:</p>$$|{-6} - 5| = |{-11}| = 11$$", R(-7,7,1,[[-6,"−6"],[-2,"−2"],[5,"5"]])],
 ["Quitar paréntesis", "<p>Dos caminos, y los dos dan lo mismo:</p><ul><li><b>Operar dentro</b> y después quitar el paréntesis.</li></ul>$$7 - (3 - 8) = 7 - (-5) = 7 + 5 = 12$$<ul><li><b>Quitar primero</b> el paréntesis: con un menos delante, cambian <b>todos</b> los signos de dentro.</li></ul>$$7 - (3 - 8) = 7 - 3 + 8 = 12$$<p class='tc-ojo'>El primer número de dentro también cambia: el 3 pasa a $-3$.</p>"],
 ["Corchetes", "<p>De dentro hacia fuera: primero el paréntesis y después el corchete.</p>", K.g("4 - [2 - (6 - 9)]||= 4 - [2 - (-3)]||= 4 - 5||= -1")]],
 e:[
 ["Ordenar y distancia", ...I("Contesta:", [["Ordena $-7$, $3$, $-9$, $0$, $-1$ de mayor a menor","$3 > 0 > -1 > -7 > -9$"],["¿Qué distancia hay entre $-8$ y $5$?","$|{-8} - 5| = |{-13}| = 13$"]])],
 ["De dos formas", "Calcula de las dos formas: $-5 - (4 - 11) + (-6 + 2)$", ["Operando dentro.$$-5 - (-7) + (-4) = -5 + 7 - 4 = -2$$","Quitando los paréntesis.$$-5 - 4 + 11 - 6 + 2 = 13 - 15 = -2$$"]],
 ["Con corchetes", ...K.una("Calcula:", "3 - [5 - (2-10) + 1]")]],
 o:[[1],[2],[3]],
 c:[
 I("Calcula:", ["-12+7-9","15-21+4","-3-8-10"]),
 I("Quita el paréntesis y calcula:", [["$6 - (-13)$","$6 + 13 = 19$"],["$-7 + (-15)$","$-7 - 15 = -22$"],["$-(-4) - (+9)$","$4 - 9 = -5$"]]),
 I("Calcula:", [["$|{-4}| + |3|$","$4 + 3 = 7$"],["$|{-4} + 3|$","$|{-1}| = 1$"],["$|2 - 9| - |{-5}|$","$7 - 5 = 2$"]]),
 K.una("Calcula:", "8-(12-5)+(3-9)"), K.una("Calcula:", "-10-(-6+1)-(7-2)"), K.una("Calcula:", "5-[3-(4-9)]"), K.una("Calcula:", "[6-(1+8)]-[2-(3-7)]"),
 ["Un alumno escribe $9 - (4 + 3) = 9 - 4 + 3 = 8$. ¿Dónde está el error?", ["El menos cambia <b>todos</b> los signos de dentro, también el del 3.","$$9 - (4 + 3) = 9 - 4 - 3 = 2$$"]]]},
{t:"Multiplicar, dividir y operaciones combinadas", d:"La regla de los signos con potencias, raíces y corchetes.",
 f:[
 ["La regla de los signos", "<ul><li>Signos <b>iguales</b>: positivo.</li><li>Signos <b>distintos</b>: negativo.</li></ul><p>Con <b>varios factores</b>, cuento los negativos:</p><ul><li>Número <b>par</b> de negativos: positivo.</li><li>Número <b>impar</b>: negativo.</li></ul>$$(-2) \\cdot (-3) \\cdot (-5) = -30$$<p class='tc-ojo'>Si un factor es 0, el producto es 0.</p>"],
 ["El orden de las operaciones", "<ol><li>Paréntesis y corchetes, de dentro hacia fuera.</li><li>Potencias y raíces.</li><li>Multiplicaciones y divisiones, de izquierda a derecha.</li><li>Sumas y restas.</li></ol><p class='tc-ojo'>$12 : 2 \\cdot 3$ se hace de izquierda a derecha: es $6 \\cdot 3 = 18$, no $12 : 6$.</p>", K.g("(-3)^2 - 4 \\cdot (2 - 5)||= (-3)^2 - 4 \\cdot (-3)||= 9 - 4 \\cdot (-3)||= 9 + 12||= 21")],
 ["Sacar factor común", "<p>La propiedad <b>distributiva</b>:</p>$$a \\cdot (b + c) = a \\cdot b + a \\cdot c$$<p>Leída al revés, es <b>sacar factor común</b>:</p>$$-6 \\cdot 7 - 6 \\cdot 3 = -6 \\cdot (7 + 3)$$$$= -6 \\cdot 10 = -60$$<p>Sirve para calcular más deprisa, y se usará mucho en álgebra.</p>"]],
 e:[
 ["Productos y divisiones", ...I("Calcula:", [["$(-4) \\cdot (-2) \\cdot (-5)$","Tres negativos, impar: $-40$"],["$(-72) : (-8) \\cdot (-3)$","De izquierda a derecha: $9 \\cdot (-3) = -27$"],["$(-1) \\cdot (-1) \\cdot (-1) \\cdot (-1)$","Cuatro negativos, par: $1$"]])],
 ["Con potencias y raíces", ...K.una("Calcula:", "(-2)^3 + 5*(-4) - √36 : (-2)")],
 ["Con corchetes", ...K.una("Calcula:", "[4 - 3*(6-8)] : (-5) + (-1)^4")],
 ["Factor común", ...I("Saca factor común y calcula:", [["$8 \\cdot 13 - 8 \\cdot 3$","$8 \\cdot (13 - 3) = 8 \\cdot 10 = 80$"],["$-5 \\cdot 6 - 5 \\cdot 14$","$-5 \\cdot (6 + 14) = -5 \\cdot 20 = -100$"],["$9 \\cdot 7 - 9$","El 9 es $9 \\cdot 1$: $9 \\cdot (7 - 1) = 9 \\cdot 6 = 54$"]])]],
 o:[[1],[2,3],[4]],
 c:[
 I("Calcula:", ["(-6)*(-9)","(-56) : 7","(-3)*4*(-2)"]),
 I("Calcula de izquierda a derecha:", [["$24 : (-4) \\cdot 2$","$-6 \\cdot 2 = -12$"],["$(-5) \\cdot 8 : (-10)$","$-40 : (-10) = 4$"]]),
 K.una("Calcula:", "7 - 3*(-4) + (-15) : 5"), K.una("Calcula:", "(2-7)*(-3) - 4*(1-6)"), K.una("Calcula:", "(-4)^2 - 2*(-3)^3"), K.una("Calcula:", "18 : [3 - 2*(5-8)] - 6"), K.una("Calcula:", "√49 - [(-2)^2 - 5*3]"),
 I("Saca factor común y calcula:", [["$12 \\cdot 17 + 12 \\cdot 3$","$12 \\cdot (17 + 3) = 12 \\cdot 20 = 240$"],["$-7 \\cdot 15 + 7 \\cdot 5$","$-7 \\cdot (15 - 5) = -7 \\cdot 10 = -70$"]])]},
{t:"Problemas", d:"Situaciones con varios pasos.",
 f:[
 ["Una sola expresión", "<p>Escribo todo el problema en <b>una línea</b> y después opero.</p><p>«Tengo 50 €, pago 4 meses de 18 € y me devuelven 12 €»:</p>$$50 - 4 \\cdot 18 + 12$$$$50 - 72 + 12 = -10$$<p>Me faltan 10 €: debo 10 €.</p><p class='tc-ojo'>El signo del resultado significa algo: hay que explicarlo en la frase final.</p>"],
 ["Ir hacia atrás", "<p>Si conozco el final y busco el principio, <b>deshago</b> los cambios con la operación contraria y en orden inverso.</p><p>«Ha bajado 9 grados, después ha subido 4 y marca $-3$ °C»:</p>$$-3 - 4 + 9 = 2$$<p>Al principio marcaba 2 °C. Compruebo:</p>$$2 - 9 + 4 = -3$$"]],
 e:[
 ["Una expresión", "Una sonda desciende en el mar 45 m cada minuto. Lleva 6 minutos bajando desde la superficie cuando asciende 80 m para evitar una roca. ¿A qué profundidad está?", ["$$6 \\cdot (-45) + 80$$","$$-270 + 80 = -190$$Está a <b>190 m de profundidad</b>."]],
 ["Media con negativos", "Las temperaturas mínimas de cinco días han sido $-4$, $-1$, $2$, $-5$ y $-2$ grados. ¿Cuál ha sido la mínima media?", ["Sumo todas.$$-4 - 1 + 2 - 5 - 2 = -10$$","Divido entre 5.$$-10 : 5 = -2$$La media es <b>−2 °C</b>."]],
 ["Hacia atrás", "Pienso un número, le resto 7, lo multiplico por $-3$ y obtengo 36. ¿Qué número he pensado?", ["Deshago la multiplicación.$$36 : (-3) = -12$$","Deshago la resta.$$-12 + 7 = -5$$","Compruebo.$$(-5 - 7) \\cdot (-3) = (-12) \\cdot (-3) = 36$$He pensado el <b>−5</b>."]]],
 o:[[1,2],[3]],
 c:[
 ["La temperatura baja 6 grados por cada kilómetro que se asciende. Si al pie de una montaña hay 14 °C, ¿qué temperatura hay 4 km más arriba?", ["$$14 - 4 \\cdot 6 = 14 - 24 = -10$Hay <b>−10 °C</b>."]],
 ["Un depósito tiene 200 litros. Pierde 15 litros cada hora y a la vez entran 6. ¿Cuántos litros tiene a las 8 horas?", ["Cada hora cambia:$$6 - 15 = -9$$","$$200 + 8 \\cdot (-9) = 200 - 72 = 128$$Tiene <b>128 litros</b>."]],
 ["Un examen tipo test tiene 20 preguntas: cada acierto suma 3 puntos, cada fallo resta 1 y en blanco no cuenta. Eva acierta 13, falla 5 y deja 2. ¿Cuántos puntos saca?", ["$$13 \\cdot 3 + 5 \\cdot (-1) + 2 \\cdot 0$$","$$39 - 5 = 34$$Saca <b>34 puntos</b>."]],
 ["La cuenta de una empresa tiene $-1\\,200$ €. Recibe tres pagos de 850 € y paga una factura de 970 €. ¿Cuánto queda?", ["$$-1200 + 3 \\cdot 850 - 970$$","$$-1200 + 2550 - 970 = 380$$Quedan <b>380 €</b>."]],
 ["Un termómetro ha bajado 6 grados por la noche y ha subido 11 por la mañana. Ahora marca 3 °C. ¿Cuánto marcaba al principio?", ["Voy hacia atrás.$$3 - 11 + 6 = -2$$Marcaba <b>−2 °C</b>."]],
 ["En una partida, Ana tiene $-15$ puntos y Luis tiene el triple de puntos que Ana. ¿Cuántos puntos los separan?", ["Luis:$$3 \\cdot (-15) = -45$$","$$-15 - (-45) = 30$$Los separan <b>30 puntos</b>, y gana Ana."]],
 ["La media de cuatro números es $-3$. Tres de ellos son 5, $-8$ y $-2$. ¿Cuál es el cuarto?", ["Los cuatro suman:$$4 \\cdot (-3) = -12$$","Los tres conocidos suman:$$5 - 8 - 2 = -5$$","$$-12 - (-5) = -7$$El cuarto es el <b>−7</b>."]],
 ["El producto de dos números enteros es $-12$ y su suma es 1. ¿Cuáles son?", ["Tienen signos distintos. Pruebo parejas que dan 12: 1 y 12, 2 y 6, 3 y 4.","$$4 \\cdot (-3) = -12 \\qquad 4 + (-3) = 1$$Son el <b>4</b> y el <b>−3</b>."]]]}
]);
TEMA.num = 2;
})();
