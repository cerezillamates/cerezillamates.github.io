/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Razón y proporción */
{e: [
 ["Simplifica $\\dfrac{24}{36}$", "$\\dfrac{2}{3}$"],
 ["Calcula $45 : 6$", "$7,5$"],
 ["¿Son equivalentes $\\dfrac{4}{6}$ y $\\dfrac{10}{15}$?", "Sí: $4 \\cdot 15 = 60$ y $6 \\cdot 10 = 60$"],
 ["Un coche recorre 240 km en 3 horas. ¿Cuántos kilómetros hace en una?", "$240 : 3 = 80$ km"]],
m: [
 ["Halla $x$ en $\\dfrac{x}{6} = \\dfrac{10}{4}$", ["$10x = 6 \\cdot 4$", "$x = \\dfrac{24}{10} = 2,4$"], 1, ["$4x = 6 \\cdot 10$", "$x = \\dfrac{60}{4} = 15$"], "Se multiplica en cruz: la $x$ con el 4."],
 ["¿Forman proporción $\\dfrac{3}{5}$ y $\\dfrac{5}{7}$?", ["De 3 a 5 van 2 y de 5 a 7, también.", "Forman proporción."], 1, ["$3 \\cdot 7 = 21 \\qquad 5 \\cdot 5 = 25$", "No forman proporción."], "No vale sumar lo mismo: se comprueba multiplicando en cruz."]]},
/* 2. Proporcionalidad directa */
{e: [
 ["Halla $x$ en $\\dfrac{2}{3} = \\dfrac{10}{x}$", "$2x = 30$, así que $x = 15$"],
 ["4 cuadernos cuestan 6 €. ¿Cuánto cuesta uno?", "$6 : 4 = 1,50$ €"],
 ["¿Cuántos metros son 25 000 cm?", "250 m"],
 ["Calcula $\\dfrac{10 \\cdot 45}{6}$", "$\\dfrac{450}{6} = 75$"]],
m: [
 ["3 kg de naranjas cuestan 4,50 €. ¿Cuánto cuestan 5 kg?", ["$\\dfrac{3}{5} = \\dfrac{x}{4,50}$", "$x = 2,70 \\text{ €}$"], 1, ["$\\dfrac{3}{5} = \\dfrac{4,50}{x}$", "$x = \\dfrac{5 \\cdot 4,50}{3} = 7,50 \\text{ €}$"], "Los 5 kg van con la $x$. Más kilos no pueden costar menos."],
 ["En un mapa a escala 1 : 20 000, dos pueblos están a 8 cm. ¿Qué distancia hay de verdad?", ["$8 \\cdot 20\\,000 = 160\\,000 \\text{ cm}$", "Hay 160 km."], 2, ["$160\\,000 \\text{ cm} = 1\\,600 \\text{ m}$", "Hay 1,6 km."], "Un kilómetro son 100 000 cm, no 1 000."]]},
/* 3. Proporcionalidad inversa */
{e: [
 ["¿Directa o inversa? Más grifos iguales, menos tiempo en llenar.", "Inversa"],
 ["Halla $x$ en $\\dfrac{4}{6} = \\dfrac{x}{9}$", "$6x = 36$, así que $x = 6$"],
 ["5 entradas cuestan 40 €. ¿Cuánto cuestan 8?", "$40 : 5 \\cdot 8 = 64$ €"],
 ["Un tren a 100 km/h tarda 3 horas. ¿Qué distancia recorre?", "300 km"]],
m: [
 ["3 pintores tardan 8 días en pintar un edificio. ¿Cuánto tardan 6?", ["$\\dfrac{3}{6} = \\dfrac{8}{x}$", "$x = \\dfrac{6 \\cdot 8}{3} = 16$", "Tardan 16 días."], 1, ["$\\dfrac{3}{6} = \\dfrac{x}{8}$", "$x = \\dfrac{3 \\cdot 8}{6} = 4$", "Tardan 4 días."], "Doble de pintores, mitad de días: es inversa y se le da la vuelta a la fracción de la $x$."],
 ["Una camiseta tarda 2 horas en secarse al sol. ¿Cuánto tardan 4 camisetas iguales tendidas a la vez?", ["$4 \\cdot 2 = 8$", "Tardan 8 horas."], 1, ["Tardan 2 horas."], "No son proporcionales: se secan todas a la vez."]]},
/* 4. Proporcionalidad compuesta */
{e: [
 ["¿Directa o inversa? Más horas de trabajo al día, menos días.", "Inversa"],
 ["¿Directa o inversa? Más metros de valla, más días.", "Directa"],
 ["Calcula $\\dfrac{6}{8} \\cdot \\dfrac{30}{45}$", "$\\dfrac{180}{360} = \\dfrac{1}{2}$"],
 ["Halla $x$ en $\\dfrac{1}{2} = \\dfrac{6}{x}$", "$x = 12$"]],
m: [
 ["4 obreros hacen 20 m de zanja en 5 días. ¿Cuántos días tardan 2 obreros en hacer 40 m?", ["$\\dfrac{4}{2} \\cdot \\dfrac{20}{40} = \\dfrac{5}{x}$", "$1 = \\dfrac{5}{x}$", "Tardan 5 días."], 1, ["$\\dfrac{2}{4} \\cdot \\dfrac{20}{40} = \\dfrac{5}{x}$", "$\\dfrac{1}{4} = \\dfrac{5}{x}$", "Tardan 20 días."], "Obreros y días es inversa: a esa fracción se le da la vuelta."],
 ["2 vacas comen 60 kg de pienso en 3 días. ¿Cuánto comen 4 vacas en 6 días?", ["El doble de todo: el doble de pienso.", "$2 \\cdot 60 = 120 \\text{ kg}$"], 1, ["El doble por las vacas y otra vez el doble por los días.", "$2 \\cdot 2 \\cdot 60 = 240 \\text{ kg}$"], "Cuentan las dos magnitudes: las fracciones se multiplican."]]},
