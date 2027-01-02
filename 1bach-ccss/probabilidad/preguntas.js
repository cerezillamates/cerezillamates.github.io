/* Batería de 20 para el examen */
(function(){
var B = K.bat, R = String.raw, C = L.comb;
B(1,R`$P(A) = 0,5$, $P(B) = 0,6$ y $P(A \cap B) = 0,2$. ¿Cuánto vale $P(A \cup B)$?`,["$$0,5 + 0,6 - 0,2 = 0,9$$"],"Unión",0.9,"","Resta la intersección.");
B(1,R`Si $P(A \cup B) = 0,85$, ¿cuánto vale la probabilidad de que no ocurra ninguno?`,["$$1 - 0,85 = 0,15$$"],"Ninguno",0.15,"","Es el contrario.");
B(1,R`$P(A) = 0,7$ y $P(A \cap B) = 0,4$. La probabilidad de que ocurra solo A es…`,["$$0,7 - 0,4 = 0,3$$"],"Solo A",["$0,3$","$0,7$","$0,28$"],"","Quita la parte común.");
B(1,"¿Cuántos grupos de 3 personas se pueden hacer con 8?",["$$"+C(8,3)+"$$Se pueden hacer <b>56 grupos</b>."],"Combinaciones",56,"","No importa el orden.");
B(1,"¿Cuántas banderas de 3 franjas de distinto color se pueden hacer con 6 colores?",[R`$$6 \cdot 5 \cdot 4 = 120$$`],"Variaciones",120,"","Importa el orden.");
B(1,"Se lanzan 4 monedas. La probabilidad de sacar exactamente 1 cara es…",[R`$$\dfrac{4}{16} = \dfrac{1}{4}$$`],"Contar",[R`$\dfrac{1}{4}$`,R`$\dfrac{1}{16}$`,R`$\dfrac{1}{2}$`],"","¿En cuántos sitios puede salir la cara?");
B(1,"De 5 bolígrafos, 2 no pintan. Cojo 2 a la vez. ¿Qué probabilidad hay de que pinten los dos? Da el resultado con decimales.",[R`$$${C(3,2)}$$$$${C(5,2)}$$`,R`$$\dfrac{3}{10} = 0,3$$La probabilidad es <b>0,3</b>.`],"Con combinatoria",0.3,"","2 de los 3 buenos, entre 2 de los 5.");
B(2,R`$P(A \cap B) = 0,3$ y $P(B) = 0,75$. ¿Cuánto vale $P(A/B)$?`,[R`$$\dfrac{0,3}{0,75} = 0,4$$`],"Condicionada",0.4,"","Entre lo que ya sé.");
B(2,R`$P(A) = 0,2$ y $P(B/A) = 0,9$. ¿Cuánto vale $P(A \cap B)$?`,[R`$$0,2 \cdot 0,9 = 0,18$$`],"Producto",0.18,"","Multiplica por el camino.");
B(2,R`Con $P(A) = 0,4$, $P(B) = 0,5$ y $P(A \cap B) = 0,2$, los sucesos son…`,[R`$$0,4 \cdot 0,5 = 0,2$$`],"Independencia",["independientes","incompatibles","dependientes"],"","Compara con el producto.");
B(2,"De 12 huevos, 3 están rotos. Se cogen 2. La probabilidad de que los dos estén bien es…",[R`$$\dfrac{9}{12} \cdot \dfrac{8}{11} = \dfrac{72}{132} = \dfrac{6}{11}$$`],"Sin devolver",[R`$\dfrac{6}{11}$`,R`$\dfrac{9}{16}$`,R`$\dfrac{3}{4}$`],"","En el segundo quedan 11.");
B(2,"Un examen tiene dos partes independientes, que se aprueban con probabilidad 0,8 y 0,7. ¿Qué probabilidad hay de aprobar alguna?",[R`$$1 - 0,2 \cdot 0,3 = 0,94$$`],"Alguna",0.94,"","Lo contrario es suspender las dos.");
B(2,"De 40 socios, 25 juegan al tenis, y 10 de ellos también al pádel. Si uno juega al tenis, ¿qué probabilidad hay de que juegue al pádel?",[R`$$\dfrac{10}{25} = 0,4$$`],"Condicionada",0.4,"","Solo cuentan los del tenis.");
B(3,"El 30 % de los coches es eléctrico. Aparcan mal el 10 % de los eléctricos y el 20 % de los demás. ¿Qué probabilidad hay de que un coche esté mal aparcado?",[R`$$0,3 \cdot 0,1 + 0,7 \cdot 0,2 = 0,17$$La probabilidad es <b>0,17</b>.`],"Probabilidad total",0.17,"","Suma los dos caminos.");
B(3,"En el teorema de Bayes, abajo va…",["La probabilidad de lo que ya sé, por todos los caminos."],"Bayes",["la probabilidad total","el camino que me preguntan","un 1"],"","Es una condicionada.");
B(3,R`$P(A_1) = 0,5$, $P(B/A_1) = 0,2$ y $P(B) = 0,25$. ¿Cuánto vale $P(A_1/B)$?`,[R`$$\dfrac{0,5 \cdot 0,2}{0,25} = 0,4$$`],"Bayes",0.4,"","Camino entre total.");
B(3,"«Si la pieza es defectuosa, ¿qué probabilidad hay de que sea de la máquina 2?» es…",["Sé el resultado y pregunto por el origen."],"¿Total o Bayes?",["Bayes","probabilidad total","una unión"],"","¿Qué es lo que ya sé?");
B(3,"Se elige una de dos monedas al azar: una es normal y la otra tiene dos caras. Se lanza. ¿Qué probabilidad hay de sacar cara?",[R`$$\dfrac{1}{2} \cdot \dfrac{1}{2} + \dfrac{1}{2} \cdot 1 = 0,75$$`],"Probabilidad total",0.75,"","Con la segunda sale siempre.");
B(3,"Se elige una de dos monedas al azar: una es normal y la otra tiene dos caras. Se lanza y sale cara. La probabilidad de que sea la de dos caras es…",[R`$$\dfrac{0,5}{0,75} = \dfrac{2}{3}$$`],"Bayes",[R`$\dfrac{2}{3}$`,R`$\dfrac{1}{2}$`,R`$\dfrac{3}{4}$`],"",R`La probabilidad de sacar cara es $0,75$.`);
B(3,"Una empresa tiene un 80 % de clientes fijos, y compra el 50 %. De los nuevos, compra el 25 %. Un cliente no ha comprado. ¿Qué probabilidad hay de que sea nuevo? Redondea a las centésimas.",[R`No compra:$$0,8 \cdot 0,5 + 0,2 \cdot 0,75 = 0,55$$`,R`$$\dfrac{0,15}{0,55} \approx 0,27$$La probabilidad es <b>0,27</b>.`],"Bayes",0.27,"","Primero, la probabilidad de no comprar.");
})();
