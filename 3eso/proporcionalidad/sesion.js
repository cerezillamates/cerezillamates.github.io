/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Razones y proporciones */
{e: [
 ["Simplifica $\\dfrac{42}{56}$", "$\\dfrac{3}{4}$"],
 ["Un coche recorre 400 km en 5 horas. ¿A qué velocidad va?", "$400 : 5 = 80$ km/h"],
 ["¿Qué números al cuadrado dan 36?", "$6$ y $-6$"],
 ["¿Forman proporción $\\dfrac{2}{5}$ y $\\dfrac{6}{15}$?", "Sí: $2 \\cdot 15 = 30$ y $5 \\cdot 6 = 30$"]],
m: [
 ["Halla $x$ en $\\dfrac{4}{x} = \\dfrac{x}{9}$", ["$2x = 36$", "$x = 18$"], 1, ["$x^2 = 36$", "$x = \\pm 6$"], "$x \\cdot x$ es $x^2$, no $2x$."],
 ["Una pantalla 16 : 9 mide 80 cm de ancho. ¿Cuánto mide de alto?", ["$\\dfrac{16}{9} = \\dfrac{x}{80}$", "$x \\approx 142,22$"], 1, ["$\\dfrac{16}{9} = \\dfrac{80}{x}$", "$x = 45 \\text{ cm}$"], "El 16 es el ancho: el 80 va en su sitio, arriba."]]},
/* 2. Proporcionalidad simple */
{e: [
 ["¿Directa o inversa? Más velocidad, menos tiempo.", "Inversa"],
 ["Halla $x$ en $\\dfrac{4}{10} = \\dfrac{6}{x}$", "$4x = 60$, así que $x = 15$"],
 ["¿Cuántos kilómetros son 300 000 cm?", "3 km"],
 ["100 € son 110 dólares. ¿Cuántos dólares son 30 €?", "$30 \\cdot 1,10 = 33$ dólares"]],
m: [
 ["6 obreros tardan 15 días. ¿Cuánto tardan 10?", ["$\\dfrac{6}{10} = \\dfrac{15}{x}$", "$x = 25$", "Tardan 25 días."], 1, ["$\\dfrac{6}{10} = \\dfrac{x}{15}$", "$x = 9$", "Tardan 9 días."], "Más obreros, menos días: es inversa."],
 ["Un pasillo de 5 m mide 2 cm en un plano. ¿Cuál es la escala?", ["$5 : 2 = 2,5$", "Escala 1 : 2,5"], 1, ["$500 : 2 = 250$", "Escala 1 : 250"], "Las dos medidas, en la misma unidad: 5 m son 500 cm."]]},
/* 3. Repartos proporcionales */
{e: [
 ["Suma 2, 3 y 5, y divide 15 000 entre el resultado.", "$15\\,000 : 10 = 1\\,500$"],
 ["Escribe $\\dfrac{1}{2}$, $\\dfrac{1}{3}$ y $\\dfrac{1}{4}$ con el mismo denominador.", "$\\dfrac{6}{12}$, $\\dfrac{4}{12}$ y $\\dfrac{3}{12}$"],
 ["3 kg cuestan 12 €. ¿Cuánto cuestan 7 kg?", "$12 : 3 \\cdot 7 = 28$ €"],
 ["¿Cuánto son $\\dfrac{3}{5}$ de 200?", "$200 : 5 \\cdot 3 = 120$"]],
m: [
 ["Reparte 700 € de forma directamente proporcional a 2 y 5.", ["$700 : 2 = 350$", "$700 : 5 = 140$"], 1, ["$700 : (2 + 5) = 100$", "200 € al que tiene 2 y 500 € al que tiene 5."], "Las dos cantidades tienen que sumar 700 €, y al 5 le toca más."],
 ["Reparte 130 € de forma inversamente proporcional a 2, 3 y 4.", ["Es un reparto directo a 4, 3 y 2.", "$130 : 9 \\approx 14,44$"], 1, ["$\\dfrac{6}{12} \\qquad \\dfrac{4}{12} \\qquad \\dfrac{3}{12}$", "$130 : (6 + 4 + 3) = 10$", "60 €, 40 € y 30 €"], "Inverso no es cambiar el orden: se reparte a $\\dfrac{1}{2}$, $\\dfrac{1}{3}$ y $\\dfrac{1}{4}$."]]},
