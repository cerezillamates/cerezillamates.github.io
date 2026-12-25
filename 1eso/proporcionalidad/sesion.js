/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Razones y proporciones */
{e: [
 ["Simplifica $\\dfrac{14}{21}$", "$\\dfrac{2}{3}$"],
 ["¿Son equivalentes $\\dfrac{2}{3}$ y $\\dfrac{6}{9}$?", "Sí: $2 \\cdot 9 = 3 \\cdot 6$"],
 ["Calcula $6 \\cdot 8 : 4$", "$12$"],
 ["Calcula $\\dfrac{3}{4}$ de 16", "12"]],
m: [
 ["Halla $x$ en $\\dfrac{4}{6} = \\dfrac{x}{9}$.", ["$4 \\cdot x = 6 \\cdot 9$", "$x = \\dfrac{54}{4} = 13,5$"], 1, ["$6 \\cdot x = 4 \\cdot 9$", "$x = \\dfrac{36}{6} = 6$"], "Se multiplica en cruz: el 4 con el 9 y el 6 con la $x$."],
 ["En un equipo hay 6 chicas y 9 chicos. Escribe la razón entre chicas y chicos.", ["$\\dfrac{9}{6}$", "$\\dfrac{3}{2}$"], 1, ["$\\dfrac{6}{9}$", "$\\dfrac{2}{3}$"], "El orden importa: primero se nombran las chicas, que van arriba."]]},
/* 2. Proporcionalidad directa */
{e: [
 ["Halla $x$ en $\\dfrac{2}{5} = \\dfrac{x}{20}$", "$8$"],
 ["3 entradas cuestan 21 €. ¿Cuánto cuesta una?", "7 €"],
 ["Calcula $4 \\cdot 2,50$", "$10$"],
 ["¿Cuántos minutos es un cuarto de hora?", "15"]],
m: [
 ["2 kg de manzanas cuestan 3 €. ¿Cuánto cuestan 6 kg?", ["Son 4 kilos más: 4 € más.", "Cuestan 7 €."], 1, ["Es el triple de kilos: el triple de euros.", "Cuestan 9 €."], "No se suma lo mismo a los dos: se multiplican por lo mismo."],
 ["Marta medía 1 m a los 4 años. ¿Cuánto medirá a los 12?", ["12 es el triple de 4.", "Medirá 3 m."], 2, ["No se puede calcular así."], "La altura no es proporcional a la edad: nadie mide 3 m."],
 ["Con 5 litros de pintura se cubren 40 m². ¿Cuánto se cubre con 3 litros?", ["$\\dfrac{5}{3} = \\dfrac{x}{40}$", "$x = \\dfrac{5 \\cdot 40}{3} \\approx 66,7$"], 1, ["$\\dfrac{5}{3} = \\dfrac{40}{x}$", "$x = \\dfrac{3 \\cdot 40}{5} = 24$"], "Los 40 m² van con los 5 litros. Con menos pintura no se puede cubrir más."]]},
/* 3. Porcentajes */
{e: [
 ["Escribe $\\dfrac{1}{4}$ como decimal", "$0,25$"],
 ["Calcula $0,3 \\cdot 50$", "$15$"],
 ["Calcula la décima parte de 70", "7"],
 ["Simplifica $\\dfrac{20}{100}$", "$\\dfrac{1}{5}$"]],
m: [
 ["Una mochila de 40 € tiene un 25 % de descuento. ¿Cuánto se paga?", ["$40 - 25 = 15$", "Se pagan 15 €."], 1, ["$0,25 \\cdot 40 = 10$", "$40 - 10 = 30$", "Se pagan 30 €."], "El 25 % no son 25 €: es la cuarta parte de 40 €."],
 ["De 50 alumnos, 8 llevan gafas. ¿Qué porcentaje es?", ["$\\dfrac{8}{50} = 0,16$", "El 0,16 %."], 2, ["$0,16 \\cdot 100 = 16$", "El 16 %."], "$0,16$ son 16 de cada 100."],
 ["Calcula el 5 % de 60.", ["$0,5 \\cdot 60$", "$30$"], 1, ["$0,05 \\cdot 60$", "$3$"], "El 5 % son 5 centésimas. 30 es la mitad de 60: el 50 %."]]}
];
