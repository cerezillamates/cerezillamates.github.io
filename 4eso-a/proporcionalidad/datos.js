/* 4.º ESO A · Proporcionalidad y finanzas */
(function(){
var R = String.raw, I = K.it, F = K.fl, C = K.co, A = K.ra, O = K.ob, n = L.n;
/* regla de tres: a → b, c → x ; dir o inversa */
function m(v){ return n(v).replace(/^(\d+)(\d{3})$/, function(t, x, y){ return t.length > 4 ? x + "\\," + y : t; }); }
function r3(a, b, c, inv, u){ var x = inv ? a * b / c : b * c / a; return (inv ? "$$\\dfrac{" + m(c) + "}{" + m(a) + "} = \\dfrac{" + m(b) + "}{x}$$" : "$$\\dfrac{" + m(a) + "}{" + m(c) + "} = \\dfrac{" + m(b) + "}{x}$$") + "$$x = \\dfrac{" + (inv ? m(a) + " \\cdot " + m(b) : m(b) + " \\cdot " + m(c)) + "}{" + m(inv ? c : a) + "} " + (Math.abs(x - +x.toFixed(2)) < 1e-9 ? "=" : "\\approx") + " " + m(+x.toFixed(2)) + (u ? " \\text{ " + u + "}" : "") + "$$"; }
K.tema("4.º ESO A", "4eso-a.html", "Proporcionalidad y finanzas", "Directa, inversa, repartos, porcentajes e interés.", [
{t:"Directa e inversa", d:"Regla de tres simple y compuesta.",
 tp:[
 ["Simple directa", F(["Al doble, el doble", "Coloco los datos", "Igualo las fracciones", "Despejo"]) + C(["Así", R`4 kg cuestan 10 €. ¿Y 6 kg?` + TABLA([["kg","€"],["4","10"],["6","$x$"]]) + r3(4,10,6,0,"€")], ["Constante", R`El cociente siempre es igual:$$\dfrac{10}{4} = 2,5 \text{ €/kg}$$$$y = 2,5 \cdot x$$`]) + O("Las dos magnitudes tienen que estar en las mismas unidades."), 0,
  [["Un viaje", "Un coche gasta 26 litros de gasolina en 400 km. ¿Cuánto gasta en 650 km?", ["Más kilómetros, más gasolina: <b>directa</b>." + TABLA([["km","litros"],["400","26"],["650","$x$"]]), r3(400,26,650,0,"litros") + "Gasta <b>42,25 litros</b>."]]]],
 ["Simple inversa", F(["Al doble, la mitad", "Coloco los datos", "Doy la vuelta a la primera fracción", "Despejo"]) + C(["Así", "3 grifos tardan 8 horas. ¿Y 4?" + TABLA([["Grifos","Horas"],["3","8"],["4","$x$"]]) + r3(3,8,4,1,"horas")], ["Constante", R`El producto siempre es igual:$$3 \cdot 8 = 24$$$$y = \dfrac{24}{x}$$`]) + O("Mira si el resultado tiene sentido: más grifos, menos tiempo."), 0,
  [["A más velocidad, menos tiempo", "A 90 km/h se tarda 4 horas en un viaje. ¿Cuánto se tarda a 120 km/h?", ["Más velocidad, menos tiempo: <b>inversa</b>." + TABLA([["km/h","horas"],["90","4"],["120","$x$"]]), r3(90,4,120,1,"horas") + "Se tarda <b>3 horas</b>."]]]],
 ["Compuesta", F(["Cada magnitud con la de la $x$", "¿Directa o inversa?", "Las inversas, al revés", "Multiplico"]) + C(["El ejemplo", "5 obreros hacen 60 m de valla en 4 días. ¿Cuántos días tardan 8 obreros en 120 m?" + TABLA([["Obreros","Metros","Días"],["5","60","4"],["8","120","$x$"],["<b>I</b>","<b>D</b>",""]])], ["", R`Más obreros, menos días: inversa.<br>Más metros, más días: directa.$$\dfrac{4}{x} = \dfrac{8}{5} \cdot \dfrac{60}{120}$$$$x = \dfrac{4 \cdot 5 \cdot 120}{8 \cdot 60} = 5 \text{ días}$$`]) + O("Al mirar una magnitud, las demás se quedan igual."), 0,
  [["Una granja", "Con 120 kg de pienso comen 10 vacas durante 6 días. ¿Cuántos días comerán 15 vacas con 240 kg?", [TABLA([["Pienso","Vacas","Días"],["120","10","6"],["240","15","$x$"]]), "Más pienso, más días: <b>directa</b>. Más vacas, menos días: <b>inversa</b>.", R`$$\dfrac{6}{x} = \dfrac{120}{240} \cdot \dfrac{15}{10}$$`, R`$$x = \dfrac{6 \cdot 240 \cdot 10}{120 \cdot 15} = 8$$Tienen para <b>8 días</b>.`]]]]],
 ojo:{ojo:["No todo es proporcional: la edad y la altura, por ejemplo, no lo son."], truco:["En la inversa puedes multiplicar en horizontal: $3 \\cdot 8 = 4 \\cdot x$."]},
 c:[
 I("¿Directa, inversa o ninguna?", [["Kilos de fruta y precio","<b>Directa</b>"],["Pintores y tiempo que tardan","<b>Inversa</b>"],["Edad y peso de una persona","<b>Ninguna</b>"]]),
 ["Una impresora hace 45 hojas en 3 minutos. ¿Cuántas hace en 8 minutos?", ["Directa." + r3(3,45,8,0,"hojas") + "Hace <b>120 hojas</b>."]],
 ["6 pintores tardan 10 días en pintar un edificio. ¿Cuánto tardarían 4?", ["Inversa." + r3(6,10,4,1,"días") + "Tardarían <b>15 días</b>."]],
 ["En un plano, 5 cm son 8 m de verdad. ¿Cuántos metros son 12 cm?", ["Directa." + r3(5,8,12,0,"m") + "Son <b>19,2 m</b> de verdad."]],
 ["Un depósito se llena en 30 minutos con un grifo de 12 litros por minuto. ¿Cuánto tarda con uno de 20 litros por minuto?", ["Inversa." + r3(12,30,20,1,"min") + "Tarda <b>18 minutos</b>."]],
 ["La tabla es de proporcionalidad inversa. Complétala:" + TABLA([["$x$","2","5","?"],["$y$","30","?","4"]]), [R`$$2 \cdot 30 = 60$$`, R`$$60 : 5 = 12 \qquad 60 : 4 = 15$$`]],
 ["3 máquinas fabrican 900 tornillos en 5 horas. ¿Cuántos fabrican 4 máquinas en 6 horas?", ["Más máquinas, más tornillos. Más horas, más tornillos. Las dos, directas.", R`$$\dfrac{900}{x} = \dfrac{3}{4} \cdot \dfrac{5}{6}$$$$x = \dfrac{900 \cdot 4 \cdot 6}{3 \cdot 5} = 1440$$Fabrican <b>1440 tornillos</b>.`]],
 ["8 personas trabajando 6 horas al día recogen una cosecha en 15 días. ¿Cuántos días tardarían 10 personas trabajando 9 horas al día?", ["Más personas, menos días. Más horas, menos días. Las dos, inversas.", R`$$\dfrac{15}{x} = \dfrac{10}{8} \cdot \dfrac{9}{6}$$$$x = \dfrac{15 \cdot 8 \cdot 6}{10 \cdot 9} = 8$$Tardarían <b>8 días</b>.`]]]},
{t:"Repartos proporcionales", d:"Repartir según lo que pone cada uno.",
 tp:[
 ["Reparto directo", F(["Sumo las partes", "Total entre la suma: lo que toca a cada parte", "Multiplico por las partes de cada uno"]) + C(["Así", R`Reparto 600 € entre 2, 3 y 5:$$2 + 3 + 5 = 10$$$$600 : 10 = 60$$`], ["", R`$$2 \cdot 60 = 120$$$$3 \cdot 60 = 180$$$$5 \cdot 60 = 300$$`]) + O("Al que más pone, más le toca. Comprueba que suman el total."), 0,
  [["Un premio", "Tres amigas compran un décimo de lotería. Ponen 6 €, 8 € y 6 €, y ganan 50 000 €. ¿Cuánto le toca a cada una?", [R`$$6 + 8 + 6 = 20$$`, R`Por cada euro:$$50\,000 : 20 = 2500$$`, R`$$6 \cdot 2500 = 15\,000$$$$8 \cdot 2500 = 20\,000$$`, "Les tocan <b>15 000 €, 20 000 € y 15 000 €</b>. Suman 50 000."]]]],
 ["Reparto inverso", F(["Doy la vuelta a cada número", "Mismo denominador", "Reparto directo con los numeradores"]) + C(["Así", R`Reparto 130 de forma inversa a 2, 3 y 4:$$\dfrac{1}{2} \quad \dfrac{1}{3} \quad \dfrac{1}{4}$$$$\dfrac{6}{12} \quad \dfrac{4}{12} \quad \dfrac{3}{12}$$`], ["", R`Reparto directo a 6, 4 y 3:$$130 : 13 = 10$$$$60 \quad 40 \quad 30$$`]) + O("Al que tiene más, le toca menos: a más faltas, menos premio."), 0,
  [["Según las faltas", "Una empresa reparte 1100 € entre tres empleados de forma inversamente proporcional a sus días de ausencia: 1, 2 y 3. ¿Cuánto recibe cada uno?", [R`$$\dfrac{1}{1} \quad \dfrac{1}{2} \quad \dfrac{1}{3}$$Con denominador 6:$$\dfrac{6}{6} \quad \dfrac{3}{6} \quad \dfrac{2}{6}$$`, R`Directo a 6, 3 y 2:$$6 + 3 + 2 = 11$$$$1100 : 11 = 100$$`, "Reciben <b>600 €, 300 € y 200 €</b>."]]]]],
 ojo:{ojo:["No se reparte a partes iguales: se divide entre la <b>suma de las partes</b>, no entre las personas."], truco:["Simplifica las partes antes: repartir entre 20, 30 y 50 es igual que entre 2, 3 y 5."]},
 c:[
 ["Reparte 350 € de forma directamente proporcional a 3 y 4.", [R`$$350 : 7 = 50$$$$3 \cdot 50 = 150 \qquad 4 \cdot 50 = 200$$`]],
 ["Reparte 720 de forma directamente proporcional a 1, 2 y 6.", [R`$$720 : 9 = 80$$$$80 \qquad 160 \qquad 480$$`]],
 ["Tres socios ponen 12 000 €, 18 000 € y 30 000 € en un negocio y ganan 15 000 €. ¿Cuánto le toca a cada uno?", ["Simplifico: 12, 18 y 30 son 2, 3 y 5.", R`$$15\,000 : 10 = 1500$$`, "Les tocan <b>3000 €, 4500 € y 7500 €</b>."]],
 ["Dos pisos pagan juntos 90 € de agua. En uno viven 4 personas y en el otro, 2. ¿Cuánto debe pagar cada uno?", [R`$$90 : 6 = 15$$$$4 \cdot 15 = 60 \qquad 2 \cdot 15 = 30$$Deben pagar <b>60 € y 30 €</b>.`]],
 ["Reparte 70 de forma inversamente proporcional a 2 y 5.", [R`$$\dfrac{1}{2} = \dfrac{5}{10} \qquad \dfrac{1}{5} = \dfrac{2}{10}$$`, R`$$70 : 7 = 10$$$$50 \qquad 20$$`]],
 ["Una abuela reparte 260 € entre sus nietos de 4, 6 y 8 años de forma inversamente proporcional a su edad. ¿Cuánto da a cada uno?", [R`Con denominador 24:$$\dfrac{6}{24} \quad \dfrac{4}{24} \quad \dfrac{3}{24}$$`, R`$$260 : 13 = 20$$`, "Les da <b>120 €, 80 € y 60 €</b>."]],
 ["Una receta para 700 g de masa lleva harina, agua y aceite en proporción 4 : 2 : 1. ¿Cuántos gramos lleva de cada cosa?", [R`$$700 : 7 = 100$$`, "Lleva <b>400 g de harina, 200 g de agua y 100 g de aceite</b>."]],
 ["En un reparto directamente proporcional a 3, 5 y 7, al segundo le tocan 200 €. ¿Cuánto se reparte en total?", [R`Cada parte:$$200 : 5 = 40$$`, R`$$(3 + 5 + 7) \cdot 40 = 600$$Se reparten <b>600 €</b>.`]]]},
{t:"Porcentajes", d:"Con el índice de variación.",
 tp:[
 ["Subir y bajar", F(["¿Sube o baja?", "Índice de variación", "Multiplico"], "$C_F = I_V \\cdot C_I$") + C(["Sube un 15 %", R`$$I_V = 1 + 0,15 = 1,15$$80 € suben un 15 %:$$80 \cdot 1,15 = 92 \text{ €}$$`], ["Baja un 15 %", R`$$I_V = 1 - 0,15 = 0,85$$80 € bajan un 15 %:$$80 \cdot 0,85 = 68 \text{ €}$$`]) + O("Un 4 % es $0,04$, no $0,4$."), 0,
  [["Con IVA y descuento", "<ol><li>a) Una lavadora cuesta 420 € sin IVA (21 %). ¿Cuánto se paga?</li><li>b) Unas zapatillas de 75 € tienen un 20 % de descuento. ¿Cuánto cuestan?</li></ol>", [R`a) $$420 \cdot 1,21 = 508,2$$Se pagan <b>508,20 €</b>.`, R`b) $$75 \cdot 0,8 = 60$$Cuestan <b>60 €</b>.`]]]],
 ["Hallar lo que falta", A(["El tanto por ciento", R`parte entre total, por 100$$\dfrac{18}{120} \cdot 100 = 15 \%$$`, "a"], ["La cantidad inicial", R`divido entre el índice$$C_I = \dfrac{C_F}{I_V}$$`, "v"]) + C(["¿Cuánto era antes?", R`Rebajado un 20 % cuesta 36 €:$$\dfrac{36}{0,8} = 45 \text{ €}$$`], ["¿Qué % ha cambiado?", R`De 50 € a 62 €:$$\dfrac{62}{50} = 1,24$$Ha subido un 24 %.`]) + O("Para volver atrás se divide: sumar el 20 % a 36 € no da 45 €."), 0,
  [["Precio antes de la rebaja", "Un abrigo rebajado un 35 % cuesta 78 €. ¿Cuánto costaba?", [R`$$I_V = 1 - 0,35 = 0,65$$`, R`$$C_I = \dfrac{78}{0,65} = 120$$Costaba <b>120 €</b>.`]],
   ["Qué tanto por ciento", "Un pueblo ha pasado de 2500 a 2350 habitantes. ¿Qué tanto por ciento ha bajado?", [R`$$\dfrac{2350}{2500} = 0,94$$`, R`$$1 - 0,94 = 0,06$$Ha bajado un <b>6 %</b>.`]]]],
 ["Porcentajes encadenados", F(["Un índice por cada cambio", "Los multiplico", "Miro cuánto cambia en total"]) + C(["Así", R`Sube un 10 % y luego baja un 20 %:$$1,1 \cdot 0,8 = 0,88$$En total, baja un <b>12 %</b>.`], ["Con cantidad", R`50 € con esos cambios:$$50 \cdot 0,88 = 44 \text{ €}$$`]) + O("Los porcentajes no se suman ni se restan."), 0,
  [["Rebajas sobre rebajas", "Una tienda rebaja un 30 % un móvil de 400 € y, la última semana, un 10 % más sobre el precio rebajado. ¿Cuánto cuesta? ¿Qué descuento hay en total?", [R`$$0,7 \cdot 0,9 = 0,63$$`, R`$$400 \cdot 0,63 = 252$$Cuesta <b>252 €</b>.`, R`$$1 - 0,63 = 0,37$$El descuento total es del <b>37 %</b>, no del 40 %.`]]]]],
 ojo:{ojo:["Bajar un 50 % y subir un 50 % no deja igual: $0,5 \\cdot 1,5 = 0,75$."], truco:["Índice mayor que 1, sube; menor que 1, baja."]},
 c:[
 I("Escribe el índice de variación:", [["Sube un 8 %","$1,08$"],["Baja un 45 %","$0,55$"],["Sube un 2,5 %","$1,025$"]]),
 ["Un sueldo de 1300 € sube un 3 %. ¿De cuánto es ahora?", [R`$$1300 \cdot 1,03 = 1339$$Ahora es de <b>1339 €</b>.`]],
 ["De 30 estudiantes, 21 han aprobado. ¿Qué tanto por ciento es?", [R`$$\dfrac{21}{30} \cdot 100 = 70$$Es el <b>70 %</b>.`]],
 ["Una factura con el IVA del 10 % es de 88 €. ¿Cuánto es sin IVA?", [R`$$\dfrac{88}{1,1} = 80$$Sin IVA son <b>80 €</b>.`]],
 ["Una chaqueta de 60 € cuesta ahora 45 €. ¿Qué descuento tiene?", [R`$$\dfrac{45}{60} = 0,75$$Tiene un <b>25 %</b> de descuento.`]],
 ["El precio de la luz sube un 20 % y al mes siguiente, un 5 %. ¿Cuánto ha subido en total?", [R`$$1,2 \cdot 1,05 = 1,26$$Ha subido un <b>26 %</b>.`]],
 ["Una tele de 500 € se rebaja un 20 % y después se le suma el IVA del 21 %. ¿Cuánto se paga?", [R`$$500 \cdot 0,8 \cdot 1,21 = 484$$Se pagan <b>484 €</b>.`]],
 ["En un instituto hay 480 estudiantes. El 55 % son chicas y, de ellas, el 25 % juega al fútbol. ¿Cuántas chicas juegan al fútbol?", [R`$$480 \cdot 0,55 = 264$$$$264 \cdot 0,25 = 66$$Juegan al fútbol <b>66 chicas</b>.`]]]},
{t:"Interés simple y compuesto", d:"Lo que gana o cuesta el dinero.",
 tp:[
 ["Interés simple", F(["Interés de un año: % del capital", "Por el tiempo en años"], "$I = C \\cdot r \\cdot t$") + C(["Así", R`2000 € al 3 % durante 4 años. $r = 0,03$:$$I = 2000 \cdot 0,03 \cdot 4 = 240 \text{ €}$$Capital final: 2240 €.`], ["Si no son años", TABLA([["Meses","entre 12"],["Días","entre 360"]]) + R`6 meses:$$2000 \cdot 0,03 \cdot \dfrac{6}{12} = 30 \text{ €}$$`]) + O("Cada año se gana lo mismo."), 0,
  [["Con meses", "¿Cuánto hay que devolver si se piden 1500 € al 8 % anual de interés simple durante 9 meses?", [R`$$I = 1500 \cdot 0,08 \cdot \dfrac{9}{12} = 90 \text{ €}$$`, R`$$1500 + 90 = 1590$$Hay que devolver <b>1590 €</b>.`]]]],
 ["Interés compuesto", F(["Cada año, el mismo índice", "Tantas veces como años"], "$C_F = C \\cdot (1 + r)^t$") + C(["Año a año", TABLA([["Año","2000 € al 3 %"],["1",R`$2000 \cdot 1,03 = 2060$`],["2",R`$2060 \cdot 1,03 = 2121,8$`],["3",R`$2121,8 \cdot 1,03 \approx 2185,45$`]])], ["De una vez", R`$$2000 \cdot 1,03^3 \approx 2185,45 \text{ €}$$Los intereses también producen intereses.`]) + O("Si algo pierde valor, el índice es menor que 1."), 0,
  [["Comparar", "Se depositan 5000 € durante 6 años. ¿Qué es mejor, un 4 % de interés simple o un 3,5 % compuesto?", [R`Simple:$$5000 + 5000 \cdot 0,04 \cdot 6 = 6200 \text{ €}$$`, R`Compuesto:$$5000 \cdot 1,035^6 \approx 6146,28 \text{ €}$$`, "En 6 años es mejor <b>el simple al 4 %</b>, por poco. Con más años ganaría el compuesto."]]]],
 ["Compras y préstamos", F(["Sumo todo lo que se paga", "Le resto el precio al contado", "Lo que sobra son los intereses"]) + C(["A plazos", R`Un móvil de 600 € o 12 cuotas de 55 €:$$12 \cdot 55 = 660$$$$660 - 600 = 60 \text{ €}$$Un 10 % más.`], ["Antes de firmar", "<ul><li><b>TAE</b>: lo que cuesta de verdad al año, con las comisiones.</li><li>Entre dos préstamos iguales, mejor la TAE más baja.</li><li>En un ahorro, mejor la más alta.</li></ul>"]) + O("Una cuota pequeña durante muchos meses puede salir más cara."), 0,
  [["¿Qué préstamo conviene?", "Para una moto de 3000 €, un banco ofrece 24 cuotas de 137 € y otro, 36 cuotas de 97 €. ¿Cuánto se paga de intereses en cada uno?", [R`Primero:$$24 \cdot 137 = 3288 \text{ €}$$$$3288 - 3000 = 288 \text{ €}$$`, R`Segundo:$$36 \cdot 97 = 3492 \text{ €}$$$$3492 - 3000 = 492 \text{ €}$$`, "El segundo tiene la cuota más baja, pero se pagan <b>204 € más</b>."]]]]],
 ojo:{ojo:["El 3 % es $0,03$ y el índice, $1,03$."], truco:["En la calculadora: 1.03, tecla ^ o xʸ, y los años."]},
 c:[
 ["¿Qué intereses dan 800 € al 5 % de interés simple en 2 años?", [R`$$800 \cdot 0,05 \cdot 2 = 80$$Dan <b>80 €</b>.`]],
 ["¿Qué intereses dan 3600 € al 2 % de interés simple en 5 meses?", [R`$$3600 \cdot 0,02 \cdot \dfrac{5}{12} = 30$$Dan <b>30 €</b>.`]],
 ["¿Cuánto son 1000 € al 4 % de interés compuesto a los 2 años?", [R`$$1000 \cdot 1,04^2 = 1081,6$$Son <b>1081,60 €</b>.`]],
 ["Un coche de 16 000 € pierde un 20 % de su valor cada año. ¿Cuánto vale a los 3 años?", [R`$$16\,000 \cdot 0,8^3 = 8192$$Vale <b>8192 €</b>.`]],
 ["Quiero tener 5408 € dentro de 2 años. ¿Cuánto dinero tengo que poner hoy al 4 % de interés compuesto?", [R`$$C \cdot 1,04^2 = 5408$$$$C = \dfrac{5408}{1,0816} = 5000$$Tengo que poner <b>5000 €</b>.`]],
 ["Un ordenador de 720 € se paga en 18 cuotas de 44 €. ¿Cuánto se paga de más?", [R`$$18 \cdot 44 = 792$$$$792 - 720 = 72$$Se pagan <b>72 €</b> de más.`]],
 ["Un capital de 2500 € ha dado 300 € de interés simple en 4 años. ¿A qué interés estaba?", [R`Cada año:$$300 : 4 = 75 \text{ €}$$`, R`$$\dfrac{75}{2500} = 0,03$$Estaba al <b>3 %</b>.`]],
 ["Lucía ahorra 1200 € y los pone al 3 % compuesto. ¿Cuántos años tarda en pasar de 1300 €? Prueba año a año.", [TABLA([["Año","€"],["1","1236"],["2","1273,08"],["3","1311,27"]]), "Tarda <b>3 años</b>."]]]}
]);
})();
window.TEMA.num = 3;
