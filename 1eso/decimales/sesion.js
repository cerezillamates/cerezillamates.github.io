/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Leer, ordenar y redondear */
{e: [
 ["Escribe $\\dfrac{3}{10}$ con coma", "$0,3$"],
 ["Calcula $\\dfrac{1}{4} + \\dfrac{1}{2}$", "$\\dfrac{3}{4}$"],
 ["¿Cuántas centésimas son 2 décimas?", "20"],
 ["Redondea $3\\,482$ a las centenas", "$3\\,500$"]],
m: [
 ["Ordena de menor a mayor: $0,5$, $0,38$ y $0,214$.", ["5 es menor que 38, y 38 es menor que 214.", "$0,5 < 0,38 < 0,214$"], 1, ["Con tres decimales: $0,500$, $0,380$ y $0,214$.", "$0,214 < 0,38 < 0,5$"], "Tener más cifras no es ser mayor. Se comparan primero las décimas."],
 ["Redondea $7,96$ a las décimas.", ["Quito el 6: sumo 1 al 9.", "$7,10$"], 2, ["$8,0$"], "9 décimas y una más son 10 décimas: una unidad."],
 ["Escribe con cifras «cinco unidades y siete milésimas».", ["Las milésimas son la tercera cifra decimal.", "$5,7$"], 2, ["$5,007$"], "$5,7$ tiene 7 décimas. Faltan los ceros de las décimas y las centésimas."]]},
/* 2. Operaciones con decimales */
{e: [
 ["Calcula $36 \\cdot 5$", "$180$"],
 ["¿Cuál es mayor, $0,4$ o $0,35$?", "$0,4$"],
 ["¿Cuántas cifras decimales tiene $2,305$?", "3"],
 ["Calcula $600 : 25$", "$24$"]],
m: [
 ["Calcula $7 - 2,35$.", ["$7 - 2$ son 5 y dejo los decimales.", "$5,35$"], 1, ["$7,00 - 2,35$", "$4,65$"], "7 es $7,00$. Al quitar 2 ya quedan 5, y todavía hay que quitar $0,35$."],
 ["Calcula $0,3 \\cdot 0,2$.", ["$3 \\cdot 2 = 6$", "$0,6$"], 2, ["$0,06$"], "Un decimal de cada uno: el resultado tiene dos."],
 ["Calcula $4,5 : 0,15$.", ["$45 : 15$", "$3$"], 1, ["$450 : 15$", "$30$"], "Los dos se multiplican por el mismo número: 100."]]},
/* 3. Problemas con decimales */
{e: [
 ["Calcula $3,5 \\cdot 100$", "$350$"],
 ["Calcula $2,4 : 10$", "$0,24$"],
 ["¿Cuántos gramos tiene un kilo?", "$1\\,000$"],
 ["Calcula $5 - 1,8$", "$3,2$"]],
m: [
 ["Pasa 3,5 m a centímetros.", ["De metros a centímetros hay 2 lugares.", "$3,5 : 100 = 0,035$ cm"], 2, ["$3,5 \\cdot 100 = 350$ cm"], "El centímetro es más pequeño: salen más. Se multiplica."],
 ["El queso cuesta 12 € el kilo. ¿Cuánto cuesta medio kilo?", ["$12 : 0,5 = 24$", "Cuesta 24 €."], 1, ["$12 \\cdot 0,5 = 6$", "Cuesta 6 €."], "Medio kilo tiene que costar menos que un kilo."],
 ["Pago con 20 € dos camisetas de 7,95 €. ¿Cuánto me devuelven?", ["$20 - 7,95 = 12,05$", "Me devuelven 12,05 €."], 1, ["$2 \\cdot 7,95 = 15,90$", "$20 - 15,90 = 4,10$", "Me devuelven 4,10 €."], "Son dos camisetas: primero, lo que cuestan las dos."]]},
/* 4. Longitud, masa y capacidad */
{e: [
 ["¿Cuántos centímetros tiene un metro?", "$100$"],
 ["Calcula $0,45 \\cdot 1000$", "$450$"],
 ["Calcula $62 : 100$", "$0,62$"],
 ["En $7,305$, ¿qué cifra ocupa las centésimas?", "El 0"]],
m: [
 ["Pasa 250 mL a litros.", ["De mL a L subo 3 escalones.", "$250 \\cdot 1000 = 250\\,000$ L"], 2, ["$250 : 1000 = 0,25$ L"], "El litro es más grande que el mililitro: salen menos. Al subir se divide."],
 ["Pasa 4 m 7 cm a metros.", ["Los metros van delante de la coma.", "$4,7$ m"], 2, ["$4 + 0,07 = 4,07$ m"], "Los centímetros son centésimas de metro. No hay decímetros: se pone un 0."],
 ["Calcula 3 kg − 200 g.", ["$3 - 200$ no se puede.", "Paso los gramos a kilos: $200 : 100 = 2$ kg", "$3 - 2 = 1$ kg"], 2, ["$200 : 1000 = 0,2$ kg", "$3 - 0,2 = 2,8$ kg"], "De g a kg se suben 3 escalones: se divide entre 1000."]]}
];
