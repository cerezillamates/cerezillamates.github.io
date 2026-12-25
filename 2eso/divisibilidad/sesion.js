/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Divisibilidad y factorización */
{e: [
 ["¿Es 84 múltiplo de 7?", "Sí: $84 = 7 \\cdot 12$"],
 ["Escribe todos los divisores de 18.", "1, 2, 3, 6, 9 y 18"],
 ["Calcula $2^3 \\cdot 5$", "$8 \\cdot 5 = 40$"],
 ["¿Qué cifra falta en 52□ para que sea múltiplo de 3 y de 5?", "El 5: 525"]],
m: [
 ["Factoriza 90", ["$90 = 9 \\cdot 10$", "$90 = 9 \\cdot 2 \\cdot 5$"], 2, ["$90 = 3^2 \\cdot 2 \\cdot 5$", "$90 = 2 \\cdot 3^2 \\cdot 5$"], "El 9 no es primo: hay que seguir."],
 ["¿Es primo 91?", ["No es par ni acaba en 5.", "9 + 1 = 10: no entre 3.", "Es primo."], 3, ["$91 : 7 = 13$", "No es primo."], "Falta probar con el 7: $7^2 = 49$ no pasa de 91."]]},
/* 2. Calcular el MCD y el mcm */
{e: [
 ["Factoriza 36", "$36 = 2^2 \\cdot 3^2$"],
 ["Factoriza 40", "$40 = 2^3 \\cdot 5$"],
 ["Calcula $2^3 \\cdot 3 \\cdot 5$", "$8 \\cdot 15 = 120$"],
 ["¿Es 210 divisible entre 2, 3, 5 y 7?", "Entre los cuatro: $210 = 2 \\cdot 3 \\cdot 5 \\cdot 7$"]],
m: [
 ["Halla el MCD de 24 y 36", ["$24 = 2^3 \\cdot 3$", "$36 = 2^2 \\cdot 3^2$", "$\\text{MCD} = 2^3 \\cdot 3^2 = 72$"], 3, ["$\\text{MCD} = 2^2 \\cdot 3 = 12$"], "72 es el mcm. El MCD lleva los comunes con el menor exponente y nunca pasa del número pequeño."],
 ["Halla el mcm de 8 y 12", ["$\\text{mcm} = 8 \\cdot 12$", "$\\text{mcm} = 96$"], 1, ["$8 = 2^3 \\qquad 12 = 2^2 \\cdot 3$", "$\\text{mcm} = 2^3 \\cdot 3 = 24$"], "Multiplicarlos solo vale si son primos entre sí."]]},
/* 3. Problemas */
{e: [
 ["Halla el MCD de 20 y 30", "10"],
 ["Halla el mcm de 4 y 6", "12"],
 ["¿Cuántos minutos son dos horas y cuarto?", "$120 + 15 = 135$ minutos"],
 ["Escribe un múltiplo de 5 y de 7 entre 50 y 100.", "70"]],
m: [
 ["Un autobús pasa cada 12 minutos y otro cada 18. Han salido juntos a las 9:00. ¿Cuándo vuelven a coincidir?", ["$\\text{MCD}(12, 18) = 6$", "Coinciden a las 9:06."], 1, ["$\\text{mcm}(12, 18) = 36$", "Coinciden a las 9:36."], "A las 9:06 no ha pasado ninguno. La respuesta es mayor que 12 y que 18: es el mcm."],
 ["Se cortan dos cuerdas de 40 cm y 60 cm en trozos iguales, los más largos posibles, sin que sobre nada. ¿Cuántos trozos salen?", ["$\\text{MCD}(40, 60) = 20$", "Salen 20 trozos."], 2, ["Cada trozo mide 20 cm.", "$40 : 20 + 60 : 20 = 2 + 3 = 5$", "Salen 5 trozos."], "El MCD es lo que mide cada trozo, no cuántos hay."]]}
];
