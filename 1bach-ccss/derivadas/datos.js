/* 1.º Bach CCSS · Derivadas */
(function(){
var R = String.raw, I = K.it;
K.tema("1.º Bachillerato", "1bach-ccss.html", "Derivadas", "Tasa de variación, reglas de derivación, recta tangente, crecimiento, extremos y optimización.", [
{t:"Tasa de variación y derivada", d:"Lo que cambia de media y lo que cambia en un instante.",
 f:[
 ["Tasa de variación media", R`<div class='tc-reg'>$$TVM[a, b] = \dfrac{f(b) - f(a)}{b - a}$$</div><p>Es la <b>pendiente de la recta secante</b>, la que corta en los dos puntos.</p><div class='tc-ej'><p>$f(x) = \dfrac{x^2}{2}$ en $[1, 3]$:</p>$$\dfrac{4,5 - 0,5}{3 - 1} = 2$$</div><p>En economía, lo que aumenta de media por cada unidad.</p>`, {x:[-1,5,1],y:[-1,7,1],e:[["f",x=>x*x/2,-1,3.7],["r",2,-1.5,{c:"rojo"}],["p",1,.5,"",{c:"tinta"}],["p",3,4.5,"",{c:"tinta"}],["e",1,.5,3,4.5,{c:"verde"}]]}],
 ["La derivada", R`<p>Si acerco los dos puntos, la secante se convierte en la <b>tangente</b>. La <b>derivada</b> en $a$ es la pendiente de esa tangente:</p><div class='tc-reg'>$$f'(a) = \lim\limits_{h \to 0} \dfrac{f(a + h) - f(a)}{h}$$</div><p>Dice lo deprisa que cambia $f$ en ese instante.</p><ul><li>$f'(a) > 0$: está creciendo.</li><li>$f'(a) < 0$: está decreciendo.</li><li>$f'(a) = 0$: tangente horizontal.</li></ul>`, {x:[-1,5,1],y:[-1,7,1],e:[["f",x=>x*x/2,-1,3.7],["r",2,-2,{c:"rojo"}],["p",2,2,"(2, 2)",{c:"tinta",d:"no"}],["t",4.1,5.1,"m = 2",{c:"rojo",a:"start"}]]}]],
 e:[
 ["TVM", "Los ingresos de una empresa, en miles de euros, a los $x$ meses son $f(x) = x^2 + 2x + 10$. ¿Cuánto crecen de media entre el mes 2 y el 6?", [R`$$f(6) = 36 + 12 + 10 = 58$$$$f(2) = 4 + 4 + 10 = 18$$`, R`$$\dfrac{58 - 18}{6 - 2} = 10$$Crecen <b>10 000 € al mes</b>, de media.`]],
 ["Con la definición", R`Calcula, con la definición, la derivada de $f(x) = x^2 + 3x$ en $x = 1$.`, [R`$$f(1 + h) = (1 + h)^2 + 3(1 + h) = h^2 + 5h + 4$$$$f(1) = 4$$`, R`$$f'(1) = \lim\limits_{h \to 0} \dfrac{h^2 + 5h + 4 - 4}{h}$$`, R`Factor común y simplifico.$$f'(1) = \lim\limits_{h \to 0} (h + 5) = 5$$`]],
 ["En la gráfica", R`Mira la gráfica y di si $f'(-2)$, $f'(0)$ y $f'(2)$ son positivas, negativas o cero.`, [R`En $-2$ la función crece: $f'(-2) > 0$.`, R`En 0 hay un máximo, con tangente horizontal: $f'(0) = 0$.`, R`En 2 decrece: $f'(2) < 0$.`], {x:[-4,4,1],y:[-3,5,1],e:[["f",x=>4-x*x/2,-3.7,3.7],["p",-2,2,"",{c:"rojo"}],["p",0,4,"",{c:"rojo"}],["p",2,2,"",{c:"rojo"}]]}]],
 o:[[1],[2,3]],
 c:[
 [R`Calcula la TVM de $f(x) = 2x^2 - 5$ en $[1, 4]$.`, [R`$$\dfrac{27 - (-3)}{4 - 1} = 10$$`]],
 [R`Calcula la TVM de $f(x) = \dfrac{6}{x}$ en $[1, 3]$. ¿Crece o decrece de media?`, [R`$$\dfrac{2 - 6}{3 - 1} = -2$$De media, <b>decrece</b> 2 por cada unidad.`]],
 [R`Calcula con la definición $f'(2)$, si $f(x) = 3x - 1$.`, [R`$$\lim\limits_{h \to 0} \dfrac{3(2 + h) - 1 - 5}{h} = \lim\limits_{h \to 0} \dfrac{3h}{h} = 3$$`]],
 [R`Calcula con la definición $f'(3)$, si $f(x) = x^2$.`, [R`$$\lim\limits_{h \to 0} \dfrac{(3 + h)^2 - 9}{h} = \lim\limits_{h \to 0} \dfrac{6h + h^2}{h} = \lim\limits_{h \to 0} (6 + h) = 6$$`]],
 ["La recta roja es la tangente a la gráfica en $x = 1$. ¿Cuánto vale $f(1)$? ¿Y $f'(1)$?", ["El punto es $(1, 2)$: $f(1) = 2$.", R`La pendiente de la recta, que pasa por $(1, 2)$ y $(0, 3)$, es $-1$: $f'(1) = -1$.`], {x:[-2,6,1],y:[-1,6,1],e:[["f",x=>(x-2)*(x-2)/2+1.5,-1,5],["r",-1,3,{c:"rojo"}],["p",1,2,"",{c:"tinta"}]]}],
 ["El agua de un pantano, en hm³, a los $t$ meses es $V(t) = t^2 - 6t + 20$. ¿Cuál es la TVM en $[0, 4]$ y qué significa? Si $V'(2) = -2$ y $V'(5) = 4$, ¿qué quieren decir?", [R`$$\dfrac{V(4) - V(0)}{4 - 0} = \dfrac{12 - 20}{4} = -2$$En esos 4 meses pierde, de media, <b>2 hm³ al mes</b>.`, "A los 2 meses el agua <b>baja</b> a un ritmo de 2 hm³ al mes. A los 5 meses <b>sube</b> a un ritmo de 4 hm³ al mes."]],
 [R`Si $B(x)$ es el beneficio al vender $x$ unidades y $B'(50) = 12$, ¿qué quiere decir?`, ["Que, cuando se venden 50, el beneficio está creciendo a razón de <b>12 € por unidad</b>: la siguiente deja unos 12 € más."]],
 ["¿Cuánto vale la derivada de una recta horizontal? ¿Y la de $y = 5x + 2$?", ["La horizontal no cambia: <b>0</b>.", "La pendiente es siempre <b>5</b>."]]]},
{t:"Reglas de derivación", d:"La tabla, el producto, el cociente y la regla de la cadena.",
 f:[
 ["La tabla", R`<div class='tc-par'><div>${TABLA([["$f(x)$","$f'(x)$"],["$k$","$0$"],["$x^n$","$n \\cdot x^{n-1}$"],["$\\sqrt{x}$","$\\dfrac{1}{2\\sqrt{x}}$"],["$\\dfrac{1}{x}$","$-\\dfrac{1}{x^2}$"]])}</div><div>${TABLA([["$f(x)$","$f'(x)$"],["$e^x$","$e^x$"],["$a^x$","$a^x \\cdot \\ln a$"],["$\\ln x$","$\\dfrac{1}{x}$"]])}</div></div><p>La suma se deriva término a término y los números que multiplican se quedan.</p><div class='tc-ej'>$$f(x) = 4x^3 - 5x + 2$$$$f'(x) = 12x^2 - 5$$</div>`],
 ["Producto y cociente", R`<div class='tc-reg'>$$(f \cdot g)' = f' \cdot g + f \cdot g'$$$$\left(\dfrac{f}{g}\right)' = \dfrac{f' \cdot g - f \cdot g'}{g^2}$$</div><div class='tc-ej'>$$y = \dfrac{2x}{x + 3}$$$$y' = \dfrac{2(x + 3) - 2x \cdot 1}{(x + 3)^2} = \dfrac{6}{(x + 3)^2}$$</div><p class='tc-ojo'>En el cociente, el denominador al cuadrado se deja sin desarrollar.</p>`],
 ["Regla de la cadena", R`<p>Derivo la de fuera, dejo lo de dentro igual y multiplico por la <b>derivada de lo de dentro</b>.</p>${TABLA([["$f(x)$","$f'(x)$"],["$u^n$","$n \\cdot u^{n-1} \\cdot u'$"],["$\\sqrt{u}$","$\\dfrac{u'}{2\\sqrt{u}}$"],["$e^u$","$e^u \\cdot u'$"],["$\\ln u$","$\\dfrac{u'}{u}$"]])}<div class='tc-ej'>$$y = (x^2 + 1)^5$$$$y' = 5(x^2 + 1)^4 \cdot 2x = 10x(x^2 + 1)^4$$</div>`]],
 e:[
 ["Con la tabla", ...I("Deriva:", [["$f(x) = 3x^4 - 2x^2 + 7x - 1$","$f'(x) = 12x^3 - 4x + 7$"],[R`$f(x) = \dfrac{x^3}{6} + \dfrac{5}{x}$`,R`$f'(x) = \dfrac{x^2}{2} - \dfrac{5}{x^2}$`],[R`$f(x) = 4\sqrt{x} + 3e^x$`,R`$f'(x) = \dfrac{2}{\sqrt{x}} + 3e^x$`],[R`$f(x) = \dfrac{1}{x^3}$`,R`$x^{-3}$: $f'(x) = -3x^{-4} = -\dfrac{3}{x^4}$`]])],
 ["Producto y cociente", ...I("Deriva y simplifica:", [["$f(x) = x^2 \\cdot e^x$",R`Producto: $f'(x) = 2x \cdot e^x + x^2 \cdot e^x = e^x(x^2 + 2x)$`],[R`$f(x) = \dfrac{x^2 + 1}{x - 1}$`,R`Cociente: $f'(x) = \dfrac{2x(x - 1) - (x^2 + 1)}{(x - 1)^2} = \dfrac{x^2 - 2x - 1}{(x - 1)^2}$`]])],
 ["Cadena", ...I("Deriva:", [["$f(x) = (3x - 2)^4$",R`$f'(x) = 4(3x - 2)^3 \cdot 3 = 12(3x - 2)^3$`],["$f(x) = e^{x^2 - 5}$",R`$f'(x) = 2x \cdot e^{x^2 - 5}$`],[R`$f(x) = \ln (x^2 + 4)$`,R`$f'(x) = \dfrac{2x}{x^2 + 4}$`],[R`$f(x) = \sqrt{6x + 1}$`,R`$f'(x) = \dfrac{6}{2\sqrt{6x + 1}} = \dfrac{3}{\sqrt{6x + 1}}$`]])]],
 o:[[1],[2],[3]],
 c:[
 I("Deriva:", [["$f(x) = 5x^3 - x^2 + 9$","$f'(x) = 15x^2 - 2x$"],["$f(x) = 8 - 6x$","$f'(x) = -6$"],[R`$f(x) = \dfrac{x^4 - 2x}{2}$`,"$f'(x) = 2x^3 - 1$"]]),
 I("Deriva:", [[R`$f(x) = 2\ln x - x$`,R`$f'(x) = \dfrac{2}{x} - 1$`],["$f(x) = 3^x$",R`$f'(x) = 3^x \cdot \ln 3$`],[R`$f(x) = \sqrt[3]{x}$`,R`$x^{\frac{1}{3}}$: $f'(x) = \dfrac{1}{3\sqrt[3]{x^2}}$`]]),
 [R`Deriva y simplifica: $\;f(x) = x \cdot \ln x$`, [R`$$f'(x) = 1 \cdot \ln x + x \cdot \dfrac{1}{x} = \ln x + 1$$`]],
 [R`Deriva y simplifica: $\;f(x) = \dfrac{3x + 1}{x - 2}$`, [R`$$f'(x) = \dfrac{3(x - 2) - (3x + 1)}{(x - 2)^2} = \dfrac{-7}{(x - 2)^2}$$`]],
 [R`Deriva y simplifica: $\;f(x) = \dfrac{x}{x^2 + 1}$`, [R`$$f'(x) = \dfrac{x^2 + 1 - x \cdot 2x}{(x^2 + 1)^2} = \dfrac{1 - x^2}{(x^2 + 1)^2}$$`]],
 I("Deriva:", [["$f(x) = (x^2 - 3x)^3$","$f'(x) = 3(x^2 - 3x)^2 \\cdot (2x - 3)$"],["$f(x) = e^{-2x}$","$f'(x) = -2e^{-2x}$"],[R`$f(x) = \ln (5x - 1)$`,R`$f'(x) = \dfrac{5}{5x - 1}$`]]),
 [R`Deriva y simplifica: $\;f(x) = (x - 1) \cdot e^{3x}$`, [R`Producto y cadena.$$f'(x) = e^{3x} + (x - 1) \cdot 3e^{3x} = e^{3x}(3x - 2)$$`]],
 [R`Si $f(x) = x^3 - 4x$, calcula $f'(2)$ y los valores de $x$ con $f'(x) = 8$.`, [R`$$f'(x) = 3x^2 - 4$$$$f'(2) = 8$$`, R`$$3x^2 - 4 = 8$$$$x^2 = 4$$$$x = \pm 2$$`]]]},
{t:"Recta tangente", d:"Con el punto y la derivada.",
 f:[
 ["Ecuación de la tangente", R`<p>La pendiente en $x = a$ es $f'(a)$ y pasa por $(a, f(a))$:</p><div class='tc-reg'>$$y - f(a) = f'(a) \cdot (x - a)$$</div><ol class='tc-pasosf'><li>Calculo $f(a)$.</li><li>Derivo y calculo $f'(a)$.</li><li>Sustituyo y dejo $y = mx + n$.</li></ol><div class='tc-ej'><p>$f(x) = x^2 - 2x$ en $x = 2$:</p>$$f(2) = 0 \qquad f'(2) = 2$$$$y - 0 = 2(x - 2)$$$$y = 2x - 4$$</div><p class='tc-ojo'>$f(a)$ da el punto y $f'(a)$, la pendiente. No los cambies.</p>`, {x:[-2,5,1],y:[-3,5,1],e:[["f",x=>x*x-2*x,-1.45,3.45],["r",2,-4,{c:"rojo"}],["p",2,0,"(2, 0)",{c:"tinta",d:"se"}]]}]],
 e:[
 ["Tangente en un punto", R`Halla la recta tangente a $f(x) = x^3 - 3x + 1$ en $x = 2$.`, [R`$$y - f(2) = f'(2) \cdot (x - 2)$$$$f(2) = 8 - 6 + 1 = 3$$`, R`$$f'(x) = 3x^2 - 3$$$$f'(2) = 9$$`, R`$$y - 3 = 9(x - 2)$$$$y = 9x - 15$$`]],
 ["Paralela a una recta", R`¿En qué punto la tangente a $f(x) = x^2 - 5x + 3$ es paralela a $y = 3x - 1$? Halla esa tangente.`, [R`Paralelas: misma pendiente.$$f'(x) = 2x - 5 = 3$$$$x = 4$$`, R`$$f(4) = 16 - 20 + 3 = -1$$El punto es $(4, -1)$.`, R`$$y - f(4) = f'(4) \cdot (x - 4)$$$$y + 1 = 3(x - 4)$$$$y = 3x - 13$$`]],
 ["Hallar parámetros", R`Halla $a$ y $b$ para que $f(x) = ax^2 + bx$ pase por $(1, 5)$ y la tangente en ese punto tenga pendiente 7.`, [R`Pasa por $(1, 5)$:$$a + b = 5$$`, R`$f'(x) = 2ax + b$ y $f'(1) = 7$:$$2a + b = 7$$`, R`Resto.$$a = 2 \qquad b = 3$$`]]],
 o:[[1,2,3]],
 c:[
 [R`Halla la tangente a $f(x) = x^2 + 1$ en $x = 1$.`, [R`$$y - f(1) = f'(1) \cdot (x - 1)$$$$f(1) = 2 \qquad f'(1) = 2$$$$y - 2 = 2(x - 1)$$$$y = 2x$$`]],
 [R`Halla la tangente a $f(x) = \dfrac{4}{x}$ en $x = 2$.`, [R`$$y - f(2) = f'(2) \cdot (x - 2)$$$$f(2) = 2 \qquad f'(x) = -\dfrac{4}{x^2} \qquad f'(2) = -1$$`, R`$$y - 2 = -(x - 2)$$$$y = -x + 4$$`]],
 [R`Halla la tangente a $f(x) = e^x$ en $x = 0$.`, [R`$$y - f(0) = f'(0) \cdot (x - 0)$$$$f(0) = 1 \qquad f'(x) = e^x \qquad f'(0) = 1$$`, R`$$y - 1 = 1 \cdot (x - 0)$$$$y = x + 1$$`]],
 [R`Halla la tangente a $f(x) = \ln x$ en $x = 1$.`, [R`$$y - f(1) = f'(1) \cdot (x - 1)$$$$f(1) = 0 \qquad f'(x) = \dfrac{1}{x} \qquad f'(1) = 1$$`, R`$$y - 0 = 1 \cdot (x - 1)$$$$y = x - 1$$`]],
 [R`¿En qué puntos la tangente a $f(x) = x^3 - 12x$ es horizontal?`, [R`$$f'(x) = 3x^2 - 12 = 0$$$$x = \pm 2$$`, R`$$f(2) = -16 \qquad f(-2) = 16$$En <b>$(2, -16)$ y $(-2, 16)$</b>.`]],
 [R`¿Qué pendiente tiene la tangente a $f(x) = \sqrt{x}$ en $x = 9$?`, [R`$$f'(9) = \dfrac{1}{2\sqrt{9}} = \dfrac{1}{6}$$`]],
 [R`La tangente a una función en $x = 3$ es $y = -2x + 10$. ¿Cuánto valen $f(3)$ y $f'(3)$?`, [R`El punto está también en la recta.$$f(3) = -6 + 10 = 4$$`, R`$$f'(3) = -2$$`]],
 [R`Halla $k$ para que la tangente a $f(x) = x^2 + kx$ en $x = 1$ tenga pendiente 6.`, [R`$$f'(x) = 2x + k$$$$2 + k = 6$$$$k = 4$$`]]]},
{t:"Crecimiento, extremos y optimización", d:"El signo de la derivada dice dónde sube y dónde baja.",
 f:[
 ["Crecimiento y extremos", R`<div class='tc-reg'><p>$f'(x) > 0$: crece. $f'(x) < 0$: decrece.</p></div><ol class='tc-pasosf'><li>Derivo.</li><li>Resuelvo $f'(x) = 0$.</li><li>Tabla con el signo de $f'$. También separo por los puntos que no son del dominio.</li><li>De crecer a decrecer, <b>máximo</b>; de decrecer a crecer, <b>mínimo</b>. La $y$, en $f(x)$.</li></ol><p class='tc-ojo'>$f'(a) = 0$ no basta: en $x^3$, $f'(0) = 0$ y no hay ni máximo ni mínimo.</p>`, {x:[-3,5,1],y:[-4,6,1],e:[["z",-3,0,"f′ > 0",{c:"verde"}],["z",0,2,"f′ < 0",{c:"rojo"}],["z",2,5,"f′ > 0",{c:"verde"}],["f",x=>x*x*x-3*x*x+2,-1.35,3.3],["p",0,2,"máx.",{c:"rojo",d:"n"}],["p",2,-2,"mín.",{c:"verde",d:"s"}]]}],
 ["Problemas de optimización", R`<ol class='tc-pasosf'><li>¿Qué hay que hacer máximo o mínimo? Escribo la función.</li><li>Si hay dos incógnitas, despejo una con el <b>dato</b> del enunciado.</li><li>Derivo e igualo a 0.</li><li>Compruebo si es máximo o mínimo.</li><li>Contesto con una <b>frase</b>.</li></ol><p>En un intervalo $[a, b]$, el máximo y el mínimo <b>absolutos</b> pueden estar en los extremos: comparo $f(a)$, $f(b)$ y los valores donde $f' = 0$.</p>`]],
 e:[
 ["Monotonía y extremos", R`Estudia el crecimiento y los extremos de $f(x) = 2x^3 - 3x^2 - 12x + 4$.`, [R`$$f'(x) = 6x^2 - 6x - 12 = 0$$Divido entre 6.` + L.ec2(1,-1,-2), '$f\'$ es una parábola que se abre hacia arriba: positiva fuera de las raíces y negativa entre ellas.' + L.sg(["-1","2"],[["$f'(x)$","+-+"],["$f(x)$","cdc"]]), R`Crece en $(-\infty, -1)$ y en $(2, +\infty)$. Decrece en $(-1, 2)$.`, R`$$f(-1) = -2 - 3 + 12 + 4 = 11$$$$f(2) = 16 - 12 - 24 + 4 = -16$$Máximo relativo en $(-1, 11)$ y mínimo relativo en $(2, -16)$.`]],
 ["Racional", R`Estudia el crecimiento y los extremos de $f(x) = \dfrac{x^2}{x - 1}$.`, [R`$$f'(x) = \dfrac{2x(x - 1) - x^2}{(x - 1)^2} = \dfrac{x^2 - 2x}{(x - 1)^2}$$`, R`Se anula en $x = 0$ y $x = 2$. El 1 no es del dominio, pero parte la recta.<br>El denominador es positivo y el numerador, una parábola que se abre hacia arriba: positivo fuera de 0 y 2.`, L.sg(["0","1","2"],[["$f'(x)$","+--+"],["$f(x)$","cddc"]]), R`$$f(0) = 0 \qquad f(2) = 4$$Máximo relativo en $(0, 0)$ y mínimo relativo en $(2, 4)$.`]],
 ["Un corral", "Con 60 m de valla se quiere hacer un corral rectangular pegado a una pared, que no necesita valla. ¿Qué medidas dan el área mayor?", [R`$x$, los dos lados que salen de la pared, e $y$, el paralelo.$$A = x \cdot y$$`, R`Dato: $2x + y = 60$, así que $y = 60 - 2x$.$$A(x) = 60x - 2x^2$$`, R`$$A'(x) = 60 - 4x = 0$$$$x = 15$$`, R`$A'$ es positiva antes de 15 y negativa después: es un máximo.$$y = 60 - 30 = 30$$El corral mide <b>15 m por 30 m</b>, y el área, 450 m².`]],
 ["Extremos absolutos", R`Halla el máximo y el mínimo absolutos de $f(x) = x^3 - 3x$ en $[-1, 3]$.`, [R`$$f'(x) = 3x^2 - 3 = 0$$$$x = \pm 1$$`, R`Comparo.$$f(-1) = 2 \qquad f(1) = -2 \qquad f(3) = 18$$`, R`Máximo absoluto, <b>18</b>, en $x = 3$. Mínimo absoluto, <b>−2</b>, en $x = 1$.`]]],
 o:[[1,2],[3,4]],
 c:[
 [R`Estudia el crecimiento y los extremos de $f(x) = x^2 - 8x + 3$.`, [R`$$f'(x) = 2x - 8 = 0$$$$x = 4$$`, R`Decrece en $(-\infty, 4)$ y crece en $(4, +\infty)$. Mínimo en $(4, -13)$.`]],
 [R`Estudia el crecimiento y los extremos de $f(x) = -x^3 + 3x + 1$.`, [R`$$f'(x) = -3x^2 + 3 = 0$$$$x = \pm 1$$`, '$f\'$ es una parábola que se abre hacia abajo: positiva entre las raíces.' + L.sg(["-1","1"],[["$f'(x)$","-+-"],["$f(x)$","dcd"]]), R`Mínimo en $(-1, -1)$ y máximo en $(1, 3)$.`]],
 [R`Estudia el crecimiento de $f(x) = \dfrac{x + 3}{x - 2}$.`, [R`$$f'(x) = \dfrac{x - 2 - (x + 3)}{(x - 2)^2} = \dfrac{-5}{(x - 2)^2}$$`, R`Siempre es negativa: <b>decrece</b> en $(-\infty, 2)$ y en $(2, +\infty)$. No tiene extremos.`]],
 [R`Estudia los extremos de $f(x) = x^4 - 8x^2$.`, [R`$$f'(x) = 4x^3 - 16x = 4x(x + 2)(x - 2)$$`, L.sg(["-2","0","2"],[["$f'(x)$","-+-+"],["$f(x)$","dcdc"]]), R`Mínimos en $(-2, -16)$ y $(2, -16)$. Máximo en $(0, 0)$.`]],
 [R`El beneficio de una empresa, en miles de euros, a los $t$ años es $B(t) = -t^3 + 9t^2 - 15t$, con $0 \le t \le 7$. ¿Cuándo es mayor?`, [R`$$B'(t) = -3t^2 + 18t - 15 = 0$$Divido entre $-3$.` + L.ec2(1,-6,5,"t"), R`Comparo con los extremos.$$B(0) = 0 \qquad B(1) = -7 \qquad B(5) = 25 \qquad B(7) = -7$$Es mayor a los <b>5 años</b>: 25 000 €.`]],
 ["Halla dos números que sumen 20 y cuyo producto sea lo más grande posible.", [R`$$P(x) = x(20 - x) = 20x - x^2$$$$P'(x) = 20 - 2x = 0$$$$x = 10$$$P'$ pasa de positiva a negativa: es un máximo. Son <b>10 y 10</b>.`]],
 [R`Fabricar $x$ bicis cuesta $C(x) = x^2 + 400$ euros. ¿Cuántas hay que hacer para que el coste <b>por bici</b> sea el menor?`, [R`$$M(x) = \dfrac{x^2 + 400}{x} = x + \dfrac{400}{x}$$`, R`$$M'(x) = 1 - \dfrac{400}{x^2} = 0$$$$x^2 = 400$$$$x = 20$$`, R`$M'$ pasa de negativa a positiva: es un mínimo. Hay que hacer <b>20 bicis</b>, a 40 € cada una.`]],
 [R`Halla $a$ y $b$ para que $f(x) = x^3 + ax^2 + b$ tenga un mínimo en $(2, 1)$.`, [R`$f'(2) = 0$:$$3 \cdot 4 + 4a = 0$$$$a = -3$$`, R`$f(2) = 1$:$$8 - 12 + b = 1$$$$b = 5$$`]]]}
]);
})();
window.TEMA.num = 8;
