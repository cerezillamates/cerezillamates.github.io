/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Tablas de frecuencias */
{e: [
 ["Escribe $\\dfrac{3}{20}$ como decimal", "$0,15$"],
 ["¿Qué porcentaje es $0,4$?", "El 40 %"],
 ["Calcula $4 + 9 + 5 + 2$", "$20$"],
 ["Ordena de menor a mayor: 5, 3, 8, 3 y 6", "3, 3, 5, 6 y 8"]],
m: [
 ["De 25 alumnos, 5 vienen en bici. Halla la frecuencia relativa.", ["$\\dfrac{25}{5}$", "$5$"], 1, ["$\\dfrac{5}{25}$", "$0,2$"], "Es la parte entre el total. Nunca pasa de 1."],
 ["¿Qué tipo de variable es el número de hermanos?", ["Es un número: cuantitativa.", "Es continua."], 2, ["Es discreta."], "Los hermanos se cuentan: 0, 1, 2… Nadie tiene 1,5."],
 ["Las frecuencias relativas de una tabla son $0,2$, $0,45$, $0,25$ y $0,2$. ¿Está bien?", ["$0,2 + 0,45 + 0,25 + 0,2 = 1,1$", "Está bien."], 2, ["Está mal: tienen que sumar 1."], "Todas las partes juntas son el total, el 100 %."]]},
/* 2. Gráficos, media, mediana y moda */
{e: [
 ["Calcula $(6 + 8 + 4) : 3$", "$6$"],
 ["Calcula $0,25 \\cdot 360$", "$90$"],
 ["¿Qué frecuencia relativa son 6 de 24?", "$0,25$"],
 ["Ordena de menor a mayor: 9, 2, 7, 2 y 5", "2, 2, 5, 7 y 9"]],
m: [
 ["Halla la mediana de 8, 3, 9, 5 y 6.", ["El del centro es el 9.", "La mediana es 9."], 1, ["Los ordeno: 3, 5, 6, 8, 9.", "La mediana es 6."], "Antes de buscar el centro hay que ordenar los datos."],
 ["En 2 partidos hubo 0 goles, en 5 hubo 1 y en 3 hubo 3. Halla la media de goles por partido.", ["$\\dfrac{0 + 1 + 3}{3}$", "$\\dfrac{4}{3} \\approx 1,33$"], 1, ["$\\dfrac{0 \\cdot 2 + 1 \\cdot 5 + 3 \\cdot 3}{10}$", "$\\dfrac{14}{10} = 1,4$"], "Cada dato cuenta las veces que sale. Son 10 partidos."],
 ["Color favorito: rojo, 8 votos; azul, 12; verde, 5. ¿Cuál es la moda?", ["La mayor frecuencia es 12.", "La moda es 12."], 2, ["La moda es el azul."], "La moda es el dato que más sale, no las veces que sale."]]},
/* 3. Azar y probabilidad */
{e: [
 ["Simplifica $\\dfrac{4}{6}$", "$\\dfrac{2}{3}$"],
 ["¿Qué números pares hay del 1 al 10?", "2, 4, 6, 8 y 10"],
 ["Escribe $\\dfrac{3}{4}$ como porcentaje", "El 75 %"],
 ["De 12 bolas, 5 son rojas. ¿Qué fracción son rojas?", "$\\dfrac{5}{12}$"]],
m: [
 ["Una urna tiene 4 bolas rojas y 6 verdes. ¿Qué probabilidad hay de sacar roja?", ["Favorables: 4 rojas.", "$P = \\dfrac{4}{6} = \\dfrac{2}{3}$"], 2, ["$P = \\dfrac{4}{10} = \\dfrac{2}{5}$"], "Los casos posibles son todas las bolas, 10."],
 ["He lanzado una moneda 4 veces y siempre ha salido cara. ¿Qué probabilidad tiene la cruz ahora?", ["Ya toca cruz.", "Es casi seguro que sale."], 1, ["La moneda no se acuerda de lo anterior.", "$P = \\dfrac{1}{2}$"], "Cada lanzamiento empieza de cero: cara o cruz."],
 ["Se lanza un dado. ¿Qué probabilidad hay de sacar más de 4?", ["Favorables: 4, 5 y 6.", "$P = \\dfrac{3}{6} = \\dfrac{1}{2}$"], 1, ["Favorables: 5 y 6.", "$P = \\dfrac{2}{6} = \\dfrac{1}{3}$"], "«Más de 4» no incluye el 4."]]}
];
