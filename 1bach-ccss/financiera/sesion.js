/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Porcentajes e índices de variación */
{e: [
 ["¿Por qué número se multiplica para bajar un 7 %?", "Por $0,93$"],
 ["Calcula $1,2 \\cdot 0,8$", "$0,96$"],
 ["¿Qué tanto por ciento son 12 de 80?", "El 15 %"],
 ["Calcula $36 : 0,9$", "$40$"]],
m: [
 ["Con el 21 % de IVA, algo cuesta 121 €. ¿Cuánto cuesta sin IVA?", ["$121 \\cdot 0,79$", "95,59 €"], 1, ["$121 : 1,21$", "100 €"], "El 21 % se calculó sobre el precio sin IVA."],
 ["Un sueldo sube un 4 % y los precios, un 6 %. ¿Cuánto poder adquisitivo se pierde?", ["$6 - 4 = 2$", "Un 2 %."], 1, ["$1,04 : 1,06 \\approx 0,9811$", "Un 1,89 %."], "Los índices se dividen. Los porcentajes no se restan."],
 ["Un precio sube un 50 % y después baja un 50 %. ¿Cómo queda?", ["Sube y baja lo mismo.", "Queda igual."], 1, ["$1,5 \\cdot 0,5 = 0,75$", "Baja un 25 %."], "El segundo 50 % se calcula sobre una cantidad mayor."]]},
/* 2. Interés simple y compuesto */
{e: [
 ["Calcula $1000 \\cdot 1,05^2$", "$1102,5$"],
 ["¿Qué parte del año son 9 meses?", "$\\dfrac{3}{4}$"],
 ["Despeja $t$ en $1,02^t = 1,5$", "$t = \\dfrac{\\log 1,5}{\\log 1,02}$"],
 ["Un 12 % anual, ¿cuánto es al mes?", "El 1 %"]],
m: [
 ["Halla el interés simple de $3\\,000$ € al 4 % anual durante 90 días.", ["$3000 \\cdot 0,04 \\cdot 90$", "10 800 €"], 1, ["$3000 \\cdot 0,04 \\cdot \\dfrac{90}{360}$", "30 €"], "El tiempo va en años."],
 ["$2\\,000$ € al 6 % anual compuesto, con pagos mensuales, durante 3 años. Halla el capital final.", ["$2000 \\cdot 1,06^{36}$", "16 294,50 €"], 1, ["$2000 \\cdot 1,005^{36}$", "2 393,36 €"], "Si los periodos son meses, el interés también: $0,06 : 12 = 0,005$."],
 ["¿Cuánto tardan $1\\,000$ € en ser $1\\,500$ € al 5 % anual compuesto?", ["$1,05 \\cdot t = 1,5$", "$t \\approx 1,43$"], 1, ["$1,05^t = 1,5$", "$t = \\dfrac{\\log 1,5}{\\log 1,05} \\approx 8,31$"], "El tiempo está en el exponente: hacen falta logaritmos."]]},
/* 3. Anualidades: ahorrar y devolver un préstamo */
{e: [
 ["Calcula $\\dfrac{1,05^2 - 1}{0,05}$", "$2,05$"],
 ["Un 6 % anual, ¿cuánto es al trimestre?", "El 1,5 %"],
 ["¿Cuántos meses son 15 años?", "180"],
 ["Debo $2\\,000$ € al 1 % mensual. ¿Cuántos intereses pago este mes?", "20 €"]],
m: [
 ["Se ingresan 100 € al principio de cada mes durante 5 años. ¿Cuánto valen $a$ y $t$ en la fórmula?", ["$a = 100$", "$t = 5$"], 2, ["$t = 5 \\cdot 12 = 60$"], "Un periodo es un mes. El interés anual también se divide entre 12."],
 ["Debo $6\\,000$ € al 1 % mensual y pago una cuota de 200 €. ¿Cuánto debo después de pagarla?", ["$6000 - 200$", "5 800 €"], 1, ["Intereses: 60 €. Quito $200 - 60 = 140$ € de deuda.", "5 860 €"], "Una parte de la cuota son intereses: no toda quita deuda."]]}
];
