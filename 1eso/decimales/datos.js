/* 1.º ESO · Números decimales */
(function(){
var I = K.it;
/* la escalera de unidades: siete peldaños de km a mm, con las flechas de bajar y subir */
var ESC = [["l", [0,1,2,3,4,5,6].reduce((L,i)=>L.concat([[i,-.6*i],[i+1,-.6*i]]), []).concat([[7,-4.4]])]].concat("km hm dam m dm cm mm".split(" ").map((u,i)=>["t", i+.5, .32-.6*i, u, {z:19, c:i===3?"rojo":"azul"}]),
 [["l",[[3.4,.3],[6.4,-1.5]],{c:"verde"}],["l",[[6,-1.5],[6.4,-1.5],[6.25,-1.1]],{c:"verde"}],["t",5.6,-.2,"· 10",{c:"verde",z:22}],
  ["l",[[3.6,-4],[.6,-2.2]],{c:"rojo"}],["l",[[1,-2.2],[.6,-2.2],[.75,-2.6]],{c:"rojo"}],["t",1.4,-3.5,": 10",{c:"rojo",z:22}]]);
K.tema("1.º ESO", "1eso.html", "Números decimales", "", [
{t:"Leer, ordenar y redondear", d:"Décimas, centésimas y milésimas, orden y aproximaciones.",
 f:[
 ["Las cifras decimales", "<p>A la derecha de la coma están las <b>décimas</b>, las <b>centésimas</b> y las <b>milésimas</b>. Cada unidad son 10 de la siguiente.</p>" + TABLA([["","Decenas","Unidades","Décimas","Centésimas","Milésimas"],["24,508",2,4,5,0,8]]) + "<p>Se lee: 24 unidades y 508 milésimas.</p>$$\\dfrac{7}{10} = 0,7 \\qquad \\dfrac{7}{100} = 0,07 \\qquad \\dfrac{7}{1000} = 0,007$$<p class='tc-ojo'>Añadir ceros al final no cambia el número: $2,5 = 2,50$. Entre la coma y las cifras, sí: $2,5 \\neq 2,05$.</p>"],
 ["Ordenar", "<p>Comparo la parte entera. Si es igual, las décimas; después, las centésimas...</p><p>Ayuda escribir el <b>mismo número de decimales</b>:</p>$$3,4 \\qquad 3,18$$$$3,40 > 3,18$$<p class='tc-ojo'>Tener más cifras no es ser mayor: $0,125$ es menor que $0,3$.</p>", G.f([["l",[[0,0],[10,0]]]].concat(Array.from({length:11},(_,i)=>["l",[[i,-.25],[i,.25]]]),[["t",0,-.8,"3"],["t",10,-.8,"4"],["o",4,0,"3,4",0,-24],["o",1.8,0,"3,18",0,-24]]))],
 ["Redondear y truncar", "<p><b>Truncar</b>: quito las cifras que sobran y dejo las demás igual.</p><p><b>Redondear</b>: miro la primera cifra que quito.</p><ul><li>0, 1, 2, 3 o 4: dejo la anterior igual.</li><li>5, 6, 7, 8 o 9: sumo 1 a la anterior.</li></ul><p>$\\approx$ se lee «aproximadamente igual».</p>" + TABLA([["4,738","Truncar","Redondear"],["A las décimas","4,7","4,7"],["A las centésimas","4,73","4,74"]])]],
 e:[
 ["Leer y escribir", ...I("Escribe con cifras:", [["Seis unidades y 4 décimas","$6,4$"],["Quince unidades y 27 milésimas","$15,027$: las milésimas ocupan tres lugares."],["Nueve centésimas","$0,09$"]])],
 ["Ordenar", "Ordena de menor a mayor:$$2,3 \\qquad 2,08 \\qquad 2,35 \\qquad 1,9$$", ["Escribo todos con dos decimales.$$2,30 \\qquad 2,08 \\qquad 2,35 \\qquad 1,90$$","$$1,9 < 2,08 < 2,3 < 2,35$$"]],
 ["Redondear", ...I("Redondea:", [["$7,264$ a las décimas","La primera que quito es 6: $7,264 \\approx 7,3$"],["$0,8349$ a las centésimas","La primera que quito es 4: $0,8349 \\approx 0,83$"],["$19,51$ a las unidades","La primera que quito es 5: $19,51 \\approx 20$"]])],
 ["Truncar", ...I("Trunca:", [["$7,264$ a las décimas","Quito el 6 y el 4: $7,2$"],["$0,8379$ a las centésimas","Quito el 7 y el 9: $0,83$"],["$19,51$ a las unidades","Quito los decimales: $19$"]])],
 ["¿Redondear o truncar?", "Tengo 10 € y cada cuaderno cuesta 1,30 €. La calculadora dice que $10 : 1,30 = 7,6923...$ ¿Cuántos cuadernos puedo comprar? ¿He redondeado o he truncado?", ["Con 8 cuadernos no me llega:$$8 \\cdot 1,30 = 10,40 \\text{ €}$$","Puedo comprar <b>7 cuadernos</b>. He truncado: 7,6923 redondeado a las unidades es 8."]]],
 o:[[1],[2],[3,4,5]],
 c:[
 I("¿Qué valor tiene la cifra 5?", [["$1,05$","5 centésimas"],["$5,2$","5 unidades"],["$0,305$","5 milésimas"]]),
 I("Escribe en forma decimal:", [["$\\dfrac{3}{10}$","$0,3$"],["$\\dfrac{45}{100}$","$0,45$"],["$\\dfrac{8}{1000}$","$0,008$"]]),
 I("Escribe $<$, $>$ o $=$:", [["$1,4 \\;\\square\\; 1,40$","$1,4 = 1,40$"],["$3,09 \\;\\square\\; 3,1$","$3,09 < 3,10$"],["$0,55 \\;\\square\\; 0,505$","$0,550 > 0,505$"]]),
 I("Trunca y redondea a las centésimas:", [["$2,718$","Truncado: $2,71$. Redondeado: $2,72$"],["$0,9041$","Truncado: $0,90$. Redondeado: $0,90$"],["$6,125$","Truncado: $6,12$. Redondeado: $6,13$"]]),
 ["¿Qué números señalan los puntos A, B y C?", ["Entre el 2 y el 3 hay 10 partes: cada una es una décima.","A está en la tercera: $2,3$. C está en la novena: $2,9$.","B está a mitad de camino entre 2,7 y 2,8: $2,75$."], G.f([["l",[[0,0],[10,0]]]].concat(Array.from({length:11},(_,i)=>["l",[[i,-.3],[i,.3]]]),[["t",0,-1.1,"2"],["t",10,-1.1,"3"],["o",3,0,"A",0,-28],["o",7.5,0,"B",0,-28],["o",9,0,"C",0,-28]]),{mx:24})],
 ["Escribe tres números que estén entre 4,2 y 4,3.", ["Escribo $4,20$ y $4,30$. Entre los dos están, por ejemplo:$$4,21 \\qquad 4,25 \\qquad 4,28$$Hay infinitos."]],
 ["En una carrera, Ana tarda 12,4 s, Eva 12,38 s y Lola 12,45 s. ¿En qué orden llegan?", ["$$12,38 < 12,40 < 12,45$$Primero Eva, después Ana y después Lola."]],
 ["Una cuenta de 25 € se reparte entre 3 personas. La calculadora dice 8,3333333. ¿Cuánto paga cada una, redondeado a los céntimos? ¿Se llega a los 25 €?", ["Los céntimos son centésimas.$$8,3333333 \\approx 8,33 \\text{ €}$$","$$3 \\cdot 8,33 = 24,99 \\text{ €}$$Falta 1 céntimo."]]]},
{t:"Operaciones con decimales", d:"Sumar, restar, multiplicar y dividir, y la unidad seguida de ceros.",
 f:[
 ["Sumar y restar", "<p>Coloco las <b>comas en columna</b> y completo con ceros.</p>$$\\begin{array}{r} 15,30 \\\\ -\\;4,75 \\\\ \\hline 10,55 \\end{array}$$<p class='tc-ojo'>$8 - 2,6$ es $8,0 - 2,6 = 5,4$. No es 6,6.</p>"],
 ["Multiplicar", "<p>Multiplico sin mirar las comas y separo tantos decimales como tengan <b>entre los dos</b> factores.</p>$$2,4 \\cdot 0,15$$$$24 \\cdot 15 = 360$$<p>Uno tiene 1 decimal y el otro 2: separo 3.</p>$$2,4 \\cdot 0,15 = 0,360 = 0,36$$<p class='tc-ojo'>Si multiplico un número positivo por otro entre 0 y 1, el resultado es más pequeño que el primero.</p>"],
 ["Dividir", "<p>Si el divisor tiene decimales, multiplico los dos por 10, 100... hasta que el <b>divisor</b> sea entero. El cociente no cambia.</p>$$7,5 : 0,25$$$$750 : 25 = 30$$<p>Si se divide un decimal entre un entero, pongo la coma en el cociente al bajar la primera cifra decimal:</p>$$9,6 : 4 = 2,4$$<p>Si sobra, añado un cero y sigo:</p>$$9 : 4 = 2,25$$"],
 ["Por 10, 100, 1 000…", "<ul><li><b>Multiplicar</b>: la coma se mueve a la derecha tantos lugares como ceros.</li><li><b>Dividir</b>: a la izquierda.</li></ul>$$3,45 \\cdot 100 = 345$$$$3,45 : 10 = 0,345$$<p>Multiplicar por 0,1 es dividir entre 10.</p>$$52 \\cdot 0,1 = 5,2$$"]],
 e:[
 ["Sumar y restar", ...I("Calcula:", [["$4,7 + 12,56$","$4,70 + 12,56 = 17,26$"],["$20 - 3,85$","$20,00 - 3,85 = 16,15$"],["$6,2 - 1,05 + 0,4$","$6,2 - 1,05 = 5,15$ y $5,15 + 0,4 = 5,55$"]])],
 ["Multiplicar", ...I("Calcula:", [["$3,2 \\cdot 1,5$","$32 \\cdot 15 = 480$. Separo 2 decimales: $4,8$"],["$0,6 \\cdot 0,04$","$6 \\cdot 4 = 24$. Separo 3 decimales: $0,024$"],["$12 \\cdot 0,25$","$12 \\cdot 25 = 300$. Separo 2 decimales: $3$"]])],
 ["Dividir", ...I("Calcula:", [["$8,4 : 6$","$8,4 : 6 = 1,4$"],["$3 : 0,5$","$30 : 5 = 6$"],["$1,44 : 1,2$","$14,4 : 12 = 1,2$"]])],
 ["Unidad seguida de ceros", ...I("Calcula:", [["$0,073 \\cdot 1000$","$73$"],["$15,8 : 100$","$0,158$"],["$6,4 \\cdot 0,01$","$6,4 : 100 = 0,064$"]])]],
 o:[[1],[2],[3],[4]],
 c:[
 I("Calcula:", [["$5,6 + 0,75$","$5,60 + 0,75 = 6,35$"],["$9 - 4,3$","$9,0 - 4,3 = 4,7$"],["$10,2 - 7,85$","$10,20 - 7,85 = 2,35$"]]),
 I("Calcula:", [["$2,5 \\cdot 4$","$10$"],["$0,3 \\cdot 0,7$","$0,21$"],["$1,2 \\cdot 3,5$","$12 \\cdot 35 = 420$, así que $4,2$"]]),
 I("Calcula:", [["$7 : 4$","Saco decimales: $7,00 : 4 = 1,75$"],["$6 : 0,2$","$60 : 2 = 30$"],["$4,5 : 0,15$","$450 : 15 = 30$"]]),
 I("Calcula de cabeza:", [["$2,07 \\cdot 100$","$207$"],["$34 : 1000$","$0,034$"],["$80 \\cdot 0,1$","$8$"]]),
 ["Calcula respetando el orden de las operaciones:$$7,5 - 2 \\cdot 1,4$$", ["Primero la multiplicación.$$= 7,5 - 2,8$$","$$= 4,7$$"]],
 ["Calcula:$$(3,1 + 0,9) \\cdot 0,5$$", ["Primero el paréntesis.$$= 4 \\cdot 0,5$$","$$= 2$$"]],
 ["Sabiendo que $37 \\cdot 24 = 888$, di sin hacer la cuenta cuánto es $3,7 \\cdot 2,4$ y cuánto es $0,37 \\cdot 24$.", ["Separo 2 decimales en los dos casos.$$3,7 \\cdot 2,4 = 8,88$$$$0,37 \\cdot 24 = 8,88$$"]],
 ["Un alumno escribe $0,2 \\cdot 0,3 = 0,6$. ¿Dónde está el error?", ["Ha separado 1 decimal y son 2, uno de cada factor.$$0,2 \\cdot 0,3 = 0,06$$"]]]},
{t:"Problemas con decimales", d:"Compras, medidas y cambios de unidad.",
 f:[
 ["Cambiar de unidad", "<p>En las unidades de <b>longitud</b>, <b>masa</b> y <b>capacidad</b>, cada una es 10 veces la siguiente.</p>$$\\text{km} \\quad \\text{hm} \\quad \\text{dam} \\quad \\text{m} \\quad \\text{dm} \\quad \\text{cm} \\quad \\text{mm}$$<ul><li>Hacia la <b>derecha</b>, a una unidad menor: multiplico por 10 en cada paso.</li><li>Hacia la <b>izquierda</b>: divido entre 10.</li></ul>$$2,5 \\text{ km} = 2500 \\text{ m}$$$$35 \\text{ cm} = 0,35 \\text{ m}$$"],
 ["Precio por unidad", "<ul><li>Del precio de 1 al de varios: <b>multiplico</b>.</li><li>Del precio de varios al de 1: <b>divido</b>.</li></ul><p>1 kg de naranjas cuesta 1,60 €. Cuánto cuestan 2,5 kg:</p>$$2,5 \\cdot 1,60 = 4 \\text{ €}$$<p>3 cuadernos cuestan 7,35 €. Cuánto cuesta uno:</p>$$7,35 : 3 = 2,45 \\text{ €}$$<p class='tc-ojo'>Antes de operar, todas las medidas en la misma unidad.</p>"]],
 e:[
 ["Unidades", ...I("Completa:", [["$1,8$ m en cm","$1,8 \\cdot 100 = 180$ cm"],["$450$ g en kg","$450 : 1000 = 0,45$ kg"],["$0,75$ L en mL","$0,75 \\cdot 1000 = 750$ mL"]])],
 ["Distinta unidad", "De una tabla de 2 m se cortan 3 trozos de 45 cm. ¿Cuántos metros quedan?", ["Paso a metros: 45 cm son 0,45 m.$$3 \\cdot 0,45 = 1,35 \\text{ m}$$","$$2 - 1,35 = 0,65 \\text{ m}$$Quedan <b>0,65 m</b>."]],
 ["Compra", "Compro 1,5 kg de tomates a 2,40 €/kg y 2 barras de pan a 0,95 €. Pago con 10 €. ¿Cuánto me devuelven?", ["$$1,5 \\cdot 2,40 = 3,60 \\text{ €}$$$$2 \\cdot 0,95 = 1,90 \\text{ €}$$","$$3,60 + 1,90 = 5,50 \\text{ €}$$","$$10 - 5,50 = 4,50 \\text{ €}$$Me devuelven <b>4,50 €</b>."]],
 ["Cuál sale mejor", "Un paquete de arroz de 0,5 kg cuesta 0,80 € y uno de 2 kg cuesta 2,90 €. ¿Cuál sale más barato el kilo?", ["$$0,80 : 0,5 = 1,60 \\text{ €/kg}$$","$$2,90 : 2 = 1,45 \\text{ €/kg}$$Sale mejor el de <b>2 kg</b>."]]],
 o:[[1,2],[3,4]],
 c:[
 ["Un bote de pintura de 4 L cuesta 37 €. ¿Cuánto cuesta el litro?", ["$$37 : 4 = 9,25 \\text{ €}$$El litro cuesta <b>9,25 €</b>."]],
 ["¿Cuántos vasos de 0,2 L se llenan con una botella de 1,5 L? ¿Sobra algo?", ["$$1,5 : 0,2 = 15 : 2 = 7,5$$Se llenan <b>7</b> vasos.","$$7 \\cdot 0,2 = 1,4 \\text{ L}$$Sobran 0,1 L."]],
 ["Un atleta da 12 vueltas a una pista de 0,4 km. ¿Cuántos metros corre?", ["$$12 \\cdot 0,4 = 4,8 \\text{ km} = 4800 \\text{ m}$$Corre <b>4800 m</b>."]],
 ["Tengo 20 €. Compro 3 bolígrafos de 1,25 € y un libro de 11,90 €. ¿Cuánto me queda?", ["$$3 \\cdot 1,25 = 3,75 \\text{ €}$$$$3,75 + 11,90 = 15,65 \\text{ €}$$","$$20 - 15,65 = 4,35 \\text{ €}$$Me quedan <b>4,35 €</b>."]],
 ["Llevo 20 € y quiero comprar tres cosas de 6,95 €, 4,10 € y 8,90 €. ¿Me llega? Estima redondeando a euros y compruébalo con la suma exacta.", ["$$7 + 4 + 9 = 20 \\text{ €}$$Está muy justo: hay que hacer la suma exacta.","$$6,95 + 4,10 + 8,90 = 19,95 \\text{ €}$$Sí me llega, y sobran <b>5 céntimos</b>."]],
 ["Un coche gasta 5,6 L de gasolina cada 100 km. ¿Cuánto gasta en 250 km?", ["En 1 km gasta $5,6 : 100 = 0,056$ L.","$$250 \\cdot 0,056 = 14 \\text{ L}$$Gasta <b>14 L</b>."]],
 ["Una caja con 24 latas iguales pesa 9,2 kg. La caja vacía pesa 0,8 kg. ¿Cuántos gramos pesa cada lata?", ["$$9,2 - 0,8 = 8,4 \\text{ kg} = 8400 \\text{ g}$$","$$8400 : 24 = 350 \\text{ g}$$Cada lata pesa <b>350 g</b>."]],
 ["Una entrada cuesta 7,50 €. Un bono de 10 entradas cuesta 62 €. ¿Cuánto se ahorra en cada entrada con el bono?", ["$$62 : 10 = 6,20 \\text{ €}$$","$$7,50 - 6,20 = 1,30 \\text{ €}$$En cada entrada se ahorra <b>1,30 €</b>."]]]},
{t:"Longitud, masa y capacidad", d:"La escalera de unidades y las medidas en forma compleja.",
 f:[
 ["La escalera de unidades", "<p>Las unidades principales son el <b>metro</b>, el <b>gramo</b> y el <b>litro</b>.</p>" + TABLA([["Longitud","km","hm","dam","m","dm","cm","mm"],["Masa","kg","hg","dag","g","dg","cg","mg"],["Capacidad","kL","hL","daL","L","dL","cL","mL"]]) + "<p>Cada una es <b>10 veces</b> la siguiente. Cuento los escalones: de hm a m bajo 2 y de cm a m subo 2.</p>$$3,4 \\text{ hm} = 3,4 \\cdot 100 = 340 \\text{ m}$$$$75 \\text{ cm} = 75 : 100 = 0,75 \\text{ m}$$<p>Para masas grandes, la <b>tonelada</b>: $1 \\text{ t} = 1000 \\text{ kg}$.</p>", G.f(ESC, {alto:270, mx:42, alt:"Escalera de unidades de kilómetro a milímetro: al bajar un escalón se multiplica por 10 y al subirlo se divide entre 10"})],
 ["Forma compleja e incompleja", "<ul><li><b>Compleja</b>: con varias unidades, 3 km 8 hm 5 m.</li><li><b>Incompleja</b>: con una sola, 3805 m.</li></ul><p>De compleja a incompleja, paso todo a la misma unidad y sumo:</p>$$3000 + 800 + 5 = 3805 \\text{ m}$$<p>De incompleja a compleja, cada cifra va con su unidad. En 4,25 kg el 4 son kg, el 2 hg y el 5 dag:</p>$$4,25 \\text{ kg} = 4 \\text{ kg } 2 \\text{ hg } 5 \\text{ dag}$$<p class='tc-ojo'>La cifra de las unidades va con la unidad que está escrita. Si una cifra es 0, esa unidad no se escribe.</p>"],
 ["Operar con medidas", "<p>Para sumar, restar o comparar, todas las medidas en la <b>misma unidad</b>.</p>$$2 \\text{ kg} - 350 \\text{ g}$$$$2000 - 350 = 1650 \\text{ g}$$<p>Si están en forma compleja, las paso primero a incompleja. El triple de 2 m 4 dm:</p>$$3 \\cdot 2,4 = 7,2 \\text{ m} = 7 \\text{ m } 2 \\text{ dm}$$"]],
 e:[
 ["Cambiar de unidad", ...I("Completa:", [["$5,2$ dam en cm","Bajo 3 escalones: $5,2 \\cdot 1000 = 5200$ cm"],["$380$ mg en g","Subo 3 escalones: $380 : 1000 = 0,38$ g"],["$0,6$ hL en L","Bajo 2 escalones: $0,6 \\cdot 100 = 60$ L"]])],
 ["A una sola unidad", ...I("Pasa a la unidad que se pide:", [["$2$ km $4$ dam $7$ m, en metros","$2000 + 40 + 7 = 2047$ m"],["$6$ L $3$ dL $8$ mL, en litros","$6 + 0,3 + 0,008 = 6,308$ L"]])],
 ["A forma compleja", ...I("Escribe en forma compleja:", [["$27,45$ m","El 7 son metros: $2$ dam $7$ m $4$ dm $5$ cm"],["$3062$ g","El 2 son gramos: $3$ kg $6$ dag $2$ g"]])],
 ["Operar", "Un rollo tiene 1 hm de cable. Se gastan 3 dam 5 m 5 dm. ¿Cuántos metros quedan?", ["Paso todo a metros.$$1 \\text{ hm} = 100 \\text{ m}$$$$30 + 5 + 0,5 = 35,5 \\text{ m}$$","$$100 - 35,5 = 64,5 \\text{ m}$$Quedan 64,5 m de cable."]]],
 o:[[1],[2,3],[4]],
 c:[
 I("Cambia de unidad:", [["$4,7$ km a m","$4,7 \\cdot 1000 = 4700$ m"],["$36$ cm a m","$36 : 100 = 0,36$ m"],["$0,08$ hm a dm","$0,08 \\cdot 1000 = 80$ dm"]]),
 I("Cambia de unidad:", [["$2,5$ t a kg","$2,5 \\cdot 1000 = 2500$ kg"],["$940$ g a kg","$940 : 1000 = 0,94$ kg"],["$33$ cL a L","$33 : 100 = 0,33$ L"]]),
 I("Pasa a metros:", [["$5$ hm $2$ dam $6$ dm","$500 + 20 + 0,6 = 520,6$ m"],["$3$ m $9$ cm","$3 + 0,09 = 3,09$ m"]]),
 I("Escribe en forma compleja:", [["$1,37$ kg","$1$ kg $3$ hg $7$ dag"],["$508$ cL","$5$ L $8$ cL"]]),
 ["Ordena de menor a mayor:$$0,3 \\text{ km} \\qquad 2,9 \\text{ hm} \\qquad 31 \\text{ dam}$$", ["Los paso a metros: 300 m, 290 m y 310 m.$$2,9 \\text{ hm} < 0,3 \\text{ km} < 31 \\text{ dam}$$"]],
 ["Un jarabe se toma en dosis de 5 mL. ¿Cuántas dosis hay en un frasco de 0,2 L?", ["$$0,2 \\cdot 1000 = 200 \\text{ mL}$$","$$200 : 5 = 40$$Hay 40 dosis."]],
 ["Un camión puede cargar 3,5 t. Lleva 120 sacos de 25 kg. ¿Cuántos kilos más puede cargar?", ["$$120 \\cdot 25 = 3000 \\text{ kg}$$","$$3,5 \\text{ t} = 3500 \\text{ kg}$$$$3500 - 3000 = 500 \\text{ kg}$$Puede cargar 500 kg más."]],
 ["Una garrafa tiene 4 L 6 dL 5 cL de aceite. ¿Cuánto aceite hay en 8 garrafas iguales? Escribe el resultado en forma compleja.", ["$$4 + 0,6 + 0,05 = 4,65 \\text{ L}$$","$$8 \\cdot 4,65 = 37,2 \\text{ L}$$Hay 3 daL 7 L 2 dL."]]]}
]);
TEMA.num = 4;
})();
