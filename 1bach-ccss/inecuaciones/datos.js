/* 1.º Bach CCSS · Inecuaciones */
(function(){
var R = String.raw, I = K.it;
function SI(){ return R`$\left\{\begin{array}{l}` + [].slice.call(arguments).join(R`\\`) + R`\end{array}\right.$`; }
/* región: polígono, rectas [[punto, punto, color]], puntos y ventana */
function Z(P, rs, V, m, n){ return {x:[-1,m||9,1],y:[-1,n||9,1],e:[["q",P,{c:"verde",o:.28}]].concat(rs.map(function(r, i){ return ["r", r[0], r[1], {c: ["rojo","azul","ambar"][i]}]; }), (V || []).map(function(v){ return ["p", v[0], v[1], "(" + v[0] + ", " + v[1] + ")", {c:"tinta",d:v[2]||"ne"}]; }))}; }
K.tema("1.º Bachillerato", "1bach-ccss.html", "Inecuaciones y sistemas de inecuaciones", "De primer y segundo grado, racionales, sistemas y regiones del plano.", [
{t:"Primer y segundo grado", d:"La solución es un intervalo o una unión de intervalos.",
 f:[
 ["Primer grado", R`<p>Se resuelve como una ecuación.</p><div class='tc-reg'><p>Al multiplicar o dividir por un <b>negativo</b>, el signo se da la vuelta.</p></div><div class='tc-ej'>$$3 - 2x < 9$$$$-2x < 6$$$$x > -3$$$$(-3, +\infty)$$</div><p class='tc-ojo'>Corchete si el extremo entra, $\le$ o $\ge$; paréntesis si no.</p>`],
 ["Segundo grado y mayores", R`<ol class='tc-pasosf'><li>Todo a un lado y <b>factorizo</b>.</li><li>Las raíces parten la recta.</li><li><b>Tabla de signos</b>.</li><li>Elijo los intervalos que piden.</li></ol><p>En la de segundo grado, también con la <b>parábola</b>: positiva donde está por encima del eje X.</p><div class='tc-ej'><p>$x^2 - 2x - 3 \le 0$. Raíces: $-1$ y $3$.</p>$$[-1, 3]$$</div>`, {x:[-3,5,1],y:[-5,5,1],e:[["f",x=>x*x-2*x-3,-2.1,4.1],["l",[[-1,0],[3,0]],{c:"rojo"}],["p",-1,0,"",{c:"rojo"}],["p",3,0,"",{c:"rojo"}]]}]],
 e:[
 ["Con denominadores", R`Resuelve: $\;\dfrac{x - 1}{2} - \dfrac{2x + 1}{3} > 1$`, [R`Multiplico por 6.$$3(x - 1) - 2(2x + 1) > 6$$$$-x - 5 > 6$$`, R`$$-x > 11$$$$x < -11$$$$(-\infty, -11)$$`]],
 ["Segundo grado", R`Resuelve: $\;x(x + 1) > 12$`, [R`$$x^2 + x - 12 > 0$$`, L.ec2(1,1,-12), R`La parábola se abre hacia arriba: está por encima del eje X fuera de las raíces.$$(-\infty, -4) \cup (3, +\infty)$$`]],
 ["Grado 3", R`Resuelve: $\;x^3 - 2x^2 - 3x \le 0$`, [R`$$x(x^2 - 2x - 3) = x(x + 1)(x - 3)$$Raíces: −1, 0 y 3.`, L.sg(["-1","0","3"],[["$x + 1$","-+++"],["$x$","--++"],["$x - 3$","---+"],["Producto","-+-+"]]), R`$$(-\infty, -1] \cup [0, 3]$$`]]],
 o:[[1],[2,3]],
 c:[
 [R`Resuelve: $\;5 - 3(x + 2) \ge x + 7$`, [R`$$-3x - 1 \ge x + 7$$$$-4x \ge 8$$$$x \le -2$$$$(-\infty, -2]$$`]],
 [R`Resuelve: $\;\dfrac{3x - 2}{4} \le \dfrac{x + 1}{2}$`, [R`Por 4:$$3x - 2 \le 2x + 2$$$$x \le 4$$$$(-\infty, 4]$$`]],
 [R`Resuelve: $\;x^2 + 3x - 10 < 0$`, [L.ec2(1,3,-10), "Negativo entre las raíces.$$(-5, 2)$$"]],
 [R`Resuelve: $\;-x^2 + 6x - 9 < 0$`, [R`$$-(x - 3)^2 < 0$$Es negativo siempre, menos en $x = 3$, que vale 0.$$\mathbb{R} - \{3\}$$`]],
 [R`Resuelve: $\;2x^2 + x + 1 > 0$`, [R`$$\Delta = 1 - 8 = -7$$No hay raíces y $a > 0$: siempre es positivo. La solución es <b>$\mathbb{R}$</b>.`]],
 [R`Resuelve: $\;(x - 1)(x + 2)(x - 4) > 0$`, [L.sg(["-2","1","4"],[["$x + 2$","-+++"],["$x - 1$","--++"],["$x - 4$","---+"],["Producto","-+-+"]]), R`$$(-2, 1) \cup (4, +\infty)$$`]],
 ["Fabricar $x$ mesas cuesta $300 + 40x$ euros y se venden a 65 € cada una. ¿Cuántas hay que vender para no perder dinero?", [R`$$65x \ge 300 + 40x$$$$25x \ge 300$$$$x \ge 12$$Hay que vender <b>12 o más</b>.`]],
 [R`El beneficio de una tienda, en euros, es $B(x) = -x^2 + 70x - 1000$, donde $x$ es el precio. ¿Entre qué precios gana dinero?`, [R`$$-x^2 + 70x - 1000 > 0$$`, L.ec2(-1,70,-1000), "Se abre hacia abajo: positivo entre las raíces. Gana dinero <b>entre 20 € y 50 €</b>."]]]},
{t:"Racionales y sistemas con una incógnita", d:"Cocientes y varias condiciones a la vez.",
 f:[
 ["Inecuaciones racionales", R`<ol class='tc-pasosf'><li>Todo a un lado y <b>una sola fracción</b>.</li><li>Factorizo arriba y abajo.</li><li>Tabla con los signos de cada factor.</li></ol><div class='tc-ej'><p>$\dfrac{x - 4}{x + 1} \le 0$</p>` + L.sg(["-1","4"],[["$x - 4$","--+"],["$x + 1$","-++"],["Cociente","+-+"]]) + R`$$(-1, 4]$$</div><p class='tc-ojo'>No multipliques por el denominador: no sabes su signo. Y lo que lo anula nunca entra.</p>`],
 ["Sistemas con una incógnita", R`<p>Resuelvo cada una y me quedo con la <b>intersección</b>.</p><div class='tc-ej'><p>${SI("x^2 - 4 \\le 0","2x + 1 > 0")}</p>$$[-2, 2] \qquad \left(-\dfrac{1}{2}, +\infty\right)$$$$\left(-\dfrac{1}{2}, 2\right]$$</div>`, L.int(-3,4,[[-2,2,1,1],[-.5,null,0,0,"rojo"]])]],
 e:[
 ["Racional", R`Resuelve: $\;\dfrac{3x}{x - 2} \ge 1$`, [R`$$\dfrac{3x - (x - 2)}{x - 2} \ge 0$$$$\dfrac{2x + 2}{x - 2} \ge 0$$`, L.sg(["-1","2"],[["$2x + 2$","-++"],["$x - 2$","--+"],["Cociente","+-+"]]), R`$$(-\infty, -1] \cup (2, +\infty)$$`]],
 ["Sistema", `Resuelve: ` + SI("x^2 - x - 6 < 0", "3x - 1 \\ge 2"), [L.ec2(1,-1,-6) + "Primera: $(-2, 3)$.", R`Segunda:$$3x \ge 3$$$$x \ge 1$$`, "$$[1, 3)$$"]],
 ["Con segundo grado arriba", R`Resuelve: $\;\dfrac{x^2 - 9}{x} > 0$`, [R`$$\dfrac{(x + 3)(x - 3)}{x} > 0$$`, L.sg(["-3","0","3"],[["$x + 3$","-+++"],["$x$","--++"],["$x - 3$","---+"],["Cociente","-+-+"]]), R`$$(-3, 0) \cup (3, +\infty)$$`]]],
 o:[[1,3],[2]],
 c:[
 [R`Resuelve: $\;\dfrac{2x - 6}{x + 4} < 0$`, [L.sg(["-4","3"],[["$2x - 6$","--+"],["$x + 4$","-++"],["Cociente","+-+"]]), "$$(-4, 3)$$"]],
 [R`Resuelve: $\;\dfrac{5}{x - 3} > 0$`, [R`5 es positivo: tiene que serlo también el denominador.$$x > 3$$$$(3, +\infty)$$`]],
 [R`Resuelve: $\;\dfrac{x + 1}{x - 1} \le 2$`, [R`$$\dfrac{x + 1 - 2(x - 1)}{x - 1} \le 0$$$$\dfrac{3 - x}{x - 1} \le 0$$`, L.sg(["1","3"],[["$3 - x$","++-"],["$x - 1$","-++"],["Cociente","-+-"]]), R`$$(-\infty, 1) \cup [3, +\infty)$$`]],
 ["Resuelve: " + SI("5x - 3 > 2x", "x - 4 \\le 0"), [R`$$x > 1 \qquad x \le 4$$$$(1, 4]$$`]],
 ["Resuelve: " + SI("x + 2 > 5", "3 - x > 1"), [R`$$x > 3 \qquad x < 2$$No coinciden: <b>no tiene solución</b>.`]],
 ["Resuelve: " + SI("x^2 \\ge 1", "x^2 \\le 9"), [R`Primera: $(-\infty, -1] \cup [1, +\infty)$. Segunda: $[-3, 3]$.$$[-3, -1] \cup [1, 3]$$`]],
 [R`Halla el dominio de $f(x) = \sqrt{\dfrac{x + 5}{x - 2}}$.`, [R`$$\dfrac{x + 5}{x - 2} \ge 0$$`, L.sg(["-5","2"],[["$x + 5$","-++"],["$x - 2$","--+"],["Cociente","+-+"]]), R`$$(-\infty, -5] \cup (2, +\infty)$$`]],
 [R`El coste medio de fabricar $x$ libros es $\dfrac{1200 + 4x}{x}$ euros. ¿Cuántos hay que fabricar para que sea menor de 10 €?`, [R`$x$ es positivo: aquí sí puedo multiplicar.$$1200 + 4x < 10x$$$$1200 < 6x$$$$x > 200$$Hay que fabricar <b>más de 200</b>.`]]]},
{t:"Con dos incógnitas", d:"Semiplanos, regiones y sus vértices.",
 f:[
 ["Un semiplano", R`<ol class='tc-pasosf'><li>Dibujo la <b>recta</b> cambiando el signo por un igual, con sus cortes con los ejes.</li><li>Pruebo un punto que no esté en ella, como $(0, 0)$.</li><li>Si cumple, pinto su lado; si no, el otro.</li></ol><div class='tc-ej'><p>$2x + 3y \le 12$. Cortes: $(6, 0)$ y $(0, 4)$.</p>$$0 + 0 \le 12$$<p>Cierto: el lado del origen.</p></div><p class='tc-ojo'>Con $<$ o $>$, la recta no entra: a trazos.</p>`, {x:[-2,8,1],y:[-2,6,1],e:[["q",[[-3,6],[10.5,-3],[-3,-3]],{c:"verde"}],["r",-2/3,4,{c:"rojo"}],["p",6,0,"(6, 0)",{c:"tinta",d:"ne"}],["p",0,4,"(0, 4)",{c:"tinta",d:"ne"}]]}],
 ["La región y sus vértices", R`<p>En un <b>sistema</b>, la solución es la zona común: la <b>región factible</b>, que verás en Programación lineal de 2.º.</p><p>Los <b>vértices</b> salen de resolver el sistema de cada dos rectas.</p><div class='tc-ej'><p>${SI("x + y \\le 8","y \\le 2x","x \\ge 0, \\; y \\ge 0")}</p><p>Vértices: $(0, 0)$, $(8, 0)$ y el corte de $x + y = 8$ con $y = 2x$:</p>$$3x = 8$$$$\left(\dfrac{8}{3}, \dfrac{16}{3}\right)$$</div>`, {x:[-1,9,1],y:[-1,9,1],e:[["q",[[0,0],[8,0],[8/3,16/3]],{c:"verde",o:.28}],["r",-1,8,{c:"rojo"}],["r",2,0],["p",0,0,"",{c:"tinta"}],["p",8,0,"(8, 0)",{c:"tinta",d:"ne"}],["p",8/3,16/3,"(8/3, 16/3)",{c:"tinta",d:"e"}]]}]],
 e:[
 ["Región con vértices", "Representa la región y halla sus vértices: " + SI("x + 2y \\le 10","x + y \\le 6","x \\ge 0, \\; y \\ge 0"), [R`$x + 2y = 10$: cortes $(10, 0)$ y $(0, 5)$. El $(0, 0)$ cumple.`, R`$x + y = 6$: cortes $(6, 0)$ y $(0, 6)$. El $(0, 0)$ cumple.`, R`$x \ge 0$ e $y \ge 0$: el primer cuadrante.`, R`Corte de las dos rectas, restando:$$y = 4 \qquad x = 2$$Vértices: <b>$(0, 0)$, $(6, 0)$, $(2, 4)$ y $(0, 5)$</b>.`], {x:[-1,11,1],y:[-1,7,1],e:[["r",-.5,5,{c:"rojo",k:1}],["r",-1,6,{k:2}],["q",[[0,0],[6,0],[2,4],[0,5]],{c:"verde",o:.28,k:3}],["p",0,0,"",{c:"tinta",k:4}],["p",6,0,"(6, 0)",{c:"tinta",k:4}],["p",2,4,"(2, 4)",{c:"tinta",k:4}],["p",0,5,"(0, 5)",{c:"tinta",k:4,d:"no"}]]}],
 ["Plantear", "Una pastelería hace tartas y bizcochos. Cada tarta lleva 500 g de harina y 4 huevos; cada bizcocho, 250 g y 3 huevos. Hay 5 kg de harina y 48 huevos. Escribe las condiciones.", [R`$x$ tartas e $y$ bizcochos.`, R`Harina, en gramos:$$500x + 250y \le 5000$$Entre 250:$$2x + y \le 20$$`, R`Huevos:$$4x + 3y \le 48$$`, R`No pueden ser negativos:$$x \ge 0 \qquad y \ge 0$$`]],
 ["De la región a las inecuaciones", "Escribe las inecuaciones de esta región.", [R`Recta azul: pasa por $(0, 0)$ y $(4, 4)$, $y = x$. La región está por encima.$$y \ge x$$`, R`Recta roja: horizontal en 5, y la región está por debajo.$$y \le 5$$`, R`A la derecha del eje Y:$$x \ge 0$$`], {x:[-1,8,1],y:[-1,7,1],e:[["q",[[0,0],[5,5],[0,5]],{c:"verde",o:.28}],["r",1,0],["r",0,5,{c:"rojo"}]]}]],
 o:[[],[1,2,3]],
 c:[
 [R`¿Cumple $(3, -1)$ la inecuación $\;4x + 5y > 6$? ¿Y $(1, 0)$?`, [R`$$12 - 5 = 7 > 6$$<b>Sí</b>.`, R`$$4 + 0 = 4$$No es mayor que 6: <b>no</b>.`]],
 [R`Representa $\;x - y \ge 2$.`, [R`Recta $x - y = 2$: cortes $(2, 0)$ y $(0, -2)$.`, R`$(0, 0)$: $0 \ge 2$ es falso. Pinto el <b>otro lado</b>.`], {x:[-3,6,1],y:[-4,4,1],e:[["r",1,-2,{c:"rojo",k:1}],["q",[[-3,-5],[7,5],[7,-5]],{c:"verde",k:2}]]}],
 ["Escribe la inecuación de la zona pintada.", [R`La recta pasa por $(0, 3)$ y $(3, 0)$: $x + y = 3$.`, R`El $(0, 0)$ no está pintado, así que:$$x + y \ge 3$$`], {x:[-2,6,1],y:[-2,6,1],e:[["q",[[-4,7],[7,-4],[7,7]],{c:"verde"}],["r",-1,3,{c:"rojo"}]]}],
 ["¿Es $(4, 3)$ un punto de la región? " + SI("x + 2y \\le 10","2x + y \\le 12","x \\ge 0, \\; y \\ge 0"), [R`$$4 + 6 = 10 \le 10$$$$8 + 3 = 11 \le 12$$Cumple todas: <b>sí</b>, y está en el borde de la primera.`]],
 [R`¿En qué punto se cortan $\;2x + y = 20\;$ y $\;4x + 3y = 48$?`, [R`$y = 20 - 2x$:$$4x + 60 - 6x = 48$$$$x = 6$$`, "$$y = 20 - 12 = 8$$En el punto <b>$(6, 8)$</b>."]],
 ["Halla los vértices de la región: " + SI("3x + 2y \\le 12","x \\ge 0","y \\ge 0"), [R`Es un triángulo con los cortes de la recta.$$x = 0: \; y = 6 \qquad y = 0: \; x = 4$$Vértices: <b>$(0, 0)$, $(4, 0)$ y $(0, 6)$</b>.`]],
 ["Representa la región y halla sus vértices: " + SI("x + y \\le 5","x \\ge 1","y \\ge 0"), [R`Tres rectas: $x + y = 5$, $x = 1$ e $y = 0$.`, R`Vértices: <b>$(1, 0)$, $(5, 0)$ y $(1, 4)$</b>.`], {x:[-1,7,1],y:[-1,6,1],e:[["r",-1,5,{c:"rojo",k:1}],["v",1,{k:1}],["q",[[1,0],[5,0],[1,4]],{c:"verde",o:.28,k:2}],["p",1,0,"(1, 0)",{c:"tinta",k:2}],["p",5,0,"(5, 0)",{c:"tinta",k:2}],["p",1,4,"(1, 4)",{c:"tinta",k:2}]]}],
 ["Un camión lleva como mucho 1200 kg. Una lavadora pesa 60 kg y una nevera, 80 kg. Tiene que llevar al menos 6 neveras. Escribe las condiciones, representa la región y halla sus vértices.", [R`$x$ lavadoras e $y$ neveras.$$60x + 80y \le 1200$$Entre 20:$$3x + 4y \le 60$$`, R`$$y \ge 6 \qquad x \ge 0$$`, R`$3x + 4y = 60$ con $x = 0$: $y = 15$. Con $y = 6$:$$3x + 24 = 60$$$$x = 12$$`, R`Vértices: <b>$(0, 6)$, $(12, 6)$ y $(0, 15)$</b>.`], {x:[0,22,2],y:[0,18,2],e:[["q",[[0,6],[12,6],[0,15]],{c:"verde",o:.28,k:3}],["r",-.75,15,{c:"rojo",k:3}],["r",0,6,{k:3}],["p",0,6,"",{c:"tinta",k:4}],["p",12,6,"(12, 6)",{c:"tinta",k:4}],["p",0,15,"(0, 15)",{c:"tinta",k:4}]]}]]}
]);
})();
window.TEMA.num = 5;
