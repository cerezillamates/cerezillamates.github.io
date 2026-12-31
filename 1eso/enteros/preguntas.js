/* Batería de 20 para el examen: apartado, enunciado, pasos, tipo, respuesta (número, o lista con la buena la primera), unidad, pista */
(function(){
var B = K.bat;
B(1,"¿Cuánto vale $|{-15}|$?",["Es la distancia al cero: $|{-15}| = 15$."],"Valor absoluto",15,"","El valor absoluto es una distancia.");
B(1,"¿Cuál es el mayor?",["El que está más a la derecha en la recta: $-2$. Es el más cercano al cero."],"Ordenar",["$-2$","$-7$","$-12$"],"","En la recta, el que está más a la derecha.");
B(1,"¿Cuál es el orden correcto de menor a mayor?",["$$-9 < -4 < 0 < 2$$"],"Ordenar",["$-9 < -4 < 0 < 2$","$0 < 2 < -4 < -9$","$-4 < -9 < 0 < 2$"],"","El negativo más alejado del cero es el menor.");
B(1,"¿Cuántos números enteros hay entre $-3$ y $2$, sin contar los extremos?",["Son $-2$, $-1$, $0$ y $1$: <b>4</b>."],"La recta",4,"","Escríbelos y no olvides el cero.");
B(1,"El opuesto de $-13$ es…",["Está a la misma distancia del cero, al otro lado: $13$."],"Opuesto",["$13$","$-13$","$0$"],"","Mismo valor absoluto y signo contrario.");
for(const [s,m1,m2] of [["-9+5","$4$","$-14$"],["-6-8","$14$","$2$"]]) (function(){ var p = K.op(s), r = K.res.n; B(2,"Calcula "+K.tex(s),p,"Sumar y restar",["$"+r+"$",m1,m2],"","Mira si los signos son iguales o distintos."); })();
B(2,"Calcula $4 - (-11)$",["$$4 - (-11) = 4 + 11 = 15$$"],"Paréntesis",15,"","Restar un número es sumar su opuesto.");
B(2,"Calcula $-3 + 10 - 6 + 5 - 2$",["Positivos: $10 + 5 = 15$. Negativos: $3 + 6 + 2 = 11$.","$$15 - 11 = 4$$"],"Varios números",4,"","Agrupa positivos y negativos.");
B(2,"Calcula "+K.tex("8-(2-7)"),K.op("8-(2-7)"),"Paréntesis",13,"","Haz primero el paréntesis.");
B(3,"Calcula $(-7) \\cdot (-8)$",["Signos iguales: positivo.$$(-7) \\cdot (-8) = 56$$"],"Multiplicar",56,"","Signos iguales, positivo.");
B(3,"Calcula $(-48) : 6$",["Signos distintos: negativo.$$(-48) : 6 = -8$$"],"Dividir",["$-8$","$8$","$-42$"],"","Signos distintos, negativo.");
B(3,"Calcula "+K.tex("6-5*(-2)"),K.op("6-5*(-2)"),"Combinadas",16,"","Primero la multiplicación.");
B(3,"Calcula "+K.tex("(4-9)*3+7"),K.op("(4-9)*3+7"),"Combinadas",["$-8$","$22$","$-50$"],"","Paréntesis, multiplicación y suma.");
B(3,"Calcula "+K.tex("(-18) : (-3) - 4*2"),K.op("(-18) : (-3) - 4*2"),"Combinadas",["$-2$","$4$","$-14$"],"","Divisiones y multiplicaciones antes que restas.");
B(4,"Por la mañana había $-6$ °C y a mediodía 9 °C. ¿Cuántos grados ha subido?",["$$9 - (-6) = 9 + 6 = 15$$Ha subido <b>15 grados</b>."],"Diferencia",15,"grados","El mayor menos el menor.");
B(4,"Un minero está a 40 m de profundidad y sube 5 m cada minuto. ¿Cuántos minutos tarda en llegar a la superficie?",["$$40 : 5 = 8$$Tarda <b>8 minutos</b>."],"Se repite",8,"minutos","Tiene que subir 40 m.");
B(4,"Tengo 35 €, compro 3 entradas de 14 € y mi hermana paga lo que falta. ¿Cuánto pone ella?",["$$35 - 3 \\cdot 14 = 35 - 42 = -7$$Faltan 7 €: ella pone <b>7 €</b>."],"Dinero",7,"€","Calcula primero lo que cuestan las tres.");
B(4,"En un juego empiezo con 0 puntos, gano 4, pierdo 9, gano 2 y pierdo 3. ¿Cuántos puntos tengo?",["$$4 - 9 + 2 - 3 = 6 - 12 = -6$$Tengo <b>−6 puntos</b>."],"Cambios seguidos",["$-6$","$6$","$-10$"],"","Ganar suma y perder resta.");
B(4,"Un edificio tiene 4 sótanos y 12 plantas sobre la calle. ¿Cuántas plantas sube el ascensor desde el sótano 4 hasta la planta 12?",["$$12 - (-4) = 16$$Sube <b>16 plantas</b>."],"Diferencia",16,"plantas","El sótano 4 es $-4$ y la calle es el 0.");
})();
