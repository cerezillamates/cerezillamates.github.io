/* 1.º Bach CCSS · Estadística bidimensional. Las tablas y las cuentas las hace L.dos() (bachi.js) */
(function(){
var R = String.raw, I = K.it, n = function(v){ return L.n(v, 2); }, t = function(v){ return n(v).replace("{,}", ","); };
function datos(a, X, b, Y){ return TABLA([[a].concat(X.map(t)), [b].concat(Y.map(t))]); }
var A = L.dos([1,2,3,4,5],[2,4,5,4,5]), B = L.dos([2,4,6,8,10],[9,8,6,5,2]), C = L.dos([1,3,5,7],[10,14,16,20]), D = L.dos([10,20,30,40,50],[3,5,4,8,10]), E = L.dos([20,30,40,50],[7,6,4,3]);
function est(o, x){ return "$$y = " + n(+o.b.toFixed(2)) + R` \cdot ` + n(x) + L.mas(+o.a.toFixed(2)) + R` \approx ` + n(+o.b.toFixed(2) * x + +o.a.toFixed(2)) + "$$"; }
K.tema("1.º Bachillerato", "1bach-ccss.html", "Estadística bidimensional", "Dos variables a la vez: tablas, covarianza, correlación y recta de regresión.", [
{t:"Tablas y covarianza", d:"Tablas de doble entrada, distribuciones marginales y condicionadas, y parámetros.",
 f:[
 ["Tablas de doble entrada", R`<p>En cada casilla, cuántas veces salen juntos los dos valores.</p>${TABLA([["Hermanos \\ Mascotas",0,1,2,"Total"],["0",6,3,1,"<b>10</b>"],["1",8,9,3,"<b>20</b>"],["2",2,4,4,"<b>10</b>"],["Total","<b>16</b>","<b>16</b>","<b>8</b>","<b>40</b>"]])}<ul><li><b>Marginales</b>: los totales. La de hermanos es 10, 20 y 10.</li><li><b>Condicionada</b>: una sola fila o columna. Las mascotas de quienes tienen 1 hermano: 8, 9 y 3.</li></ul><p><b>Independientes</b>: si las condicionadas tienen todas las mismas frecuencias relativas.</p>`.replace("\\ Mascotas","y mascotas")],
 ["Medias, desviaciones y covarianza", R`<div class='tc-par'><div class='tc-reg'>$$\bar{x} = \dfrac{\sum x_i}{N}$$$$\sigma_x = \sqrt{\dfrac{\sum x_i^2}{N} - \bar{x}^2}$$</div><div class='tc-reg'>$$\bar{y} = \dfrac{\sum y_i}{N}$$$$\sigma_y = \sqrt{\dfrac{\sum y_i^2}{N} - \bar{y}^2}$$</div></div><p><b>Covarianza</b>:</p><div class='tc-reg'>$$\sigma_{xy} = \dfrac{\sum x_i y_i}{N} - \bar{x} \cdot \bar{y}$$</div><ul><li>Positiva: al subir una, sube la otra.</li><li>Negativa: al subir una, baja la otra.</li></ul><p class='tc-ojo'>Hago siempre la tabla con las columnas $x$, $y$, $x^2$, $y^2$ y $x \cdot y$.</p>`]],
 e:[
 ["Marginales y condicionadas", "Con la tabla de la ficha, de hermanos y mascotas de 40 estudiantes: <ol><li>a) ¿Cuántas mascotas tienen de media?</li><li>b) ¿Y los que tienen 2 hermanos?</li><li>c) ¿Son independientes las dos variables?</li></ol>", [R`a) Marginal de mascotas: 16, 16 y 8.$$\dfrac{0 \cdot 16 + 1 \cdot 16 + 2 \cdot 8}{40} = 0,8$$`, R`b) Condicionada: 2, 4 y 4.$$\dfrac{0 \cdot 2 + 1 \cdot 4 + 2 \cdot 4}{10} = 1,2$$`, "c) Los que tienen 2 hermanos tienen más mascotas: <b>no son independientes</b>."]],
 ["Todos los parámetros", "Horas de estudio a la semana, $x$, y nota, $y$, de cinco estudiantes. Halla las medias, las desviaciones típicas y la covarianza." + datos("$x$",[1,2,3,4,5],"$y$",[2,4,5,4,5]), [A.tabla, A.medias, A.desv, A.covar + "Es positiva: a más horas, más nota."]]],
 o:[[1],[2]],
 c:[
 ["Completa la tabla y escribe la distribución marginal del transporte:" + TABLA([["","Bus","Coche","A pie","Total"],["Mañana",12,8,"?",30],["Tarde","?",6,4,"?"],["Total",20,"?","?",48]]), [TABLA([["","Bus","Coche","A pie","Total"],["Mañana",12,8,"<b>10</b>",30],["Tarde","<b>8</b>",6,4,"<b>18</b>"],["Total",20,"<b>14</b>","<b>14</b>",48]]), "Marginal: 20 en bus, 14 en coche y 14 a pie."]],
 ["Con la tabla anterior, ¿qué tanto por ciento de los de la tarde va en bus? ¿Y de los que van en bus, cuántos son de la tarde?", [R`$$\dfrac{8}{18} \approx 0,444 = 44,4 \%$$`, R`$$\dfrac{8}{20} = 0,4 = 40 \%$$`]],
 ["Halla las medias y la covarianza:" + datos("$x$",[1,3,5,7],"$y$",[10,14,16,20]), [C.tabla, C.medias, C.covar]],
 ["Halla las medias y las desviaciones típicas:" + datos("$x$",[1,3,5,7],"$y$",[10,14,16,20]), [C.tabla, C.medias, C.desv]],
 ["Halla la covarianza. ¿Qué dice su signo?" + datos("$x$",[2,4,6,8,10],"$y$",[9,8,6,5,2]), [B.tabla, B.medias, B.covar + "Negativa: al subir $x$, baja $y$."]],
 [R`Con 10 pares de datos, $\sum x = 50$, $\sum y = 80$ y $\sum xy = 430$. Halla la covarianza.`, [R`$$\bar{x} = 5 \qquad \bar{y} = 8$$$$\sigma_{xy} = \dfrac{430}{10} - 5 \cdot 8 = 3$$`]],
 [R`Con 5 pares de datos, $\sum x = 30$ y $\sum x^2 = 200$. Halla $\bar{x}$ y $\sigma_x$.`, [R`$$\bar{x} = 6 \qquad \sigma_x = \sqrt{\dfrac{200}{5} - 6^2} = \sqrt{4} = 2$$`]],
 ["La covarianza entre la altura en metros y el peso es 1,2. Si la altura se da en centímetros, ¿cuánto vale? ¿Quiere decir que ahora están más relacionados?", ["Cada altura se multiplica por 100, y la covarianza también: <b>120</b>.", "La relación es la misma. Por eso hace falta un número sin unidades: el <b>coeficiente de correlación</b>."]]]},
{t:"Correlación", d:"Lo fuerte que es la relación entre las dos variables.",
 f:[
 ["El coeficiente de Pearson", R`<div class='tc-reg'>$$r = \dfrac{\sigma_{xy}}{\sigma_x \cdot \sigma_y}$$</div><p>Está siempre entre $-1$ y $1$ y no tiene unidades.</p><ul><li>$r = 1$ o $r = -1$: todos los puntos están en una recta.</li><li>Cerca de $1$ o de $-1$: correlación <b>fuerte</b>.</li><li>Cerca de $0$: <b>débil</b>, o no hay relación <b>lineal</b>.</li></ul><p>El signo es el de la covarianza.</p><p><b>Coeficiente de determinación</b>, $r^2$: qué parte de lo que cambia $y$ se explica con $x$.</p><p class='tc-ojo'>Correlación no es causa: puede haber otra variable detrás.</p>`, A.g("Horas de estudio","Nota",[0,6,1],[0,6,1],1)]],
 e:[
 ["Calcular r", "Calcula e interpreta el coeficiente de correlación:" + datos("$x$",[2,4,6,8,10],"$y$",[9,8,6,5,2]), [B.tabla, B.medias, B.desv, B.covar, B.corr + "Está muy cerca de $-1$: correlación <b>negativa y muy fuerte</b>."]],
 ["Interpretar", "Se estudian la edad, el sueldo y las horas de deporte de un grupo. Entre la edad y el sueldo, $r = 0,72$. Entre la edad y el deporte, $r = -0,85$. <ol><li>a) ¿Qué relación es más fuerte?</li><li>b) ¿Qué parte del cambio en las horas de deporte se explica con la edad?</li></ol>", ["a) La de la edad con el <b>deporte</b>: $0,85$ está más cerca de 1. El signo solo dice que baja.", R`b) $$r^2 = 0,85^2 = 0,7225$$Un <b>72,25 %</b>.`]]],
 o:[[1,2]],
 c:[
 [R`Si $\sigma_{xy} = 12$, $\sigma_x = 4$ y $\sigma_y = 5$, calcula $r$ e interprétalo.`, [R`$$r = \dfrac{12}{4 \cdot 5} = 0,6$$Positiva, ni fuerte ni débil: <b>moderada</b>.`]],
 ["Calcula $r$:" + datos("$x$",[1,3,5,7],"$y$",[10,14,16,20]), [C.tabla, C.medias, C.desv, C.covar, C.corr + "<b>Positiva y muy fuerte</b>."]],
 ["Calcula $r$:" + datos("$x$",[20,30,40,50],"$y$",[7,6,4,3]), [E.tabla, E.medias, E.desv, E.covar, E.corr + "<b>Negativa y muy fuerte</b>."]],
 ["Ordena estas correlaciones de más débil a más fuerte: $0,4$, $-0,95$, $0,8$, $-0,1$", ["Miro lo cerca que están de 1 o de $-1$.$$-0,1 \\qquad 0,4 \\qquad 0,8 \\qquad -0,95$$"]],
 [R`Si $r = -0,9$, $\sigma_x = 2$ y $\sigma_y = 5$, ¿cuánto vale la covarianza?`, [R`$$\sigma_{xy} = r \cdot \sigma_x \cdot \sigma_y = -0,9 \cdot 2 \cdot 5 = -9$$`]],
 ["Los puntos $(1, 1)$, $(2, 4)$, $(3, 9)$, $(4, 4)$ y $(5, 1)$ tienen $r = 0$. ¿No tienen ninguna relación?", [R`No tienen relación <b>lineal</b>. Suben y bajan: tienen otra forma. $r$ solo mide si están cerca de una <b>recta</b>.`], {x:[0,6,1],y:[0,10,1],e:[["p",1,1,""],["p",2,4,""],["p",3,9,""],["p",4,4,""],["p",5,1,""]]}],
 ["Cuantos más bomberos van a un incendio, mayores son los daños. ¿Los bomberos causan los daños?", ["<b>No</b>. Las dos cosas dependen de otra: el <b>tamaño del incendio</b>."]],
 ["Todos los puntos de una nube están en la recta $y = -3x + 20$. ¿Cuánto vale $r$?", ["Están en una recta que decrece: $r = -1$."]]]},
{t:"Recta de regresión", d:"La recta que mejor se ajusta, para estimar.",
 f:[
 ["La recta de regresión", R`<p>De $y$ sobre $x$, para estimar $y$ sabiendo $x$:</p><div class='tc-reg'>$$y - \bar{y} = \dfrac{\sigma_{xy}}{\sigma_x^2} \cdot (x - \bar{x})$$</div><p>Pasa por $(\bar{x}, \bar{y})$. Con los datos de horas y nota:</p>` + A.reg + R`<p>Para estimar $x$ sabiendo $y$, se usa la de $x$ sobre $y$, con $\sigma_y^2$.</p><p><b>¿Me fío?</b> Sí, si $|r|$ está cerca de 1 y el valor está <b>entre los datos</b>.</p>`, A.g("Horas de estudio","Nota",[0,6,1],[0,6,1],1)]],
 e:[
 ["Hallar la recta y estimar", "Gasto en publicidad, $x$, y ventas, $y$, en miles de euros:" + datos("$x$",[10,20,30,40,50],"$y$",[3,5,4,8,10]) + "Halla la recta de regresión y estima las ventas con 35 000 € de publicidad. ¿Es fiable?", [D.tabla, D.medias, D.desv + D.covar, "Recta:" + D.reg, "Para $x = 35$:" + est(D, 35) + "Unos <b>" + t(+D.b.toFixed(2) * 35 + +D.a.toFixed(2)) + " miles de euros</b>.", D.corr + "$r$ está cerca de 1 y 35 está entre los datos: <b>es fiable</b>."], D.g("Publicidad (miles de €)","Ventas (miles de €)",[0,60,10],[0,12,2],1,4)],
 ["Con los parámetros", R`En un grupo, la altura tiene media 170 cm y desviación típica 8, y el peso, media 68 kg y desviación típica 10. El coeficiente de correlación es $0,8$. Estima el peso de alguien de 180 cm.`, [R`$$\sigma_{xy} = 0,8 \cdot 8 \cdot 10 = 64$$`, R`$$y - 68 = \dfrac{64}{8^2} \cdot (x - 170)$$$$y = x - 102$$`, R`$$180 - 102 = 78$$Unos <b>78 kg</b>.`]]],
 o:[[1,2]],
 c:[
 ["Halla la recta de regresión de $y$ sobre $x$:" + datos("$x$",[1,3,5,7],"$y$",[10,14,16,20]), [C.tabla, C.medias, C.covar + R`$$\sigma_x^2 = \dfrac{84}{4} - 4^2 = 5$$`, C.reg]],
 ["Con datos de $x = 1$ a $x = 7$ ha salido la recta $y = " + n(+C.b.toFixed(2)) + "x" + L.mas(+C.a.toFixed(2)) + "$, con $r \\approx " + n(+C.r.toFixed(2)) + "$. Estima $y$ para $x = 4$ y para $x = 30$. ¿Cuál es más fiable?", [est(C, 4) + est(C, 30), "La de <b>$x = 4$</b>: está entre los datos. 30 está muy lejos."]],
 ["Precio de un producto, $x$ (€), y unidades vendidas, $y$ (cientos):" + datos("$x$",[20,30,40,50],"$y$",[7,6,4,3]) + "Halla la recta y estima las ventas a 45 €.", [E.tabla, E.medias, E.covar + R`$$\sigma_x^2 = \dfrac{5400}{4} - 35^2 = 125$$`, E.reg, est(E, 45) + "Unas <b>360 unidades</b>."]],
 [R`$\bar{x} = 10$, $\bar{y} = 25$, $\sigma_x = 2$ y $\sigma_{xy} = 6$. Escribe la recta de regresión de $y$ sobre $x$.`, [R`$$y - 25 = \dfrac{6}{4}(x - 10)$$$$y = 1,5x + 10$$`]],
 ["La recta de regresión es $y = -2x + 50$. ¿Qué signo tiene $r$? Si $\\bar{x} = 12$, ¿cuánto vale $\\bar{y}$?", [R`La pendiente tiene el signo de la covarianza: $r$ es <b>negativo</b>.`, R`Pasa por $(\bar{x}, \bar{y})$.$$\bar{y} = -2 \cdot 12 + 50 = 26$$`]],
 [R`$\bar{x} = 6$, $\bar{y} = 40$, $\sigma_x = 3$, $\sigma_y = 5$ y $r = 0,9$. Estima $y$ para $x = 8$.`, [R`$$\sigma_{xy} = 0,9 \cdot 3 \cdot 5 = 13,5$$$$y - 40 = \dfrac{13,5}{9}(x - 6)$$`, R`$$40 + 1,5 \cdot 2 = 43$$`]],
 ["Con $y = 0,6x + 20$ se estima el gasto semanal en comida de una familia, en euros, según sus ingresos semanales, $x$. ¿Cuánto gasta una que ingresa 400 €? ¿Qué quiere decir el 0,6?", [R`$$0,6 \cdot 400 + 20 = 260$$Unos <b>260 €</b>.`, "Por cada euro más de ingresos, gasta de media <b>0,60 €</b> más en comida."]],
 ["Con $r = 0,15$, alguien usa la recta de regresión para estimar. ¿Qué le dices?", ["Que no sirve de mucho: la correlación es muy <b>débil</b> y los puntos están lejos de la recta."]]]}
]);
})();
window.TEMA.num = 8;
