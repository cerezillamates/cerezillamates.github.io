/* Batería de 20 para el examen */
(function(){
var B = K.bat, R = String.raw, C = L.comb;
B(1,"¿Cuántos números de dos cifras distintas se pueden hacer con 2, 4, 6 y 8?",[R`$$V_{4,2} = 4 \cdot 3 = 12$$`],"Variaciones",12,"","Importa el orden.");
B(1,"¿De cuántas formas se pueden ordenar 4 fotos en una fila?",[R`$$4! = 24$$`],"Permutaciones",24,"","Van todas.");
B(1,"De 9 jugadores hay que elegir 2 capitanes iguales. ¿De cuántas formas?",["No importa el orden.$$"+C(9,2)+"$$"],"Combinaciones",36,"","¿Importa el orden?");
B(1,"Elegir presidenta, secretaria y tesorera entre 15 personas son…",["Importa el orden, porque los cargos son distintos, y no se eligen todas."],"¿Qué es?",["variaciones","combinaciones","permutaciones"],"","¿Es lo mismo ser presidenta que tesorera?");
B(1,"Una clave tiene 3 vocales, que se pueden repetir. ¿Cuántas hay?",["$$VR_{5,3} = 5^3 = 125$$"],"Con repetición",125,"","5 opciones para cada una.");
B(2,"Se saca una carta de una baraja de 40. ¿Qué probabilidad hay de que sea un as? Da el resultado con decimales.",[R`$$\dfrac{4}{40} = 0,1$$`],"Laplace",0.1,"","Hay 4 ases.");
B(2,R`Si $P(A) = 0,35$, ¿cuánto vale $P(\overline{A})$?`,["$$1 - 0,35 = 0,65$$"],"Contrario",0.65,"","Suman 1.");
B(2,R`$P(A) = 0,7$, $P(B) = 0,4$ y $P(A \cap B) = 0,3$. ¿Cuánto vale $P(A \cup B)$?`,["$$0,7 + 0,4 - 0,3 = 0,8$$"],"Unión",0.8,"","Resta la intersección.");
B(2,"Al lanzar dos dados, la probabilidad de que sumen 4 es…",[R`1 y 3, 2 y 2, 3 y 1.$$\dfrac{3}{36} = \dfrac{1}{12}$$`],"Dos dados",[R`$\dfrac{1}{12}$`,R`$\dfrac{1}{9}$`,R`$\dfrac{1}{36}$`],"","Hay 36 casos.");
B(2,"¿Cuáles son incompatibles al lanzar un dado?",["No hay ningún número que sea a la vez 5 y par."],"Incompatibles",["«sacar 5» y «sacar par»","«sacar 4» y «sacar par»","«sacar impar» y «sacar menor que 3»"],"","No pueden ocurrir a la vez.");
B(3,"Se lanza una moneda 4 veces. ¿Qué probabilidad hay de que salgan 4 caras?",[R`$$\left(\dfrac{1}{2}\right)^4 = \dfrac{1}{16}$$`],"Independientes",[R`$\dfrac{1}{16}$`,R`$\dfrac{1}{8}$`,R`$\dfrac{4}{2}$`],"","Se multiplica.");
B(3,"En una urna hay 3 bolas verdes y 7 negras. Se sacan 2 sin devolver. La probabilidad de que las dos sean verdes es…",[R`$$\dfrac{3}{10} \cdot \dfrac{2}{9} = \dfrac{6}{90} = \dfrac{1}{15}$$`],"Sin devolver",[R`$\dfrac{1}{15}$`,R`$\dfrac{9}{100}$`,R`$\dfrac{3}{10}$`],"","En la segunda quedan 9 bolas.");
B(3,"Acierto un tiro con probabilidad 0,9. Si tiro 2 veces, ¿qué probabilidad hay de fallar alguna?",[R`$$1 - 0,9^2 = 1 - 0,81 = 0,19$$`],"Al menos uno",0.19,"","Lo contrario es acertar las dos.");
B(3,"Dos sucesos independientes tienen probabilidades 0,2 y 0,5. ¿Qué probabilidad hay de que ocurran los dos?",[R`$$0,2 \cdot 0,5 = 0,1$$`],"Independientes",0.1,"","Se multiplican.");
B(3,"En una bolsa hay 2 bolas blancas y 2 negras. Se sacan 2 sin devolver. La probabilidad de que sean de distinto color es…",[R`$$\dfrac{2}{4} \cdot \dfrac{2}{3} + \dfrac{2}{4} \cdot \dfrac{2}{3} = \dfrac{2}{3}$$`],"Dos caminos",[R`$\dfrac{2}{3}$`,R`$\dfrac{1}{2}$`,R`$\dfrac{1}{3}$`],"","BN y NB.");
B(4,R`Si $P(A \cap B) = 0,18$ y $P(B) = 0,4$, ¿cuánto vale $P(A/B)$?`,[R`$$\dfrac{0,18}{0,4} = 0,45$$`],"Condicionada",0.45,"","Divide entre la probabilidad de lo que ya sabes.");
B(4,"De 20 perros, 8 son hembras, y 6 de ellas están vacunadas. Si se elige una hembra, ¿qué probabilidad hay de que esté vacunada?",[R`$$\dfrac{6}{8} = 0,75$$`],"Condicionada",0.75,"","Solo cuentan las 8 hembras.");
B(4,"Se lanza un dado y ha salido más de 2. La probabilidad de que sea un 5 es…",[R`Posibles: 3, 4, 5 y 6.$$\dfrac{1}{4}$$`],"Condicionada",[R`$\dfrac{1}{4}$`,R`$\dfrac{1}{6}$`,R`$\dfrac{1}{3}$`],"","¿Cuántos casos posibles quedan?");
B(4,R`Si $P(A) = 0,6$ y $P(A/B) = 0,6$, los sucesos A y B son…`,["Saber que ocurre B no cambia la probabilidad de A."],"Independencia",["independientes","incompatibles","contrarios"],"","¿Ha cambiado algo?");
B(4,"El 40 % de los clientes compra pan, y el 25 % de los que compran pan compra leche. ¿Qué tanto por ciento compra las dos cosas?",[R`$$0,4 \cdot 0,25 = 0,1 = 10 \%$$Compra las dos cosas el <b>10 %</b>.`],"Producto",10,"%",R`$P(A \cap B) = P(A) \cdot P(B/A)$`);
})();
