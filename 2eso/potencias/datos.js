/* 2.º ESO · Potencias y raíces. Las soluciones las hace K (assets/v2/calculos.js) */
(function(){
var I = K.it, P = (b, s, v) => [K.mbt(b, s), K.mi(b, s, v)];
K.tema("2.º ESO", "2eso.html", "Potencias y raíces", "Potencias con base negativa y con fracciones, sus propiedades, los números muy grandes y las raíces con operaciones combinadas.", [
{t:"Potencias de números enteros y de fracciones", d:"El signo de una potencia y las potencias de una fracción.",
 f:[
 ["El signo de una potencia", "<ul><li>Base <b>positiva</b>: resultado positivo.</li><li>Base <b>negativa</b> y exponente <b>par</b>: positivo.</li><li>Base <b>negativa</b> y exponente <b>impar</b>: negativo.</li></ul>$$(-2)^4 = 16$$$$(-2)^3 = -8$$<p class='tc-ojo'>Sin paréntesis, el menos <b>no</b> se eleva.</p>$$-2^4 = -(2 \\cdot 2 \\cdot 2 \\cdot 2) = -16$$", K.g("(-2)^1 = -2||(-2)^2 = 4||(-2)^3 = -8||(-2)^4 = 16")],
 ["Potencia de una fracción", "<p>Elevo el numerador <b>y</b> el denominador.</p>$$\\left(\\dfrac{2}{3}\\right)^3 = \\dfrac{2^3}{3^3} = \\dfrac{8}{27}$$<p>Con signo, la misma regla de par e impar:</p>$$\\left(-\\dfrac{1}{2}\\right)^2 = \\dfrac{1}{4}$$$$\\left(-\\dfrac{1}{2}\\right)^3 = -\\dfrac{1}{8}$$<p><b>Exponente 0</b>: vale 1, con cualquier base menos el 0.</p>$$(-7)^0 = 1$$"]],
 e:[
 ["Con y sin paréntesis", ...I("Calcula:", ["(-3)^4","-3^4","(-5)^3",["$(-1)^{15}$","Exponente impar: $(-1)^{15} = -1$"]])],
 ["Fracciones", ...I("Calcula:", ["(3/4)^2","(-2/5)^3",["$\\left(-\\dfrac{3}{8}\\right)^0$","Exponente 0: vale <b>1</b>."]])],
 ["Combinar signos", ...K.una("Calcula:", "(-2)^3 + (-3)^2 - 2^2")]],
 o:[[1,3],[2]],
 c:[
 I("Calcula:", ["(-4)^2","(-4)^3","-4^2"]), I("Calcula:", ["(-10)^3","(-2)^6","-1^8"]),
 I("Sin calcular, ¿es positivo o negativo?", [["$(-7)^{12}$","Exponente par: <b>positivo</b>."],["$(-7)^{9}$","Exponente impar: <b>negativo</b>."],["$-7^{12}$","El menos está fuera: <b>negativo</b>."]]),
 I("Calcula:", ["(1/3)^4","(5/2)^3"]), I("Calcula:", ["(-3/7)^2","(-1/10)^3"]),
 K.una("Calcula:", "(-3)^3 + 5^2"), K.una("Calcula:", "(-1)^6 - (-2)^5"),
 ["Un alumno escribe $-5^2 = 25$. ¿Está bien?", ["No: sin paréntesis solo se eleva el 5, y el menos se queda fuera.","$$-5^2 = -25$$Sería 25 si pusiera $(-5)^2$."]]]},
{t:"Propiedades de las potencias", d:"Escribir como una sola potencia.",
 f:[
 ["Las propiedades", TABLA([["Producto, misma base","$a^m \\cdot a^n = a^{m+n}$"],["Cociente, misma base","$a^m : a^n = a^{m-n}$"],["Potencia de una potencia","$\\left(a^m\\right)^n = a^{m \\cdot n}$"],["Producto, mismo exponente","$a^n \\cdot b^n = (a \\cdot b)^n$"],["Cociente, mismo exponente","$a^n : b^n = (a : b)^n$"],["Exponentes 0 y 1","$a^0 = 1$ (si $a \\neq 0$) $\\qquad a^1 = a$"]]) + "<p class='tc-ojo'>Con sumas y restas no hay propiedad: se calcula cada potencia.</p>"],
 ["Cuando las bases no son iguales", "<p>Las escribo como potencias del <b>mismo primo</b>.</p>$$4 = 2^2 \\qquad 8 = 2^3 \\qquad 9 = 3^2$$$$27 = 3^3 \\qquad 25 = 5^2$$<p>Ejemplo:</p>$$8^2 \\cdot 4 = \\left(2^3\\right)^2 \\cdot 2^2 = 2^6 \\cdot 2^2 = 2^8$$<p>Con base negativa las propiedades son las mismas:</p>$$(-3)^5 : (-3)^2 = (-3)^3 = -27$$"]],
 e:[
 ["Una sola potencia", ...I("Escribe como una sola potencia:", [P("7","5 3 :6"), ["$\\left(5^3\\right)^4 : 5^7$","$5^{12} : 5^7 = 5^5$"], P("(-2)","6 1 :4","-8")])],
 ["Mismo exponente", ...I("Escribe como una sola potencia y calcula:", [["$(-6)^3 : 2^3$","$(-6 : 2)^3 = (-3)^3 = -27$"],["$4^3 \\cdot 5^3$","$(4 \\cdot 5)^3 = 20^3 = 8000$"]])],
 ["Bases distintas", "Escribe como una sola potencia: $\\left(9^2 \\cdot 3^5\\right) : 27$", ["Todo en base 3.$$9 = 3^2 \\qquad 27 = 3^3$$","$$\\left(3^2\\right)^2 \\cdot 3^5 : 3^3 = 3^4 \\cdot 3^5 : 3^3$$", K.mb("3","4 5 :3")]]],
 o:[[1,2],[3]],
 c:[
 I("Una sola potencia:", [P("4","3 5"), P("9","10 :4")]), I("Una sola potencia:", [["$\\left(2^4\\right)^5$","$2^{4 \\cdot 5} = 2^{20}$"],["$\\left((-3)^2\\right)^3$","$(-3)^{2 \\cdot 3} = (-3)^6$"]]),
 I("Escribe como una potencia y calcula:", [P("(-5)","4 :2","25"), P("2","7 3 :8","4")]),
 I("Una sola potencia:", [["$8^4 \\cdot (-2)^4$","$\\left(8 \\cdot (-2)\\right)^4 = (-16)^4$"],["$21^5 : 7^5$","$(21 : 7)^5 = 3^5$"]]),
 ["Escribe como una sola potencia: $\\left(3^2\\right)^4 \\cdot 3^3 : 3^{10}$", ["$$3^8 \\cdot 3^3 : 3^{10}$$", K.mb("3","8 3 :10","3")]],
 ["Escribe como una sola potencia de 2: $4^3 \\cdot 8$", ["$$\\left(2^2\\right)^3 \\cdot 2^3 = 2^6 \\cdot 2^3$$", K.mb("2","6 3")]],
 I("¿Verdadero o falso?", [["$5^2 \\cdot 5^3 = 25^5$","<b>Falso</b>: la base no cambia, $5^5$."],["$2^4 + 2^4 = 2^8$","<b>Falso</b>: $16 + 16 = 32 = 2^5$."],["$\\left(10^3\\right)^2 = 10^6$","<b>Verdadero</b>."]]),
 ["Escribe como una sola potencia: $\\left(\\dfrac{2}{3}\\right)^5 \\cdot \\left(\\dfrac{2}{3}\\right)^2 : \\left(\\dfrac{2}{3}\\right)^4$ y calcula.", [K.mb("\\left(\\dfrac{2}{3}\\right)","5 2 :4","\\dfrac{8}{27}")]]]},
{t:"Potencias de 10 y notación científica", d:"Escribir y leer números muy grandes.",
 f:[
 ["Notación científica", "<p>Se escribe como un número <b>entre 1 y 10</b> (sin llegar a 10) por una <b>potencia de 10</b>.</p>$$149\\,000\\,000 = 1,49 \\cdot 10^8$$<ol><li>Pongo la coma detrás de la primera cifra: 1,49</li><li>Cuento los lugares que se ha movido la coma: 8.</li><li>Ese es el exponente.</li></ol><p class='tc-ojo'>$14,9 \\cdot 10^7$ vale lo mismo, pero no es notación científica: 14,9 es mayor que 10.</p>", K.g("1\\underbrace{49\\,000\\,000}_{8 \\text{ cifras}}||= 1,49 \\cdot 10^8")],
 ["Al revés y comparar", "<p><b>Al revés</b>, muevo la coma a la derecha y relleno con ceros:</p>$$3,2 \\cdot 10^5 = 320\\,000$$<p>Si el número pasa de 10, lo <b>arreglo</b>:</p>$$15 \\cdot 10^7 = 1,5 \\cdot 10^8$$<p><b>Comparar</b>: primero el exponente. Si es igual, el número.</p>$$9 \\cdot 10^4 < 2 \\cdot 10^5$$"]],
 e:[
 ["Pasar a notación científica", ...I("Escribe en notación científica:", [["$6\\,000\\,000$","La coma se mueve 6 lugares: $6 \\cdot 10^6$"],["$45\\,800$","Se mueve 4 lugares: $4,58 \\cdot 10^4$"],["$32 \\cdot 10^5$","32 es mayor que 10: $3,2 \\cdot 10^6$"]])],
 ["Quitar la notación científica", ...I("Escribe con todas las cifras:", [["$7,1 \\cdot 10^4$","$7,1 \\cdot 10^4 = 71\\,000$"],["$1,205 \\cdot 10^6$","$1,205 \\cdot 10^6 = 1\\,205\\,000$"]])],
 ["Problema", "La luz recorre 300 000 km cada segundo. ¿Qué distancia recorre en 500 segundos? Escríbela en notación científica.", ["$$300\\,000 \\cdot 500 = 150\\,000\\,000 \\text{ km}$$","La coma se mueve 8 lugares.$$150\\,000\\,000 = 1,5 \\cdot 10^8$$Recorre <b>$1,5 \\cdot 10^8$ km</b>, más o menos lo que hay de la Tierra al Sol."]],
 ["Comparar", "Ordena de menor a mayor: $4,1 \\cdot 10^6$, $9,8 \\cdot 10^5$ y $4,09 \\cdot 10^6$", ["El menor exponente es 5: $9,8 \\cdot 10^5$ es el más pequeño.", "Los otros dos tienen el mismo exponente: comparo los números.$$4,09 < 4,1$$", "$$9,8 \\cdot 10^5 < 4,09 \\cdot 10^6 < 4,1 \\cdot 10^6$$"]]],
 o:[[1],[2,4,3]],
 c:[
 I("Escribe en notación científica:", [["$500\\,000$","$5 \\cdot 10^5$"],["$73\\,000$","$7,3 \\cdot 10^4$"],["$8\\,250\\,000$","$8,25 \\cdot 10^6$"]]),
 I("Escribe con todas las cifras:", [["$4 \\cdot 10^6$","$4\\,000\\,000$"],["$9,03 \\cdot 10^3$","$9030$"]]),
 I("¿Está en notación científica? Si no, arréglalo.", [["$12 \\cdot 10^4$","No, $12 > 10$: $1,2 \\cdot 10^5$"],["$7,5 \\cdot 10^9$","<b>Sí</b>."],["$0,3 \\cdot 10^6$","No, $0,3 < 1$: $3 \\cdot 10^5$"]]),
 I("¿Qué exponente falta?", [["$640\\,000 = 6,4 \\cdot 10^{\\square}$","La coma se mueve 5 lugares: <b>5</b>"],["$90\\,500\\,000 = 9,05 \\cdot 10^{\\square}$","La coma se mueve 7 lugares: <b>7</b>"]]),
 I("¿Cuál es mayor?", [["$3 \\cdot 10^7$ o $9 \\cdot 10^6$","Mayor exponente: $3 \\cdot 10^7$."],["$2,5 \\cdot 10^4$ o $2,08 \\cdot 10^4$","Mismo exponente: comparo $2,5$ y $2,08$. Es mayor $2,5 \\cdot 10^4$."]]),
 ["España tiene unos 48 millones de habitantes. Escríbelo en notación científica.", ["$$48\\,000\\,000 = 4,8 \\cdot 10^7$$", "España tiene unos $4,8 \\cdot 10^7$ habitantes."]],
 ["Un corazón late unas 100 000 veces al día. ¿Cuántas veces late en 300 días? Escríbelo en notación científica.", ["$$100\\,000 \\cdot 300 = 30\\,000\\,000 = 3 \\cdot 10^7$$", "En 300 días late unas <b>$3 \\cdot 10^7$ veces</b>."]],
 ["Una empresa fabrica $6 \\cdot 10^6$ tornillos y los mete en cajas de 2000. ¿Cuántas cajas llena?", ["Escribo el número con todas las cifras.$$6 \\cdot 10^6 = 6\\,000\\,000$$","$$6\\,000\\,000 : 2000 = 3000$$Llena <b>3000 cajas</b>."]]]},
{t:"Raíces y operaciones combinadas", d:"Raíz cuadrada, raíz cúbica y el orden de las operaciones.",
 f:[
 ["Raíces", "<ul><li>$\\sqrt{36} = 6$, porque $6^2 = 36$.</li><li>También $(-6)^2 = 36$: 36 tiene <b>dos</b> raíces cuadradas, 6 y $-6$.</li><li>Los <b>negativos</b> no tienen raíz cuadrada: ningún número al cuadrado da $-36$.</li><li>Raíz <b>cúbica</b>: $\\sqrt[3]{8} = 2$, porque $2^3 = 8$. Aquí sí valen los negativos: $\\sqrt[3]{-8} = -2$.</li><li>Si no es exacta, busco entre qué enteros está: $\\sqrt{30}$ está entre 5 y 6, porque $5^2 = 25$ y $6^2 = 36$.</li></ul>", K.cuadrado(6,"√36 = 6")],
 ["Raíces factorizando", "<p>Factorizo el radicando y <b>divido los exponentes entre 2</b>.</p>$$\\sqrt{324} = \\sqrt{2^2 \\cdot 3^4} = 2 \\cdot 3^2 = 18$$<p>Raíz de una fracción: del numerador y del denominador.</p>$$\\sqrt{\\dfrac{9}{16}} = \\dfrac{3}{4}$$<p class='tc-ojo'>La raíz de una suma <b>no</b> es la suma de las raíces.</p>$$\\sqrt{9 + 16} = \\sqrt{25} = 5$$", K.g(K.raya(324))]],
 e:[
 ["Raíces", ...I("Calcula:", [["$\\sqrt{196}$","$14^2 = 196$: <b>14</b>"],["$\\sqrt[3]{-125}$","$(-5)^3 = -125$: <b>−5</b>"],["$\\sqrt{\\dfrac{49}{100}}$","$\\dfrac{7}{10}$"]])],
 ["Factorizando", "Calcula $\\sqrt{576}$ factorizando el radicando.", [...K.desc(576), "Divido los exponentes entre 2.$$\\sqrt{2^6 \\cdot 3^2} = 2^3 \\cdot 3 = 24$$"]],
 ["Operaciones combinadas", ...K.una("Calcula:", "√81 - 2*(5-8)^2 + 4^2 : 8")],
 ["Con corchetes", ...K.una("Calcula:", "[(-2)^3 + 6*2] : 4 - √25")]],
 o:[[1,3,4],[2]],
 c:[
 I("Calcula:", [["$\\sqrt{225}$","$15^2 = 225$: <b>15</b>"],["$\\sqrt[3]{27}$","$3^3 = 27$: <b>3</b>"],["$\\sqrt[3]{-1000}$","$(-10)^3 = -1000$: <b>−10</b>"]]),
 I("Calcula, si se puede:", [["$\\sqrt{-49}$","<b>No existe</b>: ningún cuadrado es negativo."],["$-\\sqrt{49}$","El menos está fuera: <b>−7</b>"],["$\\sqrt{\\dfrac{4}{81}}$","$\\dfrac{2}{9}$"]]),
 ["Calcula $\\sqrt{784}$ factorizando.", [...K.desc(784), "$$\\sqrt{2^4 \\cdot 7^2} = 2^2 \\cdot 7 = 28$$"]],
 I("¿Entre qué dos números enteros está?", [["$\\sqrt{70}$","$8^2 = 64$ y $9^2 = 81$: entre <b>8 y 9</b>."],["$\\sqrt{200}$","$14^2 = 196$ y $15^2 = 225$: entre <b>14 y 15</b>."]]),
 K.una("Calcula:", "√100 : 5 + (-3)^3"), K.una("Calcula:", "(-4)^2 : 2 - 3*√16"), K.una("Calcula:", "[5 - (2-6)^2] * 2 + √121"),
 ["Un terreno cuadrado tiene 625 m² de área. ¿Cuánto cuesta vallarlo a 8 € el metro?", ["Lado:$$\\sqrt{625} = 25 \\text{ m}$$","Perímetro:$$4 \\cdot 25 = 100 \\text{ m}$$","$$100 \\cdot 8 = 800 \\text{ €}$$", "Vallarlo cuesta <b>800 €</b>."]]]}
]);
})();
window.TEMA.num = 4;   /* número del tema en el curso */
