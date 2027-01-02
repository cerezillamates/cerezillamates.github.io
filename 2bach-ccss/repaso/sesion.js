/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. El examen */
{},
/* 2. Matrices */
{e: [
 ["¿Qué dimensión tiene $A_{2 \\times 3} \\cdot B_{3 \\times 1}$?", "$2 \\times 1$"],
 ["¿Cuándo tiene inversa una matriz cuadrada $A$?", "Cuando $|A| \\ne 0$"],
 ["Escribe $(A \\cdot B)^{-1}$ con $A^{-1}$ y $B^{-1}$", "$B^{-1} \\cdot A^{-1}$"],
 ["Si $A^2 = I$, ¿cuánto vale $A^{25}$?", "$A$"]],
m: [
 ["$A$ y $B$ son cuadradas del mismo orden. Desarrolla $(A + B)^2$.", ["$(A + B)^2 = A^2 + 2AB + B^2$"], 1, ["$(A + B)^2 = A^2 + AB + BA + B^2$"], "El producto no es conmutativo: $AB$ y $BA$ pueden ser distintas."],
 ["Si $A - 2I$ tiene inversa, despeja $X$ en $AX - 2X = B$.", ["$(A - 2)\\,X = B$", "$X = B \\cdot (A - 2)^{-1}$"], 1, ["$(A - 2I)\\,X = B$", "$X = (A - 2I)^{-1} \\cdot B$"], "A una matriz se le resta $2I$, no $2$. Y la inversa va por la izquierda, donde estaba $A - 2I$."],
 ["$A$ es de orden 3 y $|A| = 2$. Halla $|3A|$.", ["$|3A| = 3 \\cdot |A| = 6$"], 1, ["$|3A| = 3^3 \\cdot |A| = 54$"], "El 3 multiplica a las tres filas y sale una vez de cada una."]]},
/* 3. Sistemas */
{e: [
 ["¿Qué dicen los rangos de un S.C.D. con 3 incógnitas?", "$\\operatorname{rg}A = \\operatorname{rg}A^* = 3$"],
 ["Un precio $x$ baja un 15 %. ¿Cómo queda?", "$0,85x$"],
 ["La última fila de Gauss es $0\\ \\ 0\\ \\ 0\\ |\\ 5$. ¿Cómo es el sistema?", "Incompatible"],
 ["¿Puede ser S.C.D. un sistema de 2 ecuaciones con 3 incógnitas?", "No: $\\operatorname{rg}A \\le 2$"]],
m: [
 ["Hay el triple de hombres, $x$, que de mujeres, $y$. Escribe la ecuación.", ["$3x = y$"], 1, ["$x = 3y$"], "Se multiplica la cantidad menor, la de mujeres. Prueba con números: 6 hombres y 2 mujeres."],
 ["Un sistema de 3 ecuaciones y 3 incógnitas tiene $|A| = a^2 - 1$. Discútelo.", ["Si $a \\ne 1$ y $a \\ne -1$: S.C.D.", "Si $a = 1$ o $a = -1$: S.I."], 2, ["Si $a = 1$: $\\operatorname{rg}A$ y $\\operatorname{rg}A^*$", "Si $a = -1$: $\\operatorname{rg}A$ y $\\operatorname{rg}A^*$"], "Con $|A| = 0$ puede ser S.C.I. o S.I. Lo dicen los rangos, en cada valor."],
 ["Resuelve el sistema $x + y + z = 6$, $x - y + z = 2$.", ["$2x + 2z = 8 \\qquad y = 2$", "Con $x = 1$, $z = 3$. La solución es $(1, 2, 3)$."], 2, ["$z = t$: $x = 4 - t$", "Infinitas soluciones: $(4 - t,\\ 2,\\ t)$, con $t \\in \\mathbb{R}$"], "Esa es solo una de las soluciones. En un S.C.I. se dan todas."]]},
