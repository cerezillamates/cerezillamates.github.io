/* Batería de 20 para el examen. Las fichas de este tema están en contenido/apN.js: aquí solo hacen falta los nombres de los apartados */
(function(){
var B = K.bat, A = function(t){ return {t: t, d: "", f: [], e: [], o: [], c: []}; };
K.tema("2.º ESO", "2eso.html", "Polinomios", "", [A("Lenguaje algebraico"), A("Monomios"), A("Polinomios"), A("Identidades notables y factor común")]);
TEMA.num = 6;
B(1, "¿Cómo se escribe «el doble de un número, menos 5»?", ["El número es $x$; su doble, $2x$. Y al doble le resto 5.$$2x - 5$$"], "Del español al álgebra", ["$2x - 5$", "$2(x - 5)$", "$x^2 - 5$"], "", "Primero el doble y después la resta.");
B(1, "¿Cómo se escribe «la mitad de la suma de un número y 6»?", ["La mitad es de toda la suma.$$\\dfrac{x + 6}{2}$$"], "Del español al álgebra", ["$\\dfrac{x + 6}{2}$", "$\\dfrac{x}{2} + 6$", "$2(x + 6)$"], "", "¿De qué es la mitad?");
B(1, "Halla el valor de $2x^2 - 5x - 1$ para $x = -3$.", ["$$2 \\cdot (-3)^2 - 5 \\cdot (-3) - 1$$$$18 + 15 - 1 = 32$$"], "Valor numérico", 32, "", "Pon el $-3$ entre paréntesis.");
B(1, "Reduce $6x + 4 - 2x + 3$", ["Las $x$ con las $x$ y los números con los números.$$4x + 7$$"], "Reducir", ["$4x + 7$", "$11x$", "$8x + 7$"], "", "Junta solo lo que es igual.");
B(2, "Reduce $5x^2 - 8x^2 + 2x^2$", ["$5 - 8 + 2 = -1$. La parte literal no cambia.$$-x^2$$"], "Sumar monomios", ["$-x^2$", "$-x^6$", "$15x^2$"], "", "Opera solo los coeficientes.");
B(2, "Multiplica $-3x^2 \\cdot 4x^3$", ["Números con números, y los exponentes se suman.$$-12x^5$$"], "Multiplicar monomios", ["$-12x^5$", "$-12x^6$", "$x^5$"], "", "Los exponentes se suman.");
B(2, "Simplifica $\\dfrac{18x^5}{-6x^2}$", ["$18 : (-6) = -3$, y los exponentes se restan.$$-3x^3$$"], "Dividir monomios", ["$-3x^3$", "$3x^3$", "$-12x^3$"], "", "Primero el signo.");
B(2, "Calcula $(-3x^3)^2$", ["Se elevan el $-3$ y la $x^3$.$$(-3)^2 \\cdot \\left(x^3\\right)^2 = 9x^6$$"], "Potencia de un monomio", ["$9x^6$", "$-9x^6$", "$9x^5$"], "", "El signo también se eleva.");
B(3, "¿De qué grado es $3x^2 - 5x^4 + x - 7$?", ["El mayor exponente es 4."], "Grado", 4, "", "No siempre está ordenado.");
B(3, "Si $P(x) = x^3 - 2x + 4$, ¿cuánto vale $P(-2)$?", ["$$(-2)^3 - 2 \\cdot (-2) + 4$$$$-8 + 4 + 4 = 0$$"], "Valor numérico", 0, "", "$(-2)^3$ es $-8$.");
B(3, "Reduce $(3x^2 - x + 5) - (x^2 + 4x - 2)$", ["El menos cambia todos los signos del segundo.$$3x^2 - x + 5 - x^2 - 4x + 2$$$$2x^2 - 5x + 7$$"], "Restar polinomios", ["$2x^2 - 5x + 7$", "$2x^2 + 3x + 3$", "$2x^2 - 5x + 3$"], "", "Cambia todos los signos del que resta.");
B(3, "Multiplica $2x(x^2 - 3x + 4)$", ["$2x$ multiplica a los tres términos.$$2x^3 - 6x^2 + 8x$$"], "Monomio por polinomio", ["$2x^3 - 6x^2 + 8x$", "$2x^3 - 3x + 4$", "$2x^3 - 6x^2 + 4$"], "", "El de fuera multiplica a todos los de dentro.");
B(3, "Multiplica $(x - 3)(x + 5)$", ["Todos por todos:$$x^2 + 5x - 3x - 15$$$$x^2 + 2x - 15$$"], "Polinomio por polinomio", ["$x^2 + 2x - 15$", "$x^2 - 15$", "$x^2 - 2x - 15$"], "", "Son cuatro productos.");
B(3, "Reduce $3(x^2 - 2) - (x - 1)(x + 2)$", ["$$3x^2 - 6 - (x^2 + 2x - x - 2)$$$$3x^2 - 6 - x^2 - x + 2$$$$2x^2 - x - 4$$"], "Operaciones combinadas", ["$2x^2 - x - 4$", "$2x^2 + x - 8$", "$2x^2 - x - 8$"], "", "Primero los productos; después, el menos cambia todos los signos.");
B(4, "Desarrolla $(x + 6)^2$", ["$$x^2 + 2 \\cdot x \\cdot 6 + 6^2$$$$x^2 + 12x + 36$$"], "Cuadrado de una suma", ["$x^2 + 12x + 36$", "$x^2 + 36$", "$x^2 + 6x + 36$"], "", "No olvides el doble del primero por el segundo.");
B(4, "Desarrolla $(2x - 5)^2$", ["$$(2x)^2 - 2 \\cdot 2x \\cdot 5 + 5^2$$$$4x^2 - 20x + 25$$"], "Cuadrado de una resta", ["$4x^2 - 20x + 25$", "$4x^2 - 25$", "$2x^2 - 20x + 25$"], "", "$(2x)^2$ es $4x^2$.");
B(4, "Desarrolla $(3x + 2)(3x - 2)$", ["$$(3x)^2 - 2^2$$$$9x^2 - 4$$"], "Suma por diferencia", ["$9x^2 - 4$", "$9x^2 + 4$", "$9x^2 - 12x + 4$"], "", "Suma por diferencia: diferencia de cuadrados.");
B(4, "Saca todo el factor común posible en $8x^3 - 12x^2 + 4x$", ["En los tres términos se repite $4x$.$$4x(2x^2 - 3x + 1)$$"], "Factor común", ["$4x(2x^2 - 3x + 1)$", "$4x(2x^2 - 3x)$", "$4(2x^3 - 3x^2 + x)$"], "", "Al sacar $4x$ del último término queda un 1.");
B(4, "Descompón en factores $x^2 - 49$", ["Es una diferencia de cuadrados: $x^2$ y $7^2$.$$(x + 7)(x - 7)$$"], "Descomponer", ["$(x + 7)(x - 7)$", "$(x - 7)^2$", "$x(x - 49)$"], "", "¿De qué número es cuadrado el 49?");
B(4, "Descompón en factores $x^3 - 4x$", ["Factor común $x$, y queda una diferencia de cuadrados.$$x(x^2 - 4)$$$$x(x + 2)(x - 2)$$"], "Descomponer", ["$x(x + 2)(x - 2)$", "$x(x - 2)^2$", "$(x^2 + 2)(x - 2)$"], "", "Primero, factor común.");
})();
