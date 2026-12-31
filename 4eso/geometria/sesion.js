/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Vectores */
{e: [
 ["Calcula $\\sqrt{6^2 + 8^2}$", "$10$"],
 ["Halla la media de $-2$ y $6$", "$2$"],
 ["Calcula $-3 - (-5)$", "$2$"],
 ["¿Son iguales $\\dfrac{2}{3}$ y $\\dfrac{8}{12}$?", "Sí"]],
m: [
 ["Halla $\\overrightarrow{AB}$ con $A(3, 1)$ y $B(1, 5)$.", ["$(3 - 1, 1 - 5)$", "$(2, -4)$"], 1, ["$(1 - 3, 5 - 1)$", "$(-2, 4)$"], "Es extremo menos origen. Al revés sale $\\overrightarrow{BA}$."],
 ["Halla el módulo de $\\vec{u} = (-4, 3)$.", ["$\\sqrt{-16 + 9}$", "No existe."], 1, ["$\\sqrt{16 + 9}$", "$5$"], "$(-4)^2$ es 16. Un módulo es una longitud: siempre existe."],
 ["¿Son perpendiculares $\\vec{u} = (2, 3)$ y $\\vec{v} = (6, -4)$?", ["$\\dfrac{2}{6}$ y $\\dfrac{3}{-4}$ no son iguales.", "No lo son."], 1, ["$2 \\cdot 6 + 3 \\cdot (-4) = 0$", "Sí lo son."], "Comparar los cocientes sirve para ver si son paralelos."]]},
/* 2. Ecuaciones de la recta */
{e: [
 ["¿Cuál es la pendiente de $y = -3x + 2$?", "$-3$"],
 ["Despeja $y$ en $2x - y + 5 = 0$", "$y = 2x + 5$"],
 ["Halla $\\overrightarrow{AB}$ con $A(1, 2)$ y $B(4, 3)$", "$(3, 1)$"],
 ["¿Está el punto $(2, 5)$ en la recta $y = 3x - 1$?", "Sí: $3 \\cdot 2 - 1 = 5$"]],
m: [
 ["Una recta tiene vector director $(4, 2)$. Halla su pendiente.", ["$m = \\dfrac{4}{2}$", "$m = 2$"], 1, ["$m = \\dfrac{2}{4}$", "$m = \\dfrac{1}{2}$"], "Es lo que sube entre lo que avanza: la segunda entre la primera."],
 ["Da un vector director de la recta $3x + 5y - 1 = 0$.", ["Son los números de la $x$ y la $y$.", "$(3, 5)$"], 1, ["Cambio el orden y un signo.", "$(-5, 3)$"], "$(3, 5)$ es perpendicular a la recta."],
 ["Escribe la ecuación continua de la recta que pasa por $(2, -1)$ con vector $(3, 4)$.", ["Arriba, el punto. Abajo, el vector.", "$\\dfrac{x + 2}{3} = \\dfrac{y - 1}{4}$"], 2, ["$\\dfrac{x - 2}{3} = \\dfrac{y + 1}{4}$"], "Las coordenadas del punto se restan: cambian de signo."]]},
/* 3. Posición relativa y perpendiculares */
{e: [
 ["Halla la pendiente de $4x - 2y + 1 = 0$", "$2$"],
 ["¿Cuál es el inverso de $\\dfrac{2}{3}$?", "$\\dfrac{3}{2}$"],
 ["Halla el punto medio de $(0, 4)$ y $(6, 2)$", "$(3, 3)$"],
 ["Dos números suman 5 y se diferencian en 1. ¿Cuáles son?", "3 y 2"]],
m: [
 ["Halla la pendiente de las perpendiculares a $y = 3x + 1$.", ["Le cambio el signo al 3.", "$-3$"], 1, ["Es la inversa y con el signo cambiado.", "$-\\dfrac{1}{3}$"], "Las dos pendientes multiplicadas tienen que dar $-1$."],
 ["¿Cómo son las rectas $2x - y + 3 = 0$ y $4x - 2y + 1 = 0$?", ["Las dos tienen pendiente 2.", "Son la misma recta."], 2, ["Las ordenadas son 3 y $\\dfrac{1}{2}$: son paralelas."], "Con la misma pendiente falta mirar la ordenada en el origen."],
 ["Halla la mediatriz del segmento de extremos $(0, 0)$ y $(4, 2)$.", ["Punto medio: $(2, 1)$. Pendiente: $\\dfrac{1}{2}$.", "$y - 1 = \\dfrac{1}{2}(x - 2)$"], 2, ["$y - 1 = -2(x - 2)$", "$y = -2x + 5$"], "$\\dfrac{1}{2}$ es la pendiente del segmento, y la mediatriz es perpendicular."]]},
