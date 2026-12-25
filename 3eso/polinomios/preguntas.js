/* Batería de 20 para el examen. Las fichas de este tema están en contenido/apN.js: aquí solo hacen falta los nombres de los apartados */
(function(){
var B = K.bat, A = function(t){ return {t: t, d: "", f: [], e: [], o: [], c: []}; };
K.tema("3.º ESO", "3eso.html", "Polinomios", "", [A("Operaciones con polinomios"), A("Identidades notables"), A("División de polinomios y Ruffini"), A("Factorización y fracciones algebraicas")]);
TEMA.num = 4;
B(1, "Reduce $(2x^3 - x + 4) - (x^3 - 3x^2 - x + 1)$", ["El menos cambia todos los signos del segundo.$$2x^3 - x + 4 - x^3 + 3x^2 + x - 1$$$$x^3 + 3x^2 + 3$$"], "Restar", ["$x^3 + 3x^2 + 3$", "$x^3 - 3x^2 - 2x + 5$", "$x^3 + 3x^2 - 2x + 3$"], "", "Cambia todos los signos del que resta.");
B(1, "Multiplica $(x^2 - 2)(x + 3)$", ["$$x^3 + 3x^2 - 2x - 6$$"], "Multiplicar", ["$x^3 + 3x^2 - 2x - 6$", "$x^3 - 6$", "$x^3 + 3x^2 - 2x + 6$"], "", "Todos por todos: son cuatro productos.");
B(1, "¿De qué grado es el producto $(2x^3 - 1)(x^2 + x)$?", ["El término de mayor grado es $2x^3 \\cdot x^2 = 2x^5$."], "Grado", 5, "", "Al multiplicar, los exponentes se suman.");
B(1, "Si $P(x) = x^3 - 4x^2 + 5$, ¿cuánto vale $P(-1)$?", ["$$(-1)^3 - 4 \\cdot (-1)^2 + 5$$$$-1 - 4 + 5 = 0$$", "$-1$ es una raíz de $P(x)$."], "Valor numérico", 0, "", "$(-1)^3 = -1$ y $(-1)^2 = 1$.");
B(1, "Reduce $(x - 2)(x + 5) - 3(x - 1)$", ["$$x^2 + 5x - 2x - 10 - 3x + 3$$$$x^2 - 7$$"], "Combinadas", ["$x^2 - 7$", "$x^2 - 13$", "$x^2 + 6x - 7$"], "", "$-3 \\cdot (-1) = +3$.");
B(2, "Desarrolla $(3x + 4)^2$", ["$$(3x)^2 + 2 \\cdot 3x \\cdot 4 + 4^2$$$$9x^2 + 24x + 16$$"], "Cuadrado de una suma", ["$9x^2 + 24x + 16$", "$9x^2 + 16$", "$9x^2 + 12x + 16$"], "", "No olvides el doble del producto.");
B(2, "Desarrolla $(x^2 - 5)^2$", ["$$\\left(x^2\\right)^2 - 2 \\cdot x^2 \\cdot 5 + 5^2$$$$x^4 - 10x^2 + 25$$"], "Cuadrado de una resta", ["$x^4 - 10x^2 + 25$", "$x^4 - 25$", "$x^4 - 10x^2 - 25$"], "", "El último término va sumando.");
B(2, "Escribe $x^2 - 18x + 81$ como una identidad notable.", ["$81 = 9^2$ y $2 \\cdot x \\cdot 9 = 18x$.$$(x - 9)^2$$"], "Reconocer", ["$(x - 9)^2$", "$(x + 9)(x - 9)$", "$(x + 9)^2$"], "", "¿Es el doble de $x$ por 9 el término del medio?");
B(2, "Escribe $25x^2 - 4$ como un producto.", ["$25x^2 = (5x)^2$ y $4 = 2^2$: diferencia de cuadrados.$$(5x + 2)(5x - 2)$$"], "Reconocer", ["$(5x + 2)(5x - 2)$", "$(5x - 2)^2$", "$(25x + 4)(25x - 4)$"], "", "¿De qué es cuadrado cada término?");
B(2, "Reduce $(x + 3)^2 - (x - 3)^2$", ["$$x^2 + 6x + 9 - (x^2 - 6x + 9)$$$$x^2 + 6x + 9 - x^2 + 6x - 9$$$$12x$$"], "Combinadas", ["$12x$", "$18$", "$0$"], "", "Desarrolla las dos y pon la segunda entre paréntesis.");
B(3, "¿Qué resto da la división $(x^3 - 2x^2 + 3x - 4) : (x - 2)$?", ["Por el teorema del resto, es $P(2)$:$$2^3 - 2 \\cdot 2^2 + 3 \\cdot 2 - 4$$$$8 - 8 + 6 - 4 = 2$$"], "Ruffini", 2, "", "El resto es el valor numérico para $x = 2$.");
B(3, "¿Cuál es el cociente de $(x^3 + 4x^2 + x - 6) : (x + 2)$?", ["Ruffini con $-2$ y los coeficientes 1, 4, 1 y $-6$.", "Sale 1, 2, $-3$ y resto 0.$$x^2 + 2x - 3$$"], "Ruffini", ["$x^2 + 2x - 3$", "$x^2 + 6x + 13$", "$x^2 - 2x + 3$"], "", "$x + 2$ es $x - (-2)$: a la izquierda va $-2$.");
B(3, "¿Qué resto da $x^4 - 3x + 1$ al dividirlo entre $x + 1$?", ["$$(-1)^4 - 3 \\cdot (-1) + 1$$$$1 + 3 + 1 = 5$$"], "Teorema del resto", 5, "", "Sustituye $x = -1$.");
B(3, "Halla $k$ para que la división $(x^3 + kx - 6) : (x - 2)$ sea exacta.", ["El resto, $P(2)$, tiene que ser 0.$$8 + 2k - 6 = 0$$$$2k = -2$$$$k = -1$$"], "Con un parámetro", -1, "", "Iguala $P(2)$ a 0.");
B(3, "¿Cuál es el cociente de $(2x^3 + x^2 - 5x + 3) : (x^2 + x - 1)$?", ["$$2x^3 : x^2 = 2x$$", "Al restar $2x(x^2 + x - 1)$ queda $-x^2 - 3x + 3$.$$-x^2 : x^2 = -1$$", "El cociente es $2x - 1$, y el resto, $-2x + 2$."], "División", ["$2x - 1$", "$2x + 1$", "$2x - 3$"], "", "Divide los primeros términos y resta.");
B(4, "Factoriza $x^2 - 2x - 15$", ["$$x = \\dfrac{2 \\pm \\sqrt{4 + 60}}{2} = \\dfrac{2 \\pm 8}{2}$$", "Las raíces son 5 y $-3$.$$(x - 5)(x + 3)$$"], "Factorizar", ["$(x - 5)(x + 3)$", "$(x + 5)(x - 3)$", "$(x - 5)(x - 3)$"], "", "Si la raíz es $-3$, el factor es $x + 3$.");
B(4, "Factoriza $2x^3 - 8x$", ["Primero, factor común:$$2x(x^2 - 4)$$$$2x(x + 2)(x - 2)$$"], "Factorizar", ["$2x(x + 2)(x - 2)$", "$2x(x - 2)^2$", "$2(x + 2)(x - 2)$"], "", "Saca factor común y mira si queda una identidad.");
B(4, "¿Cuál es un factor de $x^3 + 2x^2 - 5x - 6$?", ["Pruebo con $x = -1$:$$-1 + 2 + 5 - 6 = 0$$", "El resto es 0, así que $x + 1$ es un factor."], "Factorizar", ["$x + 1$", "$x - 1$", "$x + 2$"], "", "Prueba con $x = -1$, $x = 1$ y $x = -2$: el resto tiene que ser 0.");
B(4, "Simplifica $\\dfrac{x^2 - 1}{x^2 + 2x + 1}$", ["$$\\dfrac{(x + 1)(x - 1)}{(x + 1)^2}$$$$\\dfrac{x - 1}{x + 1}$$"], "Simplificar", ["$\\dfrac{x - 1}{x + 1}$", "$\\dfrac{-1}{2x + 1}$", "$\\dfrac{x + 1}{x - 1}$"], "", "Factoriza arriba y abajo antes de tachar.");
B(4, "Suma $\\dfrac{1}{x} + \\dfrac{3}{x + 2}$", ["$$\\dfrac{(x + 2) + 3x}{x(x + 2)}$$$$\\dfrac{4x + 2}{x(x + 2)}$$"], "Sumar fracciones", ["$\\dfrac{4x + 2}{x(x + 2)}$", "$\\dfrac{4}{2x + 2}$", "$\\dfrac{4}{x(x + 2)}$"], "", "Denominador común: $x(x + 2)$.");
})();
