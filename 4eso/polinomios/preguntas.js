/* Batería de 20 para el examen */
(function(){
var B = K.bat, R = String.raw, A = window.ALG;
B(1,"$(2x - 5)^2$ es…",[R`$$4x^2 - 2 \cdot 2x \cdot 5 + 25 = 4x^2 - 20x + 25$$`],"Identidades",["$4x^2 - 20x + 25$","$4x^2 - 25$","$4x^2 - 10x + 25$"],"","El doble del primero por el segundo.");
B(1,"$(x + 3)(x - 1) - x^2$ es…",["$$x^2 + 2x - 3 - x^2 = 2x - 3$$"],"Operar",["$2x - 3$","$4x - 3$","$2x + 3$"],"","Todos por todos y resta $x^2$.");
B(1,R`¿Qué número se pone a la izquierda en Ruffini para dividir entre $x + 4$?`,["El que anula al divisor: $-4$."],"Ruffini",-4,"","¿Con qué valor da 0 el divisor?");
B(1,R`¿Cuál es el resto de $(x^3 - 2x^2 + 5) : (x - 2)$?`,["$$P(2) = 8 - 8 + 5 = 5$$"],"Teorema del resto",5,"","Calcula $P(2)$.");
B(1,R`El cociente de $(x^3 - 7x + 6) : (x - 1)$ es…`,[A.ruffini([1,0,-7,6],1), "$$C(x) = x^2 + x - 6$$"],"Ruffini",["$x^2 + x - 6$","$x^2 - 6x$","$x^2 - x - 6$"],"","Falta la $x^2$: pon un 0.");
B(1,R`Halla $k$ para que $x^2 + kx - 12$ sea divisible entre $x - 3$.`,["$$9 + 3k - 12 = 0$$$$3k = 3$$$$k = 1$$"],"Parámetro",1,"","$P(3) = 0$");
B(1,R`¿Cuál es el grado del cociente de dividir un polinomio de grado 5 entre uno de grado 2?`,["$$5 - 2 = 3$$"],"División",3,"","Los grados se restan.");
B(2,"$4x^2 - 25$ factorizado es…",["Diferencia de cuadrados: $(2x)^2 - 5^2$."],"Identidades",["$(2x + 5)(2x - 5)$","$(2x - 5)^2$","$(4x + 5)(x - 5)$"],"","Suma por diferencia.");
B(2,"$x^3 - 6x^2 + 9x$ factorizado es…",["$$x(x^2 - 6x + 9) = x(x - 3)^2$$"],"Factor común e identidad",["$x(x - 3)^2$","$x(x + 3)(x - 3)$","$x^2(x - 6) + 9$"],"","Primero, factor común.");
B(2,"$x^2 - 2x - 15$ factorizado es…",["Raíces: 5 y −3."],"Grado 2",["$(x - 5)(x + 3)$","$(x + 5)(x - 3)$","$(x - 5)(x - 3)$"],"","Busca las dos raíces.");
B(2,"$3x^2 + 3x - 6$ factorizado es…",["$$3(x^2 + x - 2) = 3(x - 1)(x + 2)$$"],"Con número delante",["$3(x - 1)(x + 2)$","$(x - 1)(x + 2)$","$3(x + 1)(x - 2)$"],"","No pierdas el 3.");
B(2,"$x^3 - x^2 - 4x + 4$ factorizado es…",[A.ruffini([1,-1,-4,4],1),"$$(x - 1)(x^2 - 4) = (x - 1)(x + 2)(x - 2)$$"],"Grado 3",["$(x - 1)(x + 2)(x - 2)$","$(x + 1)(x - 2)^2$","$(x - 1)(x + 4)(x - 1)$"],"","Prueba con $x = 1$.");
B(2,R`¿Cuántas raíces reales distintas tiene $x(x - 2)^2(x^2 + 1)$?`,["Son 0 y 2. $x^2 + 1$ no tiene raíces. Hay <b>2</b>."],"Raíces",2,"","Iguala a 0 cada factor.");
B(2,R`Un polinomio tiene coeficiente principal 2 y raíces 3 y $-1$. Si es de grado 2, ¿cuál es su término independiente?`,["$$2(x - 3)(x + 1) = 2x^2 - 4x - 6$$El término independiente es $-6$."],"Construir",-6,"","$2(x - 3)(x + 1)$");
B(3,R`$\dfrac{x^2 - 16}{2x + 8}$ simplificada es…`,[R`$$\dfrac{(x + 4)(x - 4)}{2(x + 4)} = \dfrac{x - 4}{2}$$`],"Simplificar",[R`$\dfrac{x - 4}{2}$`,R`$\dfrac{x + 4}{2}$`,R`$\dfrac{x - 2}{2}$`],"","Factoriza arriba y abajo.");
B(3,R`¿Cuál de estas fracciones se puede simplificar?`,[R`$\dfrac{x(x + 1)}{x}$: la $x$ es un factor.`],"Simplificar",[R`$\dfrac{x(x + 1)}{x}$`,R`$\dfrac{x + 1}{x}$`,R`$\dfrac{x}{x + 1}$`],"","Solo se tachan factores.");
B(3,R`$\dfrac{x}{x - 3} \cdot \dfrac{x^2 - 9}{x^2}$ es…`,[R`$$\dfrac{x(x + 3)(x - 3)}{(x - 3)x^2} = \dfrac{x + 3}{x}$$`],"Multiplicar",[R`$\dfrac{x + 3}{x}$`,R`$\dfrac{x - 3}{x}$`,"$x + 3$"],"","Factoriza antes de multiplicar.");
B(3,R`$\dfrac{4x}{x + 1} : \dfrac{2x^2}{x^2 - 1}$ es…`,[R`$$\dfrac{4x(x + 1)(x - 1)}{(x + 1) \cdot 2x^2} = \dfrac{2(x - 1)}{x}$$`],"Dividir",[R`$\dfrac{2(x - 1)}{x}$`,R`$\dfrac{2(x + 1)}{x}$`,"$2x(x - 1)$"],"","En cruz.");
B(3,R`$\dfrac{1}{x} + \dfrac{1}{x^2}$ es…`,[R`$$\dfrac{x}{x^2} + \dfrac{1}{x^2} = \dfrac{x + 1}{x^2}$$`],"Sumar",[R`$\dfrac{x + 1}{x^2}$`,R`$\dfrac{2}{x^2 + x}$`,R`$\dfrac{2}{x^2}$`],"","El mcm es $x^2$.");
B(3,R`$\dfrac{x + 4}{x - 1} - \dfrac{x - 6}{x - 1}$ vale $\dfrac{k}{x - 1}$. ¿Cuánto vale $k$?`,["$$x + 4 - (x - 6) = x + 4 - x + 6 = 10$$"],"Restar",10,"","Paréntesis en el segundo numerador.");
})();
