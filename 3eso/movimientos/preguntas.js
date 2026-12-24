/* Batería de 20 para el examen */
(function(){
var B = K.bat, E = (L) => G.ejes(5, L), A = {f:"azul",c:"azul"}, R = {f:"rojo",c:"rojo"};
B(1,"¿Qué transformación <b>no</b> es un movimiento?",["La ampliación cambia el tamaño."],"Movimientos",["Una ampliación","Una simetría axial","Un giro"],"","Un movimiento conserva las distancias.");
B(1,"¿Cuáles son las coordenadas de $\\overrightarrow{AB}$, con $A(3, 1)$ y $B(-2, 5)$?",["$$(-2 - 3, \\; 5 - 1) = (-5, 4)$$"],"Vectores",["$(-5, 4)$","$(5, -4)$","$(1, 6)$"],"","Extremo menos origen.");
B(1,"¿Cuál es el módulo del vector $(6, -8)$?",["$$\\sqrt{36 + 64} = \\sqrt{100} = 10$$"],"Módulo",10,"","Pitágoras.");
B(1,"Se traslada $P(-1, 4)$ con el vector $(3, -6)$. ¿Dónde acaba?",["$$(-1 + 3, \\; 4 - 6) = (2, -2)$$"],"Traslación",["$(2, -2)$","$(-4, 10)$","$(2, 10)$"],"","Suma el vector.");
B(1,"¿Qué vector traslada la figura azul a la roja?",["$(1, 1)$ va a $(-3, -4)$.$$(-3 - 1, \\; -4 - 1) = (-4, -5)$$"],"Traslación",["$(-4, -5)$","$(4, 5)$","$(-5, -4)$"],"","Mira a dónde va un vértice.",E([["p",[[1,1],[3,1],[1,4]],A],["p",[[-3,-4],[-1,-4],[-3,-1]],R]]));
B(1,"Se traslada una figura con el vector $(2, 5)$ y después con $(1, -3)$. ¿Qué vector la lleva directamente?",["$$(2 + 1, \\; 5 - 3) = (3, 2)$$"],"Composición",["$(3, 2)$","$(1, 8)$","$(3, 8)$"],"","Suma los vectores.");
B(1,"¿Qué distancia hay entre $A(1, 1)$ y $B(9, 16)$?",["$$\\overrightarrow{AB} = (8, 15)$$$$\\sqrt{64 + 225} = \\sqrt{289} = 17$$"],"Distancia",17,"","Es el módulo del vector.");
B(2,"Se gira $P(5, 2)$ un ángulo de 90º en sentido positivo, con centro en el origen. ¿Dónde acaba?",["$(x, y)$ pasa a $(-y, x)$: $(-2, 5)$."],"Giro",["$(-2, 5)$","$(2, -5)$","$(-5, -2)$"],"","Positivo es contrario a las agujas del reloj.");
B(2,"¿Cuál es el simétrico de $(-4, 3)$ respecto del origen?",["$(4, -3)$"],"Simetría central",["$(4, -3)$","$(4, 3)$","$(-4, -3)$"],"","Cambian los dos signos.");
B(2,"¿Qué giro es la simetría central?",["De 180º."],"Simetría central",180,"º","Media vuelta.");
B(2,"¿Cuál es el menor ángulo que hay que girar un octógono regular, alrededor de su centro, para que coincida?",["$$360º : 8 = 45º$$"],"Coincidir",45,"º","Una vuelta entre el número de lados.");
B(2,"¿Qué figura no tiene centro de simetría?",["Al girarlo 180º, el triángulo queda al revés."],"Centro de simetría",["Un triángulo equilátero","Un romboide","Un hexágono regular"],"","Gírala media vuelta.");
B(2,"¿Qué giro con centro en el origen lleva la figura azul a la roja?",["$(1, 1)$ pasa a $(-1, -1)$ y $(4, 1)$ a $(-4, -1)$: cambian los dos signos."],"Giro",["180º","90º","−90º"],"","Mira a dónde va el vértice (4, 1).",E([["p",[[1,1],[4,1],[4,2]],A],["p",[[-1,-1],[-4,-1],[-4,-2]],R]]));
B(3,"¿Cuál es el simétrico de $(2, -7)$ respecto del eje X?",["Cambia la segunda: $(2, 7)$."],"Simetría axial",["$(2, 7)$","$(-2, -7)$","$(-2, 7)$"],"","El eje X es el horizontal.");
B(3,"¿Cuál es el simétrico de $(-3, 5)$ respecto del eje Y?",["Cambia la primera: $(3, 5)$."],"Simetría axial",["$(3, 5)$","$(-3, -5)$","$(3, -5)$"],"","El eje Y es el vertical.");
B(3,"¿Qué movimiento lleva la figura azul a la roja?",["$(1, 1)$ pasa a $(1, -1)$: es la simetría de eje X."],"Reconocer",["Simetría de eje X","Simetría de eje Y","Giro de 180º"],"","¿Qué coordenada cambia de signo?",E([["p",[[1,1],[4,1],[1,4]],A],["p",[[1,-1],[4,-1],[1,-4]],R]]));
B(3,"¿Cuántos ejes de simetría tiene un heptágono regular?",["Tantos como lados: 7."],"Ejes",7,"ejes","Es un polígono regular.");
B(3,"¿Con qué polígono regular, usando solo ese, se puede cubrir el plano?",["$360 : 120 = 3$ exacto. Con el pentágono, de 108º, y el octógono, de 135º, no sale exacto."],"Mosaicos",["El hexágono","El pentágono","El octógono"],"","Su ángulo tiene que dividir a 360º.");
B(3,"Dos simetrías de ejes paralelos que distan 3 cm equivalen a una traslación. ¿De cuántos centímetros?",["$$2 \\cdot 3 = 6 \\text{ cm}$$"],"Composición",6,"cm","El doble de la distancia.");
B(3,"¿Cuál es el simétrico de $(2, 6)$ respecto de la recta $y = x$?",["Se cambian las coordenadas: $(6, 2)$."],"Simetría axial",["$(6, 2)$","$(-2, -6)$","$(-6, -2)$"],"","La primera pasa a ser la segunda.");
})();
