/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Poliedros y cuerpos redondos */
{e: [
 ["¿Cuántas caras y cuántos vértices tiene un cubo?", "6 caras y 8 vértices"],
 ["¿Cómo se llama el polígono de 5 lados?", "Pentágono"],
 ["Halla la hipotenusa si los catetos miden 5 y 12.", "13"],
 ["¿Cuánto mide el radio de un círculo de 14 cm de diámetro?", "7 cm"]],
m: [
 ["La base de un prisma es un pentágono. ¿Cuántas caras tiene el prisma?", ["Tantas como lados la base: 5."], 1, ["5 laterales y 2 bases: 7."], "Las bases también son caras."],
 ["Un cono tiene 3 cm de radio y 4 cm de altura. ¿Cuánto mide la generatriz?", ["$g = 3 + 4 = 7$"], 1, ["$g^2 = 3^2 + 4^2 = 25$", "$g = 5 \\text{ cm}$"], "Radio, altura y generatriz forman un triángulo rectángulo."]]},
/* 2. Áreas de prismas y cilindros */
{e: [
 ["¿Cuál es el perímetro de un rectángulo de 8 por 5 cm?", "26 cm"],
 ["¿Cuánto mide una circunferencia de 3 cm de radio?", "$6\\pi \\approx 18,85$ cm"],
 ["¿Qué área tiene un círculo de 3 cm de radio?", "$9\\pi \\approx 28,27$ cm²"],
 ["¿Cuántas bases tiene un cilindro?", "Dos"]],
m: [
 ["Halla el área total de un cubo de 5 cm de arista.", ["$4 \\cdot 5^2 = 100 \\text{ cm}^2$"], 1, ["$6 \\cdot 5^2 = 150 \\text{ cm}^2$"], "Son 6 caras: 4 laterales y 2 bases."],
 ["Halla el área total de un cilindro de 2 cm de radio y 5 cm de altura.", ["$A_L = 2\\pi \\cdot 2 \\cdot 5 = 20\\pi$", "$A_T = 20\\pi + \\pi \\cdot 2^2 = 24\\pi$"], 2, ["$A_T = 20\\pi + 2 \\cdot \\pi \\cdot 2^2$", "$A_T = 28\\pi \\approx 87,96 \\text{ cm}^2$"], "Hay dos tapas."]]},
/* 3. Áreas de pirámides, conos y esferas */
{e: [
 ["¿Qué área tiene un triángulo de base 6 y altura 5?", "$\\dfrac{6 \\cdot 5}{2} = 15$"],
 ["Halla un cateto si la hipotenusa mide 13 y el otro cateto, 5.", "12"],
 ["¿Cuál es el área total de un cubo de 2 cm de arista?", "$6 \\cdot 4 = 24$ cm²"],
 ["¿Qué forma tienen las caras laterales de una pirámide?", "Son triángulos"]],
m: [
 ["Un cono tiene 6 cm de radio y 8 cm de altura. Halla el área lateral.", ["$A_L = \\pi \\cdot 6 \\cdot 8 = 48\\pi$"], 1, ["$g = \\sqrt{6^2 + 8^2} = 10$", "$A_L = \\pi \\cdot 6 \\cdot 10 = 60\\pi \\approx 188,50 \\text{ cm}^2$"], "En el área va la generatriz, no la altura."],
 ["Una pirámide de base cuadrada tiene 10 cm de lado y 12 cm de altura. Halla la apotema.", ["$a^2 = 12^2 + 10^2 = 244$", "$a \\approx 15,62$"], 1, ["$a^2 = 12^2 + 5^2 = 169$", "$a = 13 \\text{ cm}$"], "El cateto de la base es medio lado: 5 cm."]]},
/* 4. Volúmenes */
{e: [
 ["¿Cuántos litros caben en 1 m³?", "1 000 litros"],
 ["Calcula $5^3$", "$125$"],
 ["¿Qué área tiene un círculo de 10 cm de radio?", "$100\\pi \\approx 314,16$ cm²"],
 ["¿Cuántos cm² son 1 m²?", "10 000 cm²"]],
m: [
 ["Halla el volumen de un cono de 3 cm de radio y 10 cm de altura.", ["$V = \\pi \\cdot 3^2 \\cdot 10 = 90\\pi$"], 1, ["$V = \\dfrac{\\pi \\cdot 3^2 \\cdot 10}{3}$", "$V = 30\\pi \\approx 94,25 \\text{ cm}^3$"], "$90\\pi$ es el cilindro. El cono es la tercera parte."],
 ["¿Cuántos centímetros cúbicos son 2 m³?", ["$2 \\cdot 100 = 200$"], 1, ["$2 \\cdot 1\\,000 \\cdot 1\\,000$", "2 000 000 cm³"], "De m³ a cm³ hay dos pasos de 1 000."]]}
];
