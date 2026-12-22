/* Batería de 20 para el control */
(function(){
var B = K.bat;
B(1,"¿Cuánto vale $4^{-3}$?",["$$4^{-3} = \\dfrac{1}{4^3} = \\dfrac{1}{64}$$"],"Exponente negativo",["$\\dfrac{1}{64}$","$-64$","$-12$"],"","El exponente negativo da la inversa.");
B(1,"¿Cuánto vale $(-5)^{-3}$?",["Base negativa, exponente impar: negativo.$$\\dfrac{1}{(-5)^3} = -\\dfrac{1}{125}$$"],"Exponente negativo",["$-\\dfrac{1}{125}$","$\\dfrac{1}{125}$","$125$"],"","Da la vuelta y mira el signo de la base.");
B(1,"¿Cuánto vale $\\left(\\dfrac{2}{7}\\right)^{-2}$?",["Doy la vuelta.$$\\left(\\dfrac{7}{2}\\right)^2 = \\dfrac{49}{4}$$"],"Fracciones",["$\\dfrac{49}{4}$","$\\dfrac{4}{49}$","$-\\dfrac{4}{49}$"],"","Da la vuelta a la fracción.");
B(1,"Calcula $\\left(\\dfrac{1}{3}\\right)^{-3} - 5^0$.",["$$3^3 - 1 = 27 - 1 = 26$$"],"Combinadas",26,"","La inversa de un tercio es 3.");
B(2,"$2^5 \\cdot 2^{-9} : 2^{-6}$ es igual a…",[K.mb("2","5 -9 :-6")],"Una sola potencia",["$2^2$","$2^{-10}$","$2^{20}$"],"","Restar un exponente negativo es sumarlo.");
B(2,"$\\left(3^{-2}\\right)^4 : 3^{-10}$ es igual a…",["$$3^{-8} : 3^{-10} = 3^{-8-(-10)} = 3^2$$"],"Una sola potencia",["$3^2$","$3^{-18}$","$3^{12}$"],"","Primero multiplica los exponentes del paréntesis.");
B(2,"$8^2 \\cdot 4^3 : 32$ como potencia de 2 es…",["$$2^6 \\cdot 2^6 : 2^5 = 2^7$$"],"Bases distintas",["$2^7$","$2^{12}$","$2^{5}$"],"","$8 = 2^3$, $4 = 2^2$ y $32 = 2^5$.");
B(2,"Simplifica:$$\\dfrac{6^4 \\cdot 3^{-1}}{2^3 \\cdot 9}$$",["$$\\dfrac{2^4 \\cdot 3^4 \\cdot 3^{-1}}{2^3 \\cdot 3^2} = \\dfrac{2^4 \\cdot 3^3}{2^3 \\cdot 3^2}$$","$$2 \\cdot 3 = 6$$"],"Simplificar",6,"","Factoriza el 6 y el 9.");
B(2,"Simplifica: $\\left(a^3 b^{-1}\\right)^2 \\cdot a^{-4} b^5$",["$$a^6 b^{-2} \\cdot a^{-4} b^5 = a^2 b^3$$"],"Con letras",["$a^2 b^3$","$a^{10} b^3$","$a b^{4}$"],"","Quita el paréntesis y junta las letras iguales.");
B(3,"$0,00064$ en notación científica es…",["La coma se mueve 4 lugares: $6,4 \\cdot 10^{-4}$."],"Notación científica",["$6,4 \\cdot 10^{-4}$","$6,4 \\cdot 10^{4}$","$64 \\cdot 10^{-5}$"],"","Número pequeño, exponente negativo, y delante un número entre 1 y 10.");
B(3,"$\\left(5 \\cdot 10^{-3}\\right) \\cdot \\left(7 \\cdot 10^8\\right)$ es igual a…",["$$35 \\cdot 10^5 = 3,5 \\cdot 10^6$$"],"Multiplicar",["$3,5 \\cdot 10^6$","$3,5 \\cdot 10^5$","$3,5 \\cdot 10^4$"],"","35 es mayor que 10.");
B(3,"$\\left(3 \\cdot 10^2\\right) : \\left(6 \\cdot 10^{-4}\\right)$ es igual a…",["$$0,5 \\cdot 10^6 = 5 \\cdot 10^5$$"],"Dividir",["$5 \\cdot 10^5$","$5 \\cdot 10^6$","$2 \\cdot 10^{-2}$"],"","$3 : 6 = 0,5$, que es menor que 1.");
B(3,"$8 \\cdot 10^5 + 6 \\cdot 10^4$ es igual a…",["$$8 \\cdot 10^5 + 0,6 \\cdot 10^5 = 8,6 \\cdot 10^5$$"],"Sumar",["$8,6 \\cdot 10^5$","$14 \\cdot 10^9$","$1,4 \\cdot 10^6$"],"","Ponlas con la misma potencia de 10.");
B(3,"Un grano de arena pesa $4 \\cdot 10^{-3}$ g. ¿Cuántos granos hay en 2 000 g?",["$$\\left(2 \\cdot 10^3\\right) : \\left(4 \\cdot 10^{-3}\\right) = 0,5 \\cdot 10^6 = 5 \\cdot 10^5$$"],"Problema",["$5 \\cdot 10^5$","$5 \\cdot 10^{-1}$","$8 \\cdot 10^0$"],"","Es una división.");
B(4,"Calcula $\\sqrt[4]{1\\,296}$.",["$$\\sqrt[4]{2^4 \\cdot 3^4} = 2 \\cdot 3 = 6$$"],"Raíz factorizando",6,"","Factoriza y divide los exponentes entre 4.");
B(4,"$\\sqrt[5]{3^2}$ es igual a…",["El índice va abajo: $3^{\\tfrac{2}{5}}$."],"Exponente fraccionario",["$3^{\\tfrac{2}{5}}$","$3^{\\tfrac{5}{2}}$","$3^{10}$"],"","El índice es el denominador.");
B(4,"Simplifica $\\sqrt[10]{a^4}$.",["Divido índice y exponente entre 2: $\\sqrt[5]{a^2}$."],"Simplificar el índice",["$\\sqrt[5]{a^2}$","$\\sqrt[6]{a}$","$\\sqrt{a}$"],"","Divide los dos entre el mismo número.");
B(4,"$\\sqrt{200}$ es igual a…",["$$\\sqrt{2^3 \\cdot 5^2} = 2 \\cdot 5 \\cdot \\sqrt{2} = 10\\sqrt{2}$$"],"Sacar factores",["$10\\sqrt{2}$","$20\\sqrt{10}$","$2\\sqrt{10}$"],"","Factoriza 200.");
B(4,"$\\sqrt{3} \\cdot \\sqrt{27}$ es igual a…",["$$\\sqrt{3 \\cdot 27} = \\sqrt{81} = 9$$"],"Producto de raíces",9,"","Mismo índice: multiplica los radicandos.");
B(4,"$\\sqrt{18} + 2\\sqrt{50} - \\sqrt{8}$ es igual a…",["$$3\\sqrt{2} + 2 \\cdot 5\\sqrt{2} - 2\\sqrt{2}$$","$$= 11\\sqrt{2}$$"],"Sumar raíces",["$11\\sqrt{2}$","$6\\sqrt{2}$","$2\\sqrt{60}$"],"","Saca factores para que todas tengan $\\sqrt{2}$.");
})();
