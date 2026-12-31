/* Recuperación de 2.º ESO · 1.ª prueba. Relación de actividades resuelta */
(function(){
var R = String.raw, C = REL.C, E = REL.E, T = REL.T;
var L = function(){ return [].slice.call(arguments).map(function(s){ return [K.ltex(s), C(s)]; }); };   // cuentas con su paso a paso
var prop = function(a, b, c){ return [R`$\dfrac{${a[0]}}{${a[1]}} = \dfrac{${b[0]}}{${b[1]}}$`, c]; };
REL.pon({bloques:[
{t:"Números enteros", e:[
 {n:1, en:"Quita paréntesis y después opera:", th:"enteros/1", a:[
  [R`$1 - (7 - 2 - 10) - (3 - 8)$`, E(R`&1 - 7 + 2 + 10 - 3 + 8`, R`&= 21 - 10`, R`&= 11`)],
  [R`$(8 - 4 - 3) - (5 - 8)$`, E(R`&8 - 4 - 3 - 5 + 8`, R`&= 16 - 12`, R`&= 4`)],
  [R`$(3 - 5) - (1 - 4) + (2 - 8)$`, E(R`&3 - 5 - 1 + 4 + 2 - 8`, R`&= 9 - 14`, R`&= -5`)]]},
 {n:2, en:"Calcula operando primero los paréntesis:", th:"enteros/1", c:2, a:[
  [R`$(2 - 6) + (3 + 5 - 10) - (12 - 8 + 2)$`, E(R`&(-4) + (-2) - 6`, R`&= -4 - 2 - 6`, R`&= -12`)],
  [R`$20 + 30 - (50 - 60 + 20) - (20 - 80)$`, E(R`&20 + 30 - 10 - (-60)`, R`&= 20 + 30 - 10 + 60`, R`&= 100`)]]},
 {n:3, en:"Calcula:", th:"enteros/1", a:[
  [R`$4 - [(6 - 10) - (3 - 8)]$`, E(R`&4 - [-4 - (-5)]`, R`&= 4 - [-4 + 5]`, R`&= 4 - 1`, R`&= 3`)],
  [R`$-8 - [6 - (-2 - 5) + (5 - 10)]$`, E(R`&-8 - [6 - (-7) + (-5)]`, R`&= -8 - [6 + 7 - 5]`, R`&= -8 - 8`, R`&= -16`)],
  [R`$-2 - [-5 - (8 - 10 + 20) - 10]$`, E(R`&-2 - [-5 - 18 - 10]`, R`&= -2 - (-33)`, R`&= -2 + 33`, R`&= 31`)]]},
 {n:4, en:"Calcula:", th:"enteros/2", a:[
  [R`$(-5) \cdot (-4)$`, "Signos iguales, positivo." + E(R`(-5) \cdot (-4) &= 20`)],
  [R`$8 : (-4)$`, "Signos distintos, negativo." + E(R`8 : (-4) &= -2`)],
  [R`$-1 \cdot (-1) \cdot (-1) \cdot 2 \cdot (-3)$`, "Cuatro negativos, par: positivo." + E(R`&1 \cdot 1 \cdot 1 \cdot 2 \cdot 3`, R`&= 6`)],
  [R`$-8 : (-2) \cdot (-5)$`, "De izquierda a derecha." + E(R`&4 \cdot (-5)`, R`&= -20`)],
  [R`$6 \cdot 4 - 5 \cdot 2 - 4 \cdot 3$`, E(R`&24 - 10 - 12`, R`&= 2`)],
  [R`$5 \cdot (-6) - 4 \cdot (-3) + 5 \cdot (-2)$`, E(R`&-30 + 12 - 10`, R`&= -28`)],
  [R`$12 - [8 - (6 - 3) - 4 \cdot 3] : 7$`, E(R`&12 - [8 - 3 - 12] : 7`, R`&= 12 - (-7) : 7`, R`&= 12 + 1`, R`&= 13`)],
  [R`$3 + 36 : 9 - 50 : [12 + (17 - 4)]$`, E(R`&3 + 36 : 9 - 50 : [12 + 13]`, R`&= 3 + 36 : 9 - 50 : 25`, R`&= 3 + 4 - 2`, R`&= 5`)],
  [R`$8 - (-6 + 4) - 2 \cdot [3 \cdot (-5 + 7) : (-2)]$`, E(R`&8 - (-2) - 2 \cdot [3 \cdot 2 : (-2)]`, R`&= 8 + 2 - 2 \cdot (-3)`, R`&= 8 + 2 + 6`, R`&= 16`)]]},
 {n:5, en:"Expresa como una única potencia:", th:"potencias/2", c:2, a:[
  [R`$(-5)^4 \cdot (-5) \cdot (-5)^6$`, "Misma base: sumo los exponentes." + E(R`&(-5)^{4 + 1 + 6}`, R`&= (-5)^{11}`)],
  [R`$(-10)^7 : (-10)^5$`, "Misma base: resto los exponentes." + E(R`&(-10)^{7 - 5}`, R`&= (-10)^2`, R`&= 10^2`)],
  [R`$\left(3^4\right)^5$`, "Potencia de una potencia: multiplico los exponentes." + E(R`&3^{4 \cdot 5}`, R`&= 3^{20}`)],
  [R`$2^4 \cdot 5^4$`, "Mismo exponente: multiplico las bases." + E(R`&(2 \cdot 5)^4`, R`&= 10^4`)]]},
 {n:6, en:"Calcula:", th:["potencias/1","potencias/4"], c:4, sc:3, a:[
  [R`$2^3$`, R`$2 \cdot 2 \cdot 2 = 8$`],
  [R`$(-3)^2$`, R`$(-3) \cdot (-3) = 9$`],
  [R`$(-3)^3$`, R`$(-3) \cdot (-3) \cdot (-3) = -27$`],
  [R`$-3^2$`, R`Sin paréntesis, el menos no se eleva.<br>$-3 \cdot 3 = -9$`],
  [R`$8^0$`, R`$8^0 = 1$`],
  [R`$-8^0$`, R`Sin paréntesis: $-1$`],
  [R`$(-8)^0$`, R`$(-8)^0 = 1$`],
  [R`$3^2 \cdot (-5) + 2^3 - (-1)^{10} \cdot (-2)^4 - (-4) : (-2)^2$`, E(R`&9 \cdot (-5) + 8 - 1 \cdot 16 - (-4) : 4`, R`&= -45 + 8 - 16 + 1`, R`&= -52`)]]},
 {n:7, en:"Calcula, si existe:", th:"potencias/4", c:4, sc:2, a:[
  [R`$\sqrt{8^2}$`, R`$\sqrt{64} = 8$`],
  [R`$\sqrt{-8^2}$`, R`$\sqrt{-64}$ no existe: ningún número al cuadrado da negativo.`],
  [R`$\sqrt{(-8)^2}$`, R`$\sqrt{64} = 8$`],
  [R`$\sqrt{2^6}$`, R`$\sqrt{64} = 8$`]]},
 {n:8, en:"Calcula el MCD y el mcm:", th:"divisibilidad/2", sc:2, a:[
  ["12 y 30", K.ambos(12,30).join("<br>")], ["20, 35 y 80", K.ambos(20,35,80).join("<br>")], ["250, 800 y 1500", K.ambos(250,800,1500).join("<br>")]]},
 {n:9, en:"Deseamos partir dos cuerdas de 20 m y de 30 m en trozos iguales, lo más grandes posible y sin desperdiciar nada. ¿Cuánto medirá cada trozo?", th:"divisibilidad/3",
  s:"El trozo tiene que dividir a 20 y a 30, y ser lo más grande posible: es el <b>MCD</b>." + E(R`20 &= 2^2 \cdot 5`, R`30 &= 2 \cdot 3 \cdot 5`, R`\text{MCD}(20, 30) &= 2 \cdot 5 = 10`) + "<p class='r-res'>Cada trozo medirá 10 m.</p>"},
 {n:10, en:"El mayor de los tres hijos de una familia visita a sus padres cada 12 días, el mediano cada 20 días y el menor cada 5 días. El día 3 de marzo estaba la familia reunida. ¿Qué día volverán a reunirse los tres?", th:"divisibilidad/3",
  s:"Los días tienen que ser múltiplo de 12, de 20 y de 5, y los menos posibles: es el <b>mcm</b>." + E(R`12 &= 2^2 \cdot 3`, R`20 &= 2^2 \cdot 5`, R`\text{mcm}(12, 20, 5) &= 2^2 \cdot 3 \cdot 5 = 60`) + "Desde el 3 de marzo hasta el 31 van 28 días y abril tiene 30: son 58. Faltan 2, que caen en mayo.<p class='r-res'>Volverán a reunirse el 2 de mayo.</p>"}]},
{t:"Números decimales", e:[
 {n:1, en:"Escribe con cifras:", th:"1eso:decimales/1", c:1, a:[
  ["doce unidades y nueve milésimas", R`$12,009$`],
  ["ciento doce diezmilésimas", R`Las diezmilésimas son la cuarta cifra decimal: $0,0112$`],
  ["3 unidades de millón + 2 decenas de millar + 3 unidades + 1 décima + 2 cienmilésimas", R`$3\,020\,003,10002$`]]},
 {n:2, en:"Pasa:", th:"1eso:decimales/1", a:[
  ["4 unidades a diezmilésimas", R`$4 \cdot 10\,000 = 40\,000$ diezmilésimas`],
  ["3 décimas a milésimas", R`$3 \cdot 100 = 300$ milésimas`],
  ["32 decenas a millonésimas", R`32 decenas son 320 unidades.<br>$320 \cdot 1\,000\,000 = 320\,000\,000$ millonésimas`]]},
 {n:3, en:"Redondea a las centésimas:", th:"1eso:decimales/1", c:5, sc:1, p:"Miro la cifra de las milésimas: si es 5 o más, la centésima sube uno.", a:[
  [R`$43,567$`, R`$43,57$ (la milésima es 7)`], [R`$0,00876$`, R`$0,01$ (la milésima es 8)`], [R`$34,7823$`, R`$34,78$ (la milésima es 2)`], [R`$9,566$`, R`$9,57$ (la milésima es 6)`], [R`$100,234$`, R`$100,23$ (la milésima es 4)`]]},
 {n:4, en:R`Ordena de mayor a menor los siguientes números: $4,6$; $4$; $4,594$; $4,05879$; $4,3999$; $4,5896$`, th:"1eso:decimales/1",
  s:R`Todos tienen 4 unidades: comparo las décimas y, si empatan, las centésimas.$$4,6 > 4,594 > 4,5896 > 4,3999 > 4,05879 > 4$$`},
 {n:5, en:"Calcula:", th:"1eso:decimales/2", a:[
  [R`$908 + 234,6 + 2,567$`, R`$1145,167$`], [R`$345,6 - 23,789$`, R`$321,811$`], [R`$32,5 \cdot 0,09$`, R`$2,925$`],
  [R`$45,6 + 23 - 23,67$`, E(R`&68,6 - 23,67`, R`&= 44,93`)],
  [R`$(3,2 - 5,1) \cdot 0,5$`, E(R`&-1,9 \cdot 0,5`, R`&= -0,95`)],
  [R`$0,08 : 0,2 - 0,0005$`, E(R`&0,4 - 0,0005`, R`&= 0,3995`)],
  [R`$4,3 - 0,2 \cdot (0,7 + 1,2 - 0,5)$`, E(R`&4,3 - 0,2 \cdot 1,4`, R`&= 4,3 - 0,28`, R`&= 4,02`)],
  [R`$6 - (8 - 2,6 \cdot 5 - 6)$`, E(R`&6 - (8 - 13 - 6)`, R`&= 6 - (-11)`, R`&= 17`)]]},
 {n:6, en:"Redondea el resultado de estas divisiones a las décimas:", th:"1eso:decimales/2", c:4, sc:2, a:[
  [R`$42 : 36$`, R`$1,16\ldots \approx 1,2$`], [R`$34,5 : 1,86$`, R`$18,54\ldots \approx 18,5$`], [R`$56 : 678$`, R`$0,08\ldots \approx 0,1$`], [R`$4567,2 : 45,89$`, R`$99,52\ldots \approx 99,5$`]]},
 {n:7, en:"Calcula las siguientes raíces con una cifra decimal:", th:"potencias/4", c:4, sc:2, p:"Busco el mayor número con una cifra decimal que, al cuadrado, no se pasa.", a:[
  [R`$\sqrt{3,5}$`, R`$1,8^2 = 3,24$ y $1,9^2 = 3,61$, que se pasa. Es $1,8$`],
  [R`$\sqrt{0,64}$`, R`$0,8^2 = 0,64$. Es $0,8$, exacta.`],
  [R`$\sqrt{67,6}$`, R`$8,2^2 = 67,24$ y $8,3^2 = 68,89$, que se pasa. Es $8,2$`],
  [R`$\sqrt{465}$`, R`$21,5^2 = 462,25$ y $21,6^2 = 466,56$, que se pasa. Es $21,5$`]]},
 {n:8, en:"Pasa a forma compleja:", th:"1eso:decimales/3", a:[
  [R`$586$ s`, "Divido entre 60: el cociente son los minutos y el resto, los segundos." + E(R`586 &= 60 \cdot 9 + 46`) + "<b>9 min 46 s</b>"],
  [R`$6,86$ h`, "Paso la parte decimal a minutos y la que quede, a segundos." + E(R`0,86 \cdot 60 &= 51,6 \text{ min}`, R`0,6 \cdot 60 &= 36 \text{ s}`) + "<b>6 h 51 min 36 s</b>"],
  [R`$1,5$ min`, E(R`0,5 \cdot 60 &= 30 \text{ s}`) + "<b>1 min 30 s</b>"]]},
 {n:9, en:"¿Cuántos segundos son 2 días 8 horas 20 minutos 40 segundos?", th:"1eso:decimales/3",
  s:"Un día tiene 86 400 s, una hora 3600 s y un minuto 60 s." + E(R`2 \cdot 86\,400 &= 172\,800`, R`8 \cdot 3600 &= 28\,800`, R`20 \cdot 60 &= 1200`) + E(R`172\,800 + 28\,800 + 1200 + 40 &= 202\,840`) + "<p class='r-res'>Son 202 840 segundos.</p>"},
 {n:10, en:"¿Cuántos días, horas, minutos y segundos son 340 250 segundos?", th:"1eso:decimales/3",
  s:"Divido entre 60, otra vez entre 60 y después entre 24. Los restos son los segundos, los minutos y las horas." + E(R`340\,250 &= 60 \cdot 5670 + 50`, R`5670 &= 60 \cdot 94 + 30`, R`94 &= 24 \cdot 3 + 22`) + "<p class='r-res'>Son 3 días 22 horas 30 minutos 50 segundos.</p>"},
 {n:11, en:R`Un kilo y doscientos gramos de patatas vale $1,08$ €. ¿Cuánto cuesta un kilo?`, th:"1eso:decimales/3",
  s:R`Son $1,2$ kg.$$1,08 : 1,2 = 0,9$$<p class='r-res'>Un kilo cuesta 0,90 €.</p>`},
 {n:12, en:R`Compro 200 botellas de vino a $1,50$ € la botella y pago por el transporte 13 €. Si regalo 10 botellas, ¿a cómo he de vender el resto para ganar en cada botella 1 €?`, th:"1eso:decimales/3",
  s:"Lo que me gasto:" + E(R`200 \cdot 1,50 + 13 &= 313`) + "Vendo 190 botellas y en cada una quiero ganar 1 €. Tengo que recaudar:" + E(R`313 + 190 &= 503`) + E(R`503 : 190 &\approx 2,65`) + "<p class='r-res'>He de vender cada botella a 2,65 €.</p>"},
 {n:13, en:"En una etapa ciclista se dio la salida a las 8 h 20 min y el primero de los corredores llegó a las 13 h 14 min 12 s. ¿Qué tiempo tardó dicho ciclista en la etapa?", th:"1eso:decimales/3",
  s:"No puedo quitar 20 minutos a 14: paso una hora a 60 minutos.<br>13 h 14 min 12 s = 12 h 74 min 12 s" + E(R`12 - 8 &= 4 \text{ h}`, R`74 - 20 &= 54 \text{ min}`) + "<p class='r-res'>El ciclista tardó 4 h 54 min 12 s.</p>"}]},
{t:"Fracciones", e:[
 {n:1, en:"Calcula:", th:"fracciones/3", a:[
  [R`$\dfrac{2}{5}$ de 100 €`, E(R`100 : 5 &= 20`, R`20 \cdot 2 &= 40`) + "<b>40 €</b>"],
  [R`$\dfrac{1}{4}$ de 20 litros`, E(R`20 : 4 &= 5`) + "<b>5 litros</b>"],
  [R`$\dfrac{8}{5}$ de 1200`, E(R`1200 : 5 &= 240`, R`240 \cdot 8 &= 1920`)]]},
 {n:2, en:"¿Qué fracción de kilo son?", th:"fracciones/1", c:4, p:"Un kilo son 1000 gramos.", a:[
  ["200 g", R`$\dfrac{200}{1000} = \dfrac{1}{5}$`], ["350 g", R`$\dfrac{350}{1000} = \dfrac{7}{20}$`], ["750 g", R`$\dfrac{750}{1000} = \dfrac{3}{4}$`], ["1500 g", R`$\dfrac{1500}{1000} = \dfrac{3}{2}$`]]},
 {n:3, en:"Halla la expresión decimal de las siguientes fracciones:", th:"3eso:fracciones/3", c:4, p:"Divido el numerador entre el denominador.", a:[
  [R`$\dfrac{1}{5}$`, R`$0,2$<br>Exacto`], [R`$\dfrac{5}{6}$`, R`$0,8\overgroup{3}$<br>Periódico mixto`], [R`$\dfrac{1}{7}$`, R`$0,\overgroup{142857}$<br>Periódico puro`], [R`$\dfrac{2}{9}$`, R`$0,\overgroup{2}$<br>Periódico puro`]]},
 {n:4, en:"Escribe en forma de fracción:", th:"3eso:fracciones/3", c:5, sc:2, a:[
  [R`$4$`, R`$\dfrac{4}{1}$`],
  [R`$2,75$`, "Exacto: sin la coma, entre un 1 y tantos ceros como decimales." + E(R`\dfrac{275}{100} &= \dfrac{11}{4}`)],
  [R`$3,\overgroup{28}$`, "Periódico puro: resto la parte entera y pongo tantos nueves como cifras tiene el periodo." + E(R`\dfrac{328 - 3}{99} &= \dfrac{325}{99}`)],
  [R`$0,02\overgroup{5}$`, "Periódico mixto: un nueve por cada cifra del periodo y un cero por cada decimal que no se repite." + E(R`\dfrac{25 - 2}{900} &= \dfrac{23}{900}`)],
  [R`$5,0\overgroup{2}$`, E(R`\dfrac{502 - 50}{90} &= \dfrac{452}{90} = \dfrac{226}{45}`)]]},
 {n:5, en:"Simplifica hasta la fracción irreducible:", th:"fracciones/1", c:4, p:"Divido el numerador y el denominador entre su MCD.", a:[
  [R`$\dfrac{40}{50}$`, R`Entre 10: $\dfrac{4}{5}$`], [R`$\dfrac{2500}{625}$`, R`Entre 625: $\dfrac{4}{1} = 4$`], [R`$\dfrac{126}{99}$`, R`Entre 9: $\dfrac{14}{11}$`], [R`$\dfrac{3500}{7000}$`, R`Entre 3500: $\dfrac{1}{2}$`]]},
 {n:6, en:R`Reduce las siguientes fracciones a común denominador y ordénalas de menor a mayor: $\dfrac{1}{2}$, $\dfrac{2}{5}$, $\dfrac{3}{4}$, $\dfrac{1}{6}$, $\dfrac{1}{9}$, $\dfrac{6}{5}$`, th:"fracciones/1",
  s:R`$$\text{mcm}(2, 5, 4, 6, 9) = 2^2 \cdot 3^2 \cdot 5 = 180$$En el mismo orden:$$\dfrac{90}{180}, \quad \dfrac{72}{180}, \quad \dfrac{135}{180}, \quad \dfrac{30}{180}, \quad \dfrac{20}{180}, \quad \dfrac{216}{180}$$Ordeno por el numerador:$$\dfrac{1}{9} < \dfrac{1}{6} < \dfrac{2}{5} < \dfrac{1}{2} < \dfrac{3}{4} < \dfrac{6}{5}$$`},
 {n:7, en:"Problemas:", th:["fracciones/3","fracciones/4"], c:1, a:[
  [R`Me gasté los $\dfrac{2}{5}$ del dinero que tenía. Si aún me quedan 600 €, ¿cuánto dinero tenía?`, R`Me quedan $\dfrac{3}{5}$, que son 600 €.` + E(R`600 : 3 &= 200`, R`200 \cdot 5 &= 1000`) + "<p class='r-res'>Tenía 1000 €.</p>"],
  [R`Con el contenido de un bidón de agua se han llenado 40 botellas de $\dfrac{3}{4}$ de litro. ¿Cuántos litros de agua había en el bidón?`, E(R`40 \cdot \dfrac{3}{4} &= \dfrac{120}{4} = 30`) + "<p class='r-res'>En el bidón había 30 litros.</p>"],
  ["He recorrido los tres quintos de un camino. Si aún me faltan 4 km, ¿cuál es la longitud total del camino?", R`Me faltan $\dfrac{2}{5}$, que son 4 km.` + E(R`4 : 2 &= 2`, R`2 \cdot 5 &= 10`) + "<p class='r-res'>El camino mide 10 km.</p>"],
  ["Los tres séptimos de los alumnos de una clase son 15 alumnos. ¿Cuántos alumnos hay en dicha clase?", E(R`15 : 3 &= 5`, R`5 \cdot 7 &= 35`) + "<p class='r-res'>En la clase hay 35 alumnos.</p>"],
  [R`De un depósito que contenía 1000 litros de agua se han sacado primero $\dfrac{1}{5}$ del total y, después, $\dfrac{3}{4}$ del total. ¿Cuántos litros quedan?`, "Las dos fracciones son del total." + E(R`\dfrac{1}{5} \cdot 1000 &= 200`, R`\dfrac{3}{4} \cdot 1000 &= 750`, R`1000 - 200 - 750 &= 50`) + "<p class='r-res'>Quedan 50 litros.</p>"],
  [R`Pedro se gasta $\dfrac{2}{5}$ de su dinero en un bolígrafo y $\dfrac{4}{5}$ de lo que le quedaba en un libro. Si aún le quedan 6 €, ¿cuánto tenía al principio?`, R`Tras el bolígrafo le quedan $\dfrac{3}{5}$. Tras el libro, $\dfrac{1}{5}$ de lo que le quedaba.` + E(R`\dfrac{1}{5} \cdot \dfrac{3}{5} &= \dfrac{3}{25}`) + R`$\dfrac{3}{25}$ del total son 6 €.` + E(R`6 : 3 &= 2`, R`2 \cdot 25 &= 50`) + "<p class='r-res'>Pedro tenía 50 €.</p>"],
  [R`Tres cuartos de metro de cinta cuestan $1,50$ €. ¿Cuánto cuestan tres metros y medio?`, "Lo que cuesta un metro:" + E(R`1,50 : \dfrac{3}{4} &= \dfrac{1,50 \cdot 4}{3} = 2`) + E(R`2 \cdot 3,5 &= 7`) + "<p class='r-res'>Tres metros y medio cuestan 7 €.</p>"],
  [R`Un reloj adelanta $\dfrac{2}{9}$ de minuto cada hora. Puesto en hora al mediodía, ¿qué hora marcará seis días después, también al mediodía?`, E(R`6 \cdot 24 &= 144 \text{ horas}`, R`144 \cdot \dfrac{2}{9} &= \dfrac{288}{9} = 32 \text{ minutos}`) + "<p class='r-res'>El reloj marcará las 12 y 32 minutos.</p>"],
  [R`Un grifo que vierte $\dfrac{73}{5}$ litros por minuto tarda en llenar un depósito 4 horas y cuarto. ¿Cuál es la capacidad del depósito?`, "Paso el tiempo a minutos." + E(R`4 \cdot 60 + 15 &= 255 \text{ minutos}`, R`255 \cdot \dfrac{73}{5} &= 51 \cdot 73 = 3723`) + "<p class='r-res'>La capacidad del depósito es de 3723 litros.</p>"]]},
 {n:8, en:"Realiza las siguientes operaciones:", th:["fracciones/1","fracciones/2"], a:L("4/5 - 8/9 + 2/3 - 2/5","5/6 + 3/4 + 2/3 - 5/7","-5/4 - 2 + 20/3 - 5/6").concat([
  [K.ltex("(2/3 * 4/8) : 2/5"), C("(2/3 * 4/8) : 2/5")],
  [R`$\left(\dfrac{-3}{4}\right) \cdot (+8)$`, E(R`&-\dfrac{3 \cdot 8}{4}`, R`&= -\dfrac{24}{4}`, R`&= -6`)],
  [R`$\dfrac{75}{95} : 12$`, "Simplifico primero." + E(R`&\dfrac{15}{19} : 12`, R`&= \dfrac{15}{19 \cdot 12}`, R`&= \dfrac{15}{228}`, R`&= \dfrac{5}{76}`)],
  [R`$\dfrac{2}{-9} : \dfrac{-8}{27}$`, "Signos iguales, positivo." + E(R`&\dfrac{2 \cdot 27}{9 \cdot 8}`, R`&= \dfrac{54}{72}`, R`&= \dfrac{3}{4}`)],
  [R`$\left(\dfrac{7}{8} - \dfrac{2}{9}\right) \cdot \left(-\dfrac{1}{2}\right)$`, E(R`&\left(\dfrac{63}{72} - \dfrac{16}{72}\right) \cdot \left(-\dfrac{1}{2}\right)`, R`&= \dfrac{47}{72} \cdot \left(-\dfrac{1}{2}\right)`, R`&= -\dfrac{47}{144}`)],
  [R`$\left(\dfrac{3 - \dfrac{4}{2}}{-5 + \dfrac{1}{4}}\right) : 2$`, "Arriba y abajo por separado." + E(R`3 - \dfrac{4}{2} &= 1`, R`-5 + \dfrac{1}{4} &= -\dfrac{19}{4}`) + E(R`&1 : \left(-\dfrac{19}{4}\right) : 2`, R`&= -\dfrac{4}{19} : 2`, R`&= -\dfrac{4}{38}`, R`&= -\dfrac{2}{19}`)]],
  L("(3/4 + 1/2) : (2/6 : 1/5)","2/9 : (-1/6 - 2/3)"), [[R`$\dfrac{3}{4} - \dfrac{1}{2} : \dfrac{1}{5} + \dfrac{3}{4} \cdot \left(-\dfrac{1}{2}\right)$`, E(R`&\dfrac{3}{4} - \dfrac{5}{2} - \dfrac{3}{8}`, R`&= \dfrac{6}{8} - \dfrac{20}{8} - \dfrac{3}{8}`, R`&= -\dfrac{17}{8}`)]])}]},
{t:"Potencias y raíces", e:[
 {n:1, en:"Calcula:", th:"potencias/1", c:4, sc:2, a:[
  [R`$0,2^4$`, R`$0,2 \cdot 0,2 \cdot 0,2 \cdot 0,2 = 0,0016$`], [R`$0,01^3$`, R`$0,01 \cdot 0,01 \cdot 0,01 = 0,000001$`],
  [R`$\left(-\dfrac{2}{5}\right)^3$`, R`Exponente impar, negativo: $-\dfrac{2^3}{5^3} = -\dfrac{8}{125}$`], [R`$(-0,03)^2$`, R`Exponente par, positivo: $0,03 \cdot 0,03 = 0,0009$`]]},
 {n:2, en:"Expresa en forma de una sola potencia:", th:"potencias/2", a:[
  [R`$2^5 \cdot 2 \cdot 2^6$`, R`$2^{5 + 1 + 6} = 2^{12}$`], [R`$\left(8^2 \cdot 8^5\right) : 8^4$`, R`$8^{2 + 5 - 4} = 8^3$`], [R`$\left(2^5\right)^6$`, R`$2^{5 \cdot 6} = 2^{30}$`],
  [R`$\dfrac{b^8 \cdot b^6}{b^{10}}$`, R`$b^{8 + 6 - 10} = b^4$`], [R`$\dfrac{3^2 \cdot 3^6}{3^5 \cdot 3}$`, R`$\dfrac{3^8}{3^6} = 3^2$`], [R`$2^2 \cdot 5^2$`, R`$(2 \cdot 5)^2 = 10^2$`]]},
 {n:3, en:"Calcula:", th:"potencias/1", c:4, sc:2, a:[
  [R`$-5^0$`, R`Sin paréntesis, el menos no se eleva: $-1$`], [R`$(-5)^2$`, R`$(-5) \cdot (-5) = 25$`], [R`$-5^2$`, R`$-5 \cdot 5 = -25$`],
  [R`$5^{-2}$`, R`$\dfrac{1}{5^2} = \dfrac{1}{25} = 0,04$`], [R`$(-5)^{-2}$`, R`$\dfrac{1}{(-5)^2} = \dfrac{1}{25}$`],
  [R`$\left(-\dfrac{1}{4}\right)^{-2}$`, R`Doy la vuelta a la fracción: $(-4)^2 = 16$`], [R`$10^{-5}$`, R`$\dfrac{1}{10^5} = \dfrac{1}{100\,000} = 0,00001$`]]},
 {n:4, en:"Expresa con todas sus cifras estos números:", th:"potencias/3", c:5, sc:2, p:"Exponente positivo, la coma va a la derecha. Negativo, a la izquierda.", a:[
  [R`$2 \cdot 10^8$`, R`$200\,000\,000$`], [R`$2,6 \cdot 10^6$`, R`$2\,600\,000$`], [R`$5 \cdot 10^{-3}$`, R`$0,005$`], [R`$4,8 \cdot 10^5$`, R`$480\,000$`], [R`$38 \cdot 10^{-4}$`, R`$0,0038$`]]},
 {n:5, en:"Expresa en notación científica:", th:"potencias/3", c:4, sc:2, a:[
  [R`$860\,000\,000$`, R`$8,6 \cdot 10^8$`], [R`$0,000025$`, R`$2,5 \cdot 10^{-5}$`], [R`$38\,621\,000$`, R`$3,8621 \cdot 10^7$`], [R`$0,00000000486$`, R`$4,86 \cdot 10^{-9}$`]]},
 {n:6, en:"Usa la calculadora y redondea a las milésimas:", th:"potencias/4", a:[
  [R`$\sqrt{2}$`, R`$1,4142\ldots \approx 1,414$`], [R`$\sqrt{348}$`, R`$18,6547\ldots \approx 18,655$`], [R`$\sqrt{2,589}$`, R`$1,6090\ldots \approx 1,609$`]]},
 {n:7, en:"Calcula:", th:"potencias/4", a:[
  [R`$\sqrt[4]{16}$`, R`$2$, porque $2^4 = 16$`], [R`$\sqrt[3]{27}$`, R`$3$, porque $3^3 = 27$`], [R`$\sqrt{\dfrac{1}{4}}$`, R`$\dfrac{\sqrt{1}}{\sqrt{4}} = \dfrac{1}{2}$`],
  [R`$\sqrt{\dfrac{16}{64}}$`, R`$\dfrac{\sqrt{16}}{\sqrt{64}} = \dfrac{4}{8} = \dfrac{1}{2}$`], [R`$\sqrt{1\,000\,000}$`, R`$1000$, porque $1000^2 = 1\,000\,000$`], [R`$\sqrt{0,000001}$`, R`$0,001$, porque $0,001^2 = 0,000001$`]]},
 {n:8, en:"Calcula:", th:"potencias/4", c:2, a:[
  [R`$(-2)^3 + (-3)^3 - (-4)^3$`, E(R`&-8 + (-27) - (-64)`, R`&= -8 - 27 + 64`, R`&= 29`)],
  [R`$(-5)^2 \cdot (-2)^2 + (+3)^2 \cdot (-3)$`, E(R`&25 \cdot 4 + 9 \cdot (-3)`, R`&= 100 - 27`, R`&= 73`)],
  [R`$(-2)^2 \cdot \left[(-5)^2 - (+4)^2\right]$`, E(R`&4 \cdot [25 - 16]`, R`&= 4 \cdot 9`, R`&= 36`)],
  [R`$(-6)^3 : (-3)^3 \cdot \sqrt{25}$`, E(R`&-216 : (-27) \cdot 5`, R`&= 8 \cdot 5`, R`&= 40`)]]}]},
{t:"Proporcionalidad", e:[
 {n:1, en:R`Halla $x$:`, th:"proporcionalidad/1", p:"Multiplico en cruz.", a:[
  prop([1,3],[7,"x"], E(R`1 \cdot x &= 3 \cdot 7`, R`x &= 21`)), prop([6,5],[12,"x"], E(R`6x &= 5 \cdot 12`, R`x &= \dfrac{60}{6} = 10`)),
  prop([2,"x"],["x",18], E(R`x^2 &= 2 \cdot 18 = 36`, R`x &= \sqrt{36} = 6`) + R`También cumple la igualdad $x = -6$.`),
  prop([6,42],[13,"x"], E(R`6x &= 42 \cdot 13`, R`x &= \dfrac{546}{6} = 91`)),
  prop(["x",2],[50,"x"], E(R`x^2 &= 2 \cdot 50 = 100`, R`x &= \sqrt{100} = 10`) + R`También cumple la igualdad $x = -10$.`),
  prop(["x",7],[10,2], E(R`2x &= 7 \cdot 10`, R`x &= \dfrac{70}{2} = 35`))]},
 {n:2, en:"Problemas:", th:["proporcionalidad/2","proporcionalidad/3","proporcionalidad/4","proporcionalidad/6"], c:1, a:[
  ["Un coche, dando vueltas en un circuito a una velocidad constante, tarda en dar 9 vueltas 36 minutos. ¿Cuánto tardará en dar 15 vueltas?", T(["Vueltas","Minutos"],[9,36],[15,"x"],["D"]) + "Más vueltas, más minutos: <b>D</b>." + E(R`\dfrac{9}{15} &= \dfrac{36}{x}`, R`x &= \dfrac{15 \cdot 36}{9} = 60`) + "<p class='r-res'>Tardará 60 minutos.</p>"],
  ["Un ganadero tiene forraje para alimentar a sus 20 vacas durante 60 días. Si compra 20 vacas más, ¿cuántos días podrá alimentarlas con las mismas provisiones?", T(["Vacas","Días"],[20,60],[40,"x"],["I"]) + "Más vacas, menos días: <b>I</b>. Le doy la vuelta a la fracción de la $x$." + E(R`\dfrac{20}{40} &= \dfrac{x}{60}`, R`x &= \dfrac{20 \cdot 60}{40} = 30`) + "<p class='r-res'>Podrá alimentarlas 30 días.</p>"],
  ["Cinco trabajadores siegan un campo en 6 horas. ¿Cuánto tiempo tardarán en segar ese mismo campo 3 trabajadores?", T(["Trabajadores","Horas"],[5,6],[3,"x"],["I"]) + "Menos trabajadores, más horas: <b>I</b>. Le doy la vuelta a la fracción de la $x$." + E(R`\dfrac{5}{3} &= \dfrac{x}{6}`, R`x &= \dfrac{5 \cdot 6}{3} = 10`) + "<p class='r-res'>3 trabajadores tardarán 10 horas.</p>"],
  ["¿Cuánto pagaré por un pantalón de 70 €, si me hacen un 20 % de descuento?", E(R`0,20 \cdot 70 &= 14`, R`70 - 14 &= 56`) + "<p class='r-res'>Pagaré 56 €.</p>"],
  ["Por un trabajo me cobran 450 € y además un 16 % de IVA. ¿Cuánto pagaré?", E(R`0,16 \cdot 450 &= 72`, R`450 + 72 &= 522`) + "<p class='r-res'>Pagaré 522 €.</p>"],
  ["Una máquina hace 6000 piezas en 4 días funcionando 6 horas diarias. ¿Cuántas piezas harán 3 máquinas, en 5 días, funcionando 8 horas diarias?", T(["Máquinas","Días","Horas/día","Piezas"],[1,4,6,6000],[3,5,8,"x"],["D","D","D"]) + "Más máquinas, más días y más horas dan más piezas: las tres son <b>D</b>." + E(R`\dfrac{1}{3} \cdot \dfrac{4}{5} \cdot \dfrac{6}{8} &= \dfrac{6000}{x}`, R`\dfrac{24}{120} &= \dfrac{6000}{x}`, R`x &= \dfrac{120 \cdot 6000}{24} = 30\,000`) + "<p class='r-res'>Harán 30 000 piezas.</p>"],
  ["¿Qué porcentaje de rebaja me hicieron en unos zapatos de 80 €, si pagué 72 €?", "Me rebajaron:" + E(R`80 - 72 &= 8`, R`\dfrac{8}{80} \cdot 100 &= 10`) + "<p class='r-res'>Me hicieron un 10 % de rebaja.</p>"],
  [R`Por $3,5$ kg de chirimoyas he pagado $6,3$ €. ¿Cuánto pagaré por cinco kilos?`, T(["Kilos","Precio (€)"],["3,5","6,3"],[5,"x"],["D"]) + "Más kilos, más dinero: <b>D</b>." + E(R`\dfrac{3,5}{5} &= \dfrac{6,3}{x}`, R`x &= \dfrac{5 \cdot 6,3}{3,5} = 9`) + "<p class='r-res'>Pagaré 9 €.</p>"],
  ["Un coche, a 90 km/h, hace un recorrido en 5 horas. ¿Cuánto tardaría en hacer ese recorrido si aumenta su velocidad en 10 km/h?", T(["Velocidad (km/h)","Horas"],[90,5],[100,"x"],["I"]) + "Más velocidad, menos tiempo: <b>I</b>. Le doy la vuelta a la fracción de la $x$." + E(R`\dfrac{90}{100} &= \dfrac{x}{5}`, R`x &= \dfrac{90 \cdot 5}{100} = 4,5`) + "<p class='r-res'>Tardaría 4 horas y media.</p>"],
  [R`Con el dinero que tengo, ayer podría haber comprado diez pegatinas de $0,4$ € cada una, pero hoy las han subido $0,1$ € por unidad. ¿Cuántas podré comprar ahora?`, T(["Precio (€)","Pegatinas"],["0,4",10],["0,5","x"],["I"]) + "Más caras, menos pegatinas: <b>I</b>. Le doy la vuelta a la fracción de la $x$." + E(R`\dfrac{0,4}{0,5} &= \dfrac{x}{10}`, R`x &= \dfrac{0,4 \cdot 10}{0,5} = 8`) + "<p class='r-res'>Podré comprar 8 pegatinas.</p>"],
  ["En una clase de 30 alumnos hay 12 niños y 18 niñas. Halla el tanto por ciento de niños y el tanto por ciento de niñas. En un claustro de profesores el 45 % son hombres. Si hay 44 mujeres, ¿cuántos profesores componen el claustro?", "La clase:" + E(R`\dfrac{12}{30} \cdot 100 &= 40`, R`\dfrac{18}{30} \cdot 100 &= 60`) + "El claustro: las mujeres son el $100 - 45 = 55$ %." + E(R`\dfrac{55}{100} &= \dfrac{44}{x}`, R`x &= \dfrac{100 \cdot 44}{55} = 80`) + "<p class='r-res'>En la clase hay un 40 % de niños y un 60 % de niñas. El claustro lo componen 80 profesores.</p>"],
  ["Un coche sale de una ciudad, a las 8 de la mañana, con una velocidad constante de 70 km/h. Dos horas más tarde, de la misma ciudad, sale en su persecución una moto con una velocidad constante de 110 km/h. ¿A qué hora alcanzará la moto al coche?", "Cuando sale la moto, a las 10, el coche le lleva:" + E(R`70 \cdot 2 &= 140 \text{ km}`) + "Cada hora la moto le recorta:" + E(R`110 - 70 &= 40 \text{ km}`, R`140 : 40 &= 3,5 \text{ h}`) + "3 horas y media después de las 10.<p class='r-res'>La moto alcanzará al coche a las 13:30.</p>"]]}]},
{t:"Problemas aritméticos", e:[
 {n:1, en:"Calcula:", th:"proporcionalidad/6", c:4, sc:2, a:[
  ["50 % de 1500", R`$0,50 \cdot 1500 = 750$`], ["25 % de 500", R`$0,25 \cdot 500 = 125$`], ["30 % de 900", R`$0,30 \cdot 900 = 270$`], ["12 % de 840", R`$0,12 \cdot 840 = 100,8$`]]},
 {n:2, en:R`Calcula $x$:`, th:"proporcionalidad/6", c:4, sc:2, a:[
  [R`60 % de $x$ = 36`, E(R`\dfrac{60}{100} &= \dfrac{36}{x}`, R`x &= \dfrac{100 \cdot 36}{60} = 60`)], [R`40 % de $x$ = 280`, E(R`\dfrac{40}{100} &= \dfrac{280}{x}`, R`x &= \dfrac{100 \cdot 280}{40} = 700`)],
  [R`35 % de $x$ = 350`, E(R`\dfrac{35}{100} &= \dfrac{350}{x}`, R`x &= \dfrac{100 \cdot 350}{35} = 1000`)], [R`120 % de $x$ = $9,6$`, E(R`\dfrac{120}{100} &= \dfrac{9,6}{x}`, R`x &= \dfrac{100 \cdot 9,6}{120} = 8`)]]},
 {n:3, en:"La paga mensual de José es de 25 € y sus padres se la van a subir un 12 %. ¿Cuál será su nueva paga?", th:"proporcionalidad/6", s:E(R`0,12 \cdot 25 &= 3`, R`25 + 3 &= 28`) + "<p class='r-res'>Su nueva paga será de 28 €.</p>"},
 {n:4, en:"Me he comprado un jersey que costaba 36 €, pero estaba rebajado un 30 %. ¿Cuánto he pagado?", th:"proporcionalidad/6", s:E(R`0,30 \cdot 36 &= 10,80`, R`36 - 10,80 &= 25,20`) + "<p class='r-res'>He pagado 25,20 €.</p>"},
 {n:5, en:"He pagado por un televisor 200 € y estaba rebajado un 20 %. ¿Cuánto costaba antes de la rebaja?", th:"proporcionalidad/6", s:"El precio de antes es el 100 %. He pagado el $100 - 20 = 80$ %." + E(R`\dfrac{80}{100} &= \dfrac{200}{x}`, R`x &= \dfrac{100 \cdot 200}{80} = 250`) + "<p class='r-res'>El televisor costaba 250 €.</p>"},
 {n:6, en:"Mi sueldo es de 2500 € y dedico a mis gastos personales 300 €. ¿Qué tanto por ciento del sueldo dedico a mis gastos?", th:"proporcionalidad/6", s:E(R`\dfrac{300}{2500} \cdot 100 &= 12`) + "<p class='r-res'>Dedico a mis gastos el 12 % del sueldo.</p>"},
 {n:7, en:"Compro un cuadro por 150 € y lo vendo en 600 €. ¿Cuál ha sido el tanto por ciento de ganancia?", th:"proporcionalidad/6", s:"Gano:" + E(R`600 - 150 &= 450`) + "Lo comparo con lo que me costó:" + E(R`\dfrac{450}{150} \cdot 100 &= 300`) + "<p class='r-res'>He ganado un 300 %.</p>"},
 {n:8, en:"En una granja hay 1220 animales, de los cuales 820 son conejos y 400 son gallinas. ¿Qué tanto por ciento representan los conejos?", th:"proporcionalidad/6", s:E(R`\dfrac{820}{1220} \cdot 100 &\approx 67,21`) + "<p class='r-res'>Los conejos representan el 67,21 %.</p>"},
 {n:9, en:"¿Qué interés producen, en 4 años, 120 000 € colocados a un 5 % anual?", th:"proporcionalidad/7", s:"En 1 año:" + E(R`0,05 \cdot 120\,000 &= 6000`) + "En 4 años:" + E(R`6000 \cdot 4 &= 24\,000`) + "<p class='r-res'>Producen 24 000 € de interés.</p>"},
 {n:10, en:"Tres amigos montan un negocio. Uno de ellos aporta 10 000 €, otro 15 000 € y el tercero 25 000 €. Si en el primer año obtienen una ganancia de 30 000 €, ¿cuánto corresponde a cada uno?", th:"proporcionalidad/5", s:"Quien puso más recibe más: reparto directo." + E(R`10\,000 + 15\,000 + 25\,000 &= 50\,000`) + "Por cada euro que pusieron ganan:" + E(R`30\,000 : 50\,000 &= 0,6`) + E(R`10\,000 \cdot 0,6 &= 6000`, R`15\,000 \cdot 0,6 &= 9000`, R`25\,000 \cdot 0,6 &= 15\,000`) + "<p class='r-res'>Les corresponden 6000 €, 9000 € y 15 000 €.</p>"},
 {n:11, en:"Mezclo 40 kg de café de 12 €/kg con 80 kg de otro café de 15 €/kg. ¿A cuánto sale el kilo de mezcla?", th:"proporcionalidad/2", s:"Lo que cuesta toda la mezcla, entre los kilos que hay." + E(R`40 \cdot 12 + 80 \cdot 15 &= 480 + 1200 = 1680`, R`40 + 80 &= 120`, R`1680 : 120 &= 14`) + "<p class='r-res'>El kilo de mezcla sale a 14 €.</p>"},
 {n:12, en:"En un viaje, un coche avanza durante 3 horas a una velocidad de 80 km/h y durante 4 horas a 115 km/h. ¿Cuál ha sido la velocidad media del coche durante ese viaje?", th:"proporcionalidad/2", s:"Todos los kilómetros, entre todas las horas." + E(R`3 \cdot 80 + 4 \cdot 115 &= 240 + 460 = 700`, R`700 : 7 &= 100`) + "<p class='r-res'>La velocidad media ha sido de 100 km/h.</p>"},
 {n:13, en:"Un coche sale de la ciudad A hacia la ciudad B a 90 km/h. Al mismo tiempo sale de B hacia A otro coche a la velocidad de 60 km/h. Si la distancia entre las dos ciudades es de 600 km, ¿cuánto tardarán en cruzarse ambos coches?", th:"proporcionalidad/2", s:"Cada hora se acercan los kilómetros que hacen entre los dos." + E(R`90 + 60 &= 150`, R`600 : 150 &= 4`) + "<p class='r-res'>Tardarán 4 horas en cruzarse.</p>"},
 {n:14, en:"Una piscina tiene dos desagües. Si abrimos el primero, la piscina se vacía en 2 horas y, si abrimos el segundo, se vacía en 3 horas. ¿Cuánto tardaría en vaciarse la piscina si abriésemos los dos desagües a la vez?", th:"proporcionalidad/8", s:"En 1 hora, entre los dos vacían:" + E(R`\dfrac{1}{2} + \dfrac{1}{3} &= \dfrac{3}{6} + \dfrac{2}{6} = \dfrac{5}{6}`) + R`Le doy la vuelta: $\dfrac{6}{5} = 1,2$ horas.` + E(R`0,2 \cdot 60 &= 12 \text{ min}`) + "<p class='r-res'>La piscina tardaría en vaciarse 1 hora y 12 minutos.</p>"},
 {n:15, en:"Un camión sale de cierta población a una velocidad de 70 km/h. Dos horas más tarde sale de la misma población, en su persecución, un coche a la velocidad de 90 km/h. ¿Cuánto tarda en alcanzarlo?", th:"proporcionalidad/2", s:"El camión le lleva:" + E(R`70 \cdot 2 &= 140 \text{ km}`) + "Cada hora el coche le recorta:" + E(R`90 - 70 &= 20 \text{ km}`, R`140 : 20 &= 7`) + "<p class='r-res'>El coche tarda 7 horas en alcanzarlo.</p>"},
 {n:16, en:"De una pared alicatada se ha caído el 30 % de los azulejos. Si la pared mide 4 m × 8 m y cada azulejo 10 cm × 10 cm, ¿cuántos azulejos deben reponerse?", th:"proporcionalidad/6", s:"Paso los metros a centímetros." + E(R`400 \cdot 800 &= 320\,000 \text{ cm}^2`, R`10 \cdot 10 &= 100 \text{ cm}^2`, R`320\,000 : 100 &= 3200 \text{ azulejos}`) + E(R`0,30 \cdot 3200 &= 960`) + "<p class='r-res'>Deben reponerse 960 azulejos.</p>"},
 {n:17, en:"Compro un cuadro por 540 €. Si quiero obtener en su venta una ganancia del 200 %, ¿a cómo he de vender dicho cuadro?", th:"proporcionalidad/6", s:"Lo que quiero ganar:" + E(R`2 \cdot 540 &= 1080`, R`540 + 1080 &= 1620`) + "<p class='r-res'>He de vender el cuadro a 1620 €.</p>"}]}
]});
})();
