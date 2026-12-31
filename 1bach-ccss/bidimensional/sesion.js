/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Una variable */
{e: [
 ["Halla la media de 3, 5 y 10", "$6$"],
 ["Calcula $\\sqrt{41 - 5^2}$", "$4$"],
 ["Halla la marca de clase de $[10, 20)$", "$15$"],
 ["¿Cuánto es el 80 % de 200?", "$160$"]],
m: [
 ["Sueldos: media $1\\,500$ € y $\\sigma = 300$ €. Propinas: media 20 € y $\\sigma = 10$ €. ¿Qué es más regular?", ["10 es menor que 300.", "Las propinas."], 2, ["$CV = 0,2$ en los sueldos y $0,5$ en las propinas.", "Los sueldos."], "La desviación depende del tamaño de los datos: se compara el $CV$."],
 ["Hay 40 datos. Para hallar $Q_1$, ¿qué número busco en la columna $F_i$?", ["$Q_1$ es el 25 %.", "Busco el 25."], 2, ["El 25 % de 40 es 10: busco el 10."], "25 es el porcentaje. En $F_i$ hay cantidades de datos."],
 ["$N = 10$, $\\bar{x} = 6$ y la suma de $x_i^2 \\cdot f_i$ es 400. Halla la desviación típica.", ["$\\sigma = \\sqrt{400 - 6^2}$", "$\\sigma \\approx 19,08$"], 1, ["$\\sigma = \\sqrt{\\dfrac{400}{10} - 6^2}$", "$\\sigma = 2$"], "Falta dividir la suma entre $N$."]]},
/* 2. Tablas y covarianza */
{e: [
 ["Halla la media de 2, 4, 6 y 8", "$5$"],
 ["Calcula $1 \\cdot 3 + 2 \\cdot 5 + 3 \\cdot 4$", "$25$"],
 ["Calcula $\\dfrac{150}{5} - 4 \\cdot 6$", "$6$"],
 ["¿Qué porcentaje son 3 de 12?", "El 25 %"]],
m: [
 ["Con las parejas $(1, 2)$ y $(3, 4)$, halla la suma de los productos $x \\cdot y$.", ["$(1 + 3) \\cdot (2 + 4)$", "$24$"], 1, ["$1 \\cdot 2 + 3 \\cdot 4$", "$14$"], "Se multiplica cada pareja y después se suma."],
 ["De 40 estudiantes, 16 tienen mascota y, de ellos, 10 tienen hermanos. De los que tienen mascota, ¿qué porcentaje tiene hermanos?", ["$10 : 40 = 0,25$", "El 25 %."], 1, ["$10 : 16 = 0,625$", "El 62,5 %."], "«De los que tienen mascota»: el total son los 16."]]},
/* 3. Correlación */
{e: [
 ["Calcula $\\dfrac{6}{2 \\cdot 4}$", "$0,75$"],
 ["¿Cuál está más lejos de 0, $-0,8$ o $0,6$?", "$-0,8$"],
 ["Al subir una variable, baja la otra. ¿Qué signo tiene la covarianza?", "Negativo"],
 ["Calcula $0,9^2$", "$0,81$"]],
m: [
 ["$\\sigma_{xy} = 12$, $\\sigma_x^2 = 9$ y $\\sigma_y^2 = 25$. Halla $r$.", ["$r = \\dfrac{12}{9 \\cdot 25}$", "$r \\approx 0,05$"], 1, ["$r = \\dfrac{12}{3 \\cdot 5}$", "$r = 0,8$"], "En la fórmula van las desviaciones, no las varianzas: falta hacer la raíz."],
 ["Al calcular $r$ sale $1,3$. ¿Qué quiere decir?", ["Pasa de 1.", "La correlación es muy fuerte."], 2, ["Hay un error en las cuentas."], "$r$ siempre está entre $-1$ y $1$."],
 ["Entre dos variables sale $r = 0,95$. ¿Una es la causa de la otra?", ["Están muy relacionadas.", "Sí, una causa la otra."], 2, ["Con $r$ no se puede saber."], "Puede haber una tercera cosa que haga subir a las dos."]]},
/* 4. Regresión lineal y cuadrática */
{e: [
 ["Despeja $y$ en $y - 9 = 1,5(x - 4)$", "$y = 1,5x + 3$"],
 ["Halla el valor de $1,5x + 3$ para $x = 6$", "$12$"],
 ["¿Por qué punto pasa siempre la recta de regresión?", "Por $(\\bar{x}, \\bar{y})$"],
 ["Calcula $\\dfrac{4}{8} \\cdot (10 - 6)$", "$2$"]],
m: [
 ["$\\bar{x} = 5$, $\\bar{y} = 20$, $\\sigma_{xy} = 6$, $\\sigma_x^2 = 4$ y $\\sigma_y^2 = 12$. Halla la recta de $y$ sobre $x$.", ["$y - 20 = \\dfrac{6}{12}(x - 5)$", "$y = 0,5x + 17,5$"], 1, ["$y - 20 = \\dfrac{6}{4}(x - 5)$", "$y = 1,5x + 12,5$"], "Para $y$ sobre $x$ se divide entre la varianza de $x$."],
 ["Los datos van de $x = 10$ a $x = 50$ y $r = 0,9$. ¿Es fiable la estimación para $x = 200$?", ["$r$ está cerca de 1.", "Es fiable."], 2, ["No es fiable: 200 está lejos de los datos."], "Hacen falta las dos cosas: $r$ cerca de 1 o $-1$ y un valor entre los datos."]]}
];