/* 4. Semejanza y cuerpos geométricos */
{e: [
 ["Calcula $\\sqrt[3]{\\dfrac{8}{27}}$", "$\\dfrac{2}{3}$"],
 ["Halla $x$ en $\\dfrac{x}{2} = \\dfrac{x + 3}{5}$", "$x = 2$"],
 ["La hipotenusa mide 10 y un cateto, 6. ¿Cuánto mide el otro?", "$8$"],
 ["Calcula $(2\\sqrt{3})^2$", "$12$"]],
m: [
 ["Una maqueta tiene escala $1 : 20$. ¿Por cuánto multiplico su área para hallar la real?", ["$k = 20$", "Multiplico por 20."], 2, ["$k^2 = 400$: multiplico por 400."], "Con 20 se pasan las longitudes. Las áreas van con $k^2$."],
 ["Un cono tiene 3 cm de radio y 5 cm de generatriz. Halla su volumen.", ["$V = \\dfrac{\\pi \\cdot 3^2 \\cdot 5}{3}$", "$V = 15\\pi$ cm³"], 1, ["$h = \\sqrt{5^2 - 3^2} = 4$", "$V = \\dfrac{\\pi \\cdot 3^2 \\cdot 4}{3} = 12\\pi$ cm³"], "En el volumen va la altura, no la generatriz."],
 ["El volumen de una esfera es 8 veces el de otra. ¿Cuántas veces es mayor su radio?", ["$k = 8$", "Es 8 veces mayor."], 1, ["$k^3 = 8$", "$k = 2$: es el doble."], "8 es la razón de los volúmenes, $k^3$."]]},
/* 5. Movimientos con coordenadas */
{e: [
 ["Halla el punto medio de $(1, 5)$ y $(7, 1)$", "$(4, 3)$"],
 ["Da un vector perpendicular a $(2, 3)$", "$(-3, 2)$"],
 ["¿Qué pendiente tiene una perpendicular a $y = 2x$?", "$-\\dfrac{1}{2}$"],
 ["Calcula $(1, 2) + (-1, 3)$", "$(0, 5)$"]],
m: [
 ["Gira $90°$ el punto $(4, 1)$ con centro en el origen.", ["Cambio el orden y un signo.", "$(1, -4)$"], 2, ["$(-1, 4)$"], "$(1, -4)$ es el giro de $-90°$. En sentido positivo, $(x, y)$ pasa a $(-y, x)$."],
 ["Halla el simétrico de $A(1, 2)$ respecto de $P(3, 3)$.", ["$\\left(\\dfrac{1 + 3}{2}, \\dfrac{2 + 3}{2}\\right)$", "$(2; \\ 2,5)$"], 1, ["$(2 \\cdot 3 - 1, 2 \\cdot 3 - 2)$", "$(5, 4)$"], "El punto medio es $P$, no el que busco."],
 ["Traslada la recta $y = 3x$ con el vector $(1, 0)$.", ["Sumo 1.", "$y = 3x + 1$"], 1, ["$(0, 0)$ va a $(1, 0)$", "$y = 3(x - 1) = 3x - 3$"], "El vector va a la derecha, no hacia arriba."]]}
];
