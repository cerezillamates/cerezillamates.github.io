/* Batería de 20 para el examen */
(function(){
var B = K.bat;
B(1,"¿Qué término sigue? $3, 8, 13, 18\\ldots$",["Suma 5 cada vez: $18 + 5 = 23$."],"Seguir la sucesión",23,"","¿Cuánto sube cada vez?");
B(1,"Si $a_n = 5n - 8$, ¿cuánto vale $a_{12}$?",["$$a_{12} = 5 \\cdot 12 - 8 = 52$$"],"Calcular un término",52,"","Pon 12 en lugar de $n$.");
B(1,"¿Cuál es el término general de $5, 7, 9, 11\\ldots$?",["Sube de 2 en 2: $2n$. Con $n = 1$ hay que llegar a 5: sumo 3.$$a_n = 2n + 3$$"],"Término general",["$a_n = 2n + 3$","$a_n = n + 2$","$a_n = 5n + 2$"],"","Comprueba con $n = 1$ y $n = 2$.");
B(1,"En la sucesión $a_n = n^2 + 1$, ¿qué lugar ocupa el 82?",["$$n^2 + 1 = 82$$$$n^2 = 81$$$$n = 9$$"],"¿Está en la sucesión?",9,"","Iguala la fórmula a 82.");
B(1,"¿Cuál es el término general de $\\dfrac{1}{3}, \\dfrac{2}{4}, \\dfrac{3}{5}, \\dfrac{4}{6}\\ldots$?",["Arriba $n$ y abajo $n + 2$.$$a_n = \\dfrac{n}{n + 2}$$"],"Con fracciones",["$a_n = \\dfrac{n}{n + 2}$","$a_n = \\dfrac{n}{3n}$","$a_n = \\dfrac{n + 1}{n + 3}$"],"","Mira por separado el numerador y el denominador.");
B(2,"¿Cuál es la diferencia de $25, 19, 13, 7\\ldots$?",["$$d = 19 - 25 = -6$$"],"Diferencia",["$-6$","$6$","$19$"],"","Un término menos el anterior.");
B(2,"El término general de $8, 11, 14, 17\\ldots$ es…",["$$a_n = 8 + (n - 1) \\cdot 3 = 3n + 5$$"],"Término general",["$a_n = 3n + 5$","$a_n = 3n + 8$","$a_n = 8n + 3$"],"","$a_n = a_1 + (n-1) \\cdot d$.");
B(2,"En una progresión aritmética, $a_1 = 6$ y $d = 4$. ¿Cuánto vale $a_{30}$?",["$$a_{30} = 6 + 29 \\cdot 4 = 122$$"],"Un término",122,"","Son 29 saltos, no 30.");
B(2,"En una progresión aritmética, $a_5 = 18$ y $a_9 = 30$. ¿Cuánto vale la diferencia?",["Del 5.º al 9.º hay 4 saltos.$$4d = 30 - 18 = 12$$$$d = 3$$"],"Dos términos",3,"","¿Cuántos saltos hay del 5.º al 9.º?");
B(2,"En la progresión $2, 9, 16\\ldots$ ¿qué lugar ocupa el 135?",["$$a_n = 7n - 5$$","$$7n - 5 = 135$$$$7n = 140$$$$n = 20$$"],"¿Qué lugar ocupa?",20,"","Busca el término general e iguala.");
B(3,"¿Cuánto suman los números del 1 al 40?",["$$S_{40} = \\dfrac{(1 + 40) \\cdot 40}{2} = 820$$"],"Suma",820,"","Primero más último, por cuántos hay, entre 2.");
B(3,"Una progresión aritmética tiene $a_1 = 7$ y $a_{16} = 52$. ¿Cuánto vale $S_{16}$?",["$$S_{16} = \\dfrac{(7 + 52) \\cdot 16}{2} = 472$$"],"Suma",472,"","Ya tienes el primero y el último.");
B(3,"Suma los 10 primeros términos de $6, 13, 20\\ldots$",["$$a_{10} = 6 + 9 \\cdot 7 = 69$$","$$S_{10} = \\dfrac{(6 + 69) \\cdot 10}{2} = 375$$"],"Suma",375,"","Calcula antes el décimo término.");
B(3,"¿Cuántos múltiplos de 4 hay entre 1 y 90?",["El último es $88 = 4 \\cdot 22$: hay <b>22</b>."],"¿Cuántos hay?",22,"","Busca el último múltiplo de 4 antes de 90.");
B(3,"Un corredor hace 3 km el primer día y cada día aumenta 0,5 km. ¿Cuántos kilómetros hace en total en 11 días?",["$$a_{11} = 3 + 10 \\cdot 0,5 = 8$$","$$S_{11} = \\dfrac{(3 + 8) \\cdot 11}{2} = 60,5$$", "En 11 días hace <b>60,5 km</b>."],"Problema",60.5,"km","Calcula lo que corre el día 11 y suma.");
B(4,"¿Cuál es una progresión geométrica?",["$4, 12, 36, 108$: multiplica siempre por 3."],"Reconocerla",["$4, 12, 36, 108\\ldots$","$4, 12, 20, 28\\ldots$","$4, 12, 24, 40\\ldots$"],"","Divide cada término entre el anterior.");
B(4,"¿Cuál es la razón de $96, 48, 24, 12\\ldots$?",["$$r = 48 : 96 = \\dfrac{1}{2}$$"],"Razón",["$\\dfrac{1}{2}$","$2$","$-48$"],"","Un término entre el anterior.");
B(4,"Si $a_n = 5 \\cdot 2^{n-1}$, ¿cuánto vale $a_6$?",["$$a_6 = 5 \\cdot 2^5 = 5 \\cdot 32 = 160$$"],"Un término",160,"","Primero la potencia.");
B(4,"En una progresión geométrica, $a_1 = 2$ y $a_4 = 250$. ¿Cuánto vale la razón?",["$$250 = 2 \\cdot r^3$$$$r^3 = 125$$$$r = 5$$"],"Hallar la razón",5,"","Del primero al cuarto se multiplica tres veces.");
B(4,"Una hoja de papel mide 0,1 mm de grueso. Si se dobla por la mitad 6 veces, ¿cuántos milímetros mide?",["Cada doblez multiplica por 2.$$0,1 \\cdot 2^6 = 0,1 \\cdot 64 = 6,4 \\text{ mm}$$", "La hoja doblada mide <b>6,4 mm</b> de grueso."],"Problema",6.4,"mm","Se duplica 6 veces.");
})();
