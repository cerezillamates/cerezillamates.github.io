/* 1.º ESO · Proporcionalidad y porcentajes */
(function(){
var I = K.it;
K.tema("1.º ESO", "1eso.html", "Proporcionalidad y porcentajes", "", [
{t:"Razones y proporciones", d:"Comparar dos cantidades y hallar el término que falta.",
 f:[
 ["Razón", "<p>Una <b>razón</b> compara dos cantidades con una división.</p><p>En una clase hay 12 chicas y 18 chicos. La razón entre chicas y chicos:</p>$$\\dfrac{12}{18} = \\dfrac{2}{3}$$<p>Por cada 2 chicas hay 3 chicos.</p><p class='tc-ojo'>El orden importa: la razón entre chicos y chicas es $\\dfrac{3}{2}$.</p>"],
 ["Proporción", "<p>Una <b>proporción</b> es la igualdad de dos razones. Los productos en cruz son iguales.</p>$$\\dfrac{3}{4} = \\dfrac{9}{12}$$$$3 \\cdot 12 = 4 \\cdot 9 = 36$$<p>Si falta un término, multiplico los dos que están en cruz y divido entre el otro:</p>$$\\dfrac{5}{8} = \\dfrac{x}{24}$$$$x = \\dfrac{5 \\cdot 24}{8} = 15$$"]],
 e:[
 ["Razones", ...I("Escribe la razón y simplifícala:", [["15 aciertos de 20 tiros","$\\dfrac{15}{20} = \\dfrac{3}{4}$"],["8 perros y 6 gatos","$\\dfrac{8}{6} = \\dfrac{4}{3}$"],["50 cm y 2 m","En la misma unidad: $\\dfrac{50}{200} = \\dfrac{1}{4}$"]])],
 ["¿Forman proporción?", ...I("¿Es verdad la igualdad?", [["$\\dfrac{4}{6} = \\dfrac{10}{15}$","$4 \\cdot 15 = 60$ y $6 \\cdot 10 = 60$: <b>sí</b>."],["$\\dfrac{3}{5} = \\dfrac{8}{12}$","$3 \\cdot 12 = 36$ y $5 \\cdot 8 = 40$: <b>no</b>."]])],
 ["Hallar x", ...I("Halla $x$:", [["$\\dfrac{x}{6} = \\dfrac{10}{15}$","$x = \\dfrac{6 \\cdot 10}{15} = 4$"],["$\\dfrac{7}{x} = \\dfrac{21}{9}$","$x = \\dfrac{7 \\cdot 9}{21} = 3$"]])]],
 o:[[1],[2,3]],
 c:[
 ["En un equipo hay 6 defensas y 4 delanteros. ¿Cuál es la razón entre defensas y delanteros?", ["$$\\dfrac{6}{4} = \\dfrac{3}{2}$$Hay <b>3 defensas por cada 2 delanteros</b>."]],
 I("¿Es verdad la igualdad?", [["$\\dfrac{2}{7} = \\dfrac{6}{21}$","$2 \\cdot 21 = 42$ y $7 \\cdot 6 = 42$: <b>sí</b>."],["$\\dfrac{5}{9} = \\dfrac{15}{24}$","$5 \\cdot 24 = 120$ y $9 \\cdot 15 = 135$: <b>no</b>."]]),
 I("Halla $x$:", [["$\\dfrac{3}{5} = \\dfrac{x}{20}$","$x = \\dfrac{3 \\cdot 20}{5} = 12$"],["$\\dfrac{8}{x} = \\dfrac{2}{7}$","$x = \\dfrac{8 \\cdot 7}{2} = 28$"]]),
 ["Una mezcla lleva 2 partes de zumo por cada 5 de agua. Si pongo 6 vasos de zumo, ¿cuántos de agua?", ["$$\\dfrac{2}{5} = \\dfrac{6}{x}$$","$$x = \\dfrac{5 \\cdot 6}{2} = 15$$Hay que poner <b>15 vasos</b> de agua."]],
 ["Escribe la razón entre 30 minutos y 2 horas.", ["2 horas son 120 minutos.$$\\dfrac{30}{120} = \\dfrac{1}{4}$$"]],
 ["Forma una proporción con los números 8, 3, 12 y 2.", ["Busco dos productos iguales.$$2 \\cdot 12 = 3 \\cdot 8 = 24$$","Los que se multiplican van en cruz. Por ejemplo:$$\\dfrac{2}{3} = \\dfrac{8}{12}$$"]],
 ["Marta encesta 12 de 16 tiros y Lucía 14 de 20. ¿Quién tiene mejor puntería?", ["$$\\dfrac{12}{16} = 0,75 \\qquad \\dfrac{14}{20} = 0,7$$","Tiene mejor puntería <b>Marta</b>: encesta 75 de cada 100."]],
 ["La razón entre la edad de un hijo y la de su madre es $\\dfrac{2}{7}$. El hijo tiene 12 años. ¿Cuántos tiene la madre?", ["$$\\dfrac{2}{7} = \\dfrac{12}{x}$$","$$x = \\dfrac{7 \\cdot 12}{2} = 42$$La madre tiene <b>42 años</b>."]]]},
{t:"Proporcionalidad directa", d:"Tablas, reducción a la unidad y regla de tres.",
 f:[
 ["Cuándo es directa", "<p>Dos magnitudes son <b>directamente proporcionales</b> si al multiplicar una por un número, la otra queda multiplicada por el <b>mismo</b> número.</p>" + TABLA([["Kilos",1,2,3,6],["Euros",4,8,12,24]]) + "<p>El cociente es siempre el mismo. Es la <b>constante de proporcionalidad</b>:</p>$$\\dfrac{4}{1} = \\dfrac{8}{2} = \\dfrac{12}{3} = \\dfrac{24}{6} = 4$$<p class='tc-ojo'>Que las dos aumenten no basta: la edad y la altura crecen, pero no son proporcionales.</p>"],
 ["Dos formas de resolver", "<p>5 cuadernos cuestan 12 €. ¿Cuánto cuestan 8?</p><p><b>Reducir a la unidad</b>: cuánto cuesta uno.</p>$$12 : 5 = 2,40 \\text{ €}$$$$8 \\cdot 2,40 = 19,20 \\text{ €}$$<p><b>Regla de tres</b>:</p>$$\\dfrac{5}{8} = \\dfrac{12}{x}$$$$x = \\dfrac{8 \\cdot 12}{5} = 19,20 \\text{ €}$$<p><b>Repartir</b> según lo que pone cada uno: hallo lo que toca por cada euro.</p>"],
 ["Escalas y cambio de moneda", "<p>Son proporcionalidad directa.</p><p><b>Escala 1 : 200</b>: 1 cm del plano son 200 cm de verdad.</p><ul><li>Del plano a la realidad, <b>multiplico</b>:</li></ul>$$6 \\cdot 200 = 1200 \\text{ cm} = 12 \\text{ m}$$<ul><li>De la realidad al plano, <b>divido</b>, en centímetros.</li></ul><p><b>Moneda</b>: si 1 € son 1,20 dólares, 50 € son</p>$$50 \\cdot 1,20 = 60 \\text{ dólares}$$<p>Y de dólares a euros, divido entre 1,20.</p>"]],
 e:[
 ["¿Son directas?", ...I("¿Son directamente proporcionales?", [["Los litros de gasolina y lo que pago","<b>Sí</b>: el doble de litros cuesta el doble."],["La edad de una persona y su peso","<b>No</b>."],["El lado de un cuadrado y su perímetro","<b>Sí</b>: el perímetro es siempre 4 veces el lado."]])],
 ["Completar la tabla", "Las magnitudes son directamente proporcionales. Completa la tabla." + TABLA([["Horas",2,5,""],["Euros",18,"",72]]), ["Constante: $18 : 2 = 9$ € por hora.","$$5 \\cdot 9 = 45 \\text{ €}$$","$$72 : 9 = 8 \\text{ horas}$$"]],
 ["Una receta", "Para 4 personas hacen falta 300 g de arroz. ¿Cuánto hace falta para 10?", ["Para una persona.$$300 : 4 = 75 \\text{ g}$$","$$10 \\cdot 75 = 750$$Hacen falta <b>750 g</b> de arroz."]],
 ["Regla de tres", "Un coche recorre 240 km en 3 horas a velocidad constante. ¿Cuánto tarda en recorrer 400 km?", ["$$\\dfrac{240}{400} = \\dfrac{3}{x}$$","$$x = \\dfrac{400 \\cdot 3}{240} = 5$$Tarda <b>5 horas</b>."]],
 ["Un plano", "En un plano a escala 1 : 50, una habitación mide 8 cm de largo. ¿Cuántos metros mide de verdad? Una pared mide 3 m: ¿cuántos centímetros son en el plano?", ["$$8 \\cdot 50 = 400 \\text{ cm} = 4 \\text{ m}$$","La pared, en centímetros: 300.$$300 : 50 = 6 \\text{ cm}$$La habitación mide <b>4 m</b> y la pared son <b>6 cm</b> en el plano."]],
 ["De viaje", "Si 1 € son 0,80 libras, ¿cuántas libras me dan por 70 €? ¿Cuántos euros cuesta una camiseta de 20 libras?", ["$$70 \\cdot 0,80 = 56 \\text{ libras}$$","$$20 : 0,80 = 25 \\text{ €}$$Me dan <b>56 libras</b> y la camiseta cuesta <b>25 €</b>."]]],
 o:[[1,2],[3,4],[5,6]],
 c:[
 I("¿Son directamente proporcionales?", [["El número de entradas y lo que cuestan, sin descuentos","<b>Sí</b>."],["Los obreros de una obra y los días que tardan","<b>No</b>: con más obreros se tarda menos."],["Los kilómetros reales y los centímetros de un mapa","<b>Sí</b>."]]),
 ["Completa la tabla de magnitudes directamente proporcionales." + TABLA([["Botes",3,7,""],["Kilos",6,"",22]]), ["Constante: $6 : 3 = 2$.","$$7 \\cdot 2 = 14 \\qquad 22 : 2 = 11$$"]],
 ["Seis yogures cuestan 2,70 €. ¿Cuánto cuestan 10?", ["$$2,70 : 6 = 0,45 \\text{ €}$$","$$10 \\cdot 0,45 = 4,50$$Cuestan <b>4,50 €</b>."]],
 ["Una máquina hace 150 piezas en 5 minutos. ¿Cuántas hace en 12 minutos?", ["$$150 : 5 = 30 \\text{ piezas por minuto}$$","$$12 \\cdot 30 = 360$$Hace <b>360 piezas</b>."]],
 ["Con 9 litros de pintura se pintan 54 m². ¿Cuántos litros hacen falta para 84 m²?", ["Un litro pinta $54 : 9 = 6$ m².","$$84 : 6 = 14$$Hacen falta <b>14 litros</b>."]],
 ["En un mapa, 4 cm son 10 km. Dos pueblos están a 14 cm en el mapa. ¿A qué distancia están?", ["$$\\dfrac{4}{14} = \\dfrac{10}{x}$$","$$x = \\dfrac{14 \\cdot 10}{4} = 35$$Están a <b>35 km</b>."]],
 ["Para 6 magdalenas hacen falta 150 g de harina y 2 huevos. Tengo 500 g de harina y 6 huevos. ¿Cuántas magdalenas puedo hacer?", ["Harina: cada magdalena lleva $150 : 6 = 25$ g.$$500 : 25 = 20 \\text{ magdalenas}$$","Huevos: 6 son el triple de 2.$$3 \\cdot 6 = 18 \\text{ magdalenas}$$","Puedo hacer <b>18 magdalenas</b>. Para 20 faltan huevos."]],
 ["Tres amigos compran lotería por 20 €: ponen 5 €, 7 € y 8 €. Ganan 300 € y los reparten según lo que puso cada uno. ¿Cuánto le toca a cada uno?", ["Por cada euro puesto.$$300 : 20 = 15 \\text{ €}$$","$$5 \\cdot 15 = 75 \\text{ €}$$$$7 \\cdot 15 = 105 \\text{ €}$$$$8 \\cdot 15 = 120 \\text{ €}$$","Compruebo.$$75 + 105 + 120 = 300$$Les tocan <b>75 €</b>, <b>105 €</b> y <b>120 €</b>."]]]},
{t:"Porcentajes", d:"Qué es un tanto por ciento, descuentos y aumentos.",
 f:[
 ["Qué es un porcentaje", "<p>El 35 % son 35 de cada 100. Es una fracción y un número decimal:</p>$$35 \\, \\% = \\dfrac{35}{100} = 0,35$$<p>Algunos conviene saberlos:</p>" + TABLA([["%","50 %","25 %","75 %","10 %","20 %"],["Fracción","$\\dfrac{1}{2}$","$\\dfrac{1}{4}$","$\\dfrac{3}{4}$","$\\dfrac{1}{10}$","$\\dfrac{1}{5}$"]])],
 ["Calcular el porcentaje de una cantidad", "<p>Multiplico por el número y divido entre 100, o multiplico por el decimal.</p><p>El 15 % de 80:</p>$$\\dfrac{15 \\cdot 80}{100} = 12$$$$0,15 \\cdot 80 = 12$$<p>De cabeza: el 10 % es dividir entre 10. El 5 %, la mitad del 10 %.</p>$$10 \\, \\% \\text{ de } 80 = 8$$$$5 \\, \\% \\text{ de } 80 = 4$$"],
 ["Descuentos y aumentos", "<p>Hallo el porcentaje y lo <b>resto</b> si es un descuento, o lo <b>sumo</b> si es un aumento.</p><p>Una chaqueta de 60 € con el 20 % de descuento:</p>$$0,20 \\cdot 60 = 12 \\text{ €}$$$$60 - 12 = 48 \\text{ €}$$<p>También se paga directamente el $100 - 20 = 80$ %:</p>$$0,80 \\cdot 60 = 48 \\text{ €}$$"],
 ["Qué porcentaje es", "<p>Divido la <b>parte</b> entre el <b>total</b> y multiplico por 100.</p><p>9 alumnos de 30 vienen en autobús:</p>$$\\dfrac{9}{30} = 0,3$$$$0,3 \\cdot 100 = 30$$<p>Es el <b>30 %</b>.</p><p><b>Si sé la parte y el porcentaje</b>, divido. El 30 % son 9 alumnos:</p>$$9 : 0,30 = 30$$<p><b>En una rebaja</b>, divido lo rebajado entre el precio de antes.</p>"]],
 e:[
 ["Fracción, decimal y porcentaje", ...I("Escribe como fracción simplificada y como decimal:", [["$40 \\, \\%$","$\\dfrac{40}{100} = \\dfrac{2}{5} = 0,4$"],["$5 \\, \\%$","$\\dfrac{5}{100} = \\dfrac{1}{20} = 0,05$"]])],
 ["Porcentaje de una cantidad", ...I("Calcula:", [["El $30 \\, \\%$ de 250","$0,30 \\cdot 250 = 75$"],["El $8 \\, \\%$ de 50","$0,08 \\cdot 50 = 4$"],["El $25 \\, \\%$ de 64","Es la cuarta parte: $64 : 4 = 16$"]])],
 ["Descuento y aumento", "Unas zapatillas de 45 € tienen un 10 % de descuento. Un abono de 45 € sube un 10 %. ¿Cuánto cuesta cada uno?", ["El 10 % de 45.$$45 : 10 = 4,50 \\text{ €}$$","Zapatillas.$$45 - 4,50 = 40,50 \\text{ €}$$","Abono.$$45 + 4,50 = 49,50 \\text{ €}$$Las zapatillas cuestan <b>40,50 €</b> y el abono, <b>49,50 €</b>."]],
 ["Qué porcentaje es", "De 40 preguntas he acertado 34. ¿Qué porcentaje es?", ["$$\\dfrac{34}{40} = 0,85$$$$0,85 \\cdot 100 = 85$$He acertado el <b>85 %</b>."]]],
 o:[[1],[2],[3],[4]],
 c:[
 I("Calcula de cabeza:", [["El $50 \\, \\%$ de 48","La mitad: $24$"],["El $10 \\, \\%$ de 230","$230 : 10 = 23$"],["El $75 \\, \\%$ de 40","Tres cuartas partes: $40 : 4 = 10$ y $10 \\cdot 3 = 30$"]]),
 I("Calcula:", [["El $12 \\, \\%$ de 300","$0,12 \\cdot 300 = 36$"],["El $3 \\, \\%$ de 700","$0,03 \\cdot 700 = 21$"],["El $60 \\, \\%$ de 45","$0,6 \\cdot 45 = 27$"]]),
 ["Un videojuego de 50 € está rebajado un 30 %. ¿Cuánto cuesta?", ["$$0,30 \\cdot 50 = 15 \\text{ €}$$","$$50 - 15 = 35$$Cuesta <b>35 €</b>."]],
 ["En una clase de 25 alumnos, 4 llevan gafas. ¿Qué porcentaje es?", ["$$\\dfrac{4}{25} = 0,16$$Llevan gafas el <b>16 %</b>."]],
 ["El precio de una bicicleta es 180 € sin IVA. El IVA es el 21 %. ¿Cuánto se paga?", ["$$0,21 \\cdot 180 = 37,80 \\text{ €}$$","$$180 + 37,80 = 217,80$$Se pagan <b>217,80 €</b>."]],
 ["De los 600 alumnos de un instituto, el 45 % son chicos. ¿Cuántas chicas hay?", ["Chicas: el $100 - 45 = 55$ %.","$$0,55 \\cdot 600 = 330$$Hay <b>330 chicas</b>."]],
 ["Una camisa costaba 40 € y ahora cuesta 34 €. ¿Qué porcentaje la han rebajado?", ["$$40 - 34 = 6 \\text{ €}$$","Sobre el precio de antes.$$\\dfrac{6}{40} = 0,15$$La han rebajado un <b>15 %</b>."]],
 ["El 20 % de los socios de un club son 36 personas. ¿Cuántos socios tiene?", ["El 20 % es la quinta parte.$$36 \\cdot 5 = 180$$Tiene <b>180 socios</b>."]]]}
]);
TEMA.num = 6;
})();
