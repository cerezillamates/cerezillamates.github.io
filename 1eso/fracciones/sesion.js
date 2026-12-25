/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Qué es una fracción */
{e: [
 ["Calcula $24 : 3 \\cdot 2$", "$16$"],
 ["Escribe los divisores de 8", "1, 2, 4 y 8"],
 ["¿Cuánto es la mitad de 50?", "25"],
 ["Calcula $3 \\cdot 5 + 2$", "$17$"]],
m: [
 ["Calcula $\\dfrac{3}{5}$ de 40.", ["$40 : 3 = 13,33\\ldots$", "$13,33 \\cdot 5 \\approx 67$"], 1, ["$40 : 5 = 8$", "$8 \\cdot 3 = 24$"], "Se divide entre el de abajo, que dice las partes. Y $\\dfrac{3}{5}$ de 40 no puede pasar de 40."],
 ["Escribe $\\dfrac{11}{4}$ como un entero más una fracción.", ["$11 : 4$ da 2 y sobran 3.", "$\\dfrac{11}{4} = 3 + \\dfrac{2}{4}$"], 2, ["$\\dfrac{11}{4} = 2 + \\dfrac{3}{4}$"], "El cociente es el entero y el resto, el numerador."],
 ["De 7 fichas, 3 son rojas. ¿Qué fracción son rojas?", ["Hay 3 rojas y 4 que no lo son.", "$\\dfrac{3}{4}$"], 2, ["$\\dfrac{3}{7}$"], "Abajo va el total de fichas, no las que quedan."]]},
/* 2. Fracciones equivalentes */
{e: [
 ["Halla el MCD de 12 y 18", "6"],
 ["Halla el mcm de 4 y 6", "12"],
 ["Una pizza tiene 8 trozos y me como 4. ¿Qué fracción es?", "$\\dfrac{4}{8}$, la mitad"],
 ["Calcula $\\dfrac{1}{4}$ de 20", "5"]],
m: [
 ["Completa $\\dfrac{2}{5} = \\dfrac{\\square}{15}$.", ["Al 5 le sumo 10: al 2 también.", "$\\dfrac{2}{5} = \\dfrac{12}{15}$"], 1, ["El 5 lo multiplico por 3: el 2 también.", "$\\dfrac{2}{5} = \\dfrac{6}{15}$"], "Arriba y abajo se multiplica por lo mismo. Sumando, la fracción cambia."],
 ["¿Cuál es mayor, $\\dfrac{2}{5}$ o $\\dfrac{2}{7}$?", ["Los numeradores son iguales.", "7 es mayor que 5: es mayor $\\dfrac{2}{7}$."], 2, ["Un quinto es mayor que un séptimo: es mayor $\\dfrac{2}{5}$."], "Cuantas más partes hago, más pequeña es cada una."]]},
/* 3. Sumar y restar fracciones */
{e: [
 ["Halla el mcm de 6 y 9", "18"],
 ["Simplifica $\\dfrac{10}{15}$", "$\\dfrac{2}{3}$"],
 ["Completa $\\dfrac{3}{4} = \\dfrac{\\square}{12}$", "$9$"],
 ["¿Cuántos tercios hay en 2 unidades?", "6"]],
m: [
 ["Calcula $\\dfrac{1}{2} + \\dfrac{1}{3}$.", ["$\\dfrac{1 + 1}{2 + 3}$", "$\\dfrac{2}{5}$"], 1, ["$\\dfrac{3}{6} + \\dfrac{2}{6}$", "$\\dfrac{5}{6}$"], "Los denominadores no se suman: primero, los dos en sextos."],
 ["Calcula $\\dfrac{4}{5} - \\dfrac{1}{4}$.", ["El mcm de 5 y 4 es 20.", "$\\dfrac{4}{20} - \\dfrac{1}{20} = \\dfrac{3}{20}$"], 2, ["$\\dfrac{16}{20} - \\dfrac{5}{20} = \\dfrac{11}{20}$"], "Al cambiar el denominador cambia también el numerador."]]},
/* 4. Multiplicar y dividir fracciones */
{e: [
 ["Calcula $\\dfrac{1}{2} + \\dfrac{1}{4}$", "$\\dfrac{3}{4}$"],
 ["Simplifica $\\dfrac{12}{20}$", "$\\dfrac{3}{5}$"],
 ["Calcula $\\dfrac{2}{3}$ de 15", "10"],
 ["¿Cuántas botellas de medio litro salen de 3 litros?", "6"]],
m: [
 ["Calcula $\\dfrac{2}{5} \\cdot \\dfrac{3}{5}$.", ["$\\dfrac{2 \\cdot 3}{5}$", "$\\dfrac{6}{5}$"], 1, ["$\\dfrac{2 \\cdot 3}{5 \\cdot 5}$", "$\\dfrac{6}{25}$"], "Dejar el mismo denominador es para sumar, no para multiplicar."],
 ["Calcula $\\dfrac{3}{4} : \\dfrac{2}{5}$.", ["$\\dfrac{3 \\cdot 2}{4 \\cdot 5}$", "$\\dfrac{6}{20} = \\dfrac{3}{10}$"], 1, ["$\\dfrac{3 \\cdot 5}{4 \\cdot 2}$", "$\\dfrac{15}{8}$"], "Para dividir se multiplica en cruz."]]}
];
