/* 3.º ESO · Ampliación: lo que no entra en los temas */
(function(){
var I = K.it, R = String.raw;
K.tema("3.º ESO", "3eso.html", "Ampliación", "La suma de una progresión geométrica.", [
{t:"Suma de una progresión geométrica", d:"Sumar muchos términos sin escribirlos todos.",
 f:[
 ["La suma", "<p>Suma de los $n$ primeros términos, si $r$ no es 1:</p>$$S_n = \\dfrac{a_1 \\cdot (r^n - 1)}{r - 1}$$<p>Los 6 primeros de 3, 6, 12…:</p>$$S_6 = \\dfrac{3 \\cdot (2^6 - 1)}{2 - 1} = 3 \\cdot 63 = 189$$<p>Compruebo sumando:</p>$$3 + 6 + 12 + 24 + 48 + 96 = 189$$"]],
 e:[
 ["Sumar", "Suma los 6 primeros términos de $5, 10, 20, 40\\ldots$", ["Es geométrica.$$r = 10 : 5 = 2$$","$$S_6 = \\dfrac{5 \\cdot (2^6 - 1)}{2 - 1} = 5 \\cdot 63 = 315$$"]],
 ["Con una fracción", "Suma los 5 primeros términos de $16, 8, 4\\ldots$", ["$$r = 8 : 16 = \\dfrac{1}{2} \\qquad r^5 = \\dfrac{1}{32}$$", R`$$S_5 = \dfrac{16 \cdot \left(\frac{1}{32} - 1\right)}{\frac{1}{2} - 1} = \dfrac{16 \cdot \left(-\frac{31}{32}\right)}{-\frac{1}{2}}$$`, R`$$= \dfrac{-15,5}{-0,5} = 31$$`, "Compruebo:$$16 + 8 + 4 + 2 + 1 = 31$$"]],
 ["Problema: la noticia", "Ana cuenta una noticia a 3 personas el primer día. Al día siguiente, cada una de ellas se la cuenta a otras 3, y así cada día. ¿Cuántas personas se han enterado por Ana en 5 días?", ["Cada día: 3, 9, 27…$$a_1 = 3 \\qquad r = 3$$", R`$$S_5 = \dfrac{3 \cdot (3^5 - 1)}{3 - 1} = \dfrac{3 \cdot 242}{2} = 363$$`, "En 5 días se han enterado <b>363 personas</b>."]]],
 o:[[1,2,3]],
 c:[
 ["Suma los 8 primeros términos de $4, 8, 16, 32\\ldots$", ["$$S_8 = \\dfrac{4 \\cdot (2^8 - 1)}{2 - 1} = 4 \\cdot 255 = 1020$$"]],
 ["Suma los 5 primeros términos de $2, 6, 18\\ldots$", ["$$r = 6 : 2 = 3$$","$$S_5 = \\dfrac{2 \\cdot (3^5 - 1)}{3 - 1} = 243 - 1 = 242$$"]],
 ["En una progresión geométrica, $a_1 = 10$ y $r = 2$. Calcula $S_7$.", ["$$S_7 = \\dfrac{10 \\cdot (2^7 - 1)}{2 - 1} = 10 \\cdot 127 = 1270$$"]],
 ["Suma los 6 primeros términos de $3, -6, 12, -24\\ldots$", ["$$r = -6 : 3 = -2 \\qquad (-2)^6 = 64$$","$$S_6 = \\dfrac{3 \\cdot (64 - 1)}{-2 - 1} = \\dfrac{189}{-3} = -63$$"]],
 ["Calcula $1 + 3 + 9 + 27 + \\ldots + 729$.", ["¿Cuántos son? $729 = 3^6$, y el primero es $3^0$: son 7.","$$S_7 = \\dfrac{1 \\cdot (3^7 - 1)}{3 - 1} = \\dfrac{2186}{2} = 1093$$"]],
 ["Ahorro 1 € en enero, 2 € en febrero, 4 € en marzo… ¿Cuánto he ahorrado en total al acabar octubre?", ["Son 8 meses, con $a_1 = 1$ y $r = 2$.$$S_8 = \\dfrac{1 \\cdot (2^8 - 1)}{2 - 1} = 255$$","He ahorrado <b>255 €</b>."]],
 ["Una corredora hace 10 km la primera semana y cada semana un 10 % más. ¿Cuántos kilómetros hace en las 4 primeras semanas?", ["Un 10 % más es multiplicar por 1,1: $r = 1,1$.","$$S_4 = \\dfrac{10 \\cdot (1,1^4 - 1)}{1,1 - 1} = \\dfrac{10 \\cdot 0,4641}{0,1} = 46,41$$","En 4 semanas hace <b>46,41 km</b>."]],
 ["En una progresión geométrica, $r = 2$ y $S_5 = 155$. Halla $a_1$.", ["$$a_1 \\cdot \\dfrac{2^5 - 1}{2 - 1} = 155$$","$$31 \\cdot a_1 = 155$$$$a_1 = 5$$"]]]}
]);
TEMA.control = null; TEMA.num = 14;
})();
