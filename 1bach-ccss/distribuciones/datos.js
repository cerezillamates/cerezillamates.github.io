/* 1.º Bach CCSS · Binomial y normal */
(function(){
var R = String.raw, I = K.it, n = L.n, C = L.comb, phi = L.phi, pn = L.phiN;
function b(N, P, k){ return "$$" + L.bin(N, P, k) + "$$"; }
function f4(v){ return n(v, 4); }
function pr(v){ return "La probabilidad es de <b>$" + f4(v) + "$</b>."; }
K.tema("1.º Bachillerato", "1bach-ccss.html", "Binomial y normal", "Variables aleatorias, distribución binomial, distribución normal, cómo pasar de una a otra y muestreo.", [
{t:"Variable aleatoria", d:"Un número para cada resultado, con su probabilidad.",
 f:[
 ["Variable aleatoria discreta", R`<p>Una <b>variable aleatoria</b>, $X$, da un número a cada resultado. Es <b>discreta</b> si se pueden contar sus valores y <b>continua</b> si toma todos los de un intervalo.</p><p>Número de caras al lanzar 2 monedas:</p>${TABLA([["$x_i$","0","1","2"],["$p_i$","$\\dfrac{1}{4}$","$\\dfrac{1}{2}$","$\\dfrac{1}{4}$"]])}<p class='tc-ojo'>Las probabilidades suman 1.</p><p><b>Media</b> o esperanza y <b>desviación típica</b>:</p><div class='tc-reg'>$$\mu = \sum x_i \cdot p_i$$$$\sigma = \sqrt{\sum x_i^2 \cdot p_i - \mu^2}$$</div>`]],
 e:[
 ["Media y desviación", "El número de averías de una máquina en una semana sigue esta tabla:" + TABLA([["$x_i$","0","1","2","3"],["$p_i$","0,4","0,3","$k$","0,1"]]) + "Halla $k$, la media, la desviación típica y la probabilidad de que haya al menos una avería.", [R`Suman 1.$$k = 1 - 0,4 - 0,3 - 0,1 = 0,2$$`, R`$$\mu = 0 + 0,3 + 0,4 + 0,3 = 1$$`, R`$$\sigma = \sqrt{0 + 0,3 + 0,8 + 0,9 - 1^2} = \sqrt{1} = 1$$`, R`$$P(X \ge 1) = 1 - 0,4 = 0,6$$Hay $1$ avería de media, y al menos una con probabilidad <b>0,6</b>.`]],
 ["¿Es justo el juego?", "Pago 2 € por lanzar un dado. Si sale un 6 me dan 9 €; si sale un 5, 3 €; si no, nada. ¿Cuánto gano o pierdo de media en cada partida?", [R`Ganancias, quitando los 2 €: 7, 1 y −2.$$\mu = 7 \cdot \dfrac{1}{6} + 1 \cdot \dfrac{1}{6} - 2 \cdot \dfrac{4}{6} = \dfrac{7 + 1 - 8}{6} = 0$$`, "De media, ni gano ni pierdo: es un <b>juego justo</b>."]]],
 o:[[1,2]],
 c:[
 I("¿Discreta o continua?", [["Número de hijos","<b>Discreta</b>"],["Tiempo de espera del autobús","<b>Continua</b>"],["Goles en un partido","<b>Discreta</b>"]]),
 ["¿Puede ser la tabla de una variable aleatoria?" + TABLA([["$x_i$",1,2,3],["$p_i$","0,5","0,3","0,3"]]), [R`$$0,5 + 0,3 + 0,3 = 1,1$$<b>No</b>: tienen que sumar 1.`]],
 ["Halla la media:" + TABLA([["$x_i$",10,20,50],["$p_i$","0,6","0,3","0,1"]]), [R`$$\mu = 6 + 6 + 5 = 17$$`]],
 ["Con la tabla anterior, halla la desviación típica.", [R`$$\sigma = \sqrt{100 \cdot 0,6 + 400 \cdot 0,3 + 2500 \cdot 0,1 - 17^2}$$`, R`$$\sigma = \sqrt{430 - 289} = \sqrt{141} \approx 11,87$$`]],
 ["Se lanza un dado. ¿Cuál es la media de los puntos?", [R`$$\mu = \dfrac{1 + 2 + 3 + 4 + 5 + 6}{6} = \dfrac{21}{6} = 3,5$$La media es de <b>3,5 puntos</b>.`]],
 ["Haz la tabla del número de caras al lanzar 3 monedas y halla la media.", [TABLA([["$x_i$","0","1","2","3"],["$p_i$","$\\dfrac{1}{8}$","$\\dfrac{3}{8}$","$\\dfrac{3}{8}$","$\\dfrac{1}{8}$"]]), R`$$\mu = \dfrac{0 + 3 + 6 + 3}{8} = 1,5$$`]],
 ["En una rifa se venden 1000 papeletas a 2 €, con un premio de 500 €. ¿Cuánto se gana o se pierde de media con cada papeleta?", [R`$$500 \cdot \dfrac{1}{1000} - 2 = 0,5 - 2 = -1,5$$Se pierden, de media, <b>1,50 €</b>.`]],
 ["Una aseguradora cobra 300 € al año. Paga 5000 € con probabilidad $0,04$. ¿Cuánto gana de media con cada cliente?", [R`$$300 - 5000 \cdot 0,04 = 300 - 200 = 100$$Gana, de media, <b>100 €</b>.`]]]},
{t:"Distribución binomial", d:"Repetir lo mismo n veces y contar los éxitos.",
 f:[
 ["Cuándo es binomial", R`<ul><li>Se repite <b>$n$ veces</b> lo mismo, sin que una dependa de otra.</li><li>Solo hay <b>dos resultados</b>: éxito, con probabilidad $p$, y fracaso, con $q = 1 - p$.</li><li>$X$ cuenta los <b>éxitos</b>.</li></ul><p>Se escribe $X \sim B(n, p)$.</p><div class='tc-reg'>$$P(X = k) = \dbinom{n}{k} \cdot p^k \cdot q^{n-k}$$$$\mu = n \cdot p \qquad \sigma = \sqrt{n \cdot p \cdot q}$$</div>`],
 ["Al menos, como mucho", R`<ul><li>«<b>Exactamente</b> 3»: $P(X = 3)$</li><li>«<b>Como mucho</b> 2»: $P(X = 0) + P(X = 1) + P(X = 2)$</li><li>«<b>Al menos</b> 1»: $1 - P(X = 0)$</li><li>«<b>Más de</b> 1»: $1 - P(X = 0) - P(X = 1)$</li></ul><div class='tc-ej'><p>$B(5; 0,3)$, al menos 1 éxito:</p>$$1 - 0,7^5 \approx ` + f4(1 - Math.pow(.7, 5)) + R`$$</div><p class='tc-ojo'>Si hay que sumar muchos, mira si es más corto el contrario.</p>`]],
 e:[
 ["Calcular", "El 30 % de los clientes de una tienda paga en efectivo. Entran 6. Halla la probabilidad de que paguen en efectivo: <ol><li>a) exactamente 2</li><li>b) al menos 1</li><li>c) como mucho 1</li></ol>", [R`$X \sim B(6; 0,3)$.<br>a) ` + b(6,.3,2), R`b) $$1 - P(X = 0) = 1 - 0,7^6 \approx ` + f4(1 - Math.pow(.7, 6)) + "$$", R`c) ` + b(6,.3,0) + b(6,.3,1) + "$$" + f4(+L.pb(6,.3,0).toFixed(4)) + " + " + f4(+L.pb(6,.3,1).toFixed(4)) + " = " + f4(+L.pb(6,.3,0).toFixed(4) + +L.pb(6,.3,1).toFixed(4)) + "$$"]],
 ["Media y desviación", "Un test tiene 20 preguntas con 4 opciones. Si se contesta al azar, ¿cuántas se aciertan de media? ¿Y la desviación típica?", [R`$X \sim B(20; 0,25)$.$$\mu = 20 \cdot 0,25 = 5$$`, R`$$\sigma = \sqrt{20 \cdot 0,25 \cdot 0,75} = \sqrt{3,75} \approx 1,94$$Se aciertan <b>5</b> de media, con desviación típica <b>1,94</b>.`]],
 ["¿Cuántas veces?", "¿Cuántas veces hay que lanzar un dado para que la probabilidad de sacar algún 6 sea mayor que $0,9$?", [R`$$1 - \left(\dfrac{5}{6}\right)^n > 0,9$$$$\left(\dfrac{5}{6}\right)^n < 0,1$$`, R`$$n > \dfrac{\log 0,1}{\log \dfrac{5}{6}} \approx 12,63$$El signo se da la vuelta porque el logaritmo de abajo es negativo. Hacen falta <b>13</b>.`]]],
 o:[[2],[1,3]],
 c:[
 I("¿Es binomial? Si lo es, di $n$ y $p$.", [["Lanzar un dado 8 veces y contar los cincos",R`<b>Sí</b>: $B\left(8, \dfrac{1}{6}\right)$`],["Sacar 3 cartas sin devolver y contar los ases","<b>No</b>: la probabilidad cambia."],["Lanzar una moneda hasta que salga cara","<b>No</b>: no se sabe cuántas veces."]]),
 [R`Si $X \sim B(5; 0,4)$, calcula $P(X = 3)$.`, [b(5,.4,3)]],
 ["Una moneda se lanza 8 veces. ¿Qué probabilidad hay de sacar 4 caras?", [R`$X \sim B(8; 0,5)$.` + b(8,.5,4) + pr(L.pb(8,.5,4))]],
 ["El 10 % de las bombillas sale defectuosa. En una caja de 5, ¿qué probabilidad hay de que haya alguna defectuosa?", [R`$X \sim B(5; 0,1)$.$$1 - 0,9^5 \approx ` + f4(1 - Math.pow(.9, 5)) + "$$" + pr(1 - Math.pow(.9, 5))]],
 ["En esa caja, ¿qué probabilidad hay de que haya más de una?", [R`$$1 - P(X = 0) - P(X = 1)$$` + b(5,.1,0) + b(5,.1,1), "$$1 - " + f4(+L.pb(5,.1,0).toFixed(4)) + " - " + f4(+L.pb(5,.1,1).toFixed(4)) + " = " + f4(1 - +L.pb(5,.1,0).toFixed(4) - +L.pb(5,.1,1).toFixed(4)) + "$$" + pr(1 - +L.pb(5,.1,0).toFixed(4) - +L.pb(5,.1,1).toFixed(4))]],
 [R`Halla la media y la desviación típica de $B(100; 0,2)$.`, [R`$$\mu = 20 \qquad \sigma = \sqrt{100 \cdot 0,2 \cdot 0,8} = 4$$`]],
 [R`Una binomial tiene media 6 y desviación típica 2. Halla $n$ y $p$.`, [R`$$np = 6 \qquad npq = 4$$$$q = \dfrac{4}{6} = \dfrac{2}{3} \qquad p = \dfrac{1}{3}$$`, R`$$n = 6 : \dfrac{1}{3} = 18$$`]],
 ["Una jugadora mete el 75 % de los triples. Tira 4. ¿Qué probabilidad hay de que falle como mucho 1?", [R`Mete 3 o 4. $X \sim B(4; 0,75)$.` + b(4,.75,3) + b(4,.75,4), "$$" + f4(+L.pb(4,.75,3).toFixed(4)) + " + " + f4(+L.pb(4,.75,4).toFixed(4)) + " = " + f4(+L.pb(4,.75,3).toFixed(4) + +L.pb(4,.75,4).toFixed(4)) + "$$" + pr(+L.pb(4,.75,3).toFixed(4) + +L.pb(4,.75,4).toFixed(4))]]]},
{t:"Distribución normal", d:"La campana de Gauss y la tabla N(0, 1).",
 f:[
 ["La campana y la tabla", R`<p>$X \sim N(\mu, \sigma)$: campana simétrica respecto de la media. La probabilidad es el <b>área</b> bajo la curva, y toda el área vale 1.</p><p>La tabla da $P(Z \le z)$ para $Z \sim N(0, 1)$, con $z$ positivo:</p><div class='tc-reg'>$$P(Z > z) = 1 - P(Z \le z)$$$$P(Z \le -z) = 1 - P(Z \le z)$$$$P(Z > -z) = P(Z \le z)$$$$P(a < Z \le b) = P(Z \le b) - P(Z \le a)$$</div><p class='tc-ojo'>En una continua, $P(X = a) = 0$: da igual $<$ que $\le$.</p>`, L.camp(-4,1,[[1,"z"],[0,"0"]])],
 ["Tipificar", R`<p>Para usar la tabla con cualquier normal:</p><div class='tc-reg'>$$Z = \dfrac{X - \mu}{\sigma}$$</div><div class='tc-ej'><p>$X \sim N(170, 8)$. $P(X \le 180)$:</p>$$P\left(Z \le \dfrac{180 - 170}{8}\right) = P(Z \le 1,25) = ` + phi(1.25) + R`$$</div><p>El 68,3 % de los datos está a menos de $1\sigma$ de la media; el 95,4 %, a menos de $2\sigma$; el 99,7 %, a menos de $3\sigma$.</p>`, L.camp(-4,1.25,[[0,"170"],[1.25,"180"]])]],
 e:[
 ["Con la tabla", ...I(R`Si $Z \sim N(0, 1)$, calcula:`, [[R`$P(Z \le 1,4)$`,"Directa en la tabla: $" + phi(1.4) + "$"],["$P(Z > 0,85)$","$1 - " + phi(.85) + " = " + f4(1 - pn(.85)) + "$"],[R`$P(Z \le -2)$`,"Por simetría: $1 - " + phi(2) + " = " + f4(1 - pn(2)) + "$"],["$P(-1 < Z < 1,5)$","$P(Z \\le 1,5) - P(Z \\le -1) = " + phi(1.5) + " - (1 - " + phi(1) + ") = " + f4(pn(1.5) - 1 + pn(1)) + "$"]])],
 ["Tipificar", "El peso de unos paquetes sigue una normal de media 500 g y desviación típica 20 g. ¿Qué probabilidad hay de que uno pese: <ol><li>a) menos de 530 g</li><li>b) más de 510 g</li><li>c) entre 480 g y 530 g</li></ol>", [R`a) $$P\left(Z < \dfrac{530 - 500}{20}\right) = P(Z < 1,5) = ` + phi(1.5) + "$$", R`b) $$P(X > 510) = P(Z > 0,5) = 1 - ` + phi(.5) + " = " + f4(1 - pn(.5)) + "$$", R`c) $$P(-1 < Z < 1,5) = ` + phi(1.5) + " - (1 - " + phi(1) + ") = " + f4(pn(1.5) + pn(1) - 1) + "$$" + L.camp(-1,1.5,[[-1,"480"],[0,"500"],[1.5,"530"]])]],
 ["Al revés", R`Las notas de una oposición siguen una $N(5,5;\ 1,5)$ y solo aprueba el 10 % con mejor nota. ¿Qué nota hace falta?`, [R`Busco $k$ con $P(X > k) = 0,1$, es decir, $P(X \le k) = 0,9$.`, R`En la tabla, el valor más cercano a $0,9$ es ` + phi(1.28) + R`, con $z = 1,28$.$$\dfrac{k - 5,5}{1,5} = 1,28$$`, R`$$k = 5,5 + 1,28 \cdot 1,5 = 7,42$$Hace falta un <b>7,42</b>.`]]],
 o:[[1],[2,3]],
 c:[
 I(R`Si $Z \sim N(0, 1)$, calcula:`, [[R`$P(Z \le 0,72)$`,"$" + phi(.72) + "$"],["$P(Z > 1,65)$","$1 - " + phi(1.65) + " = " + f4(1 - pn(1.65)) + "$"],["$P(Z > -0,4)$","$" + phi(.4) + "$"]]),
 [R`Si $Z \sim N(0, 1)$, calcula $P(0,5 < Z < 2)$.`, ["$$" + phi(2) + " - " + phi(.5) + " = " + f4(pn(2) - pn(.5)) + "$$"], L.camp(.5,2,[[.5,"0,5"],[2,"2"]])],
 [R`Si $X \sim N(20, 4)$, calcula $P(X \le 27)$.`, [R`$$P\left(Z \le \dfrac{27 - 20}{4}\right) = P(Z \le 1,75) = ` + phi(1.75) + "$$"]],
 [R`Si $X \sim N(100, 15)$, calcula $P(X > 130)$.`, [R`$$P(Z > 2) = 1 - ` + phi(2) + " = " + f4(1 - pn(2)) + "$$"]],
 ["El tiempo de un viaje en tren sigue una $N(60, 5)$, en minutos. ¿Qué probabilidad hay de que tarde entre 55 y 65?", [R`$$P(-1 < Z < 1) = 2 \cdot ` + phi(1) + " - 1 = " + f4(2 * pn(1) - 1) + "$$" + pr(2 * pn(1) - 1)]],
 ["La altura de 500 personas sigue una $N(168, 10)$, en cm. ¿Cuántas miden más de 180 cm, aproximadamente?", [R`$$P(Z > 1,2) = 1 - ` + phi(1.2) + " = " + f4(1 - pn(1.2)) + "$$", "$$500 \\cdot " + f4(1 - pn(1.2)) + R` \approx ` + n(500 * +(1 - pn(1.2)).toFixed(4), 2) + "$$Unas <b>58 personas</b>."]],
 [R`Halla $k$ si $Z \sim N(0, 1)$ y $P(Z \le k) = 0,975$.`, [R`Busco $0,975$ dentro de la tabla: ` + phi(1.96) + R` está en $1,96$.$$k = 1,96$$`]],
 ["Una fábrica hace tornillos con longitud $N(5;\\ 0,02)$, en cm. Se tiran los que se alejan de 5 más de 0,05 cm. ¿Qué tanto por ciento se tira?", [R`$$P(4,95 < X < 5,05) = P(-2,5 < Z < 2,5) = 2 \cdot ` + phi(2.5) + " - 1 = " + f4(2 * pn(2.5) - 1) + "$$", "$$1 - " + f4(2 * pn(2.5) - 1) + " = " + f4(2 - 2 * pn(2.5)) + "$$Se tira el <b>" + n((2 - 2 * pn(2.5)) * 100, 2).replace("{,}", ",") + " %</b>."]]]},
{t:"De la binomial a la normal", d:"Cuando n es grande, la normal ahorra muchas sumas.",
 f:[
 ["Aproximar", R`<p>Si $n \cdot p \ge 5$ y $n \cdot q \ge 5$, la binomial se parece mucho a una normal:</p><div class='tc-reg'>$$B(n, p) \approx N(np, \sqrt{npq})$$</div><p><b>Corrección de Yates</b>: la binomial va de uno en uno y la normal no, así que alargo medio punto a cada lado de lo que quiero incluir.</p>${TABLA([["Binomial, $X$","Normal, $X'$"],["$P(X \\le 30)$","$P(X' \\le 30,5)$"],["$P(X < 30)$","$P(X' \\le 29,5)$"],["$P(X \\ge 30)$","$P(X' \\ge 29,5)$"],["$P(X = 30)$","$P(29,5 \\le X' \\le 30,5)$"]])}`]],
 e:[
 ["Encuesta", "El 40 % de una ciudad usa la bici. Se pregunta a 150 personas. ¿Qué probabilidad hay de que la usen: <ol><li>a) como mucho 65</li><li>b) 60 o más</li></ol>", [R`$X \sim B(150; 0,4)$. $np = 60$ y $nq = 90$, mayores que 5.$$\sigma = \sqrt{150 \cdot 0,4 \cdot 0,6} = \sqrt{36} = 6$$Uso $X' \sim N(60, 6)$.`, R`a) $$P(X' \le 65,5) = P\left(Z \le \dfrac{65,5 - 60}{6}\right) \approx P(Z \le 0,92) = ` + phi(.92) + "$$", R`b) $$P(X' \ge 59,5) \approx P(Z \ge -0,08) = P(Z \le 0,08) = ` + phi(.08) + "$$"]],
 ["Exactamente", "Se lanza una moneda 100 veces. ¿Qué probabilidad hay de sacar exactamente 50 caras?", [R`$\mu = 50$ y $\sigma = \sqrt{25} = 5$.$$P(49,5 \le X' \le 50,5) = P(-0,1 \le Z \le 0,1)$$`, R`$$2 \cdot ` + phi(.1) + " - 1 = " + f4(2 * pn(.1) - 1) + "$$Solo un <b>8 %</b>."]]],
 o:[[1,2]],
 c:[
 I("¿Se puede aproximar por una normal?", [["$B(40;\\ 0,5)$","$np = 20$ y $nq = 20$: <b>sí</b>"],["$B(30;\\ 0,1)$","$np = 3 < 5$: <b>no</b>"],["$B(200;\\ 0,97)$","$nq = 6$ y $np = 194$: <b>sí</b>"]]),
 [R`¿Por qué normal se aproxima $B(400; 0,5)$?`, [R`$$\mu = 200 \qquad \sigma = \sqrt{400 \cdot 0,5 \cdot 0,5} = 10$$$N(200, 10)$.`]],
 I("Escribe con la corrección de Yates:", [[R`$P(X \le 12)$`,R`$P(X' \le 12,5)$`],["$P(X > 12)$",R`$P(X' \ge 12,5)$`],["$P(X = 12)$",R`$P(11,5 \le X' \le 12,5)$`]]),
 [R`$X \sim B(100; 0,2)$. Calcula $P(X \le 24)$ con la normal.`, [R`$$\mu = 20 \qquad \sigma = \sqrt{16} = 4$$`, R`$$P(X' \le 24,5) = P\left(Z \le \dfrac{4,5}{4}\right) \approx P(Z \le 1,13) = ` + phi(1.13) + "$$"]],
 [R`$X \sim B(225; 0,2)$. Calcula $P(X \ge 54)$ con la normal.`, [R`$$\mu = 45 \qquad \sigma = \sqrt{36} = 6$$`, R`$$P(X' \ge 53,5) = P\left(Z \ge \dfrac{8,5}{6}\right) \approx P(Z \ge 1,42) = 1 - ` + phi(1.42) + " = " + f4(1 - pn(1.42)) + "$$"]],
 ["El 90 % de los que reservan en un vuelo se presenta. Se han vendido 400 billetes para 370 plazas. ¿Qué probabilidad hay de que quepan todos?", [R`$X \sim B(400; 0,9)$.$$\mu = 360 \qquad \sigma = \sqrt{400 \cdot 0,9 \cdot 0,1} = 6$$`, R`$$P(X' \le 370,5) = P(Z \le 1,75) = ` + phi(1.75) + "$$Caben todos con un <b>96 %</b> de probabilidad."]],
 ["Un test tiene 100 preguntas de verdadero o falso y se aprueba con 60. ¿Qué probabilidad hay de aprobar contestando al azar?", [R`$N(50, 5)$.$$P(X' \ge 59,5) = P(Z \ge 1,9) = 1 - ` + phi(1.9) + " = " + f4(1 - pn(1.9)) + "$$Menos de un <b>3 %</b>."]],
 ["¿Por qué no se usa la normal para $B(6; 0,3)$? ¿Qué se hace entonces?", [R`$np = 1,8$, menor que 5: se parecen poco.`, "Con $n$ pequeño se usa la <b>fórmula de la binomial</b>, que es exacta."]]]},
{t:"Muestreo y estimación", d:"Elegir bien una muestra y estimar con ella los datos de la población.",
 f:[],
 e:[
 ["Repartir la muestra", "En un instituto hay 480 estudiantes en ESO, 240 en Bachillerato y 80 en ciclos. Se quiere una muestra de 50, con muestreo estratificado proporcional. ¿A cuántos hay que elegir de cada grupo?", [R`Población:$$N = 480 + 240 + 80 = 800$$`, R`Cada grupo, en la misma proporción:$$\dfrac{50}{800} = 0,0625$$`, R`$$480 \cdot 0,0625 = 30$$$$240 \cdot 0,0625 = 15$$$$80 \cdot 0,0625 = 5$$Se eligen <b>30</b> de ESO, <b>15</b> de Bachillerato y <b>5</b> de ciclos.`]],
 ["Muestreo sistemático", "Una empresa numera a sus 600 clientes del 1 al 600 y quiere elegir a 40 con un muestreo sistemático. El primero, al azar, es el 7. ¿Qué números tienen los tres siguientes? ¿Y el último?", [R`$$600 : 40 = 15$$Se elige uno de cada 15.`, R`$$7 + 15 = 22 \qquad 22 + 15 = 37$$$$37 + 15 = 52$$`, R`Hasta el último hay 39 saltos.$$7 + 39 \cdot 15 = 592$$Los siguientes son el <b>22, el 37 y el 52</b>, y el último, el <b>592</b>.`]],
 ["Estimar la media", "Se pregunta a 8 estudiantes, elegidos al azar, cuántas horas durmieron anoche: 7, 8, 6, 7, 9, 6, 8 y 7. Estima la media de horas de sueño de todo el instituto.", [R`$$\bar{x} = \dfrac{7 + 8 + 6 + 7 + 9 + 6 + 8 + 7}{8} = \dfrac{58}{8} = 7,25$$`, "Se estima que duermen, de media, <b>7,25 horas</b>."]],
 ["Estimar la proporción", "En una muestra al azar de 250 viviendas de una ciudad, 45 tienen placas solares. La ciudad tiene 12 000 viviendas. Estima la proporción y cuántas viviendas tienen placas.", [R`$$\widehat{p} = \dfrac{45}{250} = 0,18$$`, R`$$0,18 \cdot 12\,000 = 2160$$Se estima que el <b>18 %</b> tiene placas, unas <b>2160 viviendas</b>.`]]],
 o:[[1,2,3,4]],
 c:[
 ["Para saber si a los vecinos de una ciudad les gusta el deporte, se pregunta a 200 personas a la salida de un gimnasio. ¿Cuál es la población? ¿Y la muestra? ¿Es representativa?", ["Población: todos los vecinos. Muestra: las 200 personas.","<b>No es representativa</b>: al gimnasio va quien hace deporte."]],
 I("¿Qué tipo de muestreo es?", [["Se sortean 30 números entre los 900 de una lista.","<b>Aleatorio simple</b>"],["Se revisa una botella de cada 50 que salen de la máquina.","<b>Sistemático</b>"],["Se elige al azar en cada curso, en proporción a su número de estudiantes.","<b>Estratificado</b>"]]),
 ["Un pueblo tiene 2000 jóvenes, 5000 adultos y 3000 mayores. Reparte una muestra de 200 con muestreo estratificado proporcional.", [R`$$\dfrac{200}{10\,000} = 0,02$$`, R`$$2000 \cdot 0,02 = 40$$$$5000 \cdot 0,02 = 100$$$$3000 \cdot 0,02 = 60$$Se eligen <b>40</b> jóvenes, <b>100</b> adultos y <b>60</b> mayores.`]],
 ["En una muestra estratificada proporcional hay 18 mujeres y 12 hombres. La empresa tiene 450 trabajadores. ¿Cuántas mujeres hay en la empresa?", [R`$$\dfrac{18}{30} = 0,6$$`, R`$$450 \cdot 0,6 = 270$$En la empresa hay <b>270 mujeres</b>.`]],
 ["Se pesan 5 naranjas de un camión, elegidas al azar: 180, 210, 195, 205 y 190 gramos. Estima el peso medio de las naranjas del camión.", [R`$$\bar{x} = \dfrac{180 + 210 + 195 + 205 + 190}{5} = \dfrac{980}{5} = 196$$`, "Se estima un peso medio de <b>196 g</b>."]],
 ["En una encuesta al azar a 400 votantes, 140 apoyan una propuesta. Votarán 26 000 personas. ¿Cuántos votos a favor se esperan?", [R`$$\widehat{p} = \dfrac{140}{400} = 0,35$$`, R`$$0,35 \cdot 26\,000 = 9100$$Se esperan unos <b>9100 votos</b> a favor.`]],
 ["Para saber cuántos peces hay en un lago, se marcan 60 y se devuelven al agua. Días después se pescan 80 y 12 están marcados. ¿Cuántos peces hay, aproximadamente?", [R`Proporción de marcados en la muestra:$$\widehat{p} = \dfrac{12}{80} = 0,15$$`, R`En el lago hay 60 marcados.$$0,15 \cdot N = 60$$$$N = \dfrac{60}{0,15} = 400$$Hay unos <b>400 peces</b>.`]],
 ["Ana pregunta a 10 personas y Luis a 500, los dos al azar. A Ana le sale que el 60 % lee a diario, y a Luis, el 42 %. ¿De qué estimación te fías más?", ["De la de <b>Luis</b>: con una muestra más grande, la estimación suele estar más cerca del valor de la población."]]]}
]);
})();
window.TEMA.num = 11;
