/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Tablas, media y desviación típica */
{e: [
 ["Halla la media de 2, 5, 5 y 8", "5"],
 ["Halla la marca de clase de $[150, 160)$", "$155$"],
 ["Calcula $\\sqrt{29 - 5^2}$", "$2$"],
 ["Calcula $2^2 \\cdot 3 + 4^2 \\cdot 1$", "$28$"]],
m: [
 ["El 1 sale 3 veces, el 2 sale 5 y el 3 sale 2. Halla la media.", ["$\\dfrac{1 + 2 + 3}{3} = 2$"], 1, ["$\\dfrac{1 \\cdot 3 + 2 \\cdot 5 + 3 \\cdot 2}{10} = 1,9$"], "Cada dato cuenta las veces que sale, y se divide entre los 10 datos."],
 ["$N = 20$, $\\bar{x} = 4$ y la suma de $x_i^2 \\cdot f_i$ es 500. Halla la desviación típica.", ["$\\dfrac{500}{20} - 4 = 21$", "$\\sigma = \\sqrt{21} \\approx 4,58$"], 1, ["$\\dfrac{500}{20} - 4^2 = 9$", "$\\sigma = \\sqrt{9} = 3$"], "Se resta la media al cuadrado."],
 ["Grupo A: media 50 y $\\sigma = 5$. Grupo B: media 10 y $\\sigma = 2$. ¿Cuál es más regular?", ["2 es menor que 5.", "El B."], 2, ["$CV_A = 5 : 50 = 0,1$ y $CV_B = 2 : 10 = 0,2$", "El A."], "Con medias distintas se compara el coeficiente de variación."]]},
/* 2. Cuartiles y diagrama de caja */
{e: [
 ["Ordena de menor a mayor: 8, 3, 8, 1 y 5", "1, 3, 5, 8 y 8"],
 ["Halla la media de 7 y 10", "$8,5$"],
 ["¿Qué porcentaje son tres cuartas partes?", "El 75 %"],
 ["¿Cuánto es la cuarta parte de 28?", "7"]],
m: [
 ["Halla $Q_1$ de 2, 4, 5, 7, 8, 10 y 12.", ["La mediana es 7.", "$Q_1$ es el centro de 2, 4, 5 y 7: $4,5$."], 2, ["$Q_1$ es el centro de 2, 4 y 5: 4."], "La mediana no se cuenta en ninguna de las dos mitades."],
 ["En un diagrama de caja, $Q_3 = 8$. ¿Qué porcentaje de los datos pasa de 8?", ["A $Q_3$ le corresponde el 75 %.", "El 75 % pasa de 8."], 2, ["El 25 % pasa de 8."], "El 75 % queda por debajo de $Q_3$."]]},
/* 3. Dos variables: nube de puntos */
{e: [
 ["¿Crece o decrece la recta $y = -0,8x + 5$?", "Decrece"],
 ["Halla el valor de $0,6x + 2$ para $x = 10$", "$8$"],
 ["¿Cuál está más cerca de 0, $-0,2$ o $0,7$?", "$-0,2$"],
 ["Resuelve $0,6x + 2 = 5$", "$x = 5$"]],
m: [
 ["En A, $r = -0,9$; en B, $r = 0,5$. ¿Dónde es más fuerte la correlación?", ["$0,5$ es mayor que $-0,9$.", "En B."], 2, ["En A: está más cerca de $-1$."], "El signo solo dice si sube o baja. La fuerza es lo lejos que está de 0."],
 ["Una recta de regresión, $y = 2x + 10$, sale de datos con $x$ entre 5 y 20. Estima $y$ para $x = 100$.", ["$2 \\cdot 100 + 10 = 210$", "La estimación es 210."], 2, ["No me puedo fiar de ese 210."], "100 está muy lejos de los datos: allí la recta puede no valer."],
 ["Cuantos más bomberos van a un incendio, más daños hay. ¿Los causan los bomberos?", ["Las dos cosas suben a la vez.", "Los bomberos causan los daños."], 2, ["Las dos dependen del tamaño del fuego."], "Que vayan juntas no quiere decir que una cause la otra."]]}
];