/* 5. Repartos proporcionales */
{e: [
 ["Suma 2, 3 y 7, y divide 360 entre el resultado.", "$360 : 12 = 30$"],
 ["Escribe $\\dfrac{1}{2}$ y $\\dfrac{1}{3}$ con el mismo denominador.", "$\\dfrac{3}{6}$ y $\\dfrac{2}{6}$"],
 ["¿Cuánto es la tercera parte de 126?", "42"],
 ["4 obreros tardan 6 días. ¿Cuánto tardan 3?", "$\\dfrac{4 \\cdot 6}{3} = 8$ días"]],
m: [
 ["Reparte 60 € de forma directamente proporcional a 1 y 4.", ["$60 : 2 = 30$", "30 € para cada uno."], 1, ["$1 + 4 = 5$", "$60 : 5 = 12$", "12 € y 48 €."], "Se divide entre el número de partes, no entre las personas."],
 ["Reparte 50 € de forma inversamente proporcional a 2 y 3.", ["$50 : (2 + 3) = 10$", "20 € al que tiene 2 y 30 € al que tiene 3."], 1, ["$\\dfrac{1}{2} = \\dfrac{3}{6} \\qquad \\dfrac{1}{3} = \\dfrac{2}{6}$", "$50 : (3 + 2) = 10$", "30 € al que tiene 2 y 20 € al que tiene 3."], "En el reparto inverso, quien tiene más recibe menos."]]},
/* 6. Porcentajes */
{e: [
 ["Escribe el 7 % en decimal.", "$0,07$"],
 ["¿Cuánto es el 10 % de 350?", "35"],
 ["¿Qué porcentaje es la cuarta parte?", "El 25 %"],
 ["Reparte 90 € de forma directamente proporcional a 1 y 2.", "30 € y 60 €"]],
m: [
 ["Un precio de 100 € sube un 20 % y después baja un 20 %. ¿Cuánto vale al final?", ["Sube y baja lo mismo: 100 €."], 1, ["$100 + 20 = 120$", "$0,20 \\cdot 120 = 24$", "$120 - 24 = 96 \\text{ €}$"], "El segundo 20 % es de 120 €, no de 100 €."],
 ["De 30 alumnos, 12 son chicos. ¿Qué porcentaje son?", ["$\\dfrac{30}{12} \\cdot 100 = 250$"], 1, ["$\\dfrac{12}{30} \\cdot 100 = 40$", "Son el 40 %."], "La parte, arriba. Una parte de la clase no puede pasar del 100 %."]]},
/* 7. Interés simple */
{e: [
 ["¿Cuánto es el 3 % de 2 000 €?", "$0,03 \\cdot 2\\,000 = 60$ €"],
 ["¿Qué parte del año son 6 meses?", "La mitad"],
 ["450 € suben un 10 %. ¿En cuánto se quedan?", "$450 + 45 = 495$ €"],
 ["El 2 % de un número es 30. ¿Qué número es?", "$\\dfrac{100 \\cdot 30}{2} = 1\\,500$"]],
m: [
 ["Guardo 4 000 € al 2 % durante 3 años. ¿Cuánto dinero tendré?", ["$0,02 \\cdot 4\\,000 = 80$", "$4\\,000 + 80 = 4\\,080 \\text{ €}$"], 2, ["$3 \\cdot 80 = 240$", "$4\\,000 + 240 = 4\\,240 \\text{ €}$"], "80 € es lo que gano en un año, y son 3."],
 ["¿Qué interés dan 1 000 € al 5 % en 6 meses?", ["$0,05 \\cdot 1\\,000 = 50$", "$6 \\cdot 50 = 300 \\text{ €}$"], 2, ["$50 : 2 = 25 \\text{ €}$"], "50 € es el interés de un año, y 6 meses son medio."]]},
/* 8. Grifos y trabajo en común */
{e: [
 ["Calcula $\\dfrac{1}{4} + \\dfrac{1}{12}$", "$\\dfrac{4}{12} = \\dfrac{1}{3}$"],
 ["Un grifo llena un depósito en 5 horas. ¿Qué parte llena en una hora?", "$\\dfrac{1}{5}$"],
 ["Calcula $\\dfrac{1}{3} - \\dfrac{1}{6}$", "$\\dfrac{1}{6}$"],
 ["Cada hora se llena $\\dfrac{1}{4}$ de un depósito. ¿Cuánto tarda en llenarse?", "4 horas"]],
m: [
 ["Un grifo llena un depósito en 3 horas y otro en 6. ¿Cuánto tardan los dos juntos?", ["$3 + 6 = 9$", "Tardan 9 horas."], 1, ["$\\dfrac{1}{3} + \\dfrac{1}{6} = \\dfrac{3}{6} = \\dfrac{1}{2}$", "En una hora, medio depósito: tardan 2 horas."], "Los dos juntos tardan menos que el más rápido solo."],
 ["Un grifo llena un depósito en 2 horas y el desagüe lo vacía en 3. Con los dos abiertos, ¿cuánto tarda en llenarse?", ["$\\dfrac{1}{2} + \\dfrac{1}{3} = \\dfrac{5}{6}$", "Algo más de una hora."], 1, ["$\\dfrac{1}{2} - \\dfrac{1}{3} = \\dfrac{1}{6}$", "Tarda 6 horas."], "El desagüe quita agua: su parte se resta."]]}
];
