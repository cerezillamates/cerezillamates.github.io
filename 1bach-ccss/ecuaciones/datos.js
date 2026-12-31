/* 1.º Bach CCSS · Ecuaciones y sistemas */
(function(){
var R = String.raw, I = K.it, A = window.ALG, S = A.sis;
function S3(a, b, c){ return R`$\left\{\begin{aligned}` + [a,b,c].map(function(s){ return s.replace("=", "&="); }).join(R`\\`) + R`\end{aligned}\right.$`; }
/* matriz ampliada de tres filas */
function M(F){ return R`$$\left(\begin{array}{` + "r".repeat(F[0].length - 1) + "|r}" + F.map(function(f){ return f.join(" & "); }).join(R` \\ `) + R`\end{array}\right)$$`; }
K.tema("1.º Bachillerato", "1bach-ccss.html", "Ecuaciones y sistemas", "Ecuaciones de todos los tipos, sistemas, método de Gauss y problemas.", [
{t:"Ecuaciones", d:"Polinómicas, racionales y con radicales.",
 f:[
 ["¿De qué tipo es?", R`<ul><li><b>Bicuadrada</b>, $ax^4 + bx^2 + c = 0$: cambio $x^2 = t$.</li><li><b>De grado 3 o más</b>: todo a un lado, factorizo (común, Ruffini) e igualo cada factor a 0.</li><li><b>Racional</b>: multiplico por el mcm de los denominadores.</li><li><b>Con radicales</b>: dejo sola la raíz y elevo al cuadrado.</li></ul><p class='tc-ojo'>En las racionales y en las de radicales hay que <b>comprobar</b> las soluciones.</p>`]],
 e:[
 ["Por factorización", R`Resuelve: $\;2x^3 - 3x^2 - 11x + 6 = 0$`, ["Ruffini, con 3." + A.ruffini([2,-3,-11,6],3), R`$$(x - 3)(2x^2 + 3x - 2) = 0$$`, L.ec2(2,3,-2), R`Soluciones: $3$, $\dfrac{1}{2}$ y $-2$.`]],
 ["Racional", R`Resuelve: $\;\dfrac{x}{x - 1} + \dfrac{2}{x + 1} = \dfrac{8}{x^2 - 1}$`, [R`mcm: $(x - 1)(x + 1)$.$$x(x + 1) + 2(x - 1) = 8$$`, R`$$x^2 + 3x - 10 = 0$$` + L.ec2(1,3,-10).replace(/^\$\$.*?\$\$/, ""), "Ninguna anula los denominadores: <b>2 y −5</b>."]],
 ["Con radicales", R`Resuelve: $\;\sqrt{3x + 1} - x = -3$`, [R`$$\sqrt{3x + 1} = x - 3$$$$3x + 1 = x^2 - 6x + 9$$`, L.ec2(1,-9,8), R`Con 8: $\sqrt{25} - 8 = -3$ ✓. Con 1: $\sqrt{4} - 1 = 1$ ✗.<br>La solución es <b>8</b>.`]]],
 o:[[1,2,3]],
 c:[
 [R`Resuelve: $\;x^4 - 8x^2 - 9 = 0$`, L.bic(1,-8,-9)],
 [R`Resuelve: $\;x^3 = x^2 + 12x$`, [R`$$x(x^2 - x - 12) = 0$$Una solución es 0.`, L.ec2(1,-1,-12)]],
 [R`Resuelve: $\;x^3 - 7x + 6 = 0$`, [A.ruffini([1,0,-7,6],1), "$$(x - 1)(x^2 + x - 6) = 0$$" + L.ec2(1,1,-6), "Soluciones: <b>1, 2 y −3</b>."]],
 [R`Resuelve: $\;\dfrac{x + 2}{x} = \dfrac{x}{x - 1}$`, [R`En cruz.$$(x + 2)(x - 1) = x^2$$$$x^2 + x - 2 = x^2$$$$x = 2$$`]],
 [R`Resuelve: $\;x + \sqrt{25 - x^2} = 7$`, [R`$$\sqrt{25 - x^2} = 7 - x$$$$25 - x^2 = 49 - 14x + x^2$$$$2x^2 - 14x + 24 = 0$$Divido entre 2.` + L.ec2(1,-7,12), R`Con 4: $4 + 3 = 7$ ✓. Con 3: $3 + 4 = 7$ ✓. Valen <b>las dos</b>.`]],
 ["Una papelería vende 40 agendas al mes a 20 €. Por cada euro que sube el precio, vende una menos. ¿A qué precio ingresa 864 € al mes?", [R`$x$: euros que sube el precio. Cobra $20 + x$ y vende $40 - x$.$$(20 + x)(40 - x) = 864$$`, "$$-x^2 + 20x - 64 = 0$$Cambio los signos." + L.ec2(1,-20,64), "Puede venderlas a <b>24 €</b> o a <b>36 €</b>."]],
 ["Varios amigos pagan entre todos un regalo de 180 €. Si fueran 3 más, cada uno pagaría 5 € menos. ¿Cuántos son?", [R`$$\dfrac{180}{x} - 5 = \dfrac{180}{x + 3}$$`, R`mcm: $x(x + 3)$.$$180(x + 3) - 5x(x + 3) = 180x$$$$5x^2 + 15x - 540 = 0$$Divido entre 5.` + L.ec2(1,3,-108), "Son <b>9 amigos</b>."]],
 [R`Resuelve: $\;\sqrt{2x - 1} + \sqrt{x + 4} = 6$`, [R`$$\sqrt{2x - 1} = 6 - \sqrt{x + 4}$$$$2x - 1 = 36 - 12\sqrt{x + 4} + x + 4$$`, R`$$12\sqrt{x + 4} = 41 - x$$$$144(x + 4) = 1681 - 82x + x^2$$`, L.ec2(1,-226,1105), R`Con 5: $3 + 3 = 6$ ✓. Con 221: $21 + 15 = 36$ ✗.<br>La solución es <b>5</b>.`]]]},
{t:"Exponenciales y logarítmicas", d:"La incógnita en el exponente o en el logaritmo.",
 f:[
 ["Cómo se resuelven", R`<p><b>Exponenciales</b></p><ul><li>Misma base: igualo exponentes.</li><li>Con sumas: cambio $a^x = t$.</li><li>Sin base común: tomo logaritmos.</li></ul><p><b>Logarítmicas</b></p><ul><li>Un solo logaritmo a cada lado e igualo lo de dentro.</li><li>Compruebo: no hay logaritmo de 0 ni de negativos.</li></ul><div class='tc-ej'>$$a^{x+n} = a^x \cdot a^n \qquad a^{x-n} = \dfrac{a^x}{a^n}$$</div>`]],
 e:[
 ["Cambio de variable", R`Resuelve:<br>$3^{2x} - 4 \cdot 3^{x+1} + 27 = 0$`, [R`$3^x = t$, $3^{2x} = t^2$ y $3^{x+1} = 3t$.` + L.ec2(1,-12,27,"t"), R`$$3^x = 9 \qquad x = 2$$$$3^x = 3 \qquad x = 1$$`]],
 ["Misma base", ...I("Resuelve:", [[R`$4^{x+1} = 8$`,R`$2^{2x+2} = 2^3$, así que $2x + 2 = 3$: $x = \dfrac{1}{2}$`],[R`$9^{x-1} = \dfrac{1}{27}$`,R`$3^{2x-2} = 3^{-3}$, así que $2x - 2 = -3$: $x = -\dfrac{1}{2}$`],[R`$2^{x^2-x} = 4$`,R`$x^2 - x = 2$, así que $x^2 - x - 2 = 0$: $x = 2$ y $x = -1$`]])],
 ["Logarítmica", R`Resuelve: $\;2\log x - \log (x + 6) = \log 2$`, [R`$$\log \dfrac{x^2}{x + 6} = \log 2$$`, R`$$x^2 = 2x + 12$$` + L.ec2(1,-2,-12), R`$1 - \sqrt{13}$ es negativo: no vale. La solución es $x = 1 + \sqrt{13} \approx 4,61$.`]]],
 o:[[1,2,3]],
 c:[
 I("Resuelve:", [[R`$2^{3x-1} = 32$`,"$3x - 1 = 5$: $x = 2$"],[R`$\left(\dfrac{1}{3}\right)^x = 81$`,R`$3^{-x} = 3^4$: $x = -4$`],[R`$7^{x^2-4} = 1$`,R`$x^2 - 4 = 0$: $x = \pm 2$`]]),
 [R`Resuelve: $\;2^{x+1} + 2^{x-1} = 20$`, [R`$$2 \cdot 2^x + \dfrac{2^x}{2} = 20$$Por 2:$$5 \cdot 2^x = 40$$$$2^x = 8$$$$x = 3$$`]],
 [R`Resuelve: $\;4^x - 5 \cdot 2^x + 4 = 0$`, [R`$2^x = t$.` + L.ec2(1,-5,4,"t"), R`$$2^x = 4 \qquad x = 2$$$$2^x = 1 \qquad x = 0$$`]],
 [R`Resuelve: $\;e^{2x} = 10$`, [R`Tomo $\ln$.$$2x = \ln 10$$$$x = \dfrac{\ln 10}{2} \approx 1,15$$`]],
 I("Resuelve:", [[R`$\ln (x - 2) = 0$`,"$x - 2 = 1$: $x = 3$"],[R`$\log (x^2) = 4$`,R`$x^2 = 10^4$: $x = \pm 100$`]]),
 [R`Resuelve: $\;\log (x + 3) + \log x = 1$`, [R`$$x^2 + 3x = 10$$`, L.ec2(1,3,-10), R`$\log(-5)$ no existe: la solución es <b>2</b>.`]],
 [R`Resuelve: $\;\log (5x) - \log (x - 1) = 1$`, [R`$$\dfrac{5x}{x - 1} = 10$$$$5x = 10x - 10$$$$x = 2$$`]],
 [R`Una población de 5000 aves disminuye un 6 % cada año. ¿Cuántos años tardará en ser menor que 3000?`, [R`$$5000 \cdot 0,94^t = 3000$$$$0,94^t = 0,6$$`, R`$$t = \dfrac{\log 0,6}{\log 0,94} \approx 8,26$$A los <b>9 años</b> ya será menor.`]]]},
{t:"Sistemas y método de Gauss", d:"De dos y de tres incógnitas.",
 f:[
 ["El método de Gauss", R`<p>Quiero dejar el sistema <b>escalonado</b>: la segunda ecuación sin $x$ y la tercera sin $x$ ni $y$.</p><p>Escribo solo los números, en una <b>matriz</b>. Puedo:</p><ul><li>Cambiar filas de sitio.</li><li>Multiplicar o dividir una fila por un número que no sea 0.</li><li>Sumarle a una fila otra multiplicada por un número.</li></ul><div class='tc-ej'>` + S3("x + y + z = 6","y + 2z = 8","3z = 9") + R`<p>De abajo arriba: $z = 3$, $y = 2$, $x = 1$.</p></div>`],
 ["¿Cuántas soluciones tiene?", R`<p>Miro la última fila cuando está escalonado:</p><ul><li>$3z = 9$: una solución. <b>Compatible determinado</b> (S.C.D.).</li><li>$0 = 0$: infinitas. <b>Compatible indeterminado</b> (S.C.I.). Llamo $t$ a una incógnita.</li><li>$0 = 5$: ninguna. <b>Incompatible</b> (S.I.).</li></ul><p>Con dos incógnitas: rectas que se cortan, coincidentes o paralelas.</p>`]],
 e:[
 ["Gauss, una solución", "Resuelve por Gauss: " + S3("x + y + z = 6","2x - y + z = 3","x + 2y - z = 2"), ["Escribo la matriz." + M([[1,1,1,6],[2,-1,1,3],[1,2,-1,2]]), R`Quito la $x$: $F_2 - 2F_1$ y $F_3 - F_1$.` + M([[1,1,1,6],[0,-3,-1,-9],[0,1,-2,-4]]), R`Quito la $y$: $3F_3 + F_2$.` + M([[1,1,1,6],[0,-3,-1,-9],[0,0,-7,-21]]), R`De abajo arriba.$$-7z = -21$$$$z = 3$$`, R`$$-3y - 3 = -9$$$$y = 2$$`, R`$$x + 2 + 3 = 6$$$$x = 1$$La solución es $(1, 2, 3)$: <b>S.C.D.</b>`]],
 ["Gauss, infinitas soluciones", "Resuelve por Gauss: " + S3("x + y - z = 1","2x + 3y + z = 4","3x + 4y = 5"), [M([[1,1,-1,1],[2,3,1,4],[3,4,0,5]]), R`$F_2 - 2F_1$ y $F_3 - 3F_1$:` + M([[1,1,-1,1],[0,1,3,2],[0,1,3,2]]), R`$F_3 - F_2$:` + M([[1,1,-1,1],[0,1,3,2],[0,0,0,0]]), R`$0 = 0$: <b>S.C.I.</b> Llamo $z = t$.$$y = 2 - 3t$$`, R`$$x = 1 - y + z = 1 - (2 - 3t) + t = -1 + 4t$$Soluciones: $(-1 + 4t, \; 2 - 3t, \; t)$.`]],
 ["Gauss, sin solución", "Resuelve por Gauss: " + S3("x - y + z = 2","x + y + 3z = 1","2x + 4z = 5"), [M([[1,-1,1,2],[1,1,3,1],[2,0,4,5]]), R`$F_2 - F_1$ y $F_3 - 2F_1$:` + M([[1,-1,1,2],[0,2,2,-1],[0,2,2,1]]), R`$F_3 - F_2$:` + M([[1,-1,1,2],[0,2,2,-1],[0,0,0,2]]), "$0 = 2$ es imposible: no tiene solución, <b>S.I.</b>"]]],
 o:[[1],[2,3]],
 c:[
 ["Resuelve: " + S("2x + 3y = 1","4x - y = 9"), [R`La segunda por 3 y sumo.$$14x = 28$$$$x = 2$$`, "$$8 - y = 9$$$$y = -1$$"]],
 ["Resuelve: " + S("x^2 + y^2 = 20","x + y = 6"), [R`$y = 6 - x$:$$2x^2 - 12x + 16 = 0$$Divido entre 2.` + L.ec2(1,-6,8), "Soluciones: <b>$(4, 2)$ y $(2, 4)$</b>."]],
 ["Resuelve: " + S3("x + 2y - z = 3","y + z = 4","2z = 6"), ["De abajo arriba.$$z = 3$$$$y = 1$$$$x + 2 - 3 = 3$$$$x = 4$$"]],
 ["Resuelve por Gauss: " + S3("x + y + z = 4","x - y + 2z = 9","2x + y - z = 0"), [M([[1,1,1,4],[1,-1,2,9],[2,1,-1,0]]), "$F_2 - F_1$ y $F_3 - 2F_1$:" + M([[1,1,1,4],[0,-2,1,5],[0,-1,-3,-8]]), "$2F_3 - F_2$:" + M([[1,1,1,4],[0,-2,1,5],[0,0,-7,-21]]), R`$$z = 3$$$$-2y + 3 = 5$$$$y = -1$$$$x = 4 + 1 - 3 = 2$$La solución es $(2, -1, 3)$: <b>S.C.D.</b>`]],
 ["Clasifica y resuelve: " + S3("x + y + z = 3","2x + 2y + 2z = 7","x - y = 0"), ["$F_2 - 2F_1$:$$0 = 1$$Es imposible: <b>S.I.</b>, no tiene solución."]],
 ["Clasifica y resuelve: " + S3("x - 2y + z = 0","2x - 4y + 2z = 0","x + y - 2z = 3"), [R`La segunda es el doble de la primera: sobra. $F_3 - F_1$:$$3y - 3z = 3$$$$y = 1 + z$$`, R`Con $z = t$: $y = 1 + t$ y$$x = 2y - z = 2 + 2t - t = 2 + t$$<b>S.C.I.</b>: $(2 + t, \; 1 + t, \; t)$.`]],
 ["Resuelve: " + S(R`2^x + 2^y = 12`,R`2^x - 2^y = 4`), [R`Sumo.$$2 \cdot 2^x = 16$$$$2^x = 8$$$$x = 3$$`, R`$$2^y = 12 - 8 = 4$$$$y = 2$$`]],
 ["Resuelve: " + S(R`\log x + \log y = 3`,R`\log x - \log y = 1`), [R`Sumo.$$2\log x = 4$$$$\log x = 2$$$$x = 100$$`, R`$$\log y = 3 - 2 = 1$$$$y = 10$$`]]]},
{t:"Problemas con sistemas", d:"Del enunciado a las ecuaciones.",
 f:[
 ["Plantear", R`<ol class='tc-pasosf'><li><b>Incógnitas</b>: escribo qué es $x$, qué es $y$ y qué es $z$, con sus unidades.</li><li>Una <b>ecuación</b> por cada dato.</li><li>Resuelvo.</li><li>Compruebo con el enunciado y contesto con una <b>frase</b>.</li></ol><div class='tc-ej'><p>«El doble de A más B son 12»: $2x + y = 12$</p><p>«A es 3 menos que B»: $x = y - 3$</p><p>«A es el 40 % de B»: $x = 0,4y$</p><p>«A supera en 5 a la suma de B y C»: $x = y + z + 5$</p></div>`]],
 e:[
 ["Tres incógnitas", "En un cine hay 100 personas entre hombres, mujeres y niños. Los niños son la cuarta parte de los adultos y hay 10 mujeres más que hombres. ¿Cuántos hay de cada?", [R`$x$ hombres, $y$ mujeres y $z$ niños.<br>` + S3("x + y + z = 100","x + y = 4z","y = x + 10"), R`La segunda en la primera:$$4z + z = 100$$$$z = 20$$`, R`Queda $x + y = 80$, con $y = x + 10$.$$2x + 10 = 80$$$$x = 35$$`, "Hay <b>35 hombres, 45 mujeres y 20 niños</b>."]],
 ["Con dinero", "Una tienda vende camisetas a 10 €, pantalones a 25 € y zapatos a 40 €. Un día vende 30 artículos por 660 €, y tantos pantalones como camisetas y zapatos juntos, menos 6. ¿Cuántos vende de cada?", [R`$x$ camisetas, $y$ pantalones y $z$ zapatos.<br>` + S3("x + y + z = 30","10x + 25y + 40z = 660","y = x + z - 6"), R`$x + z = y + 6$ en la primera:$$2y + 6 = 30$$$$y = 12$$`, R`$$x + z = 18$$$$10x + 40z = 660 - 300 = 360$$`, R`$x = 18 - z$:$$180 + 30z = 360$$$$z = 6$$`, 'Vende <b>12 camisetas, 12 pantalones y 6 zapatos</b>.']],
 ["Inversión", "Se invierten 20 000 € en tres fondos, A, B y C, que dan un 2 %, un 4 % y un 5 %. En total se ganan 710 €. En A se pone lo mismo que en B y C juntos, menos 4000 €. ¿Cuánto en cada uno?", [R`` + S3("x + y + z = 20\\,000","0,02x + 0,04y + 0,05z = 710","x = y + z - 4000"), R`$y + z = x + 4000$ en la primera:$$2x = 16\,000$$$$x = 8000$$`, R`Queda:$$y + z = 12\,000$$$$0,04y + 0,05z = 710 - 160 = 550$$`, R`$y = 12\,000 - z$:$$480 + 0,01z = 550$$$$z = 7000$$`, "En A, <b>8000 €</b>; en B, <b>5000 €</b>, y en C, <b>7000 €</b>."]]],
 o:[[1,2,3]],
 c:[
 ["Dos cafés y tres tostadas cuestan 9,30 €. Un café y dos tostadas, 5,70 €. ¿Cuánto cuesta cada cosa?", [S("2x + 3y = 9,3","x + 2y = 5,7"), R`El doble de la segunda menos la primera.$$y = 11,4 - 9,3 = 2,1$$$$x = 5,7 - 4,2 = 1,5$$El café cuesta <b>1,50 €</b> y la tostada, <b>2,10 €</b>.`]],
 ["Las edades de una madre y su hija suman 50 años. Hace 5 años, la madre tenía 4 veces la edad de la hija. ¿Qué edad tienen?", [S("x + y = 50","x - 5 = 4(y - 5)"), R`$x = 50 - y$:$$45 - y = 4y - 20$$$$y = 13$$La madre tiene <b>37 años</b> y la hija, <b>13</b>.`]],
 ["Se mezclan café de 8 €/kg y café de 12 €/kg para tener 40 kg a 9,50 €/kg. ¿Cuántos kilos de cada uno?", [S("x + y = 40",R`8x + 12y = 9,5 \cdot 40`), R`$$8x + 12(40 - x) = 380$$$$-4x = -100$$$$x = 25$$Hacen falta <b>25 kg</b> del de 8 € y <b>15 kg</b> del de 12 €.`]],
 ["En un examen de 20 preguntas, cada acierto suma 0,5 puntos y cada fallo resta 0,25. Ana contesta todas y saca un 7. ¿Cuántas ha acertado?", [S("x + y = 20","0,5x - 0,25y = 7"), R`$$0,5x - 0,25(20 - x) = 7$$$$0,75x = 12$$$$x = 16$$Ha acertado <b>16</b>.`]],
 ["Un número de dos cifras suma 11 y, si se cambian de sitio, aumenta en 27. ¿Qué número es?", [R`$x$ decenas e $y$ unidades: el número es $10x + y$.<br>` + S("x + y = 11","10y + x = 10x + y + 27"), R`$$9y - 9x = 27$$$$y - x = 3$$Con $x + y = 11$: $y = 7$ y $x = 4$. Es el <b>47</b>.`]],
 ["Tres amigos tienen 60 € entre los tres. Ana tiene el doble que Luis, y Eva, 10 € más que Luis. ¿Cuánto tiene cada uno?", [S3("x + y + z = 60","x = 2y","z = y + 10"), R`$$2y + y + y + 10 = 60$$$$y = 12,5$$Ana tiene <b>25 €</b>, Luis <b>12,50 €</b> y Eva <b>22,50 €</b>.`]],
 ["Una empresa tiene 480 trabajadores en tres sedes, A, B y C. Los de B son el 40 % de los de A, y en C hay 60 menos que en B. ¿Cuántos hay en cada sede?", [S3("x + y + z = 480","y = 0,4x","z = y - 60"), R`Todo con $x$: $z = 0,4x - 60$.$$x + 0,4x + 0,4x - 60 = 480$$$$1,8x = 540$$$$x = 300$$`, "Hay <b>300 en A, 120 en B y 60 en C</b>."]],
 ["Un hotel tiene habitaciones individuales, dobles y triples: 50 habitaciones y 95 camas. Hay tantas dobles como la suma de individuales y triples. ¿Cuántas hay de cada?", [S3("x + y + z = 50","x + 2y + 3z = 95","y = x + z"), R`$$2y = 50$$$$y = 25$$`, R`$$x + z = 25$$$$x + 3z = 45$$$$2z = 20$$$$z = 10$$Hay <b>15 individuales, 25 dobles y 10 triples</b>.`]]]}
]);
})();
window.TEMA.num = 4;
