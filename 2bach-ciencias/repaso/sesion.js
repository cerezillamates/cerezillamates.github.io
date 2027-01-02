/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
(function(){ var R = String.raw;
window.SESION = [
/* 1. El examen */
{},
/* 2. Matrices */
{e: [
 [R`$A$ es de orden 3 y $|A| = 2$. ¿Cuánto vale $|2A|$?`, R`$2^3 \cdot 2 = 16$`],
 [R`Si $A^2 = -I$, ¿cuánto vale $A^{10}$?`, R`$(A^2)^5 = -I$`],
 [R`$A$ y $B$ tienen inversa. Despeja $X$ en $AXB = C$`, R`$X = A^{-1}CB^{-1}$`],
 [R`¿Qué rango puede tener, como mucho, una matriz $3 \times 2$?`, "2"]],
m: [
 [R`$A - I$ tiene inversa. Despeja $X$ en $AX + B = X$.`, [R`$AX - X = -B$`, R`$(A - 1)\,X = -B$`, R`$X = (A - 1)^{-1}(-B)$`], 2, [R`$(A - I)\,X = -B$`, R`$X = -(A - I)^{-1}B$`], "A una matriz se le resta $I$, no 1."],
 [R`$A$ es de orden 3 y $|A| = 3$. Halla $|2A^{-1}|$.`, [R`$|2A^{-1}| = 2 \cdot \dfrac13 = \dfrac23$`], 1, [R`$|2A^{-1}| = 2^3 \cdot \dfrac13 = \dfrac83$`], "El 2 multiplica a las tres filas y sale una vez de cada una."],
 [R`$\begin{vmatrix} F_1 \\ F_2 \\ F_3 \end{vmatrix} = 5$. Halla $\begin{vmatrix} F_2 \\ 2F_1 \\ F_3 \end{vmatrix}$.`, [R`Saco el 2: $2 \cdot 5 = 10$`], 1, [R`$2 \cdot (-5) = -10$`], "Las dos primeras filas están cambiadas de sitio: cambia el signo."]]},
/* 3. Sistemas */
{e: [
 [R`3 ecuaciones, 3 incógnitas y $|A| \ne 0$. ¿Cómo es el sistema?`, "S.C.D."],
 ["¿Puede ser incompatible un sistema homogéneo?", "No: $(0, 0, 0)$ es solución"],
 [R`$\operatorname{rg}A = 2$ y $\operatorname{rg}A^* = 3$. ¿Cómo es?`, "S.I."],
 [R`$\operatorname{rg}A = \operatorname{rg}A^* = 2$, con 3 incógnitas. ¿Cuántos parámetros lleva la solución?`, "Uno"]],
m: [
 [R`$|A| = m^2 - 2m$. ¿Qué valores hay que estudiar aparte?`, [R`$m^2 = 2m \iff m = 2$`], 1, [R`$m(m - 2) = 0 \iff m = 0,\ m = 2$`], "Al dividir entre $m$ se pierde $m = 0$. Se saca factor común."],
 [R`El sistema $AX = O$ es $3 \times 3$ y $|A| = 0$. ¿Qué soluciones tiene?`, [R`$\operatorname{rg}A = \operatorname{rg}A^*$`, "Solo $(0, 0, 0)$"], 2, [R`$\operatorname{rg}A < 3$: S.C.I.`, "Infinitas soluciones, además de $(0, 0, 0)$"], "La trivial es la única solo cuando $|A| \\ne 0$."],
 ["Un producto sube un 15 % y ahora vale 46 €. ¿Cuánto valía?", [R`$x = 46 - 0{,}15 \cdot 46 = 39{,}10$ €`], 1, [R`$1{,}15x = 46$`, "$x = 40$ €"], "El 15 % es del precio de antes, no del de ahora."]]},
/* 4. Geometría */
{e: [
 [R`¿Qué mide $|\vec u \times \vec v|$?`, "El área del paralelogramo"],
 ["Di un vector normal del plano $2x - y + 3 = 0$", "$(2, -1, 0)$"],
 [R`El director de $r$ y el normal de $\pi$ cumplen $\vec u \cdot \vec n = 0$. ¿Cómo están?`, "Son paralelos o la recta está en el plano"],
 [R`Di un vector director de $\dfrac{x - 1}2 = \dfrac y{-1} = z + 3$`, "$(2, -1, 1)$"]],
m: [
 [R`$\overrightarrow{AB} \times \overrightarrow{AC} = (2, -2, 1)$. Halla el área del triángulo $ABC$.`, [R`Área $= \sqrt{4 + 4 + 1} = 3\ \text{u}^2$`], 1, [R`Área $= \dfrac12\sqrt{4 + 4 + 1} = \dfrac32\ \text{u}^2$`], "El módulo da el paralelogramo. El triángulo es la mitad."],
 [R`$r$ tiene director $\vec u = (1, 0, \sqrt3)$ y $\pi$, normal $\vec n = (0, 0, 1)$. Halla el ángulo que forman.`, [R`$\cos\alpha = \dfrac{\sqrt3}{2 \cdot 1}$`, R`$\alpha = 30°$`], 1, [R`$\operatorname{sen}\alpha = \dfrac{\sqrt3}{2 \cdot 1}$`, R`$\alpha = 60°$`], "Entre recta y plano, la fórmula da el seno: el normal es perpendicular al plano."],
 [R`Halla la distancia de $P(3, 1, 2)$ al plano $2x - y + 2z = 3$.`, [R`$d = \dfrac{|6 - 1 + 4 + 3|}{\sqrt{4 + 1 + 4}} = 4$`], 1, ["$2x - y + 2z - 3 = 0$", R`$d = \dfrac{|6 - 1 + 4 - 3|}{\sqrt{4 + 1 + 4}} = 2$`], "Primero se pasa todo a un lado: el término independiente es $-3$."]]},
/* 5. Límites y continuidad */
{e: [
 [R`Calcula $\lim\limits_{x \to 0} \dfrac{\operatorname{sen}x}{x}$`, "1"],
 [R`¿Cuál es el dominio de $f(x) = \ln(x^2 - 1)$?`, R`$(-\infty, -1) \cup (1, +\infty)$`],
 ["¿Cuándo se puede usar la regla de L'Hôpital?", R`Con $\left[\dfrac00\right]$ o $\left[\dfrac\infty\infty\right]$`],
 ["Escribe $|x - 3|$ a trozos", R`$\begin{cases} 3 - x & \text{si } x < 3 \\ x - 3 & \text{si } x \ge 3 \end{cases}$`]],
m: [
 [R`Calcula $\lim\limits_{x \to 0} \dfrac{x^2 + 2}{e^x}$.`, [R`L'Hôpital: $\lim\limits_{x \to 0} \dfrac{2x}{e^x} = 0$`], 1, [R`Sustituyo: $\dfrac{0 + 2}{1} = 2$`], "No hay indeterminación: no se puede usar L'Hôpital."],
 [R`Calcula $\lim\limits_{x \to 0} \dfrac{e^x - 1}{\operatorname{sen}x}$.`, [R`$\left[\dfrac00\right]$: uso L'Hôpital`, R`$\lim\limits_{x \to 0} \dfrac{e^x \operatorname{sen}x - (e^x - 1)\cos x}{\operatorname{sen}^2x}$`], 2, [R`$\lim\limits_{x \to 0} \dfrac{e^x}{\cos x} = 1$`], "No es la derivada de un cociente: se deriva arriba y abajo, cada uno por su lado."],
 [R`¿Es derivable en $x = 1$ la función $f(x) = \begin{cases} x^2 + 1 & \text{si } x \le 1 \\ 2x - 3 & \text{si } x > 1 \end{cases}$?`, [R`$f\kern.14em{}'(1^-) = 2 \qquad f\kern.14em{}'(1^+) = 2$`, "Sí, porque son iguales."], 1, [R`$\lim\limits_{x \to 1^-} f(x) = 2 \qquad \lim\limits_{x \to 1^+} f(x) = -1$`, "No es continua: no es derivable."], "Primero la continuidad. Si falla, ya no hay derivada."]]},
/* 6. Derivadas */
{e: [
 [R`Deriva $y = \operatorname{sen}(x^2)$`, R`$y\kern.14em{}' = 2x\cos(x^2)$`],
 [R`$f\kern.14em{}'(a) = 3$. ¿Qué pendiente tiene la recta normal en $x = a$?`, R`$-\dfrac13$`],
 [R`$f\kern.14em{}''$ pasa de positiva a negativa en $x = 1$, que es del dominio. ¿Qué hay?`, "Un punto de inflexión"],
 ["¿Qué ecuación resuelves para hallar las tangentes horizontales?", R`$f\kern.14em{}'(x) = 0$`]],
m: [
 [R`Deriva $f(x) = x\,e^{-x^2}$.`, [R`$f\kern.14em{}'(x) = e^{-x^2} + x\,e^{-x^2}$`], 1, [R`$f\kern.14em{}'(x) = e^{-x^2} + x \cdot (-2x)\,e^{-x^2}$`, R`$f\kern.14em{}'(x) = e^{-x^2}(1 - 2x^2)$`], "Falta la derivada del exponente, $-2x$."],
 [R`Halla la recta normal a $f(x) = x^2$ en $x = 1$.`, [R`$f(1) = 1 \qquad f\kern.14em{}'(1) = 2$`, "$y - 1 = -2(x - 1)$"], 2, [R`$y - 1 = -\dfrac12(x - 1)$`], "La pendiente cambia de signo y también se le da la vuelta."],
 [R`El área es $A(x) = 4x^2 - x^3$, con $x \in (0, 4)$. ¿Cuánto vale la mayor?`, [R`$A'(x) = 8x - 3x^2 = 0 \iff x = \dfrac83$`, R`El área máxima es $\dfrac83$.`], 2, [R`$A''\left(\dfrac83\right) = 8 - 16 < 0$: máximo`, R`$A\left(\dfrac83\right) = \dfrac{256}{27}\ \text{u}^2$`], "Esa es la $x$, no el área. Y hay que justificar que es un máximo."]]},
/* 7. Integrales */
{e: [
 [R`Calcula $\displaystyle\int \cos(3x)\,dx$`, R`$\dfrac{\operatorname{sen}(3x)}3 + C$`],
 [R`Calcula $\displaystyle\int \dfrac{1}{1 + x^2}\,dx$`, R`$\operatorname{arctg}x + C$`],
 [R`$F(x) = \displaystyle\int_0^x e^{t^2}\,dt$. ¿Cuánto vale $F\kern.14em{}'(x)$?`, "$e^{x^2}$"],
 [R`¿Qué volumen sale al girar $f$ alrededor de $OX$, de $a$ a $b$?`, R`$V = \pi\displaystyle\int_a^b f(x)^2\,dx$`]],
m: [
 [R`Calcula $\displaystyle\int x\cos x\,dx$.`, [R`$= \dfrac{x^2}2 \cdot \operatorname{sen}x + C$`], 1, [R`$= x\operatorname{sen}x - \displaystyle\int \operatorname{sen}x\,dx$`, R`$= x\operatorname{sen}x + \cos x + C$`], "La integral de un producto no es el producto de las integrales. Va por partes."],
 [R`Calcula $\displaystyle\int_0^3 \dfrac{x}{\sqrt{1 + x}}\,dx$ con $t = \sqrt{1 + x}$.`, [R`$x = t^2 - 1 \qquad dx = 2t\,dt$`, R`$\displaystyle\int_0^3 \dfrac{t^2 - 1}{t}\,2t\,dt$`], 2, [R`$x = 0 \to t = 1 \qquad x = 3 \to t = 2$`, R`$\displaystyle\int_1^2 (2t^2 - 2)\,dt = \dfrac83$`], "Los límites 0 y 3 son de $x$. También cambian."],
 [R`Halla el área entre $f(x) = x^2 - 2x$ y el eje $OX$, de $x = 0$ a $x = 3$.`, [R`$A = \displaystyle\int_0^3 (x^2 - 2x)\,dx = 0$`], 1, [R`$x^2 - 2x = 0 \iff x = 0,\ x = 2$`, R`$A = \left|\displaystyle\int_0^2 f\right| + \left|\displaystyle\int_2^3 f\right| = \dfrac43 + \dfrac43 = \dfrac83\ \text{u}^2$`], "$f$ cambia de signo en $x = 2$. Hay que partir la integral ahí."]]},
/* 8. Probabilidad */
{e: [
 ["$P(A) = 0,5$, $P(B) = 0,4$ y $P(A \\cap B) = 0,2$. ¿Son independientes?", R`Sí: $0,5 \cdot 0,4 = 0,2$`],
 ["Escribe «ni $A$ ni $B$» con la unión", R`$1 - P(A \cup B)$`],
 [R`¿Cuánto suman $P(A\,|\,B)$ y $P(\overline A\,|\,B)$?`, "1"],
 [R`Escribe $P(A \cap \overline B)$ con $P(A)$ y $P(A \cap B)$`, R`$P(A) - P(A \cap B)$`]],
m: [
 [R`$P(A) = 0,6$, $P(B) = 0,5$ y $P(A \cup B) = 0,9$. Halla $P(A\,|\,B)$.`, [R`$P(A \cap B) = 0,6 \cdot 0,5 = 0,3$`, R`$P(A\,|\,B) = \dfrac{0,3}{0,5} = 0,6$`], 1, [R`$P(A \cap B) = 0,6 + 0,5 - 0,9 = 0,2$`, R`$P(A\,|\,B) = \dfrac{0,2}{0,5} = 0,4$`], "Nadie ha dicho que sean independientes. La intersección sale de la unión."],
 ["La máquina $A$ hace el 70 % de las piezas y falla en el 2 %. La $B$ hace el resto y falla en el 5 %. Una pieza es defectuosa. ¿Cuál es la probabilidad de que sea de $A$?", [R`$P(A\,|\,D) = 0,02$`], 1, [R`$P(D) = 0,7 \cdot 0,02 + 0,3 \cdot 0,05 = 0,029$`, R`$P(A\,|\,D) = \dfrac{0,014}{0,029} \approx 0,4828$`], "$0,02$ es $P(D\\,|\\,A)$. Para darle la vuelta hace falta Bayes."],
 ["Una bolsa tiene 5 bolas blancas y 3 negras. Se sacan dos a la vez. ¿Cuál es la probabilidad de que sean blancas?", [R`$\dfrac58 \cdot \dfrac58 = \dfrac{25}{64}$`], 1, [R`$\dfrac58 \cdot \dfrac47 = \dfrac5{14} \approx 0,3571$`], "A la vez es lo mismo que sin devolver: para la segunda quedan 7 bolas, y 4 son blancas."]]},
/* 9. Binomial y normal */
{e: [
 [R`$X \sim B(10;\ 0,3)$. ¿Cuál es la media?`, "3"],
 ["¿Cuál es el contrario de «al menos uno»?", "Ninguno"],
 ["Si $X$ es normal, ¿cuánto vale $P(X = 4)$?", "0"],
 [R`Halla $P(Z \ge 1,5)$ con la tabla`, "$1 - 0,9332 = 0,0668$"]],
m: [
 [R`$X \sim N(20;\ 4)$. Halla $P(X \ge 26)$.`, [R`$P\left(Z \ge \dfrac{26 - 20}4\right) = P(Z \ge 1,5)$`, "$= 0,9332$"], 2, ["$= 1 - 0,9332 = 0,0668$"], R`La tabla da $P(Z \le z)$. Dibuja la campana: la cola es pequeña.`],
 [R`$X \sim N(100;\ \sigma)$ y $P(X \le 120) = 0,9772$. Halla $\sigma$.`, [R`$P\left(Z \le \dfrac{20}\sigma\right) = 0,9772$`, R`$\dfrac{20}\sigma = 0,9772$`], 2, [R`$\dfrac{20}\sigma = 2$`, R`$\sigma = 10$`], "$0,9772$ es una probabilidad: se busca dentro de la tabla y sale $z = 2$."],
 [R`$X \sim B(100;\ 0,2)$. Halla $P(X \ge 26)$ con la normal.`, [R`$np = 20$, $\ \sqrt{npq} = 4$: $\ Y \sim N(20;\ 4)$`, R`$P(Y \ge 26) = P(Z \ge 1,5) = 0,0668$`], 2, [R`$P(Y \ge 25,5) = P(Z \ge 1,38)$`, "$= 1 - 0,9162 = 0,0838$"], "Falta la corrección por continuidad: el 26 empieza en 25,5."]]}
]; })();
