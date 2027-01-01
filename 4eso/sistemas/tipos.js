/* Sistemas e inecuaciones: una ficha por tipo de problema */
(function(){
var R = String.raw, F = K.fl, C = K.co, A = K.ra, O = K.ob, T = TEMA.apartados;
K.tipos(1, [
["Sustitución", F(["Despejo en la más fácil", "Sustituyo en la otra", "Resuelvo", "Hallo la otra incógnita"]) + C(["Así", R`$$\left\{\begin{aligned}x + y &= 5\\x \cdot y &= 6\end{aligned}\right.$$$$y = 5 - x$$$$x(5 - x) = 6$$$$x^2 - 5x + 6 = 0$$`], ["Soluciones", R`$$x = 2 \qquad y = 3$$$$x = 3 \qquad y = 2$$Van por parejas: $(2, 3)$ y $(3, 2)$.`]) + O("La $y$ se calcula en la ecuación despejada."), 0, "e1 c2 c3 c5 c6"],
["Reducción", F(["Mismos términos en las dos", "Coeficientes iguales con distinto signo", "Sumo"]) + C(["Lineal", R`$$\left\{\begin{aligned}2x + y &= 7\\3x - y &= 8\end{aligned}\right.$$$$5x = 15$$$$x = 3 \qquad y = 1$$`], ["Con cuadrados", R`$$\left\{\begin{aligned}x^2 + y^2 &= 13\\x^2 - y^2 &= 5\end{aligned}\right.$$$$2x^2 = 18 \qquad x = \pm 3$$$$y^2 = 4 \qquad y = \pm 2$$`]) + O("Con cuadrados pueden salir 4 soluciones."), 0, "e4 e2 c1 c4"],
["Problemas", F(["Qué es $x$ y qué es $y$", "Una ecuación por dato", "Resuelvo", "¿Tiene sentido?", "Frase"]) + C(["Rectángulos", TABLA([["Perímetro","$2x + 2y$"],["Área",R`$x \cdot y$`],["Diagonal","$x^2 + y^2 = d^2$"]])], ["Mezclas", TABLA([["","Litros","€/L","Total"],["A","$x$","6","$6x$"],["B","$y$","2","$2y$"]])]) + O("Una medida no puede ser negativa."), 0, "e3 c7 c8"]],
{ojo:["Escribe las soluciones por parejas, no todas las $x$ por un lado y todas las $y$ por otro."], truco:["Cada solución de un sistema es un punto donde se cortan las dos gráficas."]});
K.tipos(2, [
["Resolver", F(["Paréntesis y denominadores", "La $x$ a un lado", "Despejo", "Intervalo"]) + C(["", R`$$7 - 3x \ge 1$$$$-3x \ge -6$$$$x \le 2$$$$(-\infty, 2]$$`]) + O("Al multiplicar o dividir por un <b>negativo</b>, el signo se da la vuelta."), L.int(-3, 5, [[null, 2, 0, 1, "azul"]]), "e1 e2 e3 c1 c2 c3 c4 c5 c6 c7"],
["Problemas", F(["Qué es $x$", "Escribo la inecuación", "Resuelvo", "Frase"]) + C(["Traducir", TABLA([["al menos",R`$\ge$`],["como mucho",R`$\le$`],["más de, más caro","$>$"],["menos de, más barato","$<$"]])], ["Así", R`Tengo 50 €. Entrada, 8 €; cada viaje, 3 €:$$8 + 3x \le 50$$$$x \le 14$$Como mucho, 14 viajes.`]), 0, "e4 c8"]],
{ojo:["Si se va la $x$: $2 > -3$ es cierto, valen todos; $-4 < -7$ es falso, ninguno."], truco:["Prueba un número de tu solución en la inecuación del principio."]});
K.tipos(3, [
["Con la parábola", F(["Todo a un lado", "Raíces", "Dibujo la parábola", "Elijo"]) + A([R`$> 0$`, "por encima del eje X", "v"], [R`$< 0$`, "por debajo", "r"]) + C(["", R`$$x^2 - x - 6 < 0$$$$(-2, 3)$$Al revés, con esa solución:$$(x + 2)(x - 3) < 0$$`]) + O("Sin raíces, la parábola está entera a un lado: o siempre o nunca. Con raíz doble, solo la toca."), T[2].fichas[0].g, "e1 e2 e3 c1 c2 c3 c4 c5 c7 c8"],
["Productos y cocientes", F(["Un 0 a un lado", "Factorizo", "Tabla de signos", "Elijo"]) + C([R`$\dfrac{x - 2}{x + 1} \ge 0$`, L.sg(["-1","2"],[["$x - 2$","--+"],["$x + 1$","-++"],["Cociente","+-+"]]) + R`$$(-\infty, -1) \cup [2, +\infty)$$`], ["Los extremos", "<ul><li>Lo que anula arriba entra con $\\ge$ o $\\le$.</li><li>Lo que anula abajo, nunca.</li></ul>"]) + O("No multipliques por el denominador: no sabes su signo."), 0, "e4 e5 c6"]],
{ojo:["$x^2 < 16$ no es $x < 4$: es $-4 < x < 4$."], truco:["En vez de la tabla, puedes probar un número de cada zona."]});
K.tipos(4, [
["Con una incógnita", F(["Resuelvo cada una", "Las dibujo en la misma recta", "Lo común"]) + C(["", R`$$x \ge -2 \; \text{ y } \; x < 4$$$$[-2, 4)$$`]) + O("En $-1 < 2x + 3 \\le 9$ puedes hacer lo mismo en las tres partes. Si no hay zona común, no tiene solución."), T[3].fichas[0].g, "e1 e2 c1 c2 c3 c4 c5 c8"],
["Con dos incógnitas", F(["Dibujo cada recta", "Pruebo $(0, 0)$", "Pinto el lado que cumple", "Zona común"]) + O(R`Con $<$ o $>$, la recta va a trazos: no entra. Si pasa por $(0, 0)$, pruebo otro punto.`), T[3].fichas[1].g, "e3 c6 c7"]],
{ojo:["Un punto es solución del sistema si cumple <b>todas</b>."], truco:["Usa un color para cada inecuación: la solución es donde se juntan."]});
})();
