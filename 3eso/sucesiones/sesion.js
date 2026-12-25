/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Sucesiones y término general */
{e: [
 ["Halla el valor de $3n + 2$ para $n = 5$", "$17$"],
 ["¿Qué número sigue? 2, 5, 8, 11…", "14"],
 ["¿Qué número sigue? 1, 4, 9, 16…", "25"],
 ["Resuelve $3n + 2 = 50$", "$n = 16$"]],
m: [
 ["El término general es $a_n = 2n + 5$. Halla $a_{10}$", ["$a_{10} = 210 + 5 = 215$"], 1, ["$a_{10} = 2 \\cdot 10 + 5 = 25$"], "$2n$ es 2 por $n$, no un 2 al lado."],
 ["¿Está el 40 en la sucesión $a_n = 3n - 1$?", ["$3n - 1 = 40$", "$n = \\dfrac{41}{3} \\approx 13,67$", "Sí: es el término 13,67."], 3, ["No está."], "El lugar $n$ tiene que ser un número natural."]]},
/* 2. Progresiones aritméticas */
{e: [
 ["Escribe los cuatro primeros términos de $a_n = 4n - 1$", "3, 7, 11 y 15"],
 ["¿Cuánto se suma cada vez en 20, 16, 12, 8…?", "$-4$"],
 ["Reduce $5 + 3 \\cdot (n - 1)$", "$3n + 2$"],
 ["Resuelve $4n - 1 = 39$", "$n = 10$"]],
m: [
 ["En la progresión 5, 8, 11…, halla $a_{20}$", ["$a_{20} = 5 + 20 \\cdot 3 = 65$"], 1, ["$a_{20} = 5 + 19 \\cdot 3 = 62$"], "Del primero al vigésimo hay 19 saltos."],
 ["Halla la diferencia de la progresión 30, 24, 18…", ["$d = 30 - 24 = 6$"], 1, ["$d = 24 - 30 = -6$"], "Es un término menos el anterior. Si baja, sale negativa."]]},
/* 3. Suma de una progresión aritmética */
{e: [
 ["En la progresión 5, 8, 11…, halla $a_{10}$", "$5 + 9 \\cdot 3 = 32$"],
 ["Calcula $\\dfrac{(1 + 100) \\cdot 100}{2}$", "$101 \\cdot 50 = 5\\,050$"],
 ["¿Cuántos números pares hay del 2 al 20?", "10"],
 ["Halla $d$ en la progresión 7, 3, −1…", "$-4$"]],
m: [
 ["Suma los 20 primeros términos de 2, 5, 8…", ["$S_{20} = \\dfrac{(2 + 20) \\cdot 20}{2} = 220$"], 1, ["$a_{20} = 2 + 19 \\cdot 3 = 59$", "$S_{20} = \\dfrac{(2 + 59) \\cdot 20}{2} = 610$"], "En el paréntesis va el último término, no cuántos hay."],
 ["Suma los números pares del 2 al 100.", ["$S = \\dfrac{(2 + 100) \\cdot 100}{2} = 5\\,100$"], 1, ["Hay 50 números pares.", "$S_{50} = \\dfrac{(2 + 100) \\cdot 50}{2} = 2\\,550$"], "$n$ es cuántos números se suman."]]},
/* 4. Progresiones geométricas */
{e: [
 ["Calcula $3 \\cdot 2^4$", "$3 \\cdot 16 = 48$"],
 ["¿Qué número sigue? 3, 6, 12, 24…", "48"],
 ["Calcula $80 \\cdot \\left(\\dfrac{1}{2}\\right)^3$", "$80 : 8 = 10$"],
 ["¿Es aritmética la progresión 4, 7, 10, 13…?", "Sí, con $d = 3$"]],
m: [
 ["En la progresión 3, 6, 12…, halla $a_5$", ["$a_5 = 3 \\cdot 2^4$", "$a_5 = 6^4 = 1\\,296$"], 2, ["$a_5 = 3 \\cdot 16 = 48$"], "Primero la potencia y después la multiplicación."],
 ["Halla la razón de la progresión 54, 18, 6…", ["$r = 54 : 18 = 3$"], 1, ["$r = 18 : 54 = \\dfrac{1}{3}$"], "Es un término entre el anterior. Si baja, la razón es menor que 1."]]}
];
