/* 1.º ESO · Figuras planas */
(function(){
var I = K.it, rd = Math.PI/180, C = (r,g) => [r*Math.cos(g*rd), r*Math.sin(g*rd)];
K.tema("1.º ESO", "1eso.html", "Figuras planas", "", [
{t:"Rectas y ángulos", d:"Tipos de ángulos, relaciones entre ellos y operaciones con grados y minutos.",
 f:[
 ["Rectas y ángulos", "<p>Dos rectas distintas del plano son:</p><ul><li><b>Secantes</b>: se cortan en un punto. Si forman ángulos de 90°, son <b>perpendiculares</b>.</li><li><b>Paralelas</b>: no se cortan.</li></ul>" + TABLA([["Ángulo","Medida"],["Agudo","menos de 90°"],["Recto","90°"],["Obtuso","entre 90° y 180°"],["Llano","180°"],["Completo","360°"]])],
 ["Relaciones entre ángulos", "<ul><li><b>Complementarios</b>: suman 90°.</li><li><b>Suplementarios</b>: suman 180°.</li><li><b>Opuestos por el vértice</b>: son iguales.</li></ul><p>Con dos rectas que se cortan, si uno mide 50°:</p>$$a = 180° - 50° = 130°$$$$b = 50°$$", G.f([["l",[C(5,0),C(5,180)]],["l",[C(5,50),C(5,230)]],["g",[0,0],C(5,0),C(5,50),"50°"],["g",[0,0],C(5,50),C(5,180),"a"],["g",[0,0],C(5,180),C(5,230),"b"]])],
 ["Grados y minutos", "<p>1 grado son 60 minutos: $1° = 60'$.</p><p><b>Sumar</b>: si los minutos llegan a 60, cambio 60 por 1 grado.</p>$$25° \\, 40' + 12° \\, 35' = 37° \\, 75' = 38° \\, 15'$$<p><b>Restar</b>: si faltan minutos, cambio 1 grado por 60 minutos.</p>$$40° \\, 10' - 15° \\, 30'$$$$39° \\, 70' - 15° \\, 30' = 24° \\, 40'$$<p class='tc-ojo'>Van de 60 en 60, como el reloj. No de 100 en 100.</p>"]],
 e:[
 ["Clasificar", ...I("¿Qué tipo de ángulo es?", [["$35°$","<b>Agudo</b>."],["$145°$","<b>Obtuso</b>."],["El que forman las agujas del reloj a las 3 en punto","<b>Recto</b>: $360 : 12 = 30$ y $3 \\cdot 30 = 90$ grados."]])],
 ["Complementario y suplementario", ...I("Calcula:", [["El complementario de 28°","$90 - 28 = 62$, es decir, 62°"],["El suplementario de 75°","$180 - 75 = 105$, es decir, 105°"]])],
 ["Ángulos en la figura", "Halla los ángulos $a$, $b$ y $c$.", ["$a$ y 115° forman un ángulo llano.$$a = 180° - 115° = 65°$$","$b$ es opuesto por el vértice al de 115°.$$b = 115°$$","$c$ es opuesto a $a$.$$c = 65°$$"], G.f([["l",[C(5,0),C(5,180)]],["l",[C(5,115),C(5,295)]],["g",[0,0],C(5,0),C(5,115),"115°"],["g",[0,0],C(5,115),C(5,180),"a"],["g",[0,0],C(5,180),C(5,295),"b"],["g",[0,0],C(5,295),C(5,360),"c"]])],
 ["Con minutos", ...I("Calcula:", [["$18° \\, 50' + 21° \\, 25'$","$39° \\, 75' = 40° \\, 15'$"],["$90° - 34° \\, 20'$","$89° \\, 60' - 34° \\, 20' = 55° \\, 40'$"]])]],
 o:[[1],[2,3],[4]],
 c:[
 I("¿Agudo, recto, obtuso o llano?", [["$90°$","Recto"],["$172°$","Obtuso"],["$89°$","Agudo"]]),
 I("Calcula:", [["El complementario de 41°","$90 - 41 = 49$, es decir, 49°"],["El suplementario de 130°","$180 - 130 = 50$, es decir, 50°"]]),
 ["Dos rectas se cortan y uno de los ángulos mide 72°. ¿Cuánto miden los otros tres?", ["El opuesto por el vértice, <b>72°</b>.","Los otros dos.$$180° - 72° = 108°$$"]],
 I("Calcula:", [["$32° \\, 15' + 14° \\, 50'$","$46° \\, 65' = 47° \\, 5'$"],["$50° \\, 20' - 22° \\, 45'$","$49° \\, 80' - 22° \\, 45' = 27° \\, 35'$"]]),
 ["Un ángulo recto se divide en tres partes iguales. ¿Cuánto mide cada una?", ["$$90° : 3 = 30°$$"]],
 ["¿Qué ángulo forman las agujas del reloj a las 4 en punto? ¿De qué tipo es?", ["De una hora a la siguiente hay $360 : 12 = 30$ grados.$$4 \\cdot 30° = 120°$$Es <b>obtuso</b>."]],
 ["Halla el ángulo $x$. Los tres juntos forman un ángulo llano.", ["$$x = 180° - 40° - 65° = 75°$$"], G.f([["l",[C(5,0),C(5,180)]],["l",[[0,0],C(5,40)]],["l",[[0,0],C(5,115)]],["g",[0,0],C(5,0),C(5,40),"40°"],["g",[0,0],C(5,40),C(5,115),"x"],["g",[0,0],C(5,115),C(5,180),"65°"]],{alto:230})],
 I("¿Verdadero o falso?", [["Dos rectas perpendiculares son secantes.","<b>Verdadero</b>."],["Dos ángulos agudos pueden ser suplementarios.","<b>Falso</b>: suman menos de 180°."],["Dos rectas paralelas a una tercera son paralelas entre sí.","<b>Verdadero</b>, si son rectas distintas."]])]},
{t:"Triángulos y cuadriláteros", d:"Clasificación, suma de los ángulos y propiedades.",
 f:[
 ["Triángulos", "<p>Según los <b>lados</b>:</p><ul><li><b>Equilátero</b>: los tres iguales.</li><li><b>Isósceles</b>: dos iguales.</li><li><b>Escaleno</b>: los tres distintos.</li></ul><p>Según los <b>ángulos</b>:</p><ul><li><b>Acutángulo</b>: los tres agudos.</li><li><b>Rectángulo</b>: uno recto.</li><li><b>Obtusángulo</b>: uno obtuso.</li></ul><p class='tc-ojo'>Con tres segmentos solo se forma un triángulo si cada lado es menor que la suma de los otros dos.</p>"],
 ["Los ángulos suman 180°", "<p>En todo <b>triángulo</b>:</p>$$A + B + C = 180°$$<p>Si dos miden 70° y 60°, el tercero:</p>$$180° - 70° - 60° = 50°$$<ul><li>Equilátero: los tres miden 60°.</li><li>Isósceles: los dos ángulos que se apoyan en el lado desigual son iguales.</li></ul><p>Un <b>cuadrilátero</b> convexo se parte en dos triángulos: suman 360°.</p>", G.f([["p",[[0,0],[6.133,0],[2.5,4.33]],{}],["g",[0,0],[6.133,0],[2.5,4.33],"60°"],["g",[6.133,0],[2.5,4.33],[0,0],"C",{sep:26}],["g",[2.5,4.33],[0,0],[6.133,0],"B"]])],
 ["Cuadriláteros", "<ul><li><b>Paralelogramos</b>: lados opuestos paralelos.</li></ul>" + TABLA([["","Lados","Ángulos"],["Cuadrado","4 iguales","4 rectos"],["Rectángulo","iguales dos a dos","4 rectos"],["Rombo","4 iguales","iguales dos a dos"],["Romboide","iguales dos a dos","iguales dos a dos"]]) + "<ul><li><b>Trapecio</b>: solo dos lados paralelos.</li><li><b>Trapezoide</b>: ninguno.</li></ul><p class='tc-ojo'>El cuadrado cumple también lo que se pide a un rectángulo y a un rombo.</p>"]],
 e:[
 ["Clasificar triángulos", ...I("Clasifica por sus lados y por sus ángulos:", [["Lados de 5, 5 y 8 cm, con un ángulo de unos 106°","<b>Isósceles</b> y <b>obtusángulo</b>."],["Lados de 3, 4 y 5 cm, con un ángulo de 90°","<b>Escaleno</b> y <b>rectángulo</b>."],["Los tres ángulos de 60°","<b>Equilátero</b> y <b>acutángulo</b>."]])],
 ["¿Se puede formar?", ...I("¿Se puede formar un triángulo con estos lados?", [["4, 6 y 9 cm","El mayor es 9 y $4 + 6 = 10$, que es más: <b>sí</b>."],["3, 5 y 10 cm","$3 + 5 = 8$, que es menos que 10: <b>no</b>."]])],
 ["Ángulos", ...I("Halla el ángulo que falta:", [["Triángulo con ángulos de 48° y 97°","$180 - 48 - 97 = 35$, es decir, 35°"],["Triángulo rectángulo con un ángulo de 32°","$180 - 90 - 32 = 58$, es decir, 58°"],["Cuadrilátero convexo con ángulos de 80°, 100° y 75°","$360 - 80 - 100 - 75 = 105$, es decir, 105°"]])],
 ["Cuadriláteros", ...I("¿Qué cuadrilátero es?", [["Cuatro lados iguales y ningún ángulo recto","<b>Rombo</b>."],["Solo dos lados paralelos","<b>Trapecio</b>."],["Cuatro ángulos rectos y lados de 3, 5, 3 y 5 cm","<b>Rectángulo</b>."]])]],
 o:[[1,2],[3],[4]],
 c:[
 I("Clasifica por sus lados:", [["7, 7 y 7 cm","Equilátero"],["6, 8 y 9 cm","Escaleno"],["4, 9 y 9 cm","Isósceles"]]),
 I("Halla el ángulo que falta en el triángulo:", [["$35°$ y $80°$","$180 - 35 - 80 = 65$, es decir, 65°"],["$110°$ y $25°$","$180 - 110 - 25 = 45$, es decir, 45°"]]),
 ["Un triángulo isósceles tiene un ángulo desigual de 50°. ¿Cuánto miden los otros dos?", ["Entre los dos.$$180° - 50° = 130°$$","Son iguales.$$130° : 2 = 65°$$"]],
 I("¿Se puede formar un triángulo?", [["2, 3 y 6 cm","$2 + 3 = 5$, menos que 6: <b>no</b>."],["5, 7 y 11 cm","$5 + 7 = 12$, más que 11: <b>sí</b>."]]),
 ["Un ángulo de un romboide mide 70°. ¿Cuánto miden los otros tres?", ["El opuesto es igual: <b>70°</b>.","Los otros dos son iguales y entre todos suman 360°.$$360° - 140° = 220°$$$$220° : 2 = 110°$$"]],
 ["Halla el ángulo $x$ de este trapecio rectángulo.", ["Los cuatro suman 360°.$$x = 360° - 90° - 90° - 60° = 120°$$"], G.f([["p",[[0,0],[8,0],[5.5,4.33],[0,4.33]],{}],["r",[0,0],[8,0],[0,4.33]],["r",[0,4.33],[0,0],[5.5,4.33]],["g",[8,0],[5.5,4.33],[0,0],"60°"],["g",[5.5,4.33],[0,4.33],[8,0],"x"]],{alto:240})],
 I("¿Verdadero o falso?", [["Un triángulo puede tener dos ángulos obtusos.","<b>Falso</b>: ya sumarían más de 180°."],["Un triángulo rectángulo puede ser isósceles.","<b>Verdadero</b>: 90°, 45° y 45°."],["Todos los rombos son paralelogramos.","<b>Verdadero</b>."]]),
 ["En un triángulo, un ángulo mide el doble que otro y el tercero mide 60°. ¿Cuánto miden?", ["Entre los dos primeros suman $180 - 60 = 120$ grados.","Uno es $x$ y otro $2x$.$$3x = 120$$$$x = 40$$","Miden <b>40°</b>, <b>80°</b> y <b>60°</b>."]]]},
{t:"Polígonos, circunferencia y simetría", d:"Elementos, diagonales, posiciones y ejes de simetría.",
 f:[
 ["Polígonos", "<p>Un <b>polígono</b> es la parte del plano limitada por una línea poligonal cerrada. Tiene los mismos lados que vértices y que ángulos.</p>" + TABLA([["Lados",5,6,7,8,9,10],["Nombre","pentágono","hexágono","heptágono","octógono","eneágono","decágono"]]) + "<ul><li><b>Regular</b>: lados iguales y ángulos iguales.</li><li><b>Diagonal</b>: une dos vértices no consecutivos.</li></ul><p>De cada vértice de un polígono de $n$ lados salen $n - 3$ diagonales. En total:</p>$$\\dfrac{n \\cdot (n - 3)}{2}$$"],
 ["Circunferencia y círculo", "<ul><li><b>Circunferencia</b>: la línea. Todos sus puntos están a la misma distancia del <b>centro</b>.</li><li><b>Círculo</b>: la circunferencia y lo de dentro.</li><li><b>Radio</b>: del centro a un punto de la circunferencia.</li><li><b>Cuerda</b>: une dos puntos de la circunferencia.</li><li><b>Diámetro</b>: cuerda que pasa por el centro. Mide dos radios.</li></ul><p>Una recta puede ser <b>exterior</b> (no la toca), <b>tangente</b> (la toca en un punto) o <b>secante</b> (la corta en dos).</p><p class='tc-ojo'>La recta tangente es perpendicular al radio en el punto donde toca.</p>", G.f([["c",0,0,4,{}],["l",[C(4,180),C(4,0)],{c:"rojo"}],["l",[[0,0],C(4,60)],{c:"verde"}],["l",[C(4,215),C(4,325)],{c:"negro"}],["o",0,0,""],["t",-1.7,.5,"diámetro"],["t",2.35,1.75,"radio"],["t",0,-1.75,"cuerda"]],{alto:300})],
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
 I("¿Es un polígono regular?", [["Un rombo con ángulos de 60° y 120°","<b>No</b>: los ángulos no son iguales."],["Un rectángulo de 4 por 6 cm","<b>No</b>: los lados no son iguales."],["Un cuadrado","<b>Sí</b>."]]),
 I("¿Verdadero o falso?", [["El diámetro es la cuerda más larga.","<b>Verdadero</b>."],["Una recta puede cortar a una circunferencia en tres puntos.","<b>Falso</b>: como mucho en dos."],["Un heptágono tiene 14 diagonales.","<b>Verdadero</b>: $\\dfrac{7 \\cdot 4}{2} = 14$."]])]}
]);
TEMA.num = 9;
})();
