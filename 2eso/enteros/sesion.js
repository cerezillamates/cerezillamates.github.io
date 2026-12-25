/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Sumas, restas y paréntesis */
{e: [
 ["Calcula $-7 + 3$", "$-4$"],
 ["Calcula $-5 - 6$", "$-11$"],
 ["Ordena de menor a mayor: $4$, $-7$, $0$ y $-2$", "$-7 < -2 < 0 < 4$"],
 ["Halla el MCD de 12 y 18", "6"]],
m: [
 ["Calcula $9 - (4 - 6)$", ["$9 - 4 - 6$", "$-1$"], 1, ["$9 - 4 + 6$", "$11$"], "El menos de delante cambia todos los signos de dentro, también el del 6."],
 ["Calcula $-8 + 3 - 5$", ["$-11 - 5$", "$-16$"], 1, ["$-5 - 5$", "$-10$"], "$-8 + 3$ es $-5$: tienen distinto signo, así que se restan."]]},
/* 2. Multiplicar, dividir y operaciones combinadas */
{e: [
 ["Calcula $-6 \\cdot 7$", "$-42$"],
 ["Calcula $12 - (5 - 9)$", "$12 + 4 = 16$"],
 ["Calcula $2 + 3 \\cdot 4$", "$2 + 12 = 14$"],
 ["Calcula $3^2 - 2^3$", "$9 - 8 = 1$"]],
m: [
 ["Calcula $20 - 3 \\cdot (-4)$", ["$20 - 12$", "$8$"], 1, ["$20 - (-12)$", "$20 + 12 = 32$"], "$3 \\cdot (-4)$ es $-12$, y restar $-12$ es sumar 12."],
 ["Calcula $24 : 4 \\cdot 2$", ["$24 : 8$", "$3$"], 1, ["$6 \\cdot 2$", "$12$"], "Multiplicaciones y divisiones, de izquierda a derecha."]]},
/* 3. Problemas */
{e: [
 ["Calcula $-4 \\cdot 5 + 12$", "$-20 + 12 = -8$"],
 ["Hay 3 °C y baja 8 grados. ¿Qué temperatura queda?", "$-5$ °C"],
 ["¿Qué distancia hay entre $-6$ y $9$ en la recta?", "$15$"],
 ["Calcula $-30 : (-5)$", "$6$"]],
m: [
 ["Tengo 35 €. Pago 3 entradas de 14 € y me devuelven 5 €. ¿Cuánto tengo?", ["$35 - 3 \\cdot 14 + 5$", "$32 \\cdot 14 + 5$", "$453$"], 2, ["$35 - 42 + 5$", "$-2$", "Debo 2 €."], "Primero la multiplicación. Y si tenía 35 €, no puedo acabar con 453."],
 ["Un termómetro marca $-4$ °C después de subir 6 grados. ¿Cuánto marcaba antes?", ["$-4 + 6 = 2$", "Marcaba 2 °C."], 1, ["$-4 - 6 = -10$", "Marcaba −10 °C."], "Si ha subido hasta $-4$, antes estaba más abajo. Hacia atrás, la operación contraria."]]}
];
