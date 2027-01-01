/* 3.º ESO · Potencias y raíces. Sigue el tipo de ejercicios de la ficha y los controles de clase. Las soluciones las hace K (assets/v2/calculos.js) */
(function(){
var I = K.it, P = (b, s, v) => [K.mbt(b, s), K.mi(b, s, v)];
K.tema("3.º ESO", "3eso.html", "Potencias y raíces", "Exponentes negativos, una sola potencia, notación científica y radicales: simplificar, sacar factores y sumar.", [
{t:"Potencias de exponente entero", d:"El signo de la base y el exponente negativo.",
 f:[
 ["Exponente negativo", "<p>Es la <b>inversa</b> de la potencia con exponente positivo.</p>$$a^{-n} = \\dfrac{1}{a^n}$$$$2^{-3} = \\dfrac{1}{2^3} = \\dfrac{1}{8}$$<p>En una fracción, <b>le doy la vuelta</b> y cambio el signo del exponente.</p>$$\\left(\\dfrac{2}{3}\\right)^{-2} = \\left(\\dfrac{3}{2}\\right)^2 = \\dfrac{9}{4}$$<p class='tc-ojo'>El exponente negativo <b>no</b> hace negativo el resultado.</p>", K.g("2^2 = 4||2^1 = 2||2^0 = 1||2^{-1} = \\dfrac{1}{2}||2^{-2} = \\dfrac{1}{4}")],
 ["Dos signos que no se mezclan", "<ul><li>El signo de la <b>base</b> decide el signo del resultado: par, positivo; impar, negativo.</li><li>El signo del <b>exponente</b> decide si hay que dar la vuelta.</li></ul>$$(-5)^{-3} = \\dfrac{1}{(-5)^3} = -\\dfrac{1}{125}$$$$(-5)^{-2} = \\dfrac{1}{(-5)^2} = \\dfrac{1}{25}$$<p>El menos de <b>fuera</b> no se eleva:</p>$$-5^{-2} = -\\dfrac{1}{25}$$"]],
 e:[
 ["Con signos", ...I("Calcula el valor:", [["$(-2)^{-5}$","$(-2)^{-5} = \\dfrac{1}{(-2)^5} = -\\dfrac{1}{32}$"],["$-3^{-2}$","$-3^{-2} = -\\dfrac{1}{3^2} = -\\dfrac{1}{9}$"],["$\\left(-\\dfrac{3}{4}\\right)^{-2}$","$\\left(-\\dfrac{4}{3}\\right)^2 = \\dfrac{16}{9}$"]])],
 ["Dar la vuelta", ...I("Calcula el valor:", [["$3^{-4}$","$\\dfrac{1}{3^4} = \\dfrac{1}{81}$"],["$\\left(\\dfrac{5}{2}\\right)^{-3}$","$\\left(\\dfrac{2}{5}\\right)^3 = \\dfrac{8}{125}$"],["$\\dfrac{1}{4^{-2}}$","$4^2 = 16$"]])],
 ["Combinadas", "Calcula:$$2^{-1} + \\left(\\dfrac{2}{3}\\right)^{-1} - (-1)^{-3}$$", ["Cada potencia.$$2^{-1} = \\dfrac{1}{2} \\qquad \\left(\\dfrac{2}{3}\\right)^{-1} = \\dfrac{3}{2} \\qquad (-1)^{-3} = -1$$","Sustituyo.$$\\dfrac{1}{2} + \\dfrac{3}{2} - (-1) = 2 + 1 = 3$$"]]],
 o:[[2],[1,3]],
 c:[
 I("Calcula:", [["$5^{-2}$","$\\dfrac{1}{5^2} = \\dfrac{1}{25}$"],["$10^{-3}$","$\\dfrac{1}{10^3} = 0,001$"],["$7^{-1}$","$\\dfrac{1}{7}$"]]),
 I("Calcula:", [["$(-3)^{-3}$","$\\dfrac{1}{(-3)^3} = -\\dfrac{1}{27}$"],["$(-4)^{-2}$","$\\dfrac{1}{(-4)^2} = \\dfrac{1}{16}$"],["$-4^{-2}$","$-\\dfrac{1}{4^2} = -\\dfrac{1}{16}$"]]),
 I("Calcula:", [["$\\left(\\dfrac{3}{5}\\right)^{-2}$","$\\left(\\dfrac{5}{3}\\right)^2 = \\dfrac{25}{9}$"],["$\\left(\\dfrac{1}{2}\\right)^{-5}$","$2^5 = 32$"]]),
 I("Escribe con exponente negativo:", [["$\\dfrac{1}{49}$","$\\dfrac{1}{7^2} = 7^{-2}$"],["$\\dfrac{1}{1\\,000}$","$\\dfrac{1}{10^3} = 10^{-3}$"]]),
 I("¿Positivo o negativo?", [["$(-8)^{-4}$","Base negativa, exponente par: <b>positivo</b>."],["$(-8)^{-5}$","Exponente impar: <b>negativo</b>."],["$8^{-5}$","Base positiva: <b>positivo</b>."]]),
 ["Calcula: $\\left(-\\dfrac{2}{3}\\right)^{-3}$", ["Doy la vuelta.$$\\left(-\\dfrac{3}{2}\\right)^3$$","Exponente impar: negativo.$$= -\\dfrac{27}{8}$$"]],
 ["Calcula: $4^{-1} + 2^{-2} + 2^0$", ["$$\\dfrac{1}{4} + \\dfrac{1}{4} + 1$$","$$= \\dfrac{2}{4} + 1 = \\dfrac{1}{2} + 1 = \\dfrac{3}{2}$$"]],
 ["Ordena de menor a mayor:$$2^{-3} \\qquad (-2)^3 \\qquad \\left(\\dfrac{1}{2}\\right)^{-3} \\qquad 2^0$$", ["$$2^{-3} = \\dfrac{1}{8} \\qquad (-2)^3 = -8$$$$\\left(\\dfrac{1}{2}\\right)^{-3} = 8 \\qquad 2^0 = 1$$","$$(-2)^3 < 2^{-3} < 2^0 < \\left(\\dfrac{1}{2}\\right)^{-3}$$"]]]},
{t:"Una sola potencia", d:"Las propiedades, bases distintas y simplificar expresiones.",
 f:[
 ["Propiedades", TABLA([["Misma base, producto","$a^m \\cdot a^n = a^{m+n}$"],["Misma base, cociente","$a^m : a^n = a^{m-n}$"],["Potencia de potencia","$\\left(a^m\\right)^n = a^{m \\cdot n}$"],["Mismo exponente, producto","$a^n \\cdot b^n = (a \\cdot b)^n$"],["Mismo exponente, cociente","$a^n : b^n = (a : b)^n$"]]) + "<p class='tc-ojo'>Al restar un exponente negativo, los signos se juntan:</p>$$3^4 : 3^{-2} = 3^{4-(-2)} = 3^6$$"],
 ["Bases que no son iguales", "<p>Descompongo cada base en <b>factores primos</b> y junto los que tengan la misma base.</p>$$\\dfrac{6^3 \\cdot 4}{2^4 \\cdot 9} = \\dfrac{2^3 \\cdot 3^3 \\cdot 2^2}{2^4 \\cdot 3^2}$$$$= \\dfrac{2^5 \\cdot 3^3}{2^4 \\cdot 3^2} = 2 \\cdot 3 = 6$$<ol><li>Factorizo las bases.</li><li>Quito los paréntesis.</li><li>Junto las potencias de la misma base arriba y abajo.</li><li>Divido: resto exponentes.</li></ol>"]],
 e:[
 ["Una sola potencia", ...I("Escribe como una sola potencia:", [P("5","3 -7 :-2"), ["$\\left(2^{-3}\\right)^2 : 2^{-8}$","$2^{-6} : 2^{-8} = 2^{-6-(-8)} = 2^2$"], ["$6^5 : 2^5 \\cdot 3^4$","$(6 : 2)^5 \\cdot 3^4 = 3^5 \\cdot 3^4 = 3^9$"]])],
 ["Bases distintas", "Escribe como una sola potencia: $8^4 : 4^3 \\cdot 16$", ["Todo en base 2.$$8 = 2^3 \\qquad 4 = 2^2 \\qquad 16 = 2^4$$","$$\\left(2^3\\right)^4 : \\left(2^2\\right)^3 \\cdot 2^4 = 2^{12} : 2^6 \\cdot 2^4$$", K.mb("2","12 :6 4")]],
 ["Simplificar una fracción", "Simplifica en el mínimo número de potencias:$$\\dfrac{12^2 \\cdot 3^{-3} \\cdot 2^5}{6^{-1} \\cdot 9^2}$$", ["Factorizo las bases.$$\\dfrac{\\left(2^2 \\cdot 3\\right)^2 \\cdot 3^{-3} \\cdot 2^5}{(2 \\cdot 3)^{-1} \\cdot \\left(3^2\\right)^2}$$","Quito paréntesis.$$\\dfrac{2^4 \\cdot 3^2 \\cdot 3^{-3} \\cdot 2^5}{2^{-1} \\cdot 3^{-1} \\cdot 3^4}$$","Junto las de la misma base.$$\\dfrac{2^9 \\cdot 3^{-1}}{2^{-1} \\cdot 3^3}$$","Resto exponentes.$$2^{9-(-1)} \\cdot 3^{-1-3} = 2^{10} \\cdot 3^{-4}$$"]],
 ["Con letras", "Simplifica:$$\\left(a^2 b^3\\right)^2 \\cdot \\left(a b^{-1}\\right)^3 : a^5$$", ["Quito paréntesis.$$a^4 b^6 \\cdot a^3 b^{-3} : a^5$$","Junto las $a$ y las $b$.$$a^{4+3-5} \\cdot b^{6-3}$$","$$a^2 b^3$$"]]],
 o:[[1],[2,4,3]],
 c:[
 I("Una sola potencia:", [P("7","-2 6"), P("3","4 :-3"), P("10","-5 :-5")]), I("Una sola potencia:", [["$\\left(5^{-2}\\right)^{-3}$","$5^{(-2) \\cdot (-3)} = 5^6$"],["$4^{-3} \\cdot 5^{-3}$","$(4 \\cdot 5)^{-3} = 20^{-3}$"]]),
 I("Escribe como una potencia y calcula:", [P("\\left(-\\dfrac{2}{3}\\right)","4 3 :5","\\dfrac{4}{9}"), P("2","-3 5 :-1","8")]),
 ["Escribe como una sola potencia: $9^3 \\cdot 27^{-1} : 3^4$", ["$$\\left(3^2\\right)^3 \\cdot \\left(3^3\\right)^{-1} : 3^4 = 3^6 \\cdot 3^{-3} : 3^4$$", K.mb("3","6 -3 :4")]],
 ["Escribe como una sola potencia: $\\left(25^2 : 5^{-1}\\right) \\cdot 2^5$", ["$$\\left(5^4 : 5^{-1}\\right) \\cdot 2^5 = 5^5 \\cdot 2^5$$","Mismo exponente.$$(5 \\cdot 2)^5 = 10^5$$"]],
 ["Simplifica:$$\\dfrac{2^{-3} \\cdot 3^4 \\cdot 4^2}{6^2}$$", ["$$\\dfrac{2^{-3} \\cdot 3^4 \\cdot 2^4}{2^2 \\cdot 3^2} = \\dfrac{2 \\cdot 3^4}{2^2 \\cdot 3^2}$$","$$2^{-1} \\cdot 3^2 = \\dfrac{9}{2}$$"]],
 ["Simplifica:$$\\left(x^3 y^{-2}\\right)^2 : \\left(x^4 y^{-5}\\right)$$", ["$$x^6 y^{-4} : \\left(x^4 y^{-5}\\right)$$","$$x^{6-4} \\cdot y^{-4-(-5)} = x^2 y$$"]],
 ["Encuentra el error: $2^3 \\cdot 5^2 = 10^5$", ["Ni la base ni el exponente son iguales: <b>no</b> hay propiedad.","$$2^3 \\cdot 5^2 = 8 \\cdot 25 = 200$$"]]]},
{t:"Notación científica", d:"Números muy grandes y muy pequeños, y operar con ellos.",
 f:[
 ["Cómo se escribe", "<p>Un número <b>entre 1 y 10</b> (sin llegar a 10) por una <b>potencia de 10</b>.</p><ul><li>Número <b>grande</b>: exponente positivo.</li></ul>$$384\\,000 = 3,84 \\cdot 10^5$$<ul><li>Número <b>pequeño</b>: exponente negativo.</li></ul>$$0,00012 = 1,2 \\cdot 10^{-4}$$<p>El exponente es el número de lugares que se mueve la coma.</p><p>Si el número no está entre 1 y 10, lo arreglo:</p>$$32 \\cdot 10^4 = 3,2 \\cdot 10^5$$", K.g("0,\\underbrace{0001}_{4 \\text{ lugares}}2||= 1,2 \\cdot 10^{-4}")],
 ["Operar", "<p><b>Multiplicar y dividir</b>: los números por un lado y las potencias por otro. Al final, <b>arreglo</b> el resultado.</p>$$\\left(4 \\cdot 10^6\\right) \\cdot \\left(5 \\cdot 10^{-2}\\right) = 20 \\cdot 10^4 = 2 \\cdot 10^5$$<p><b>Sumar y restar</b>: primero las escribo con la <b>misma potencia</b>, la mayor.</p>$$3 \\cdot 10^5 + 2 \\cdot 10^4 = 3 \\cdot 10^5 + 0,2 \\cdot 10^5$$$$= 3,2 \\cdot 10^5$$<p><b>Comparar</b>: primero el exponente. Si es igual, el número.</p><p class='tc-ojo'>En la calculadora, <b>EXP</b> o <b>×10ˣ</b> ya lleva dentro el 10.</p>"]],
 e:[
 ["Pasar a notación científica", ...I("Escribe en notación científica:", [["$0,0000075$","La coma se mueve 6 lugares a la derecha: $7,5 \\cdot 10^{-6}$"],["$92\\,300\\,000$","7 lugares a la izquierda: $9,23 \\cdot 10^7$"],["$0,45 \\cdot 10^{-3}$","0,45 es menor que 1: $4,5 \\cdot 10^{-4}$"]])],
 ["Multiplicar y dividir", ...I("Calcula en notación científica:", [["$\\left(3 \\cdot 10^{-4}\\right) \\cdot \\left(6 \\cdot 10^9\\right)$","$18 \\cdot 10^5 = 1,8 \\cdot 10^6$"],["$\\left(2 \\cdot 10^3\\right) : \\left(8 \\cdot 10^{-5}\\right)$","$0,25 \\cdot 10^8 = 2,5 \\cdot 10^7$"]])],
 ["Sumar y restar", "Calcula: $7,2 \\cdot 10^6 - 9 \\cdot 10^5$", ["Escribo las dos con $10^6$.$$9 \\cdot 10^5 = 0,9 \\cdot 10^6$$","Resto los números.$$7,2 \\cdot 10^6 - 0,9 \\cdot 10^6 = 6,3 \\cdot 10^6$$"]]],
 o:[[1],[2,3]],
 c:[
 I("Escribe en notación científica:", [["$0,0008$","$8 \\cdot 10^{-4}$"],["$6\\,150\\,000$","$6,15 \\cdot 10^6$"],["$0,000031$","$3,1 \\cdot 10^{-5}$"]]),
 I("Escribe con todas las cifras:", [["$2,7 \\cdot 10^{-3}$","$0,0027$"],["$5,04 \\cdot 10^5$","$504\\,000$"]]),
 I("Arregla para que sea notación científica:", [["$47 \\cdot 10^6$","$4,7 \\cdot 10^7$"],["$0,08 \\cdot 10^4$","$8 \\cdot 10^2$"],["$130 \\cdot 10^{-5}$","$1,3 \\cdot 10^{-3}$"]]),
 ["Ordena de menor a mayor:$$4 \\cdot 10^{-5} \\qquad 3,9 \\cdot 10^{-4} \\qquad 8 \\cdot 10^{-6}$$", ["Miro el exponente: $-6 < -5 < -4$.","$$8 \\cdot 10^{-6} < 4 \\cdot 10^{-5} < 3,9 \\cdot 10^{-4}$$"]],
 I("Calcula:", [["$\\left(2,5 \\cdot 10^7\\right) \\cdot \\left(4 \\cdot 10^{-3}\\right)$","$10 \\cdot 10^4 = 10^5$"],["$\\left(9 \\cdot 10^2\\right) : \\left(3 \\cdot 10^8\\right)$","$3 \\cdot 10^{-6}$"]]),
 ["Calcula: $4 \\cdot 10^8 + 5 \\cdot 10^7$", ["$$4 \\cdot 10^8 + 0,5 \\cdot 10^8 = 4,5 \\cdot 10^8$$"]],
 ["Un virus mide $1,2 \\cdot 10^{-7}$ m. ¿Cuánto miden 50 000 virus en fila?", ["$$50\\,000 = 5 \\cdot 10^4$$","$$\\left(1,2 \\cdot 10^{-7}\\right) \\cdot \\left(5 \\cdot 10^4\\right) = 6 \\cdot 10^{-3} \\text{ m}$$Los virus en fila miden 0,006 m, que son <b>6 milímetros</b>."]],
 ["La luz viaja a $3 \\cdot 10^8$ m/s. ¿Cuántos segundos tarda en recorrer $1,5 \\cdot 10^{11}$ m, la distancia del Sol a la Tierra?", ["$$\\left(1,5 \\cdot 10^{11}\\right) : \\left(3 \\cdot 10^8\\right) = 0,5 \\cdot 10^3$$","$$= 5 \\cdot 10^2 = 500 \\text{ s}$$La luz tarda <b>500 segundos</b>, unos 8 minutos."]]]},
{t:"Raíces y radicales", d:"Exponente fraccionario, simplificar, sacar factores y sumar raíces.",
 f:[
 ["La raíz y el exponente fraccionario", "$$\\sqrt[n]{a} = b \\text{ si } b^n = a$$<p>Si $n$ es par, $b$ es el positivo (o 0): $\\sqrt{9} = 3$.</p><p>Una raíz es una potencia de exponente <b>fraccionario</b>: el <b>índice</b> va abajo.</p>$$\\sqrt[n]{a^m} = a^{\\tfrac{m}{n}}$$$$\\sqrt[3]{5^2} = 5^{\\tfrac{2}{3}}$$<ul><li>Índice <b>par</b>: el radicando no puede ser negativo.</li><li>Índice <b>impar</b>: sí puede. $\\sqrt[3]{-8} = -2$</li></ul>", K.g("\\sqrt[3]{1728} = \\sqrt[3]{" + K.F(1728) + "}||= 2^2 \\cdot 3 = 12")],
 ["Calcular y simplificar factorizando", "<p>Factorizo el radicando y divido cada exponente entre el índice.</p>$$\\sqrt[4]{81} = \\sqrt[4]{3^4} = 3$$<p><b>Simplificar el índice</b>: divido índice y exponentes entre el mismo número.</p>$$\\sqrt[6]{2^3} = \\sqrt[2]{2^1} = \\sqrt{2}$$<p><b>Propiedades</b>, con el mismo índice:</p>$$\\sqrt{a} \\cdot \\sqrt{b} = \\sqrt{a \\cdot b}$$$$\\sqrt{a} : \\sqrt{b} = \\sqrt{a : b}$$"],
 ["Sacar factores y sumar raíces", "<p><b>Sacar factores</b>: divido el exponente entre el índice. El cociente sale fuera y el resto se queda dentro.</p>$$\\sqrt{72} = \\sqrt{2^3 \\cdot 3^2} = 2 \\cdot 3 \\cdot \\sqrt{2} = 6\\sqrt{2}$$<p><b>Sumar</b>: solo se juntan las raíces <b>iguales</b>, mismo índice y mismo radicando.</p>$$5\\sqrt{2} + 3\\sqrt{2} = 8\\sqrt{2}$$<p class='tc-ojo'>$\\sqrt{2} + \\sqrt{3}$ no se puede juntar.</p>"]],
 e:[
 ["Calcular factorizando", ...I("Calcula factorizando el radicando:", [["$\\sqrt{1\\,296}$",`$\\sqrt{${K.F(1296)}} = 2^2 \\cdot 3^2 = 36$`],["$\\sqrt[3]{216}$",`$\\sqrt[3]{${K.F(216)}} = 2 \\cdot 3 = 6$`],["$\\sqrt[5]{-32}$","$\\sqrt[5]{(-2)^5} = -2$"]])],
 ["Raíz, exponente e índice", ...I("Haz lo que se pide:", [["Escribe como potencia $\\sqrt[4]{7^3}$","$7^{\\tfrac{3}{4}}$"],["Escribe como raíz $5^{\\tfrac{1}{2}}$","$\\sqrt{5}$"],["Simplifica $\\sqrt[12]{a^8}$","Divido entre 4: $\\sqrt[3]{a^2}$"]])],
 ["Sacar factores", ...I("Saca de la raíz todo lo que puedas:", [["$\\sqrt{180}$",`$\\sqrt{${K.F(180)}} = 2 \\cdot 3 \\cdot \\sqrt{5} = 6\\sqrt{5}$`],["$\\sqrt[3]{54}$",`$\\sqrt[3]{${K.F(54)}} = 3\\sqrt[3]{2}$`],["$\\sqrt{a^5 b^2}$","$5 : 2$ da 2 y resto 1: $a^2 b \\sqrt{a}$"]])],
 ["Sumar raíces", "Simplifica: $\\sqrt{45} - 2\\sqrt{20} + 3\\sqrt{5}$", ["Saco factores.$$\\sqrt{45} = \\sqrt{3^2 \\cdot 5} = 3\\sqrt{5}$$$$\\sqrt{20} = \\sqrt{2^2 \\cdot 5} = 2\\sqrt{5}$$","Sustituyo.$$3\\sqrt{5} - 2 \\cdot 2\\sqrt{5} + 3\\sqrt{5}$$","Junto: $3 - 4 + 3 = 2$.$$2\\sqrt{5}$$"]]],
 o:[[2],[1],[3,4]],
 c:[
 I("Calcula factorizando:", [["$\\sqrt{484}$",`$\\sqrt{${K.F(484)}} = 2 \\cdot 11 = 22$`],["$\\sqrt[3]{3\\,375}$",`$\\sqrt[3]{${K.F(3375)}} = 3 \\cdot 5 = 15$`]]),
 I("Escribe como potencia:", [["$\\sqrt{3}$","$3^{\\tfrac{1}{2}}$"],["$\\sqrt[5]{2^4}$","$2^{\\tfrac{4}{5}}$"],["$\\sqrt[3]{x}$","$x^{\\tfrac{1}{3}}$"]]),
 I("Escribe como raíz y calcula:", [["$25^{\\tfrac{1}{2}}$","$\\sqrt{25} = 5$"],["$8^{\\tfrac{2}{3}}$","$\\sqrt[3]{8^2} = \\sqrt[3]{64} = 4$"]]),
 I("Simplifica el índice:", [["$\\sqrt[6]{5^4}$","Entre 2: $\\sqrt[3]{5^2}$"],["$\\sqrt[9]{8}$","$\\sqrt[9]{2^3} = \\sqrt[3]{2}$"]]),
 I("Calcula en una sola raíz:", [["$\\sqrt{2} \\cdot \\sqrt{18}$","$\\sqrt{36} = 6$"],["$\\sqrt[3]{40} : \\sqrt[3]{5}$","$\\sqrt[3]{8} = 2$"]]),
 I("Saca factores:", [["$\\sqrt{98}$","$\\sqrt{2 \\cdot 7^2} = 7\\sqrt{2}$"],["$\\sqrt{75}$","$\\sqrt{3 \\cdot 5^2} = 5\\sqrt{3}$"],["$\\sqrt[3]{40}$","$\\sqrt[3]{2^3 \\cdot 5} = 2\\sqrt[3]{5}$"]]),
 ["Simplifica: $\\sqrt{12} + \\sqrt{27} - 4\\sqrt{3}$", ["$$\\sqrt{12} = 2\\sqrt{3} \\qquad \\sqrt{27} = 3\\sqrt{3}$$","$$2\\sqrt{3} + 3\\sqrt{3} - 4\\sqrt{3} = \\sqrt{3}$$"]],
 ["Simplifica: $3\\sqrt{8} - \\sqrt{50} + \\sqrt{28}$", ["$$\\sqrt{8} = 2\\sqrt{2} \\qquad \\sqrt{50} = 5\\sqrt{2} \\qquad \\sqrt{28} = 2\\sqrt{7}$$","$$6\\sqrt{2} - 5\\sqrt{2} + 2\\sqrt{7} = \\sqrt{2} + 2\\sqrt{7}$$","No se puede seguir: los radicandos son distintos."]]]}
]);
})();
window.TEMA.num = 2;   /* número del tema en el curso */
