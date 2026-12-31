/* Batería de 20 para el examen */
(function(){
var B = K.bat;
B(1,"Calcula $2^6$.",["$$2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 2 = 64$$"],"Calcular",64,"","Multiplica 2 seis veces; no es $2 \\cdot 6$.");
B(1,"¿Cómo se escribe $4 \\cdot 4 \\cdot 4 \\cdot 4 \\cdot 4$?",["El 4 se repite 5 veces: $4^5$."],"De producto a potencia",["$4^5$","$5^4$","$4 \\cdot 5$"],"","La base es el número que se repite.");
B(1,"¿Cuál es mayor?",["$2^7 = 128$, $11^2 = 121$ y $5^3 = 125$."],"Comparar",["$2^7$","$11^2$","$5^3$"],"","Calcula las tres.");
B(1,"¿Cuánto vale $8^0 + 8^1$?",["$$8^0 + 8^1 = 1 + 8 = 9$$"],"Exponentes 0 y 1",9,"","Un número elevado a 0 vale 1.");
B(1,"$6\\,300\\,000$ es igual a…",["63 seguido de 5 ceros: $63 \\cdot 10^5$."],"Potencias de 10",["$63 \\cdot 10^5$","$63 \\cdot 10^6$","$63 \\cdot 10^4$"],"","Cuenta los ceros.");
B(1,"Hay 6 estantes, con 6 cajas en cada uno y 6 libros en cada caja. ¿Cuántos libros hay?",["$$6^3 = 216$$Hay <b>216 libros</b>."],"Problema",216,"libros","Es una multiplicación con el mismo factor tres veces.");
B(2,"$5^4 \\cdot 5^3$ es igual a…",[K.mb("5","4 3")],"Misma base",["$5^7$","$5^{12}$","$25^7$"],"","Al multiplicar con la misma base, ¿qué se hace con los exponentes?");
B(2,"$9^8 : 9^2$ es igual a…",[K.mb("9","8 :2")],"Misma base",["$9^6$","$9^4$","$1^6$"],"","Al dividir, los exponentes se restan.");
B(2,"$\\left(2^5\\right)^3$ es igual a…",["$$2^{5 \\cdot 3} = 2^{15}$$"],"Potencia de una potencia",["$2^{15}$","$2^8$","$6^5$"],"","Los exponentes se multiplican.");
B(2,"$2^4 \\cdot 5^4$ es igual a…",["Mismo exponente: multiplico las bases.$$(2 \\cdot 5)^4 = 10^4$$"],"Mismo exponente",["$10^4$","$10^8$","$7^4$"],"","El exponente es el mismo: se multiplican las bases.");
B(2,"Escribe como una sola potencia y calcula: $2^6 \\cdot 2^2 : 2^5$",[K.mb("2","6 2 :5","8")],"Varias operaciones",8,"","Suma los exponentes y después resta.");
B(2,"Calcula $3^2 + 3^3$.",["Es una suma: calculo cada potencia.$$9 + 27 = 36$$"],"Suma de potencias",36,"","No hay regla para sumar potencias.");
B(2,"¿Qué exponente falta? $7^3 \\cdot 7^{\\square} = 7^9$",["$3 + 6 = 9$: falta el <b>6</b>."],"Exponente que falta",6,"","Los exponentes tienen que sumar 9.");
B(3,"Calcula $\\sqrt{169}$.",["$13^2 = 169$: la raíz es <b>13</b>."],"Raíz cuadrada",13,"","Busca un número que al cuadrado dé 169.");
B(3,"$\\sqrt{45}$ está entre…",["$6^2 = 36$ y $7^2 = 49$: entre 6 y 7."],"Raíz entera",["6 y 7","5 y 6","22 y 23"],"","Busca los cuadrados más cercanos a 45.");
for(const [s, r] of [["2 + 3*4^2",50],["(9-5)^2 : 2",8],["√49 + 6*2 - 4",15],["5^2 - 2*(3+1)",17]]) B(3,"Calcula "+K.tex(s),K.op(s),"Operaciones combinadas",r,"","Paréntesis, potencias y raíces, multiplicaciones y divisiones, sumas y restas.");
B(3,"Un suelo cuadrado se cubre con 400 baldosas cuadradas. ¿Cuántas hay en cada lado?",["$$\\sqrt{400} = 20$$Hay <b>20 baldosas</b> en cada lado."],"Problema",20,"baldosas","El lado es la raíz cuadrada del total.");
})();
