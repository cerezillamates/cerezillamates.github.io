/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Semejanza */
{e: [
 ["Halla $x$ en $\\dfrac{x}{6} = \\dfrac{5}{2}$", "$x = 15$"],
 ["Pasa 3,5 km a centímetros", "$350\\,000$ cm"],
 ["¿Cuánto suman los ángulos de un triángulo?", "$180°$"],
 ["Calcula $4^3$", "$64$"]],
m: [
 ["En un mapa de escala $1 : 50\\,000$, dos pueblos están a 4 cm. ¿Qué distancia hay en la realidad?", ["$4 \\cdot 50\\,000 = 200\\,000$", "$200\\,000$ km"], 2, ["$200\\,000$ cm $= 2$ km"], "Sale en la misma unidad que en el plano: centímetros."],
 ["Un palo de 2 m da 3 m de sombra. A la misma hora, un árbol da 12 m. ¿Cuánto mide el árbol?", ["$\\dfrac{x}{2} = \\dfrac{3}{12}$", "$x = 0,5 \\text{ m}$"], 1, ["$\\dfrac{x}{2} = \\dfrac{12}{3}$", "$x = 8 \\text{ m}$"], "Siempre en el mismo orden: el árbol arriba y el palo abajo."],
 ["Se amplía una foto al triple de largo y de ancho. ¿Cuántas veces es mayor el área?", ["$k = 3$", "El área es 3 veces mayor."], 2, ["El área es $3^2 = 9$ veces mayor."], "Se multiplica por 3 a lo largo y otra vez por 3 a lo ancho."]]},
/* 2. Pitágoras y áreas */
{e: [
 ["Calcula $\\sqrt{100 - 64}$", "$6$"],
 ["Halla el área de un triángulo de 8 cm de base y 3 cm de altura", "12 cm²"],
 ["¿Cómo se llama el lado mayor de un triángulo rectángulo?", "Hipotenusa"],
 ["Redondea $5\\pi$ a las centésimas", "$15,71$"]],
m: [
 ["La hipotenusa mide 10 cm y un cateto, 6 cm. Halla el otro cateto.", ["$10^2 + 6^2 = 136$", "$\\sqrt{136} \\approx 11,66 \\text{ cm}$"], 1, ["$10^2 - 6^2 = 64$", "$\\sqrt{64} = 8 \\text{ cm}$"], "Un cateto no puede medir más que la hipotenusa: se resta."],
 ["Halla la diagonal de un rectángulo de 9 cm por 12 cm.", ["$a^2 = 9^2 + 12^2 = 225$", "$a = 225 \\text{ cm}$"], 2, ["$a = \\sqrt{225} = 15 \\text{ cm}$"], "Falta la raíz: 225 es el cuadrado de la diagonal."],
 ["Halla el área de un triángulo isósceles con lados de 5, 5 y 8 cm.", ["La base mide 8 cm y la altura, 5 cm.", "$\\dfrac{8 \\cdot 5}{2} = 20 \\text{ cm}^2$"], 1, ["La altura: $\\sqrt{5^2 - 4^2} = 3$ cm.", "$\\dfrac{8 \\cdot 3}{2} = 12 \\text{ cm}^2$"], "5 cm mide el lado inclinado. La altura se halla con Pitágoras y media base."]]},
/* 3. Volúmenes */
{e: [
 ["Halla el área de un círculo de 3 cm de radio", "$9\\pi \\approx 28,27$ cm²"],
 ["¿Cuántos litros son 2 m³?", "$2\\,000$ L"],
 ["¿Cuántos centímetros cúbicos tiene 1 L?", "$1\\,000$ cm³"],
 ["Calcula $\\dfrac{6 \\cdot 6 \\cdot 10}{3}$", "$120$"]],
m: [
 ["Halla el volumen de un cono de 6 cm de radio y 5 cm de altura.", ["$\\pi \\cdot 6^2 \\cdot 5$", "$180\\pi \\approx 565,49 \\text{ cm}^3$"], 1, ["$\\dfrac{\\pi \\cdot 6^2 \\cdot 5}{3}$", "$60\\pi \\approx 188,50 \\text{ cm}^3$"], "Eso es el cilindro. El cono es la tercera parte."],
 ["Halla el volumen de un cilindro de 10 cm de diámetro y 8 cm de altura.", ["$\\pi \\cdot 10^2 \\cdot 8$", "$800\\pi \\approx 2513,27 \\text{ cm}^3$"], 1, ["$\\pi \\cdot 5^2 \\cdot 8$", "$200\\pi \\approx 628,32 \\text{ cm}^3$"], "En la fórmula va el radio, que es la mitad del diámetro."],
 ["Un depósito tiene $500\\,000$ cm³. ¿Cuántos litros caben?", ["1 L son 100 cm³.", "$500\\,000 : 100 = 5000 \\text{ L}$"], 1, ["1 L es 1 dm³: son $1\\,000$ cm³.", "$500\\,000 : 1000 = 500 \\text{ L}$"], "En volumen, cada paso es por $1\\,000$."]]},
/* 4. Movimientos */
{e: [
 ["Calcula $-4 + 7$", "$3$"],
 ["¿Cuántos grados tiene una vuelta completa?", "360°"],
 ["¿Cuál es el opuesto de $-3$?", "$3$"],
 ["¿En qué cuadrante está el punto $(-2, 5)$?", "En el segundo"]],
m: [
 ["Traslada $P(2, 3)$ con el vector $(-4, 1)$.", ["$(2 - (-4), 3 - 1)$", "$(6, 2)$"], 1, ["$(2 + (-4), 3 + 1)$", "$(-2, 4)$"], "En una traslación el vector se suma."],
 ["Halla el simétrico de $A(5, 2)$ respecto del eje X.", ["Cambio el signo de la $x$.", "$(-5, 2)$"], 1, ["Cambio el signo de la $y$.", "$(5, -2)$"], "Al reflejar en el eje X, la $x$ no cambia: cambia la altura."],
 ["¿Es un movimiento hacer una fotocopia al 150 %?", ["La forma es la misma.", "Sí es un movimiento."], 2, ["El tamaño cambia: no lo es."], "Un movimiento conserva la forma y el tamaño. Esto es una semejanza."]]}
];
