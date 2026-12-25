/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Población, muestra y caracteres */
{e: [
 ["¿Cuánto es el 10 % de 600?", "60"],
 ["La temperatura, ¿se cuenta o se mide?", "Se mide"],
 ["El medio de transporte, ¿se dice con números o con palabras?", "Con palabras"],
 ["Escribe 0,4 como porcentaje.", "El 40 %"]],
m: [
 ["De 600 alumnos pregunto a 60. La media de sus notas es 6,2. ¿Es un parámetro o un estadístico?", ["Un parámetro, porque es una media."], 1, ["Un estadístico."], "Sale de la muestra. El parámetro es la media de los 600."],
 ["Para saber si la gente hace deporte, pregunto a 500 personas en la puerta de un gimnasio.", ["Son muchas: es una buena muestra."], 1, ["Es una muestra con sesgo."], "Preguntar a muchos no arregla una muestra mal elegida."]]},
/* 2. Tablas de frecuencias */
{e: [
 ["¿Cuánto es el 35 % de 60?", "21"],
 ["Escribe $\\dfrac{8}{20}$ como porcentaje.", "$0,4$: el 40 %"],
 ["Suma 2, 5, 8, 3 y 2.", "20"],
 ["Calcula $\\dfrac{8}{0,20}$", "$40$"]],
m: [
 ["Un valor sale 8 veces y es el 20 % de los datos. ¿Cuántos datos hay?", ["$0,20 \\cdot 8 = 1,6$"], 1, ["$N = \\dfrac{8}{0,20} = 40$"], "8 es la parte. El total tiene que ser mayor que 8."],
 ["La frecuencia acumulada del 2 es 15 y la del 3 es 18. ¿Cuántas veces sale el 3?", ["$15 + 18 = 33$"], 1, ["$18 - 15 = 3$"], "En la acumulada ya están sumados los anteriores."]]},
/* 3. Gráficos estadísticos */
{e: [
 ["¿Cuánto son $\\dfrac{6}{20}$ de 360?", "108"],
 ["¿Qué porcentaje es un sector de 90°?", "El 25 %"],
 ["Un precio baja de 120 € a 90 €. ¿Qué porcentaje baja?", "$\\dfrac{30}{120} = 0,25$: el 25 %"],
 ["¿Qué gráfico se hace con datos en intervalos?", "El histograma"]],
m: [
 ["En un diagrama de sectores de 20 familias, ¿a cuántas corresponde un sector de 72°?", ["$72 : 20 = 3,6$"], 1, ["$\\dfrac{72}{360} \\cdot 20 = 4$", "A 4 familias."], "72° es la quinta parte del círculo: la quinta parte de 20."],
 ["Un índice con base 2015 = 100 vale 120 en 2020 y 90 en 2025. ¿Cuánto ha bajado de 2020 a 2025?", ["$120 - 90 = 30$", "Un 30 %."], 2, ["$\\dfrac{30}{120} = 0,25$", "Un 25 %."], "Se compara con 2020, que vale 120, no con 100."]]},
/* 4. Media, mediana y moda */
{e: [
 ["Halla la media de 6, 8, 5 y 9.", "7"],
 ["Halla la mediana de 2, 3, 5 y 8.", "4"],
 ["Cuatro datos tienen media 6. ¿Cuánto suman?", "$6 \\cdot 4 = 24$"],
 ["¿Cuánto es el 80 % de 7?", "$5,6$"]],
m: [
 ["El examen cuenta un 80 % y el cuaderno, un 20 %. He sacado un 5 y un 10. ¿Qué nota tengo?", ["$\\dfrac{5 + 10}{2} = 7,5$"], 1, ["$0,8 \\cdot 5 + 0,2 \\cdot 10 = 6$"], "No cuentan lo mismo: es una media ponderada."],
 ["Tengo un 4, un 6 y un 5. ¿Qué nota necesito en el cuarto examen para una media de 6?", ["Otro 6."], 1, ["$6 \\cdot 4 - (4 + 6 + 5)$", "$24 - 15 = 9$"], "Con otro 6, la media sería 5,25."]]},
