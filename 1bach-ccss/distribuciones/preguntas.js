/* Batería de 20 para el examen */
(function(){
var B = K.bat, R = String.raw, phi = L.phi, pn = L.phiN, r4 = function(v){ return +v.toFixed(4); };
B(1,"¿Cuánto vale $k$?"+TABLA([["$x_i$",1,2,3,4],["$p_i$","0,2","0,35","$k$","0,15"]]),["$$1 - 0,2 - 0,35 - 0,15 = 0,3$$"],"Suman 1",0.3,"","Las probabilidades suman 1.");
B(1,"¿Cuál es la media?"+TABLA([["$x_i$",0,5,10],["$p_i$","0,5","0,3","0,2"]]),["$$0 + 1,5 + 2 = 3,5$$"],"Media",3.5,"","Multiplica cada valor por su probabilidad.");
B(1,"¿Cuál es una variable continua?",["Puede tomar cualquier valor de un intervalo."],"Discreta o continua",["el peso de un bebé","el número de mensajes de un día","los puntos de un dado"],"","¿Se puede contar o se mide?");
B(1,R`Si $\sum x_i^2 \cdot p_i = 25$ y $\mu = 4$, ¿cuánto vale $\sigma$?`,[R`$$\sqrt{25 - 16} = 3$$`],"Desviación típica",3,"","Resta la media al cuadrado y haz la raíz.");
B(2,"¿Cuál es binomial?",["Se repite 10 veces, con dos resultados y siempre la misma probabilidad."],"¿Es binomial?",["las caras al lanzar 10 monedas","los ases al sacar 5 cartas sin devolver","los puntos al lanzar un dado"],"","Misma probabilidad cada vez.");
B(2,R`¿Cuál es la media de $B(80; 0,25)$?`,[R`$$80 \cdot 0,25 = 20$$`],"Media",20,"",R`$n \cdot p$`);
B(2,R`Si $X \sim B(3; 0,5)$, ¿cuánto vale $P(X = 2)$? Da 3 decimales.`,[R`$$3 \cdot 0,5^2 \cdot 0,5 = 0,375$$`],"Fórmula",0.375,"",R`$\dbinom{3}{2} = 3$`);
B(2,R`Si $X \sim B(4; 0,1)$, $P(X \ge 1)$ es…`,["Lo contrario de no tener ningún éxito."],"Al menos uno",["$1 - 0,9^4$","$0,1^4$","$1 - 0,1^4$"],"","Usa el contrario.");
B(3,R`Si $X \sim N(50, 10)$, el valor $X = 65$ tipificado es…`,[R`$$\dfrac{65 - 50}{10} = 1,5$$`],"Tipificar",["$1,5$","$15$","$6,5$"],"","Resta la media y divide.");
B(3,R`$P(Z \le -0,8)$ es igual a…`,["Por simetría, es la cola de la derecha."],"Simetría",[R`$1 - P(Z \le 0,8)$`,R`$P(Z \le 0,8)$`,R`$-P(Z \le 0,8)$`],"","Dibuja la campana.");
B(3,R`En una normal de media 30, ¿cuánto vale $P(X > 30)$?`,["Es simétrica: la mitad."],"Media",0.5,"","La media parte la campana en dos.");
B(3,R`$P(Z \le 2) = ${phi(2)}$ y $P(Z \le 1) = ${phi(1)}$. $P(1 < Z < 2)$ es…`,["$$"+phi(2)+" - "+phi(1)+" = "+L.n(pn(2)-pn(1))+"$$"],"Entre dos valores",["$"+L.n(pn(2)-pn(1))+"$","$"+phi(1)+"$","$"+L.n(1-pn(1))+"$"],"","Resta las dos áreas.");
B(4,R`$B(100; 0,5)$ se aproxima por…`,[R`$$\mu = 50 \qquad \sigma = \sqrt{25} = 5$$`],"Aproximar",["$N(50, 5)$","$N(50, 25)$","$N(100;\\ 0,5)$"],"","La raíz de $npq$.");
B(4,R`¿Cuál no se puede aproximar por una normal?`,[R`$20 \cdot 0,1 = 2$, menor que 5.`],"Condiciones",["$B(20;\\ 0,1)$","$B(50;\\ 0,4)$","$B(300;\\ 0,05)$"],"","$np$ y $nq$, 5 o más.");
B(4,R`$P(X \ge 40)$ en la binomial es, en la normal…`,["El 40 entra: empiezo medio punto antes."],"Yates",[R`$P(X' \ge 39,5)$`,R`$P(X' \ge 40,5)$`,R`$P(X' \le 39,5)$`],"","¿Entra el 40?");
B(4,R`$X \sim B(400; 0,2)$ se aproxima por una normal. ¿Cuál es su desviación típica?`,[R`$$\sqrt{400 \cdot 0,2 \cdot 0,8} = \sqrt{64} = 8$$`],"Aproximar",8,"",R`$\sqrt{npq}$`);
B(5,"Para estudiar los gustos musicales de un instituto, ¿qué muestra es más representativa?",["En todos los cursos, al azar: cualquiera puede salir."],"Representativa",["40 estudiantes sorteados entre todos los cursos","40 estudiantes de 1.º de ESO","40 estudiantes del coro"],"","¿Puede salir cualquiera?");
B(5,"Una población tiene 300 hombres y 500 mujeres. En una muestra estratificada proporcional de 40 personas, ¿cuántas son mujeres?",[R`$$\dfrac{40}{800} = 0,05$$$$500 \cdot 0,05 = 25$$Son <b>25 mujeres</b>.`],"Estratificado",25,"","Mira qué parte de la población es la muestra.");
B(5,"En una muestra al azar de 80 personas, 28 van andando al trabajo. ¿Cuál es la estimación de la proporción?",[R`$$\widehat{p} = \dfrac{28}{80} = 0,35$$La estimación es <b>0,35</b>, el 35 %.`],"Estimar",0.35,"","Los que cumplen entre el total de la muestra.");
B(5,"Se eligen 25 fichas de un archivo de 1000 con muestreo sistemático. ¿Cada cuántas fichas se coge una?",["$$1000 : 25 = 40$$"],"Sistemático",40,"","Divide la población entre la muestra.");
})();
