/* Batería de 20 para el examen */
(function(){
var B = K.bat;
B(1,"¿Cuál es la descomposición de 252?",K.desc(252),"Factorizar",["$2^2 \\cdot 3^2 \\cdot 7$","$2^2 \\cdot 3 \\cdot 7^2$","$4 \\cdot 7 \\cdot 9$"],"","Raya vertical y primos de menor a mayor.");
B(1,"¿Cuál de estos números es divisible entre 4 y entre 9?",["$3 + 9 + 6 = 18$, entre 9; y 96 es múltiplo de 4: <b>396</b>. 378 acaba en 78, que no lo es entre 4. 412 suma 7."],"Criterios",["396","378","412"],"","Suma las cifras y mira las dos últimas.");
B(1,"¿Cuál es primo?",["$87 = 3 \\cdot 29$ y $133 = 7 \\cdot 19$. El <b>101</b> no se divide entre 2, 3, 5 ni 7, y $11^2 = 121$ ya se pasa."],"Primos",["101","87","133"],"","Prueba con 3 y con 7.");
B(1,"¿Cuánto vale $2^3 \\cdot 3^2 \\cdot 5$?",["$2^3 \\cdot 3^2 \\cdot 5 = 8 \\cdot 9 \\cdot 5 = 360$"],"Factorizar",360,"","Calcula primero las potencias.");
B(1,"Si $a = 2^2 \\cdot 3 \\cdot 5^2$, ¿cuál <b>no</b> es divisor de $a$?",["$9 = 3^2$ y en $a$ solo hay un 3: el <b>9</b>. Los otros sí: $12 = 2^2 \\cdot 3$ y $50 = 2 \\cdot 5^2$."],"Divisores",["9","12","50"],"","Factoriza cada opción y mira si sus factores están en $a$.");
B(1,"¿Cuántos divisores tiene 24?",["$1 \\cdot 24$, $2 \\cdot 12$, $3 \\cdot 8$ y $4 \\cdot 6$: <b>8 divisores</b>."],"Divisores",8,"","Búscalos por parejas.");
B(2,"Calcula el MCD de 90 y 126.",K.mcd(90,126),"MCD",18,"","Comunes con el menor exponente.");
B(2,"Calcula el mcm de 28 y 40.",K.mcm(28,40),"mcm",280,"","Comunes y no comunes con el mayor exponente.");
B(2,"Calcula el MCD de 48, 72 y 120.",K.mcd(48,72,120),"Tres números",24,"","El factor tiene que estar en los tres.");
B(2,"Calcula el mcm de 9, 12 y 20.",K.mcm(9,12,20),"Tres números",180,"","Todos los factores, con el mayor exponente.");
B(2,"Si $a = 2^3 \\cdot 5$ y $b = 2 \\cdot 5^2 \\cdot 7$, ¿cuál es su MCD?",["Comunes son el 2 y el 5, con el menor exponente.$$2 \\cdot 5 = 10$$"],"MCD",["$2 \\cdot 5$","$2^3 \\cdot 5^2 \\cdot 7$","$2 \\cdot 5 \\cdot 7$"],"","El 7 no está en los dos.");
B(2,"Dos números tienen MCD 4 y mcm 60. Uno es 12. ¿Cuál es el otro?",["$$12 \\cdot x = 4 \\cdot 60$$","$$x = 240 : 12 = 20$$", "El otro número es <b>20</b>."],"MCD por mcm",20,"","MCD por mcm es igual al producto de los dos números.");
B(2,"¿Cuáles son el MCD y el mcm de 7 y 15, en ese orden?",["No tienen factores comunes: el MCD es 1 y el mcm es $7 \\cdot 15 = 105$."],"De cabeza",["1 y 105","7 y 15","0 y 105"],"","Son primos entre sí.");
B(3,"Dos ciclistas dan vueltas a un circuito. Uno tarda 12 minutos y otro 15. Si salen juntos, ¿cuántos minutos pasan hasta que coinciden en la salida?",["Coincidir: <b>mcm</b>.",...K.mcm(12,15),"Pasan <b>60 minutos</b>."],"Coincidir",60,"min","¿La respuesta será mayor o menor que los datos?");
B(3,"Se reparten 84 cuadernos y 126 bolígrafos en lotes iguales, el mayor número posible, sin que sobre nada. ¿Cuántos lotes salen?",["Partes iguales: <b>MCD</b>.",...K.mcd(84,126),"Salen <b>42 lotes</b>, con 2 cuadernos y 3 bolígrafos."],"Partes iguales",42,"lotes","Es un reparto en partes iguales.");
B(3,"Una habitación mide 420 cm por 360 cm. ¿Cuánto mide el lado de la baldosa cuadrada más grande que la cubre sin cortar ninguna?",["Tiene que dividir a los dos lados: <b>MCD</b>.",...K.mcd(420,360),"El lado mide <b>60 cm</b>."],"Partes iguales",60,"cm","El lado divide a 420 y a 360.");
B(3,"Un medicamento se toma cada 6 horas y otro cada 8. Los toma juntos a las 8:00 de la mañana. ¿Cuándo los vuelve a tomar juntos?",["Coincidir: <b>mcm</b>.",...K.mcm(6,8),"Pasan 24 horas: los vuelve a tomar juntos <b>a las 8:00 del día siguiente</b>."],"Coincidir",["A las 8:00 del día siguiente","A las 22:00 del mismo día","A las 10:00 del mismo día"],"","Calcula cuántas horas pasan.");
B(3,"Cuento unas sillas de 6 en 6 y de 10 en 10, y siempre sobran 4. ¿Cuál es el menor número de sillas, mayor que 4, que puede haber?",["Sin las 4, es múltiplo de 6 y de 10.",...K.mcm(6,10),"$$30 + 4 = 34$$", "Puede haber <b>34 sillas</b>."],"Sobra lo mismo",34,"sillas","Quita las 4, calcula el mcm y vuelve a añadirlas.");
B(3,"«Hay 54 tulipanes y 72 rosas. ¿Cuál es el mayor número de ramos iguales que se pueden hacer?» ¿Qué se calcula?",["Partes iguales: <b>MCD</b>.$$\\text{MCD}(54, 72) = 18$$Se pueden hacer <b>18 ramos</b>."],"¿MCD o mcm?",["El MCD, que es 18","El mcm, que es 216","El MCD, que es 9"],"","Decide primero si es MCD o mcm y después calcúlalo.");
B(3,"El número de alumnos de un campamento está entre 200 y 250 y es múltiplo de 12 y de 18. ¿Cuántos alumnos hay?",[...K.mcm(12,18),"Múltiplos de 36: 180, 216, 252… Entre 200 y 250 está el 216: hay <b>216 alumnos</b>."],"Múltiplos comunes",216,"alumnos","Es un múltiplo del mcm.");
})();
