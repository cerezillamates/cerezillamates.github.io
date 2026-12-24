/* 1.º ESO · Perímetros y áreas */
(function(){
var I = K.it, P = G.pi;
K.tema("1.º ESO", "1eso.html", "Perímetros y áreas", "", [
{t:"Perímetro y unidades de superficie", d:"Qué mide cada uno y cómo se cambia de unidad.",
 f:[
 ["Perímetro y área", "<ul><li><b>Perímetro</b>: lo que mide el borde. Sumo todos los lados. Va en cm, m...</li><li><b>Área</b>: lo que ocupa la superficie. Va en cm², m²...</li></ul><p>En un rectángulo de 5 cm por 3 cm:</p>$$P = 5 + 3 + 5 + 3 = 16 \\text{ cm}$$$$A = 5 \\cdot 3 = 15 \\text{ cm}^2$$<p class='tc-ojo'>Dos figuras con el mismo perímetro pueden tener distinta área.</p>", G.f([["p",[[0,0],[5,0],[5,3],[0,3]],{lados:["5 cm","3 cm","",""]}]].concat([1,2,3,4].map(i=>["l",[[i,0],[i,3]],{w:1.2}]),[1,2].map(i=>["l",[[0,i],[5,i]],{w:1.2}])))],
 ["Unidades de superficie", "<p>En superficie, cada unidad es <b>100 veces</b> la siguiente.</p>$$1 \\text{ m}^2 = 100 \\text{ dm}^2$$$$1 \\text{ dm}^2 = 100 \\text{ cm}^2$$$$1 \\text{ m}^2 = 10\\,000 \\text{ cm}^2$$<p>Para el campo se usa la <b>hectárea</b>:</p>$$1 \\text{ ha} = 10\\,000 \\text{ m}^2$$<p class='tc-ojo'>1 m son 100 cm, pero 1 m² no son 100 cm².</p>"]],
 e:[
 ["Perímetro y área", "Una pista rectangular mide 40 m por 20 m. ¿Cuánto mide su contorno? ¿Y su superficie?", ["$$P = 40 + 20 + 40 + 20 = 120 \\text{ m}$$","$$A = 40 \\cdot 20 = 800 \\text{ m}^2$$"]],
 ["Cambiar de unidad", ...I("Completa:", [["$3$ m² en dm²","$3 \\cdot 100 = 300$ dm²"],["$25\\,000$ cm² en m²","$25\\,000 : 10\\,000 = 2,5$ m²"],["$1,2$ ha en m²","$1,2 \\cdot 10\\,000 = 12\\,000$ m²"]])],
 ["Lado que falta", "El perímetro de este rectángulo es 34 cm. Halla $x$ y el área.", ["$$2x + 2 \\cdot 5 = 34$$$$2x = 24$$$$x = 12 \\text{ cm}$$","$$A = 12 \\cdot 5 = 60 \\text{ cm}^2$$"], G.f([["p",[[0,0],[12,0],[12,5],[0,5]],{lados:["x","5 cm","",""]}]],{alto:220})]],
 o:[[1,3],[2]],
 c:[
 ["Un triángulo tiene lados de 7, 9 y 12 cm. ¿Cuál es su perímetro?", ["$$7 + 9 + 12 = 28 \\text{ cm}$$"]],
 ["El perímetro de un cuadrado es 36 cm. ¿Cuánto mide el lado? ¿Y el área?", ["$$36 : 4 = 9 \\text{ cm}$$","$$9 \\cdot 9 = 81 \\text{ cm}^2$$"]],
 I("Cambia de unidad:", [["$5$ dm² a cm²","$5 \\cdot 100 = 500$ cm²"],["$0,4$ m² a cm²","$0,4 \\cdot 10\\,000 = 4000$ cm²"],["$750$ dm² a m²","$750 : 100 = 7,5$ m²"]]),
 ["Un hexágono regular tiene 4,5 cm de lado. ¿Cuál es su perímetro?", ["$$6 \\cdot 4,5 = 27 \\text{ cm}$$"]],
 ["¿Cuántos metros de valla hacen falta para cercar un campo rectangular de 85 m por 60 m?", ["$$2 \\cdot 85 + 2 \\cdot 60 = 170 + 120 = 290 \\text{ m}$$"]],
 ["Halla el perímetro de esta figura. Todos los ángulos son rectos.", ["Faltan los dos lados del entrante, el horizontal y el vertical.$$9 - 4 = 5 \\text{ cm} \\qquad 6 - 2 = 4 \\text{ cm}$$","$$9 + 2 + 5 + 4 + 4 + 6 = 30 \\text{ cm}$$"], G.f([["p",[[0,0],[9,0],[9,2],[4,2],[4,6],[0,6]],{lados:["9 cm","2 cm","","","4 cm","6 cm"]}]],{alto:270})],
 ["Una finca tiene 3,5 ha. Se vende una parte de 12 000 m². ¿Cuántos metros cuadrados quedan?", ["$$3,5 \\cdot 10\\,000 = 35\\,000 \\text{ m}^2$$","$$35\\,000 - 12\\,000 = 23\\,000 \\text{ m}^2$$"]],
 ["Un rectángulo mide 6 por 2 cm y un cuadrado tiene 4 cm de lado. ¿Tienen el mismo perímetro? ¿Y la misma área?", ["Perímetros.$$2 \\cdot 6 + 2 \\cdot 2 = 16 \\text{ cm}$$$$4 \\cdot 4 = 16 \\text{ cm}$$","Áreas.$$6 \\cdot 2 = 12 \\text{ cm}^2$$$$4 \\cdot 4 = 16 \\text{ cm}^2$$Mismo perímetro y <b>distinta área</b>."]]]},
{t:"Áreas de polígonos", d:"Paralelogramos, triángulo, rombo, trapecio y polígonos regulares.",
 f:[
 ["Rectángulo y paralelogramo", "<p>En los dos, <b>base por altura</b>:</p>$$A = b \\cdot h$$<p>Si corto el triángulo de un lado y lo paso al otro, el paralelogramo se convierte en un rectángulo.</p><p>En el <b>cuadrado</b>, lado por lado:</p>$$A = l^2$$<p class='tc-ojo'>La altura es <b>perpendicular</b> a la base. No es el lado inclinado.</p>", G.f([["p",[[0,0],[8,0],[10,4],[2,4]],{lados:["b","","",""]}],["l",[[2,0],[2,4]],{c:"rojo",d:1}],["r",[2,0],[8,0],[2,4]],["n",[2,0],[2,4],"h",1]],{alto:240})],
 ["Triángulo", "<p>Es la <b>mitad</b> de un paralelogramo con la misma base y la misma altura.</p>$$A = \\dfrac{b \\cdot h}{2}$$<p>Con 8 cm de base y 5 cm de altura:</p>$$A = \\dfrac{8 \\cdot 5}{2} = 20 \\text{ cm}^2$$<p>En un triángulo <b>rectángulo</b>, un cateto es la base y el otro la altura.</p>", G.f([["p",[[0,0],[8,0],[3,5]],{lados:["8 cm","",""]}],["l",[[3,0],[3,5]],{c:"rojo",d:1}],["r",[3,0],[8,0],[3,5]],["n",[3,0],[3,5],"5 cm",1]],{alto:270})],
 ["Rombo y trapecio", "<p><b>Rombo</b>, con la diagonal mayor $D$ y la menor $d$:</p>$$A = \\dfrac{D \\cdot d}{2}$$<p><b>Trapecio</b>, con las bases $B$ y $b$:</p>$$A = \\dfrac{(B + b) \\cdot h}{2}$$<p>Trapecio con bases de 9 y 5 cm y 4 cm de altura:</p>$$A = \\dfrac{(9 + 5) \\cdot 4}{2} = 28 \\text{ cm}^2$$", G.f([["p",[[0,0],[9,0],[6.5,4],[1.5,4]],{lados:["9 cm","","5 cm",""]}],["l",[[1.5,0],[1.5,4]],{c:"rojo",d:1}],["r",[1.5,0],[9,0],[1.5,4]],["n",[1.5,0],[1.5,4],"4 cm",1]],{alto:250})],
 ["Polígono regular", "<p>La <b>apotema</b> $a$ va del centro al punto medio de un lado.</p>$$A = \\dfrac{P \\cdot a}{2}$$<p>$P$ es el perímetro. Sale de partir el polígono en triángulos iguales.</p><p>Un pentágono regular de 8 cm de lado y unos 5,5 cm de apotema:</p>$$P = 5 \\cdot 8 = 40 \\text{ cm}$$$$A \\approx \\dfrac{40 \\cdot 5,5}{2} = 110 \\text{ cm}^2$$", G.f([["p",[90,162,234,306,378].map(g=>[6.805*Math.cos(g*Math.PI/180),6.805*Math.sin(g*Math.PI/180)]),{lados:["","","8 cm","",""]}],["l",[[0,0],[0,-5.506]],{c:"rojo"}],["r",[0,-5.506],[4,-5.506],[0,0]],["o",0,0,""],["n",[0,-5.506],[0,0],"a",1]],{alto:290})]],
 e:[
 ["Paralelogramo", "Halla el área de este romboide.", ["La altura es 6 cm, no el lado de 7 cm.$$A = 12 \\cdot 6 = 72 \\text{ cm}^2$$"], G.f([["p",[[0,0],[12,0],[15.606,6],[3.606,6]],{lados:["12 cm","7 cm","",""]}],["l",[[3.606,0],[3.606,6]],{c:"rojo",d:1}],["r",[3.606,0],[12,0],[3.606,6]],["n",[3.606,0],[3.606,6],"6 cm",1]],{alto:240})],
 ["Triángulos", ...I("Halla el área:", [["Triángulo de 15 cm de base y 8 cm de altura","$\\dfrac{15 \\cdot 8}{2} = 60$ cm²"],["Triángulo rectángulo con catetos de 6 y 9 cm","$\\dfrac{6 \\cdot 9}{2} = 27$ cm²"]])],
 ["Rombo y trapecio", ...I("Halla el área:", [["Rombo con diagonales de 14 y 10 cm","$\\dfrac{14 \\cdot 10}{2} = 70$ cm²"],["Trapecio con bases de 12 y 7 cm y 6 cm de altura","$\\dfrac{(12 + 7) \\cdot 6}{2} = 57$ cm²"]])],
 ["Polígono regular", "Un hexágono regular tiene 10 cm de lado y unos 8,66 cm de apotema. Halla su área.", ["$$P = 6 \\cdot 10 = 60 \\text{ cm}$$","$$A \\approx \\dfrac{60 \\cdot 8,66}{2} = 259,8 \\text{ cm}^2$$"]]],
 o:[[1],[2],[3],[4]],
 c:[
 I("Halla el área:", [["Cuadrado de 11 cm de lado","$11 \\cdot 11 = 121$ cm²"],["Rectángulo de 9 por 4,5 cm","$9 \\cdot 4,5 = 40,5$ cm²"],["Romboide de 10 cm de base y 3 cm de altura","$10 \\cdot 3 = 30$ cm²"]]),
 ["Halla el área de un triángulo de 9 cm de base y 14 cm de altura.", ["$$A = \\dfrac{9 \\cdot 14}{2} = 63 \\text{ cm}^2$$"]],
 ["Las diagonales de un rombo miden 16 cm y 9 cm. Halla su área.", ["$$A = \\dfrac{16 \\cdot 9}{2} = 72 \\text{ cm}^2$$"]],
 ["Halla el área de este trapecio.", ["$$A = \\dfrac{(10 + 6) \\cdot 5}{2} = 40 \\text{ cm}^2$$"], G.f([["p",[[0,0],[10,0],[6,5],[0,5]],{lados:["10 cm","","6 cm","5 cm"]}],["r",[0,0],[10,0],[0,5]]],{alto:260})],
 ["Un octógono regular tiene 5 cm de lado y unos 6 cm de apotema. Halla su área aproximada.", ["$$P = 8 \\cdot 5 = 40 \\text{ cm}$$","$$A \\approx \\dfrac{40 \\cdot 6}{2} = 120 \\text{ cm}^2$$"]],
 ["Un triángulo tiene 48 cm² de área y 12 cm de base. ¿Cuánto mide la altura?", ["$$\\dfrac{12 \\cdot h}{2} = 48$$$$6h = 48$$","$$h = 8 \\text{ cm}$$"]],
 ["Se quiere sembrar césped en un jardín con forma de trapecio, con lados paralelos de 20 m y 14 m separados 10 m. Cada bolsa de semillas da para 34 m². ¿Cuántas bolsas hacen falta?", ["$$A = \\dfrac{(20 + 14) \\cdot 10}{2} = 170 \\text{ m}^2$$","$$170 : 34 = 5 \\text{ bolsas}$$"]],
 ["¿Cuántas baldosas cuadradas de 25 cm de lado hacen falta para una habitación de 5 m por 4 m?", ["En centímetros, 500 por 400.$$500 : 25 = 20 \\qquad 400 : 25 = 16$$","$$20 \\cdot 16 = 320 \\text{ baldosas}$$"]]]},
{t:"Circunferencia, círculo y figuras compuestas", d:"El número π y las figuras que se descomponen.",
 f:[
 ["Longitud de la circunferencia", "<p>Al dividir la longitud de cualquier circunferencia entre su diámetro sale siempre el mismo número, <b>pi</b>:</p>$$\\pi \\approx 3,14$$$$L = \\pi \\cdot d = 2 \\cdot \\pi \\cdot r$$<p>Con 5 cm de radio:</p>$$L = 2 \\cdot \\pi \\cdot 5 = " + P(10,"cm") + "$$<p class='tc-ojo'>$\\pi$ tiene infinitos decimales: 3,14 es una aproximación. Con la tecla $\\pi$ de la calculadora sale más exacto.</p>", G.f([["c",0,0,5,{}],["l",[[0,0],[5,0]],{c:"rojo"}],["o",0,0,""],["n",[0,0],[5,0],"5 cm",1]],{alto:260})],
 ["Área del círculo", "$$A = \\pi \\cdot r^2$$<p>Con 5 cm de radio:</p>$$A = \\pi \\cdot 5^2 = " + P(25,"cm^2") + "$$<p class='tc-ojo'>$5^2$ es $5 \\cdot 5 = 25$. No es $5 \\cdot 2$. Y si dan el diámetro, primero hallo el radio.</p><p>Medio círculo, la mitad:</p>$$A = \\dfrac{\\pi \\cdot r^2}{2}$$"],
 ["Figuras compuestas", "<ol><li>La <b>descompongo</b> en figuras conocidas.</li><li>Hallo el área de cada una.</li><li><b>Sumo</b>, o <b>resto</b> si es un hueco.</li></ol><p>En la figura, un rectángulo y un triángulo:</p>$$8 \\cdot 5 = 40 \\text{ cm}^2$$$$\\dfrac{8 \\cdot 3}{2} = 12 \\text{ cm}^2$$$$40 + 12 = 52 \\text{ cm}^2$$", G.f([["p",[[0,0],[8,0],[8,5],[4,8],[0,5]],{lados:["8 cm","5 cm","","",""]}],["l",[[0,5],[8,5]],{d:1}],["l",[[4,5],[4,8]],{c:"rojo"}],["r",[4,5],[8,5],[4,8]],["n",[4,5],[4,8],"3 cm",1]],{alto:300})]],
 e:[
 ["Longitud", "Una rueda tiene 30 cm de radio. ¿Cuánto avanza en una vuelta? ¿Y en 50 vueltas? Da el resultado en metros, redondeado a las centésimas.", ["En una vuelta avanza la longitud de la circunferencia. En metros, el radio es 0,3.$$L = 2 \\cdot \\pi \\cdot 0,3 = 0,6 \\pi \\approx 1,88 \\text{ m}$$","$$50 \\cdot 0,6 \\pi = " + P(30,"m") + "$$"]],
 ["Área", "Una mesa redonda tiene 1,2 m de diámetro. ¿Cuál es su área? Redondea a las centésimas.", ["Radio.$$1,2 : 2 = 0,6 \\text{ m}$$","$$A = \\pi \\cdot 0,6^2 = 0,36 \\pi \\approx 1,13 \\text{ m}^2$$"]],
 ["Con un hueco", "Un jardín rectangular de 12 m por 8 m tiene en el centro una fuente redonda de 2 m de radio. ¿Qué superficie queda para plantas? Redondea a las centésimas.", ["$$12 \\cdot 8 = 96 \\text{ m}^2$$","$$\\pi \\cdot 2^2 = 4 \\pi \\text{ m}^2$$","$$96 - 4 \\pi \\approx 83,43 \\text{ m}^2$$"], G.f([["p",[[0,0],[12,0],[12,8],[0,8]],{lados:["12 m","8 m","",""]}],["c",6,4,2,{f:"blanco",o:1}],["l",[[6,4],[8,4]],{c:"rojo"}],["n",[6,4],[8,4],"2 m",-1]],{alto:270})]],
 o:[[1],[2],[3]],
 c:[
 ["Halla la longitud de una circunferencia de 7 cm de radio. Redondea a las centésimas.", ["$$L = 2 \\cdot \\pi \\cdot 7 = " + P(14,"cm") + "$$"]],
 ["Halla el área de un círculo de 3 cm de radio. Redondea a las centésimas.", ["$$A = \\pi \\cdot 3^2 = " + P(9,"cm^2") + "$$"]],
 ["Un plato tiene 26 cm de diámetro. Halla su contorno y su área. Redondea a las centésimas.", ["Radio: 13 cm.$$L = \\pi \\cdot 26 = " + P(26,"cm") + "$$","$$A = \\pi \\cdot 13^2 = " + P(169,"cm^2") + "$$"]],
 ["Halla el área de esta figura. Todos los ángulos son rectos.", ["La divido en dos rectángulos. Uno, de 10 por 3; el otro, de 4 por $7 - 3 = 4$.$$10 \\cdot 3 = 30 \\text{ cm}^2$$$$4 \\cdot 4 = 16 \\text{ cm}^2$$","$$30 + 16 = 46 \\text{ cm}^2$$"], G.f([["p",[[0,0],[10,0],[10,3],[4,3],[4,7],[0,7]],{lados:["10 cm","3 cm","","","4 cm","7 cm"]}]],{alto:270})],
 ["Una ventana es un rectángulo de 80 cm por 120 cm con medio círculo encima, de 80 cm de diámetro. Halla su área. Redondea a las centésimas.", ["$$80 \\cdot 120 = 9600 \\text{ cm}^2$$","Radio: 40 cm.$$\\dfrac{\\pi \\cdot 40^2}{2} = 800 \\pi \\text{ cm}^2$$","$$9600 + 800 \\pi \\approx 12\\,113,27 \\text{ cm}^2$$"]],
 ["Una circunferencia mide 31,4 cm. ¿Cuánto mide el radio, tomando $\\pi \\approx 3,14$?", ["Diámetro.$$31,4 : 3,14 = 10 \\text{ cm}$$","Radio: <b>5 cm</b>."]],
 ["De una cartulina cuadrada de 20 cm de lado se recorta el círculo más grande posible. ¿Cuánta cartulina sobra? Redondea a las centésimas.", ["El radio es la mitad del lado: 10 cm.$$20^2 = 400 \\text{ cm}^2$$$$\\pi \\cdot 10^2 = 100 \\pi \\text{ cm}^2$$","$$400 - 100 \\pi \\approx 85,84 \\text{ cm}^2$$"], G.f([["p",[[0,0],[20,0],[20,20],[0,20]],{lados:["20 cm","","",""]}],["c",10,10,10,{f:"blanco",o:1}]],{alto:270})],
 ["Una pista tiene dos rectas de 100 m y dos curvas que son medias circunferencias de 30 m de radio. ¿Cuánto mide una vuelta? Redondea a las centésimas.", ["Las dos medias forman una circunferencia entera.$$2 \\cdot \\pi \\cdot 30 = 60 \\pi \\text{ m}$$","$$200 + 60 \\pi \\approx 388,50 \\text{ m}$$"]]]}
]);
TEMA.num = 10;
})();
