/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Directa e inversa */
{e: [
 ["Halla $x$ en $\\dfrac{3}{5} = \\dfrac{x}{20}$", "$x = 12$"],
 ["5 camisetas cuestan 60 €. ¿Cuánto cuesta una?", "12 €"],
 ["Con el doble de grifos, ¿cuánto tarda en llenarse la piscina?", "La mitad"],
 ["Calcula $\\dfrac{6 \\cdot 10}{4}$", "$15$"]],
m: [
 ["6 pintores tardan 10 horas. ¿Cuánto tardan 4 pintores?", ["$\\dfrac{6}{4} = \\dfrac{10}{x}$", "$x = \\dfrac{4 \\cdot 10}{6} \\approx 6,7 \\text{ h}$"], 1, ["$\\dfrac{4}{6} = \\dfrac{10}{x}$", "$x = \\dfrac{6 \\cdot 10}{4} = 15 \\text{ h}$"], "Es inversa: con menos pintores se tarda más."],
 ["3 máquinas hacen 90 piezas en 2 horas. ¿Cuántas hacen 5 máquinas en 4 horas?", ["Máquinas: directa. Horas: inversa.", "$x = 90 \\cdot \\dfrac{5}{3} \\cdot \\dfrac{2}{4} = 75$"], 1, ["Máquinas: directa. Horas: directa.", "$x = 90 \\cdot \\dfrac{5}{3} \\cdot \\dfrac{4}{2} = 300$"], "Se compara con las piezas: con más horas se hacen más."]]},
/* 2. Repartos proporcionales */
{e: [
 ["Calcula $900 : (2 + 3 + 4)$", "$100$"],
 ["Halla el mcm de 2, 3 y 6", "6"],
 ["¿Cuál es el inverso de 5?", "$\\dfrac{1}{5}$"],
 ["Calcula $\\dfrac{1}{2} + \\dfrac{1}{3}$", "$\\dfrac{5}{6}$"]],
m: [
 ["Reparte 120 € entre dos personas en proporción a 1 y 3.", ["$120 : 3 = 40$", "40 € y 120 €"], 1, ["$120 : (1 + 3) = 30$", "30 € y 90 €"], "Se divide entre todas las partes. Lo repartido tiene que sumar 120 €."],
 ["Reparte 90 de forma inversa a 2 y 4.", ["$90 : (2 + 4) = 15$", "Al 2 le tocan 30 y al 4, 60."], 1, ["$\\dfrac{1}{2}$ y $\\dfrac{1}{4}$ son $\\dfrac{2}{4}$ y $\\dfrac{1}{4}$: 2 partes y 1 parte.", "$90 : (2 + 1) = 30$", "Al 2 le tocan 60 y al 4, 30."], "En el reparto inverso, al número más pequeño le toca más."]]},
/* 3. Porcentajes */
{e: [
 ["Calcula el 20 % de 45", "9"],
 ["Calcula $1 - 0,35$", "$0,65$"],
 ["¿Por qué número multiplico para subir un 8 %?", "Por $1,08$"],
 ["Calcula $1,1 \\cdot 0,9$", "$0,99$"]],
m: [
 ["Un libro rebajado un 25 % cuesta 15 €. ¿Cuánto costaba?", ["$15 \\cdot 1,25$", "18,75 €"], 1, ["$15 : 0,75$", "20 €"], "El 25 % es del precio antiguo. Comprueba: $20 \\cdot 0,75 = 15$."],
 ["Un precio sube un 10 % y después baja un 10 %. ¿Cómo queda?", ["Sube 10 y baja 10.", "Queda igual."], 1, ["$1,10 \\cdot 0,90 = 0,99$", "Baja un 1 %."], "El segundo 10 % se calcula sobre una cantidad mayor."],
 ["¿Cuál es el índice de variación de una subida del 5 %?", ["$1 + 0,5$", "$1,5$"], 1, ["$1 + 0,05$", "$1,05$"], "El 5 % son 5 centésimas. Con $1,5$ sube la mitad."]]},
/* 4. Interés simple y compuesto */
{e: [
 ["Calcula el 3 % de $2\\,000$", "60"],
 ["Calcula $1,1^2$", "$1,21$"],
 ["¿Qué parte de un año son 3 meses?", "$\\dfrac{1}{4}$"],
 ["Calcula $800 \\cdot 1,05$", "$840$"]],
m: [
 ["Halla el interés simple de $1\\,000$ € al 6 % anual durante 8 meses.", ["$I = 1000 \\cdot 0,06 \\cdot 8$", "480 €"], 1, ["$I = 1000 \\cdot 0,06 \\cdot \\dfrac{8}{12}$", "40 €"], "El tiempo va en años: 8 meses son $\\dfrac{8}{12}$ de año."],
 ["Halla el capital final de $2\\,000$ € al 5 % compuesto durante 3 años.", ["$2000 \\cdot 1,05 \\cdot 3$", "6 300 €"], 1, ["$2000 \\cdot 1,05^3$", "2 315,25 €"], "Se multiplica por $1,05$ una vez cada año: es una potencia."]]}
];
