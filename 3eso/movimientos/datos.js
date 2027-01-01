/* 3.º ESO · Movimientos en el plano. E(...) dibuja los ejes de −5 a 5 */
(function(){
var I = K.it, E = (L) => G.ejes(5, L), A = {f:"azul",c:"azul"}, R = {f:"rojo",c:"rojo"};
var T0 = [[1,1],[4,1],[1,3]];
K.tema("3.º ESO", "3eso.html", "Movimientos en el plano", "", [
{t:"Vectores y traslaciones", d:"Coordenadas y módulo de un vector, y trasladar figuras.",
 f:[
 ["Qué es un movimiento", "<p>Un <b>movimiento</b> transforma una figura en otra de la misma forma y el <b>mismo tamaño</b>: conserva las distancias y los ángulos. Los que vamos a ver:</p><ul><li><b>Traslación</b>: la desliza.</li><li><b>Giro</b>: la gira alrededor de un punto.</li><li><b>Simetría axial</b>: la refleja en una recta.</li></ul><p>La traslación y el giro son <b>directos</b>: si recorro los vértices $A$, $B$, $C$ en un sentido, sus transformados se recorren en el mismo. La simetría axial es <b>inversa</b>: se recorren al revés, como en un espejo.</p>"],
 ["Vectores", "<p>El vector $\\overrightarrow{AB}$ va del <b>origen</b> $A$ al <b>extremo</b> $B$. Sus coordenadas, extremo menos origen:</p>$$\\overrightarrow{AB} = (b_1 - a_1, \\; b_2 - a_2)$$<p>De $A(-3, 1)$ a $B(1, 4)$:</p>$$\\overrightarrow{AB} = (1 - (-3), \\; 4 - 1) = (4, 3)$$<p>El <b>módulo</b> es su longitud. Sale con Pitágoras:</p>$$|\\overrightarrow{AB}| = \\sqrt{4^2 + 3^2} = \\sqrt{25} = 5$$", E([["l",[[-3,1],[1,1],[1,4]],{d:1}],["v",[-3,1],[1,4]],["o",-3,1,"A",-12,-14],["o",1,4,"B",14,-10]])],
 ["Traslación", "<p>La traslación de vector $\\vec{v} = (v_1, v_2)$ suma el vector a cada punto:</p>$$P(x, y) \\longrightarrow P'(x + v_1, \\; y + v_2)$$<p>Con $\\vec{v} = (-5, -4)$, el punto $A(1, 1)$:</p>$$A' = (1 - 5, \\; 1 - 4) = (-4, -3)$$<p class='tc-ojo'>Todos los puntos se mueven lo mismo: con el vector basta. No hay centro ni eje.</p>", E([["p",T0,A],["p",[[-4,-3],[-1,-3],[-4,-1]],R],["v",[1,1],[-4,-3],{c:"negro"}],["o",1,1,"A",12,14],["o",-4,-3,"A'",0,18]])]],
 e:[
 ["¿Es un movimiento?", ...I("¿Es un movimiento?", [["Fotocopiar un dibujo al 200 %","<b>No</b>: cambia el tamaño."],["Bajar en ascensor","<b>Sí</b>: una traslación."],["Dar un cuarto de vuelta a un volante","<b>Sí</b>: un giro."]])],
 ["Vector y módulo", "Halla las coordenadas y el módulo del vector $\\overrightarrow{AB}$ con $A(2, 5)$ y $B(-6, -1)$.", ["$$\\overrightarrow{AB} = (-6 - 2, \\; -1 - 5) = (-8, -6)$$","$$|\\overrightarrow{AB}| = \\sqrt{(-8)^2 + (-6)^2} = \\sqrt{100} = 10$$"]],
 ["Trasladar", "Traslada el triángulo de vértices $A(-4, 1)$, $B(-1, 1)$ y $C(-2, 4)$ con el vector $\\vec{v} = (5, -3)$.", ["$$A' = (-4 + 5, \\; 1 - 3) = (1, -2)$$$$B' = (-1 + 5, \\; 1 - 3) = (4, -2)$$$$C' = (-2 + 5, \\; 4 - 3) = (3, 1)$$" + E([["p",[[-4,1],[-1,1],[-2,4]],A],["p",[[1,-2],[4,-2],[3,1]],R]])], E([["p",[[-4,1],[-1,1],[-2,4]],A],["o",-4,1,"A",-12,-12],["o",-1,1,"B",0,20],["o",-2,4,"C",12,-12]])],
 ["Hallar el vector", "Una traslación lleva el punto $P(3, -2)$ a $P'(-1, 5)$. ¿Cuál es el vector? ¿A dónde lleva el punto $Q(0, 4)$?", ["$$\\vec{v} = (-1 - 3, \\; 5 - (-2)) = (-4, 7)$$","$$Q' = (0 - 4, \\; 4 + 7) = (-4, 11)$$"]]],
 o:[[1],[2],[3,4]],
 c:[
 I("Halla las coordenadas de $\\overrightarrow{AB}$:", [["$A(1, 2)$ y $B(5, 9)$","$(5 - 1, 9 - 2) = (4, 7)$"],["$A(0, -3)$ y $B(-2, 1)$","$(-2 - 0, 1 - (-3)) = (-2, 4)$"]]),
 I("Halla el módulo:", [["$\\vec{v} = (5, 12)$","$\\sqrt{25 + 144} = \\sqrt{169} = 13$"],["$\\vec{v} = (-3, 4)$","$\\sqrt{9 + 16} = \\sqrt{25} = 5$"]]),
 I("Traslada el punto $P(2, -1)$ con el vector:", [["$(3, 4)$","$P'(5, 3)$"],["$(-2, 1)$","$P'(0, 0)$"],["$(0, -6)$","$P'(2, -7)$"]]),
 ["¿Qué vector lleva el triángulo azul al rojo?", ["Miro un vértice: $(-4, 2)$ va a $(1, -1)$.$$\\vec{v} = (1 - (-4), \\; -1 - 2) = (5, -3)$$"], E([["p",[[-4,2],[-2,2],[-4,5]],A],["p",[[1,-1],[3,-1],[1,2]],R]])],
 ["Se aplica la traslación de vector $(3, 1)$ y después la de vector $(-5, 2)$. ¿Qué movimiento es, en uno solo?", ["Se suman los vectores.$$(3 - 5, \\; 1 + 2) = (-2, 3)$$La traslación de vector $(-2, 3)$."]],
 ["Una traslación de vector $(4, -2)$ lleva $A$ a $A'(1, 3)$. ¿Cuál es $A$?", ["Resto el vector.$$A = (1 - 4, \\; 3 - (-2)) = (-3, 5)$$"]],
 ["Halla la distancia entre $A(-1, 2)$ y $B(4, 14)$.", ["Es el módulo de $\\overrightarrow{AB}$.$$\\overrightarrow{AB} = (5, 12)$$","$$\\sqrt{5^2 + 12^2} = \\sqrt{169} = 13$$"]],
 I("¿Verdadero o falso?", [["Una traslación conserva el área.","<b>Verdadero</b>: conserva la forma y el tamaño."],["Los vectores $\\overrightarrow{AB}$ y $\\overrightarrow{BA}$ son iguales.","<b>Falso</b>, si $A \\neq B$: tienen sentidos opuestos."],["Dos vectores con el mismo módulo son iguales.","<b>Falso</b>: también cuentan la dirección y el sentido."]])]},
{t:"Giros y simetría central", d:"Centro, ángulo y sentido, y el giro de 180°.",
 f:[
 ["Giro", "<p>Queda determinado por el <b>centro</b> $O$, el <b>ángulo</b> y el <b>sentido</b>. Cada punto y su transformado están a la misma distancia de $O$.</p><ul><li>Sentido <b>positivo</b>: contrario a las agujas del reloj.</li><li>Sentido <b>negativo</b>: el de las agujas.</li></ul><p>Con centro en el origen de coordenadas:</p>" + TABLA([["Giro","(x, y) pasa a"],["$90°$","$(-y, x)$"],["$180°$","$(-x, -y)$"],["$-90°$","$(y, -x)$"]]) + "<p>En la figura, 90°: $A(4, 1)$ pasa a $A'(-1, 4)$.</p>", E([["p",T0,A],["p",[[-1,1],[-1,4],[-3,1]],R],["l",[[4,1],[0,0],[-1,4]],{d:1}],["r",[0,0],[4,1],[-1,4]],["o",4,1,"A",14,-10],["o",-1,4,"A'",-8,-18]])],
 ["Simetría central", "<p>Es el <b>giro de 180°</b>. El centro $O$ es el punto medio entre cada punto y su simétrico.</p><p>Respecto del origen:</p>$$P(x, y) \\longrightarrow P'(-x, -y)$$<p>Una figura tiene <b>centro de simetría</b> si al girarla 180° alrededor de él queda igual: el paralelogramo, el hexágono regular o la letra N. El triángulo equilátero no lo tiene.</p>", E([["p",T0,A],["p",[[-1,-1],[-4,-1],[-1,-3]],R],["l",[[4,1],[-4,-1]],{d:1}],["l",[[1,3],[-1,-3]],{d:1}]])],
 ["Figuras que coinciden al girar", "<p>Un polígono regular de $n$ lados coincide consigo mismo al girarlo alrededor de su centro un ángulo de:</p>$$\\dfrac{360°}{n}$$<p>y sus múltiplos. En el hexágono:</p>$$\\dfrac{360°}{6} = 60°$$<p>Coincide $n$ veces en una vuelta completa: es su <b>orden de giro</b>.</p>", G.f([["p",[0,60,120,180,240,300].map(g=>[4*Math.cos(g*Math.PI/180),4*Math.sin(g*Math.PI/180)]),{}],["l",[[4,0],[0,0],[2,2*Math.sqrt(3)]],{c:"rojo"}],["g",[0,0],[4,0],[2,2*Math.sqrt(3)],"60°"],["o",0,0,""]],{alto:280})]],
 e:[
 ["Girar 90°", "Gira 90° en sentido positivo, con centro en el origen, el triángulo de vértices $A(1, 2)$, $B(4, 2)$ y $C(4, 4)$.", ["$(x, y)$ pasa a $(-y, x)$.$$A'(-2, 1) \\qquad B'(-2, 4) \\qquad C'(-4, 4)$$" + E([["p",[[1,2],[4,2],[4,4]],A],["p",[[-2,1],[-2,4],[-4,4]],R]])], E([["p",[[1,2],[4,2],[4,4]],A]])],
 ["Simetría central", ...I("Halla el simétrico respecto del origen:", [["$P(3, -5)$","$P'(-3, 5)$"],["$Q(-2, 0)$","$Q'(2, 0)$"],["$R(0, 0)$","$R'(0, 0)$: el centro no se mueve."]])],
 ["Otro centro", "Halla el simétrico de $A(1, 5)$ respecto del punto $M(3, 2)$.", ["$M$ es el punto medio de $A$ y $A'(x, y)$. De $A$ a $M$ hay el vector:$$\\overrightarrow{AM} = (3 - 1, \\; 2 - 5) = (2, -3)$$","De $M$ a $A'$, el mismo.$$A' = (3 + 2, \\; 2 - 3) = (5, -1)$$"], E([["o",1,5,"A",-14,0],["o",3,2,"M",16,0]])],
 ["Coincidir", ...I("¿Cuál es el menor ángulo que hay que girarlo, alrededor de su centro, para que coincida?", [["Un cuadrado","$360 : 4 = 90$ grados"],["Un pentágono regular","$360 : 5 = 72$ grados"],["Un rectángulo que no es cuadrado","180°"]])]],
 o:[[1],[2,3],[4]],
 c:[
 I("Gira el punto $P(3, 1)$ con centro en el origen:", [["$90°$","$P'(-1, 3)$"],["$180°$","$P'(-3, -1)$"],["$-90°$","$P'(1, -3)$"]]),
 I("Halla el simétrico respecto del origen:", [["$(4, 7)$","$(-4, -7)$"],["$(-1, 6)$","$(1, -6)$"]]),
 ["La figura roja sale al girar la azul con centro en el origen. ¿Qué giro es?", ["El vértice $(2, 1)$ pasa a $(1, -2)$. Es $(y, -x)$.","Giro de $-90°$: 90° en el sentido de las agujas del reloj."], E([["p",[[2,1],[5,1],[5,3]],A],["p",[[1,-2],[1,-5],[3,-5]],R]])],
 I("¿Tiene centro de simetría?", [["La letra S","<b>Sí</b>."],["La letra A","<b>No</b>."],["Un rombo","<b>Sí</b>: donde se cortan las diagonales."]]),
 ["Se gira una figura 70° y después 50° más, con el mismo centro y sentido. ¿Qué giro falta para completar una vuelta?", ["$$70° + 50° = 120°$$","$$360° - 120° = 240°$$"]],
 ["Halla el simétrico de $B(-2, 1)$ respecto del punto $M(1, 3)$.", ["$$\\overrightarrow{BM} = (1 - (-2), \\; 3 - 1) = (3, 2)$$","$$B' = (1 + 3, \\; 3 + 2) = (4, 5)$$"]],
 ["¿Cuánto gira la aguja de los minutos en 25 minutos? ¿En qué sentido?", ["En un minuto, $360 : 60 = 6$ grados.$$25 \\cdot 6° = 150°$$","Sentido <b>negativo</b>, el de las agujas."]],
 ["Un polígono regular coincide consigo mismo al girarlo 40°, y no con un giro menor. ¿Cuántos lados tiene?", ["$$\\dfrac{360}{n} = 40$$$$n = 9$$Es un <b>eneágono</b>."]]]},
{t:"Simetría axial y mosaicos", d:"Reflejar en una recta, ejes de simetría y cubrir el plano.",
 f:[
 ["Simetría axial", "<p>El simétrico de $P$ respecto de una recta $e$, el <b>eje</b>, es el punto $P'$ tal que $e$ es la <b>mediatriz</b> de $PP'$. Los puntos del eje no se mueven.</p>" + TABLA([["Eje","(x, y) pasa a"],["Eje X","$(x, -y)$"],["Eje Y","$(-x, y)$"],["Recta $y = x$","$(y, x)$"]]) + "<p>En la figura, respecto del eje Y.</p>", E([["p",T0,A],["p",[[-1,1],[-4,1],[-1,3]],R],["l",[[0,-5],[0,5]],{c:"verde",w:4}]])],
 ["Componer movimientos", "<p>Aplicar uno detrás de otro:</p><ul><li>Dos simetrías de ejes <b>paralelos</b>: una <b>traslación</b> perpendicular a los ejes, del doble de la distancia entre ellos.</li><li>Dos simetrías de ejes que <b>se cortan</b>: un <b>giro</b> con centro en ese punto, del doble del ángulo que forman.</li></ul><p>El sentido va del primer eje al segundo: el orden importa.</p><p>Respecto del eje X y después del eje Y:</p>$$(x, y) \\longrightarrow (x, -y) \\longrightarrow (-x, -y)$$<p>Los ejes forman 90°: es un giro de 180°.</p>"],
 ["Mosaicos", "<p>Un <b>mosaico</b> cubre el plano sin huecos y sin que se monten las piezas. En cada vértice los ángulos suman <b>360°</b>.</p><p>Con un solo tipo de polígono regular, vértice con vértice, solo se puede con tres:</p>" + TABLA([["Polígono","Ángulo","En cada vértice"],["Triángulo","60°",6],["Cuadrado","90°",4],["Hexágono","120°",3]]) + "<p>Cada ángulo mide $180° \\cdot (n - 2) : n$. En el pentágono, 108°, y $360 : 108$ no es exacto.</p><p>Los mosaicos de la Alhambra se forman moviendo una pieza con traslaciones, giros y simetrías.</p>"]],
 e:[
 ["Respecto de los ejes", ...I("Halla el simétrico de $P(-3, 4)$ respecto:", [["del eje X","$P'(-3, -4)$"],["del eje Y","$P'(3, 4)$"],["de la recta $y = x$","$P'(4, -3)$"]])],
 ["Reflejar una figura", "Refleja el triángulo de vértices $A(-4, 1)$, $B(-1, 2)$ y $C(-3, 4)$ respecto del eje X.", ["Cambia el signo de la segunda coordenada.$$A'(-4, -1) \\qquad B'(-1, -2) \\qquad C'(-3, -4)$$" + E([["p",[[-4,1],[-1,2],[-3,4]],A],["p",[[-4,-1],[-1,-2],[-3,-4]],R]])], E([["p",[[-4,1],[-1,2],[-3,4]],A],["l",[[-5,0],[5,0]],{c:"verde",w:4}]])],
 ["Componer", "Al punto $P(2, 1)$ se le aplica la simetría de eje la recta $x = 3$, y después la de eje la recta $x = 5$. ¿Qué movimiento es, en uno solo?", ["De 2 a 3 hay 1: el simétrico está en $3 + 1 = 4$.$$P'(4, 1)$$","De 4 a 5 hay 1: el simétrico está en $5 + 1 = 6$.$$P''(6, 1)$$","De $P$ a $P''$, la traslación de vector $(4, 0)$: el doble de la distancia entre los ejes, que es 2."]],
 ["Mosaico", "¿Se puede cubrir el plano poniendo en cada vértice un cuadrado y dos octógonos regulares?", ["Ángulo del octógono.$$\\dfrac{180° \\cdot 6}{8} = 135°$$","$$90° + 2 \\cdot 135° = 360°$$Encajan sin huecos alrededor del vértice, y el dibujo se puede repetir por todo el plano: <b>sí</b>. Es un suelo de baldosas muy común.", "Que sumen 360° es necesario, pero con polígonos distintos no siempre basta."]]],
 o:[[1,2],[3],[4]],
 c:[
 I("Halla el simétrico respecto del eje X:", [["$(5, 2)$","$(5, -2)$"],["$(-1, -4)$","$(-1, 4)$"],["$(3, 0)$","$(3, 0)$: está en el eje."]]),
 I("Halla el simétrico respecto del eje Y:", [["$(5, 2)$","$(-5, 2)$"],["$(-6, 1)$","$(6, 1)$"]]),
 ["¿Qué movimiento lleva la figura azul a la roja?", ["$(1, -2)$ pasa a $(-1, -2)$: cambia el signo de la primera coordenada.","Es la <b>simetría axial</b> respecto del <b>eje Y</b>."], E([["p",[[1,-2],[4,-2],[4,-4]],A],["p",[[-1,-2],[-4,-2],[-4,-4]],R]])],
 I("¿Cuántos ejes de simetría tiene?", [["Un pentágono regular","5"],["Un romboide","Ninguno"],["Un rectángulo que no es cuadrado","2"]]),
 ["Halla el simétrico de $P(1, 4)$ respecto de la recta $x = 3$.", ["El eje es vertical: la segunda coordenada no cambia. De 1 a 3 hay 2.$$3 + 2 = 5$$","$$P'(5, 4)$$"]],
 ["¿Cuántos hexágonos regulares caben justo alrededor de un vértice? ¿Por qué?", ["$$\\dfrac{180° \\cdot 4}{6} = 120°$$","$$360 : 120 = 3$$Caben <b>3</b>."]],
 I("¿Qué movimiento es?", [["La huella de un pie izquierdo y la de un derecho igual, una frente a otra","<b>Simetría axial</b>."],["Las aspas de un molino, de una a otra","<b>Giro</b>."],["Un vagón que avanza en línea recta","<b>Traslación</b>."]]),
 ["Dos ejes que se cortan en $O$ forman 35°. Se refleja una figura en uno y después en el otro. ¿Qué movimiento es, en uno solo?", ["Un <b>giro</b> de centro $O$ del doble del ángulo.$$2 \\cdot 35° = 70°$$","El sentido va del primer eje al segundo."]]]}
]);
TEMA.num = 10;
})();
