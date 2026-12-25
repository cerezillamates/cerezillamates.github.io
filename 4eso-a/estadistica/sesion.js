/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */
window.SESION = [
/* 1. Tablas y parámetros */
{e: [
 ["Halla la media de 4, 6, 7 y 3", "5"],
 ["Halla la mediana de 9, 3, 5, 8 y 4", "5"],
 ["¿Qué porcentaje son 6 de 40?", "El 15 %"],
 ["Calcula $\\sqrt{40 - 6^2}$", "$2$"]],
m: [
 ["2 estudiantes tienen un 5 y 8 tienen un 10. Halla la media.", ["Sumo las dos notas y divido entre 2.", "$7,5$"], 1, ["$\\dfrac{5 \\cdot 2 + 10 \\cdot 8}{10} = 9$"], "Cada nota cuenta tantas veces como sale. Hay 10 estudiantes."],
 ["Halla la marca de clase del intervalo $[20, 30)$.", ["$30 - 20$", "$10$"], 1, ["$\\dfrac{20 + 30}{2} = 25$"], "10 es lo que mide el intervalo. La marca es el centro."],
 ["Con $N = 10$, $\\bar{x} = 6$ y la suma de $x_i^2 \\cdot f_i$ igual a 400, halla la desviación típica.", ["$\\dfrac{400}{10} - 6 = 34$", "$\\sigma = \\sqrt{34} \\approx 5,83$"], 1, ["$\\dfrac{400}{10} - 6^2 = 4$", "$\\sigma = \\sqrt{4} = 2$"], "Se resta la media al cuadrado."]]},
/* 2. Cuartiles y diagrama de caja */
{e: [
 ["Ordena de menor a mayor: 12, 7, 15, 9 y 7", "7, 7, 9, 12 y 15"],
 ["Halla la mediana de 3, 5, 8 y 10", "$6,5$"],
 ["¿Qué porcentaje es la cuarta parte?", "El 25 %"],
 ["Halla la media de 2, 4 y 9", "5"]],
m: [
 ["Halla la mediana de 6, 2, 9, 4 y 7.", ["El del centro es el 9.", "$Me = 9$"], 1, ["Ordenados: 2, 4, 6, 7, 9.", "$Me = 6$"], "Antes de buscar el centro hay que ordenar los datos."],
 ["En un diagrama de caja, la mitad derecha de la caja es más larga que la izquierda. ¿Dónde hay más datos?", ["La derecha es más larga.", "Hay más datos en la derecha."], 2, ["Hay los mismos: un 25 % en cada lado."], "Más larga quiere decir que los datos están más separados."],
 ["Mínimo 2, $Q_1 = 5$, $Q_3 = 11$ y máximo 20. Halla el recorrido intercuartílico.", ["$20 - 2$", "$18$"], 1, ["$11 - 5$", "$6$"], "Se restan los cuartiles. $20 - 2$ es el recorrido."]]},
/* 3. Dos variables */
{e: [
 ["¿Qué porcentaje son 18 de 25?", "El 72 %"],
 ["Halla el valor de $0,5x + 3$ para $x = 8$", "$7$"],
 ["Resuelve $0,5x + 3 = 10$", "$x = 14$"],
 ["Una recta tiene pendiente $-2$. ¿Crece o decrece?", "Decrece"]],
m: [
 ["Hay 40 chicas y 60 chicos. Hacen deporte 30 chicas y 35 chicos. ¿Qué tanto por ciento de las chicas hace deporte?", ["$\\dfrac{30}{100} = 0,30$", "El 30 %."], 1, ["$\\dfrac{30}{40} = 0,75$", "El 75 %."], "«De las chicas»: el total son las 40 chicas."],
 ["Con $r = -0,95$, ¿cómo es la correlación?", ["Negativa: al subir una, baja la otra.", "Débil, porque es menor que 0."], 2, ["Fuerte, porque está cerca de $-1$."], "Débil es cerca de 0. El signo solo dice si sube o baja."],
 ["Los meses en que se venden más helados hay más quemaduras de sol. ¿Los helados queman?", ["Las dos cosas suben a la vez.", "Los helados son la causa."], 2, ["La causa de las dos es el verano."], "Que dos variables suban juntas no quiere decir que una provoque la otra."]]}
];
