/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Perímetro y unidades de superficie */
{e: [
 ["Calcula $2 \\cdot (7 + 4)$", "$22$"],
 ["Pasa 3 m a centímetros", "300 cm"],
 ["Calcula $2,5 \\cdot 10\\,000$", "$25\\,000$"],
 ["¿Cómo son los lados de un rectángulo?", "Iguales dos a dos"]],
m: [
 ["Halla el área de un rectángulo de 6 cm por 4 cm.", ["$6 + 4 + 6 + 4 = 20$", "20 cm²"], 1, ["$6 \\cdot 4 = 24$", "24 cm²"], "Sumar los lados da el borde, que es el perímetro."],
 ["Pasa 5 m² a cm².", ["De m² a cm² hay dos pasos.", "$5 \\cdot 100 = 500$ cm²"], 2, ["$5 \\cdot 10\\,000 = 50\\,000$ cm²"], "En superficie, cada paso es por 100, y $100 \\cdot 100 = 10\\,000$."],
 ["El perímetro de un cuadrado mide 36 cm. Halla su área.", ["$36 : 4 = 9$", "$9 \\cdot 4 = 36$ cm²"], 2, ["$9 \\cdot 9 = 81$ cm²"], "El área es lado por lado. Por 4 vuelve a salir el perímetro."]]},
/* 2. Áreas de polígonos */
{e: [
 ["Halla el área de un rectángulo de 8 cm por 5 cm", "40 cm²"],
 ["Halla el perímetro de un hexágono regular de 4 cm de lado", "24 cm"],
 ["Calcula $\\dfrac{12 \\cdot 7}{2}$", "$42$"],
 ["Pasa 2 dm² a cm²", "200 cm²"]],
m: [
 ["Halla el área de un triángulo de 10 cm de base y 6 cm de altura.", ["$10 \\cdot 6$", "$60 \\text{ cm}^2$"], 1, ["$\\dfrac{10 \\cdot 6}{2} = 30 \\text{ cm}^2$"], "60 cm² es el rectángulo entero. El triángulo es la mitad."],
 ["Un romboide tiene 9 cm de base, 5 cm de lado y 4 cm de altura. Halla su área.", ["$9 \\cdot 5 = 45$", "45 cm²"], 1, ["$9 \\cdot 4 = 36$", "36 cm²"], "Es base por altura. El lado está inclinado: no es la altura."],
 ["Halla el área de un trapecio con bases de 8 y 4 cm y 5 cm de altura.", ["$\\dfrac{8 + 4 \\cdot 5}{2} = \\dfrac{28}{2}$", "$14 \\text{ cm}^2$"], 1, ["$\\dfrac{(8 + 4) \\cdot 5}{2} = \\dfrac{60}{2}$", "$30 \\text{ cm}^2$"], "Primero se suman las bases: hace falta el paréntesis."]]},
/* 3. Circunferencia, círculo y figuras compuestas */
{e: [
 ["Calcula $7^2$", "$49$"],
 ["Halla el área de un triángulo de 6 cm de base y 4 cm de altura", "12 cm²"],
 ["El diámetro mide 18 cm. ¿Cuánto mide el radio?", "9 cm"],
 ["Redondea $3,14159$ a las centésimas", "$3,14$"]],
m: [
 ["Halla el área de un círculo de 4 cm de radio.", ["$\\pi \\cdot 4^2$", "$\\pi \\cdot 8 \\approx 25,13$", "25,13 cm²"], 2, ["$\\pi \\cdot 16 \\approx 50,27$", "50,27 cm²"], "$4^2$ es $4 \\cdot 4$, no $4 \\cdot 2$."],
 ["Halla el área de un círculo de 10 cm de diámetro.", ["$\\pi \\cdot 10^2 \\approx 314,16$", "314,16 cm²"], 1, ["$\\pi \\cdot 5^2 \\approx 78,54$", "78,54 cm²"], "En la fórmula va el radio, que es la mitad del diámetro."],
 ["Halla la longitud de una circunferencia de 6 cm de radio.", ["$\\pi \\cdot 6 \\approx 18,85$", "18,85 cm"], 1, ["$2 \\cdot \\pi \\cdot 6 \\approx 37,70$", "37,70 cm"], "Es $\\pi$ por el diámetro, que mide 12 cm."]]}
];
