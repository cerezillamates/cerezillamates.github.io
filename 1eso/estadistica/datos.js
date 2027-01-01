/* 1.º ESO · Estadística y probabilidad */
(function(){
var I = K.it, S = K.sim;
K.tema("1.º ESO", "1eso.html", "Estadística y probabilidad", "", [
{t:"Tablas de frecuencias", d:"Población, muestra, variables, recuento y frecuencias.",
 f:[
 ["Población, muestra y variable", "<ul><li><b>Población</b>: todos los que se estudian.</li><li><b>Muestra</b>: la parte a la que se pregunta. Tiene que parecerse a la población.</li><li><b>Variable</b>: lo que se estudia.</li></ul><p>La variable puede ser:</p><ul><li><b>Cualitativa</b>: no es un número. El color favorito.</li><li><b>Cuantitativa</b>: es un número. <b>Discreta</b> si toma valores sueltos, como el número de hermanos. <b>Continua</b> si puede tomar cualquier valor de un intervalo, como la altura.</li></ul>"],
 ["La tabla", "<ul><li><b>Frecuencia absoluta</b> $f_i$: las veces que sale cada dato.</li><li><b>Frecuencia relativa</b> $h_i$: la absoluta entre el total.</li></ul><p>Hermanos de 20 alumnos:</p>" + TABLA([["Hermanos","$f_i$","$h_i$","%"],[0,4,"0,2","20 %"],[1,9,"0,45","45 %"],[2,5,"0,25","25 %"],[3,2,"0,1","10 %"],["Total",20,1,"100 %"]]) + "<p class='tc-ojo'>Las absolutas suman el total de datos. Las relativas suman 1.</p>"]],
 e:[
 ["Variables", ...I("¿Qué tipo de variable es?", [["El deporte favorito","<b>Cualitativa</b>."],["El número de libros leídos este mes","<b>Cuantitativa discreta</b>."],["El tiempo que se tarda en llegar al instituto","<b>Cuantitativa continua</b>."]])],
 ["Hacer la tabla", "Haz la tabla de frecuencias de estas notas:$$5 \\;\\; 6 \\;\\; 5 \\;\\; 8 \\;\\; 7 \\;\\; 5 \\;\\; 6 \\;\\; 8 \\;\\; 6 \\;\\; 5$$", ["Cuento cuántas veces sale cada nota. Hay 10 datos." + TABLA([["Nota","$f_i$","$h_i$"],[5,4,"0,4"],[6,3,"0,3"],[7,1,"0,1"],[8,2,"0,2"],["Total",10,1]]), "Compruebo.$$4 + 3 + 1 + 2 = 10$$"]],
 ["Completar", "En una encuesta a 50 personas, 20 prefieren playa, 12 montaña y el resto ciudad. ¿Cuántas prefieren ciudad? ¿Qué porcentaje es?", ["$$50 - 20 - 12 = 18$$Prefieren ciudad <b>18 personas</b>.","$$\\dfrac{18}{50} = 0,36$$Son el <b>36 %</b>."]]],
 o:[[1],[2,3]],
 c:[
 I("¿Cualitativa, cuantitativa discreta o cuantitativa continua?", [["El color de ojos","<b>Cualitativa</b>."],["Los goles de cada partido","<b>Cuantitativa discreta</b>: se cuentan."],["El peso de una mochila","<b>Cuantitativa continua</b>: se mide."]]),
 ["Para saber qué comen los 800 alumnos de un instituto en el recreo se pregunta a 60. ¿Cuál es la población? ¿Y la muestra?", ["Población: los <b>800 alumnos</b>.","Muestra: los <b>60</b> a los que se pregunta."]],
 ["Haz la tabla de frecuencias absolutas de estas tiradas de un dado:$$3 \\;\\; 1 \\;\\; 6 \\;\\; 3 \\;\\; 2 \\;\\; 6 \\;\\; 6 \\;\\; 4 \\;\\; 1 \\;\\; 3 \\;\\; 5 \\;\\; 6$$", ["Hay 12 tiradas." + TABLA([["Número",1,2,3,4,5,6],["$f_i$",2,1,3,1,1,4]]), "$$2 + 1 + 3 + 1 + 1 + 4 = 12$$"]],
 ["De 25 alumnos, 10 vienen andando. ¿Cuál es la frecuencia relativa? ¿Y el porcentaje?", ["$$\\dfrac{10}{25} = 0,4$$El <b>40 %</b>."]],
 ["Completa la tabla de 40 personas." + TABLA([["Transporte","Coche","Bus","Andando"],["$f_i$",14,"",18],["$h_i$","","",""]]), ["$$40 - 14 - 18 = 8 \\text{ en bus}$$","$$\\dfrac{14}{40} = 0,35$$$$\\dfrac{8}{40} = 0,2$$$$\\dfrac{18}{40} = 0,45$$"]],
 ["En una tabla, las frecuencias relativas son 0,3; 0,15; 0,35 y otra que se ha borrado. ¿Cuál es?", ["Todas suman 1.$$1 - 0,3 - 0,15 - 0,35 = 0,2$$"]],
 ["El 30 % de los 90 socios de un club nadan. ¿Cuántos son?", ["$$0,3 \\cdot 90 = 27$$Nadan <b>27 socios</b>."]],
 ["Para saber cuánto deporte hacen los jóvenes de una ciudad, se pregunta a 100 a la puerta de un gimnasio. ¿Es una buena muestra?", ["<b>No</b>. Los que van al gimnasio hacen más deporte que los demás: la muestra no representa a todos los jóvenes."]]]},
{t:"Gráficos, media, mediana y moda", d:"Leer diagramas y resumir los datos con un número.",
 f:[
 ["Diagrama de barras", "<p>La <b>altura</b> de cada barra es la frecuencia. En la figura, los hermanos de 20 alumnos.</p><ul><li>¿Cuántos tienen 2 hermanos? <b>5</b>.</li><li>¿Cuántos tienen alguno?</li></ul>$$9 + 5 + 2 = 16$$<p class='tc-ojo'>Mira la escala del eje vertical y si empieza en 0. Si no empieza en 0, las diferencias parecen mayores.</p>", G.bar([["0",4],["1",9],["2",5],["3",2]],1,"hermanos","alumnos")],
 ["Diagrama de sectores", "<p>El círculo entero son todos los datos. A cada uno le corresponde un ángulo:</p>$$\\text{grados} = h_i \\cdot 360°$$<p>Si 5 de 20 alumnos prefieren rojo:</p>$$\\dfrac{5}{20} = 0,25$$$$0,25 \\cdot 360° = 90°$$<p>La cuarta parte de los datos, un cuarto del círculo.</p><p>Al revés: $90 : 360 = 0,25$, el 25 %.</p>", G.f([["c",0,0,5,{f:0}],["s",0,0,5,0,90,{f:"rojo",c:"rojo"}],["s",0,0,5,90,234,{f:"azul"}],["s",0,0,5,234,360,{f:"verde",c:"verde"}],["t",2,2.2,"25 %"],["t",-2.6,.8,"40 %"],["t",1.2,-2.7,"35 %"]],{alto:280})],
 ["Media, mediana y moda", "<p>Datos: 4, 7, 5, 7, 2.</p><ul><li><b>Media</b>: sumo todos y divido entre cuántos hay.</li></ul>$$\\dfrac{4 + 7 + 5 + 7 + 2}{5} = \\dfrac{25}{5} = 5$$<ul><li><b>Mediana</b>: los ordeno y tomo el del <b>centro</b>.</li></ul>$$2, 4, 5, 7, 7$$<p>Es <b>5</b>. Si hay dos en el centro, la media de los dos.</p><ul><li><b>Moda</b>: el que más se repite. Es <b>7</b>.</li></ul><p class='tc-ojo'>Antes de buscar la mediana hay que ordenar. Un dato muy grande cambia mucho la media y poco la mediana. Si falta un dato: la suma es la media por cuántos hay.</p>"],
 ["Media con tabla", "<p>Multiplico cada dato por su frecuencia, sumo y divido entre el total.</p>" + TABLA([["Hermanos",0,1,2,3],["$f_i$",4,9,5,2]]) + "$$0 \\cdot 4 + 1 \\cdot 9 + 2 \\cdot 5 + 3 \\cdot 2 = 25$$$$\\dfrac{25}{20} = 1,25 \\text{ hermanos}$$<p class='tc-ojo'>Se divide entre 20 alumnos, no entre 4 valores.</p>"]],
 e:[
 ["Leer las barras", "El gráfico muestra los libros que ha leído cada alumno de una clase. ¿Cuántos alumnos hay? ¿Cuál es la moda?", ["Sumo las frecuencias.$$2 + 6 + 8 + 4 = 20$$","La barra más alta es la de 2 libros. La moda es <b>2</b>."], G.bar([["0",2],["1",6],["2",8],["3",4]],2,"libros","alumnos")],
 ["Sectores", "De 40 alumnos, 24 comen en casa y 16 en el comedor. ¿Cuántos grados le tocan a cada grupo en un diagrama de sectores?", ["Casa.$$\\dfrac{24}{40} = 0,6$$$$0,6 \\cdot 360° = 216°$$","Comedor.$$360° - 216° = 144°$$"]],
 ["Media, mediana y moda", "Halla la media, la mediana y la moda:$$6 \\;\\; 3 \\;\\; 8 \\;\\; 3 \\;\\; 5 \\;\\; 5 \\;\\; 9 \\;\\; 3$$", ["Media.$$\\dfrac{6 + 3 + 8 + 3 + 5 + 5 + 9 + 3}{8} = \\dfrac{42}{8} = 5,25$$","Mediana: los ordeno.$$3, 3, 3, 5, 5, 6, 8, 9$$Son 8 datos. En el centro están el cuarto y el quinto: 5 y 5. La mediana es <b>5</b>.","Moda: <b>3</b>, que sale tres veces."]],
 ["Con tabla", "Halla la media de goles por partido." + TABLA([["Goles",0,1,2,3,4],["Partidos",3,4,2,0,1]]), ["$$0 \\cdot 3 + 1 \\cdot 4 + 2 \\cdot 2 + 3 \\cdot 0 + 4 \\cdot 1 = 12$$","Partidos.$$3 + 4 + 2 + 0 + 1 = 10$$","$$12 : 10 = 1,2 \\text{ goles}$$"]]],
 o:[[1],[2],[3],[4]],
 c:[
 ["¿Cuántos alumnos han contestado? ¿Cuántos duermen 8 horas o más?", ["$$3 + 7 + 10 + 5 = 25$$","$$10 + 5 = 15$$"], G.bar([["6",3],["7",7],["8",10],["9",5]],1,"horas de sueño","alumnos")],
 ["Halla la media de estas notas:$$7 \\;\\; 5 \\;\\; 9 \\;\\; 6 \\;\\; 8$$", ["$$\\dfrac{7 + 5 + 9 + 6 + 8}{5} = \\dfrac{35}{5} = 7$$"]],
 ["Halla la mediana y la moda:$$12 \\;\\; 9 \\;\\; 15 \\;\\; 9 \\;\\; 11 \\;\\; 14 \\;\\; 10$$", ["Los ordeno.$$9, 9, 10, 11, 12, 14, 15$$","Mediana: <b>11</b>. Moda: <b>9</b>."]],
 ["Dibuja el diagrama de barras de esta tabla. Halla la moda y la mediana." + TABLA([["Nota",5,6,7,8],["Alumnos",4,6,3,2]]), ["Una barra por nota, con la altura de su frecuencia." + G.bar([["5",4],["6",6],["7",3],["8",2]],1,"nota","alumnos"), "Moda: la barra más alta es la del <b>6</b>.","Mediana: son $4 + 6 + 3 + 2 = 15$ datos. En el centro está el octavo. Los cuatro primeros son 5 y los seis siguientes, 6: la mediana es <b>6</b>."]],
 ["Halla la media." + TABLA([["Edad",12,13,14],["Alumnos",12,6,2]]), ["$$12 \\cdot 12 + 13 \\cdot 6 + 14 \\cdot 2 = 250$$","Hay $12 + 6 + 2 = 20$ alumnos.$$250 : 20 = 12,5 \\text{ años}$$"]],
 ["En cuatro exámenes he sacado 6, 7, 5 y 8. ¿Qué nota necesito en el quinto para tener un 7 de media?", ["Entre los cinco tienen que sumar $5 \\cdot 7 = 35$. Llevo $6 + 7 + 5 + 8 = 26$.","$$35 - 26 = 9$$Necesito un <b>9</b>."]],
 ["Los sueldos de cinco personas son 1 200, 1 300, 1 300, 1 400 y 6 800 €. Halla la media y la mediana. ¿Cuál representa mejor al grupo?", ["Media.$$\\dfrac{1200 + 1300 + 1300 + 1400 + 6800}{5} = \\dfrac{12\\,000}{5} = 2400 \\text{ €}$$","Mediana: <b>1 300 €</b>.","La <b>mediana</b>: a la media la sube mucho un solo sueldo muy alto."]],
 ["En un diagrama de sectores, el sector del fútbol tiene 144° y el resto es de otros deportes. ¿Qué porcentaje elige fútbol?", ["$$\\dfrac{144}{360} = 0,4$$El <b>40 %</b>."]]]},
{t:"Azar y probabilidad", d:"Experimentos aleatorios, sucesos y regla de Laplace.",
 f:[
 ["Experimentos y sucesos", "<ul><li><b>Aleatorio</b>: no se sabe qué va a salir, aunque se repita igual. Lanzar un dado.</li><li><b>Determinista</b>: se sabe el resultado. Medir una mesa.</li></ul><p>El <b>espacio muestral</b> son todos los resultados. Con un dado:</p>$$E = \\{1, 2, 3, 4, 5, 6\\}$$<p>Un <b>suceso</b> es una parte. «Salir par»:</p>$$\\{2, 4, 6\\}$$<ul><li><b>Seguro</b>: ocurre siempre. Salir menos de 7.</li><li><b>Imposible</b>: no ocurre nunca. Salir 9.</li></ul>"],
 ["La regla de Laplace", "<p>Si todos los resultados son <b>igual de probables</b>:</p>$$P = \\dfrac{\\text{casos favorables}}{\\text{casos posibles}}$$<p>Sacar una bola roja de esta urna:</p>$$P(\\text{roja}) = \\dfrac{3}{8} = 0,375$$<p>La probabilidad va de <b>0</b>, imposible, a <b>1</b>, seguro.</p><p class='tc-ojo'>Hay dos colores, pero no es $\\dfrac{1}{2}$: se cuentan las bolas.</p><p>Si no son igual de probables, como al tirar una chincheta, repito el experimento muchas veces y uso la <b>frecuencia relativa</b>.</p>", G.urna([["rojo",3],["azul",5]])]],
 e:[
 ["Sucesos", ...I("Se saca una bola de una caja con bolas del 1 al 10. ¿Seguro, posible o imposible?", [["Sacar un número menor que 11","<b>Seguro</b>."],["Sacar un múltiplo de 4","<b>Posible</b>: 4 u 8."],["Sacar el 0","<b>Imposible</b>."]])],
 ["Laplace con un dado", ...I("Se lanza un dado. Halla la probabilidad de sacar:", [["un 5","$\\dfrac{1}{6}$"],["un número impar","1, 3 y 5: $" + S(3,6) + "$"],["un número mayor que 2","3, 4, 5 y 6: $" + S(4,6) + "$"]])],
 ["Con una baraja", "Se saca una carta de una baraja española de 40 cartas. ¿Qué probabilidad hay de que sea un caballo? ¿Y de que sea de copas?", ["Hay 4 caballos.$$P(\\text{caballo}) = " + S(4,40) + "$$","Hay 10 copas.$$P(\\text{copas}) = " + S(10,40) + "$$"]]],
 o:[[1],[2,3]],
 c:[
 I("¿Aleatorio o determinista?", [["Lanzar una moneda","Aleatorio"],["Soltar una piedra y ver si cae","Determinista"],["Sacar una carta sin mirar","Aleatorio"]]),
 ["Se gira esta ruleta de sectores iguales. ¿Qué probabilidad hay de que salga azul? ¿Y un número par?", ["Azules, 3 de 8.$$P(\\text{azul}) = \\dfrac{3}{8}$$","2, 4, 6 y 8.$$P(\\text{par}) = " + S(4,8) + "$$"], G.ruleta([["1","azul"],["2","rojo"],["3","verde"],["4","azul"],["5","rojo"],["6","azul"],["7","verde"],["8","rojo"]])],
 ["En una bolsa hay 6 caramelos de fresa, 4 de limón y 2 de menta. ¿Qué probabilidad hay de sacar uno de limón?", ["Son $6 + 4 + 2 = 12$.$$P(\\text{limón}) = " + S(4,12) + "$$"]],
 ["Se elige al azar una letra de la palabra MATEMÁTICAS. ¿Qué probabilidad hay de que sea una A, con o sin tilde?", ["Tiene 11 letras y 3 son A.$$P(A) = \\dfrac{3}{11}$$"]],
 ["Se lanzan dos monedas. Escribe todos los resultados y halla la probabilidad de sacar dos caras.", ["$$E = \\{CC, CX, XC, XX\\}$$","$$P(\\text{dos caras}) = \\dfrac{1}{4}$$"]],
 ["Una chincheta se lanza 200 veces y cae 124 con la punta hacia arriba. ¿Qué probabilidad le doy a que caiga así? Da el resultado en porcentaje.", ["No son dos resultados igual de probables: uso la frecuencia relativa.$$\\dfrac{124}{200} = 0,62$$La probabilidad es, aproximadamente, del <b>62 %</b>."]],
 ["En una rifa se han vendido 200 papeletas y yo tengo 5. El único premio se sortea entre las vendidas. ¿Qué probabilidad tengo de ganarlo? ¿Cuántas de las 200 tendría que tener para llegar al 10 %?", ["$$P = " + S(5,200) + "$$","El 10 % de 200.$$200 : 10 = 20$$Tendría que tener <b>20 papeletas</b>."]],
 ["Una urna tiene 4 bolas rojas y 6 azules. Otra tiene 3 rojas y 3 azules. Si quiero sacar roja, ¿qué urna elijo?", ["$$\\dfrac{4}{10} = 0,4 \\qquad \\dfrac{3}{6} = 0,5$$","Elijo la <b>segunda</b>, aunque tiene menos bolas rojas."]]]}
]);
TEMA.num = 11;
})();
