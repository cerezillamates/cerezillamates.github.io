/* Batería de 20 para el examen. Las fichas de este tema están en contenido/apN.js: aquí solo hacen falta los nombres de los apartados */
(function(){
var B = K.bat, A = function(t){ return {t: t, d: "", f: [], e: [], o: [], c: []}; };
K.tema("2.º ESO", "2eso.html", "Ecuaciones", "", [A("Ecuaciones de primer grado"), A("Ecuaciones con denominadores"), A("Ecuaciones de segundo grado"), A("Problemas con ecuaciones")]);
TEMA.num = 7;
B(1, "Resuelve $7x - 4 = 3x + 12$", ["$$7x - 3x = 12 + 4$$$$4x = 16$$$$x = 4$$"], "Primer grado", 4, "", "Las $x$ a un lado y los números al otro.");
B(1, "Resuelve $5 - 2x = 11$", ["$$-2x = 11 - 5$$$$-2x = 6$$$$x = \\dfrac{6}{-2} = -3$$"], "Primer grado", -3, "", "El $-2$ pasa dividiendo con su signo.");
B(1, "Resuelve $3(x - 2) = 5x + 8$", ["$$3x - 6 = 5x + 8$$$$3x - 5x = 8 + 6$$$$-2x = 14$$$$x = -7$$"], "Con paréntesis", -7, "", "Quita primero el paréntesis.");
B(1, "Resuelve $4(2x - 1) - 3(x + 2) = 2x + 5$", ["$$8x - 4 - 3x - 6 = 2x + 5$$$$5x - 10 = 2x + 5$$$$3x = 15$$$$x = 5$$"], "Con paréntesis", 5, "", "El $-3$ multiplica a los dos: $-3x - 6$.");
B(1, "¿Cuántas soluciones tiene $2(x + 3) = 2x + 1$?", ["$$2x + 6 = 2x + 1$$$$2x - 2x = 1 - 6$$$$0 = -5$$", "Es falso: no tiene solución."], "Cuántas soluciones", ["Ninguna", "Una", "Infinitas"], "", "Si se van las $x$, mira si lo que queda es verdad.");
B(2, "Resuelve $\\dfrac{x}{2} + \\dfrac{x}{3} = 10$", ["Multiplico todo por 6:$$3x + 2x = 60$$$$5x = 60$$$$x = 12$$"], "Denominadores", 12, "", "El mcm de 2 y 3 es 6. El 10 también se multiplica.");
B(2, "Resuelve $\\dfrac{x + 1}{3} = \\dfrac{x - 2}{2}$", ["Multiplico todo por 6:$$2(x + 1) = 3(x - 2)$$$$2x + 2 = 3x - 6$$$$-x = -8$$$$x = 8$$"], "Denominadores", 8, "", "Multiplica todo por 6.");
B(2, "Resuelve $x - \\dfrac{x - 1}{4} = 4$", ["Multiplico todo por 4:$$4x - (x - 1) = 16$$$$4x - x + 1 = 16$$$$3x = 15$$$$x = 5$$"], "Denominadores", 5, "", "El menos cambia los dos signos del numerador.");
B(2, "Resuelve $\\dfrac{3x}{4} - \\dfrac{1}{2} = \\dfrac{x}{2} + 1$", ["Multiplico todo por 4:$$3x - 2 = 2x + 4$$$$3x - 2x = 4 + 2$$$$x = 6$$"], "Denominadores", 6, "", "El mcm es 4, y el 1 también se multiplica.");
B(3, "Resuelve $3x^2 - 27 = 0$", ["$$3x^2 = 27$$$$x^2 = 9$$$$x = \\pm 3$$"], "Incompleta", ["$x = 3$ y $x = -3$", "$x = 3$", "$x = 9$ y $x = -9$"], "", "Al hacer la raíz salen dos soluciones.");
B(3, "Resuelve $x^2 + 7x = 0$", ["$$x(x + 7) = 0$$", "O $x = 0$, o $x + 7 = 0$."], "Incompleta", ["$x = 0$ y $x = -7$", "$x = -7$", "$x = 0$ y $x = 7$"], "", "Saca factor común.");
B(3, "Resuelve $x^2 - 7x + 10 = 0$", ["$$x = \\dfrac{7 \\pm \\sqrt{49 - 40}}{2} = \\dfrac{7 \\pm 3}{2}$$", "Salen $x = 5$ y $x = 2$."], "Con la fórmula", ["$x = 5$ y $x = 2$", "$x = -5$ y $x = -2$", "$x = 10$ y $x = 1$"], "", "$b = -7$, así que $-b = 7$.");
B(3, "Resuelve $2x^2 - 5x - 3 = 0$", ["$$x = \\dfrac{5 \\pm \\sqrt{25 + 24}}{4} = \\dfrac{5 \\pm 7}{4}$$", "Salen $x = 3$ y $x = -\\dfrac{1}{2}$."], "Con la fórmula", ["$x = 3$ y $x = -\\dfrac{1}{2}$", "$x = -3$ y $x = \\dfrac{1}{2}$", "$x = 6$ y $x = -1$"], "", "Se divide entre $2a$, que es 4.");
B(3, "Resuelve $x(x + 2) = 24$", ["$$x^2 + 2x - 24 = 0$$$$x = \\dfrac{-2 \\pm \\sqrt{4 + 96}}{2} = \\dfrac{-2 \\pm 10}{2}$$", "Salen $x = 4$ y $x = -6$."], "Ordenar antes", ["$x = 4$ y $x = -6$", "$x = 24$ y $x = 22$", "$x = -4$ y $x = 6$"], "", "Quita el paréntesis e iguala a 0.");
B(4, "La suma de tres números consecutivos es 72. ¿Cuál es el menor?", ["$$x + x + 1 + x + 2 = 72$$$$3x + 3 = 72$$$$x = 23$$", "El menor es el 23."], "Números", 23, "", "Si el menor es $x$, los otros son $x + 1$ y $x + 2$.");
B(4, "Ana tiene el doble de dinero que Luis. Entre los dos tienen 48 €. ¿Cuánto tiene Luis?", ["Luis tiene $x$ y Ana, $2x$.$$x + 2x = 48$$$$x = 16$$", "Luis tiene 16 €."], "Dinero", 16, "€", "Llama $x$ a lo que tiene Luis.");
B(4, "Un padre tiene 38 años y su hija, 10. ¿Dentro de cuántos años tendrá el padre el triple que la hija?", ["$$38 + x = 3(10 + x)$$$$38 + x = 30 + 3x$$$$8 = 2x$$$$x = 4$$", "Dentro de 4 años: 42 y 14."], "Edades", 4, "años", "Los años pasan para los dos.");
B(4, "El largo de un rectángulo mide 4 cm más que el ancho. El perímetro es 36 cm. ¿Cuánto mide el ancho?", ["$$2x + 2(x + 4) = 36$$$$4x + 8 = 36$$$$x = 7$$", "El ancho mide 7 cm."], "Geometría", 7, "cm", "El perímetro son los cuatro lados.");
B(4, "La tercera parte de un número más su quinta parte suman 16. ¿Cuál es el número?", ["$$\\dfrac{x}{3} + \\dfrac{x}{5} = 16$$$$5x + 3x = 240$$$$x = 30$$", "Es el 30."], "Partes de un número", 30, "", "Escribe la tercera parte como $\\dfrac{x}{3}$.");
B(4, "El producto de un número natural por el siguiente es 72. ¿Cuál es el número?", ["$$x(x + 1) = 72$$$$x^2 + x - 72 = 0$$$$x = \\dfrac{-1 \\pm 17}{2}$$", "Salen 8 y $-9$. Es natural: el 8."], "Segundo grado", 8, "", "El siguiente de $x$ es $x + 1$.");
})();
