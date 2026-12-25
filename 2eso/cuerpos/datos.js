/* 2.º ESO · Cuerpos geométricos. Las figuras las dibuja G (assets/v2/figuras.js). Los resultados con π: exacto y redondeado a las centésimas */
(function(){
var I = K.it, P = G.pi;
K.tema("2.º ESO", "2eso.html", "Cuerpos geométricos", "", [
{t:"Poliedros y cuerpos redondos", d:"Caras, vértices y aristas, y los cuerpos que salen al girar una figura.",
 f:[
 ["Poliedros", "<p>Un <b>poliedro</b> es un cuerpo cerrado cuyas caras son <b>polígonos</b>. Tiene <b>caras</b>, <b>aristas</b> y <b>vértices</b>.</p><ul><li><b>Prisma</b>: dos bases iguales y paralelas, y caras laterales que son paralelogramos. En el prisma <b>recto</b> son rectángulos.</li><li><b>Pirámide</b>: una base y caras laterales triangulares que se juntan en un vértice.</li></ul><p>El nombre lo da la base: prisma triangular, pirámide hexagonal…</p><p class='tc-ojo'>El <b>ortoedro</b> es la caja de zapatos: seis caras que son rectángulos.</p>", G.caja(8,5,4,["","",""])],
 ["La relación de Euler", "<p>En todo poliedro <b>convexo</b>:</p>$$C + V = A + 2$$<p>Caras más vértices es igual a aristas más 2.</p>" + TABLA([["","Caras","Vértices","Aristas"],["Cubo",6,8,12],["Prisma triangular",5,6,9],["Pirámide cuadrangular",5,5,8]]) + "<p>En el cubo:</p>$$6 + 8 = 12 + 2$$"],
 ["Los poliedros regulares", "<p>Todas sus caras son <b>polígonos regulares iguales</b> y en cada vértice se junta el mismo número de caras. Convexos solo hay <b>cinco</b>:</p>" + TABLA([["","Caras","Vértices","Aristas"],["Tetraedro","4 triángulos",4,6],["Cubo","6 cuadrados",8,12],["Octaedro","8 triángulos",6,12],["Dodecaedro","12 pentágonos",20,30],["Icosaedro","20 triángulos",12,30]])],
 ["Cuerpos de revolución", "<p>Salen al <b>girar</b> una figura plana alrededor de una recta, el <b>eje</b>:</p><ul><li><b>Cilindro</b>: gira un rectángulo alrededor de un lado.</li><li><b>Cono</b>: gira un triángulo rectángulo alrededor de un cateto.</li><li><b>Esfera</b>: gira un semicírculo alrededor de su diámetro.</li></ul><p>En el cono, la <b>generatriz</b> $g$, el radio y la altura forman un triángulo rectángulo:</p>$$g^2 = r^2 + h^2$$", G.cono(3,4,["r","h","g"])]],
 e:[
 ["Contar", "¿Cuántas caras, vértices y aristas tiene un prisma hexagonal? Comprueba la relación de Euler.", ["Caras: 2 bases y 6 laterales, <b>8</b>.","Vértices: 6 en cada base, <b>12</b>.","Aristas: 6 en cada base y 6 laterales, <b>18</b>.","$$8 + 12 = 18 + 2$$"]],
 ["Euler", "Un poliedro convexo tiene 10 vértices y 15 aristas. ¿Cuántas caras tiene?", ["$$C + 10 = 15 + 2$$","$$C = 17 - 10 = 7$$Tiene <b>7 caras</b>."]],
 ["Regulares", ...I("¿Qué poliedro regular es?", [["Tiene 12 caras.","El <b>dodecaedro</b>."],["Sus caras son cuadrados.","El <b>cubo</b>."],["En cada vértice se juntan 3 triángulos.","El <b>tetraedro</b>. En el octaedro se juntan 4, y en el icosaedro, 5."]])],
 ["La generatriz", "Un cono tiene 5 cm de radio y 12 cm de altura. ¿Cuánto mide su generatriz?", ["Es la hipotenusa." + G.hip(5,12,"cm","g")], G.cono(5,12,["5 cm","12 cm","g"])]],
 o:[[1],[2],[3],[4]],
 c:[
 I("¿Qué cuerpo es?", [["Dos bases que son triángulos iguales y tres caras que son rectángulos.","Un <b>prisma triangular</b> recto."],["Una base cuadrada y cuatro triángulos.","Una <b>pirámide cuadrangular</b>."],["Sale al girar un rectángulo alrededor de un lado.","Un <b>cilindro</b>."]]),
 ["¿Cuántas caras, vértices y aristas tiene una pirámide pentagonal?", ["Caras: la base y 5 triángulos, <b>6</b>.","Vértices: 5 de la base y el de arriba, <b>6</b>.","Aristas: 5 de la base y 5 laterales, <b>10</b>.$$6 + 6 = 10 + 2$$"]],
 ["Un poliedro convexo tiene 8 caras y 12 vértices. ¿Cuántas aristas tiene?", ["$$8 + 12 = A + 2$$$$A = 20 - 2 = 18$$"]],
 ["¿Puede haber un poliedro convexo con 6 caras, 7 vértices y 12 aristas?", ["$$C + V = 6 + 7 = 13$$$$A + 2 = 12 + 2 = 14$$","No cumple la relación de Euler: <b>no</b>."]],
 I("¿Verdadero o falso?", [["El cilindro es un poliedro.","<b>Falso</b>: tiene una superficie curva."],["El cubo es un prisma.","<b>Verdadero</b>: dos bases cuadradas y caras laterales cuadradas."],["Toda pirámide tiene tantas caras como vértices.","<b>Verdadero</b>: con una base de $n$ lados tiene $n + 1$ de cada."]]),
 ["La generatriz de un cono mide 10 cm y el radio 6 cm. ¿Cuánto mide la altura?", [G.cat(10,6,"cm","h")]],
 ["Con varillas se hace el esqueleto de un ortoedro de 10 cm de largo, 6 cm de ancho y 4 cm de alto. ¿Cuánta varilla se necesita?", ["Hay 12 aristas: 4 de cada medida.$$4 \\cdot 10 + 4 \\cdot 6 + 4 \\cdot 4 = 80 \\text{ cm}$$"]],
 ["¿Qué cuerpo se forma al girar un triángulo rectángulo de catetos 3 cm y 4 cm alrededor del cateto de 4 cm? Di sus medidas.", ["Un <b>cono</b>. El cateto del eje es la altura: 4 cm. El otro es el radio: 3 cm.","Generatriz." + G.hip(3,4,"cm","g")]]]},
{t:"Áreas de prismas y cilindros", d:"El desarrollo, el área lateral y el área total.",
 f:[
 ["Prisma recto", "<p>Al desplegarlo, las caras laterales forman un <b>rectángulo</b>: de base, el <b>perímetro</b> de la base; de altura, la del prisma.</p>$$A_L = P_B \\cdot h$$$$A_T = A_L + 2 \\cdot A_B$$<p>Caja de 8, 5 y 4 cm:</p>$$P_B = 2 \\cdot 8 + 2 \\cdot 5 = 26 \\text{ cm}$$$$A_L = 26 \\cdot 4 = 104 \\text{ cm}^2$$$$A_B = 8 \\cdot 5 = 40 \\text{ cm}^2$$$$A_T = 104 + 2 \\cdot 40 = 184 \\text{ cm}^2$$", G.caja(8,5,4,["8 cm","5 cm","4 cm"])],
 ["Cilindro", "<p>La superficie lateral se despliega en un <b>rectángulo</b>: de base, la longitud de la circunferencia; de altura, la del cilindro.</p>$$A_L = 2 \\pi r h$$$$A_T = 2 \\pi r h + 2 \\pi r^2$$<p>Con $r = 3$ cm y $h = 7$ cm:</p>$$A_L = 2 \\pi \\cdot 3 \\cdot 7 = 42 \\pi$$$$A_T = 42 \\pi + 18 \\pi = " + P(60,"cm^2") + "$$<p class='tc-ojo'>Deja $\\pi$ hasta el final y redondea solo una vez.</p>", G.cil(3,7,["3 cm","7 cm"])]],
 e:[
 ["Una caja", "¿Cuánto cartón hace falta para una caja cerrada de 30 cm de largo, 20 cm de ancho y 15 cm de alto, sin contar los pliegues?", ["Área lateral.$$P_B = 2 \\cdot 30 + 2 \\cdot 20 = 100 \\text{ cm}$$$$A_L = 100 \\cdot 15 = 1500 \\text{ cm}^2$$","Las dos bases.$$2 \\cdot 30 \\cdot 20 = 1200 \\text{ cm}^2$$","$$A_T = 1500 + 1200 = 2700 \\text{ cm}^2$$"]],
 ["Prisma triangular", "Un prisma recto tiene por base un triángulo rectángulo de catetos 6 cm y 8 cm, y 10 cm de altura. Halla su área total.", ["Falta la hipotenusa de la base." + G.hip(6,8,"cm"), "$$P_B = 6 + 8 + 10 = 24 \\text{ cm}$$$$A_L = 24 \\cdot 10 = 240 \\text{ cm}^2$$", "$$A_B = \\dfrac{6 \\cdot 8}{2} = 24 \\text{ cm}^2$$", "$$A_T = 240 + 2 \\cdot 24 = 288 \\text{ cm}^2$$"]],
 ["Una lata", "Una lata cilíndrica tiene 4 cm de radio y 11 cm de altura. ¿Qué área tiene la etiqueta que la rodea entera? ¿Y toda la lata?", ["La etiqueta es el área lateral.$$A_L = 2 \\pi \\cdot 4 \\cdot 11 = " + P(88,"cm^2") + "$$", "Las dos bases.$$2 \\pi \\cdot 4^2 = 32 \\pi$$", "$$A_T = 88 \\pi + 32 \\pi = " + P(120,"cm^2") + "$$"], G.cil(4,11,["4 cm","11 cm"])]],
 o:[[1,2],[3]],
 c:[
 ["Halla el área total de un cubo de 5 cm de arista.", ["Seis cuadrados iguales.$$A_T = 6 \\cdot 5^2 = 6 \\cdot 25 = 150 \\text{ cm}^2$$"]],
 ["Halla el área total de este ortoedro.", ["$$P_B = 2 \\cdot 9 + 2 \\cdot 4 = 26 \\text{ cm}$$$$A_L = 26 \\cdot 6 = 156 \\text{ cm}^2$$","$$A_T = 156 + 2 \\cdot 9 \\cdot 4 = 228 \\text{ cm}^2$$"], G.caja(9,4,6,["9 cm","4 cm","6 cm"])],
 ["Un cilindro tiene 5 cm de radio y 8 cm de altura. Halla su área lateral.", ["$$A_L = 2 \\pi \\cdot 5 \\cdot 8 = " + P(80,"cm^2") + "$$"]],
 ["Halla el área total de un cilindro de 2 m de radio y 3 m de altura.", ["$$A_L = 2 \\pi \\cdot 2 \\cdot 3 = 12 \\pi$$","$$2 \\pi \\cdot 2^2 = 8 \\pi$$","$$A_T = 12 \\pi + 8 \\pi = " + P(20,"m^2") + "$$"]],
 ["Se pintan las cuatro paredes y el techo de una habitación de 5 m por 4 m y 2,5 m de alto. ¿Cuántos metros cuadrados son, sin descontar puertas ni ventanas?", ["Paredes.$$(2 \\cdot 5 + 2 \\cdot 4) \\cdot 2,5 = 18 \\cdot 2,5 = 45 \\text{ m}^2$$","Techo.$$5 \\cdot 4 = 20 \\text{ m}^2$$","$$45 + 20 = 65 \\text{ m}^2$$"]],
 ["El área total de un cubo es 96 cm². ¿Cuánto mide la arista?", ["Una cara:$$96 : 6 = 16 \\text{ cm}^2$$","$$\\sqrt{16} = 4 \\text{ cm}$$"]],
 ["Una piscina de 10 m por 6 m y 2 m de profundidad se reviste por dentro (suelo y paredes) con azulejos de 20 cm por 20 cm. ¿Cuántos azulejos hacen falta?", ["Paredes.$$(2 \\cdot 10 + 2 \\cdot 6) \\cdot 2 = 64 \\text{ m}^2$$","Suelo.$$10 \\cdot 6 = 60 \\text{ m}^2$$En total, 124 m².","Un azulejo.$$0,2 \\cdot 0,2 = 0,04 \\text{ m}^2$$","$$124 : 0,04 = 3100$$<b>3 100 azulejos</b>."]],
 ["Un rodillo de pintar mide 24 cm de largo y 3 cm de radio. ¿Qué superficie pinta en 10 vueltas completas?", ["En una vuelta pinta el área lateral.$$2 \\pi \\cdot 3 \\cdot 24 = 144 \\pi$$","$$10 \\cdot 144 \\pi = " + P(1440,"cm^2") + "$$"]]]},
{t:"Áreas de pirámides, conos y esferas", d:"La apotema de la pirámide y la generatriz del cono.",
 f:[
 ["Pirámide regular", "<p>La base es un polígono regular y el vértice está justo encima de su centro. Las caras laterales son triángulos isósceles iguales. Su altura es la <b>apotema</b> de la pirámide, $a$.</p>$$A_L = \\dfrac{P_B \\cdot a}{2}$$$$A_T = A_L + A_B$$<p>Si la base es un <b>cuadrado</b> de lado $l$, la apotema sale con Pitágoras: la altura $h$ y <b>medio lado</b>.</p>$$a^2 = h^2 + \\left(\\dfrac{l}{2}\\right)^2$$<p class='tc-ojo'>La apotema va por la cara; la altura va por dentro. La apotema es mayor.</p>", G.pir(6,4,["l","h","a"])],
 ["Cono", "<p>Con radio $r$ y generatriz $g$:</p>$$A_L = \\pi r g$$$$A_T = \\pi r g + \\pi r^2$$<p>Con $r = 3$ cm y $h = 4$ cm, la generatriz mide 5 cm:</p>$$A_L = \\pi \\cdot 3 \\cdot 5 = 15 \\pi$$$$A_T = 15 \\pi + 9 \\pi = " + P(24,"cm^2") + "$$", G.cono(3,4,["3 cm","4 cm","5 cm"])],
 ["Esfera", "$$A = 4 \\pi r^2$$<p>Es el área de <b>cuatro</b> círculos con el mismo radio que la esfera.</p><p>Con 5 cm de radio:</p>$$A = 4 \\pi \\cdot 5^2 = " + P(100,"cm^2") + "$$", G.esf(5,"r")]],
 e:[
 ["Pirámide", "Halla el área total de una pirámide regular de base cuadrada de 10 cm de lado y 12 cm de altura.", ["Apotema: altura 12 y medio lado 5." + G.hip(12,5,"cm"), "$$A_L = \\dfrac{4 \\cdot 10 \\cdot 13}{2} = 260 \\text{ cm}^2$$", "$$A_T = 260 + 10^2 = 360 \\text{ cm}^2$$"], G.pir(10,12,["10 cm","12 cm","a"])],
 ["Cono", "Un cucurucho de papel tiene forma de cono sin base, con 6 cm de radio y 8 cm de altura. ¿Cuánto papel tiene?", ["Generatriz." + G.hip(6,8,"cm","g"), "Solo el área lateral.$$A_L = \\pi \\cdot 6 \\cdot 10 = " + P(60,"cm^2") + "$$"]],
 ["Esfera", "Un balón tiene 11 cm de radio. ¿Qué superficie tiene?", ["$$A = 4 \\pi \\cdot 11^2 = 4 \\pi \\cdot 121 = " + P(484,"cm^2") + "$$"]]],
 o:[[1],[2],[3]],
 c:[
 ["Halla el área lateral de una pirámide regular de base cuadrada de 6 cm de lado y 9 cm de apotema.", ["$$A_L = \\dfrac{4 \\cdot 6 \\cdot 9}{2} = 108 \\text{ cm}^2$$"]],
 ["Halla el área total de esta pirámide regular de base cuadrada.", ["Apotema: altura 8 y medio lado 6." + G.hip(8,6,"cm"), "$$A_L = \\dfrac{4 \\cdot 12 \\cdot 10}{2} = 240 \\text{ cm}^2$$", "$$A_T = 240 + 12^2 = 384 \\text{ cm}^2$$"], G.pir(12,8,["12 cm","8 cm","a"])],
 ["Halla el área total de un cono de 5 cm de radio y 13 cm de generatriz.", ["$$A_L = \\pi \\cdot 5 \\cdot 13 = 65 \\pi$$","$$A_T = 65 \\pi + 25 \\pi = " + P(90,"cm^2") + "$$"]],
 ["Un cono tiene 9 cm de radio y 12 cm de altura. Halla su área lateral.", ["Generatriz." + G.hip(9,12,"cm","g"), "$$A_L = \\pi \\cdot 9 \\cdot 15 = " + P(135,"cm^2") + "$$"]],
 ["Halla el área de una esfera de 6 cm de diámetro.", ["Radio: $6 : 2 = 3$ cm.","$$A = 4 \\pi \\cdot 3^2 = " + P(36,"cm^2") + "$$"]],
 ["Un tetraedro regular tiene 4 cm de arista. Halla su área total.", ["Son 4 triángulos equiláteros. La altura de cada uno:" + G.cat(4,2,"cm","h"), "$$A \\approx \\dfrac{4 \\cdot 3,46}{2} = 6,92 \\text{ cm}^2$$", "$$4 \\cdot 6,92 = 27,68$$Unos <b>27,7 cm²</b>."]],
 ["El tejado de una torre es una pirámide regular de base cuadrada de 6 m de lado y 4 m de altura. Las tejas cuestan 25 € el metro cuadrado. ¿Cuánto cuesta cubrirlo?", ["Apotema." + G.hip(4,3,"m"), "$$A_L = \\dfrac{4 \\cdot 6 \\cdot 5}{2} = 60 \\text{ m}^2$$", "$$60 \\cdot 25 = 1500 \\text{ €}$$"]],
 ["Una pieza está formada por un cilindro de 3 cm de radio y 10 cm de altura con un cono encima, de la misma base y 4 cm de altura. Halla su área total.", ["Generatriz del cono." + G.hip(3,4,"cm","g"), "Se ven el lateral del cono, el lateral del cilindro y <b>una</b> base.$$\\pi \\cdot 3 \\cdot 5 = 15 \\pi$$$$2 \\pi \\cdot 3 \\cdot 10 = 60 \\pi$$$$\\pi \\cdot 3^2 = 9 \\pi$$", "$$15 \\pi + 60 \\pi + 9 \\pi = " + P(84,"cm^2") + "$$"]]]},
{t:"Volúmenes", d:"Unidades, prismas, cilindros, pirámides, conos y esferas.",
 f:[
 ["Unidades de volumen y capacidad", "<p>Cada unidad de volumen es <b>1 000</b> veces la siguiente.</p>$$1 \\text{ m}^3 = 1000 \\text{ dm}^3$$$$1 \\text{ dm}^3 = 1000 \\text{ cm}^3$$<p>Y con la capacidad:</p>$$1 \\text{ dm}^3 = 1 \\text{ litro}$$$$1 \\text{ cm}^3 = 1 \\text{ mL}$$$$1 \\text{ m}^3 = 1000 \\text{ litros}$$<p class='tc-ojo'>Si pide litros, pasa las medidas a decímetros antes de empezar.</p>", G.caja(1,1,1,["1 dm","1 dm","1 dm"])],
 ["Prismas y cilindros", "<p>Área de la base por la altura.</p>$$V = A_B \\cdot h$$<p>En el ortoedro de aristas $a$, $b$ y $c$:</p>$$V = a \\cdot b \\cdot c$$<p>En el cilindro, la base es un círculo:</p>$$V = \\pi r^2 h$$<p>Con $r = 3$ cm y $h = 7$ cm:</p>$$V = \\pi \\cdot 3^2 \\cdot 7 = " + P(63,"cm^3") + "$$", G.cil(3,7,["3 cm","7 cm"])],
 ["Pirámides y conos", "<p>La <b>tercera parte</b> del prisma o del cilindro con la misma base y la misma altura.</p>$$V = \\dfrac{A_B \\cdot h}{3}$$<p>En el cono:</p>$$V = \\dfrac{\\pi r^2 h}{3}$$<p class='tc-ojo'>En el volumen va la <b>altura</b>, no la apotema ni la generatriz.</p>", G.pir(6,4,["6 cm","h",""])],
 ["Esfera", "$$V = \\dfrac{4}{3} \\pi r^3$$<p>Con 3 cm de radio:</p>$$V = \\dfrac{4}{3} \\pi \\cdot 3^3 = \\dfrac{4 \\cdot 27}{3} \\pi = " + P(36,"cm^3") + "$$", G.esf(3,"3 cm")]],
 e:[
 ["Unidades", ...I("Cambia de unidad:", [["$2,5$ m³ a litros","$2,5 \\cdot 1000 = 2500$ litros"],["$750$ cm³ a litros","$750$ mL $= 0,75$ litros"],["$0,04$ m³ a cm³","$0,04 \\cdot 1\\,000\\,000 = 40\\,000$ cm³"]])],
 ["Un acuario", "Un acuario mide 60 cm de largo, 30 cm de ancho y 40 cm de alto. ¿Cuántos litros caben si se llena hasta 5 cm del borde?", ["En decímetros: 6, 3 y $4 - 0,5 = 3,5$.","$$V = 6 \\cdot 3 \\cdot 3,5 = 63 \\text{ dm}^3$$Caben <b>63 litros</b>."]],
 ["Cilindro", "Un depósito cilíndrico tiene 2 m de diámetro y 3 m de altura. ¿Cuántos litros caben?", ["Radio: 1 m.$$V = \\pi \\cdot 1^2 \\cdot 3 = " + P(3,"m^3") + "$$", "$$3 \\pi \\cdot 1000 = 3000 \\pi \\approx " + G.n(3000*Math.PI,0) + "$$Unos <b>9 425 litros</b>."]],
 ["Pirámide y cono", ...I("Halla el volumen:", [["Pirámide de base cuadrada de 9 cm de lado y 10 cm de altura","$V = \\dfrac{9^2 \\cdot 10}{3} = \\dfrac{810}{3} = 270$ cm³"],["Cono de 6 cm de radio y 10 cm de generatriz","Altura: $h = \\sqrt{10^2 - 6^2} = \\sqrt{64} = 8$ cm.$$V = \\dfrac{\\pi \\cdot 6^2 \\cdot 8}{3} = " + P(96,"cm^3") + "$$"]])],
 ["Esfera", "¿Cuántos litros de aire caben en una pelota esférica de 30 cm de diámetro?", ["Radio: 15 cm, 1,5 dm.$$V = \\dfrac{4}{3} \\pi \\cdot 1,5^3 = " + P(4.5,"dm^3") + "$$Unos <b>14,14 litros</b>."]]],
 o:[[1],[2,3],[4],[5]],
 c:[
 I("Cambia de unidad:", [["$3$ m³ a dm³","$3 \\cdot 1000 = 3000$ dm³"],["$4500$ cm³ a litros","$4500$ mL $= 4,5$ litros"],["$250$ litros a m³","$250 : 1000 = 0,25$ m³"]]),
 ["Halla el volumen de esta caja en litros.", ["En decímetros: 5, 4 y 2.","$$V = 5 \\cdot 4 \\cdot 2 = 40 \\text{ dm}^3$$<b>40 litros</b>."], G.caja(5,4,2,["50 cm","40 cm","20 cm"])],
 ["Halla el volumen de un prisma de 12 cm de altura cuya base es un triángulo rectángulo de catetos 5 cm y 8 cm.", ["$$A_B = \\dfrac{5 \\cdot 8}{2} = 20 \\text{ cm}^2$$","$$V = 20 \\cdot 12 = 240 \\text{ cm}^3$$"]],
 ["Un vaso cilíndrico tiene 3 cm de radio y 10 cm de altura. ¿Cabe un tercio de litro (unos 333 cm³)?", ["$$V = \\pi \\cdot 3^2 \\cdot 10 = " + P(90,"cm^3") + "$$","$282,74 < 333$: <b>no cabe</b>."]],
 ["Halla el volumen de una pirámide de base cuadrada de 8 cm de lado y 15 cm de altura.", ["$$V = \\dfrac{8^2 \\cdot 15}{3} = \\dfrac{960}{3} = 320 \\text{ cm}^3$$"]],
 ["Halla el volumen de un cono de 5 cm de radio y 12 cm de altura.", ["$$V = \\dfrac{\\pi \\cdot 5^2 \\cdot 12}{3} = " + P(100,"cm^3") + "$$"]],
 ["Halla el volumen de una esfera de 6 cm de radio.", ["$$V = \\dfrac{4}{3} \\pi \\cdot 6^3 = \\dfrac{4 \\cdot 216}{3} \\pi = " + P(288,"cm^3") + "$$"]],
 ["Un cubo de 10 cm de arista está lleno de agua hasta arriba. Se vacía en un recipiente con forma de ortoedro de base 20 cm por 25 cm. ¿A qué altura llega el agua?", ["$$V = 10^3 = 1000 \\text{ cm}^3$$","$$20 \\cdot 25 \\cdot h = 1000$$$$h = \\dfrac{1000}{500} = 2 \\text{ cm}$$"]]]}
]);
TEMA.num = 10;
})();
