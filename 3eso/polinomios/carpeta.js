/* 3.º ESO · Polinomios: las fichas y los ejercicios que llevan detrás (ver assets/v2/tema-contenido.js) */
(function(){
const R = String.raw, A = window.ALG;
window.CARPETA = {
1: [
 {t:"Suma, resta y producto", d:"L1 T1 T2 L2 C3 L3 T3 T5 T7", en:{L1:R`Ordena $\;P(x) = 4x - 2x^3 + 1\;$ y di su grado, su coeficiente principal y su término independiente.`},
  g:A.area([["x^2",140],["−2x",90],["+3",60]],[["x",74],["+1",66]],[["x^3","−2x^2","3x"],["x^2","−2x","3"]]),
  h:R`<p><b>Ordeno</b> de mayor a menor grado. El grado es el mayor exponente.</p><p><b>Valor numérico</b>, $P(a)$: cambio la $x$ por $a$. Si $P(a) = 0$, $a$ es una <b>raíz</b>.</p><ul><li><b>Sumar</b>: junto los semejantes. Los exponentes no cambian.</li><li><b>Restar</b>: cambio todos los signos del que resta.</li><li><b>Multiplicar</b>: todos por todos. Los exponentes se suman.</li></ul><div class="tc-ej">$$(x^2 - 2x + 3)(x + 1) = x^3 - x^2 + x + 3$$</div><p>El grado del producto es la suma de los grados.</p><p class="tc-ojo">$-(x^2 - 4x + 1) = -x^2 + 4x - 1$</p><p class="tc-ojo">$x^3 + x^2$ se queda como está: no son semejantes.</p>`},
 {t:"Operaciones combinadas", d:"L4 T4 T6",
  h:R`<div class="tc-par"><div><ol><li><b>Productos</b>.</li><li>Quito <b>paréntesis</b>.</li><li>Junto <b>semejantes</b> y ordeno.</li></ol></div><div class="tc-ej">$$(x + 1)(x - 3) - 2(x^2 - 4)$$$$x^2 - 3x + x - 3 - 2x^2 + 8$$$$-x^2 - 2x + 5$$</div></div><p class="tc-ojo">El número de fuera multiplica a todos, con su signo: $-2 \cdot (-4) = 8$</p><p class="tc-ojo">$(-3)^2 = 9$, pero $-3^2 = -9$</p>`}],
2: [
 {t:"Desarrollar identidades", d:"L1 T1 L2 C3 L3 T2 T4 T7 T5",
  g:A.area([["a",140],["b",74]],[["a",122],["b",64]],[["a^2","ab"],["ab","b^2"]]),
  h:R`<div class="tc-reg">$$(a + b)^2 = a^2 + 2ab + b^2$$</div><div class="tc-reg">$$(a - b)^2 = a^2 - 2ab + b^2$$</div><div class="tc-reg">$$(a + b)(a - b) = a^2 - b^2$$</div><p>Escribo aparte quién es <b>a</b> y quién es <b>b</b>.</p><div class="tc-ej"><p>$(3x^2 - 4)^2$, con $a = 3x^2$ y $b = 4$:</p>$$(3x^2)^2 - 2 \cdot 3x^2 \cdot 4 + 4^2 = 9x^4 - 24x^2 + 16$$</div><p class="tc-ojo">El cuadrado es de todo: $(2x^2)^2 = 4x^4$</p><p class="tc-ojo">Falta el doble producto: $(3 + 4)^2 = 49$, pero $3^2 + 4^2 = 25$</p>`},
 {t:"Reconocer una identidad", d:"L4 T3 T6",
  h:R`<p>¿Cuántos términos tiene?</p><div class="tc-par"><div><b>Dos, restando</b><p>¿Son dos cuadrados?</p><div class="tc-ej">$$x^2 - 25 = (x + 5)(x - 5)$$</div></div><div><b>Tres</b><p>¿Dos cuadrados y el doble del producto?</p><div class="tc-ej">$$x^2 + 14x + 49 = (x + 7)^2$$<p>porque $2 \cdot x \cdot 7 = 14x$</p></div></div></div><p class="tc-ojo">$x^2 + 9$ no es ninguna identidad: no es $(x + 3)(x - 3)$ ni $(x + 3)^2$</p>`}],
3: [
 {t:"División de polinomios", d:"L1 L2 T1 T3 T6", en:{L2:R`Comprueba que al dividir $\;(2x^3 + x^2 - 3x + 5) : (x^2 - x + 1)\;$ salen $C(x) = 2x + 3$ y $R(x) = -2x + 2$.`},
  g:A.division([1,3,-1,2],[1,1,-1]),
  h:R`<ol><li><b>Ordeno</b> el dividendo y pongo los ceros que falten.</li><li>Divido los <b>primeros términos</b>.</li><li>Multiplico por todo el divisor, <b>cambio el signo</b> y sumo.</li><li>Paro cuando el <b>resto</b> tiene menos grado que el divisor.</li></ol><p>La prueba:</p><div class="tc-reg">$$D(x) = d(x) \cdot C(x) + R(x)$$</div><p class="tc-ojo">En $x^4 - 3x^2 + 1$ los coeficientes son $1, 0, -3, 0, 1$</p>`},
 {t:"Ruffini y teorema del resto", d:"L3 T2 L4 C4 T4 T5",
  g:A.ruffini([1,-2,0,5],3),
  h:R`<p><b>Ruffini</b>: solo para dividir entre $x - a$.</p><ol><li>Escribo los <b>coeficientes</b>, con sus ceros, y a la izquierda, $a$.</li><li><b>Bajo</b> el primero.</li><li>Multiplico por $a$, <b>sumo</b> y repito.</li></ol><p class="tc-ej">$(x^3 - 2x^2 + 5) : (x - 3)$: $\;C(x) = x^2 + x + 3$ y $R = 14$</p><p>El cociente empieza un grado por debajo.</p><p><b>Teorema del resto</b>: el resto de $P(x) : (x - a)$ es $P(a)$.</p><p>Si $P(a) = 0$, $a$ es raíz, la división es exacta y $x - a$ es un factor.</p><p class="tc-ojo">Entre $x + 3$, en Ruffini se pone $-3$</p>`}],
4: [
 {t:"Factorizar con identidades y con la fórmula", d:"T1 L1 L2 T2",
  h:R`<ol><li>Factor <b>común</b>.<div class="tc-ej">$$3x^3 - 12x = 3x(x^2 - 4)$$</div></li><li>¿Es una <b>identidad</b>?<div class="tc-ej">$$3x(x^2 - 4) = 3x(x + 2)(x - 2)$$</div></li><li>De <b>grado 2</b>, la fórmula: si $x_1$ y $x_2$ son las soluciones,<div class="tc-reg">$$ax^2 + bx + c = a(x - x_1)(x - x_2)$$</div><div class="tc-ej">$$2x^2 - 2x - 4 = 2(x - 2)(x + 1)$$</div></li></ol><p class="tc-ojo">Si la raíz es $-1$, el factor es $x + 1$</p><p class="tc-ojo">No olvides el número de delante, $a$.</p>`},
 {t:"Factorizar con Ruffini", d:"L3 T3 T6 T9",
  g:A.ruffini([1,-6,11,-6],1),
  h:R`<p>De <b>grado 3 o más</b>, Ruffini con los divisores del número.</p><div class="tc-ej">$$x^3 - 6x^2 + 11x - 6$$<p>Pruebo con $\pm 1, \pm 2, \pm 3, \pm 6$. Con 1 el resto es 0:</p>$$(x - 1)(x^2 - 5x + 6)$$<p>El de grado 2, con la fórmula: 2 y 3.</p>$$(x - 1)(x - 2)(x - 3)$$</div><p class="tc-ojo">En cuanto quede uno de grado 2, deja Ruffini y usa la fórmula.</p><p class="tc-ojo">Si el de grado 2 no tiene raíces, se queda como está.</p>`},
 {t:"Fracciones algebraicas", d:"L4 C4 T4 T5 T10 T7 L5 T8",
  h:R`<div class="tc-par"><div><b>Simplificar</b><p>Factorizo arriba y abajo y tacho factores.</p><div class="tc-ej">$$\dfrac{x^2 - 9}{x^2 + 3x} = \dfrac{(x + 3)(x - 3)}{x(x + 3)} = \dfrac{x - 3}{x}$$</div></div><div><b>Multiplicar</b><p>En línea. Dejo los paréntesis sin multiplicar.</p></div><div><b>Dividir</b><p>En cruz.</p></div><div><b>Sumar o restar</b><p>Mismo denominador: el m.c.m.</p><div class="tc-ej">$$\dfrac{1}{x} + \dfrac{2}{x + 1} = \dfrac{x + 1 + 2x}{x(x + 1)} = \dfrac{3x + 1}{x(x + 1)}$$</div></div></div><p class="tc-ojo">Se tachan factores, nunca sumandos: en $\dfrac{x + 3}{x}$ no se tacha nada.</p>`}]
};
})();
