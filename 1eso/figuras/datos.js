/* 1.º ESO · Figuras planas */
(function(){
var I = K.it, rd = Math.PI/180, C = (r,g) => [r*Math.cos(g*rd), r*Math.sin(g*rd)];
K.tema("1.º ESO", "1eso.html", "Figuras planas", "", [
{t:"Rectas y ángulos", d:"Tipos de ángulos, relaciones entre ellos y operaciones con grados y minutos.",
 f:[
 ["Rectas y ángulos", "<p>Dos rectas del plano son:</p><ul><li><b>Secantes</b>: se cortan en un punto. Si forman ángulos de 90º, son <b>perpendiculares</b>.</li><li><b>Paralelas</b>: no se cortan.</li></ul>" + TABLA([["Ángulo","Medida"],["Agudo","menos de 90º"],["Recto","90º"],["Obtuso","entre 90º y 180º"],["Llano","180º"],["Completo","360º"]])],
 ["Relaciones entre ángulos", "<ul><li><b>Complementarios</b>: suman 90º.</li><li><b>Suplementarios</b>: suman 180º.</li><li><b>Opuestos por el vértice</b>: son iguales.</li></ul><p>Con dos rectas que se cortan, si uno mide 50º:</p>$$a = 180º - 50º = 130º$$$$b = 50º$$", G.f([["l",[C(5,0),C(5,180)]],["l",[C(5,50),C(5,230)]],["g",[0,0],C(5,0),C(5,50),"50º"],["g",[0,0],C(5,50),C(5,180),"a"],["g",[0,0],C(5,180),C(5,230),"b"]])],
 ["Grados y minutos", "<p>1 grado son 60 minutos: $1º = 60'$.</p><p><b>Sumar</b>: si los minutos llegan a 60, cambio 60 por 1 grado.</p>$$25º \\, 40' + 12º \\, 35' = 37º \\, 75' = 38º \\, 15'$$<p><b>Restar</b>: si faltan minutos, cambio 1 grado por 60 minutos.</p>$$40º \\, 10' - 15º \\, 30'$$$$39º \\, 70' - 15º \\, 30' = 24º \\, 40'$$<p class='tc-ojo'>Van de 60 en 60, como el reloj. No de 100 en 100.</p>"]],
 e:[
 ["Clasificar", ...I("¿Qué tipo de ángulo es?", [["$35º$","<b>Agudo</b>."],["$145º$","<b>Obtuso</b>."],["El que forman las agujas del reloj a las 3 en punto","<b>Recto</b>: $360 : 12 = 30$ y $3 \\cdot 30 = 90$ grados."]])],
 ["Complementario y suplementario", ...I("Calcula:", [["El complementario de 28º","$90 - 28 = 62$, es decir, 62º"],["El suplementario de 75º","$180 - 75 = 105$, es decir, 105º"]])],
 ["Ángulos en la figura", "Halla los ángulos $a$, $b$ y $c$.", ["$a$ y 115º forman un ángulo llano.$$a = 180º - 115º = 65º$$","$b$ es opuesto por el vértice al de 115º.$$b = 115º$$","$c$ es opuesto a $a$.$$c = 65º$$"], G.f([["l",[C(5,0),C(5,180)]],["l",[C(5,115),C(5,295)]],["g",[0,0],C(5,0),C(5,115),"115º"],["g",[0,0],C(5,115),C(5,180),"a"],["g",[0,0],C(5,180),C(5,295),"b"],["g",[0,0],C(5,295),C(5,360),"c"]])],
 ["Con minutos", ...I("Calcula:", [["$18º \\, 50' + 21º \\, 25'$","$39º \\, 75' = 40º \\, 15'$"],["$90º - 34º \\, 20'$","$89º \\, 60' - 34º \\, 20' = 55º \\, 40'$"]])]],
 o:[[1],[2,3],[4]],
 c:[
 I("¿Agudo, recto, obtuso o llano?", [["$90º$","Recto"],["$172º$","Obtuso"],["$89º$","Agudo"]]),
 I("Calcula:", [["El complementario de 41º","$90 - 41 = 49$, es decir, 49º"],["El suplementario de 130º","$180 - 130 = 50$, es decir, 50º"]]),
 ["Dos rectas se cortan y uno de los ángulos mide 72º. ¿Cuánto miden los otros tres?", ["El opuesto por el vértice, <b>72º</b>.","Los otros dos.$$180º - 72º = 108º$$"]],
 I("Calcula:", [["$32º \\, 15' + 14º \\, 50'$","$46º \\, 65' = 47º \\, 5'$"],["$50º \\, 20' - 22º \\, 45'$","$49º \\, 80' - 22º \\, 45' = 27º \\, 35'$"]]),
 ["Un ángulo recto se divide en tres partes iguales. ¿Cuánto mide cada una?", ["$$90º : 3 = 30º$$"]],
 ["¿Qué ángulo forman las agujas del reloj a las 4 en punto? ¿De qué tipo es?", ["De una hora a la siguiente hay $360 : 12 = 30$ grados.$$4 \\cdot 30º = 120º$$Es <b>obtuso</b>."]],
 ["Halla el ángulo $x$. Los tres juntos forman un ángulo llano.", ["$$x = 180º - 40º - 65º = 75º$$"], G.f([["l",[C(5,0),C(5,180)]],["l",[[0,0],C(5,40)]],["l",[[0,0],C(5,115)]],["g",[0,0],C(5,0),C(5,40),"40º"],["g",[0,0],C(5,40),C(5,115),"x"],["g",[0,0],C(5,115),C(5,180),"65º"]],{alto:230})],
 I("¿Verdadero o falso?", [["Dos rectas perpendiculares son secantes.","<b>Verdadero</b>."],["Dos ángulos agudos pueden ser suplementarios.","<b>Falso</b>: suman menos de 180º."],["Dos rectas paralelas a una tercera son paralelas entre sí.","<b>Verdadero</b>, si son rectas distintas."]])]},
{t:"Triángulos y cuadriláteros", d:"Clasificación, suma de los ángulos y propiedades.",
 f:[
 ["Triángulos", "<p>Según los <b>lados</b>:</p><ul><li><b>Equilátero</b>: los tres iguales.</li><li><b>Isósceles</b>: dos iguales.</li><li><b>Escaleno</b>: los tres distintos.</li></ul><p>Según los <b>ángulos</b>:</p><ul><li><b>Acutángulo</b>: los tres agudos.</li><li><b>Rectángulo</b>: uno recto.</li><li><b>Obtusángulo</b>: uno obtuso.</li></ul><p class='tc-ojo'>Con tres segmentos solo se forma un triángulo si cada lado es menor que la suma de los otros dos.</p>"],
 ["Los ángulos suman 180º", "<p>En todo <b>triángulo</b>:</p>$$A + B + C = 180º$$<p>Si dos miden 70º y 60º, el tercero:</p>$$180º - 70º - 60º = 50º$$<ul><li>Equilátero: los tres miden 60º.</li><li>Isósceles: los dos ángulos que se apoyan en el lado desigual son iguales.</li></ul><p>Un <b>cuadrilátero</b> convexo se parte en dos triángulos: suman 360º.</p>", G.f([["p",[[0,0],[7.9,0],[2.5,4.33*1.0]],{}],["g",[0,0],[7.9,0],[2.5,4.33],"60º"],["g",[7.9,0],[2.5,4.33],[0,0],"C",{sep:26}],["g",[2.5,4.33],[0,0],[7.9,0],"B"]])],
 ["Cuadriláteros", "<ul><li><b>Paralelogramos</b>: lados opuestos paralelos.</li></ul>" + TABLA([["","Lados","Ángulos"],["Cuadrado","4 iguales","4 rectos"],["Rectángulo","iguales dos a dos","4 rectos"],["Rombo","4 iguales","iguales dos a dos"],["Romboide","iguales dos a dos","iguales dos a dos"]]) + "<ul><li><b>Trapecio</b>: solo dos lados paralelos.</li><li><b>Trapezoide</b>: ninguno.</li></ul><p class='tc-ojo'>El cuadrado cumple también lo que se pide a un rectángulo y a un rombo.</p>"]],
 e:[
 ["Clasificar triángulos", ...I("Clasifica por sus lados y por sus ángulos:", [["Lados de 5, 5 y 8 cm, con un ángulo de 106º","<b>Isósceles</b> y <b>obtusángulo</b>."],["Lados de 3, 4 y 5 cm, con un ángulo de 90º","<b>Escaleno</b> y <b>rectángulo</b>."],["Los tres ángulos de 60º","<b>Equilátero</b> y <b>acutángulo</b>."]])],
 ["¿Se puede formar?", ...I("¿Se puede formar un triángulo con estos lados?", [["4, 6 y 9 cm","El mayor es 9 y $4 + 6 = 10$, que es más: <b>sí</b>."],["3, 5 y 10 cm","$3 + 5 = 8$, que es menos que 10: <b>no</b>."]])],
 ["Ángulos", ...I("Halla el ángulo que falta:", [["Triángulo con ángulos de 48º y 97º","$180 - 48 - 97 = 35$, es decir, 35º"],["Triángulo rectángulo con un ángulo de 32º","$180 - 90 - 32 = 58$, es decir, 58º"],["Cuadrilátero convexo con ángulos de 80º, 100º y 75º","$360 - 80 - 100 - 75 = 105$, es decir, 105º"]])],
 ["Cuadriláteros", ...I("¿Qué cuadrilátero es?", [["Cuatro lados iguales y ningún ángulo recto","<b>Rombo</b>."],["Solo dos lados paralelos","<b>Trapecio</b>."],["Cuatro ángulos rectos y lados de 3, 5, 3 y 5 cm","<b>Rectángulo</b>."]])]],
 o:[[1,2],[3],[4]],
 c:[
 I("Clasifica por sus lados:", [["7, 7 y 7 cm","Equilátero"],["6, 8 y 9 cm","Escaleno"],["4, 9 y 9 cm","Isósceles"]]),
 I("Halla el ángulo que falta en el triángulo:", [["$35º$ y $80º$","$180 - 35 - 80 = 65$, es decir, 65º"],["$110º$ y $25º$","$180 - 110 - 25 = 45$, es decir, 45º"]]),
 ["Un triángulo isósceles tiene un ángulo desigual de 50º. ¿Cuánto miden los otros dos?", ["Entre los dos.$$180º - 50º = 130º$$","Son iguales.$$130º : 2 = 65º$$"]],
 I("¿Se puede formar un triángulo?", [["2, 3 y 6 cm","$2 + 3 = 5$, menos que 6: <b>no</b>."],["5, 7 y 11 cm","$5 + 7 = 12$, más que 11: <b>sí</b>."]]),
 ["Un ángulo de un romboide mide 70º. ¿Cuánto miden los otros tres?", ["El opuesto es igual: <b>70º</b>.","Los otros dos son iguales y entre todos suman 360º.$$360º - 140º = 220º$$$$220º : 2 = 110º$$"]],
 ["Halla el ángulo $x$ de este trapecio rectángulo.", ["Los cuatro suman 360º.$$x = 360º - 90º - 90º - 60º = 120º$$"], G.f([["p",[[0,0],[8,0],[5.5,4.33],[0,4.33]],{}],["r",[0,0],[8,0],[0,4.33]],["r",[0,4.33],[0,0],[5.5,4.33]],["g",[8,0],[5.5,4.33],[0,0],"60º"],["g",[5.5,4.33],[0,4.33],[8,0],"x"]],{alto:240})],
 I("¿Verdadero o falso?", [["Un triángulo puede tener dos ángulos obtusos.","<b>Falso</b>: ya sumarían más de 180º."],["Un triángulo rectángulo puede ser isósceles.","<b>Verdadero</b>: 90º, 45º y 45º."],["Todos los rombos son paralelogramos.","<b>Verdadero</b>."]]),
 ["En un triángulo, un ángulo mide el doble que otro y el tercero mide 60º. ¿Cuánto miden?", ["Entre los dos primeros suman $180 - 60 = 120$ grados.","Uno es $x$ y otro $2x$.$$3x = 120$$$$x = 40$$","Miden <b>40º</b>, <b>80º</b> y <b>60º</b>."]]]},
{t:"Polígonos, circunferencia y simetría", d:"Elementos, diagonales, posiciones y ejes de simetría.",
 f:[
 ["Polígonos", "<p>Un <b>polígono</b> es la parte del plano limitada por una línea poligonal cerrada. Tiene los mismos lados que vértices y que ángulos.</p>" + TABLA([["Lados",5,6,7,8,9,10],["Nombre","pentagono","hexágono","heptágono","octógono","eneágono","decágono"]]) + "<ul><li><b>Regular</b>: lados iguales y ángulos iguales.</li><li><b>Diagonal</b>: une dos vértices no consecutivos.</li></ul><p>De cada vértice de un polígono de $n$ lados salen $n - 3$ diagonales. En total:</p>$$\\dfrac{n \\cdot (n - 3)}{2}$$"],
 ["Circunferencia y círculo", "<ul><li><b>Circunferencia</b>: la línea. Todos sus puntos están a la misma distancia del <b>centro</b>.</li><li><b>Círculo</b>: la circunferencia y lo de dentro.</li><li><b>Radio</b>: del centro a un punto de la circunferencia.</li><li><b>Cuerda</b>: une dos puntos de la circunferencia.</li><li><b>Diámetro</b>: cuerda que pasa por el centro. Mide dos radios.</li></ul><p>Una recta puede ser <b>exterior</b> (no la toca), <b>tangente</b> (la toca en un punto) o <b>secante</b> (la corta en dos).</p><p class='tc-ojo'>La recta tangente es perpendicular al radio en el punto donde toca.</p>", G.f([["c",0,0,4,{}],["l",[[-4,0],[0,0]],{c:"verde"}],["l",[C(4,200),C(4,300)],{c:"negro"}],["l",[[0,0],C(4,50)],{c:"rojo"}],["l",[C(4,50),C(4,230)],{c:"rojo",d:1}],["o",0,0,""],["n",[-4,0],[0,0],"radio",-1],["n",C(4,200),C(4,300),"cuerda",1]],{alto:300})],
 ["Ejes de simetría", "<p>Un <b>eje de simetría</b> es una recta que parte la figura en dos mitades que coinciden al doblar por ella.</p>" + TABLA([["Figura","Ejes"],["Triángulo equilátero",3],["Cuadrado",4],["Rectángulo no cuadrado",2],["Hexágono regular",6],["Círculo","infinitos"]]) + "<p>Un polígono regular tiene tantos ejes como lados.</p><p class='tc-ojo'>La diagonal de un rectángulo que no es cuadrado no es eje: al doblar no coincide.</p>", G.f([["p",[[0,0],[6,0],[6,6],[0,6]],{}],["l",[[-.8,3],[6.8,3]],{c:"rojo",d:1}],["l",[[3,-.8],[3,6.8]],{c:"rojo",d:1}],["l",[[-.6,-.6],[6.6,6.6]],{c:"rojo",d:1}],["l",[[-.6,6.6],[6.6,-.6]],{c:"rojo",d:1}]],{alto:260})]],
 e:[
 ["Diagonales", "¿Cuántas diagonales tiene un hexágono?", ["De cada vértice salen $6 - 3 = 3$.","En los 6 vértices, $6 \\cdot 3 = 18$, pero cada una se ha contado dos veces.$$\\dfrac{6 \\cdot 3}{2} = 9$$"], G.f([["p",[0,60,120,180,240,300].map(g=>C(4,g)),{}],["l",[C(4,240),C(4,0)],{c:"rojo",d:1}],["l",[C(4,240),C(4,60)],{c:"rojo",d:1}],["l",[C(4,240),C(4,120)],{c:"rojo",d:1}]],{alto:260})],
 ["Recta y circunferencia", ...I("Una circunferencia tiene 5 cm de radio. ¿Cómo es una recta que está a esta distancia del centro?", [["7 cm","<b>Exterior</b>: está más lejos que el radio."],["5 cm","<b>Tangente</b>."],["2 cm","<b>Secante</b>."]])],
 ["Simetría", ...I("¿Cuántos ejes de simetría tiene?", [["Un pentágono regular","<b>5</b>."],["Un triángulo isósceles que no es equilátero","<b>1</b>."],["Un rombo que no es cuadrado","<b>2</b>: sus diagonales."]])]],
 o:[[1],[2],[3]],
 c:[
 I("¿Cómo se llama el polígono?", [["De 5 lados","Pentágono"],["De 8 lados","Octógono"],["De 10 lados","Decágono"]]),
 ["¿Cuántas diagonales tiene un pentágono?", ["$$\\dfrac{5 \\cdot (5 - 3)}{2} = 5$$"]],
 ["El radio de una circunferencia mide 6,5 cm. ¿Cuánto mide el diámetro?", ["$$2 \\cdot 6,5 = 13 \\text{ cm}$$"]],
 I("¿Cuántos ejes de simetría tiene?", [["Un octógono regular","8"],["Un rectángulo que no es cuadrado","2"],["Un romboide","Ninguno"]]),
 ["Una recta está a 4 cm del centro de una circunferencia de 9 cm de diámetro. ¿Es exterior, tangente o secante?", ["El radio mide $9 : 2 = 4,5$ cm.","4 es menor que 4,5: es <b>secante</b>."]],
 ["¿Qué polígono tiene el mismo número de lados que de diagonales?", ["Triángulo: 0 diagonales. Cuadrilátero: 2. Hexágono: 9.","El <b>pentágono</b>: $\\dfrac{5 \\cdot 2}{2} = 5$."]],
 I("¿Es un polígono regular?", [["Un rombo con ángulos de 60º y 120º","<b>No</b>: los ángulos no son iguales."],["Un rectángulo de 4 por 6 cm","<b>No</b>: los lados no son iguales."],["Un cuadrado","<b>Sí</b>."]]),
 I("¿Verdadero o falso?", [["El diámetro es la cuerda más larga.","<b>Verdadero</b>."],["Una recta puede cortar a una circunferencia en tres puntos.","<b>Falso</b>: como mucho en dos."],["Un heptágono tiene 14 diagonales.","<b>Verdadero</b>: $\\dfrac{7 \\cdot 4}{2} = 14$."]])]}
]);
})();
