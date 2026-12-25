/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Rectas y ángulos */
{e: [
 ["Calcula $180 - 65$", "$115$"],
 ["¿Cuántos minutos son 2 horas y media?", "150"],
 ["Calcula $90 - 37$", "$53$"],
 ["¿Cuántos grados tiene una vuelta entera?", "$360°$"]],
m: [
 ["Halla el complementario de $35°$.", ["$180° - 35°$", "$145°$"], 1, ["$90° - 35°$", "$55°$"], "Los complementarios suman $90°$. Los que suman $180°$ son los suplementarios."],
 ["Calcula $24° \\, 45' + 10° \\, 30'$.", ["$34° \\, 75'$", "$34,75°$"], 2, ["$35° \\, 15'$"], "75 minutos son un grado y 15 minutos."],
 ["Calcula $50° - 12° \\, 20'$.", ["$50° - 12° = 38°$", "$38° \\, 20'$"], 2, ["$38° - 20' = 37° \\, 40'$"], "Los 20 minutos también se restan: se cambia un grado por 60 minutos."]]},
/* 2. Triángulos y cuadriláteros */
{e: [
 ["Halla el suplementario de $110°$", "$70°$"],
 ["¿Cuánto mide un ángulo recto?", "$90°$"],
 ["Calcula $180 - 50 - 50$", "$80$"],
 ["¿Cómo se llaman dos rectas que no se cortan?", "Paralelas"]],
m: [
 ["¿Se puede formar un triángulo con lados de 2, 3 y 6 cm?", ["$2 + 3 = 5$", "5 es menor que 6: sí se puede."], 2, ["5 es menor que 6: no se puede."], "Los dos lados cortos no llegan a juntarse."],
 ["Un triángulo isósceles tiene un ángulo de $40°$ y los otros dos son iguales. ¿Cuánto miden?", ["$180° - 40° = 140°$", "Cada uno mide $140°$."], 2, ["$140° : 2 = 70°$", "Cada uno mide $70°$."], "$140°$ es lo que suman los dos juntos."],
 ["Un cuadrilátero tiene ángulos de $80°$, $100°$ y $95°$. Halla el cuarto.", ["$80° + 100° + 95° = 275°$", "$275°$ pasa de $180°$: no existe."], 2, ["$360° - 275° = 85°$"], "Los ángulos de un cuadrilátero suman $360°$, como los de dos triángulos."]]},
/* 3. Polígonos, circunferencia y simetría */
{e: [
 ["¿Cuántos lados tiene un hexágono?", "6"],
 ["¿Cuánto suman los ángulos de un cuadrilátero?", "$360°$"],
 ["¿Qué tienen igual un rombo y un cuadrado?", "Los cuatro lados"],
 ["Calcula $6 \\cdot 3 : 2$", "$9$"]],
m: [
 ["¿Cuántas diagonales tiene un pentágono?", ["De cada vértice salen 2.", "$5 \\cdot 2 = 10$"], 2, ["$5 \\cdot 2 : 2 = 5$"], "Cada diagonal se ha contado dos veces, una desde cada extremo."],
 ["Una circunferencia tiene 12 cm de diámetro. ¿Cómo es una recta que está a 8 cm del centro?", ["Comparo con el diámetro: 8 es menor que 12.", "Es secante."], 1, ["Comparo con el radio: 8 es mayor que 6.", "Es exterior."], "Del centro al borde hay un radio, 6 cm. A 8 cm ya está fuera."],
 ["¿Cuántos ejes de simetría tiene un rectángulo no cuadrado?", ["Dos por el medio de los lados y dos por las diagonales.", "Tiene 4."], 1, ["Solo los dos que pasan por el medio de los lados.", "Tiene 2."], "Dobla un folio por la diagonal: las dos partes no coinciden."]]}
];
