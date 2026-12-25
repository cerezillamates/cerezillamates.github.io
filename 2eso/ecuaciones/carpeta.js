/* 2.º ESO · Ecuaciones: las fichas y los ejercicios que llevan detrás (ver assets/v2/tema-contenido.js) */
(function(){
const R = String.raw, A = window.ALG;
window.CARPETA = {
1: [
 {t:"La balanza", d:"L1 L2 L3 C3 T1 T2 T6",
  g:A.balanza(["x","x","1"],["7"],"2x + 1 = 7"),
  h:R`<p>Una <b>ecuación</b> es una igualdad con una letra, la incógnita. Resolverla es encontrar el número que la cumple: la <b>solución</b>.</p><p>Si hago lo mismo en los dos platos, sigue en equilibrio. Por eso, al pasar al otro miembro:</p><ul><li>lo que <b>suma</b> pasa restando</li><li>lo que <b>resta</b> pasa sumando</li><li>lo que <b>multiplica</b> pasa dividiendo, con su signo</li><li>lo que <b>divide</b> pasa multiplicando</li></ul><div class="tc-ej">$$2x = 7 - 1 = 6$$$$x = \dfrac{6}{2} = 3$$</div><p class="tc-ojo">De $4x = 2$ sale $x = \dfrac{2}{4} = \dfrac{1}{2}$, no $x = 2$</p>`},
 {t:"Con paréntesis", d:"L4 L5 T3 T4 T5", en:{"L5.1":"Resuelve: $2x + 1 = 2x + 7$", "L5.2":"Resuelve: $2(x + 1) = 2x + 2$"},
  h:R`<div class="tc-par"><div><ol><li>Quito <b>paréntesis</b>.</li><li>Las <b>x</b> a un lado y los números al otro.</li><li><b>Junto</b>.</li><li><b>Despejo</b> y compruebo.</li></ol></div><div class="tc-ej">$$2(x - 3) = 5x + 9$$$$2x - 6 = 5x + 9$$$$2x - 5x = 9 + 6$$$$-3x = 15$$$$x = \dfrac{15}{-3} = -5$$</div></div><p>Si se van las x:</p><ul><li>$0 = 5$: <b>no tiene solución</b></li><li>$0 = 0$: <b>infinitas soluciones</b>, valen todos los números</li></ul><p class="tc-ojo">El menos cambia los dos signos: $-2(x - 5) = -2x + 10$</p>`}],
2: [
 {t:"Quitar denominadores", d:"L1 L3 C3 T1 T2 T4",
  h:R`<div class="tc-par"><div><ol><li>Multiplico <b>todos</b> los términos por el m.c.m.</li><li>Quito <b>paréntesis</b>.</li><li>Las <b>x</b> a un lado y los números al otro.</li><li><b>Despejo</b> y compruebo.</li></ol></div><div class="tc-ej"><p>m.c.m.$(2, 5) = 10$</p>$$\dfrac{x}{2} + 1 = \dfrac{x + 8}{5}$$$$5x + 10 = 2(x + 8)$$$$5x - 2x = 16 - 10$$$$3x = 6$$$$x = 2$$</div></div><p class="tc-ojo">El 1 también se multiplica por 10.</p><p class="tc-ojo">Los denominadores no se borran: se van al multiplicar todo por el m.c.m.</p>`},
 {t:"El menos delante de la fracción", d:"L4 L5 T3 T5 T6",
  h:R`<p>La raya de la fracción es un paréntesis: el menos cambia el signo de <b>todo</b> el numerador.</p><div class="tc-ej"><p>m.c.m.$(5, 7) = 35$</p>$$\dfrac{x}{5} - \dfrac{x - 6}{7} = 1$$$$7x - 5(x - 6) = 35$$$$7x - 5x + 30 = 35$$$$2x = 5$$$$x = \dfrac{5}{2}$$</div><p class="tc-ojo">$-5(x - 6)$ es $-5x + 30$, no $-5x - 30$</p>`}],
3: [
 {t:"Incompletas, sin la fórmula", d:"L2 L3 T1 T2",
  h:R`<p>Ordenada y con $a \neq 0$:</p><div class="tc-reg">$$ax^2 + bx + c = 0$$</div><div class="tc-par"><div><b>Falta la x</b><p>Despejo y hago la raíz con $\pm$.</p><div class="tc-ej">$$x^2 - 64 = 0$$$$x^2 = 64$$$$x = \pm\sqrt{64} = \pm 8$$</div></div><div><b>Falta el número</b><p>Factor común. Un producto es 0 si alguno de sus factores es 0.</p><div class="tc-ej">$$x^2 - 6x = 0$$$$x(x - 6) = 0$$$$x = 0 \quad \text{o} \quad x = 6$$</div></div></div><p class="tc-ojo">$x^2 = 16$ tiene dos soluciones: 4 y −4</p>`},
 {t:"La fórmula", d:"L4 C4 T3 T4 T5 T6",
  g:TABLA([["$b^2 - 4ac$","Soluciones"],["Positivo","Dos"],["Cero","Una, doble"],["Negativo","Ninguna"]]),
  h:R`$$x = \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}$$<p>Antes de la fórmula, <b>ordeno</b> e igualo a 0.</p><div class="tc-ej">$$x^2 - 8x + 15 = 0$$<p>$a = 1$, $b = -8$, $c = 15$</p>$$x = \dfrac{8 \pm \sqrt{64 - 60}}{2} = \dfrac{8 \pm 2}{2}$$$$x_1 = 5 \qquad x_2 = 3$$</div><p class="tc-ojo">Si $b = -8$, entonces $-b = 8$ y $b^2 = (-8)^2 = 64$</p><p class="tc-ojo">Se divide todo entre $2a$, también $-b$.</p>`}],
4: [
 {t:"De números y de dinero", d:"L1 L5 C5 T1 T2 T3 T6",
  h:R`<div class="tc-par"><div><ol><li>Escribo qué es la <b>x</b>, casi siempre lo más pequeño.</li><li>Escribo <b>lo demás</b> con la x.</li><li>Planteo la <b>ecuación</b> y la resuelvo.</li><li>Compruebo y contesto con una <b>frase</b>.</li></ol></div><div class="tc-ej"><p>Un número y su triple suman 28.</p><p>El número: $x$. Su triple: $3x$</p>$$x + 3x = 28$$$$4x = 28$$$$x = 7$$<p>Los números son 7 y 21.</p></div></div><ul><li><b>Es</b> se escribe =</li><li><b>Entre los dos</b>, sumando</li><li>Con <b>fracciones</b> de un total: partes + lo que queda = total</li></ul><p class="tc-ojo">Si A es el doble de B, $A = 2B$</p>`},
 {t:"De edades y de geometría", d:"L3 L4 T4 T5 T7",
  g:TABLA([["","Ahora","Dentro de $x$ años"],["Madre","$42$","$42 + x$"],["Hijo","$12$","$12 + x$"]]),
  h:R`<ul><li><b>Edades</b>: hago la tabla. Los años pasan para todos y la ecuación sale de la segunda columna.</li><li><b>Geometría</b>: dibujo la figura y pongo las medidas con la x.</li></ul><p class="tc-ej">¿Cuándo tendrá la madre el triple?</p><div class="tc-ej">$$42 + x = 3(12 + x)$$$$42 + x = 36 + 3x$$$$6 = 2x$$$$x = 3$$<p>Dentro de 3 años.</p></div><p class="tc-ojo">Hallar la x no siempre es contestar: vuelve a leer la pregunta.</p>`}]
};
})();