/* 4. Programación lineal */
{e: [
 ["¿Cómo sabes qué lado de $2x + y \\le 8$ es el bueno?", "Con un punto: $(0, 0)$ lo cumple"],
 ["¿Dónde se alcanza el óptimo si la región es acotada?", "En al menos uno de los vértices"],
 ["Escribe la restricción: cada A lleva 2 h, cada B, 5 h, y hay 40 h", "$2x + 5y \\le 40$"],
 ["El máximo se alcanza en dos vértices contiguos. ¿Cuántas soluciones hay?", "Infinitas: todo ese lado"]],
m: [
 ["Traduce: «al menos el doble de bollos ($x$) que de tartas ($y$)».", ["$2x \\ge y$"], 1, ["$x \\ge 2y$"], "Prueba con números: con 1 tarta hacen falta al menos 2 bollos."],
 ["Los vértices son $(0, 0)$, $(6, 0)$, $(4, 3)$ y $(0, 5)$. Halla el máximo de $F = 2x + 3y$.", ["$F(0, 0) = 0 \\qquad F(6, 0) = 12$", "$F(4, 3) = 17 \\qquad F(0, 5) = 15$", "El máximo es $(4, 3)$."], 3, ["El máximo es 17 y se alcanza en $(4, 3)$."], "El máximo es el valor de $F$. El punto dice dónde se alcanza."],
 ["La región no es acotada y $F$ crece al alejarse. ¿Cuál es el máximo?", ["Calculo $F$ en los vértices.", "El máximo es el mayor valor."], 2, ["No tiene máximo: $F$ toma valores tan grandes como se quiera."], "Que haya óptimo en un vértice solo está asegurado si la región es acotada."]]},
/* 5. Límites y continuidad */
{e: [
 ["¿Cuál es el dominio de $f(x) = \\ln(x - 3)$?", "$(3, +\\infty)$"],
 ["Calcula $\\lim\\limits_{x \\to +\\infty} \\dfrac{4x^2 + 1}{2x^2 - x}$", "$2$"],
 ["$f(2) = 5$ y $\\lim\\limits_{x \\to 2} f(x) = 3$. ¿Qué discontinuidad hay?", "Evitable"],
 ["¿Cuánto valen $\\log 10$ y $\\ln 1$?", "$1$ y $0$"]],
m: [
 ["Halla la asíntota vertical de $f(x) = \\dfrac{x^2 - 4}{x - 2}$.", ["$x - 2 = 0 \\iff x = 2$", "A.V.: $x = 2$"], 2, ["$\\lim\\limits_{x \\to 2} \\dfrac{(x - 2)(x + 2)}{x - 2} = 4$", "$\\nexists$ A.V.: es una discontinuidad evitable"], "No basta con que se anule el denominador. El límite tiene que ser infinito."],
 ["¿Es continua en $x = 1$ la función $f(x) = \\begin{cases} x^2 & \\text{si } x \\le 1 \\\\ 2x + 1 & \\text{si } x > 1 \\end{cases}$?", ["$f(1) = 1$", "Sí, porque $x^2$ y $2x + 1$ son polinómicas."], 2, ["$\\lim\\limits_{x \\to 1^-} f(x) = 1 \\qquad \\lim\\limits_{x \\to 1^+} f(x) = 3$", "No: discontinuidad de salto finito."], "Eso vale dentro de cada trozo. En la frontera se comparan los laterales y $f(1)$."],
 ["¿Tiene asíntota horizontal $f(x) = 3 + 2e^x$?", ["$\\lim\\limits_{x \\to +\\infty} (3 + 2e^x) = +\\infty$", "No tiene."], 2, ["$\\lim\\limits_{x \\to -\\infty} (3 + 2e^x) = 3$", "A.H.: $y = 3$ cuando $x \\to -\\infty$"], "En las exponenciales hay que mirar $+\\infty$ y $-\\infty$ por separado."]]},
/* 6. Derivadas */
{e: [
 ["$f\\kern.14em{}'(2) = 0$ y $f\\kern.14em{}''(2) = -3$. ¿Qué hay en $x = 2$?", "Un máximo relativo"],
 ["Deriva $y = \\ln(3x + 1)$", "$y\\kern.14em{}' = \\dfrac{3}{3x + 1}$"],
 ["$f(1) = 4$ y $f\\kern.14em{}'(1) = 2$. Halla la recta tangente en $x = 1$", "$y = 2x + 2$"],
 ["$f$ es continua en $x = a$, $f\\kern.14em{}'(a^-) = 1$ y $f\\kern.14em{}'(a^+) = 2$. ¿Es derivable?", "No: tiene un pico"]],
m: [
 ["Deriva $f(x) = \\dfrac{e^{2x}}{x}$.", ["$f\\kern.14em{}'(x) = \\dfrac{e^{2x} \\cdot x - e^{2x}}{x^2}$"], 1, ["$f\\kern.14em{}'(x) = \\dfrac{2e^{2x} \\cdot x - e^{2x}}{x^2}$"], "Falta la regla de la cadena: la derivada de $e^{2x}$ es $2e^{2x}$."],
 ["Halla el máximo y el mínimo absolutos de $f(x) = x^3 - 3x$ en $[0, 3]$.", ["$f\\kern.14em{}'(x) = 3x^2 - 3 = 0 \\iff x = \\pm 1$", "Máximo en $x = -1$ y mínimo en $x = 1$"], 2, ["$-1 \\notin [0, 3]$. Comparo: $f(0) = 0$, $f(1) = -2$, $f(3) = 18$", "Mínimo $-2$ en $x = 1$ y máximo $18$ en $x = 3$"], "En un intervalo cerrado se comparan los puntos críticos de dentro y los dos bordes."],
 ["¿Dónde decrece $f(x) = \\dfrac{1}{x}$?", ["$f\\kern.14em{}'(x) = -\\dfrac{1}{x^2} < 0$", "Decrece en $\\mathbb{R} - \\{0\\}$."], 2, ["Decrece en $(-\\infty, 0)$ y en $(0, +\\infty)$."], "Se dice por intervalos. En todo el dominio no decrece: $f(-1) = -1$ es menor que $f(1) = 1$."]]},
