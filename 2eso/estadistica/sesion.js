/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Población, muestra y variables */
{e: [
 ["¿Cuánto es el 25 % de 80?", "20"],
 ["De 400 alumnos pregunto a 50. ¿Qué fracción es?", "$\\dfrac{50}{400} = \\dfrac{1}{8}$"],
 ["La altura de una persona, ¿se cuenta o se mide?", "Se mide"],
 ["El color del pelo, ¿se dice con un número o con una palabra?", "Con una palabra"]],
m: [
 ["¿Qué tipo de variable es el número de teléfono?", ["Cuantitativa, porque son números."], 1, ["Cualitativa: es como un nombre."], "No tiene sentido sumarlos ni hacer la media."],
 ["Para saber qué deporte gusta más en el instituto, pregunto a los 30 del equipo de baloncesto.", ["Es una buena muestra: son 30."], 1, ["No es una buena muestra."], "Casi todos dirán baloncesto. La muestra tiene que parecerse a la población."]]},
/* 2. Tablas de frecuencias */
{e: [
 ["Escribe $\\dfrac{3}{20}$ en decimal y en porcentaje.", "$0,15$ y 15 %"],
 ["¿Cuánto es el 35 % de 40?", "14"],
 ["Suma 3, 6, 7, 3 y 1.", "20"],
 ["¿Qué tipo de variable es el número de hermanos?", "Cuantitativa discreta"]],
m: [
 ["En una tabla de 40 datos, un valor sale 10 veces. ¿Cuál es su frecuencia relativa?", ["$f_i = \\dfrac{40}{10} = 4$"], 1, ["$f_i = \\dfrac{10}{40} = 0,25$"], "Es una parte del total: va de 0 a 1."],
 ["La frecuencia acumulada pasa de 9 a 16. ¿Cuántas veces sale ese valor?", ["Sale 16 veces."], 1, ["$16 - 9 = 7$", "Sale 7 veces."], "En los 16 están también los anteriores."]]},
/* 3. Gráficos estadísticos */
{e: [
 ["Calcula $360 : 40$", "$9$"],
 ["¿Cuánto es el 10 % de 360?", "36"],
 ["Un valor sale 9 veces de 20. ¿Qué porcentaje es?", "$\\dfrac{9}{20} = 0,45$: el 45 %"],
 ["¿Cuántos grados tiene la cuarta parte de un círculo?", "90°"]],
m: [
 ["En un diagrama de sectores de 40 alumnos, ¿qué ángulo les toca a 10?", ["$360° : 10 = 36°$"], 1, ["$10 \\cdot \\dfrac{360°}{40} = 90°$"], "Son la cuarta parte de los datos: la cuarta parte del círculo."],
 ["El reciclaje pasa del 48 % al 52 %. En el gráfico, que empieza en 45, la segunda barra mide más del doble.", ["Se recicla más del doble."], 1, ["$52 - 48 = 4$", "Solo sube 4 puntos."], "Antes de comparar barras, miro dónde empieza el eje vertical."]]},
/* 4. Media, mediana y moda */
{e: [
 ["Calcula $\\dfrac{6 + 8 + 5 + 9}{4}$", "$\\dfrac{28}{4} = 7$"],
 ["Ordena de menor a mayor: 7, 3, 9, 3 y 5.", "3, 3, 5, 7, 9"],
 ["¿Qué número está justo en medio de 4 y 10?", "$\\dfrac{4 + 10}{2} = 7$"],
 ["El dato 2 sale 7 veces. ¿Cuánto suman todos esos doses?", "$2 \\cdot 7 = 14$"]],
m: [
 ["Halla la mediana de 7, 2, 9, 4 y 5.", ["El del centro es el 9."], 1, ["Ordeno: 2, 4, 5, 7, 9", "$Me = 5$"], "Antes de buscar el del centro hay que ordenar."],
 ["Hay 2 calles con 1 árbol y 3 calles con 4 árboles. Halla la media de árboles por calle.", ["$\\bar{x} = \\dfrac{1 + 4}{2} = 2,5$"], 1, ["$\\bar{x} = \\dfrac{1 \\cdot 2 + 4 \\cdot 3}{5}$", "$\\bar{x} = \\dfrac{14}{5} = 2,8$"], "Cada valor cuenta las veces que sale, y se divide entre las 5 calles."]]},
/* 5. Rango, desviación típica y qué medida elegir */
{e: [
 ["Halla la media de 2, 4, 6 y 8.", "$\\dfrac{20}{4} = 5$"],
 ["Halla la mediana de 1, 2, 2, 3 y 42.", "2"],
 ["Calcula $\\dfrac{4 + 16 + 36 + 64}{4} - 5^2$", "$30 - 25 = 5$"],
 ["¿Entre qué números enteros está $\\sqrt{5}$?", "Entre 2 y 3"]],
m: [
 ["Los datos 1, 3 y 5 tienen media 3. Halla la varianza.", ["$\\sigma^2 = \\dfrac{(1 + 3 + 5)^2}{3} - 3^2$", "$\\sigma^2 = 27 - 9 = 18$"], 1, ["$\\sigma^2 = \\dfrac{1^2 + 3^2 + 5^2}{3} - 3^2$", "$\\sigma^2 = \\dfrac{35}{3} - 9 \\approx 2,67$"], "Cada dato se eleva al cuadrado antes de sumar."],
 ["Cinco sueldos: 1 000, 1 100, 1 200, 1 200 y 9 000 €. ¿Qué medida los representa mejor?", ["La media, que es 2 700 €."], 1, ["La mediana, que es 1 200 €."], "Hay un dato atípico, 9 000, que mueve mucho la media."]]},
/* 6. Con la calculadora y la hoja de cálculo */
{e: [
 ["Halla la media de 5, 7 y 9.", "7"],
 ["Halla la moda de 2, 3, 3, 5 y 3.", "3"],
 ["Halla el rango de 12, 30, 21 y 17.", "$30 - 12 = 18$"],
 ["Halla la mediana de 4, 1 y 8.", "4"]],
m: [
 ["Los datos están de la celda A2 a la A21. Escribe la fórmula de la media.", ["PROMEDIO(A2:A21)"], 1, ["=PROMEDIO(A2:A21)"], "Sin el signo igual, la hoja lo toma como un texto."],
 ["Los datos están de la celda A2 a la A21. Escribe la fórmula del rango.", ["=MAX(A2:A21)"], 1, ["=MAX(A2:A21)-MIN(A2:A21)"], "El rango es el mayor menos el menor."]]}
];