/* 5. Datos agrupados en intervalos */
{e: [
 ["¿Qué número está justo en medio de 10 y 15?", "$12,5$"],
 ["¿Está el 10 en el intervalo $[5, 10)$?", "No"],
 ["Halla la mediana de 3, 9, 4, 8 y 7.", "7"],
 ["Calcula $2,5 \\cdot 2 + 7,5 \\cdot 8$", "$5 + 60 = 65$"]],
m: [
 ["Una familia tira 10 kg de basura. ¿En qué intervalo se cuenta?", ["$[5, 10)$"], 1, ["$[10, 15)$"], "El corchete entra y el paréntesis no."],
 ["2 familias tiran de 0 a 5 kg, y 8, de 5 a 10 kg. Halla la media.", ["$\\bar{x} = \\dfrac{5 \\cdot 2 + 10 \\cdot 8}{10} = 9$"], 1, ["$\\bar{x} = \\dfrac{2,5 \\cdot 2 + 7,5 \\cdot 8}{10} = 6,5 \\text{ kg}$"], "Cada intervalo cuenta como su centro."]]},
/* 6. Cuartiles y diagrama de caja */
{e: [
 ["¿Cuánto es la cuarta parte de 20?", "5"],
 ["Ordena de menor a mayor: 9, 4, 2, 6 y 5.", "2, 4, 5, 6, 9"],
 ["Calcula $14 + 1,5 \\cdot 4$", "$14 + 6 = 20$"],
 ["¿Qué porcentaje de los datos está por debajo de la mediana?", "El 50 %"]],
m: [
 ["En un diagrama de caja, el bigote derecho es mucho más largo que el izquierdo. ¿Qué quiere decir?", ["Que en el derecho hay más datos."], 1, ["Que en el derecho están más separados."], "Cada trozo tiene el 25 % de los datos, sea largo o corto."],
 ["$Q_1 = 10$, $Q_3 = 14$ y hay un dato que vale 19. ¿Es atípico?", ["$RI = 14 - 10 = 4$", "Sí, porque pasa de 14."], 2, ["$14 + 1,5 \\cdot 4 = 20$", "No: 19 no llega a 20."], "El límite no es $Q_3$: hay que sumarle 1,5 veces $RI$."]]},
/* 7. Medidas de dispersión */
{e: [
 ["Halla la media de 3, 5, 7 y 9.", "6"],
 ["Calcula $\\dfrac{9 + 25 + 49 + 81}{4} - 6^2$", "$41 - 36 = 5$"],
 ["¿Entre qué números enteros está $\\sqrt{5}$?", "Entre 2 y 3"],
 ["Escribe $\\dfrac{10}{50}$ como porcentaje.", "El 20 %"]],
m: [
 ["Unos datos tienen varianza 16 y media 20. Halla el coeficiente de variación.", ["$CV = \\dfrac{16}{20} = 0,80$"], 1, ["$\\sigma = \\sqrt{16} = 4$", "$CV = \\dfrac{4}{20} = 0,20$"], "Se divide la desviación típica, no la varianza."],
 ["En una empresa suben 100 € todos los sueldos. ¿Qué le pasa a la desviación típica?", ["También sube 100 €."], 1, ["No cambia."], "Todos suben lo mismo: siguen igual de separados."]]},
/* 8. Con la calculadora y con Excel */
{e: [
 ["Halla la moda de 1, 2, 2, 3 y 5.", "2"],
 ["Halla el rango de 12, 30, 21 y 17.", "$30 - 12 = 18$"],
 ["Unos datos tienen $\\bar{x} = 50$ y $\\sigma = 10$. Halla el $CV$.", "$0,20$: el 20 %"],
 ["Halla la mediana de 5, 1 y 9.", "5"]],
m: [
 ["En la calculadora sale $\\sigma_x = 2,1$ y $s_x = 2,2$. ¿Cuál es la desviación típica?", ["$2,2$"], 1, ["$2,1$"], "Nosotros usamos $\\sigma_x$. La otra, $s_x$, es la de una muestra."],
 ["Los datos están de la celda A2 a la A31. ¿Cómo cuento cuántas veces sale el 3?", ["=CONTAR(A2:A31)"], 1, ["=CONTAR.SI(A2:A31;3)"], "CONTAR dice cuántos datos hay en total."]]}
];
