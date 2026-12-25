/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Múltiplos, divisores y criterios */
{e: [
 ["Calcula $7 \\cdot 8$", "$56$"],
 ["Calcula $84 : 6$", "$14$"],
 ["¿Es exacta la división $45 : 7$?", "No: sobran 3"],
 ["Suma las cifras de 738", "$7 + 3 + 8 = 18$"]],
m: [
 ["¿Es 143 divisible entre 3?", ["Acaba en 3.", "Sí es divisible."], 1, ["$1 + 4 + 3 = 8$", "8 no es múltiplo de 3: no es divisible."], "Entre 3 no se mira la última cifra: se suman todas."],
 ["Escribe todos los divisores de 18.", ["$18 = 2 \\cdot 9 = 3 \\cdot 6$", "Son 2, 3, 6 y 9."], 2, ["Son 1, 2, 3, 6, 9 y 18."], "El 1 y el propio número siempre son divisores."],
 ["Escribe los cuatro primeros múltiplos de 6.", ["Busco los números que dividen a 6.", "Son 1, 2, 3 y 6."], 1, ["Multiplico el 6 por 1, 2, 3 y 4.", "Son 6, 12, 18 y 24."], "1, 2, 3 y 6 son los divisores. Los múltiplos salen de la tabla del 6."]]},
/* 2. Números primos y factorización */
{e: [
 ["Escribe los divisores de 12", "1, 2, 3, 4, 6 y 12"],
 ["¿Es 75 divisible entre 3?", "Sí: $7 + 5 = 12$"],
 ["Calcula $2 \\cdot 2 \\cdot 2 \\cdot 3$", "$24$"],
 ["Calcula $98 : 7$", "$14$"]],
m: [
 ["¿Es 57 primo?", ["Es impar y no acaba en 5.", "Es primo."], 2, ["$5 + 7 = 12$: es divisible entre 3.", "$57 = 3 \\cdot 19$", "Es compuesto."], "No basta con que sea impar: hay que probar con el 3, el 5, el 7…"],
 ["Descompón 60 en factores primos.", ["$60 = 2 \\cdot 30$", "$30 = 2 \\cdot 15$", "$60 = 2^2 \\cdot 15$"], 3, ["$15 = 3 \\cdot 5$", "$60 = 2^2 \\cdot 3 \\cdot 5$"], "El 15 no es primo: hay que seguir dividiendo hasta llegar al 1."],
 ["Descompón 72 en factores primos.", ["$72 = 2 \\cdot 2 \\cdot 2 \\cdot 3 \\cdot 3$", "$72 = 2^3 + 3^2$"], 2, ["$72 = 2^3 \\cdot 3^2$"], "Factorizar es escribir un producto. $2^3 + 3^2$ es 17."]]},
/* 3. MCD y mcm */
{e: [
 ["Descompón 20 en factores primos", "$2^2 \\cdot 5$"],
 ["Escribe los divisores de 10", "1, 2, 5 y 10"],
 ["Escribe los cuatro primeros múltiplos de 8", "8, 16, 24 y 32"],
 ["Calcula $2^3 \\cdot 3$", "$24$"]],
m: [
 ["Halla el MCD de 16 y 40.", ["$16 = 2^4$", "$40 = 2^3 \\cdot 5$", "$\\text{MCD} = 2^4 \\cdot 5 = 80$"], 3, ["$\\text{MCD} = 2^3 = 8$"], "Ese es el mcm. El MCD es un divisor de los dos: no puede pasar de 16."],
 ["Halla el mcm de 12 y 15.", ["$12 = 2^2 \\cdot 3$", "$15 = 3 \\cdot 5$", "$\\text{mcm} = 2^2 \\cdot 5 = 20$"], 3, ["$\\text{mcm} = 2^2 \\cdot 3 \\cdot 5 = 60$"], "Falta el 3. Se cogen todos los factores; 20 no es múltiplo de 12 ni de 15."],
 ["Halla el MCD de 9 y 14.", ["$9 = 3^2$", "$14 = 2 \\cdot 7$", "No hay factores comunes: el MCD es 0."], 3, ["No hay factores comunes: el MCD es 1."], "El 1 divide a todos los números: siempre es divisor común."]]},
/* 4. Problemas de MCD y mcm */
{e: [
 ["Halla el MCD de 8 y 12", "4"],
 ["Halla el mcm de 8 y 12", "24"],
 ["Halla el mcm de 5 y 20", "20"],
 ["¿Cuántos minutos son 2 horas?", "120"]],
m: [
 ["Una luz se enciende cada 10 segundos y otra cada 15. Acaban de encenderse juntas. ¿Cuándo vuelven a coincidir?", ["El MCD de 10 y 15 es 5.", "A los 5 segundos."], 1, ["El mcm de 10 y 15 es 30.", "A los 30 segundos."], "Coincidir es un múltiplo común. A los 5 segundos no se enciende ninguna."],
 ["Corto una cinta de 30 cm y otra de 45 cm en trozos iguales, lo más largos posible y sin que sobre nada. ¿Cuántos trozos salen?", ["El MCD de 30 y 45 es 15.", "Salen 15 trozos."], 2, ["$30 : 15 = 2$", "$45 : 15 = 3$", "Salen 5 trozos de 15 cm."], "15 es lo que mide cada trozo. Para saber cuántos salen, divido."]]}
];
