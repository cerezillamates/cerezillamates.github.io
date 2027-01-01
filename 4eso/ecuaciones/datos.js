/* 4.º ESO · Ecuaciones */
(function(){
var R = String.raw, I = K.it, A = window.ALG;
K.tema("4.º ESO B", "4eso.html", "Ecuaciones", "Bicuadradas, por factorización, racionales, con radicales, exponenciales y logarítmicas.", [
{t:"Bicuadradas y por factorización", d:"De grado mayor que 2: cambio de variable o producto igualado a cero.",
 f:[
 ["Ecuaciones bicuadradas", R`<p>Solo tienen $x^4$, $x^2$ y número.</p><div class='tc-reg'>$$ax^4 + bx^2 + c = 0$$</div><ol class='tc-pasosf'><li>Cambio $x^2 = t$, y $x^4 = t^2$.</li><li>Resuelvo la de segundo grado en $t$.</li><li>Deshago el cambio: $x = \pm\sqrt{t}$.</li></ol><div class='tc-ej'>$$x^4 - 5x^2 + 4 = 0$$$$t^2 - 5t + 4 = 0$$$$t = 4 \qquad x = \pm 2$$$$t = 1 \qquad x = \pm 1$$</div><p class='tc-ojo'>Si $t$ sale negativo, ahí no hay solución.</p>`],
 ["Por factorización", R`<div class='tc-reg'><p>Si un producto vale 0, alguno de sus factores vale 0.</p></div><ol class='tc-pasosf'><li>Paso todo a un lado: tiene que quedar <b>igual a 0</b>.</li><li>Factorizo: factor común, identidades o Ruffini.</li><li>Igualo a 0 cada factor.</li></ol><div class='tc-ej'>$$x^3 = 4x$$$$x^3 - 4x = 0$$$$x(x + 2)(x - 2) = 0$$$$x = 0 \qquad x = -2 \qquad x = 2$$</div><p class='tc-ojo'>No dividas entre $x$: pierdes la solución $x = 0$.</p>`]],
 e:[
 ["Bicuadrada", R`Resuelve: $\;x^4 - 40x^2 + 144 = 0$`, L.bic(1,-40,144).concat([R`Soluciones: <b>6, −6, 2 y −2</b>.`])],
 ["Con una t negativa", R`Resuelve: $\;x^4 - 20x^2 = 125$`, [R`Todo a un lado.$$x^4 - 20x^2 - 125 = 0$$`].concat(L.bic(1,-20,-125), ["Soluciones: <b>5 y −5</b>."])],
 ["Con Ruffini", R`Resuelve: $\;x^3 + 7x + 15 = 7x^2$`, [R`Todo a un lado y ordeno.$$x^3 - 7x^2 + 7x + 15 = 0$$`, "Ruffini con los divisores de 15." + A.ruffini([1,-7,7,15],-1), R`$$(x + 1)(x^2 - 8x + 15) = 0$$`, R`El primer factor da $x = -1$. El segundo, con la fórmula:` + L.ec2(1,-8,15), "Soluciones: <b>−1, 3 y 5</b>."]],
 ["Ya factorizada", R`Resuelve: $\;(2x - 5)(x^2 - 9)(x^2 + 1) = 0$`, [R`Igualo a 0 cada factor.$$2x - 5 = 0$$$$x = \dfrac{5}{2}$$`, R`$$x^2 - 9 = 0$$$$x = \pm 3$$`, R`$x^2 + 1 = 0$ no tiene solución.<br>Soluciones: $\dfrac{5}{2}$, $3$ y $-3$.`]]],
 o:[[1,2],[3,4]],
 c:[
 [R`Resuelve: $\;x^4 - 10x^2 + 9 = 0$`, L.bic(1,-10,9)],
 [R`Resuelve: $\;x^4 - 15x^2 + 50 = 0$`, L.bic(1,-15,50)],
 [R`Resuelve: $\;4x^4 - 5x^2 + 1 = 0$`, L.bic(4,-5,1)],
 [R`Resuelve: $\;x^4 + 5x^2 + 4 = 0$`, L.bic(1,5,4).concat(["<b>No tiene solución</b>."])],
 [R`Resuelve: $\;x^3 - x^2 - 6x = 0$`, [R`Factor común.$$x(x^2 - x - 6) = 0$$Una solución es $x = 0$.`, L.ec2(1,-1,-6), "Soluciones: <b>0, 3 y −2</b>."]],
 [R`Resuelve: $\;x^3 + 6x^2 = 25x + 150$`, [R`$$x^3 + 6x^2 - 25x - 150 = 0$$`, A.ruffini([1,6,-25,-150],5), R`$$(x - 5)(x^2 + 11x + 30) = 0$$`, L.ec2(1,11,30), "Soluciones: <b>5, −5 y −6</b>."]],
 [R`Resuelve: $\;(x^2 - 4x)(3x + 1) = 0$`, [R`$$x(x - 4)(3x + 1) = 0$$`, R`$$x = 0 \qquad x = 4 \qquad x = -\dfrac{1}{3}$$`]],
 ["El producto de tres números naturales seguidos es 6 veces el mayor. ¿Qué números son?", [R`Son $x$, $x + 1$ y $x + 2$.$$x(x + 1)(x + 2) = 6(x + 2)$$`, R`Todo a un lado y factor común.$$(x + 2)(x^2 + x - 6) = 0$$`, R`$x = -2$, o bien:` + L.ec2(1,1,-6), "El único natural es $x = 2$. Los números son <b>2, 3 y 4</b>."]]]},
{t:"Ecuaciones racionales", d:"La incógnita está en algún denominador.",
 f:[
 ["Cómo se resuelven", R`<ol class='tc-pasosf'><li>Factorizo los denominadores y busco el <b>mcm</b>.</li><li>Multiplico <b>todos</b> los términos por el mcm: se van los denominadores.</li><li>Resuelvo.</li><li><b>Compruebo</b>: si una solución anula un denominador, no vale.</li></ol><div class='tc-ej'>$$\dfrac{6}{x} = x + 1$$$$6 = x^2 + x$$$$x^2 + x - 6 = 0$$$$x = 2 \qquad x = -3$$</div><p class='tc-ojo'>Los términos sin denominador también se multiplican.</p>`]],
 e:[
 ["Con números y letras", R`Resuelve: $\;\dfrac{x + 3}{2} + \dfrac{x - 1}{x} = \dfrac{x + 5}{2}$`, [R`mcm: $2x$. Multiplico todo.$$x(x + 3) + 2(x - 1) = x(x + 5)$$`, R`$$x^2 + 3x + 2x - 2 = x^2 + 5x$$$$-2 = 0$$Es imposible: <b>no tiene solución</b>.`]],
 ["De segundo grado", R`Resuelve: $\;\dfrac{2}{x} + \dfrac{x}{x + 1} = \dfrac{3}{2}$`, [R`mcm: $2x(x + 1)$.$$2 \cdot 2(x + 1) + 2x^2 = 3x(x + 1)$$`, R`$$4x + 4 + 2x^2 = 3x^2 + 3x$$$$x^2 - x - 4 = 0$$`, L.ec2(1,-1,-4), "Ninguna anula los denominadores: valen <b>las dos</b>."]],
 ["Una solución que no vale", R`Resuelve: $\;\dfrac{x}{x - 2} - \dfrac{2}{x + 2} = \dfrac{8}{x^2 - 4}$`, [R`$x^2 - 4 = (x + 2)(x - 2)$ es el mcm.$$x(x + 2) - 2(x - 2) = 8$$`, R`$$x^2 + 2x - 2x + 4 = 8$$$$x^2 = 4$$$$x = \pm 2$$`, "Compruebo: los dos valores anulan un denominador. <b>No tiene solución</b>."]]],
 o:[[1,2,3]],
 c:[
 [R`Resuelve: $\;\dfrac{3}{x - 1} = \dfrac{5}{x + 1}$`, [R`En cruz.$$3(x + 1) = 5(x - 1)$$$$3x + 3 = 5x - 5$$$$8 = 2x$$$$x = 4$$Con 4 no se anula ningún denominador: vale.`]],
 [R`Resuelve: $\;\dfrac{12}{x} = x - 4$`, [R`$$12 = x^2 - 4x$$`, L.ec2(1,-4,-12), "Valen las dos: <b>6 y −2</b>."]],
 [R`Resuelve: $\;\dfrac{1}{x} + \dfrac{1}{x^2} = \dfrac{3}{4}$`, [R`mcm: $4x^2$.$$4x + 4 = 3x^2$$`, L.ec2(3,-4,-4), R`Soluciones: $2$ y $-\dfrac{2}{3}$.`]],
 [R`Resuelve: $\;\dfrac{x + 1}{x - 1} + \dfrac{x - 1}{x + 1} = \dfrac{5}{2}$`, [R`mcm: $2(x - 1)(x + 1)$.$$2(x + 1)^2 + 2(x - 1)^2 = 5(x^2 - 1)$$`, R`$$4x^2 + 4 = 5x^2 - 5$$$$x^2 = 9$$$$x = \pm 3$$Valen las dos.`]],
 [R`Resuelve: $\;\dfrac{x}{x - 1} - \dfrac{2}{x + 1} = \dfrac{2}{x^2 - 1}$`, [R`mcm: $(x + 1)(x - 1)$.$$x(x + 1) - 2(x - 1) = 2$$`, R`$$x^2 + x - 2x + 2 = 2$$$$x^2 - x = 0$$$$x(x - 1) = 0$$$$x = 0 \qquad x = 1$$`, R`$x = 1$ anula un denominador. La única solución es <b>$x = 0$</b>.`]],
 [R`Resuelve: $\;\dfrac{4}{x + 3} + 1 = \dfrac{7}{x}$`, [R`mcm: $x(x + 3)$.$$4x + x(x + 3) = 7(x + 3)$$`, R`$$x^2 + 7x = 7x + 21$$$$x^2 = 21$$$$x = \pm\sqrt{21}$$Valen las dos.`]],
 ["La suma de un número y su inverso es $2,5$. ¿Qué número es?", [R`$$x + \dfrac{1}{x} = \dfrac{5}{2}$$`, R`mcm: $2x$.$$2x^2 + 2 = 5x$$`, L.ec2(2,-5,2), R`Es <b>2</b> o su inverso, $\dfrac{1}{2}$.`]],
 ["Un grupo alquila un autobús por 540 €. Al final van 6 personas más y cada una paga 3 € menos. ¿Cuántas personas iban al principio?", [R`Al principio, $x$ personas.$$\dfrac{540}{x} = \dfrac{540}{x + 6} + 3$$`, R`mcm: $x(x + 6)$.$$540(x + 6) = 540x + 3x(x + 6)$$`, R`$$3240 = 3x^2 + 18x$$$$x^2 + 6x - 1080 = 0$$`, L.ec2(1,6,-1080), "Al principio iban <b>30 personas</b>."]]]},
{t:"Ecuaciones con radicales", d:"La incógnita está dentro de una raíz.",
 f:[
 ["Con una raíz", R`<ol class='tc-pasosf'><li>Dejo la raíz <b>sola</b> en un lado.</li><li>Elevo al cuadrado los dos lados.</li><li>Resuelvo.</li><li><b>Compruebo</b> en la ecuación del principio.</li></ol><div class='tc-ej'>$$\sqrt{x + 3} = x - 3$$$$x + 3 = x^2 - 6x + 9$$$$x^2 - 7x + 6 = 0$$$$x = 6 \qquad x = 1$$<p>Con 6: $\sqrt{9} = 3$ ✓. Con 1: $\sqrt{4} = 2$, pero $1 - 3 = -2$ ✗.</p></div><p class='tc-ojo'>Al elevar al cuadrado pueden aparecer soluciones falsas. Comprobar es obligatorio.</p>`],
 ["Con dos raíces", R`<ol class='tc-pasosf'><li>Una raíz a cada lado.</li><li>Elevo al cuadrado y ordeno: queda una raíz.</li><li>La dejo sola y vuelvo a elevar.</li><li>Compruebo.</li></ol><p class='tc-ojo'>$(\sqrt{x} + 1)^2 = x + 2\sqrt{x} + 1$. No te comas el doble producto.</p>`]],
 e:[
 ["Una raíz", R`Resuelve: $\;\sqrt{2x + 1} + 1 = x$`, [R`Dejo sola la raíz.$$\sqrt{2x + 1} = x - 1$$`, R`Elevo al cuadrado.$$2x + 1 = x^2 - 2x + 1$$$$x^2 - 4x = 0$$$$x = 0 \qquad x = 4$$`, R`Compruebo. Con 4: $\sqrt{9} + 1 = 4$ ✓. Con 0: $\sqrt{1} + 1 = 2$, no 0 ✗.<br>La solución es <b>$x = 4$</b>.`]],
 ["Dos raíces", R`Resuelve: $\;\sqrt{7x + 1} - \sqrt{x - 1} = 4$`, [R`Una a cada lado y elevo.$$\sqrt{7x + 1} = 4 + \sqrt{x - 1}$$$$7x + 1 = 16 + 8\sqrt{x - 1} + x - 1$$`, R`Dejo sola la raíz y simplifico entre 2.$$6x - 14 = 8\sqrt{x - 1}$$$$3x - 7 = 4\sqrt{x - 1}$$`, R`Elevo otra vez.$$9x^2 - 42x + 49 = 16(x - 1)$$`, L.ec2(9,-58,65), R`Compruebo. Con 5: $\sqrt{36} - \sqrt{4} = 4$ ✓.<br>Con $\dfrac{13}{9}$: $\sqrt{\dfrac{100}{9}} - \sqrt{\dfrac{4}{9}} = \dfrac{8}{3}$ ✗.<br>La solución es <b>$x = 5$</b>.`]],
 ["Sin solución", R`Resuelve: $\;\sqrt{x + 5} = -2$`, ["Una raíz cuadrada nunca es negativa: <b>no tiene solución</b>.", R`Si elevo sin pensarlo, sale $x = -1$. Al comprobar, $\sqrt{4} = 2$, no $-2$.`]]],
 o:[[1,3],[2]],
 c:[
 [R`Resuelve: $\;\sqrt{3x - 2} = 5$`, [R`$$3x - 2 = 25$$$$3x = 27$$$$x = 9$$`, R`Compruebo: $\sqrt{25} = 5$ ✓`]],
 [R`Un compañero resuelve $\sqrt{x + 7} = x - 5$ y le salen $x = 9$ y $x = 2$. ¿Valen las dos? ¿Por qué aparece una que no vale?`, [R`Compruebo en la ecuación del principio.$$x = 9: \quad \sqrt{16} = 4 \qquad 9 - 5 = 4$$$$x = 2: \quad \sqrt{9} = 3 \qquad 2 - 5 = -3$$`, R`<b>Solo vale $x = 9$.</b> Al elevar al cuadrado se pierde el signo: $3^2 = (-3)^2$, pero $3 \neq -3$.`]],
 [R`Resuelve: $\;\sqrt{x^2 - 9} = 4$`, [R`$$x^2 - 9 = 16$$$$x^2 = 25$$$$x = \pm 5$$`, R`Con los dos, $\sqrt{16} = 4$ ✓. Valen <b>5 y −5</b>.`]],
 [R`Resuelve: $\;\sqrt{5x - 1} = \sqrt{2x + 8}$`, [R`$$5x - 1 = 2x + 8$$$$3x = 9$$$$x = 3$$`, R`$\sqrt{14} = \sqrt{14}$ ✓`]],
 [R`Resuelve: $\;x + \sqrt{x} = 6$`, [R`$$\sqrt{x} = 6 - x$$$$x = 36 - 12x + x^2$$`, L.ec2(1,-13,36), R`Con 4: $4 + 2 = 6$ ✓. Con 9: $9 + 3 = 12$ ✗.<br>La solución es <b>4</b>.`]],
 [R`Resuelve: $\;\sqrt{x + 7} = 1 + \sqrt{x}$`, [R`$$x + 7 = 1 + 2\sqrt{x} + x$$$$6 = 2\sqrt{x}$$$$\sqrt{x} = 3$$$$x = 9$$`, R`$\sqrt{16} = 1 + \sqrt{9}$ ✓`]],
 [R`Resuelve: $\;2\sqrt{x + 1} - x = 1$`, [R`$$2\sqrt{x + 1} = x + 1$$$$4(x + 1) = x^2 + 2x + 1$$`, L.ec2(1,-2,-3), R`Con 3: $2 \cdot 2 - 3 = 1$ ✓. Con −1: $0 + 1 = 1$ ✓.<br>Valen <b>las dos</b>.`]],
 [R`Un péndulo de $l$ metros tarda, más o menos, $2\sqrt{l}$ segundos en ir y volver. ¿Cuánto mide si tarda 5 segundos?`, [R`$$2\sqrt{l} = 5$$$$\sqrt{l} = 2,5$$$$l = 6,25$$El péndulo mide <b>6,25 m</b>.`]]]},
{t:"Exponenciales y logarítmicas", d:"La incógnita está en el exponente o dentro de un logaritmo.",
 f:[
 ["Ecuaciones exponenciales", R`<p><b>1. Misma base</b>: igualo los exponentes.</p><div class='tc-ej'>$$2^{x+1} = 32$$$$2^{x+1} = 2^5$$$$x = 4$$</div><p><b>2. Cambio de variable</b>, si hay sumas: $a^x = t$.</p><div class='tc-ej'>$$4^x = (2^2)^x = (2^x)^2 = t^2$$</div><p><b>3. Tomar logaritmos</b>, si no hay base común.</p><div class='tc-ej'>$$3^x = 20$$$$x = \dfrac{\log 20}{\log 3} \approx 2,73$$</div>`],
 ["Ecuaciones logarítmicas", R`<ol class='tc-pasosf'><li>Con las propiedades, dejo <b>un solo logaritmo</b> a cada lado.</li><li>Igualo lo de dentro.</li><li><b>Compruebo</b>: lo de dentro de cada logaritmo tiene que ser positivo.</li></ol><div class='tc-ej'>$$\log x + \log 5 = 2$$$$\log 5x = \log 100$$$$5x = 100$$$$x = 20$$</div><p class='tc-ojo'>Un número suelto se escribe como logaritmo: $2 = \log 100$.</p>`]],
 e:[
 ["Misma base", ...I("Resuelve:", [[R`$3^{2x-1} = 27$`,R`$3^{2x-1} = 3^3$. Entonces $2x - 1 = 3$ y <b>$x = 2$</b>.`],[R`$5^{x^2} = 625$`,R`$5^{x^2} = 5^4$. Entonces $x^2 = 4$ y <b>$x = \pm 2$</b>.`]])],
 ["Cambio de variable", R`Resuelve: $\;4^x - 6 \cdot 2^x + 8 = 0$`, [R`$2^x = t$ y $4^x = t^2$.` + L.ec2(1,-6,8,"t"), R`Deshago el cambio.$$2^x = 4 \qquad x = 2$$$$2^x = 2 \qquad x = 1$$`]],
 ["Con propiedades", R`Resuelve: $\;3^{x+1} + 3^x = 36$`, [R`Separo el exponente.$$3 \cdot 3^x + 3^x = 36$$`, R`$$4 \cdot 3^x = 36$$$$3^x = 9$$$$x = 2$$`]],
 ["Logarítmica", R`Resuelve: $\;\log x + \log (x - 3) = 1$`, [R`La suma es el logaritmo del producto y $1 = \log 10$.$$\log \left(x(x - 3)\right) = \log 10$$`, R`$$x^2 - 3x = 10$$`, L.ec2(1,-3,-10), R`Con $-2$ saldría $\log(-2)$, que no existe. La solución es <b>$x = 5$</b>.`]]],
 o:[[1,2,3],[4]],
 c:[
 I("Resuelve:", [["$2^x = 64$","$x = 6$"],[R`$10^{x-2} = 0,01$`,R`$10^{x-2} = 10^{-2}$: $x = 0$`],[R`$9^x = 27$`,R`$3^{2x} = 3^3$: $x = \dfrac{3}{2}$`]]),
 [R`Resuelve: $\;2^{x^2 - 3x} = \dfrac{1}{4}$`, [R`$$2^{x^2 - 3x} = 2^{-2}$$Igualo exponentes.` , L.ec2(1,-3,2)]],
 [R`Resuelve: $\;9^x - 8 \cdot 3^x - 9 = 0$`, [R`$3^x = t$.` + L.ec2(1,-8,-9,"t"), R`$$3^x = 9 \qquad x = 2$$$3^x = -1$ no tiene solución: una potencia de 3 es siempre positiva. La solución es <b>$x = 2$</b>.`]],
 [R`Resuelve: $\;2^{x+2} - 2^x = 24$`, [R`$$4 \cdot 2^x - 2^x = 24$$$$3 \cdot 2^x = 24$$$$2^x = 8$$$$x = 3$$`]],
 [R`Resuelve con la calculadora: $\;5^x = 12$`, [R`Tomo logaritmos.$$x = \dfrac{\log 12}{\log 5} \approx 1,54$$`]],
 I("Resuelve:", [[R`$\log_2 (x - 1) = 3$`,R`$x - 1 = 2^3$: $x = 9$`],[R`$\log (2x) = \log (x + 7)$`,R`$2x = x + 7$: $x = 7$`]]),
 [R`Resuelve: $\;2\log x - \log (x + 20) = 1$`, [R`El 2 pasa al exponente y la resta es un cociente.$$\log \dfrac{x^2}{x + 20} = \log 10$$$$x^2 = 10(x + 20)$$`, L.ec2(1,-10,-200), R`$\log(-10)$ no existe: la solución es <b>$x = 20$</b>.`]],
 [R`Se meten 1000 € en un banco al 3 % anual y cada año se tienen $1000 \cdot 1,03^t$ euros. ¿Cuántos años tardan en ser 1500 €?`, [R`$$1000 \cdot 1,03^t = 1500$$$$1,03^t = 1,5$$`, R`$$t = \dfrac{\log 1,5}{\log 1,03} \approx 13,72$$Se pasan de 1500 € a los <b>14 años</b>.`]]]}
]);
})();
window.TEMA.num = 4;
/* vídeos de la lista de Mercedes para este tema */
window.TEMA.videos = [["Bicuadradas","https://youtu.be/mwOU-AGJtdY"],["Por factorización (1)","https://youtu.be/uFuaVplW7S8"],["Por factorización (2)","https://youtu.be/eEB3UNWdqI8"],["Racionales (1)","https://youtu.be/r_EMdz5cNnQ"],["Racionales (2)","https://youtu.be/P1Fjg1pdRQ0"],["Con radicales (1)","https://youtu.be/SF3xUqRHMis"],["Con radicales (2)","https://youtu.be/rBMznqWO3Ww"],["Con radicales (3)","https://youtu.be/RRofS46oY-c"]];