/* 7. Integrales */
{e: [
 ["Calcula $\\displaystyle\\int \\dfrac{1}{x}\\,dx$", "$\\ln|x| + C$"],
 ["Calcula $\\displaystyle\\int e^{2x}\\,dx$", "$\\dfrac{e^{2x}}{2} + C$"],
 ["Calcula $\\displaystyle\\int_0^2 3x^2\\,dx$", "$8$"],
 ["¿Cómo sabes qué curva va por encima?", "Probando un valor intermedio en las dos"]],
m: [
 ["Halla el área entre $f(x) = x^2 - 4$ y el eje $OX$.", ["$\\int_{-2}^{2} (x^2 - 4)\\,dx = -\\dfrac{32}{3}$", "El área es $-\\dfrac{32}{3}$ $\\text{u}^2$."], 2, ["$A = \\left| -\\dfrac{32}{3} \\right| = \\dfrac{32}{3}\\ \\text{u}^2$"], "La curva va por debajo del eje. Un área nunca es negativa."],
 ["Halla el área entre $f(x) = x^3 - x$ y el eje $OX$.", ["$x^3 - x = 0 \\iff x = -1,\\ x = 0,\\ x = 1$", "$A = \\left| \\int_{-1}^{1} (x^3 - x)\\,dx \\right| = 0$"], 2, ["$A = \\left| \\int_{-1}^{0} (x^3 - x)\\,dx \\right| + \\left| \\int_{0}^{1} (x^3 - x)\\,dx \\right|$", "$A = \\dfrac14 + \\dfrac14 = \\dfrac12\\ \\text{u}^2$"], "$f$ cambia de signo en $x = 0$. Hay que partir la integral en cada corte."],
 ["Calcula $\\displaystyle\\int (3x - 1)^2\\,dx$.", ["$\\int (3x - 1)^2\\,dx = \\dfrac{(3x - 1)^3}{3} + C$"], 1, ["$\\int (3x - 1)^2\\,dx = \\dfrac{(3x - 1)^3}{9} + C$"], "Al derivar, la regla de la cadena da otro 3. Hay que dividir también entre él."]]},
/* 8. Probabilidad */
{e: [
 ["Escribe la probabilidad de «ni $A$ ni $B$» con la unión", "$1 - P(A \\cup B)$"],
 ["Escribe la fórmula de $P(A\\,|\\,B)$", "$\\dfrac{P(A \\cap B)}{P(B)}$"],
 ["Tres intentos independientes con $p = 0,2$. ¿Y que salga alguno?", "$1 - 0,8^3 = 0,488$"],
 ["$P(A \\cap B) = 0,1$. ¿Son incompatibles?", "No: pueden ocurrir a la vez"]],
m: [
 ["$P(A) = 0,5$, $P(B) = 0,4$ y $P(A \\cup B) = 0,7$. ¿Son independientes?", ["$P(A \\cap B) = P(A) \\cdot P(B) = 0,2$", "Sí, porque $P(A \\cap B) = 0,2$."], 1, ["$P(A \\cap B) = 0,5 + 0,4 - 0,7 = 0,2$", "Sí, porque $0,5 \\cdot 0,4 = 0,2$."], "No se puede usar lo que se quiere demostrar. La intersección sale de la unión."],
 ["El 30 % de los socios son mujeres y, de ellas, el 40 % nada. Escribe los datos.", ["$P(M) = 0,3$", "$P(M \\cap N) = 0,4$"], 2, ["$P(N\\,|\\,M) = 0,4$", "$P(M \\cap N) = 0,3 \\cdot 0,4 = 0,12$"], "«De ellas» pone una condición: es una probabilidad condicionada."],
 ["Una urna tiene 4 bolas rojas y 6 azules. Se sacan dos sin devolver la primera. Halla la probabilidad de que sean de distinto color.", ["$P = \\dfrac{4}{10} \\cdot \\dfrac{6}{9} = \\dfrac{24}{90}$"], 1, ["$P = \\dfrac{4}{10} \\cdot \\dfrac{6}{9} + \\dfrac{6}{10} \\cdot \\dfrac{4}{9} = \\dfrac{48}{90} \\approx 0,5333$"], "Falta el otro camino: primero azul y después roja."]]},
