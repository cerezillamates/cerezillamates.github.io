/* Para empezar y ¿dónde está el error? */
window.SESION = [
{e: [
 ["¿Cuánto vale $\\operatorname{sen} 30°$?", "$\\dfrac{1}{2}$"],
 ["¿Cuántos radianes son 180°?", "$\\pi$"],
 ["¿En qué cuadrante está un ángulo de 250°?", "En el tercero"],
 ["Calcula $1 - \\left(\\dfrac{4}{5}\\right)^2$", "$\\dfrac{9}{25}$"]],
m: [
 ["$\\operatorname{sen} \\alpha = 0,6$ y $\\alpha$ está en el segundo cuadrante. Halla $\\cos \\alpha$.", ["$\\cos^2 \\alpha = 1 - 0,36 = 0,64$", "$\\cos \\alpha = 0,8$"], 2, ["$\\cos \\alpha = -0,8$"], "En el segundo cuadrante el coseno es negativo."],
 ["Calcula $\\cos(-60°)$.", ["Saco el signo menos: $-\\cos 60°$", "$-\\dfrac{1}{2}$"], 1, ["$\\cos(-60°) = \\cos 60°$", "$\\dfrac{1}{2}$"], "60° y −60° tienen el mismo coseno: lo que cambia es el seno."]]},
{e: [
 ["¿Cuánto vale $\\cos 30°$?", "$\\dfrac{\\sqrt{3}}{2}$"],
 ["Desarrolla $(a + b)^2$", "$a^2 + 2ab + b^2$"],
 ["¿Cuánto vale $\\operatorname{sen}^2 x + \\cos^2 x$?", "$1$"],
 ["Calcula $\\dfrac{3}{5} \\cdot \\dfrac{4}{5}$", "$\\dfrac{12}{25}$"]],
m: [
 ["Calcula $\\operatorname{sen}(60° + 30°)$.", ["$\\operatorname{sen} 60° + \\operatorname{sen} 30°$", "$\\dfrac{\\sqrt{3}}{2} + \\dfrac{1}{2} \\approx 1,37$"], 1, ["$\\operatorname{sen} 60° \\cos 30° + \\cos 60° \\operatorname{sen} 30°$", "$\\dfrac{3}{4} + \\dfrac{1}{4} = 1$"], "El seno de una suma no es la suma de los senos. Además, nunca puede pasar de 1."],
 ["$\\alpha$ es agudo y $\\operatorname{sen} \\alpha = 0,8$. Halla $\\cos 2\\alpha$.", ["$\\cos \\alpha = 0,6$", "$\\cos 2\\alpha = 2 \\cdot 0,6 = 1,2$"], 2, ["$\\cos 2\\alpha = 0,6^2 - 0,8^2 = -0,28$"], "El coseno del doble no es el doble del coseno."]]},
{e: [
 ["¿Qué ángulo agudo tiene el seno igual a $\\dfrac{\\sqrt{2}}{2}$?", "$45°$"],
 ["Resuelve $2t^2 - t = 0$", "$t = 0$ y $t = \\dfrac{1}{2}$"],
 ["¿En qué cuadrantes es negativo el coseno?", "En el segundo y en el tercero"],
 ["Divide entre 2: $60° + 360°k$", "$30° + 180°k$"]],
m: [
 ["Resuelve $\\operatorname{sen} 2x = 1$.", ["$2x = 90° + 360°k$", "$x = 45° + 360°k$"], 2, ["$x = 45° + 180°k$"], "Las vueltas también se dividen entre 2."],
 ["Resuelve $\\operatorname{sen} x \\cos x = \\operatorname{sen} x$.", ["Divido entre $\\operatorname{sen} x$: $\\cos x = 1$", "$x = 360°k$"], 1, ["$\\operatorname{sen} x(\\cos x - 1) = 0$", "$x = 180°k$"], "Al dividir entre $\\operatorname{sen} x$ se pierden las soluciones con $\\operatorname{sen} x = 0$."]]},
{e: [
 ["¿Cuánto suman los ángulos de un triángulo?", "$180°$"],
 ["¿Cuánto vale $\\cos 90°$?", "$0$"],
 ["Halla $x$ en $\\dfrac{x}{3} = \\dfrac{8}{6}$", "$x = 4$"],
 ["¿Cuánto vale $\\operatorname{sen} 150°$?", "$\\dfrac{1}{2}$"]],
m: [
 ["Dos lados miden 5 y 8 y forman 60°. Halla el tercero.", ["$a^2 = 25 + 64 - 2 \\cdot 5 \\cdot 8 \\cdot \\cos 60°$", "$a^2 = 9 \\cdot \\cos 60° = 4,5$"], 2, ["$a^2 = 89 - 40 = 49$", "$a = 7$"], "Primero se multiplica y después se resta: $89 - 80 \\cdot 0,5$."],
 ["$a = 5$, $b = 9$ y $A = 30°$. Halla $B$.", ["$\\operatorname{sen} B = \\dfrac{9 \\cdot \\operatorname{sen} 30°}{5} = 0,9$", "$B \\approx 64,16°$ y no hay más"], 2, ["$B \\approx 64,16°$ o $B \\approx 115,84°$"], "El seno tiene dos ángulos entre 0° y 180°, y aquí caben los dos."]]}
];
