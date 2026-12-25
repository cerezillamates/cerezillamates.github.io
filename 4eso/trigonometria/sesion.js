/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Razones trigonométricas */
{e: [
 ["Los catetos miden 6 y 8. ¿Cuánto mide la hipotenusa?", "10"],
 ["¿Cuánto suman los dos ángulos agudos de un triángulo rectángulo?", "$90°$"],
 ["Calcula $1 - \\left(\\dfrac{3}{5}\\right)^2$", "$\\dfrac{16}{25}$"],
 ["Halla $x$ en $\\dfrac{x}{10} = 0,6$", "$x = 6$"]],
m: [
 ["Un triángulo tiene catetos de 3 y 4 e hipotenusa de 5. El ángulo $\\alpha$ está enfrente del 3. Halla su seno.", ["Opuesto, 4. Hipotenusa, 5.", "$\\operatorname{sen} \\alpha = \\dfrac{4}{5}$"], 1, ["Opuesto, 3. Hipotenusa, 5.", "$\\operatorname{sen} \\alpha = \\dfrac{3}{5}$"], "El opuesto es el lado que está enfrente del ángulo."],
 ["Si $\\operatorname{sen} \\alpha = 0,6$ y $\\alpha$ es agudo, halla $\\cos \\alpha$.", ["$\\cos \\alpha = 1 - 0,6$", "$\\cos \\alpha = 0,4$"], 1, ["$\\cos^2 \\alpha = 1 - 0,6^2 = 0,64$", "$\\cos \\alpha = 0,8$"], "Lo que suma 1 son los cuadrados."],
 ["Halla $\\alpha$ si $\\operatorname{sen} \\alpha = 0,5$.", ["Escribo en la calculadora $\\operatorname{sen} 0,5$.", "$\\alpha \\approx 0,0087°$"], 1, ["Uso la tecla $\\operatorname{sen}^{-1}$.", "$\\alpha = 30°$"], "$0,5$ es el seno, no el ángulo."]]},
/* 2. Resolver triángulos rectángulos */
{e: [
 ["¿Qué razón es el opuesto entre el contiguo?", "La tangente"],
 ["¿Cuánto vale $\\cos 60°$?", "$\\dfrac{1}{2}$"],
 ["Despeja $x$ en $\\cos 40° = \\dfrac{8}{x}$", "$x = \\dfrac{8}{\\cos 40°}$"],
 ["En un triángulo rectángulo, un ángulo mide $28°$. ¿Cuánto mide el otro agudo?", "$62°$"]],
m: [
 ["La hipotenusa mide 20 cm y un ángulo, $30°$. Halla su cateto contiguo.", ["$x = 20 \\cdot \\operatorname{sen} 30°$", "$x = 10 \\text{ cm}$"], 1, ["$x = 20 \\cdot \\cos 30°$", "$x \\approx 17,32 \\text{ cm}$"], "Contiguo e hipotenusa: es el coseno."],
 ["Un cateto mide 6 cm y su ángulo opuesto, $35°$. Halla la hipotenusa.", ["$a = 6 \\cdot \\operatorname{sen} 35°$", "$a \\approx 3,44 \\text{ cm}$"], 1, ["$a = \\dfrac{6}{\\operatorname{sen} 35°}$", "$a \\approx 10,46 \\text{ cm}$"], "La hipotenusa es el lado mayor: no puede medir menos que el cateto."],
 ["Los catetos miden 5 y 12 cm. Halla el ángulo opuesto al de 5.", ["$\\operatorname{tg} \\alpha = \\dfrac{12}{5}$", "$\\alpha \\approx 67,38°$"], 1, ["$\\operatorname{tg} \\alpha = \\dfrac{5}{12}$", "$\\alpha \\approx 22,62°$"], "Enfrente del cateto pequeño está el ángulo pequeño."]]},
/* 3. Problemas de alturas y distancias */
{e: [
 ["Halla el área de un triángulo de 8 cm de base y 5 cm de altura", "20 cm²"],
 ["Resuelve $2x = 3(x - 4)$", "$x = 12$"],
 ["La hipotenusa es $a$ y el ángulo, $\\alpha$. ¿Cuánto mide el cateto opuesto?", "$a \\cdot \\operatorname{sen} \\alpha$"],
 ["¿Cuánto mide el ángulo central de un hexágono regular?", "$60°$"]],
m: [
 ["A 30 m de una torre, veo la punta con $50°$ de elevación. Mis ojos están a 1,60 m del suelo. ¿Cuánto mide la torre?", ["$h = 30 \\cdot \\operatorname{tg} 50° \\approx 35,75$", "La torre mide 35,75 m."], 2, ["$35,75 + 1,60 = 37,35$", "La torre mide 37,35 m."], "El triángulo empieza a la altura de los ojos, no en el suelo."],
 ["Dos lados de un triángulo miden 6 y 8 cm y forman un ángulo de $30°$. Halla el área.", ["$\\dfrac{6 \\cdot 8}{2}$", "$24 \\text{ cm}^2$"], 1, ["$\\dfrac{6 \\cdot 8 \\cdot \\operatorname{sen} 30°}{2}$", "$12 \\text{ cm}^2$"], "El lado de 8 cm está inclinado. La altura es $8 \\cdot \\operatorname{sen} 30°$."]]},
/* 4. Razones de cualquier ángulo */
{e: [
 ["¿Cuántos grados tiene media vuelta?", "$180°$"],
 ["¿En qué cuadrante está un ángulo de $200°$?", "En el 3.º"],
 ["¿Cuánto vale $\\operatorname{sen} 30°$?", "$\\dfrac{1}{2}$"],
 ["Calcula $360 - 310$", "$50$"]],
m: [
 ["$\\cos \\alpha = 0,8$ y $\\alpha$ está en el 4.º cuadrante. Halla $\\operatorname{sen} \\alpha$.", ["$\\operatorname{sen}^2 \\alpha = 1 - 0,8^2 = 0,36$", "$\\operatorname{sen} \\alpha = 0,6$"], 2, ["$\\operatorname{sen} \\alpha = -0,6$"], "En el 4.º cuadrante el seno es negativo."],
 ["Calcula $\\cos 150°$.", ["Es igual que $\\cos 30°$.", "$\\dfrac{\\sqrt{3}}{2}$"], 1, ["Es $-\\cos 30°$.", "$-\\dfrac{\\sqrt{3}}{2}$"], "En el 2.º cuadrante el coseno es negativo."],
 ["Pasa $\\dfrac{2\\pi}{3}$ rad a grados.", ["$\\dfrac{2 \\cdot 360}{3}$", "$240°$"], 1, ["$\\dfrac{2 \\cdot 180}{3}$", "$120°$"], "$\\pi$ radianes son media vuelta: $180°$."]]}
];