/* 4. Proporcionalidad compuesta */
{e: [
 ["¿Directa o inversa? Más horas al día, menos días.", "Inversa"],
 ["Halla $x$ en $\\dfrac{3}{4} = \\dfrac{6}{x}$", "$3x = 24$, así que $x = 8$"],
 ["Calcula $\\dfrac{10}{8} \\cdot \\dfrac{8}{6} \\cdot \\dfrac{1}{2}$", "$\\dfrac{80}{96} = \\dfrac{5}{6}$"],
 ["Reparte 90 € de forma directamente proporcional a 4 y 5.", "40 € y 50 €"]],
m: [
 ["5 obreros hacen 20 m de muro en 6 días. ¿Cuántos días tardan 3 obreros en hacer 40 m?", ["$\\dfrac{5}{3} \\cdot \\dfrac{20}{40} = \\dfrac{6}{x}$", "$x = 7,2$"], 1, ["$\\dfrac{3}{5} \\cdot \\dfrac{20}{40} = \\dfrac{6}{x}$", "$x = 20$: tardan 20 días."], "Menos obreros, más días: es inversa y se le da la vuelta."],
 ["4 grifos llenan 8 depósitos en 6 horas. ¿Cuánto tardan 8 grifos en llenar 4 depósitos?", ["El doble de grifos y la mitad de depósitos: se compensa.", "Tardan 6 horas."], 1, ["Por el doble de grifos, la mitad: 3 horas.", "Por la mitad de depósitos, otra vez la mitad: 1,5 horas."], "Las dos cosas hacen que se tarde menos."]]},
/* 5. Porcentajes */
{e: [
 ["¿Qué índice de variación tiene una bajada del 15 %?", "$1 - 0,15 = 0,85$"],
 ["¿Cuánto es el 40 % de 25?", "10"],
 ["Escribe $\\dfrac{9}{36}$ como porcentaje.", "$0,25$: el 25 %"],
 ["Resuelve $0,8x = 48$", "$x = 60$"]],
m: [
 ["Con un 20 % de rebaja he pagado 48 €. ¿Cuánto costaba antes?", ["$48 \\cdot 1,20 = 57,60 \\text{ €}$"], 1, ["$48 = 0,80 \\cdot x$", "$x = \\dfrac{48}{0,80} = 60 \\text{ €}$"], "El 20 % es del precio de antes, no de los 48 €."],
 ["Un precio sube un 10 % y después otro 10 %. ¿Cuánto ha subido en total?", ["$10 + 10 = 20$", "Un 20 %."], 1, ["$1,10 \\cdot 1,10 = 1,21$", "Un 21 %."], "El segundo 10 % es del precio ya subido. Se multiplican los índices."]]},
/* 6. Interés simple */
{e: [
 ["Escribe el 1,5 % en decimal.", "$0,015$"],
 ["¿Qué parte del año son 3 meses?", "$\\dfrac{3}{12} = \\dfrac{1}{4}$"],
 ["¿Cuánto es el 2 % de 9 000 €?", "$0,02 \\cdot 9\\,000 = 180$ €"],
 ["Despeja $t$ en $I = c \\cdot r \\cdot t$", "$t = \\dfrac{I}{c \\cdot r}$"]],
m: [
 ["¿Qué interés dan 6 000 € al 3 % durante 8 meses?", ["$I = 6\\,000 \\cdot 0,03 \\cdot 8 = 1\\,440$"], 1, ["$I = \\dfrac{6\\,000 \\cdot 0,03 \\cdot 8}{12} = 120 \\text{ €}$"], "El rédito es de cada año: con meses, se divide entre 12."],
 ["¿Cuánto tiempo hay que dejar 2 000 € al 4 % para ganar 240 €?", ["$t = \\dfrac{240}{2\\,000 \\cdot 4} = 0,03$"], 1, ["$t = \\dfrac{240}{2\\,000 \\cdot 0,04} = 3 \\text{ años}$"], "El rédito se escribe en decimal."]]},
/* 7. Grifos y mezclas */
{e: [
 ["Calcula $\\dfrac{1}{3} + \\dfrac{1}{6}$", "$\\dfrac{3}{6} = \\dfrac{1}{2}$"],
 ["Un grifo llena un depósito en 8 horas. ¿Qué parte llena en una?", "$\\dfrac{1}{8}$"],
 ["¿Cuánto cuestan 2,5 kg a 4 € el kilo?", "10 €"],
 ["¿Cuánto es el 80 % de 600 g?", "480 g"]],
m: [
 ["Se mezclan 10 kg de café de 8 €/kg con 30 kg de 12 €/kg. ¿A cuánto sale el kilo?", ["$\\dfrac{8 + 12}{2} = 10 \\text{ €}$"], 1, ["$\\dfrac{10 \\cdot 8 + 30 \\cdot 12}{10 + 30}$", "$\\dfrac{440}{40} = 11 \\text{ €}$"], "Hay más del caro: el precio se acerca a 12 €."],
 ["Un grifo llena un depósito en 4 horas y una fuga lo vacía en 12. ¿Cuánto tarda en llenarse?", ["$\\dfrac{1}{4} + \\dfrac{1}{12} = \\dfrac{1}{3}$", "Tarda 3 horas."], 1, ["$\\dfrac{1}{4} - \\dfrac{1}{12} = \\dfrac{1}{6}$", "Tarda 6 horas."], "Con la fuga tarda más que el grifo solo."]]}
];
