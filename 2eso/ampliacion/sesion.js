/* Para empezar y ¿dónde está el error? (formato: 2eso/funciones/sesion.js) */
window.SESION = [
/* 1. Simplificar fracciones algebraicas */
{e: [
 ["Simplifica $\\dfrac{12}{18}$", "$\\dfrac{2}{3}$"],
 ["Saca factor común en $x^2 + 5x$", "$x(x + 5)$"],
 ["Descompón $x^2 - 9$", "$(x + 3)(x - 3)$"],
 ["Descompón $x^2 + 4x + 4$", "$(x + 2)^2$"]],
m: [
 ["Simplifica $\\dfrac{x + 6}{6}$.", ["Tacho el 6 de arriba con el de abajo.", "$x$"], 1, ["No se puede simplificar."], "El 6 de arriba es un sumando, no multiplica a todo."],
 ["Simplifica $\\dfrac{x}{x^2 + x}$.", ["$\\dfrac{x}{x(x + 1)}$", "$x + 1$"], 2, ["$\\dfrac{1}{x + 1}$"], "Al tachar todo lo de arriba queda un 1."]]},
/* 2. Troncos de pirámide y de cono */
{e: [
 ["¿Qué área tiene un trapecio de bases 8 y 4 y altura 5?", "$\\dfrac{(8 + 4) \\cdot 5}{2} = 30$"],
 ["Halla la hipotenusa si los catetos miden 12 y 5.", "13"],
 ["¿Cuál es el volumen de una pirámide de 30 cm² de base y 4 cm de altura?", "$\\dfrac{30 \\cdot 4}{3} = 40$ cm³"],
 ["Calcula $\\sqrt{25 \\cdot 4}$", "$10$"]],
m: [
 ["Un tronco de cono tiene radios de 9 cm y 6 cm y 4 cm de altura. ¿Cuánto mide la generatriz?", ["$g^2 = 4^2 + 9^2 = 97$", "$g \\approx 9,85 \\text{ cm}$"], 1, ["$g^2 = 4^2 + (9 - 6)^2 = 25$", "$g = 5 \\text{ cm}$"], "El cateto es la diferencia de los radios."],
 ["Halla el volumen de un tronco con bases de 25 cm² y 4 cm² y 3 cm de altura.", ["$V = \\dfrac{(25 + 4) \\cdot 3}{3} = 29 \\text{ cm}^3$"], 1, ["$\\sqrt{25 \\cdot 4} = 10$", "$V = \\dfrac{(25 + 4 + 10) \\cdot 3}{3} = 39 \\text{ cm}^3$"], "Falta la raíz del producto de las áreas."]]}
];
