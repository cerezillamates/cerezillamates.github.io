/* Batería de 20 para el examen */
(function(){
var B = K.bat, rd = Math.PI/180, C = (r,g) => [r*Math.cos(g*rd), r*Math.sin(g*rd)];
B(1,"Un ángulo de 127º es…",["Está entre 90º y 180º."],"Tipos",["Obtuso","Agudo","Llano"],"","¿Es mayor que 90º?");
B(1,"¿Cuánto mide el complementario de 17º?",["$$90º - 17º = 73º$$"],"Complementario",73,"º","Suman 90º.");
B(1,"¿Cuánto mide el suplementario de 64º?",["$$180º - 64º = 116º$$"],"Suplementario",116,"º","Suman 180º.");
B(1,"Halla el ángulo $x$.",["Es opuesto por el vértice al de 38º.$$x = 38º$$"],"Opuestos",38,"º","¿Cómo son dos ángulos opuestos por el vértice?",G.f([["l",[C(5,0),C(5,180)]],["l",[C(5,38),C(5,218)]],["g",[0,0],C(5,0),C(5,38),"38º"],["g",[0,0],C(5,180),C(5,218),"x"]],{alto:250}));
B(1,"Calcula $27º \\, 45' + 13º \\, 30'$",["$$40º \\, 75' = 41º \\, 15'$$"],"Minutos",["$41º \\, 15'$","$40º \\, 15'$","$41º \\, 75'$"],"","60 minutos son un grado.");
B(1,"Calcula $60º - 18º \\, 25'$",["$$59º \\, 60' - 18º \\, 25' = 41º \\, 35'$$"],"Minutos",["$41º \\, 35'$","$42º \\, 25'$","$41º \\, 75'$"],"","Cambia un grado por 60 minutos.");
B(2,"Un triángulo tiene ángulos de 55º y 62º. ¿Cuánto mide el tercero?",["$$180º - 55º - 62º = 63º$$"],"Triángulo",63,"º","Los tres suman 180º.");
B(2,"Un triángulo tiene los lados de 6, 6 y 10 cm. ¿Cómo es?",["Tiene dos lados iguales."],"Clasificar",["Isósceles","Escaleno","Equilátero"],"","¿Cuántos lados iguales tiene?");
B(2,"En un triángulo rectángulo, un ángulo agudo mide 41º. ¿Cuánto mide el otro?",["$$180º - 90º - 41º = 49º$$"],"Triángulo",49,"º","Los dos agudos suman 90º.");
B(2,"¿Con qué lados se puede formar un triángulo?",["$5 + 6 = 11$, más que 9. En los otros, $3 + 4 = 7$ y $2 + 5 = 7$, menos que el lado mayor."],"Lados",["5, 6 y 9 cm","3, 4 y 8 cm","2, 5 y 10 cm"],"","El mayor tiene que ser menor que la suma de los otros.");
B(2,"Los dos ángulos iguales de un triángulo isósceles miden 72º. ¿Cuánto mide el otro?",["$$180º - 2 \\cdot 72º = 36º$$"],"Isósceles",36,"º","Resta los dos a 180º.");
B(2,"Tres ángulos de un cuadrilátero convexo miden 90º, 85º y 120º. ¿Cuánto mide el cuarto?",["$$360º - 90º - 85º - 120º = 65º$$"],"Cuadrilátero",65,"º","Suman 360º.");
B(2,"Un cuadrilátero tiene solo dos lados paralelos. ¿Qué es?",["Un <b>trapecio</b>."],"Cuadriláteros",["Un trapecio","Un romboide","Un rombo"],"","Los paralelogramos tienen dos pares.");
B(2,"Un ángulo de un rombo mide 50º. ¿Cuánto mide cada uno de los dos ángulos obtusos?",["$$360º - 2 \\cdot 50º = 260º$$$$260º : 2 = 130º$$"],"Rombo",130,"º","Los opuestos son iguales y todos suman 360º.");
B(3,"¿Cuántos lados tiene un eneágono?",["Nueve."],"Polígonos",9,"lados","Uno más que el octógono.");
B(3,"¿Cuántas diagonales tiene un octógono?",["$$\\dfrac{8 \\cdot (8 - 3)}{2} = 20$$"],"Diagonales",20,"diagonales","De cada vértice salen 5. No las cuentes dos veces.");
B(3,"El diámetro de una circunferencia mide 17 cm. ¿Cuánto mide el radio?",["$$17 : 2 = 8,5 \\text{ cm}$$"],"Circunferencia",8.5,"cm","La mitad.");
B(3,"Una recta está a 3 cm del centro de una circunferencia de 3 cm de radio. ¿Cómo es?",["La distancia es igual al radio: la toca en un punto."],"Posiciones",["Tangente","Secante","Exterior"],"","Compara la distancia con el radio.");
B(3,"¿Cuántos ejes de simetría tiene un triángulo equilátero?",["Tantos como lados: 3."],"Simetría",3,"ejes","Es un polígono regular.");
B(3,"Un segmento une dos puntos de una circunferencia sin pasar por el centro. ¿Qué es?",["Una <b>cuerda</b>. Si pasara por el centro sería un diámetro."],"Circunferencia",["Una cuerda","Un radio","Un diámetro"],"","El diámetro sí pasa por el centro.");
})();
