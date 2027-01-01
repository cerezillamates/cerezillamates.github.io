/* 4.º ESO · Sistemas e inecuaciones */
(function(){
var R = String.raw, I = K.it, A = window.ALG, S = A.sis, inf = "+\\infty";
K.tema("4.º ESO B", "4eso.html", "Sistemas e inecuaciones", "Sistemas no lineales, inecuaciones de primer y segundo grado y sistemas de inecuaciones.", [
{t:"Sistemas no lineales", d:"Alguna ecuación tiene cuadrados, productos o raíces.",
 f:[
 ["Repaso: sistemas lineales", R`<ul><li><b>Sustitución</b>: despejo una incógnita y la pongo en la otra ecuación.</li><li><b>Igualación</b>: despejo la misma en las dos e igualo.</li><li><b>Reducción</b>: multiplico para que al sumar se vaya una.</li></ul><div class='tc-ej'><p>${S("2x + 3y = 7","x - y = 1")} Multiplico la segunda por 3 y sumo:</p>$$5x = 10$$$$x = 2 \qquad y = 1$$</div><p>En la gráfica, la solución es el <b>punto de corte</b> de las rectas.</p>`, {x:[-2,5,1],y:[-2,5,1],e:[["r",-2/3,7/3],["r",1,-1,{c:"rojo"}],["p",2,1,"(2, 1)",{c:"tinta",d:"e"}]]}],
 ["Sistemas no lineales", R`<p><b>Una es de primer grado</b>: despejo en ella y sustituyo en la otra.</p><p><b>Las dos con $x^2$ e $y^2$</b>: reducción.</p><p>Suelen salir varias soluciones. Cada $x$ va <b>con su $y$</b>.</p><div class='tc-ej'><p>${S("x + y = 1","x^2 + y^2 = 25")} Con $y = 1 - x$:</p>$$x^2 + (1 - x)^2 = 25$$$$2x^2 - 2x - 24 = 0$$$$x = 4, \; y = -3 \qquad x = -3, \; y = 4$$</div><p class='tc-ojo'>Si hay raíces o denominadores, comprueba.</p>`]],
 e:[
 ["Sustitución", R`Resuelve: ${S("x - y = 3","x \\cdot y = 10")}`, [R`Despejo en la primera.$$x = y + 3$$`, R`Sustituyo en la segunda.$$(y + 3) \cdot y = 10$$` + L.ec2(1,3,-10,"y"), R`Cada $y$, con su $x$:$$y = 2 \qquad x = 5$$$$y = -5 \qquad x = -2$$`]],
 ["Reducción", R`Resuelve: ${S("2x^2 + y^2 = 17","x^2 - y^2 = -5")}`, [R`Sumo las ecuaciones: se va $y^2$.$$3x^2 = 12$$$$x^2 = 4$$$$x = \pm 2$$`, R`Sustituyo $x^2 = 4$ en la segunda.$$4 - y^2 = -5$$$$y^2 = 9$$$$y = \pm 3$$`, R`Cuatro soluciones: <b>$(2, 3)$, $(2, -3)$, $(-2, 3)$ y $(-2, -3)$</b>.`]],
 ["Problema", "La diagonal de un rectángulo mide 5 cm y su perímetro, 14 cm. ¿Cuánto miden los lados?", [R`Lados $x$ e $y$. Con Pitágoras: ${S("x + y = 7","x^2 + y^2 = 25")}`, R`$y = 7 - x$:$$x^2 + 49 - 14x + x^2 = 25$$$$2x^2 - 14x + 24 = 0$$Divido entre 2.` + L.ec2(1,-7,12), "Los lados miden <b>4 cm y 3 cm</b>."]],
 ["Lineal", R`Resuelve: ${S("3x + 2y = 4","5x - 3y = 13")}`, [R`Reducción: la primera por 3 y la segunda por 2.$$9x + 6y = 12$$` + R`$$10x - 6y = 26$$`, R`Sumo.$$19x = 38$$$$x = 2$$`, R`Sustituyo.$$6 + 2y = 4$$$$y = -1$$La solución es $(2, -1)$.`]]],
 o:[[4],[1,2,3]],
 c:[
 [R`Resuelve: ${S("x + 2y = 1","3x - y = 10")}`, [R`$x = 1 - 2y$:$$3(1 - 2y) - y = 10$$$$3 - 7y = 10$$$$y = -1$$`, "$$x = 1 - 2 \\cdot (-1) = 3$$"]],
 [R`Resuelve: ${S("y = x + 1","x^2 + y^2 = 13")}`, [R`$$x^2 + (x + 1)^2 = 13$$$$2x^2 + 2x - 12 = 0$$Divido entre 2.` + L.ec2(1,1,-6), R`Soluciones: <b>$(2, 3)$ y $(-3, -2)$</b>.`]],
 [R`Resuelve: ${S("x + y = 9","x \\cdot y = 20")}`, [R`$y = 9 - x$:$$x(9 - x) = 20$$`, L.ec2(1,-9,20), R`Soluciones: <b>$(5, 4)$ y $(4, 5)$</b>.`]],
 [R`Resuelve: ${S("x^2 + y^2 = 10","x^2 - y^2 = 8")}`, [R`Sumo.$$2x^2 = 18$$$$x = \pm 3$$`, R`$$9 + y^2 = 10$$$$y = \pm 1$$Son <b>$(3, 1)$, $(3, -1)$, $(-3, 1)$ y $(-3, -1)$</b>.`]],
 [R`Resuelve: ${S("y = x^2 - 2x","y = x + 4")}`, [R`Igualo.$$x^2 - 2x = x + 4$$`, L.ec2(1,-3,-4), R`$y = x + 4$: las soluciones son <b>$(4, 8)$ y $(-1, 3)$</b>, los cortes de una parábola y una recta.`], {x:[-3,6,1],y:[-2,10,2],e:[["f",x=>x*x-2*x,-2.4,4.5],["r",1,4,{c:"rojo"}],["p",4,8,"(4, 8)",{k:3,c:"tinta",d:"o"}],["p",-1,3,"(−1, 3)",{k:3,c:"tinta",d:"o"}]]}],
 [R`Resuelve: ${S("\\sqrt{x} + y = 5","y = \\sqrt{x} - 1")}`, [R`Sustituyo la segunda en la primera.$$\sqrt{x} + \sqrt{x} - 1 = 5$$$$\sqrt{x} = 3$$$$x = 9$$`, R`$$y = 3 - 1 = 2$$Compruebo: $3 + 2 = 5$ ✓. La solución es $(9, 2)$.`]],
 ["Un bodeguero mezcla vino de 6 €/L con otro de 2 €/L y obtiene 315 litros a 4,40 €/L. ¿Cuántos litros usa de cada uno?", [R`${S("x + y = 315","6x + 2y = 4,4 \\cdot 315")}`, R`$4,4 \cdot 315 = 1386$. Con $y = 315 - x$:$$6x + 630 - 2x = 1386$$$$4x = 756$$$$x = 189$$`, "Usa <b>189 litros</b> del de 6 € y <b>126 litros</b> del de 2 €."]],
 ["El área de un campo rectangular es de 600 m² y se necesitan 100 m de valla para rodearlo. ¿Cuánto miden los lados?", [R`${S("2x + 2y = 100","x \\cdot y = 600")}`, R`$y = 50 - x$:$$x(50 - x) = 600$$`, L.ec2(1,-50,600), "Los lados miden <b>30 m y 20 m</b>."]]]},
{t:"Inecuaciones de primer grado", d:"La solución no es un número: es un intervalo.",
 f:[
 ["Cómo se resuelven", R`<p>Igual que una ecuación, con una diferencia:</p><div class='tc-reg'><p>Al multiplicar o dividir por un número <b>negativo</b>, el signo <b>se da la vuelta</b>.</p></div><div class='tc-ej'>$$2 - 3x \le 8$$$$-3x \le 6$$$$x \ge -2$$</div><p>La solución, de tres formas: $x \ge -2$, el intervalo $[-2, +\infty)$ y el dibujo.</p><p class='tc-ojo'>$\le$ y $\ge$: corchete y punto relleno. $<$ y $>$: paréntesis y punto hueco.</p>`, L.int(-5,3,[[-2,null,1,0]])]],
 e:[
 ["Con paréntesis", R`Resuelve: $\;5(4x - 1) \ge -4(x + 3)$`, [R`Quito paréntesis.$$20x - 5 \ge -4x - 12$$`, R`Agrupo.$$24x \ge -7$$`, R`Divido entre 24, que es positivo.$$x \ge -\dfrac{7}{24}$$$$\left[-\dfrac{7}{24}, +\infty\right)$$`]],
 ["Con denominadores", R`Resuelve: $\;\dfrac{x + 5}{4} > 2x + 3$`, [R`Multiplico por 4.$$x + 5 > 8x + 12$$`, R`$$-7x > 7$$Divido entre $-7$: el signo se da la vuelta.$$x < -1$$`, R`$$(-\infty, -1)$$`]],
 ["Casos especiales", ...I("Resuelve:", [["$2(x + 1) > 2x - 3$",R`$2 > -3$, siempre es cierto: la solución es <b>todo $\mathbb{R}$</b>.`],["$x - 4 < x - 7$",R`$-4 < -7$, nunca es cierto: <b>no tiene solución</b>.`]])],
 ["Problema", "Una tarifa de móvil cuesta 8 € al mes más 0,05 € por minuto. Otra cuesta 14 € fijos. ¿Cuándo interesa la segunda?", [R`Interesa cuando la primera es más cara.$$8 + 0,05x > 14$$`, R`$$0,05x > 6$$$$x > 120$$`, "Interesa si se habla <b>más de 120 minutos al mes</b>."]]],
 o:[[1,2,3,4]],
 c:[
 [R`Resuelve: $\;3x + 6 \ge -30$`, [R`$$3x \ge -36$$$$x \ge -12$$$$[-12, +\infty)$$`]],
 [R`Resuelve: $\;7 - 2x < 1$`, [R`$$-2x < -6$$Entre $-2$, se da la vuelta.$$x > 3$$$$(3, +\infty)$$`]],
 [R`Resuelve: $\;x - (3x + 8) > 0$`, [R`$$-2x - 8 > 0$$$$-2x > 8$$$$x < -4$$$$(-\infty, -4)$$`]],
 [R`Resuelve: $\;9 - (4 - 6x) \le 13$`, [R`$$9 - 4 + 6x \le 13$$$$6x \le 8$$$$x \le \dfrac{4}{3}$$$$\left(-\infty, \dfrac{4}{3}\right]$$`]],
 [R`Resuelve: $\;\dfrac{x}{2} - \dfrac{x - 1}{3} \ge 1$`, [R`Multiplico por 6.$$3x - 2(x - 1) \ge 6$$$$x + 2 \ge 6$$$$x \ge 4$$$$[4, +\infty)$$`]],
 [R`Resuelve: $\;\dfrac{2x - 1}{5} < \dfrac{x + 3}{2}$`, [R`Multiplico por 10.$$2(2x - 1) < 5(x + 3)$$$$4x - 2 < 5x + 15$$`, R`$$-x < 17$$$$x > -17$$$$(-17, +\infty)$$`]],
 [R`¿Qué números naturales cumplen $4x - 5 \le 2x + 3$?`, [R`$$2x \le 8$$$$x \le 4$$Los naturales <b>0, 1, 2, 3 y 4</b>.`]],
 ["Lucía tiene un 5, un 7 y un 4,5 en tres exámenes. ¿Qué nota necesita en el cuarto para que la media sea al menos 6?", [R`$$\dfrac{5 + 7 + 4,5 + x}{4} \ge 6$$`, R`$$16,5 + x \ge 24$$$$x \ge 7,5$$Necesita <b>un 7,5 o más</b>.`]]]},
{t:"Inecuaciones de segundo grado", d:"Las raíces parten la recta y se estudia el signo.",
 f:[
 ["Raíces, intervalos y signo", R`<ol class='tc-pasosf'><li>Paso todo a un lado y resuelvo la <b>ecuación</b>.</li><li>Las raíces parten la recta en intervalos.</li><li>Pruebo un número de cada intervalo y apunto el <b>signo</b>.</li><li>Elijo los intervalos que piden.</li></ol><div class='tc-ej'><p>$x^2 - x - 6 < 0$. Raíces: $-2$ y $3$.</p>` + L.sg(["-2","3"],[["$x^2 - x - 6$","+-+"]]) + R`<p>Negativo entre las raíces: $(-2, 3)$</p></div><p class='tc-ojo'>Las raíces entran solo con $\le$ o $\ge$.</p>`, {x:[-4,5,1],y:[-7,6,1],e:[["f",x=>x*x-x-6,-3.2,4.2],["l",[[-2,0],[3,0]],{c:"rojo"}],["p",-2,0,"−2",{h:1,c:"rojo",d:"no"}],["p",3,0,"3",{h:1,c:"rojo",d:"ne"}],["t",.5,-3,"−",{c:"rojo"}],["t",-3.5,3,"+"],["t",4.5,3,"+"]]}],
 ["Sin raíces o con una sola", R`<p>Si la ecuación <b>no tiene raíces</b>, la parábola no corta al eje: el signo es siempre el mismo.</p><div class='tc-ej'><p>$x^2 + 4 > 0$: siempre positivo. Solución: $\mathbb{R}$.</p><p>$x^2 + 4 \le 0$: nunca. No tiene solución.</p></div><p>Con una <b>raíz doble</b>, el signo no cambia al pasarla:</p><div class='tc-ej'><p>$(x - 3)^2 > 0$: siempre menos en 3. Solución: $\mathbb{R} - \{3\}$.</p><p>$(x - 3)^2 \le 0$: solo $x = 3$.</p></div>`],
 ["Con productos y cocientes", R`<p>Factorizo y hago una <b>tabla de signos</b> con todos los factores.</p><div class='tc-ej'><p>$\dfrac{x - 1}{x + 2} \ge 0$</p>` + L.sg(["-2","1"],[["$x - 1$","--+"],["$x + 2$","-++"],["Cociente","+-+"]]) + R`$$(-\infty, -2) \cup [1, +\infty)$$</div><p class='tc-ojo'>Lo que anula el denominador nunca entra, aunque ponga $\ge$. Y no se puede multiplicar por el denominador: no sé su signo.</p>`]],
 e:[
 ["Segundo grado", R`Resuelve: $\;-x^2 - 2x + 8 < 0$`, ["Raíces." + L.ec2(-1,-2,8), "Pruebo un número de cada intervalo: −5, 0 y 3." + L.sg(["-4","2"],[["$-x^2 - 2x + 8$","-+-"]]), R`Piden los negativos.$$(-\infty, -4) \cup (2, +\infty)$$`]],
 ["Incompleta", R`Resuelve: $\;x^2 \le 3x$`, [R`Todo a un lado, sin dividir entre $x$.$$x^2 - 3x \le 0$$$$x(x - 3) \le 0$$Raíces: 0 y 3.`, L.sg(["0","3"],[["$x(x - 3)$","+-+"]]), R`Piden negativo o cero: entran las raíces.$$[0, 3]$$`]],
 ["Sin raíces y con raíz doble", ...I("Resuelve:", [["$x^2 + x + 1 > 0$",R`$\Delta = 1 - 4 = -3$: no hay raíces. Con $x = 0$ sale 1, positivo: la solución es <b>$\mathbb{R}$</b>.`],["$x^2 - 10x + 25 \\le 0$",R`$(x - 5)^2 \le 0$. Un cuadrado no es negativo: solo vale <b>$x = 5$</b>.`]])],
 ["De grado 3", R`Resuelve: $\;x^3 - 4x \ge 0$`, [R`Factorizo.$$x(x + 2)(x - 2) \ge 0$$Raíces: −2, 0 y 2.`, L.sg(["-2","0","2"],[["$x + 2$","-+++"],["$x$","--++"],["$x - 2$","---+"],["Producto","-+-+"]]), R`$$[-2, 0] \cup [2, +\infty)$$`]],
 ["Racional", R`Resuelve: $\;\dfrac{2x + 1}{x - 3} \le 1$`, [R`Paso el 1 y hago una sola fracción.$$\dfrac{2x + 1 - (x - 3)}{x - 3} \le 0$$$$\dfrac{x + 4}{x - 3} \le 0$$`, L.sg(["-4","3"],[["$x + 4$","-++"],["$x - 3$","--+"],["Cociente","+-+"]]), R`El −4 entra; el 3, no.$$[-4, 3)$$`]]],
 o:[[1,2],[3],[4,5]],
 c:[
 [R`Resuelve: $\;x^2 - 4x + 3 > 0$`, [L.ec2(1,-4,3), L.sg(["1","3"],[["$x^2 - 4x + 3$","+-+"]]), R`$$(-\infty, 1) \cup (3, +\infty)$$`]],
 [R`Resuelve: $\;2x(x - 1) \le 0$`, [R`Raíces: 0 y 1.` + L.sg(["0","1"],[["$2x(x - 1)$","+-+"]]), "$$[0, 1]$$"]],
 I("Escribe una inecuación de segundo grado con esta solución:", [["$(-2, 5)$",R`Negativa entre las raíces: $(x + 2)(x - 5) < 0$`],["Solo el 3",R`Un cuadrado nunca es negativo: $(x - 3)^2 \le 0$`],["Ningún número","$x^2 + 1$ siempre es positivo: $x^2 + 1 < 0$"]]),
 [R`Resuelve: $\;x^2 < 16$`, [R`$$x^2 - 16 < 0$$Raíces: −4 y 4.`, "Negativo entre las raíces.$$(-4, 4)$$"]],
 [R`Resuelve: $\;x^2 + 2x + 5 < 0$`, [R`$$\Delta = 4 - 20 = -16$$No hay raíces y siempre es positivo: <b>no tiene solución</b>.`]],
 [R`Resuelve: $\;\dfrac{x + 5}{x - 1} > 0$`, [L.sg(["-5","1"],[["$x + 5$","-++"],["$x - 1$","--+"],["Cociente","+-+"]]), R`$$(-\infty, -5) \cup (1, +\infty)$$`]],
 [R`¿Para qué valores de $x$ existe $\sqrt{x^2 - 9}$?`, [R`Lo de dentro tiene que ser positivo o cero.$$x^2 - 9 \ge 0$$Raíces: −3 y 3.`, L.sg(["-3","3"],[["$x^2 - 9$","+-+"]]), R`$$(-\infty, -3] \cup [3, +\infty)$$`]],
 [R`La altura de un balón, en metros, es $h = 20t - 5t^2$. ¿Durante cuánto tiempo está a más de 15 m?`, [R`$$20t - 5t^2 > 15$$$$-5t^2 + 20t - 15 > 0$$Divido entre $-5$: se da la vuelta.$$t^2 - 4t + 3 < 0$$`, R`Raíces 1 y 3; negativo entre ellas: $(1, 3)$.<br>Está a más de 15 m <b>durante 2 segundos</b>, del 1 al 3.`]]]},
{t:"Sistemas de inecuaciones", d:"Lo que cumple todas las condiciones a la vez.",
 f:[
 ["Con una incógnita", R`<ol class='tc-pasosf'><li>Resuelvo cada inecuación por separado.</li><li>Dibujo las dos soluciones en la misma recta.</li><li>La solución es la <b>intersección</b>: donde están las dos.</li></ol><div class='tc-ej'><p>${S("x + 3 \\ge 1","2x < 8").replace("&\\ge","\\ge")}</p>$$x \ge -2 \qquad x < 4$$$$[-2, 4)$$</div><p class='tc-ojo'>Si no coinciden en nada, no tiene solución.</p>`.replace(/\$\\left.*?right\.\$/, R`$\left\{\begin{array}{l}x + 3 \ge 1\\2x < 8\end{array}\right.$`), L.int(-4,6,[[-2,null,1,0],[null,4,0,0,"rojo"]])],
 ["Con dos incógnitas", R`<p>La solución de $x + y \le 3$ es <b>medio plano</b>.</p><ol class='tc-pasosf'><li>Dibujo la <b>recta</b> $x + y = 3$ con dos puntos.</li><li>Pruebo un punto que no esté en la recta, casi siempre $(0, 0)$.</li><li>Si cumple, pinto su lado. Si no, el otro.</li></ol><div class='tc-ej'>$$0 + 0 \le 3$$<p>Es cierto: el lado del origen.</p></div><p>En un <b>sistema</b>, la solución es la zona donde coinciden todas.</p><p class='tc-ojo'>Con $\le$ o $\ge$ la recta entra. Con $<$ o $>$, no: se dibuja a trazos.</p>`, {x:[-4,5,1],y:[-3,5,1],e:[["q",[[-2,5],[6,-3],[-4,-3],[-4,5]],{c:"verde"}],["r",-1,3,{c:"rojo"}],["p",0,0,"(0, 0)",{c:"tinta",d:"so"}],["t",3.6,1.2,"x + y = 3",{c:"rojo"}]]}]],
 e:[
 ["Una incógnita", R`Resuelve: $\left\{\begin{array}{l}2x - 5 < 3\\4 - x \le 6\end{array}\right.$`, [R`Primera:$$2x < 8$$$$x < 4$$`, R`Segunda:$$-x \le 2$$$$x \ge -2$$`, R`Intersección:$$[-2, 4)$$`], L.int(-5,7,[[null,4,0,0],[-2,null,1,0,"rojo"]])],
 ["Con una de segundo grado", R`Resuelve: $\left\{\begin{array}{l}x^2 - 2x - 8 \le 0\\3x + 1 > 4\end{array}\right.$`, ["Primera." + L.ec2(1,-2,-8) + "Negativo entre las raíces: $[-2, 4]$.", R`Segunda:$$3x > 3$$$$x > 1$$`, R`Intersección:$$(1, 4]$$`]],
 ["Dos incógnitas", R`Representa la solución de $\left\{\begin{array}{l}x + y \le 4\\y \ge x\\x \ge 0\end{array}\right.$`, [R`$x + y = 4$ pasa por $(4, 0)$ y $(0, 4)$. El $(0, 0)$ cumple $0 \le 4$: su lado.`, R`$y = x$ pasa por $(0, 0)$ y $(2, 2)$. Pruebo $(0, 1)$: $1 \ge 0$, cierto: por encima de la recta.`, R`$x \ge 0$: a la derecha del eje Y.`, R`Coinciden en un <b>triángulo</b> de vértices $(0, 0)$, $(0, 4)$ y $(2, 2)$.` + G.ejes(5,[["p",[[0,0],[0,4],[2,2]],{f:"verde",c:"verde",o:.3}],["l",[[-1,5],[5,-1]],{c:"rojo",w:3}],["l",[[-5,-5],[5,5]],{c:"azul",w:3}]],{alt:"Ejes con el triángulo solución"})]]],
 o:[[1,2],[3]],
 c:[
 [R`Resuelve: $\left\{\begin{array}{l}x + 4 > 1\\3x \le 15\end{array}\right.$`, [R`$$x > -3 \qquad x \le 5$$$$(-3, 5]$$`]],
 [R`Resuelve: $\left\{\begin{array}{l}2x + 1 \ge 7\\5 - x > 4\end{array}\right.$`, [R`$$x \ge 3 \qquad x < 1$$No coinciden: <b>no tiene solución</b>.`]],
 [R`Resuelve: $\left\{\begin{array}{l}3(x - 1) \ge x + 1\\x > -2\end{array}\right.$`, [R`Primera:$$3x - 3 \ge x + 1$$$$2x \ge 4$$$$x \ge 2$$`, R`Con $x > -2$, manda la primera.$$[2, +\infty)$$`]],
 [R`Resuelve: $\left\{\begin{array}{l}x^2 - 9 < 0\\x - 1 \le 0\end{array}\right.$`, [R`Primera: $(-3, 3)$. Segunda: $x \le 1$.$$(-3, 1]$$`]],
 [R`Resuelve: $\;-1 < 2x + 3 \le 9$`, [R`Resto 3 en los tres sitios y divido entre 2.$$-4 < 2x \le 6$$$$-2 < x \le 3$$$$(-2, 3]$$`]],
 [R`¿Cuáles de los puntos $A(1, 1)$, $B(3, 0)$ y $C(-2, 1)$ cumplen $2x - y > 1$?`, [R`$A$: $2 - 1 = 1$, no es mayor que 1: <b>no</b>.`, R`$B$: $6 - 0 = 6 > 1$: <b>sí</b>.<br>$C$: $-4 - 1 = -5$: <b>no</b>.`]],
 [R`Representa la solución de $\;y > x - 2$.`, [R`La recta $y = x - 2$ pasa por $(0, -2)$ y $(2, 0)$. Con $>$, a trazos.`, R`Pruebo $(0, 0)$: $0 > -2$, cierto. Pinto el lado del origen.` + G.ejes(4,[["p",[[-2,-4],[4,2],[4,4],[-4,4],[-4,-4]],{f:"verde",c:"blanco",o:.22}],["l",[[-2,-4],[4,2]],{c:"rojo",w:4,d:1}]],{alt:"Ejes con el semiplano"})]],
 ["Un número entero cumple que su doble menos 3 es mayor que 8 y que el número más 5 es como mucho 12. ¿Qué números pueden ser?", [R`$$2x - 3 > 8 \qquad x + 5 \le 12$$$$x > 5,5 \qquad x \le 7$$`, "En $(5,5;\\ 7]$ hay dos enteros: <b>6 y 7</b>."]]]}
]);
})();
window.TEMA.num = 5;
window.TEMA.videos = [["Inecuaciones de primer grado (1)","https://youtu.be/5z9V-cDV9mI"],["Inecuaciones de primer grado (2)","https://youtu.be/AXC9GW-dL3Y"],["Inecuaciones de segundo grado (1)","https://youtu.be/Y0vfFc7onck"],["Inecuaciones de segundo grado (2)","https://youtu.be/gSs-nHIiB_c"]];
