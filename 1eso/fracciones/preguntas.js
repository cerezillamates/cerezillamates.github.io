/* Batería de 20 para el examen */
(function(){
var B = K.bat, f = (a, b) => `$${K.fr(a,b)}$`;
B(1,"¿Qué fracción está pintada?",["Hay 7 partes iguales y 4 están pintadas: $\\dfrac{4}{7}$."],"Leer un dibujo",[f(4,7),f(4,3),f(3,7)],"","Abajo va el total de partes.",K.barras([[4,7,"?"]]));
B(1,"Calcula $\\dfrac{3}{5}$ de 40.",[K.de(3,5,40)],"Fracción de una cantidad",24,"","Divide entre el denominador y multiplica por el numerador.");
B(1,"¿Cuál es mayor que 1?",["Numerador mayor que denominador: $\\dfrac{9}{8}$."],"Propias e impropias",[f(9,8),f(8,9),f(8,8)],"","Compara el numerador con el denominador.");
B(1,"En una clase de 30 alumnos, $\\dfrac{2}{5}$ llevan gafas. ¿Cuántos <b>no</b> llevan gafas?",["Llevan gafas:"+K.de(2,5,30),"No llevan:$$30 - 12 = 18$$No llevan gafas <b>18 alumnos</b>."],"Fracción de una cantidad",18,"alumnos","Calcula primero los que sí llevan.");
B(1,"$\\dfrac{17}{5}$ es igual a…",["$17 : 5$ da 3 y sobran 2: $3 + \\dfrac{2}{5}$."],"Entero más fracción",["$3 + \\dfrac{2}{5}$","$2 + \\dfrac{3}{5}$","$3 + \\dfrac{5}{2}$"],"","Haz la división 17 entre 5.");
B(2,"Simplifica $\\dfrac{18}{30}$ hasta la fracción irreducible.",["El MCD de 18 y 30 es 6.$$\\dfrac{18}{30} = \\dfrac{3}{5}$$"],"Simplificar",[f(3,5),f(9,15),f(2,3)],"","Divide arriba y abajo hasta que no se pueda más.");
B(2,"¿Qué número falta? $\\dfrac{5}{6} = \\dfrac{\\square}{24}$",["$24 : 6 = 4$ y $5 \\cdot 4 = 20$."],"Completar",20,"","¿Por cuánto se ha multiplicado el 6?");
B(2,"¿Cuál es equivalente a $\\dfrac{4}{10}$?",["Divido entre 2: $\\dfrac{2}{5}$. Y $4 \\cdot 5 = 10 \\cdot 2$."],"Equivalentes",[f(2,5),f(4,5),f(1,3)],"","Comprueba con el producto en cruz.");
B(2,"¿Cuál es el orden correcto?",["Con denominador 12: $\\dfrac{2}{3} = \\dfrac{8}{12}$, $\\dfrac{3}{4} = \\dfrac{9}{12}$ y $\\dfrac{5}{12}$.","$$\\dfrac{5}{12} < \\dfrac{2}{3} < \\dfrac{3}{4}$$"],"Ordenar",["$\\dfrac{5}{12} < \\dfrac{2}{3} < \\dfrac{3}{4}$","$\\dfrac{2}{3} < \\dfrac{3}{4} < \\dfrac{5}{12}$","$\\dfrac{5}{12} < \\dfrac{3}{4} < \\dfrac{2}{3}$"],"","Pasa todas a denominador 12.");
B(2,"¿Cuál es mayor?",["Mismo numerador: es mayor la de menor denominador, $\\dfrac{3}{5}$."],"Comparar",[f(3,5),f(3,7),f(3,8)],"","Tienen el mismo numerador: ¿qué trozos son más grandes?");
B(3,"Calcula "+K.tex("4/9 + 2/9")+" y simplifica.",K.suma("4/9 + 2/9"),"Mismo denominador",[f(2,3),f(6,18),f(8,9)],"","El denominador no cambia.");
B(3,"Calcula "+K.tex("3/4 + 2/5"),K.suma("3/4 + 2/5"),"Distinto denominador",[f(23,20),f(5,9),f(5,20)],"","El mcm de 4 y 5 es 20.");
B(3,"Calcula "+K.tex("5/6 - 1/4"),K.suma("5/6 - 1/4"),"Distinto denominador",[f(7,12),f(4,2),f(7,24)],"","Busca el mcm de 6 y 4.");
B(3,"Calcula "+K.tex("4 - 2/3"),K.suma("4 - 2/3"),"Con un entero",[f(10,3),f(2,3),f(14,3)],"","$4 = \\dfrac{12}{3}$.");
B(3,"He gastado $\\dfrac{1}{3}$ del dinero en un libro y $\\dfrac{1}{2}$ en una camiseta. ¿Qué fracción me queda?",["Gastado:$$\\dfrac{1}{3} + \\dfrac{1}{2} = \\dfrac{2}{6} + \\dfrac{3}{6} = \\dfrac{5}{6}$$","Queda:$$1 - \\dfrac{5}{6} = \\dfrac{1}{6}$$Me queda $\\dfrac{1}{6}$ del dinero."],"Lo que queda",[f(1,6),f(5,6),f(3,5)],"","Suma lo gastado y réstalo de 1.");
B(4,"Calcula y simplifica "+K.tex("3/8 * 4/9"),K.por(3,8,4,9),"Multiplicar",[f(1,6),f(7,17),f(27,32)],"","Numerador por numerador, denominador por denominador.");
B(4,"Calcula y simplifica "+K.tex("2/3 : 5/6"),K.entre(2,3,5,6),"Dividir",[f(4,5),f(5,9),f(5,4)],"","Multiplica en cruz.");
B(4,"¿Cuántos vasos de $\\dfrac{1}{3}$ de litro se llenan con 5 litros?",["$$5 : \\dfrac{1}{3} = \\dfrac{5 \\cdot 3}{1} = 15$$Se llenan <b>15 vasos</b>."],"¿Cuántas veces cabe?",15,"vasos","Es una división.");
B(4,"Un saco pesa $\\dfrac{5}{2}$ kg. ¿Cuántos kilos pesan 8 sacos?",["$$8 \\cdot \\dfrac{5}{2} = \\dfrac{40}{2} = 20$$Pesan <b>20 kg</b>."],"Problema",20,"kg","Es una multiplicación.");
B(4,"¿Cuánto es un tercio de $\\dfrac{3}{5}$?",["«Un tercio de» es multiplicar por $\\dfrac{1}{3}$.",...K.por(1,3,3,5)],"Fracción de fracción",[f(1,5),f(4,8),f(9,5)],"","«De» significa multiplicar.");
})();
