/* 1.º ESO · Potencias y raíces. Las soluciones las hace K (assets/v2/calculos.js) */
(function(){
var I = K.it, P = (b, s, v) => [K.mbt(b, s), K.mi(b, s, v)];
K.tema("1.º ESO", "1eso.html", "Potencias y raíces", "Qué es una potencia, cómo se multiplican y se dividen, la raíz cuadrada y las operaciones combinadas.", [
{t:"Qué es una potencia", d:"Base y exponente, cuadrados y cubos, y las potencias de 10.",
 f:[
 ["Base y exponente", "<p>Una potencia es una <b>multiplicación de factores iguales</b>.</p>$$2^5 = 2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 2 = 32$$<ul><li><b>Base</b>, 2: el número que se repite.</li><li><b>Exponente</b>, 5: las veces que se repite.</li></ul><p class='tc-ojo'>$2^5$ no es $2 \\cdot 5$. Una vale 32 y la otra 10.</p>", K.g("\\Large 2^5 = 32||\\text{«dos elevado a cinco»}")],
 ["Cuadrados y cubos", "<p>$5^2$ se lee «cinco al <b>cuadrado</b>»: es el área de un cuadrado de lado 5.</p><p>$5^3$ se lee «cinco al <b>cubo</b>»: es el volumen de un cubo de lado 5.</p><p>Los cuadrados que hay que saberse:</p>" + TABLA([["$n$",1,2,3,4,5,6],["$n^2$",1,4,9,16,25,36]]) + TABLA([["$n$",7,8,9,10,11,12],["$n^2$",49,64,81,100,121,144]]), K.cuadrado(5)],
 ["Potencias de 10", "<p>Un <b>1</b> seguido de tantos <b>ceros</b> como diga el exponente.</p>$$10^3 = 1\\,000$$$$10^6 = 1\\,000\\,000$$<p>Sirven para escribir corto los números grandes:</p>$$45\\,000 = 45 \\cdot 10^3$$$$352 = 3 \\cdot 10^2 + 5 \\cdot 10 + 2$$<p>Y dos casos especiales, con cualquier base menos el 0:</p>$$7^1 = 7$$$$7^0 = 1$$"],
 ["Notación científica", "<p>Un número <b>entre 1 y 10</b>, sin llegar a 10, por una potencia de 10.</p>$$45\\,000 = 4,5 \\cdot 10^4$$<ol><li>Pongo la coma detrás de la <b>primera cifra</b>.</li><li>Cuento las cifras que quedan detrás: es el <b>exponente</b>.</li></ol><p>Al revés, muevo la coma a la derecha:</p>$$3,2 \\cdot 10^6 = 3\\,200\\,000$$<p>La calculadora la usa sola cuando el número no cabe en la pantalla.</p><p class='tc-ojo'>$45 \\cdot 10^3$ vale lo mismo, pero no es notación científica: 45 es mayor que 10.</p>"]],
 e:[
 ["Calcular potencias", ...I("Escribe como producto y calcula:", [["$3^4$","$3^4 = 3 \\cdot 3 \\cdot 3 \\cdot 3 = 81$"],["$10^4$","$10^4 = 10\\,000$"],["$6^3$","$6^3 = 6 \\cdot 6 \\cdot 6 = 216$"]])],
 ["De producto a potencia", ...I("Escribe como una potencia:", [["$7 \\cdot 7 \\cdot 7 \\cdot 7$","El 7 se repite 4 veces: $7^4$"],["$2 \\cdot 2 \\cdot 5 \\cdot 5 \\cdot 5$","El 2 se repite 2 veces y el 5, 3 veces: $2^2 \\cdot 5^3$"]])],
 ["Problema", "En un edificio hay 4 plantas, en cada planta 4 pisos, en cada piso 4 ventanas. ¿Cuántas ventanas hay?", ["Se repite el factor 4, tres veces.$$4 \\cdot 4 \\cdot 4 = 4^3$$","$$4^3 = 64$$Hay <b>64 ventanas</b>."]],
 ["Potencias de 10", ...I("Escribe con una potencia de 10:", [["$90\\,000$","9 y cuatro ceros: $9 \\cdot 10^4$"],["$1\\,000\\,000$","Un 1 y seis ceros: $10^6$"],["$270\\,000$","27 y cuatro ceros: $27 \\cdot 10^4$"]])],
 ["Notación científica", ...I("Escribe en notación científica o con todas sus cifras:", [["$6\\,000\\,000$","$6 \\cdot 10^6$"],["$380\\,000$","Detrás del 3 hay cinco cifras: $3,8 \\cdot 10^5$"],["$7,25 \\cdot 10^4$","La coma, 4 lugares a la derecha: $72\\,500$"]])],
 ["La luz", "La luz recorre 300 000 km cada segundo. ¿Cuántos kilómetros recorre en 500 segundos? Escríbelo en notación científica.", ["$$500 \\cdot 300\\,000 = 150\\,000\\,000$$","Detrás del 1 hay ocho cifras.$$1,5 \\cdot 10^8$$La luz recorre <b>$1,5 \\cdot 10^8$ km</b>: es la distancia de la Tierra al Sol."]]],
 o:[[1,2],[3],[4],[5,6]],
 c:[
 I("Calcula:", [["$2^4$","$2^4 = 2 \\cdot 2 \\cdot 2 \\cdot 2 = 16$"],["$5^3$","$5^3 = 5 \\cdot 5 \\cdot 5 = 125$"],["$9^2$","$9^2 = 9 \\cdot 9 = 81$"]]),
 I("Escribe como una potencia:", [["$8 \\cdot 8 \\cdot 8$","$8^3$"],["$3 \\cdot 3 \\cdot 3 \\cdot 3 \\cdot 3$","$3^5$"]]),
 I("Calcula:", [["$10^5$","$10^5 = 100\\,000$"],["$1^{20}$","$1^{20} = 1$"],["$15^0$","$15^0 = 1$"]]),
 I("Escribe con una potencia de 10:", [["$7\\,000$","$7 \\cdot 10^3$"],["$3\\,200\\,000$","$32 \\cdot 10^5$"]]),
 ["Escribe 5083 como suma, con potencias de 10. ¿Qué número es $2 \\cdot 10^4 + 6 \\cdot 10^2 + 1$?", ["No hay centenas.$$5083 = 5 \\cdot 10^3 + 8 \\cdot 10 + 3$$","$$20\\,000 + 600 + 1 = 20\\,601$$"]],
 I("¿Cuál es mayor?", [["$2^5$ o $5^2$","$2^5 = 32$ y $5^2 = 25$: es mayor $2^5$."],["$3^4$ o $4^3$","$3^4 = 81$ y $4^3 = 64$: es mayor $3^4$."]]),
 ["Un cuadrado mide 12 cm de lado. ¿Cuál es su área?", ["$$12^2 = 144 \\text{ cm}^2$$"]],
 ["Un vídeo se comparte así: hoy lo ven 3 personas, y cada día lo ven el triple que el anterior. ¿Cuántas lo ven el quinto día?", ["Cada día multiplico por 3: día 1, $3^1$; día 2, $3^2$…","$$3^5 = 243$$El quinto día lo ven <b>243 personas</b>."]]]},
{t:"Operaciones con potencias", d:"Misma base, mismo exponente y potencia de una potencia.",
 f:[
 ["Misma base", "<ul><li><b>Multiplicar</b>: dejo la base y <b>sumo</b> los exponentes.</li></ul>$$2^3 \\cdot 2^4 = 2^{3+4} = 2^7$$<ul><li><b>Dividir</b>: dejo la base y <b>resto</b> los exponentes.</li></ul>$$5^6 : 5^2 = 5^{6-2} = 5^4$$<ul><li><b>Potencia de una potencia</b>: <b>multiplico</b> los exponentes.</li></ul>$$\\left(3^2\\right)^4 = 3^{2 \\cdot 4} = 3^8$$", K.g("2^3 \\cdot 2^4||= (2 \\cdot 2 \\cdot 2) \\cdot (2 \\cdot 2 \\cdot 2 \\cdot 2)||= 2^7")],
 ["Mismo exponente", "<p>Multiplico o divido las <b>bases</b> y dejo el exponente.</p>$$2^3 \\cdot 5^3 = (2 \\cdot 5)^3 = 10^3$$$$12^2 : 4^2 = (12 : 4)^2 = 3^2$$<p class='tc-ojo'>No hay regla para <b>sumar</b> potencias: se calcula cada una.</p>$$2^3 + 2^2 = 8 + 4 = 12$$"]],
 e:[
 ["Una sola potencia", ...I("Escribe como una sola potencia:", [P("3","4 2"), P("7","9 :5"), ["$\\left(2^3\\right)^5$","$\\left(2^3\\right)^5 = 2^{3 \\cdot 5} = 2^{15}$"]])],
 ["Varias operaciones", ...I("Escribe como una sola potencia y calcula:", [P("2","5 3 :6","4"), ["$\\left(3^2\\right)^3 : 3^4$","$\\left(3^2\\right)^3 : 3^4 = 3^6 : 3^4 = 3^2 = 9$"]])],
 ["Mismo exponente", ...I("Escribe como una sola potencia y calcula:", [["$4^2 \\cdot 5^2$","$4^2 \\cdot 5^2 = (4 \\cdot 5)^2 = 20^2 = 400$"],["$18^3 : 9^3$","$18^3 : 9^3 = (18 : 9)^3 = 2^3 = 8$"]])]],
 o:[[1,2],[3]],
 c:[
 I("Una sola potencia:", [P("5","3 4"), P("2","1 6")]), I("Una sola potencia:", [P("6","8 :3"), P("10","7 :6")]),
 I("Una sola potencia:", [["$\\left(5^2\\right)^3$","$5^{2 \\cdot 3} = 5^6$"],["$\\left(7^4\\right)^2$","$7^{4 \\cdot 2} = 7^8$"]]),
 I("Una sola potencia:", [["$3^4 \\cdot 2^4$","$(3 \\cdot 2)^4 = 6^4$"],["$15^5 : 3^5$","$(15 : 3)^5 = 5^5$"]]),
 I("Escribe como una potencia y calcula:", [P("3","5 2 :4","27"), P("2","9 :7 2","16")]),
 I("¿Verdadero o falso?", [["$2^3 \\cdot 2^2 = 2^6$","<b>Falso</b>: se suman, $2^5$."],["$4^3 + 4^2 = 4^5$","<b>Falso</b>: es una suma, $64 + 16 = 80$."],["$\\left(5^3\\right)^2 = 5^6$","<b>Verdadero</b>."]]),
 I("¿Qué exponente falta?", [["$3^2 \\cdot 3^{\\square} = 3^7$","$2 + 5 = 7$: falta el <b>5</b>."],["$8^{\\square} : 8^3 = 8^4$","$7 - 3 = 4$: falta el <b>7</b>."]]),
 ["Escribe como una sola potencia: $\\left(2^4\\right)^2 \\cdot 2^3 : 2^9$", ["Primero la potencia de la potencia.$$2^8 \\cdot 2^3 : 2^9$$", K.mb("2","8 3 :9","4")]]]},
{t:"Raíz cuadrada y operaciones combinadas", d:"La operación contraria al cuadrado y el orden de las operaciones.",
 f:[
 ["La raíz cuadrada", "<p>$\\sqrt{49}$ es el número que <b>al cuadrado</b> da 49.</p>$$\\sqrt{49} = 7 \\text{ porque } 7^2 = 49$$<p>Es el <b>lado</b> de un cuadrado de 49 cuadraditos.</p><ul><li><b>Exacta</b>: $\\sqrt{81} = 9$</li><li><b>Entera</b>: $\\sqrt{30}$ está entre 5 y 6, porque $5^2 = 25$ y $6^2 = 36$. La raíz entera es 5 y sobran $30 - 25 = 5$.</li></ul>", K.cuadrado(7,"√49 = 7")],
 ["Orden de las operaciones", "<ol><li><b>Paréntesis</b>, de dentro hacia fuera.</li><li><b>Potencias y raíces</b>.</li><li><b>Multiplicaciones y divisiones</b>, de izquierda a derecha.</li><li><b>Sumas y restas</b>, de izquierda a derecha.</li></ol><p class='tc-ojo'>Copio todo lo que todavía no he hecho en cada línea.</p>", K.g("5 + 2 \\cdot 3^2||= 5 + 2 \\cdot 9||= 5 + 18||= 23")]],
 e:[
 ["Raíces exactas y enteras", ...I("Calcula. Si no es exacta, da la raíz entera y lo que sobra:", [["$\\sqrt{144}$","$12^2 = 144$: es exacta, <b>12</b>."],["$\\sqrt{70}$","$8^2 = 64$ y $9^2 = 81$: raíz entera <b>8</b>, sobran $70 - 64 = 6$."]])],
 ["Sin paréntesis", ...K.una("Calcula:", "4^2 - 3*5 + √25")],
 ["Con paréntesis", ...K.una("Calcula:", "2*(7-4)^2 + 20 : 4")],
 ["Problema", "Un jardín cuadrado tiene 196 m² de área. ¿Cuántos metros de valla hacen falta para rodearlo?", ["El lado es la raíz del área.$$\\sqrt{196} = 14 \\text{ m}$$","El perímetro son 4 lados.$$4 \\cdot 14 = 56$$Hacen falta <b>56 m</b> de valla."]]],
 o:[[1,4],[2,3]],
 c:[
 I("Calcula:", [["$\\sqrt{64}$","$8^2 = 64$: <b>8</b>"],["$\\sqrt{100}$","$10^2 = 100$: <b>10</b>"],["$\\sqrt{121}$","$11^2 = 121$: <b>11</b>"]]),
 I("¿Entre qué dos números está?", [["$\\sqrt{20}$","$4^2 = 16$ y $5^2 = 25$: entre 4 y 5."],["$\\sqrt{90}$","$9^2 = 81$ y $10^2 = 100$: entre 9 y 10."]]),
 K.una("Calcula:", "3^2 + 4*2"), K.una("Calcula:", "50 - 2^3*5"), K.una("Calcula:", "(6+4)^2 : 5"), K.una("Calcula:", "√81 + 2*(8-5)"), K.una("Calcula:", "3*2^4 - √36 : 2"),
 ["Se colocan 225 sillas formando un cuadrado. ¿Cuántas sillas hay en cada fila?", ["Busco el número que al cuadrado da 225.$$\\sqrt{225} = 15$$Hay <b>15 sillas</b> en cada fila."]]]}
]);
})();
window.TEMA.num = 5;   /* número del tema en el curso */
