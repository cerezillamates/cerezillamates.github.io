/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. MCD y mcm */
{e: [
 ["¿Es 117 múltiplo de 9?", "Sí: $1 + 1 + 7 = 9$"],
 ["Factoriza 84", "$84 = 2^2 \\cdot 3 \\cdot 7$"],
 ["¿Cuántos centímetros son 1,35 m?", "135 cm"],
 ["¿Es primo 51?", "No: $51 = 3 \\cdot 17$"]],
m: [
 ["Halla el MCD de 60 y 84", ["$60 = 2^2 \\cdot 3 \\cdot 5$", "$84 = 2^2 \\cdot 3 \\cdot 7$", "$\\text{MCD} = 2^2 \\cdot 3 \\cdot 5 \\cdot 7 = 420$"], 3, ["$\\text{MCD} = 2^2 \\cdot 3 = 12$"], "420 es el mcm. En el MCD solo van los factores que están en los dos."],
 ["Una pared de 1,2 m por 0,9 m se cubre con azulejos cuadrados iguales, los mayores posibles. ¿Cuánto mide el lado?", ["El MCD de 12 y 9 es 3.", "Mide 3 cm."], 1, ["Son 120 cm y 90 cm.", "El MCD de 120 y 90 es 30: mide 30 cm."], "Primero, las dos medidas en centímetros."]]},
/* 2. Operaciones combinadas */
{e: [
 ["Calcula $\\dfrac{2}{3} - \\dfrac{3}{4}$", "$\\dfrac{8 - 9}{12} = -\\dfrac{1}{12}$"],
 ["Calcula $\\dfrac{3}{5} : \\dfrac{6}{7}$", "$\\dfrac{21}{30} = \\dfrac{7}{10}$"],
 ["Calcula $-2^2 + (-2)^2$", "$-4 + 4 = 0$"],
 ["Calcula $12 : 2 \\cdot 3$", "$6 \\cdot 3 = 18$"]],
m: [
 ["Calcula $\\dfrac{1}{2} - \\dfrac{1}{2} \\cdot \\dfrac{2}{3}$", ["$0 \\cdot \\dfrac{2}{3}$", "$0$"], 1, ["$\\dfrac{1}{2} - \\dfrac{1}{3}$", "$\\dfrac{3 - 2}{6} = \\dfrac{1}{6}$"], "Primero la multiplicación y después la resta."],
 ["Calcula $\\dfrac{1}{2} : \\dfrac{1}{3} \\cdot \\dfrac{1}{4}$", ["$\\dfrac{1}{2} : \\dfrac{1}{12}$", "$\\dfrac{12}{2} = 6$"], 1, ["$\\dfrac{3}{2} \\cdot \\dfrac{1}{4}$", "$\\dfrac{3}{8}$"], "Multiplicaciones y divisiones, de izquierda a derecha."]]},
/* 3. Decimales y fracciones */
{e: [
 ["Escribe $\\dfrac{3}{8}$ en decimal.", "$0,375$"],
 ["Simplifica $\\dfrac{235}{100}$", "$\\dfrac{47}{20}$"],
 ["Factoriza 40", "$40 = 2^3 \\cdot 5$"],
 ["Escribe $\\dfrac{1}{3}$ en decimal.", "$0,333\\ldots$"]],
m: [
 ["Escribe $0{,}\\overgroup{7}$ como fracción.", ["$\\dfrac{7}{10}$"], 1, ["$\\dfrac{7}{9}$"], "$\\dfrac{7}{10}$ es 0,7 y ya está. Con periodo, abajo van nueves."],
 ["Escribe $1{,}2\\overgroup{3}$ como fracción.", ["$\\dfrac{123 - 1}{99}$", "$\\dfrac{122}{99}$"], 1, ["$\\dfrac{123 - 12}{90}$", "$\\dfrac{111}{90} = \\dfrac{37}{30}$"], "Se resta lo que va antes del periodo, 12. Abajo, un 9 por el 3 y un 0 por el 2."]]},
/* 4. Problemas de fracciones */
{e: [
 ["Gasto $\\dfrac{2}{7}$ de mi dinero. ¿Qué fracción me queda?", "$\\dfrac{5}{7}$"],
 ["$\\dfrac{3}{4}$ de un número son 45. ¿Qué número es?", "$45 : 3 \\cdot 4 = 60$"],
 ["Halla $\\dfrac{2}{3}$ de $\\dfrac{3}{4}$", "$\\dfrac{6}{12} = \\dfrac{1}{2}$"],
 ["¿Qué fracción de una hora son 40 minutos?", "$\\dfrac{40}{60} = \\dfrac{2}{3}$"]],
m: [
 ["Gasto $\\dfrac{1}{4}$ de mi dinero y después $\\dfrac{1}{3}$ de lo que queda. ¿Qué fracción me queda al final?", ["$1 - \\dfrac{1}{4} - \\dfrac{1}{3} = \\dfrac{5}{12}$"], 1, ["$1 - \\dfrac{1}{4} = \\dfrac{3}{4}$", "$\\dfrac{2}{3} \\cdot \\dfrac{3}{4} = \\dfrac{1}{2}$"], "El tercio es de lo que queda: me quedan dos tercios de $\\dfrac{3}{4}$."],
 ["De un depósito se sacan $\\dfrac{3}{5}$ y quedan 80 litros. ¿Cuántos litros había?", ["$80 : 3 \\cdot 5 \\approx 133,33$"], 1, ["$1 - \\dfrac{3}{5} = \\dfrac{2}{5}$", "$80 : 2 \\cdot 5 = 200$", "Había 200 litros."], "80 litros son los que quedan, no los que se han sacado."]]}
];
