/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Longitudes y áreas */
{e: [
 ["Calcula $\\sqrt{3^2 + 4^2 + 12^2}$", "$\\sqrt{169} = 13$"],
 ["Un hexágono regular tiene 24 cm de perímetro y 3,46 cm de apotema. Halla el área.", "$\\dfrac{24 \\cdot 3,46}{2} = 41,52$ cm²"],
 ["¿Cuánto mide una circunferencia de 4 cm de radio?", "$8\\pi \\approx 25,13$ cm"],
 ["¿Cuántas caras tiene un prisma hexagonal?", "8: 6 laterales y 2 bases"]],
m: [
 ["Halla el área total de un cono de 5 cm de radio y 12 cm de altura.", ["$A_T = \\pi \\cdot 5 \\cdot 12 + \\pi \\cdot 5^2 = 85\\pi$"], 1, ["$g = \\sqrt{5^2 + 12^2} = 13$", "$A_T = \\pi \\cdot 5 \\cdot 13 + \\pi \\cdot 5^2 = 90\\pi$"], "En el área lateral va la generatriz, no la altura."],
 ["Halla el área de una esfera de 10 cm de diámetro.", ["$A = 4\\pi \\cdot 10^2 = 400\\pi$"], 1, ["$A = 4\\pi \\cdot 5^2 = 100\\pi \\approx 314,16 \\text{ cm}^2$"], "En la fórmula va el radio: 5 cm."]]},
/* 2. Volúmenes */
{e: [
 ["¿Cuántos litros son 3 500 cm³?", "3,5 litros"],
 ["Resuelve $36h = 180$", "$h = 5$"],
 ["Calcula $\\sqrt[3]{64}$", "$4$"],
 ["¿Qué área tiene la base de un cilindro de 2 cm de radio?", "$4\\pi \\approx 12,57$ cm²"]],
m: [
 ["Halla el volumen de un cono de 3 cm de radio y 5 cm de generatriz.", ["$V = \\dfrac{\\pi \\cdot 3^2 \\cdot 5}{3} = 15\\pi$"], 1, ["$h = \\sqrt{5^2 - 3^2} = 4$", "$V = \\dfrac{\\pi \\cdot 3^2 \\cdot 4}{3} = 12\\pi \\approx 37,70 \\text{ cm}^3$"], "En el volumen va la altura, no la generatriz."],
 ["Un cubo tiene 216 cm³ de volumen. ¿Cuánto mide la arista?", ["$a = 216 : 3 = 72$"], 1, ["$a = \\sqrt[3]{216} = 6 \\text{ cm}$"], "$a^3$ no es $3a$. Compruebo: $6^3 = 216$."]]},
/* 3. Cuerpos semejantes y la esfera terrestre */
{e: [
 ["Si los lados se multiplican por 3, ¿por cuánto se multiplica el área?", "Por 9"],
 ["Calcula $\\sqrt[3]{\\dfrac{125}{27}}$", "$\\dfrac{5}{3}$"],
 ["¿Cuántos grados gira la Tierra en una hora?", "$360 : 24 = 15$ grados"],
 ["¿Cuánto mide el arco de 90° en una circunferencia de 4 m de radio?", "$2\\pi \\approx 6,28$ m"]],
m: [
 ["Una botella mide el doble de alto que otra semejante de 500 mL. ¿Cuánto contiene?", ["$500 \\cdot 2 = 1\\,000 \\text{ mL}$"], 1, ["$500 \\cdot 2^3 = 4\\,000 \\text{ mL}$"], "Crece a lo alto, a lo ancho y a lo largo: el volumen se multiplica por $k^3$."],
 ["Dos ciudades del mismo meridiano están a 40° N y a 10° S. ¿Cuántos grados las separan?", ["$40 - 10 = 30$"], 1, ["$40 + 10 = 50$"], "Están a distinto lado del ecuador."]]}
];
