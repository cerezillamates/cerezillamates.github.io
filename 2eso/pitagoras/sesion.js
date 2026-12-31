/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. El teorema de Pitágoras */
{e: [
 ["Calcula $6^2 + 8^2$", "$36 + 64 = 100$"],
 ["Calcula $\\sqrt{169}$", "$13$"],
 ["¿Entre qué números enteros está $\\sqrt{50}$?", "Entre 7 y 8"],
 ["Dos ángulos de un triángulo miden 90° y 35°. ¿Cuánto mide el tercero?", "55°"]],
m: [
 ["Halla la hipotenusa de un triángulo rectángulo con catetos de 5 cm y 12 cm.", ["$a = 5 + 12 = 17$"], 1, ["$a^2 = 5^2 + 12^2 = 169$", "$a = \\sqrt{169} = 13 \\text{ cm}$"], "Se suman los cuadrados, no los lados."],
 ["La hipotenusa mide 10 cm y un cateto, 6 cm. Halla el otro cateto.", ["$c^2 = 10^2 + 6^2 = 136$", "$c \\approx 11,66$"], 1, ["$c^2 = 10^2 - 6^2 = 64$", "$c = \\sqrt{64} = 8 \\text{ cm}$"], "Para un cateto se resta. No puede medir más que la hipotenusa."]]},
/* 2. Pitágoras en las figuras */
{e: [
 ["Un triángulo rectángulo tiene hipotenusa 5 y un cateto 3. Halla el otro.", "4"],
 ["¿Qué área tiene un triángulo de base 12 y altura 8?", "$\\dfrac{12 \\cdot 8}{2} = 48$"],
 ["Un cuadrado tiene 49 cm² de área. ¿Cuánto mide el lado?", "7 cm"],
 ["¿Qué área tiene un rombo con diagonales de 10 y 6?", "$\\dfrac{10 \\cdot 6}{2} = 30$"]],
m: [
 ["Halla la altura de un triángulo isósceles con dos lados de 10 cm y una base de 12 cm.", ["$h^2 = 10^2 - 12^2 = -44$", "No se puede hallar."], 1, ["$h^2 = 10^2 - 6^2 = 64$", "$h = 8 \\text{ cm}$"], "El cateto es media base: 6 cm."],
 ["Las diagonales de un rombo miden 16 cm y 12 cm. Halla el lado.", ["$l^2 = 16^2 + 12^2 = 400$", "$l = 20 \\text{ cm}$"], 1, ["$l^2 = 8^2 + 6^2 = 100$", "$l = 10 \\text{ cm}$"], "Los catetos son las mitades de las diagonales."]]},
/* 3. Figuras semejantes y escalas */
{e: [
 ["Halla $x$ en $\\dfrac{4}{10} = \\dfrac{6}{x}$", "$4x = 60$, así que $x = 15$"],
 ["¿Cuántos metros son 600 cm?", "6 m"],
 ["¿Qué área tiene un cuadrado de lado 3? ¿Y uno de lado 6?", "9 y 36"],
 ["Escribe $\\dfrac{15}{6}$ en decimal.", "$2,5$"]],
m: [
 ["Un cuadrado de 2 cm de lado se amplía con razón 3. ¿Qué área tiene el nuevo?", ["$2^2 = 4$", "$4 \\cdot 3 = 12 \\text{ cm}^2$"], 2, ["$4 \\cdot 3^2 = 36 \\text{ cm}^2$"], "El área se multiplica por $k^2$. Compruebo: el lado nuevo mide 6 cm."],
 ["¿Son semejantes un rectángulo de 4 por 6 cm y otro de 6 por 8 cm?", ["Los dos lados crecen 2 cm.", "Son semejantes."], 1, ["$\\dfrac{6}{4} = 1,5 \\qquad \\dfrac{8}{6} \\approx 1,33$", "No son semejantes."], "Los lados se multiplican por el mismo número. No vale sumar."]]},
/* 4. El teorema de Tales y las alturas */
{e: [
 ["Halla $x$ en $\\dfrac{2}{3} = \\dfrac{x}{12}$", "$3x = 24$, así que $x = 8$"],
 ["Un triángulo de lados 3, 4 y 5 se amplía al doble. ¿Cuánto miden los lados?", "6, 8 y 10"],
 ["A escala 1 : 200, ¿cuántos metros son 3 cm?", "$3 \\cdot 200 = 600$ cm $= 6$ m"],
 ["¿Cómo son dos rectas paralelas?", "No se cortan"]],
m: [
 ["$B$ está en el lado $AD$ y $BC$ es paralelo a $DE$. Si $AB = 4$, $BD = 6$ y $BC = 3$, halla $DE$.", ["$\\dfrac{4}{6} = \\dfrac{3}{DE}$", "$DE = 4,5$"], 1, ["$\\dfrac{4}{10} = \\dfrac{3}{DE}$", "$DE = 7,5$"], "Los lados se miden desde $A$: $AD = 4 + 6 = 10$."],
 ["Un palo de 2 m da una sombra de 3 m. A la misma hora, un árbol da una de 12 m. ¿Cuánto mide el árbol?", ["$\\dfrac{2}{3} = \\dfrac{12}{x}$", "$x = 18 \\text{ m}$"], 1, ["$\\dfrac{2}{3} = \\dfrac{x}{12}$", "$x = 8 \\text{ m}$"], "Altura con altura y sombra con sombra."]]},
/* 5. Traslaciones, simetrías y giros */
{e: [
 ["Calcula $-4 + 5$", "$1$"],
 ["¿En qué cuadrante está el punto $(-3, 2)$?", "En el segundo"],
 ["¿Cuántos grados tiene una vuelta completa? ¿Y media?", "360° y 180°"],
 ["¿A qué distancia del eje Y está el punto $(-4, 1)$?", "A 4"]],
m: [
 ["Traslada $P(1, 5)$ con el vector $(3, -2)$.", ["$(1 + 3, 5 + 2)$", "$(4, 7)$"], 1, ["$(1 + 3, 5 - 2)$", "$(4, 3)$"], "El $-2$ es 2 hacia abajo: se resta."],
 ["¿Es la diagonal un eje de simetría de un rectángulo de 6 cm por 3 cm?", ["Lo parte en dos triángulos iguales.", "Sí es un eje."], 2, ["Al doblar por la diagonal no coinciden: no lo es."], "No basta con que las partes sean iguales: tienen que coincidir al doblar."]]}
];
