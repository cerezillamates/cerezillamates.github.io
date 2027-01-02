/* Batería de 20 para el examen */
(function(){
var B = K.bat, f = (a, b) => `$${K.fr(a,b)}$`;
var g = G.bar([["0",3],["1",5],["2",4],["3",3]],1,"mascotas","alumnos");
B(1,"¿Qué variable es cualitativa?",["El grupo de música no es un número."],"Variables",["El grupo de música favorito","El número de mascotas","La altura"],"","No se expresa con un número.");
B(1,"¿Qué variable es cuantitativa continua?",["La temperatura puede tomar cualquier valor de un intervalo."],"Variables",["La temperatura","El número de hermanos","El color del pelo"],"","Puede tener decimales.");
B(1,"Se pregunta a 30 de los 500 vecinos de un barrio. ¿Cuál es la muestra?",["Los 30 a los que se pregunta."],"Muestra",["Los 30 vecinos","Los 500 vecinos","Los 470 que faltan"],"","La muestra es la parte a la que se pregunta.");
B(1,"En los datos 2, 5, 2, 3, 2, 5, 4, ¿cuál es la frecuencia absoluta del 2?",["Sale 3 veces."],"Absoluta",3,"","Cuenta cuántas veces sale.");
B(1,"De 50 alumnos, 15 llevan gafas. ¿Cuál es la frecuencia relativa?",["$$\\dfrac{15}{50} = 0,3$$La frecuencia relativa es <b>0,3</b>."],"Relativa",.3,"","Divide entre el total.");
B(1,"De 80 personas, 36 leen a diario, 28 a veces y el resto nunca. ¿Cuántas no leen nunca?",["$$80 - 36 - 28 = 16$$No leen nunca <b>16 personas</b>."],"Completar",16,"personas","Todas las frecuencias suman 80.");
B(2,"¿Cuántos alumnos hay en total?",["$$3 + 5 + 4 + 3 = 15$$Hay <b>15 alumnos</b>."],"Barras",15,"alumnos","Suma las alturas de las barras.",g);
B(2,"¿Cuántos alumnos tienen al menos 2 mascotas?",["Dos o tres.$$4 + 3 = 7$$Son <b>7 alumnos</b>."],"Barras",7,"alumnos","Al menos 2: 2 o más.",g);
B(2,"El 20 % de los datos, ¿cuántos grados ocupa en un diagrama de sectores?",["$$0,2 \\cdot 360° = 72°$$"],"Sectores",72,"°","El círculo tiene 360°.");
B(2,"Halla la media de 4, 9, 6 y 5.",["$$\\dfrac{4 + 9 + 6 + 5}{4} = \\dfrac{24}{4} = 6$$"],"Media",6,"","Suma y divide entre 4.");
B(2,"Halla la mediana de 7, 3, 10, 4 y 8.",["$$3, 4, 7, 8, 10$$La del centro es 7."],"Mediana",7,"","Primero, ordena.");
B(2,"Halla la mediana de 2, 6, 9 y 5.",["$$2, 5, 6, 9$$$$\\dfrac{5 + 6}{2} = 5,5$$"],"Mediana",5.5,"","Hay dos en el centro: haz la media.");
B(2,"Halla la moda de 5, 8, 5, 9, 8, 5, 7.",["El 5 sale tres veces."],"Moda",5,"","El que más se repite.");
B(2,"Halla la media." + TABLA([["Goles",0,1,2],["Partidos",4,4,2]]),["$$0 \\cdot 4 + 1 \\cdot 4 + 2 \\cdot 2 = 8$$$$8 : 10 = 0,8$$"],"Media con tabla",.8,"goles","Divide entre el número de partidos.");
B(3,"¿Qué experimento es aleatorio?",["No se sabe qué bola va a salir."],"Azar",["Sacar una bola de un bombo","Pesar una mochila","Sumar dos números"],"","No se puede saber el resultado.");
B(3,"Al lanzar un dado, «salir un número mayor que 6» es un suceso…",["No hay ninguno: es <b>imposible</b>."],"Sucesos",["Imposible","Seguro","Posible"],"","¿Qué números tiene el dado?");
B(3,"¿Qué probabilidad hay de sacar una bola verde?",["$$\\dfrac{2}{10} = \\dfrac{1}{5}$$"],"Laplace",[f(1,5),f(1,4),f(1,3)],"","Favorables entre posibles.",G.urna([["verde",2],["azul",5],["rojo",3]]));
B(3,"Se lanza un dado. ¿Qué probabilidad hay de sacar menos de 3?",["El 1 y el 2.$$\\dfrac{2}{6} = \\dfrac{1}{3}$$"],"Laplace",[f(1,3),f(1,2),f(1,6)],"","El 3 no cuenta.");
B(3,"Se saca una carta de una baraja española de 40. ¿Qué probabilidad hay de que sea de oros?",["$$\\dfrac{10}{40} = \\dfrac{1}{4}$$"],"Laplace",[f(1,4),f(1,10),f(1,40)],"","Hay 10 oros.");
B(3,"Una bolsa tiene 9 bolas blancas y 11 negras. ¿Qué probabilidad hay de sacar blanca? Escríbela en decimal.",["$$\\dfrac{9}{20} = 0,45$$"],"Laplace",.45,"","¿Cuántas bolas hay en total?");
})();
