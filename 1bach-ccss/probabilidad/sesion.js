/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Sucesos y combinatoria */
{e: [
 ["Calcula $\\dbinom{6}{2}$", "$15$"],
 ["Calcula $0,6 + 0,5 - 0,8$", "$0,3$"],
 ["¿De cuántas formas se pueden ordenar 4 libros?", "24"],
 ["¿Qué es lo contrario de «ninguno»?", "Al menos uno"]],
m: [
 ["$P(A) = 0,6$ y $P(A \\cap B) = 0,2$. Halla la probabilidad de que ocurra solo $A$.", ["Es $P(A)$.", "$0,6$"], 1, ["Es $P(A) - P(A \\cap B)$.", "$0,4$"], "En $0,6$ también están los casos en que ocurren los dos."],
 ["$P(A \\cup B) = 0,9$ y $P(A \\cap B) = 0,3$. Halla la probabilidad de que no ocurran los dos a la vez.", ["$1 - 0,9$", "$0,1$"], 1, ["$1 - 0,3$", "$0,7$"], "$0,1$ es que no ocurra ninguno. Aquí sí puede ocurrir uno de los dos."],
 ["De 8 personas se eligen 2 al azar. ¿Cuántos casos posibles hay?", ["$8 \\cdot 2$", "$16$"], 1, ["$\\dbinom{8}{2} = \\dfrac{8 \\cdot 7}{2}$", "$28$"], "La primera sale de 8, la segunda de 7, y el orden no importa."]]},
/* 2. Probabilidad condicionada */
{e: [
 ["Calcula $0,12 : 0,4$", "$0,3$"],
 ["Calcula $\\dfrac{6}{10} \\cdot \\dfrac{5}{9}$", "$\\dfrac{1}{3}$"],
 ["$A$ y $B$ son independientes. ¿Cuánto vale $P(A \\cap B)$?", "$P(A) \\cdot P(B)$"],
 ["De 200 estudiantes, 120 son chicas. ¿Cuántos son chicos?", "80"]],
m: [
 ["$P(B) = 0,5$ y $P(A/B) = 0,4$. Halla $P(A \\cap B)$.", ["$0,4 : 0,5$", "$0,8$"], 1, ["$0,5 \\cdot 0,4$", "$0,2$"], "Que ocurran los dos no puede ser más probable que $B$ solo."],
 ["En un club, el 60 % son mujeres, y el 30 % de los socios son mujeres que hacen yoga. Se elige una mujer. ¿Qué probabilidad hay de que haga yoga?", ["Lo dice el enunciado.", "$0,3$"], 1, ["$0,3 : 0,6$", "$0,5$"], "El 30 % es de todos los socios, no de las mujeres."],
 ["$P(A/B) = 0,3$. ¿Qué otra probabilidad se sabe?", ["Con lo contrario suma 1.", "$P(A/\\overline{B}) = 0,7$"], 2, ["$P(\\overline{A}/B) = 0,7$"], "Lo contrario es de $A$. Lo que ya ha ocurrido, $B$, no cambia."]]},
/* 3. Probabilidad total y Bayes */
{e: [
 ["Calcula $0,3 \\cdot 0,1 + 0,7 \\cdot 0,2$", "$0,17$"],
 ["¿Cuánto suman las ramas que salen de un mismo punto?", "1"],
 ["Calcula $0,03 : 0,07$ con dos decimales", "$0,43$"],
 ["El 35 % de los viajeros usa la línea 2 y el resto, la 1. ¿Cuántos usan la 1?", "El 65 %"]],
m: [
 ["El 60 % de las piezas son de la máquina A, con un 5 % de defectos. El resto son de la B, con un 10 %. ¿Qué probabilidad hay de que una pieza sea defectuosa?", ["$0,05 + 0,10$", "$0,15$"], 1, ["$0,6 \\cdot 0,05 + 0,4 \\cdot 0,10$", "$0,07$"], "Cada tanto por ciento de defectos es solo de su máquina."],
 ["$P(A) = 0,6$, $P(D/A) = 0,05$ y $P(D) = 0,07$. Una pieza es defectuosa. ¿Qué probabilidad hay de que sea de la A?", ["$0,6 \\cdot 0,05 = 0,03$", "La probabilidad es $0,03$."], 2, ["$0,03 : 0,07 \\approx 0,43$"], "Ya se sabe que es defectuosa: falta dividir entre $P(D)$."]]}
];
