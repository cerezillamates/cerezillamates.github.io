/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Operaciones con fracciones */
{e: [
 ["Halla el mcm de 6 y 8", "24"],
 ["Simplifica $\\dfrac{18}{24}$", "$\\dfrac{3}{4}$"],
 ["Calcula $-7 + 12 - 9$", "$-4$"],
 ["¿Cuál es mayor, $\\dfrac{2}{3}$ o $\\dfrac{3}{5}$?", "$\\dfrac{2}{3}$, porque $\\dfrac{10}{15} > \\dfrac{9}{15}$"]],
m: [
 ["Calcula $\\dfrac{1}{2} + \\dfrac{1}{3}$", ["$\\dfrac{1}{2} + \\dfrac{1}{3} = \\dfrac{2}{5}$"], 1, ["$\\dfrac{3}{6} + \\dfrac{2}{6} = \\dfrac{5}{6}$"], "Los denominadores no se suman. Y no puede salir $\\dfrac{2}{5}$, que es menor que $\\dfrac{1}{2}$."],
 ["Calcula $\\dfrac{3}{4} : \\dfrac{1}{2}$", ["$\\dfrac{3 \\cdot 1}{4 \\cdot 2}$", "$\\dfrac{3}{8}$"], 1, ["$\\dfrac{3 \\cdot 2}{4 \\cdot 1}$", "$\\dfrac{6}{4} = \\dfrac{3}{2}$"], "Se divide en cruz."]]},
/* 2. Operaciones combinadas */
{e: [
 ["Calcula $\\dfrac{2}{3} \\cdot \\dfrac{9}{4}$", "$\\dfrac{18}{12} = \\dfrac{3}{2}$"],
 ["Calcula $\\dfrac{1}{4} - \\dfrac{5}{6}$", "$\\dfrac{3 - 10}{12} = -\\dfrac{7}{12}$"],
 ["Calcula $10 - 2 \\cdot 3$", "$10 - 6 = 4$"],
 ["Calcula $5 - (2 - 9)$", "$5 + 7 = 12$"]],
m: [
 ["Calcula $2 + 3 \\cdot \\dfrac{1}{4}$", ["$5 \\cdot \\dfrac{1}{4}$", "$\\dfrac{5}{4}$"], 1, ["$2 + \\dfrac{3}{4}$", "$\\dfrac{8}{4} + \\dfrac{3}{4} = \\dfrac{11}{4}$"], "Primero la multiplicación y después la suma."],
 ["Calcula $1 - \\left(\\dfrac{1}{2} - \\dfrac{1}{3}\\right)$", ["$1 - \\dfrac{1}{2} - \\dfrac{1}{3}$", "$\\dfrac{6 - 3 - 2}{6} = \\dfrac{1}{6}$"], 1, ["$1 - \\dfrac{1}{2} + \\dfrac{1}{3}$", "$\\dfrac{6 - 3 + 2}{6} = \\dfrac{5}{6}$"], "El menos cambia los dos signos de dentro del paréntesis."]]},
/* 3. Problemas: la parte y el total */
{e: [
 ["Halla $\\dfrac{2}{5}$ de 60", "$60 : 5 \\cdot 2 = 24$"],
 ["Calcula $\\dfrac{3}{4} : \\dfrac{3}{8}$", "$\\dfrac{24}{12} = 2$"],
 ["¿Qué fracción de una hora son 45 minutos?", "$\\dfrac{45}{60} = \\dfrac{3}{4}$"],
 ["Calcula $1 - \\dfrac{2}{7}$", "$\\dfrac{5}{7}$"]],
m: [
 ["Los $\\dfrac{2}{3}$ de una clase son 18 alumnos. ¿Cuántos hay en la clase?", ["$18 : 3 = 6$", "$6 \\cdot 2 = 12$", "Hay 12 alumnos."], 1, ["$18 : 2 = 9$", "$9 \\cdot 3 = 27$", "Hay 27 alumnos."], "18 es la parte, dos tercios. En la clase tiene que haber más de 18."],
 ["¿Cuántos vasos de $\\dfrac{1}{5}$ de litro se llenan con 2 litros?", ["$2 \\cdot \\dfrac{1}{5} = \\dfrac{2}{5}$", "No se llena ni uno."], 1, ["$2 : \\dfrac{1}{5} = 10$", "Se llenan 10 vasos."], "Busco cuántas veces cabe: es una división."]]},
/* 4. Problemas: el resto */
{e: [
 ["Gasto $\\dfrac{4}{9}$ de mi dinero. ¿Qué fracción me queda?", "$\\dfrac{5}{9}$"],
 ["$\\dfrac{3}{5}$ de un número son 21. ¿Qué número es?", "$21 : 3 \\cdot 5 = 35$"],
 ["Halla $\\dfrac{1}{2}$ de $\\dfrac{2}{3}$", "$\\dfrac{2}{6} = \\dfrac{1}{3}$"],
 ["Calcula $\\dfrac{1}{4} + \\dfrac{1}{6}$", "$\\dfrac{3 + 2}{12} = \\dfrac{5}{12}$"]],
m: [
 ["He leído $\\dfrac{2}{5}$ de un libro y me quedan 90 páginas. ¿Cuántas tiene?", ["$90 : 2 = 45$", "$45 \\cdot 5 = 225$", "Tiene 225 páginas."], 1, ["$1 - \\dfrac{2}{5} = \\dfrac{3}{5}$", "$90 : 3 = 30$", "$30 \\cdot 5 = 150$", "Tiene 150 páginas."], "90 son las que quedan, $\\dfrac{3}{5}$, no las que he leído."],
 ["Gasto $\\dfrac{1}{2}$ de mi dinero y después $\\dfrac{1}{3}$ de lo que me queda. ¿Qué fracción he gastado?", ["$\\dfrac{1}{2} + \\dfrac{1}{3} = \\dfrac{5}{6}$"], 1, ["$\\dfrac{1}{3} \\cdot \\dfrac{1}{2} = \\dfrac{1}{6}$", "$\\dfrac{1}{2} + \\dfrac{1}{6} = \\dfrac{4}{6} = \\dfrac{2}{3}$"], "El tercio es de lo que queda, no del total: se multiplica."]]}
];
