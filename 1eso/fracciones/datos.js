/* 1.º ESO · Fracciones. Las soluciones las hace K (assets/v2/calculos.js) */
(function(){
var I = K.it, q = K.fr, B = K.barras;
K.tema("1.º ESO", "1eso.html", "Fracciones", "Qué significa una fracción, cómo se comparan, las cuatro operaciones y los primeros problemas.", [
{t:"Qué es una fracción", d:"Partes de la unidad, la recta numérica y la fracción de una cantidad.",
 f:[
 ["Numerador y denominador", "$$\\dfrac{3}{4}$$<ul><li><b>Denominador</b> (abajo): en cuántas partes <b>iguales</b> divido la unidad.</li><li><b>Numerador</b> (arriba): cuántas partes cojo.</li></ul><p>También es una división:</p>$$\\dfrac{3}{4} = 3 : 4 = 0,75$$<p class='tc-ojo'>El denominador nunca puede ser 0.</p>", B([[3,4]])],
 ["¿Mayor o menor que 1?", "<ul><li>Numerador <b>menor</b> que el denominador: vale menos de 1 (<b>propia</b>).</li><li>Numerador <b>igual</b>: vale 1.</li><li>Numerador <b>mayor</b>: vale más de 1 (<b>impropia</b>). Se puede escribir como un entero más una fracción.</li></ul>$$\\dfrac{7}{4} = 1 + \\dfrac{3}{4}$$<p>Porque $7 : 4$ da 1 y sobran 3.</p>", K.recta(0,2,4,[[.5,"2/4"],[1.75,"7/4"]])],
 ["Fracción de una cantidad", "<p>Para calcular $\\dfrac{2}{3}$ de 18:</p><ol><li><b>Divido</b> entre el denominador: así sé cuánto vale una parte.</li><li><b>Multiplico</b> por el numerador: cojo las partes que quiero.</li></ol>$$18 : 3 = 6$$$$6 \\cdot 2 = 12$$<p>Si sé la parte y busco el total, al revés. Si $\\dfrac{2}{3}$ de un número son 12:</p>$$12 : 2 = 6$$$$6 \\cdot 3 = 18$$", B([[2,3]])]],
 e:[
 ["Leer un dibujo", "¿Qué fracción está pintada? ¿Y sin pintar?", ["Cuento todas las partes: 8. Es el denominador.","Pintadas hay 5 y sin pintar 3.$$\\text{Pintada: } \\dfrac{5}{8} \\qquad \\text{Sin pintar: } \\dfrac{3}{8}$$"], B([[5,8,"?"]])],
 ["Un entero más una fracción", ...I("Escribe como un entero más una fracción:", [["$\\dfrac{9}{4}$","$9 : 4$ da 2 y sobra 1: $\\dfrac{9}{4} = 2 + \\dfrac{1}{4}$"],["$\\dfrac{11}{3}$","$11 : 3$ da 3 y sobran 2: $\\dfrac{11}{3} = 3 + \\dfrac{2}{3}$"]])],
 ["Fracción de una cantidad", "En una clase de 28 alumnos, $\\dfrac{3}{4}$ van andando al instituto. ¿Cuántos van andando? ¿Cuántos no?", ["Divido entre el denominador y multiplico por el numerador." + K.de(3,4,28,"alumnos"), "Los demás:$$28 - 21 = 7 \\text{ alumnos}$$Van andando <b>21</b> y no van andando <b>7</b>."]]],
 o:[[1],[2],[3]],
 c:[
 ["¿Qué fracción está pintada en cada barra?", ["a) 4 de 6 partes: $\\dfrac{4}{6}$","b) 3 de 10 partes: $\\dfrac{3}{10}$"], B([[4,6,"a"],[3,10,"b"]])],
 I("¿Es mayor, menor o igual que 1?", [["$\\dfrac{5}{9}$","$5 < 9$: <b>menor</b> que 1."],["$\\dfrac{7}{7}$","<b>Igual</b> a 1."],["$\\dfrac{12}{5}$","$12 > 5$: <b>mayor</b> que 1."]]),
 I("Calcula:", [["$\\dfrac{2}{5}$ de 35","$35 : 5 = 7$ y $7 \\cdot 2 = 14$"],["$\\dfrac{3}{8}$ de 64","$64 : 8 = 8$ y $8 \\cdot 3 = 24$"]]),
 I("Escribe como un entero más una fracción:", [["$\\dfrac{7}{2}$","$7 : 2$ da 3 y sobra 1: $3 + \\dfrac{1}{2}$"],["$\\dfrac{13}{5}$","$13 : 5$ da 2 y sobran 3: $2 + \\dfrac{3}{5}$"]]),
 I("Escribe como fracción y como decimal:", [["Medio kilo","$\\dfrac{1}{2} = 1 : 2 = 0,5$"],["Tres cuartos de hora","$\\dfrac{3}{4} = 3 : 4 = 0,75$"],["Dos quintos de la clase","$\\dfrac{2}{5} = 2 : 5 = 0,4$"]]),
 ["Un cine tiene 500 butacas y se han llenado $\\dfrac{7}{10}$. ¿Cuántas quedan vacías?", ["Llenas:" + K.de(7,10,500), "Vacías:$$500 - 350 = 150$$Quedan vacías <b>150 butacas</b>."]],
 ["¿Qué fracción señala el punto?", ["Entre el 0 y el 1 hay 5 partes: el denominador es 5.","He avanzado 8 partes: $\\dfrac{8}{5}$, que es $1 + \\dfrac{3}{5}$."], K.recta(0,2,5,[[1.6,"?"]])],
 ["Los $\\dfrac{2}{7}$ de los alumnos de un curso van a clase de música. Son 24. ¿Cuántos alumnos hay en el curso?", [K.total(2,7,24,"alumnos") + "En el curso hay <b>84 alumnos</b>."]]]},
{t:"Fracciones equivalentes", d:"Simplificar, reducir a común denominador y comparar.",
 f:[
 ["Fracciones equivalentes", "<p>Son las que <b>valen lo mismo</b>. Salen al multiplicar o dividir arriba y abajo por el <b>mismo</b> número.</p>$$\\dfrac{1}{2} = \\dfrac{2}{4} = \\dfrac{4}{8}$$<p>Para comprobarlo, multiplico <b>en cruz</b>:</p>$$\\dfrac{2}{4} = \\dfrac{4}{8}$$$$2 \\cdot 8 = 4 \\cdot 4$$", B([[1,2],[2,4],[4,8]])],
 ["Simplificar", "<p>Divido arriba y abajo por un divisor común hasta que no se pueda más: <b>fracción irreducible</b>.</p>$$\\dfrac{24}{36} = \\dfrac{12}{18} = \\dfrac{6}{9} = \\dfrac{2}{3}$$<p>De una vez: divido entre el <b>MCD</b>, que es 12.</p>$$\\dfrac{24 : 12}{36 : 12} = \\dfrac{2}{3}$$"],
 ["Comparar fracciones", "<ul><li><b>Mismo denominador</b>: es mayor la de mayor numerador.</li><li><b>Mismo numerador</b>: es mayor la de <b>menor</b> denominador.</li><li><b>Distintos</b>: busco un denominador común, el <b>mcm</b>.</li></ul><p>¿$\\dfrac{2}{3}$ o $\\dfrac{3}{4}$? El mcm es 12:</p>$$\\dfrac{2}{3} = \\dfrac{8}{12} \\qquad \\dfrac{3}{4} = \\dfrac{9}{12}$$<p>Es mayor $\\dfrac{3}{4}$.</p>", B([[8,12,"2/3"],[9,12,"3/4"]])]],
 e:[
 ["Completar", ...I("Completa para que sean equivalentes:", [["$\\dfrac{3}{5} = \\dfrac{\\square}{20}$","$20 : 5 = 4$, multiplico por 4: $3 \\cdot 4 = 12$. Queda $\\dfrac{12}{20}$."],["$\\dfrac{18}{24} = \\dfrac{3}{\\square}$","$18 : 3 = 6$, divido entre 6: $24 : 6 = 4$. Queda $\\dfrac{3}{4}$."]])],
 ["Simplificar", "Simplifica $\\dfrac{45}{60}$ hasta la fracción irreducible.", ["Los dos acaban en 0 o 5: divido entre 5.$$\\dfrac{45}{60} = \\dfrac{9}{12}$$","Los dos son múltiplos de 3: divido entre 3.$$\\dfrac{9}{12} = \\dfrac{3}{4}$$","3 y 4 no tienen divisores comunes: es irreducible.$$\\dfrac{45}{60} = \\dfrac{3}{4}$$"]],
 ["Ordenar", "Ordena de menor a mayor:$$\\dfrac{1}{2} \\qquad \\dfrac{3}{5} \\qquad \\dfrac{7}{10}$$", ["Denominador común.$$\\text{mcm}(2, 5, 10) = 10$$","Paso las tres a décimos.$$\\dfrac{5}{10} \\qquad \\dfrac{6}{10} \\qquad \\dfrac{7}{10}$$","Comparo los numeradores.$$\\dfrac{1}{2} < \\dfrac{3}{5} < \\dfrac{7}{10}$$"], B([[5,10,"1/2"],[6,10,"3/5"],[7,10,"7/10"]])]],
 o:[[1],[2],[3]],
 c:[
 I("Escribe dos fracciones equivalentes a cada una:", [["$\\dfrac{2}{3}$","Por 2 y por 3: $\\dfrac{4}{6}$ y $\\dfrac{6}{9}$"],["$\\dfrac{5}{4}$","Por 2 y por 3: $\\dfrac{10}{8}$ y $\\dfrac{15}{12}$"]]),
 I("¿Son equivalentes?", [["$\\dfrac{3}{4}$ y $\\dfrac{9}{12}$","$3 \\cdot 12 = 36$ y $4 \\cdot 9 = 36$: <b>sí</b>."],["$\\dfrac{2}{5}$ y $\\dfrac{5}{12}$","$2 \\cdot 12 = 24$ y $5 \\cdot 5 = 25$: <b>no</b>."]]),
 I("Simplifica:", [["$\\dfrac{12}{18}$","Entre 6: $\\dfrac{12}{18} = \\dfrac{2}{3}$"],["$\\dfrac{20}{50}$","Entre 10: $\\dfrac{20}{50} = \\dfrac{2}{5}$"],["$\\dfrac{21}{28}$","Entre 7: $\\dfrac{21}{28} = \\dfrac{3}{4}$"]]),
 I("Completa:", [["$\\dfrac{4}{7} = \\dfrac{\\square}{21}$","Por 3: $\\dfrac{12}{21}$"],["$\\dfrac{10}{15} = \\dfrac{2}{\\square}$","Entre 5: $\\dfrac{2}{3}$"]]),
 I("¿Cuál es mayor?", [["$\\dfrac{5}{8}$ o $\\dfrac{3}{8}$","Mismo denominador: $\\dfrac{5}{8}$."],["$\\dfrac{2}{5}$ o $\\dfrac{2}{9}$","Mismo numerador, la de menor denominador: $\\dfrac{2}{5}$."],["$\\dfrac{3}{4}$ o $\\dfrac{5}{6}$","$\\dfrac{9}{12}$ y $\\dfrac{10}{12}$: es mayor $\\dfrac{5}{6}$."]]),
 ["Ordena de menor a mayor:$$\\dfrac{2}{3} \\qquad \\dfrac{1}{2} \\qquad \\dfrac{5}{6}$$", ["$$\\text{mcm}(3, 2, 6) = 6$$","$$\\dfrac{4}{6} \\qquad \\dfrac{3}{6} \\qquad \\dfrac{5}{6}$$","$$\\dfrac{1}{2} < \\dfrac{2}{3} < \\dfrac{5}{6}$$"]],
 ["Simplifica $\\dfrac{36}{48}$ usando el MCD.", [...K.mcd(36,48), "Divido arriba y abajo entre 12.$$\\dfrac{36}{48} = \\dfrac{3}{4}$$"]],
 ["Marta ha leído $\\dfrac{3}{5}$ de un libro y Pablo $\\dfrac{4}{7}$ del mismo libro. ¿Quién ha leído más?", ["$$\\text{mcm}(5, 7) = 35$$","$$\\dfrac{3}{5} = \\dfrac{21}{35} \\qquad \\dfrac{4}{7} = \\dfrac{20}{35}$$","Ha leído más <b>Marta</b>."]]]},
{t:"Sumar y restar fracciones", d:"Con el mismo denominador y con distinto denominador.",
 f:[
 ["Mismo denominador", "<p>Sumo o resto los <b>numeradores</b> y dejo el <b>mismo denominador</b>.</p>$$\\dfrac{2}{7} + \\dfrac{3}{7} = \\dfrac{5}{7}$$<p class='tc-ojo'>Los denominadores <b>no</b> se suman: siguen siendo séptimos.</p>", B([[2,7,"suma",3]])],
 ["Distinto denominador", "<ol><li>Calculo el <b>mcm</b> de los denominadores: es el denominador común.</li><li>Divido el mcm entre cada denominador y multiplico por su numerador.</li><li>Sumo o resto los numeradores.</li><li>Simplifico si se puede.</li></ol>", K.g("\\dfrac{1}{4} + \\dfrac{5}{6}||\\text{mcm}(4, 6) = 12||\\dfrac{3}{12} + \\dfrac{10}{12} = \\dfrac{13}{12}")],
 ["Con números enteros", "<p>Un entero es una fracción con denominador 1.</p>$$2 + \\dfrac{3}{5} = \\dfrac{2}{1} + \\dfrac{3}{5} = \\dfrac{10}{5} + \\dfrac{3}{5} = \\dfrac{13}{5}$$<p>La unidad entera, en quintos:</p>$$1 = \\dfrac{5}{5}$$<p>Así se calcula <b>lo que falta</b>:</p>$$1 - \\dfrac{2}{5} = \\dfrac{5}{5} - \\dfrac{2}{5} = \\dfrac{3}{5}$$"]],
 e:[
 ["Dos fracciones", ...K.sum("Calcula:", "3/4 + 1/6")],
 ["Tres fracciones", ...K.sum("Calcula y simplifica:", "5/6 - 1/4 + 1/3")],
 ["Con un entero", ...K.sum("Calcula:", "2 - 3/8")],
 ["Problema: lo que falta", "Un depósito tiene $\\dfrac{1}{3}$ de agua por la mañana y añadimos $\\dfrac{2}{5}$ por la tarde. ¿Qué fracción está llena? ¿Cuánto falta?", ["Sumo lo que hay.$$\\dfrac{1}{3} + \\dfrac{2}{5} = \\dfrac{5}{15} + \\dfrac{6}{15} = \\dfrac{11}{15}$$","Lo que falta hasta la unidad.$$1 - \\dfrac{11}{15} = \\dfrac{15}{15} - \\dfrac{11}{15} = \\dfrac{4}{15}$$Están llenos $\\dfrac{11}{15}$ y faltan $\\dfrac{4}{15}$."]],
 ["Mismo denominador", ...I("Calcula y simplifica:", ["5/9 + 1/9","7/8 - 3/8","2/5 + 4/5 - 1/5"])]],
 o:[[5],[1,2,4],[3]],
 c:[
 I("Calcula:", ["3/8 + 2/8","7/9 - 4/9"]),
 K.sum("Calcula:", "1/2 + 1/5"), K.sum("Calcula:", "5/6 - 3/8"), K.sum("Calcula:", "3 + 1/4"), K.sum("Calcula y simplifica:", "7/10 - 1/6"), K.sum("Calcula:", "2/3 + 1/4 - 1/2"),
 ["He comido $\\dfrac{1}{4}$ de pizza y mi hermana $\\dfrac{3}{8}$. ¿Qué fracción queda?", ["Lo que hemos comido.$$\\dfrac{1}{4} + \\dfrac{3}{8} = \\dfrac{2}{8} + \\dfrac{3}{8} = \\dfrac{5}{8}$$","Lo que queda.$$1 - \\dfrac{5}{8} = \\dfrac{3}{8}$$Quedan $\\dfrac{3}{8}$ de pizza."]],
 ["Un alumno ha escrito $\\dfrac{1}{2} + \\dfrac{1}{3} = \\dfrac{2}{5}$. ¿Qué ha hecho mal?", ["Ha sumado los numeradores y también los denominadores. Eso no se hace.","Lo correcto:$$\\dfrac{1}{2} + \\dfrac{1}{3} = \\dfrac{3}{6} + \\dfrac{2}{6} = \\dfrac{5}{6}$$"]]]},
{t:"Multiplicar y dividir fracciones", d:"Los productos, la división en cruz y problemas.",
 f:[
 ["Multiplicar", "<p>Numerador por numerador y denominador por denominador.</p>$$\\dfrac{2}{3} \\cdot \\dfrac{4}{5} = \\dfrac{2 \\cdot 4}{3 \\cdot 5} = \\dfrac{8}{15}$$<p>«La mitad <b>de</b> un tercio» es una multiplicación:</p>$$\\dfrac{1}{2} \\cdot \\dfrac{1}{3} = \\dfrac{1}{6}$$<p class='tc-ojo'>Aquí no hace falta el mcm.</p>"],
 ["Dividir", "<p>Multiplico <b>en cruz</b>:</p>$$\\dfrac{2}{3} : \\dfrac{4}{5} = \\dfrac{2 \\cdot 5}{3 \\cdot 4} = \\dfrac{10}{12} = \\dfrac{5}{6}$$<p>Dividir es ver <b>cuántas veces cabe</b>. ¿Cuántos cuartos hay en 2?</p>$$2 : \\dfrac{1}{4} = \\dfrac{2 \\cdot 4}{1 \\cdot 1} = 8$$", B([[4,4,"1"],[4,4,"1"]])]],
 e:[
 ["Multiplicar y simplificar", ...I("Calcula y simplifica:", ["3/4 * 2/9","5 * 3/10"])],
 ["Dividir", ...I("Calcula y simplifica:", ["3/5 : 9/10","6 : 3/4"])],
 ["¿Cuántas veces cabe?", "¿Cuántos vasos de $\\dfrac{1}{5}$ de litro se llenan con 3 litros de zumo?", ["Cuántas veces cabe: es una división.$$3 : \\dfrac{1}{5}$$","Multiplico en cruz.$$\\dfrac{3 \\cdot 5}{1 \\cdot 1} = 15$$Se llenan <b>15 vasos</b>."]]],
 o:[[1],[2,3]],
 c:[
 I("Calcula:", ["2/5 * 3/7","1/4 * 8/3"]), I("Calcula:", ["4/5 : 2/3","1/6 : 1/2"]), I("Calcula y simplifica:", ["4 * 5/8","10 : 5/6"]),
 ["Calcula y simplifica: $\\dfrac{9}{10} \\cdot \\dfrac{5}{6}$", K.por(9,10,5,6)],
 K.una("Calcula y simplifica. Primero, la multiplicación:", "1/2 + 3/4 * 2/5"),
 ["Queda $\\dfrac{3}{4}$ de una tarta y me como la mitad de lo que queda. ¿Qué fracción de la tarta me como?", ["«La mitad de» es multiplicar por $\\dfrac{1}{2}$.", K.por(1,2,3,4)[0] + "Me como $\\dfrac{3}{8}$ de la tarta."]],
 ["Una botella tiene $\\dfrac{3}{4}$ de litro. ¿Cuántos litros hay en 12 botellas?", ["$$12 \\cdot \\dfrac{3}{4} = \\dfrac{36}{4} = 9$$Hay <b>9 litros</b>."]],
 I("Escribe la operación y calcula:", [["Un tercio de $\\dfrac{6}{7}$",K.cad("1/3 * 6/7")],["Cuántas veces cabe $\\dfrac{1}{8}$ en $\\dfrac{3}{4}$",K.cad("3/4 : 1/8")]])]}
]);
})();
window.TEMA.num = 3;   /* número del tema en el curso */
