/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Variable aleatoria */
{e: [
 ["¿Cuánto suman las probabilidades de todos los valores?", "1"],
 ["Calcula $0 \\cdot 0,5 + 1 \\cdot 0,3 + 2 \\cdot 0,2$", "$0,7$"],
 ["Pago 2 € y me dan 5 €. ¿Cuánto gano?", "3 €"],
 ["Calcula $\\sqrt{10 - 3^2}$", "$1$"]],
m: [
 ["$X$ vale 1, 2 y 3 con probabilidades $0,6$, $0,3$ y $0,1$. Halla la media.", ["$(1 + 2 + 3) : 3$", "$2$"], 1, ["$1 \\cdot 0,6 + 2 \\cdot 0,3 + 3 \\cdot 0,1$", "$1,5$"], "Cada valor cuenta según su probabilidad."],
 ["Pago 1 € por lanzar un dado. Si sale un 6 me dan 5 €. Halla la ganancia media.", ["$5 \\cdot \\dfrac{1}{6} \\approx 0,83$", "Gano 83 céntimos."], 1, ["$4 \\cdot \\dfrac{1}{6} - 1 \\cdot \\dfrac{5}{6} \\approx -0,17$", "Pierdo 17 céntimos."], "Falta quitar el euro que pago."],
 ["$\\mu = 2$ y la suma de $x_i^2 \\cdot p_i$ es 8. Halla la desviación típica.", ["$8 - 2^2 = 4$", "$\\sigma = 4$"], 2, ["$\\sigma = \\sqrt{4} = 2$"], "4 es la varianza: falta la raíz."]]},
/* 2. Distribución binomial */
{e: [
 ["Calcula $\\dbinom{5}{2}$", "$10$"],
 ["Si $p = 0,3$, ¿cuánto vale $q$?", "$0,7$"],
 ["¿Qué es lo contrario de $X \\ge 1$?", "$X = 0$"],
 ["Calcula $0,5^4$", "$0,0625$"]],
m: [
 ["Se lanza una moneda 4 veces. ¿Qué probabilidad hay de sacar 3 caras?", ["$0,5^3 \\cdot 0,5$", "$0,0625$"], 1, ["$\\dbinom{4}{3} \\cdot 0,5^3 \\cdot 0,5$", "$0,25$"], "La cruz puede salir en cualquiera de los 4 lanzamientos."],
 ["$X \\sim B(5; 0,2)$. Halla $P(X \\ge 1)$.", ["$P(X = 1)$", "$0,41$"], 1, ["$1 - P(X = 0) = 1 - 0,8^5$", "$0,67$"], "«Al menos 1» es 1, 2, 3, 4 o 5. Lo contrario es 0."],
 ["Halla la desviación típica de una $B(100; 0,2)$.", ["$\\sqrt{100 \\cdot 0,2}$", "$4,47$"], 1, ["$\\sqrt{100 \\cdot 0,2 \\cdot 0,8}$", "$4$"], "Falta multiplicar por $q$."]]},
/* 3. Distribución normal */
{e: [
 ["Calcula $\\dfrac{180 - 170}{8}$", "$1,25$"],
 ["Calcula $1 - 0,8413$", "$0,1587$"],
 ["¿Cuánto vale $P(Z \\le 0)$?", "$0,5$"],
 ["Calcula $100 + 1,5 \\cdot 10$", "$115$"]],
m: [
 ["En la tabla, $P(Z \\le 1,2) = 0,8849$. Halla $P(Z \\le -1,2)$.", ["Le cambio el signo.", "$-0,8849$"], 1, ["$1 - 0,8849$", "$0,1151$"], "Una probabilidad nunca es negativa: se usa la simetría."],
 ["$X \\sim N(50, 4)$. Tipifica $X = 58$.", ["$Z = \\dfrac{58 - 50}{4^2}$", "$Z = 0,5$"], 1, ["$Z = \\dfrac{58 - 50}{4}$", "$Z = 2$"], "El segundo número ya es la desviación típica: no se eleva al cuadrado."],
 ["En la tabla, $P(Z \\le 0,8) = 0,7881$. Halla $P(Z > 0,8)$.", ["Lo leo en la tabla.", "$0,7881$"], 2, ["$1 - 0,7881 = 0,2119$"], "La tabla da lo que queda a la izquierda."]]},
/* 4. De la binomial a la normal */
{e: [
 ["Calcula $n \\cdot p$ con $n = 200$ y $p = 0,1$", "$20$"],
 ["Calcula $\\sqrt{100 \\cdot 0,5 \\cdot 0,5}$", "$5$"],
 ["$X$ es un número entero. Escribe $X > 30$ con $\\ge$", "$X \\ge 31$"],
 ["Busca $P(Z \\le 1)$ en la tabla", "$0,8413$"]],
m: [
 ["¿Se puede aproximar $B(40; 0,1)$ por una normal?", ["40 es un número grande.", "Sí se puede."], 2, ["$40 \\cdot 0,1 = 4$, menor que 5: no se puede."], "Tienen que llegar a 5 los dos: $n \\cdot p$ y $n \\cdot q$."],
 ["$\\mu = 20$ y la varianza es 16. Escribe la normal que aproxima.", ["$N(\\mu, \\sigma)$", "$N(20, 16)$"], 2, ["$N(20, 4)$"], "Se escribe con la desviación típica, que es la raíz de 16."],
 ["$X \\sim B(100; 0,5)$ se aproxima por $X\\kern.14em{}' \\sim N(50, 5)$. Halla $P(X \\ge 60)$.", ["$P(X\\kern.14em{}' \\ge 60) = P(Z \\ge 2)$", "$0,0228$"], 1, ["$P(X\\kern.14em{}' \\ge 59,5) = P(Z \\ge 1,9)$", "$0,0287$"], "Es la corrección de Yates: el 60 tiene que entrar entero, desde $59,5$."]]},
/* 5. Muestreo y estimación */
{e: [
 ["Calcula el 15 % de 2000", "$300$"],
 ["Calcula $\\dfrac{36}{240}$", "$0,15$"],
 ["Halla la media de 4, 6, 7 y 9", "$6,5$"],
 ["Se elige a 1 de cada 20 en una lista de 500. ¿Cuántos son?", "25"]],
m: [
 ["Hay 300 chicas y 100 chicos. Reparte una muestra de 40 con muestreo estratificado proporcional.", ["Hay dos grupos.", "$40 : 2 = 20$ de cada uno"], 2, ["$\\dfrac{40}{400} = 0,1$", "30 chicas y 10 chicos"], "Cada grupo tiene en la muestra la misma proporción que en la población."],
 ["En una muestra de 50 personas, 20 usan gafas. Estima cuántas las usan en un pueblo de 3000.", ["$\\widehat{p} = \\dfrac{20}{50} = 0,4$", "$\\dfrac{3000}{0,4} = 7500$"], 2, ["$0,4 \\cdot 3000 = 1200$"], "No pueden usar gafas más personas de las que hay. La proporción se multiplica por el total."]]}
];
