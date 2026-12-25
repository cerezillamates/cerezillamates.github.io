/* Batería de 20 para el examen */
(function(){
var B = K.bat;
B(1,"Calcula $(-3)^3$.",["Exponente impar: negativo.$$(-3)^3 = -27$$"],"El signo",["$-27$","$27$","$-9$"],"","Base negativa y exponente impar.");
B(1,"Calcula $-6^2$.",["Sin paréntesis, el menos queda fuera.$$-6^2 = -36$$"],"El signo",["$-36$","$36$","$-12$"],"","¿El menos está dentro de la potencia?");
B(1,"¿Cuánto vale $\\left(-\\dfrac{2}{3}\\right)^4$?",["Exponente par: positivo.$$\\dfrac{2^4}{3^4} = \\dfrac{16}{81}$$"],"Fracciones",["$\\dfrac{16}{81}$","$-\\dfrac{16}{81}$","$\\dfrac{8}{12}$"],"","Eleva arriba y abajo, y mira si el exponente es par.");
B(1,"¿Cuál es negativo?",["$(-5)^{11}$: base negativa y exponente impar."],"El signo",["$(-5)^{11}$","$(-5)^{8}$","$(-5)^{0}$"],"","Mira si el exponente es par o impar.");
B(1,"Calcula "+K.tex("(-2)^4 - 3^2 + (-1)^7"),K.op("(-2)^4 - 3^2 + (-1)^7"),"Combinar signos",6,"","Calcula cada potencia por separado.");
B(2,"$3^6 \\cdot 3^2 : 3^5$ es igual a…",[K.mb("3","6 2 :5")],"Misma base",["$3^3$","$3^{13}$","$9^3$"],"","Suma y resta exponentes.");
B(2,"$\\left(7^3\\right)^2 \\cdot 7$ es igual a…",["$$7^6 \\cdot 7^1 = 7^7$$"],"Potencia de una potencia",["$7^7$","$7^6$","$7^{5}$"],"","$7 = 7^1$.");
B(2,"$(-12)^4 : 3^4$ es igual a…",["Mismo exponente: divido las bases.$$(-12 : 3)^4 = (-4)^4$$"],"Mismo exponente",["$(-4)^4$","$(-4)^0$","$(-9)^4$"],"","Divide las bases y deja el exponente.");
B(2,"$9 \\cdot 27$ como potencia de 3 es…",["$$3^2 \\cdot 3^3 = 3^5$$"],"Bases distintas",["$3^5$","$3^6$","$3^3$"],"","$9 = 3^2$ y $27 = 3^3$.");
B(2,"Escribe como una sola potencia y calcula: $2^{10} : \\left(2^2\\right)^3$",["$$2^{10} : 2^6 = 2^4 = 16$$"],"Varias operaciones",16,"","Primero la potencia de la potencia.");
B(3,"$5\\,600\\,000$ en notación científica es…",["La coma se mueve 6 lugares: $5,6 \\cdot 10^6$."],"Notación científica",["$5,6 \\cdot 10^6$","$56 \\cdot 10^5$","$5,6 \\cdot 10^5$"],"","El número de delante tiene que estar entre 1 y 10.");
B(3,"Escribe con todas las cifras $8,04 \\cdot 10^4$.",["Muevo la coma 4 lugares: $8,04 \\cdot 10^4 = 80\\,400$."],"Al revés",80400,"","Mueve la coma 4 lugares a la derecha.");
B(3,"$\\left(4 \\cdot 10^3\\right) \\cdot \\left(5 \\cdot 10^4\\right)$ es igual a…",["$$20 \\cdot 10^7 = 2 \\cdot 10^8$$"],"Multiplicar",["$2 \\cdot 10^8$","$2 \\cdot 10^7$","$9 \\cdot 10^7$"],"","20 es mayor que 10: hay que arreglarlo.");
B(3,"¿Cuál es el mayor?",["Miro primero el exponente: $1,2 \\cdot 10^8$."],"Comparar",["$1,2 \\cdot 10^8$","$9,9 \\cdot 10^7$","$8,7 \\cdot 10^6$"],"","Manda el exponente.");
B(4,"Calcula $\\sqrt{256}$.",["$16^2 = 256$: <b>16</b>. O factorizando: $256 = 2^8$ y $\\sqrt{2^8} = 2^4 = 16$."],"Raíz cuadrada",16,"","Factoriza y divide el exponente entre 2.");
B(4,"¿Cuánto vale $\\sqrt[3]{-64}$?",["$(-4)^3 = -64$: vale <b>−4</b>."],"Raíz cúbica",["$-4$","No existe","$-8$"],"","Busca un número que al cubo dé $-64$.");
for(const [s, r] of [["√64 - 3*(-2)^2",["$-4$","$20$","$44$"]],["(7-10)^3 + 5*6",3],["[4^2 - (3+5)] : 2 + √9",7]]) B(4,"Calcula "+K.tex(s),K.op(s),"Operaciones combinadas",r,"","Paréntesis, potencias y raíces, multiplicaciones y divisiones, sumas y restas.");
B(4,"Una plaza cuadrada tiene 900 m². ¿Cuántos metros mide su contorno?",["Lado:$$\\sqrt{900} = 30 \\text{ m}$$","Contorno:$$4 \\cdot 30 = 120 \\text{ m}$$", "El contorno mide <b>120 m</b>."],"Problema",120,"m","Primero el lado.");
})();
