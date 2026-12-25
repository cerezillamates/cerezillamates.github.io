/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Ángulos y lugares geométricos */
{e: [
 ["¿Cuánto suman los ángulos de un triángulo?", "180°"],
 ["¿Cuánto mide el suplementario de 65°?", "115°"],
 ["Calcula $360 : 8$", "$45$"],
 ["¿Cómo se llama el polígono de 7 lados?", "Heptágono"]],
m: [
 ["¿Cuánto suman los ángulos de un pentágono?", ["$5 \\cdot 180° = 900°$"], 1, ["$(5 - 2) \\cdot 180° = 540°$"], "Desde un vértice salen 3 triángulos, no 5."],
 ["Un ángulo inscrito y uno central abarcan el mismo arco. El central mide 80°. ¿Cuánto mide el inscrito?", ["Mide 80°."], 1, ["Mide 40°."], "El inscrito mide la mitad que el central."]]},
/* 2. Tales y semejanza */
{e: [
 ["Halla $x$ en $\\dfrac{3}{6} = \\dfrac{4}{x}$", "$3x = 24$, así que $x = 8$"],
 ["¿Cuántos cm² son 1 m²?", "10 000 cm²"],
 ["Los lados de un triángulo miden 4, 6 y 8. ¿Cuánto miden con razón 1,5?", "6, 9 y 12"],
 ["Calcula $\\sqrt{\\dfrac{25}{9}}$", "$\\dfrac{5}{3}$"]],
m: [
 ["Dos polígonos semejantes tienen 9 cm² y 36 cm² de área. ¿Cuál es la razón de semejanza?", ["$k = \\dfrac{36}{9} = 4$"], 1, ["$k^2 = \\dfrac{36}{9} = 4$", "$k = 2$"], "La razón de las áreas es $k^2$."],
 ["A escala 1 : 100, una habitación ocupa 20 cm² en el plano. ¿Qué área tiene de verdad?", ["$20 \\cdot 100 = 2\\,000 \\text{ cm}^2$"], 1, ["$20 \\cdot 100^2 = 200\\,000 \\text{ cm}^2$", "Son 20 m²."], "El área se multiplica por el cuadrado de la razón."]]},
/* 3. Pitágoras y áreas de polígonos */
{e: [
 ["Halla la hipotenusa si los catetos miden 9 y 12.", "15"],
 ["¿Qué área tiene un trapecio de bases 10 y 6 y altura 4?", "$\\dfrac{(10 + 6) \\cdot 4}{2} = 32$"],
 ["Saca factores de $\\sqrt{12}$", "$2\\sqrt{3}$"],
 ["¿Cuál es el perímetro de un hexágono regular de 5 cm de lado?", "30 cm"]],
m: [
 ["Halla el área de un hexágono regular de 4 cm de lado.", ["La apotema mide 4 cm, como el lado.", "$A = \\dfrac{24 \\cdot 4}{2} = 48$"], 1, ["$a_p = \\sqrt{4^2 - 2^2} = \\sqrt{12}$", "$A = \\dfrac{24 \\cdot \\sqrt{12}}{2} \\approx 41,57 \\text{ cm}^2$"], "El que mide como el lado es el radio."],
 ["Un trapecio isósceles tiene bases de 20 y 8 cm y los otros lados, de 10 cm. Halla la altura.", ["$h^2 = 10^2 - 12^2 = -44$"], 1, ["$(20 - 8) : 2 = 6$", "$h^2 = 10^2 - 6^2 = 64$", "$h = 8 \\text{ cm}$"], "Lo que se diferencian las bases se reparte a los dos lados."]]},
/* 4. Figuras circulares */
{e: [
 ["¿Qué área tiene un círculo de 5 cm de radio?", "$25\\pi \\approx 78,54$ cm²"],
 ["¿Qué parte de la circunferencia son 90°?", "La cuarta parte"],
 ["Calcula $5^2 - 3^2$", "$25 - 9 = 16$"],
 ["¿Cuánto mide la diagonal de un cuadrado de 1 cm de lado?", "$\\sqrt{2} \\approx 1,41$ cm"]],
m: [
 ["Halla el área de una corona circular de radios 5 y 3 cm.", ["$A = \\pi \\cdot (5 - 3)^2 = 4\\pi$"], 1, ["$A = \\pi \\cdot (5^2 - 3^2)$", "$A = 16\\pi \\approx 50,27 \\text{ cm}^2$"], "Se restan las áreas, no los radios."],
 ["Halla la longitud del arco de 60° en una circunferencia de 9 cm de radio.", ["$L = \\dfrac{\\pi \\cdot 9^2 \\cdot 60}{360} = 13,5\\pi$"], 1, ["$L = \\dfrac{2\\pi \\cdot 9 \\cdot 60}{360}$", "$L = 3\\pi \\approx 9,42 \\text{ cm}$"], "Con $\\pi r^2$ sale el área del sector."]]}
];
