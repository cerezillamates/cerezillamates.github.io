/* Para empezar y ¿dónde está el error? */
window.SESION = [
{e: [
 ["Calcula $(x + 3)(x - 3)$", "$x^2 - 9$"],
 ["¿Cuánto vale $i^2$?", "$-1$"],
 ["¿Qué resto da 30 entre 4?", "$2$"],
 ["¿Cuánto vale el discriminante de $x^2 + 2x + 5 = 0$?", "$-16$"]],
m: [
 ["Calcula $(2 + 3i)(1 + 2i)$.", ["$2 + 4i + 3i + 6i^2$", "$2 + 7i + 6 = 8 + 7i$"], 2, ["$2 + 7i - 6 = -4 + 7i$"], "$i^2 = -1$, así que $6i^2 = -6$."],
 ["Calcula $\\dfrac{1}{3 + i}$.", ["Por el conjugado: $\\dfrac{3 - i}{(3 + i)(3 - i)}$", "$\\dfrac{3 - i}{9 - 1} = \\dfrac{3 - i}{8}$"], 2, ["$\\dfrac{3 - i}{9 + 1} = \\dfrac{3 - i}{10}$"], "$-i^2 = +1$: abajo queda una suma de cuadrados."]]},
{e: [
 ["¿Cuánto mide la hipotenusa si los catetos miden 3 y 4?", "$5$"],
 ["¿Cuánto vale $\\cos 120°$?", "$-\\dfrac{1}{2}$"],
 ["Quita vueltas: $800°$", "$80°$"],
 ["¿Qué ángulo agudo tiene tangente 1?", "$45°$"]],
m: [
 ["Escribe $-1 - i$ en forma polar.", ["$r = \\sqrt{1 + 1} = \\sqrt{2}$", "$\\operatorname{tg} \\alpha = 1$, así que $\\alpha = 45°$"], 2, ["Está en el tercer cuadrante: $\\alpha = 225°$"], "45° es del primer cuadrante, y el punto $(-1, -1)$ está en el tercero."],
 ["Calcula $(3_{20°})^4$.", ["Módulo: $3 \\cdot 4 = 12$", "Argumento: $20° \\cdot 4 = 80°$"], 1, ["Módulo: $3^4 = 81$"], "El módulo se eleva; lo que se multiplica es el argumento."]]},
{e: [
 ["¿Cuánto vale $\\sqrt[3]{27}$?", "$3$"],
 ["Calcula $360° : 5$", "$72°$"],
 ["Escribe $-4$ en forma polar", "$4_{180°}$"],
 ["¿Cuánto vale $\\operatorname{sen} 210°$?", "$-\\dfrac{1}{2}$"]],
m: [
 ["Halla las raíces cúbicas de $8_{60°}$.", ["$\\sqrt[3]{8} = 2$ y $60° : 3 = 20°$", "Solo hay una: $2_{20°}$"], 2, ["Hay tres: $2_{20°}$, $2_{140°}$ y $2_{260°}$"], "Una raíz cúbica tiene tres resultados, separados 120°."],
 ["Halla las raíces cuartas de $16_{80°}$.", ["La primera es $2_{20°}$", "Sumo $80°$: $2_{100°}$, $2_{180°}$ y $2_{260°}$"], 2, ["Sumo $90°$: $2_{110°}$, $2_{200°}$ y $2_{290°}$"], "Lo que se suma es 360° entre el índice: $360° : 4 = 90°$."]]}
];
