/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Combinatoria */
{e: [
 ["Calcula $5!$", "$120$"],
 ["Calcula $\\dfrac{8 \\cdot 7}{2}$", "$28$"],
 ["Con 3 camisetas y 4 pantalones, ¿de cuántas formas me puedo vestir?", "12"],
 ["Calcula $\\dfrac{6!}{4!}$", "$30$"]],
m: [
 ["¿Cuántos grupos de 3 personas se pueden hacer con 10?", ["Importa el orden: $10 \\cdot 9 \\cdot 8$.", "$720$"], 1, ["No importa el orden: $\\dbinom{10}{3} = \\dfrac{10 \\cdot 9 \\cdot 8}{3 \\cdot 2 \\cdot 1}$.", "$120$"], "Ana, Luis y Eva son el mismo grupo en cualquier orden."],
 ["¿Cuántas claves de 4 cifras hay, si las cifras se pueden repetir?", ["$10 \\cdot 9 \\cdot 8 \\cdot 7$", "$5040$"], 1, ["$10 \\cdot 10 \\cdot 10 \\cdot 10$", "$10\\,000$"], "Se pueden repetir: en cada sitio vuelve a haber 10 cifras."],
 ["¿Cuántos grupos de 2 chicas y 1 chico salen de 5 chicas y 4 chicos?", ["$10 + 4$", "$14$"], 1, ["$10 \\cdot 4$", "$40$"], "Hay 10 parejas de chicas y cada una va con cualquiera de los 4 chicos."]]},
/* 2. Probabilidad de un suceso */
{e: [
 ["¿Cuántos resultados hay al lanzar dos dados?", "36"],
 ["Calcula $0,5 + 0,4 - 0,2$", "$0,7$"],
 ["¿Cuántas figuras hay en una baraja de 40?", "12"],
 ["Simplifica $\\dfrac{6}{36}$", "$\\dfrac{1}{6}$"]],
m: [
 ["Se lanzan dos dados. ¿Qué probabilidad hay de que sumen 12?", ["Las sumas van de 2 a 12: hay 11 casos.", "$P = \\dfrac{1}{11}$"], 1, ["Hay 36 casos y solo $(6, 6)$ suma 12.", "$P = \\dfrac{1}{36}$"], "Las sumas no son igual de probables: el 7 sale de 6 maneras."],
 ["De una baraja de 40 se saca una carta. ¿Qué probabilidad hay de que sea oro o figura?", ["$\\dfrac{10}{40} + \\dfrac{12}{40} = \\dfrac{22}{40}$"], 1, ["$\\dfrac{10}{40} + \\dfrac{12}{40} - \\dfrac{3}{40} = \\dfrac{19}{40}$"], "Las 3 figuras de oros están contadas dos veces."],
 ["$P(A) = 0,6$, $P(B) = 0,3$ y $P(A \\cap B) = 0,1$. ¿Qué probabilidad hay de que no ocurra ninguno?", ["$0,4 \\cdot 0,7 = 0,28$"], 1, ["$P(A \\cup B) = 0,6 + 0,3 - 0,1 = 0,8$", "$1 - 0,8 = 0,2$"], "Multiplicar solo vale si son independientes, y aquí $0,6 \\cdot 0,3$ no es $0,1$."]]},
/* 3. Experimentos compuestos */
{e: [
 ["Calcula $\\dfrac{4}{10} \\cdot \\dfrac{3}{9}$", "$\\dfrac{2}{15}$"],
 ["Calcula $1 - 0,2^3$", "$0,992$"],
 ["¿Qué es lo contrario de «al menos uno»?", "Ninguno"],
 ["Una urna tiene 5 bolas y saco una sin devolverla. ¿Cuántas quedan?", "4"]],
m: [
 ["De una urna con 5 bolas rojas y 3 azules se sacan dos sin devolver. ¿Qué probabilidad hay de una de cada color?", ["$\\dfrac{5}{8} \\cdot \\dfrac{3}{7}$", "$\\dfrac{15}{56}$"], 1, ["$\\dfrac{5}{8} \\cdot \\dfrac{3}{7} + \\dfrac{3}{8} \\cdot \\dfrac{5}{7}$", "$\\dfrac{30}{56} = \\dfrac{15}{28}$"], "Falta un camino: primero azul y después roja."],
 ["Se lanza una moneda 3 veces. ¿Qué probabilidad hay de sacar al menos una cara?", ["$\\dfrac{1}{2} + \\dfrac{1}{2} + \\dfrac{1}{2}$", "$\\dfrac{3}{2}$"], 1, ["$1 - \\left(\\dfrac{1}{2}\\right)^3$", "$\\dfrac{7}{8}$"], "Una probabilidad nunca pasa de 1. Lo contrario es no sacar ninguna cara."]]},
/* 4. Probabilidad condicionada */
{e: [
 ["Calcula $0,3 : 0,6$", "$0,5$"],
 ["De 40 personas, 25 son mujeres. ¿Cuántos hombres hay?", "15"],
 ["Calcula $0,4 \\cdot 0,5$", "$0,2$"],
 ["¿Qué quiere decir $A \\cap B$?", "Que ocurren los dos a la vez"]],
m: [
 ["En una clase de 50 hay 30 chicas, y 12 de ellas juegan al fútbol. Se elige una chica. ¿Qué probabilidad hay de que juegue?", ["$12 : 50$", "$0,24$"], 1, ["$12 : 30$", "$0,4$"], "Ya sé que es chica: el total son las 30 chicas."],
 ["$P(A) = 0,5$, $P(B) = 0,4$ y $P(A \\cap B) = 0,1$. Halla $P(A/B)$.", ["$0,1 : 0,5$", "$0,2$"], 1, ["$0,1 : 0,4$", "$0,25$"], "Se divide entre la probabilidad de lo que ya ha ocurrido, que es $B$."],
 ["$P(A) = 0,6$, $P(B) = 0,5$ y $P(A \\cap B) = 0,3$. ¿Son independientes?", ["Pueden ocurrir a la vez.", "No son independientes."], 2, ["$0,6 \\cdot 0,5 = 0,3$: son independientes."], "No poder ocurrir a la vez es otra cosa: ser incompatibles."]]}
];
