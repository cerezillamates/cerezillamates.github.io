/* Laboratorios de 2.º Bach Ciencias: los ejercicios de «Corrige tú», «Ordena los pasos» y «Parecidos, pero distintos».
   Páginas: 2bach-ciencias/laboratorio/ (algebra.html, index.html, probabilidad.html). Van en el orden de los apartados. */
(function(){
"use strict";
var L = LABO, S = String.raw;
/* [enunciado, pasos bien, pasos con el fallo, línea del fallo, por qué] */
function corr(id, x){ L.corrige.fijos[id] = x.map(function(z){ return {e: z[0], bien: z[1], mal: z[2], k: z[3], x: z[4], b: z[1][z[3]]}; }); }
L.corrige.fijos = L.corrige.fijos || {};

/* ==================== Álgebra y Geometría ==================== */
corr("2cie-alg", [
  [S`Calcula $A^2$, con $A = \begin{pmatrix} 1 & 3 \\ 0 & 1 \end{pmatrix}$.`, [S`$A^2 = \begin{pmatrix} 1 & 3 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 3 \\ 0 & 1 \end{pmatrix}$`, S`$A^2 = \begin{pmatrix} 1 & 6 \\ 0 & 1 \end{pmatrix}$`], [S`$A^2 = \begin{pmatrix} 1^2 & 3^2 \\ 0^2 & 1^2 \end{pmatrix}$`, S`$A^2 = \begin{pmatrix} 1 & 9 \\ 0 & 1 \end{pmatrix}$`], 0, S`$A^2$ es $A \cdot A$: fila por columna. No se eleva cada número.`],
  [S`¿Para qué valores de $m$ no tiene inversa $A = \begin{pmatrix} m & 2 \\ 3 & m - 1 \end{pmatrix}$?`, [S`$|A| = m(m - 1) - 6 = m^2 - m - 6$`, S`$m^2 - m - 6 = 0 \iff m = 3,\ m = -2$`, S`No tiene inversa si $m = 3$ o $m = -2$`], [S`$|A| = m(m - 1) - 6 = m^2 - 7$`, S`$m^2 - 7 = 0 \iff m = \pm\sqrt7$`, S`No tiene inversa si $m = \pm\sqrt7$`], 0, S`$m(m - 1) = m^2 - m$.`],
  [S`$A$ tiene inversa. Despeja $X$ en $XA + B = C$.`, [S`$XA = C - B$`, S`$XAA^{-1} = (C - B)A^{-1}$`, S`$X = (C - B)A^{-1}$`], [S`$XA = C - B$`, S`$A^{-1}XA = A^{-1}(C - B)$`, S`$X = A^{-1}(C - B)$`], 1, S`$A$ está a la derecha de $X$: se multiplica por la derecha.`],
  [S`Discute según $a$: $\begin{cases} x + y = 2 \\ 2x + ay = 4 \end{cases}$`, [S`$|A| = a - 2 = 0 \iff a = 2$`, S`Si $a \ne 2$: S.C.D.`, S`Si $a = 2$: $\operatorname{rg}A = \operatorname{rg}A^* = 1$, S.C.I.`], [S`$|A| = a - 2 = 0 \iff a = 2$`, S`Si $a \ne 2$: S.C.D.`, S`Si $a = 2$: $|A| = 0$, S.I.`], 2, S`Con $|A| = 0$ hay que mirar los rangos. Aquí la segunda ecuación es el doble de la primera.`],
  [S`Halla un director de $r \equiv \begin{cases} x + y = 1 \\ y - z = 2 \end{cases}$`, [S`$\vec n_1 = (1, 1, 0) \qquad \vec n_2 = (0, 1, -1)$`, S`$\vec u = \vec n_1 \times \vec n_2 = (-1, 1, 1)$`], [S`$\vec n_1 = (1, 1, 0) \qquad \vec n_2 = (0, 1, -1)$`, S`$\vec u = \vec n_1 \times \vec n_2 = (-1, -1, 1)$`], 1, S`La coordenada de $\vec j$ cambia de signo. Compruébalo: $\vec u \cdot \vec n_1$ tiene que dar 0.`],
  [S`Halla el plano que pasa por $A(1, 0, 2)$ y es perpendicular a una recta de director $(2, -1, 3)$.`, [S`$2x - y + 3z + D = 0$`, S`$2 - 0 + 6 + D = 0 \iff D = -8$`, S`$2x - y + 3z - 8 = 0$`], [S`$2x - y + 3z + D = 0$`, S`$2 - 0 + 6 + D = 0 \iff D = 8$`, S`$2x - y + 3z + 8 = 0$`], 1, S`Al despejar, el 8 pasa restando.`],
  [S`Halla el simétrico de $P(1, 2, 3)$ respecto de $\pi \equiv x + y + z = 3$.`, [S`Recta perpendicular por $P$: $(1 + t,\ 2 + t,\ 3 + t)$`, S`$6 + 3t = 3 \iff t = -1$`, S`$M(0, 1, 2)$`, S`$P' = 2M - P = (-1, 0, 1)$`], [S`Recta perpendicular por $P$: $(1 + t,\ 2 + t,\ 3 + t)$`, S`$6 + 3t = 3 \iff t = -1$`, S`$M(0, 1, 2)$`, S`El simétrico es $(0, 1, 2)$`], 3, S`$M$ está en el plano: es la proyección. El simétrico está al otro lado.`],
  [S`El tetraedro de vértices $(0,0,0)$, $(1,0,0)$, $(0,2,0)$ y $(0,0,m)$ tiene volumen 2. Halla $m$.`, [S`$V = \dfrac16\left|\begin{vmatrix} 1 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & m \end{vmatrix}\right| = \dfrac{|2m|}6$`, S`$\dfrac{|2m|}6 = 2 \iff |m| = 6$`, S`$m = 6$ o $m = -6$`], [S`$V = \dfrac16\left|\begin{vmatrix} 1 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & m \end{vmatrix}\right| = \dfrac{|2m|}6$`, S`$\dfrac{|2m|}6 = 2 \iff |m| = 6$`, S`$m = 6$`], 2, S`El valor absoluto da dos casos: el cuarto vértice puede estar arriba o abajo.`]
]);
L.ordena.fijos["2cie-alg"] = [
  {e: S`Halla $X$ en $AX = 2X + B$. $A - 2I$ tiene inversa.`, L: [[S`$AX - 2X = B$`], [S`$(A - 2I)X = B$`], [S`Calculo $A - 2I$ y su inversa`], [S`Multiplico por la izquierda por $(A - 2I)^{-1}$`, [2]], [S`$X = (A - 2I)^{-1}B$`]]},
  {e: S`Discute según $m$: $\begin{cases} x + y + z = 1 \\ x + my + z = m \\ x + y + mz = 1 \end{cases}$. Primero, el caso general.`, L: [[S`$|A| = (m - 1)^2$`], [S`$|A| = 0 \iff m = 1$`], [S`Si $m \ne 1$: $\operatorname{rg}A = \operatorname{rg}A^* = 3$, S.C.D.`], [S`Si $m = 1$: las tres ecuaciones son $x + y + z = 1$`], [S`$\operatorname{rg}A = \operatorname{rg}A^* = 1$: S.C.I., con dos parámetros`]]},
  {e: S`Halla el simétrico de $P(3, 0, 0)$ respecto de $r \equiv (t, t, t)$.`, L: [[S`Plano por $P$ perpendicular a $r$: $x + y + z = 3$`], [S`Lo corto con $r$: $3t = 3 \iff t = 1$`], [S`$M(1, 1, 1)$`], [S`$M$ es el punto medio de $P$ y $P'$: $P' = 2M - P$`], [S`$P'(-1, 2, 2)$`]]},
  {e: S`Halla el plano que contiene a $r$ y es paralelo a $s$.`, L: [[S`Un punto $A$ y un director $\vec u$ de $r$`, []], [S`Un director $\vec v$ de $s$`, []], [S`$\vec n = \vec u \times \vec v$`, [0, 1]], [S`$Ax + By + Cz + D = 0$, con $\vec n = (A, B, C)$`], [S`Sustituyo el punto de $r$ y saco $D$`]]},
  {e: S`Halla la distancia entre dos rectas que se cruzan.`, L: [[S`Punto $A$ y director $\vec u$ de $r$; punto $B$ y director $\vec v$ de $s$`], [S`$[\overrightarrow{AB}, \vec u, \vec v] \ne 0$: se cruzan`], [S`$|\vec u \times \vec v|$`, [0]], [S`$d = \dfrac{|[\overrightarrow{AB}, \vec u, \vec v]|}{|\vec u \times \vec v|}$`, [1, 2]]]}
];
L.parecidos["2cie-alg"] = [
  {e: S`$A$ es de orden 3 y $|A| = 2$. ¿Cuánto vale?`, L: [
    [S`$|2A|$`, S`$16$`, "El 2 multiplica a las tres filas."], [S`$|A^2|$`, S`$4$`, "El determinante de un producto es el producto de los determinantes."],
    [S`$|A^{-1}|$`, S`$\dfrac12$`, S`$|A| \cdot |A^{-1}| = |I| = 1$.`], [S`$|A^t|$`, S`$2$`, "Cambiar filas por columnas no cambia el determinante."]]},
  {e: S`Despeja $X$. Las inversas que hacen falta existen.`, L: [
    [S`$AX = B$`, S`$A^{-1}B$`, S`$A$ está a la izquierda de $X$.`], [S`$XA = B$`, S`$BA^{-1}$`, S`$A$ está a la derecha de $X$.`],
    [S`$AX = X + B$`, S`$(A - I)^{-1}B$`, S`Primero se juntan las $X$ y se saca factor común.`], [S`$AXA = B$`, S`$A^{-1}BA^{-1}$`, S`Hay una $A$ a cada lado.`]]},
  {e: S`$A \in r$ y $B \in s$, con directores $\vec u$ y $\vec v$. ¿Cómo son las rectas?`, L: [
    [S`$\vec u$ y $\vec v$ proporcionales, $B \in r$`, "Coincidentes", "Misma dirección y un punto común."], [S`$\vec u$ y $\vec v$ proporcionales, $B \notin r$`, "Paralelas", "Misma dirección y ningún punto común."],
    [S`$\vec u$ y $\vec v$ no proporcionales, $[\overrightarrow{AB}, \vec u, \vec v] = 0$`, "Se cortan", "Los tres vectores están en un plano."], [S`$[\overrightarrow{AB}, \vec u, \vec v] \ne 0$`, "Se cruzan", "No hay ningún plano que contenga a las dos."]]},
  {e: "¿Qué cuenta haces?", L: [
    [S`Área del triángulo $ABC$`, S`$\dfrac12|\overrightarrow{AB} \times \overrightarrow{AC}|$`, "Es la mitad del paralelogramo."], [S`Área del paralelogramo de lados $AB$ y $AC$`, S`$|\overrightarrow{AB} \times \overrightarrow{AC}|$`, "El módulo del producto vectorial es justo esa área."],
    [S`Volumen del tetraedro $ABCD$`, S`$\dfrac16|[\overrightarrow{AB}, \overrightarrow{AC}, \overrightarrow{AD}]|$`, "El tetraedro es la sexta parte del paralelepípedo."], [S`¿Es recto el ángulo $A$?`, S`$\overrightarrow{AB} \cdot \overrightarrow{AC}$`, "Si es recto, el producto escalar vale 0."]]}
];

/* ==================== Análisis ==================== */
corr("2cie-an", [
  [S`Calcula $\lim\limits_{x \to 0} \dfrac{1 - \cos x}{x^2}$`, [S`$= \left[\dfrac00\right] = \lim\limits_{x \to 0} \dfrac{\operatorname{sen}x}{2x} = \left[\dfrac00\right]$`, S`$= \lim\limits_{x \to 0} \dfrac{\cos x}2$`, S`$= \dfrac12$`], [S`$= \left[\dfrac00\right] = \lim\limits_{x \to 0} \dfrac{\operatorname{sen}x}{2x} = \left[\dfrac00\right]$`, S`$= \lim\limits_{x \to 0} \dfrac{-\cos x}2$`, S`$= -\dfrac12$`], 1, S`La derivada del seno es el coseno. El menos sale al derivar el coseno.`],
  [S`Calcula $\lim\limits_{x \to +\infty} \left(\sqrt{x^2 + 4x} - x\right)$`, [S`$= [\infty - \infty]$`, S`Por el conjugado: $= \lim\limits_{x \to +\infty} \dfrac{4x}{\sqrt{x^2 + 4x} + x}$`, S`$= \dfrac4{1 + 1} = 2$`], [S`$= [\infty - \infty]$`, S`$= 0$`], 1, S`$\infty - \infty$ es una indeterminación: no vale 0. Con una raíz, se usa el conjugado.`],
  [S`Halla $a$ para que $\lim\limits_{x \to 0} \dfrac{e^x - ax - 1}{x^2}$ sea finito.`, [S`$= \left[\dfrac00\right] = \lim\limits_{x \to 0} \dfrac{e^x - a}{2x} = \left[\dfrac{1 - a}0\right]$`, S`Finito: $1 - a = 0 \iff a = 1$`, S`$\lim\limits_{x \to 0} \dfrac{e^x}2 = \dfrac12$`], [S`$= \left[\dfrac00\right] = \lim\limits_{x \to 0} \dfrac{e^x - a}{2x} = \left[\dfrac{1 - a}0\right]$`, S`El denominador es 0: es infinito para cualquier $a$`], 1, S`Si el numerador también vale 0, vuelve a salir $\frac00$ y el límite puede ser finito.`],
  [S`Deriva $f(x) = \operatorname{sen}^2(3x)$`, [S`$f'(x) = 2\operatorname{sen}(3x) \cdot \cos(3x) \cdot 3$`, S`$f'(x) = 6\operatorname{sen}(3x)\cos(3x)$`], [S`$f'(x) = 2\operatorname{sen}(3x) \cdot \cos(3x)$`], 0, S`Falta la derivada de lo de más adentro: la de $3x$ es 3.`],
  [S`Halla las tangentes a $f(x) = x^3 - 3x$ paralelas a $y = 9x$.`, [S`$f'(x) = 9 \iff 3x^2 - 3 = 9$`, S`$x^2 = 4 \iff x = \pm2$`, S`Dos tangentes: en $(2, 2)$ y en $(-2, -2)$`], [S`$f'(x) = 9 \iff 3x^2 - 3 = 9$`, S`$x^2 = 4 \iff x = 2$`, S`Una tangente: en $(2, 2)$`], 1, S`$x^2 = 4$ tiene dos soluciones.`],
  [S`¿Tiene puntos de inflexión $f(x) = x^4$?`, [S`$f''(x) = 12x^2$`, S`$f''(x) = 0 \iff x = 0$`, S`$f''(-1) > 0$ y $f''(1) > 0$: no tiene`], [S`$f''(x) = 12x^2$`, S`$f''(x) = 0 \iff x = 0$`, S`Punto de inflexión: $(0, 0)$`], 2, S`Hace falta que cambie la curvatura, y aquí es convexa a los dos lados.`],
  [S`Calcula $\displaystyle\int x\,e^{2x}\,dx$`, [S`$u = x$, $\ dv = e^{2x}dx$, $\ du = dx$, $\ v = \dfrac{e^{2x}}2$`, S`$= \dfrac{x\,e^{2x}}2 - \displaystyle\int \dfrac{e^{2x}}2\,dx$`, S`$= \dfrac{x\,e^{2x}}2 - \dfrac{e^{2x}}4 + C$`], [S`$u = x$, $\ dv = e^{2x}dx$, $\ du = dx$, $\ v = 2e^{2x}$`, S`$= 2x\,e^{2x} - \displaystyle\int 2e^{2x}\,dx$`, S`$= 2x\,e^{2x} - e^{2x} + C$`], 0, S`$v$ es la integral de $e^{2x}$, no su derivada.`],
  [S`Calcula $\displaystyle\int \dfrac{1}{x^2 - 1}\,dx$`, [S`$\dfrac1{x^2 - 1} = \dfrac A{x - 1} + \dfrac B{x + 1}$`, S`$A = \dfrac12$, $\ B = -\dfrac12$`, S`$= \dfrac12\ln|x - 1| - \dfrac12\ln|x + 1| + C$`], [S`$= \ln|x^2 - 1| + C$`], 0, S`Para que salga ese logaritmo, arriba tendría que estar $2x$.`],
  [S`Calcula $\displaystyle\int \dfrac{1}{1 + e^x}\,dx$ con $t = e^x$.`, [S`$dx = \dfrac{dt}t$: $\ \displaystyle\int \dfrac{1}{t(1 + t)}\,dt$`, S`$= \displaystyle\int \left(\dfrac1t - \dfrac1{1 + t}\right)dt = \ln|t| - \ln|1 + t| + C$`, S`$= x - \ln(1 + e^x) + C$`], [S`$\displaystyle\int \dfrac{1}{1 + t}\,dt$`, S`$= \ln|1 + t| + C$`, S`$= \ln(1 + e^x) + C$`], 0, S`Falta cambiar $dx$: $dt = e^x\,dx$, así que $dx = \dfrac{dt}t$.`],
  [S`$F(x) = \displaystyle\int_1^x \ln t\,dt$, con $x > 0$. ¿Dónde se anula $F'$?`, [S`$F'(x) = \ln x$`, S`$\ln x = 0 \iff x = 1$`], [S`$F'(x) = \dfrac1x$`, S`No se anula nunca`], 0, S`Por el teorema fundamental, $F'$ es la función de dentro, sin derivar.`],
  [S`$f(x) = x^2$ gira alrededor de $OX$, de $x = 0$ a $x = 1$. Halla el volumen.`, [S`$V = \pi\displaystyle\int_0^1 (x^2)^2\,dx = \pi\displaystyle\int_0^1 x^4\,dx$`, S`$= \pi\left[\dfrac{x^5}5\right]_0^1 = \dfrac\pi5$ u³`], [S`$V = \pi\left(\displaystyle\int_0^1 x^2\,dx\right)^2$`, S`$= \pi \cdot \left(\dfrac13\right)^2 = \dfrac\pi9$ u³`], 0, S`Primero se eleva al cuadrado la función y después se integra.`]
]);
L.ordena.fijos["2cie-an"] = [
  {e: S`Halla $a$ y $b$ para que $f(x) = \begin{cases} ax^2 + b & \text{si } x \le 1 \\ \ln x & \text{si } x > 1 \end{cases}$ sea derivable en $x = 1$.`, L: [[S`Continua: $a + b = \ln 1 = 0$`], [S`$f'(x) = \begin{cases} 2ax & \text{si } x < 1 \\ \dfrac1x & \text{si } x > 1 \end{cases}$`], [S`$f'(1^-) = f'(1^+) \iff 2a = 1$`], [S`$a = \dfrac12$`], [S`$b = -\dfrac12$`]]},
  {e: S`Halla las asíntotas de $f(x) = \dfrac{x^2}{x - 1}$. Primero la vertical.`, L: [[S`$\lim\limits_{x \to 1} \dfrac{x^2}{x - 1} = \left[\dfrac10 = \infty\right]$. A.V.: $x = 1$`], [S`$\lim\limits_{x \to \pm\infty} f(x) = \pm\infty$: no hay A.H.`], [S`$m = \lim\limits_{x \to \pm\infty} \dfrac{f(x)}x = 1$`], [S`$n = \lim\limits_{x \to \pm\infty} (f(x) - x) = \lim\limits_{x \to \pm\infty} \dfrac x{x - 1} = 1$`], [S`A.O.: $y = x + 1$`]]},
  {e: S`Una caja de base cuadrada y sin tapa tiene un volumen de 32 dm³. ¿Qué medidas gastan menos material?`, L: [[S`$x$: lado de la base. $h$: altura`], [S`$x^2h = 32 \iff h = \dfrac{32}{x^2}$`], [S`$S(x) = x^2 + 4xh = x^2 + \dfrac{128}x$`], [S`$S'(x) = 2x - \dfrac{128}{x^2} = 0 \iff x^3 = 64 \iff x = 4$`], [S`$S''(4) = 2 + \dfrac{256}{4^3} > 0$: mínimo`, [3]], [S`$h = \dfrac{32}{16} = 2$`, [3]], [S`4 dm de lado y 2 dm de alto`, [4, 5]]]},
  {e: S`Calcula $\displaystyle\int x^2e^x\,dx$`, L: [[S`$u = x^2$, $\ dv = e^x\,dx$`], [S`$= x^2e^x - \displaystyle\int 2x\,e^x\,dx$`], [S`Otra vez por partes: $u = 2x$, $\ dv = e^x\,dx$`], [S`$= x^2e^x - \left(2x\,e^x - \displaystyle\int 2e^x\,dx\right)$`], [S`$= (x^2 - 2x + 2)\,e^x + C$`]]},
  {e: S`Halla el área entre $f(x) = x^2$ y $g(x) = x + 2$.`, L: [[S`$x^2 = x + 2 \iff x = -1,\ x = 2$`], [S`En medio, $f(0) = 0$ y $g(0) = 2$: la recta va por encima`], [S`$A = \displaystyle\int_{-1}^2 (x + 2 - x^2)\,dx$`], [S`$= \left[\dfrac{x^2}2 + 2x - \dfrac{x^3}3\right]_{-1}^2$`], [S`$= \dfrac{10}3 - \left(-\dfrac76\right)$`], [S`$A = \dfrac92$ u²`]]}
];
L.parecidos["2cie-an"] = [
  {e: "¿Qué haces en cada límite?", L: [
    [S`$\lim\limits_{x \to 0} \dfrac{x^2 + 1}{e^x}$`, "Sustituyo: 1", "No hay indeterminación."], [S`$\lim\limits_{x \to 0} \dfrac{e^x - 1}{\operatorname{sen}x}$`, S`$\left[\frac00\right]$: L'Hôpital`, "Sustituye arriba y abajo: salen dos ceros."],
    [S`$\lim\limits_{x \to 0} \dfrac{\cos x}{x^2}$`, S`$\left[\frac10\right]$: es $+\infty$`, "Arriba no sale 0: no se puede usar L'Hôpital."], [S`$\lim\limits_{x \to +\infty} x\,e^{-x}$`, S`Lo escribo $\frac x{e^x}$ y L'Hôpital`, S`Sale $\infty \cdot 0$: hace falta un cociente.`]]},
  {e: S`$f(x) = x^3 + ax^2 + bx + c$. ¿Qué sale de cada dato?`, L: [
    [S`En $x = 1$ la tangente es $y = 3x - 1$.`, S`$f(1) = 2$ y $f'(1) = 3$`, "La tangente da el punto y la pendiente."], [S`Tiene un extremo relativo en $(1, 2)$.`, S`$f(1) = 2$ y $f'(1) = 0$`, "Te dan el punto, y en un extremo la tangente es horizontal."],
    [S`Tiene un punto de inflexión en $(1, 2)$.`, S`$f(1) = 2$ y $f''(1) = 0$`, "La inflexión se busca con la segunda derivada."], [S`La normal en $(1, 2)$ tiene pendiente 2.`, S`$f(1) = 2$ y $f'(1) = -\frac12$`, "La normal es perpendicular a la tangente."]]},
  {e: "¿Cómo haces cada integral?", L: [
    [S`$\displaystyle\int x\,e^x\,dx$`, S`Por partes, con $u = x$`, "Un polinomio por una exponencial."], [S`$\displaystyle\int x\,e^{x^2}\,dx$`, S`Inmediata: $\frac12e^{x^2} + C$`, S`La derivada de $x^2$ ya está casi: solo falta un 2.`],
    [S`$\displaystyle\int \dfrac{x + 1}{x^2 - 4}\,dx$`, "Fracciones simples", "El denominador tiene dos raíces."], [S`$\displaystyle\int \dfrac{1}{1 + \sqrt x}\,dx$`, S`Con el cambio $t = \sqrt x$`, "Para quitar la raíz."]]},
  {e: S`$f$ es positiva en $(0, 2)$ y negativa en $(2, 3)$. ¿Qué calculas?`, L: [
    [S`El área entre $f$ y $OX$, de 0 a 3`, S`$\left|\int_0^2 f\right| + \left|\int_2^3 f\right|$`, "El trozo de abajo también es área."], [S`La integral de $f$, de 0 a 3`, S`$\int_0^3 f(x)\,dx$`, "Lo de abajo se resta: no es un área."],
    [S`El volumen al girar $f$ alrededor de $OX$, de 0 a 3`, S`$\pi\int_0^3 f(x)^2\,dx$`, "Al elevar al cuadrado todo es positivo."], [S`La derivada de $F(x) = \int_0^x f(t)\,dt$`, S`$f(x)$`, "Es el teorema fundamental del cálculo."]]}
];

/* ==================== Probabilidad ==================== */
corr("2cie-pr", [
  [S`El 55 % de los socios nada, el 65 % juega al tenis y el 10 % no hace nada. ¿Qué parte hace las dos cosas?`, [S`$P(N \cup T) = 1 - 0{,}1 = 0{,}9$`, S`$P(N \cap T) = 0{,}55 + 0{,}65 - 0{,}9 = 0{,}3$`], [S`$P(N \cup T) = 1 - 0{,}1 = 0{,}9$`, S`$P(N \cap T) = 0{,}55 \cdot 0{,}65 = 0{,}3575$`], 1, S`Solo se multiplican si son independientes, y no lo dicen.`],
  [S`$P(B) = 0{,}4$ y $P(A \cap B) = 0{,}1$. Halla $P(\overline A\,|\,B)$.`, [S`$P(\overline A \cap B) = 0{,}4 - 0{,}1 = 0{,}3$`, S`$P(\overline A\,|\,B) = \dfrac{0{,}3}{0{,}4} = 0{,}75$`], [S`$P(\overline A \cap B) = 1 - 0{,}1 = 0{,}9$`, S`$P(\overline A\,|\,B) = \dfrac{0{,}9}{0{,}4} = 2{,}25$`], 0, S`$\overline A \cap B$ es la parte de $B$ que no está en $A$. Además, una probabilidad no puede pasar de 1.`],
  [S`La bolsa 1 tiene 2 monedas de oro y 3 de plata. La bolsa 2, 6 de oro y 3 de plata. Eliges una bolsa al azar y sacas una moneda. ¿Probabilidad de que sea de oro?`, [S`$P(O) = \dfrac12 \cdot \dfrac25 + \dfrac12 \cdot \dfrac69$`, S`$P(O) = \dfrac8{15} \approx 0{,}5333$`], [S`$P(O) = \dfrac{2 + 6}{5 + 9}$`, S`$P(O) = \dfrac47 \approx 0{,}5714$`], 0, S`No se pueden juntar las dos bolsas: primero se elige una, y cada una tiene probabilidad $\frac12$.`],
  [S`$X \sim B(8;\ 0{,}25)$. Halla la probabilidad de al menos un éxito.`, [S`$P(X \ge 1) = 1 - P(X = 0) = 1 - 0{,}75^8$`, S`$= 0{,}8999$`], [S`$P(X = 1) = 8 \cdot 0{,}25 \cdot 0{,}75^7$`, S`$= 0{,}2670$`], 0, S`«Al menos uno» es uno o más. Lo contrario es ninguno.`],
  [S`$X \sim N(50;\ 5)$. Halla $P(45 \le X \le 60)$.`, [S`$= P(-1 \le Z \le 2) = P(Z \le 2) - P(Z \le -1)$`, S`$= 0{,}9772 - (1 - 0{,}8413) = 0{,}8185$`], [S`$= P(-1 \le Z \le 2) = P(Z \le 2) - P(Z \le -1)$`, S`$= 0{,}9772 - 0{,}8413 = 0{,}1359$`], 1, S`$P(Z \le -1) = 1 - P(Z \le 1)$.`],
  [S`Las estaturas son $N(170;\ 8)$. ¿A partir de qué estatura está el 10 % más alto?`, [S`$P(X \le k) = 0{,}90$`, S`$\dfrac{k - 170}8 = 1{,}28$`, S`$k = 180{,}24$ cm`], [S`$P(X \le k) = 0{,}10$`, S`$\dfrac{k - 170}8 = -1{,}28$`, S`$k = 159{,}76$ cm`], 0, S`El 10 % más alto está a la derecha: por debajo de $k$ queda el 90 %.`]
]);
L.ordena.fijos["2cie-pr"] = [
  {e: S`$P(A) = 0{,}5$, $P(B) = 0{,}6$ y $P(A \cup B) = 0{,}8$. ¿Son independientes?`, L: [[S`$P(A \cap B) = P(A) + P(B) - P(A \cup B)$`], [S`$P(A \cap B) = 0{,}5 + 0{,}6 - 0{,}8 = 0{,}3$`], [S`$P(A) \cdot P(B) = 0{,}5 \cdot 0{,}6 = 0{,}3$`], [S`Son iguales: $A$ y $B$ son independientes`]]},
  {e: S`La máquina $A$ hace el 70 % de las piezas y falla en el 2 %. La $B$ hace el resto y falla en el 5 %. Una pieza es defectuosa. ¿Probabilidad de que sea de $A$?`, L: [[S`Sucesos: $A$, $B$ y $D$ = defectuosa`], [S`Datos: $P(A) = 0{,}7$, $P(D\,|\,A) = 0{,}02$, $P(D\,|\,B) = 0{,}05$`], [S`$P(D) = 0{,}7 \cdot 0{,}02 + 0{,}3 \cdot 0{,}05 = 0{,}029$`], [S`$P(A\,|\,D) = \dfrac{0{,}7 \cdot 0{,}02}{0{,}029}$`], [S`$P(A\,|\,D) \approx 0{,}4828$`]]},
  {e: S`Aciertas con probabilidad 0,3. ¿Cuántos intentos hacen falta para que la probabilidad de acertar alguna vez sea de al menos 0,99?`, L: [[S`$P(X \ge 1) = 1 - 0{,}7^n$`], [S`$1 - 0{,}7^n \ge 0{,}99 \iff 0{,}7^n \le 0{,}01$`], [S`$n\ln 0{,}7 \le \ln 0{,}01$`], [S`$n \ge \dfrac{\ln 0{,}01}{\ln 0{,}7} \approx 12{,}91$`], [S`Hacen falta 13 intentos`]]},
  {e: S`$X \sim B(100;\ 0{,}36)$. Calcula $P(X \le 40)$ con la normal.`, L: [[S`$np = 36 \ge 5$ y $nq = 64 \ge 5$: se puede`], [S`$\mu = 36$, $\ \sigma = \sqrt{100 \cdot 0{,}36 \cdot 0{,}64} = 4{,}8$`], [S`$Y \sim N(36;\ 4{,}8)$`], [S`$P(X \le 40) \approx P(Y \le 40{,}5)$`], [S`$= P(Z \le 0{,}94) = 0{,}8264$`]]}
];
L.parecidos["2cie-pr"] = (L.parecidos["2bach-prob"] || []).slice(0, 5).concat([
  {e: S`$X \sim B(10;\ 0{,}2)$ cuenta los aciertos. ¿Qué calculas?`, L: [
    ["Al menos un acierto", S`$1 - 0{,}8^{10}$`, "Es el contrario de ninguno."], ["Ningún acierto", S`$0{,}8^{10}$`, "Diez fallos seguidos."],
    ["Solo un acierto", S`$10 \cdot 0{,}2 \cdot 0{,}8^9$`, "El acierto puede estar en cualquiera de los 10 sitios."], ["Todo aciertos", S`$0{,}2^{10}$`, "Diez aciertos seguidos."]]},
  {e: S`$X \sim N(100;\ 15)$. ¿Qué buscas en la tabla?`, L: [
    [S`$P(X \ge 115)$`, S`$1 - P(Z \le 1)$`, "Es la cola de la derecha."], [S`$P(X \ge 85)$`, S`$P(Z \le 1)$`, S`$P(Z \ge -1)$ es lo mismo que $P(Z \le 1)$: dibuja la campana.`],
    [S`$P(85 \le X \le 115)$`, S`$2P(Z \le 1) - 1$`, "Es la parte del centro: se quitan las dos colas."], [S`$P(X \le 130)$`, S`$P(Z \le 2)$`, S`$\frac{130 - 100}{15} = 2$.`]]}
]);
})();
