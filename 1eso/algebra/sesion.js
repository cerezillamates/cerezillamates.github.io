/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Lenguaje algebraico */
{e: [
 ["Calcula $3 \\cdot (-2) + 10$", "$4$"],
 ["Calcula $5 \\cdot 7 + 5 \\cdot 3$", "$50$"],
 ["¿Cuánto es el doble de 9, más 1?", "19"],
 ["Calcula $4^2 - 6$", "$10$"]],
m: [
 ["Escribe «el cuadrado de un número, menos 3».", ["El número es $x$.", "$2x - 3$"], 2, ["$x^2 - 3$"], "$2x$ es el doble. El cuadrado es $x \\cdot x$."],
 ["Halla el valor de $3x + 2$ para $x = 4$.", ["$34 + 2$", "$36$"], 1, ["$3 \\cdot 4 + 2$", "$14$"], "Entre el 3 y la $x$ hay una multiplicación, aunque no se escriba."],
 ["Reduce $4x + 3$.", ["$4 + 3$ son 7.", "$7x$"], 1, ["No son semejantes: no se pueden sumar.", "$4x + 3$"], "Se suman las $x$ con las $x$ y los números con los números. Prueba con $x = 2$."]]},
/* 2. Ecuaciones de primer grado */
{e: [
 ["Reduce $3x + 5x$", "$8x$"],
 ["Quita el paréntesis: $2 \\cdot (x + 4)$", "$2x + 8$"],
 ["¿Qué número más 6 da 10?", "4"],
 ["Calcula $-15 : 3$", "$-5$"]],
m: [
 ["Resuelve $x + 9 = 4$.", ["$x = 4 + 9$", "$x = 13$"], 1, ["$x = 4 - 9$", "$x = -5$"], "El 9 está sumando: se resta. Comprueba: $13 + 9$ no es 4."],
 ["Resuelve $3x = 21$.", ["$x = 21 - 3$", "$x = 18$"], 1, ["$x = \\dfrac{21}{3} = 7$"], "El 3 está multiplicando: se divide."],
 ["Resuelve $2 \\cdot (x - 5) = 8$.", ["$2x - 5 = 8$", "$2x = 13$", "$x = 6,5$"], 1, ["$2x - 10 = 8$", "$2x = 18$", "$x = 9$"], "El 2 multiplica a todo el paréntesis, también al 5."]]},
/* 3. Problemas con ecuaciones */
{e: [
 ["Escribe el triple de un número", "$3x$"],
 ["Ana tiene $x$ años y su hermano, 4 más. ¿Cuántos tiene él?", "$x + 4$"],
 ["Resuelve $2x + 6 = 20$", "$x = 7$"],
 ["Resuelve $4x = 36$", "$x = 9$"]],
m: [
 ["La suma de dos números seguidos es 31. ¿Cuáles son?", ["$x + 2x = 31$", "$3x = 31$", "No sale un número entero."], 1, ["$x + (x + 1) = 31$", "$2x = 30$", "Son 15 y 16."], "El siguiente de $x$ es $x + 1$. El doble es $2x$."],
 ["Un padre tiene el triple de años que su hijo. Entre los dos suman 52. ¿Cuántos años tiene el padre?", ["Hijo: $x$. Padre: $3x$.", "$x + 3x = 52$", "$x = 13$", "El padre tiene 13 años."], 4, ["El padre tiene $3 \\cdot 13 = 39$ años."], "$x$ es la edad del hijo. Antes de contestar, se vuelve a leer la pregunta."]]}
];
