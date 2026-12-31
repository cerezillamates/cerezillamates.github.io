/* 1.º Bach CCSS · Polinomios y fracciones algebraicas */
(function(){
var R = String.raw, I = K.it, F = K.fl, C = K.co, A = K.ra, O = K.ob, P = window.ALG;
K.tema("1.º Bachillerato", "1bach-ccss.html", "Polinomios y fracciones algebraicas", "Operar, dividir, teorema del resto, factorizar y fracciones algebraicas.", [
{t:"Operaciones y división", d:"Suma, producto, división larga y Ruffini.",
 tp:[
 ["Sumar, restar y multiplicar", F(["Productos e identidades", "Quito paréntesis", "Junto semejantes"]) + C(["Identidades notables", R`$$(a + b)^2 = a^2 + 2ab + b^2$$$$(a - b)^2 = a^2 - 2ab + b^2$$$$(a + b)(a - b) = a^2 - b^2$$`], ["¿Qué polinomio falta?", R`Sumo $R$ a $P$ y sale $Q$:$$P + R = Q \qquad R = Q - P$$Resto $R$ a $P$ y sale $Q$:$$P - R = Q \qquad R = P - Q$$`]) + O("Un menos delante de un paréntesis cambia todos sus signos."), 0,
  [["Con dos polinomios", R`$P(x) = 2x^3 - x^2 + 4$ y $Q(x) = x^3 + 3x - 1$. Calcula: <ol><li>a) $P(x) - 2Q(x)$</li><li>b) $P(x) \cdot Q(x)$</li></ol>`, [R`a) $$2x^3 - x^2 + 4 - 2x^3 - 6x + 2$$$$-x^2 - 6x + 6$$`, R`b) Cada término de $P$, por todos los de $Q$.$$2x^6 + 6x^4 - 2x^3 - x^5 - 3x^3 + x^2 + 4x^3 + 12x - 4$$`, R`$$2x^6 - x^5 + 6x^4 - x^3 + x^2 + 12x - 4$$`]],
   ["El polinomio que falta", R`¿Qué polinomio hay que sumar a $P(x) = 3x^3 - x + 2$ para obtener $Q(x) = x^3 + 2x^2 - 5$?`, [R`$$R(x) = Q(x) - P(x)$$$$x^3 + 2x^2 - 5 - 3x^3 + x - 2$$`, R`$$R(x) = -2x^3 + 2x^2 + x - 7$$`]]]],
 ["División", F(["Ordeno y dejo hueco si falta un término", "Primero entre primero", "Multiplico y resto", "Paro: grado del resto menor que el del divisor"], R`$D(x) = d(x) \cdot C(x) + R(x)$`) + C(["Así", R`$(x^3 - 2x^2 + 5) : (x^2 + 1)$` + P.division([1,-2,0,5],[1,0,1])], ["", R`$$C(x) = x - 2$$$$R(x) = -x + 7$$Compruebo:$$(x^2 + 1)(x - 2) - x + 7$$$$x^3 - 2x^2 + 5$$`]), 0,
  [["Dividir", R`Divide: $\;(6x^4 - x^3 + 3x^2 + 7x - 1) : (2x^2 + x - 1)$`, [P.division([6,-1,3,7,-1],[2,1,-1]), R`$$C(x) = 3x^2 - 2x + 4 \qquad R(x) = x + 3$$`]],
   ["Hallar el dividendo", R`En una división, el divisor es $x^2 - 2x + 3$, el cociente, $2x + 1$ y el resto, $-x + 4$. Halla el dividendo.`, [R`$$D(x) = (x^2 - 2x + 3)(2x + 1) + (-x + 4)$$`, R`$$2x^3 + x^2 - 4x^2 - 2x + 6x + 3 - x + 4$$$$D(x) = 2x^3 - 3x^2 + 3x + 7$$`]]]],
 ["Regla de Ruffini", F(["¿El divisor es $x - a$?", "Coeficientes, con 0 si falta alguno", "$a$ a la izquierda", "Bajo, multiplico y sumo"]) + C(["Así", R`$(2x^4 - 5x^2 + 3x - 6) : (x - 2)$` + P.ruffini([2,0,-5,3,-6],2)], ["", R`El último número es el resto.$$C(x) = 2x^3 + 4x^2 + 3x + 9$$$$R = 12$$El cociente tiene un grado menos.`]) + O("Entre $x + 3$, se pone $-3$."), 0,
  [["Con términos que faltan", R`Divide por Ruffini: $\;(x^5 - 3x^3 + x - 2) : (x + 2)$`, ["Faltan $x^4$ y $x^2$: pongo dos ceros." + P.ruffini([1,0,-3,0,1,-2],-2), R`$$C(x) = x^4 - 2x^3 + x^2 - 2x + 5 \qquad R = -12$$`]]]]],
 ojo:{ojo:["$(x - 3)^2$ no es $x^2 - 9$: falta el doble producto."], truco:["Para comprobar, sustituye la $x$ por 1 al principio y al final: tiene que dar lo mismo."]},
 c:[
 [R`$P(x) = x^3 - 4x + 1$ y $Q(x) = 2x^2 - x + 3$. Calcula $P(x) \cdot Q(x)$.`, [R`$$2x^5 - x^4 + 3x^3 - 8x^3 + 4x^2 - 12x + 2x^2 - x + 3$$`, R`$$2x^5 - x^4 - 5x^3 + 6x^2 - 13x + 3$$`]],
 [R`Opera y simplifica: $\;(2x - 3)^2 - (x + 5)(x - 5)$`, [R`$$4x^2 - 12x + 9 - x^2 + 25$$$$3x^2 - 12x + 34$$`]],
 [R`¿Qué polinomio hay que restar a $4x^3 + x^2 - 2x$ para obtener $x^3 - x^2 + 6$?`, [R`$$4x^3 + x^2 - 2x - x^3 + x^2 - 6$$$$3x^3 + 2x^2 - 2x - 6$$`]],
 [R`Divide: $\;(3x^4 - 2x^3 + x - 5) : (x^2 - x + 2)$`, [P.division([3,-2,0,1,-5],[1,-1,2]), R`$$C(x) = 3x^2 + x - 5 \qquad R(x) = -6x + 5$$`]],
 [R`Divide por Ruffini: $\;(4x^3 - 5x^2 + 2) : (x - 1)$`, [P.ruffini([4,-5,0,2],1), R`$$C(x) = 4x^2 - x - 1 \qquad R = 1$$`]],
 [R`El divisor es $x^2 + 1$, el cociente, $3x - 2$ y el resto, $5x$. ¿Cuál es el dividendo?`, [R`$$(x^2 + 1)(3x - 2) + 5x$$$$3x^3 - 2x^2 + 3x - 2 + 5x$$$$3x^3 - 2x^2 + 8x - 2$$`]],
 [R`A un rectángulo de base $x + 4$ y altura $2x - 1$ se le recorta un cuadrado de lado $x$. ¿Qué área queda?`, [R`$$(x + 4)(2x - 1) - x^2$$$$2x^2 + 7x - 4 - x^2 = x^2 + 7x - 4$$Queda un área de <b>$x^2 + 7x - 4$</b>.`]],
 [R`Un prisma de base cuadrada, de lado $x + 1$, tiene de volumen $x^3 + 4x^2 + 5x + 2$. ¿Cuál es su altura?`, [R`Área de la base:$$(x + 1)^2 = x^2 + 2x + 1$$`, "Volumen entre área de la base." + P.division([1,4,5,2],[1,2,1]), "La altura es <b>$x + 2$</b>."]]]},
{t:"Teorema del resto", d:"Saber el resto sin dividir y hallar parámetros.",
 tp:[
 ["Valor numérico y resto", F(["Divisor $x - a$", "Calculo $P(a)$", "Ese es el resto"], "resto de $P(x) : (x - a)$ $=$ $P(a)$") + C(["Resto sin dividir", R`$(x^4 - 2x + 1) : (x + 1)$$$P(-1) = 1 + 2 + 1 = 4$$El resto es 4.`], ["Teorema del factor", R`Si $P(a) = 0$:<ul><li>la división es exacta;</li><li>$x - a$ es un <b>factor</b>;</li><li>$a$ es una <b>raíz</b>.</li></ul>`]) + O("Los negativos, siempre entre paréntesis: $(-1)^4 = 1$."), 0,
  [["Dos preguntas", R`$P(x) = 2x^5 - x^3 + 4$ <ol><li>a) Halla el resto de dividirlo entre $x + 1$.</li><li>b) ¿Es divisible entre $x - 1$?</li></ol>`, [R`a) $$P(-1) = -2 + 1 + 4 = 3$$El resto es <b>3</b>.`, R`b) $$P(1) = 2 - 1 + 4 = 5$$No es 0: <b>no</b> es divisible.`]]]],
 ["Hallar un parámetro", F(["Traduzco la frase", "Sustituyo", "Resuelvo la ecuación"]) + C(["Traducir", TABLA([["Divisible entre $x - 3$","$P(3) = 0$"],["$-2$ es una raíz","$P(-2) = 0$"],["Resto 5 entre $x + 1$","$P(-1) = 5$"],["Mismo resto entre $x - 1$ y $x - 2$","$P(1) = P(2)$"]])], ["Así", R`$x^3 + kx - 6$, divisible entre $x - 2$:$$8 + 2k - 6 = 0$$$$k = -1$$`]) + O("Solo la $x$ se cambia por el número; la $k$ se queda."), 0,
  [["Con el resto", R`Halla $k$ para que el resto de $(x^3 - 2x^2 + kx + 3) : (x - 2)$ sea 9.`, [R`$P(2) = 9$:$$8 - 8 + 2k + 3 = 9$$`, R`$$2k = 6$$$$k = 3$$`]],
   ["Comparar dos restos", R`El resto de dividir $P(x) = 2x^2 + kx - 3$ entre $x - 1$ es tres unidades mayor que el de dividir $Q(x) = x^2 - kx + 1$ entre $x - 2$. Halla $k$.`, [R`$$P(1) = Q(2) + 3$$`, R`$$2 + k - 3 = 4 - 2k + 1 + 3$$$$k - 1 = 8 - 2k$$`, R`$$3k = 9$$$$k = 3$$`]]]],
 ["Hallar dos parámetros", F(["Cada dato, una ecuación", "Sistema", "Compruebo"]) + C(["Así", R`$x^3 + mx^2 + nx - 6$, divisible entre $x - 1$ y $x + 2$:$$1 + m + n - 6 = 0$$$$-8 + 4m - 2n - 6 = 0$$`], ["", R`$$m + n = 5$$$$2m - n = 7$$Sumo:$$3m = 12$$$$m = 4 \qquad n = 1$$`]), 0,
  [["Una raíz y un resto", R`Halla $a$ y $b$ para que $P(x) = 2x^3 + ax^2 + bx - 3$ sea divisible entre $x - 3$ y dé resto $-8$ al dividirlo entre $x - 1$.`, [R`$P(3) = 0$:$$54 + 9a + 3b - 3 = 0$$Divido entre 3:$$3a + b = -17$$`, R`$P(1) = -8$:$$2 + a + b - 3 = -8$$$$a + b = -7$$`, R`Resto:$$2a = -10$$$$a = -5 \qquad b = -2$$`]]]]],
 ojo:{ojo:["Entre $x + 4$, el valor es $P(-4)$, no $P(4)$."], truco:["Con $x = 1$, el valor numérico es la suma de los coeficientes."]},
 c:[
 [R`$P(x) = 3x^3 - x^2 + 5$. Calcula $P(2)$ y $P(-1)$.`, [R`$$P(2) = 24 - 4 + 5 = 25$$$$P(-1) = -3 - 1 + 5 = 1$$`]],
 [R`Sin dividir, halla el resto de $(x^{20} - 2x^7 + 3) : (x - 1)$.`, [R`$$P(1) = 1 - 2 + 3 = 2$$`]],
 [R`¿Es $x^3 - 5x^2 + 2x + 8$ divisible entre $x - 4$? ¿Y entre $x + 2$?`, [R`$$P(4) = 64 - 80 + 8 + 8 = 0$$Entre $x - 4$, <b>sí</b>.`, R`$$P(-2) = -8 - 20 - 4 + 8 = -24$$Entre $x + 2$, <b>no</b>.`]],
 [R`Halla $k$ para que $x^3 + kx - 10$ sea divisible entre $x - 2$.`, [R`$$8 + 2k - 10 = 0$$$$k = 1$$`]],
 [R`Halla $m$ para que el resto de $(2x^3 + mx^2 - x + 1) : (x + 2)$ sea 7.`, [R`$$-16 + 4m + 2 + 1 = 7$$$$4m = 20$$$$m = 5$$`]],
 [R`Halla $k$ para que $x^2 + kx + 6$ dé el mismo resto al dividirlo entre $x - 1$ y entre $x + 3$.`, [R`$P(1) = P(-3)$:$$1 + k + 6 = 9 - 3k + 6$$$$4k = 8$$$$k = 2$$`]],
 [R`Halla $a$ y $b$ para que $x^3 + ax^2 + bx + 4$ sea divisible entre $x - 1$ y entre $x - 2$.`, [R`$$1 + a + b + 4 = 0$$$$8 + 4a + 2b + 4 = 0$$`, R`$$a + b = -5$$$$2a + b = -6$$`, R`Resto:$$a = -1 \qquad b = -4$$`]],
 [R`El beneficio de una empresa al vender $x$ cientos de piezas es $B(x) = -x^2 + kx - 12$ miles de euros. Con 200 piezas no gana ni pierde. Halla $k$. ¿Con qué otra cantidad pasa lo mismo?`, [R`$B(2) = 0$:$$-4 + 2k - 12 = 0$$$$k = 8$$`, R`$$-x^2 + 8x - 12 = 0$$Cambio los signos.` + L.ec2(1,-8,12), "Con <b>600 piezas</b>."]]]},
{t:"Factorizar", d:"Escribir un polinomio como producto y hallar sus raíces.",
 tp:[
 ["Factor común, identidades y grado 2", F(["Factor común", "¿Identidad notable?", "Grado 2: la ecuación"], "$ax^2 + bx + c = a(x - x_1)(x - x_2)$") + C(["Con identidad", R`$$2x^3 + 12x^2 + 18x$$$$2x(x^2 + 6x + 9)$$$$2x(x + 3)^2$$`], ["Con la ecuación", R`$2x^2 - 5x - 3$: raíces 3 y $-\dfrac{1}{2}$$$2(x - 3)\left(x + \dfrac{1}{2}\right)$$$$(x - 3)(2x + 1)$$`]) + O("No olvides el número $a$ de delante."), 0,
  [["De los tres tipos", ...I("Factoriza:", [["$3x^3 - 12x$",R`$3x(x^2 - 4) = 3x(x + 2)(x - 2)$`],["$4x^3 - 12x^2 + 9x$",R`$x(4x^2 - 12x + 9) = x(2x - 3)^2$`],["$5x^2 + 5x - 30$",R`$5(x^2 + x - 6) = 5(x - 2)(x + 3)$`]])]]],
 ["Con Ruffini", F(["Factor común, si no hay término independiente", "Divisores del término independiente", "Repito hasta grado 2", "Ecuación"]) + C(["Así", R`$x^4 + x^3 - 7x^2 - x + 6$` + P.ruffini([1,1,-7,-1,6],1) + P.ruffini([1,2,-5,-6],-1)], ["", R`$$x^2 + x - 6 = 0$$$$x = 2 \qquad x = -3$$$$(x - 1)(x + 1)(x - 2)(x + 3)$$Raíces: 1, −1, 2 y −3.`]) + O("La raíz $-3$ da el factor $x + 3$."), 0,
  [["Con una raíz repetida", R`Factoriza y di las raíces: $\;x^4 - x^3 - 3x^2 + 5x - 2$`, ["Pruebo con 1." + P.ruffini([1,-1,-3,5,-2],1), "Vuelvo a probar con 1: puede repetirse." + P.ruffini([1,0,-3,2],1), "El de grado 2, con la fórmula." + L.ec2(1,1,-2), R`$$(x - 1)^3(x + 2)$$Raíces: <b>1, triple, y −2</b>.`]],
   ["Con coeficiente delante", R`Factoriza: $\;2x^3 + x^2 - 5x + 2$`, [P.ruffini([2,1,-5,2],1), L.ec2(2,3,-2), R`$$2(x - 1)(x + 2)\left(x - \dfrac{1}{2}\right)$$$$(x - 1)(x + 2)(2x - 1)$$`]]]],
 ["Me dan las raíces", F(["Cada raíz, un factor", "$a$ delante", "El otro dato da $a$"]) + C(["Así", R`Raíces 1 y $-4$, y $P(0) = 8$:$$P(x) = a(x - 1)(x + 4)$$$$P(0) = -4a = 8$$$$a = -2$$`], ["", R`$$P(x) = -2(x^2 + 3x - 4)$$$$P(x) = -2x^2 - 6x + 8$$`]) + O("Si no te dan otro dato, hay infinitas soluciones: una por cada $a$."), 0,
  [["De grado 3", R`Halla un polinomio de tercer grado con raíces 0, 2 y $-1$ y tal que $P(1) = -6$.`, [R`$$P(x) = ax(x - 2)(x + 1)$$`, R`$$P(1) = a \cdot 1 \cdot (-1) \cdot 2 = -2a$$$$-2a = -6$$$$a = 3$$`, R`$$P(x) = 3x(x^2 - x - 2) = 3x^3 - 3x^2 - 6x$$`]]]]],
 ojo:{ojo:["$x^2 + 4$ no se puede factorizar: no tiene raíces reales."], truco:["Si los coeficientes suman 0, el 1 es una raíz: empieza por ahí."]},
 c:[
 I("Factoriza:", [["$5x^3 - 45x$",R`$5x(x^2 - 9) = 5x(x + 3)(x - 3)$`],["$x^4 + 6x^3 + 9x^2$",R`$x^2(x^2 + 6x + 9) = x^2(x + 3)^2$`]]),
 [R`Factoriza: $\;3x^2 + x - 2$`, [L.ec2(3,1,-2), R`$$3(x + 1)\left(x - \dfrac{2}{3}\right) = (x + 1)(3x - 2)$$`]],
 [R`Factoriza y di las raíces: $\;x^3 - 4x^2 + x + 6$`, [P.ruffini([1,-4,1,6],-1), L.ec2(1,-5,6), R`$$(x + 1)(x - 2)(x - 3)$$Raíces: <b>−1, 2 y 3</b>.`]],
 [R`Factoriza y di las raíces: $\;x^3 - 3x - 2$`, ["Falta la $x^2$: pongo un 0." + P.ruffini([1,0,-3,-2],2), R`$$x^2 + 2x + 1 = (x + 1)^2$$`, R`$$(x - 2)(x + 1)^2$$Raíces: <b>2 y −1, doble</b>.`]],
 [R`Factoriza: $\;x^4 - 5x^2 + 4$`, [P.ruffini([1,0,-5,0,4],1), P.ruffini([1,1,-4,-4],-1), R`$$x^2 - 4 = (x + 2)(x - 2)$$`, R`$$(x - 1)(x + 1)(x + 2)(x - 2)$$`]],
 [R`Factoriza: $\;x^3 + 2x^2 + x + 2$`, [P.ruffini([1,2,1,2],-2), R`$$(x + 2)(x^2 + 1)$$$x^2 + 1$ no tiene raíces: ya está.`]],
 [R`Halla un polinomio de segundo grado con raíces 1 y 5 y tal que $P(0) = 10$.`, [R`$$P(x) = a(x - 1)(x - 5)$$$$P(0) = 5a = 10$$$$a = 2$$`, R`$$P(x) = 2(x^2 - 6x + 5) = 2x^2 - 12x + 10$$`]],
 [R`El volumen de una caja es $x^3 + 5x^2 + 6x$. Una arista mide $x$. ¿Cuánto pueden medir las otras dos? ¿Y el volumen, si $x = 4$ cm?`, [R`$$x(x^2 + 5x + 6) = x(x + 2)(x + 3)$$Las otras dos, <b>$x + 2$ y $x + 3$</b>.`, R`$$4 \cdot 6 \cdot 7 = 168$$<b>168 cm³</b>.`]]]},
{t:"Fracciones algebraicas", d:"Simplificar y operar, como con las fracciones de números.",
 tp:[
 ["Simplificar", F(["Factorizo arriba", "Factorizo abajo", "Quito los factores iguales"]) + C(["Así", R`$$\dfrac{x^2 - 9}{x^2 + x - 6}$$$$\dfrac{(x + 3)(x - 3)}{(x + 3)(x - 2)}$$$$\dfrac{x - 3}{x - 2}$$`], ["No se puede", R`$$\dfrac{x + 5}{x + 2}$$No hay factores iguales. Las $x$ están <b>sumando</b>: no se van.`]) + O("Se quitan factores, nunca sumandos."), 0,
  [["Dos fracciones", ...I("Simplifica:", [[R`$\dfrac{x^3 - x}{x^3 + 2x^2 + x}$`,R`$\dfrac{x(x + 1)(x - 1)}{x(x + 1)^2} = \dfrac{x - 1}{x + 1}$`],[R`$\dfrac{2x^2 - 8}{x^2 - 4x + 4}$`,R`$\dfrac{2(x + 2)(x - 2)}{(x - 2)^2} = \dfrac{2(x + 2)}{x - 2}$`]])]]],
 ["Sumar y restar", F(["Factorizo los denominadores", "mcm", "Cada numerador, por lo que falta", "Opero y simplifico"]) + C(["Así", R`$$\dfrac{3}{x - 1} - \dfrac{2}{x + 1}$$$$\dfrac{3(x + 1) - 2(x - 1)}{(x - 1)(x + 1)}$$$$\dfrac{x + 5}{(x - 1)(x + 1)}$$`], ["El mcm", "Todos los factores, cada uno con su mayor exponente.<br>Lo que no tiene denominador, sobre 1."]) + O("Si se resta, el numerador va entre paréntesis."), 0,
  [["Con tres fracciones", R`Opera y simplifica: $\;\dfrac{x}{x - 2} + \dfrac{1}{x + 2} - \dfrac{8}{x^2 - 4}$`, [R`mcm: $(x + 2)(x - 2)$.$$\dfrac{x(x + 2) + x - 2 - 8}{(x + 2)(x - 2)}$$`, R`$$\dfrac{x^2 + 3x - 10}{(x + 2)(x - 2)}$$`, R`Factorizo arriba: raíces 2 y $-5$.$$\dfrac{(x - 2)(x + 5)}{(x + 2)(x - 2)} = \dfrac{x + 5}{x + 2}$$`]]]],
 ["Multiplicar, dividir y combinadas", F(["Paréntesis", "Dividir: le doy la vuelta a la segunda", "Factorizo todo", "Simplifico antes de multiplicar"]) + C(["Dividir", R`$$\dfrac{x^2 - 4}{x + 1} : \dfrac{x - 2}{(x + 1)^2}$$$$\dfrac{(x + 2)(x - 2)(x + 1)^2}{(x + 1)(x - 2)}$$$$(x + 2)(x + 1)$$`], ["Combinada", R`$$\left(1 - \dfrac{1}{x}\right) : \dfrac{x - 1}{x^2}$$$$\dfrac{x - 1}{x} : \dfrac{x - 1}{x^2}$$$$\dfrac{(x - 1)x^2}{x(x - 1)} = x$$`]) + O("Primero, un solo denominador dentro de cada paréntesis."), 0,
  [["Multiplicar", R`Opera y simplifica: $\;\dfrac{x^2 - 2x}{x + 3} \cdot \dfrac{x^2 - 9}{x^2}$`, [R`$$\dfrac{x(x - 2)(x + 3)(x - 3)}{(x + 3)x^2}$$`, R`$$\dfrac{(x - 2)(x - 3)}{x}$$`]],
   ["Dos paréntesis", R`Opera y simplifica: $\;\left(x - \dfrac{4}{x}\right) : \left(1 - \dfrac{2}{x}\right)$`, [R`$$\dfrac{x^2 - 4}{x} : \dfrac{x - 2}{x}$$`, R`$$\dfrac{(x + 2)(x - 2) \cdot x}{x(x - 2)} = x + 2$$`]]]]],
 ojo:{ojo:["No se quitan los denominadores: eso es solo en las ecuaciones."], truco:["Comprueba con un número: con $x = 3$, la primera fracción y la última tienen que valer lo mismo."]},
 c:[
 I("Simplifica:", [[R`$\dfrac{3x - 12}{x^2 - 16}$`,R`$\dfrac{3(x - 4)}{(x + 4)(x - 4)} = \dfrac{3}{x + 4}$`],[R`$\dfrac{x^2 + 5x}{x^2 - 25}$`,R`$\dfrac{x(x + 5)}{(x + 5)(x - 5)} = \dfrac{x}{x - 5}$`]]),
 [R`Simplifica: $\;\dfrac{x^2 - 2x - 3}{x^2 - 6x + 9}$`, [R`$$\dfrac{(x - 3)(x + 1)}{(x - 3)^2} = \dfrac{x + 1}{x - 3}$$`]],
 [R`Opera: $\;\dfrac{5}{x} - \dfrac{3}{x + 2}$`, [R`$$\dfrac{5(x + 2) - 3x}{x(x + 2)} = \dfrac{2x + 10}{x(x + 2)}$$`]],
 [R`Opera y simplifica: $\;\dfrac{x + 1}{x - 1} - \dfrac{4x}{x^2 - 1}$`, [R`$$\dfrac{(x + 1)^2 - 4x}{(x + 1)(x - 1)} = \dfrac{x^2 - 2x + 1}{(x + 1)(x - 1)}$$`, R`$$\dfrac{(x - 1)^2}{(x + 1)(x - 1)} = \dfrac{x - 1}{x + 1}$$`]],
 [R`Opera y simplifica: $\;\dfrac{x^2 - 1}{x} \cdot \dfrac{2x^2}{x + 1}$`, [R`$$\dfrac{(x + 1)(x - 1) \cdot 2x^2}{x(x + 1)} = 2x(x - 1)$$`]],
 [R`Opera y simplifica: $\;\dfrac{x^2 + 4x + 4}{x - 1} : \dfrac{x + 2}{x^2 - x}$`, [R`$$\dfrac{(x + 2)^2 \cdot x(x - 1)}{(x - 1)(x + 2)} = x(x + 2)$$`]],
 [R`Opera y simplifica: $\;\left(1 - \dfrac{1}{x^2}\right) : \left(1 + \dfrac{1}{x}\right)$`, [R`$$\dfrac{x^2 - 1}{x^2} : \dfrac{x + 1}{x}$$`, R`$$\dfrac{(x + 1)(x - 1) \cdot x}{x^2(x + 1)} = \dfrac{x - 1}{x}$$`]],
 [R`Un depósito mide $x + 2$ metros de largo y $x$ de ancho. Su volumen es $x^3 + 6x^2 + 8x$. ¿Cuál es su altura?`, [R`Volumen entre área de la base.$$\dfrac{x^3 + 6x^2 + 8x}{x(x + 2)} = \dfrac{x(x + 2)(x + 4)}{x(x + 2)}$$`, "La altura es <b>$x + 4$ metros</b>."]]]}
]);
})();
window.TEMA.num = 3;
