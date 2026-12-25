/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Qué son los números enteros */
{e: [
 ["Halla el mcm de 4 y 6", "12"],
 ["¿Es 37 un número primo?", "Sí: solo lo dividen el 1 y el 37"],
 ["Hay 2 °C y baja 5 grados. ¿Qué temperatura queda?", "3 grados bajo cero"],
 ["Estoy en la planta 1 y bajo 3 plantas. ¿Dónde estoy?", "En el segundo sótano"]],
m: [
 ["Ordena de menor a mayor: $-2$, $-8$, $3$ y $0$.", ["De los negativos, $-2$ es el menor.", "$-2 < -8 < 0 < 3$"], 1, ["De los negativos, $-8$ es el menor.", "$-8 < -2 < 0 < 3$"], "$-8$ está más a la izquierda en la recta."],
 ["Halla el valor absoluto y el opuesto de $-6$.", ["$|{-6}| = 6$", "El opuesto de $-6$ es $-6$."], 2, ["El opuesto de $-6$ es 6."], "El opuesto está al otro lado del cero, a la misma distancia."],
 ["¿Qué números tienen valor absoluto 5?", ["$|5| = 5$", "Solo el 5."], 2, ["$|{-5}| = 5$", "El 5 y el $-5$."], "Hay dos números a distancia 5 del cero, uno a cada lado."]]},
/* 2. Sumar y restar */
{e: [
 ["¿Cuál es el opuesto de 9?", "$-9$"],
 ["¿Cuál es mayor, $-6$ o $-10$?", "$-6$"],
 ["Calcula $|{-12}|$", "$12$"],
 ["Hay 4 °C y baja 7 grados. ¿Qué temperatura queda?", "$-3$ °C"]],
m: [
 ["Calcula $-6 - 5$.", ["Menos y menos, más.", "$11$"], 1, ["Los dos son negativos: sumo y dejo el menos.", "$-11$"], "«Menos por menos, más» es para multiplicar. Si debo 6 € y gasto 5 más, debo 11."],
 ["Calcula $4 - (-7)$.", ["$4 - 7$", "$-3$"], 1, ["$4 + 7$", "$11$"], "El menos de delante cambia el signo de dentro."],
 ["Calcula $-9 + 4$.", ["Distinto signo: resto, $9 - 4$.", "$5$"], 2, ["$-5$"], "Se pone el signo del que tiene mayor valor absoluto, que es el $-9$."]]},
/* 3. Multiplicar, dividir y combinar */
{e: [
 ["Calcula $-8 + 3$", "$-5$"],
 ["Calcula $2 - (-6)$", "$8$"],
 ["Calcula $5 + 2 \\cdot 3$", "$11$"],
 ["Calcula $56 : 8$", "$7$"]],
m: [
 ["Calcula $10 - 2 \\cdot (-3)$.", ["$8 \\cdot (-3)$", "$-24$"], 1, ["$10 - (-6)$", "$10 + 6 = 16$"], "Primero la multiplicación: $2 \\cdot (-3) = -6$."],
 ["Calcula $(-3) \\cdot (-2) \\cdot (-4)$.", ["$6 \\cdot (-4)$", "$24$"], 2, ["$-24$"], "6 es positivo y $-4$ es negativo: signos distintos, resultado negativo."],
 ["Calcula $-18 : 3 - 4$.", ["$-18 : (-1)$", "$18$"], 1, ["$-6 - 4$", "$-10$"], "La división va antes que la resta."]]},
/* 4. Problemas con números enteros */
{e: [
 ["Calcula $-5 + 12$", "$7$"],
 ["Calcula $6 \\cdot (-4)$", "$-24$"],
 ["Calcula $-3 - 8$", "$-11$"],
 ["Calcula $9 - (-2)$", "$11$"]],
m: [
 ["La máxima de hoy ha sido 8 °C y la mínima, $-5$ °C. ¿Cuántos grados hay de diferencia?", ["$8 - 5$", "3 grados."], 1, ["$8 - (-5) = 8 + 5$", "13 grados."], "De $-5$ a 0 hay 5 grados, y de 0 a 8 hay otros 8."],
 ["Un submarino está a 40 m de profundidad y sube 15 m. ¿Dónde queda?", ["$-40 - 15$", "$-55$", "A 55 m de profundidad."], 1, ["$-40 + 15$", "$-25$", "A 25 m de profundidad."], "Sube: se suma. Si sube, no puede quedar más hondo."]]}
];
