/* Batería de 20 para el examen */
(function(){
var B = K.bat, R = String.raw;
B(1,"¿Cuál es la media de 6, 8, 3, 7 y 11?",[R`$$\dfrac{35}{5} = 7$$`],"Media",7,"","Suma y divide entre 5.");
B(1,"Calcula la media:"+TABLA([["$x_i$",1,2,3],["$f_i$",5,3,2]]),[R`$$\dfrac{5 + 6 + 6}{10} = 1,7$$`],"Media con tabla",1.7,"","Multiplica cada dato por su frecuencia.");
B(1,"La marca de clase del intervalo [20, 30) es…",["El punto medio."],"Marca de clase",["$25$","$20$","$30$"],"","La media de los extremos.");
B(1,R`Con 10 datos, la suma de $x_i^2 \cdot f_i$ es 290 y la media es 5. ¿Cuánto vale la varianza?`,[R`$$\sigma^2 = \dfrac{290}{10} - 5^2 = 29 - 25 = 4$$`],"Varianza",4,"","Resta la media al cuadrado.");
B(1,"Si la varianza es 9, ¿cuánto vale la desviación típica?",[R`$$\sqrt{9} = 3$$`],"Desviación típica",3,"","Es la raíz de la varianza.");
B(1,"Los sueldos de la empresa A tienen CV = 0,15 y los de la B, CV = 0,4. ¿Dónde son más parecidos?",["Donde el coeficiente de variación es menor: en A."],"Coeficiente de variación",["En la A","En la B","No se puede saber"],"","Menor CV, menos repartidos.");
B(1,"La media de tres notas es 6. Dos son 5 y 6,5. ¿Cuál es la tercera?",["$$18 - 5 - 6,5 = 6,5$$"],"Al revés",6.5,"","Las tres suman 18.");
B(2,"¿Cuál es la mediana de 9, 4, 7, 1, 6?",["Ordenados: 1, 4, 6, 7, 9. Es el 6."],"Mediana",6,"","Primero, ordena.");
B(2,"¿Cuál es la mediana de 2, 5, 8, 9, 12, 13?",[R`$$\dfrac{8 + 9}{2} = 8,5$$`],"Mediana",8.5,"","Hay dos en el medio.");
B(2,"¿Cuál es el tercer cuartil de 1, 2, 4, 5, 7, 8, 10?",["La mediana es 5. $Q_3$ es la mediana de 7, 8 y 10: <b>8</b>."],"Cuartiles",8,"","La mediana de la mitad de arriba.");
B(2,"Entre $Q_1$ y $Q_3$ está…",["La mitad central de los datos."],"Cuartiles",["el 50 % de los datos","el 25 % de los datos","el 75 % de los datos"],"","75 % menos 25 %.");
B(2,"En un diagrama de caja, la raya de dentro es…",["$Q_2$, la mediana."],"Diagrama de caja",["la mediana","la media","la moda"],"","Parte los datos por la mitad.");
B(2,"Si $Q_1 = 12$ y $Q_3 = 30$, ¿cuánto vale el recorrido intercuartílico?",["$$30 - 12 = 18$$"],"Recorrido intercuartílico",18,"","$Q_3 - Q_1$");
B(2,"En un grupo de 60, la mediana de la edad es 34 años. ¿Cuántos tienen 34 años o más, aproximadamente?",["La mitad: <b>30</b>."],"Interpretar",30,"","La mediana deja la mitad a cada lado.");
B(3,"Años de un ordenador y su precio de segunda mano. La correlación es…",["Más años, menos precio."],"Correlación",["negativa","positiva","nula"],"","Al subir una, ¿qué hace la otra?");
B(3,R`¿Qué valor de $r$ indica la correlación más fuerte?`,["El más cercano a 1 o a −1."],"Coeficiente",["$-0,97$","$0,85$","$0,2$"],"","El signo no dice si es fuerte.");
B(3,R`¿Cuál de estos números no puede ser un coeficiente de correlación?`,["Tiene que estar entre −1 y 1."],"Coeficiente",["$-1,2$","$0$","$-0,99$"],"","Entre −1 y 1.");
B(3,"¿Cómo es la correlación de la nube?",["Al subir $x$ baja $y$, y los puntos están juntos."],"Nube de puntos",["Negativa y fuerte","Positiva y fuerte","No hay"],"","¿Sube o baja?",{x:[0,7,1],y:[0,7,1],e:[["p",1,6,""],["p",2,5.4,""],["p",3,4,""],["p",4,3.4,""],["p",5,2,""],["p",6,1.3,""]]});
B(3,R`Con la recta $y = 2,5x + 10$, ¿qué valor de $y$ se estima para $x = 8$?`,[R`$$2,5 \cdot 8 + 10 = 30$$`],"Estimar",30,"","Sustituye.");
B(3,R`La recta de regresión pasa siempre por…`,["El punto de las medias."],"Regresión",[R`$(\bar{x}, \bar{y})$`,"el origen","el primer punto de la nube"],"","El centro de la nube.");
})();
