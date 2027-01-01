/* Batería de 20 para el examen */
(function(){
var B = K.bat, f = (a, b) => `$${K.fr(a,b)}$`;
B(1,"¿Cuál es un experimento aleatorio?",["No se sabe qué carta va a salir."],"Aleatorio",["Sacar una carta de una baraja mezclada","Medir el lado de una mesa","Sumar dos números"],"","¿En cuál no puedes saber el resultado antes?");
B(1,"Se lanza un dado. ¿Cuál es el suceso «salir impar y mayor que 2»?",["Impares: 1, 3 y 5. Mayores que 2: $\\{3, 5\\}$."],"Sucesos",["$\\{3, 5\\}$","$\\{1, 3, 5\\}$","$\\{3, 4, 5, 6\\}$"],"","Tiene que cumplir las dos cosas.");
B(1,"Se lanza un dado. ¿Cuál es el contrario de «salir 5 o más»?",["«Salir menos de 5»: $\\{1, 2, 3, 4\\}$."],"Contrario",["$\\{1, 2, 3, 4\\}$","$\\{1, 2, 3, 4, 5\\}$","$\\{5, 6\\}$"],"","Los resultados que no están en el suceso.");
B(1,"Se lanzan tres monedas distintas. ¿Cuántos resultados tiene el espacio muestral?",["$$2 \\cdot 2 \\cdot 2 = 8$$"],"Espacio muestral",8,"","Cada moneda tiene 2 resultados.");
B(1,"Se saca una bola de una bolsa con bolas del 1 al 15. ¿Cuántos resultados tiene el suceso «múltiplo de 4»?",["4, 8 y 12: <b>3</b>."],"Sucesos",3,"","Escribe los múltiplos de 4 hasta 15.");
B(2,"¿Qué probabilidad hay de sacar una bola roja?",["4 rojas de 10 bolas.$$P = \\dfrac{4}{10} = \\dfrac{2}{5}$$"],"Laplace",[f(2,5),f(2,3),f(1,3)],"","Abajo van todas las bolas.",G.urna([["rojo",4],["azul",6]]));
B(2,"Se saca una carta de una baraja española de 40. ¿Qué probabilidad hay de que sea un rey?",["Hay 4 reyes.$$P = \\dfrac{4}{40} = \\dfrac{1}{10}$$"],"Laplace",[f(1,10),f(1,4),f(1,40)],"","Un rey de cada palo.");
B(2,"¿Qué número <b>no</b> puede ser una probabilidad?",["$\\dfrac{5}{4} = 1,25$ es mayor que 1."],"Entre 0 y 1",[f(5,4),f(3,4),"$0$"],"","La probabilidad está entre 0 y 1.");
B(2,"Una chincheta cae de punta 330 veces de 600. ¿Qué probabilidad se le da a caer de punta?",["$$\\dfrac{330}{600} = 0,55$$"],"Frecuencias",.55,"","Frecuencia relativa.");
B(2,"La probabilidad de que un tornillo sea defectuoso es 0,02. ¿Cuántos defectuosos se esperan en 1 500?",["$$1500 \\cdot 0,02 = 30$$Se esperan <b>30 tornillos</b>."],"Frecuencias",30,"tornillos","Multiplica.");
B(2,"En una bolsa hay 5 caramelos de limón, 7 de fresa y 8 de menta. ¿Qué probabilidad hay de que uno al azar no sea de menta?",["$5 + 7 + 8 = 20$. No son de menta $5 + 7 = 12$.$$P = \\dfrac{12}{20} = \\dfrac{3}{5}$$"],"Contrario",[f(3,5),f(2,5),f(12,8)],"","Cuenta los que no son de menta.");
B(3,"Se saca una bola de una bolsa con bolas del 1 al 10. $A = $ «par» y $B = $ «mayor que 7». ¿Cuál es $A \\cap B$?",["Pares mayores que 7: $\\{8, 10\\}$."],"Intersección",["$\\{8, 10\\}$","$\\{8, 9, 10\\}$","$\\{2, 4, 6, 8, 9, 10\\}$"],"","Los que están en los dos.");
B(3,"Se saca una carta de una baraja española de 40. ¿Qué probabilidad hay de que sea de copas o un siete?",["El siete de copas está en los dos.$$P = \\dfrac{10}{40} + \\dfrac{4}{40} - \\dfrac{1}{40} = \\dfrac{13}{40}$$"],"Unión",[f(13,40),f(14,40),f(1,40)],"","¿Hay alguna carta que cumpla las dos cosas?");
B(4,"Se lanzan dos dados. ¿Qué probabilidad hay de que la suma sea 5?",["1+4, 2+3, 3+2 y 4+1.$$P = \\dfrac{4}{36} = \\dfrac{1}{9}$$"],"Dos dados",[f(1,9),f(1,18),f(5,36)],"","Hay 36 resultados: 1+4 y 4+1 son distintos.");
B(4,"Se lanzan dos dados. ¿Qué suma es la más probable?",["El 7, con 6 casillas de 36."],"Dos dados",7,"","Mira la tabla de sumas.");
B(4,"Se lanzan dos monedas. ¿Qué probabilidad hay de sacar al menos una cara?",["CC, CX y XC, de cuatro.$$P = \\dfrac{3}{4}$$"],"Al menos uno",[f(3,4),f(1,2),f(2,3)],"","Escribe los cuatro resultados.");
B(4,"Hay 4 camisetas y 3 pantalones. ¿Cuántas formas hay de vestirse con una camiseta y un pantalón?",["$$4 \\cdot 3 = 12$$Hay <b>12 formas</b>."],"Contar",12,"","Cada camiseta va con los 3 pantalones.");
B(4,"Se lanzan un dado y una moneda. ¿Qué probabilidad hay de que salga cruz y un número menor que 3?",["12 resultados. Favorables: 1 y 2 con cruz.$$P = \\dfrac{2}{12} = \\dfrac{1}{6}$$"],"Árbol",[f(1,6),f(1,3),f(5,6)],"","¿Cuántos resultados hay en total?");
B(4,"Se lanzan dos dados. ¿Qué probabilidad hay de que no salga ningún número par?",["En cada dado, 3 impares: $3 \\cdot 3 = 9$ casos.$$P = \\dfrac{9}{36} = \\dfrac{1}{4}$$"],"Dos dados",[f(1,4),f(1,2),f(1,9)],"","Los dos tienen que ser impares.");
B(4,"Se lanzan tres monedas. ¿Qué probabilidad hay de que salgan las tres iguales?",["CCC y XXX, de 8.$$P = \\dfrac{2}{8} = \\dfrac{1}{4}$$"],"Árbol",[f(1,4),f(1,8),f(1,3)],"","Las tres caras o las tres cruces.");
})();