/* 9. Binomial y normal */
{e: [
 ["$X \\sim B(20;\\ 0,25)$. Halla la media y la varianza", "$\\mu = 5$ y $\\sigma^2 = 3,75$"],
 ["Halla $P(Z \\le -1,2)$ con la tabla", "$1 - 0,8849 = 0,1151$"],
 ["¿Cuándo se aproxima $B(n;\\ p)$ por una normal?", "Si $np \\ge 5$ y $n(1 - p) \\ge 5$"],
 ["¿Cuánto vale el área total bajo la campana?", "$1$"]],
m: [
 ["$X \\sim B(5;\\ 0,3)$. Halla $P(X \\ge 2)$.", ["$P(X \\ge 2) = 1 - P(X \\le 2)$"], 1, ["$P(X \\ge 2) = 1 - P(X = 0) - P(X = 1)$", "$P(X \\ge 2) = 1 - 0,7^5 - 5 \\cdot 0,3 \\cdot 0,7^4 \\approx 0,4718$"], "Lo contrario de «2 o más» es «1 o ninguno»."],
 ["$X$ es normal, de media 50 y varianza 16. Halla $P(X \\le 54)$.", ["$P(X \\le 54) = P\\left(Z \\le \\dfrac{54 - 50}{16}\\right) = P(Z \\le 0,25)$"], 1, ["$P(X \\le 54) = P\\left(Z \\le \\dfrac{54 - 50}{4}\\right) = P(Z \\le 1) = 0,8413$"], "Se divide entre la desviación típica, que es la raíz de la varianza."],
 ["$X \\sim B(100;\\ 0,5)$. Halla $P(X \\ge 57)$ con la normal.", ["$Y \\sim N(50;\\ 5)$", "$P(Y \\ge 57) = P(Z \\ge 1,4) = 0,0808$"], 2, ["$P(Y \\ge 56,5) = P(Z \\ge 1,3) = 0,0968$"], "Falta la corrección por continuidad: el 57 empieza en 56,5."]]},
/* 10. Inferencia */
{e: [
 ["$n$ se multiplica por 4. ¿Qué le pasa al error?", "Se divide entre 2"],
 ["El intervalo es $(20, 26)$. ¿Cuánto valen $\\bar x$ y $E$?", "$\\bar x = 23$ y $E = 3$"],
 ["Para hallar $n$ sin estimación previa, ¿qué $\\hat p$ se usa?", "$0,5$"],
 ["$X \\sim N(60;\\ 12)$ y $n = 36$. ¿Qué distribución sigue $\\bar X$?", "$N(60;\\ 2)$"]],
m: [
 ["Halla $z_{\\alpha/2}$ para una confianza del 95 %.", ["$P(Z \\le z_{\\alpha/2}) = 0,95$", "$z_{\\alpha/2} = 1,645$"], 1, ["$P(Z \\le z_{\\alpha/2}) = 1 - \\dfrac{0,05}{2} = 0,975$", "$z_{\\alpha/2} = 1,96$"], "El 95 % es el centro. A la izquierda de $z_{\\alpha/2}$ queda también una cola."],
 ["$\\sigma = 10$ y confianza del 95 %. Halla el tamaño mínimo para un error menor que 2.", ["$n > \\left(\\dfrac{1,96 \\cdot 10}{2}\\right)^2 = 96,04$", "$n = 96$"], 2, ["$n = 97$"], "Con 96 el error pasa de 2. Se redondea siempre hacia arriba."],
 ["El I. C. para $\\mu$ al 95 % es $(48, 52)$. Interprétalo.", ["El 95 % de la población está entre 48 y 52."], 1, ["Con una confianza del 95 %, la media de la población está entre 48 y 52."], "El intervalo habla de la media, no de cada individuo."]]}
];
