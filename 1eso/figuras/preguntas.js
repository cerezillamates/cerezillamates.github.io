/* Batería de 20 para el examen */
(function(){
var B = K.bat, rd = Math.PI/180, C = (r,g) => [r*Math.cos(g*rd), r*Math.sin(g*rd)];
B(1,"Un ángulo de 127° es…",["Está entre 90° y 180°."],"Tipos",["Obtuso","Agudo","Llano"],"","¿Es mayor que 90°?");
B(1,"¿Cuánto mide el complementario de 17°?",["$$90° - 17° = 73°$$"],"Complementario",73,"°","Suman 90°.");
B(1,"¿Cuánto mide el suplementario de 64°?",["$$180° - 64° = 116°$$"],"Suplementario",116,"°","Suman 180°.");
B(1,"Halla el ángulo $x$.",["Es opuesto por el vértice al de 38°.$$x = 38°$$"],"Opuestos",38,"°","¿Cómo son dos ángulos opuestos por el vértice?",G.f([["l",[C(5,0),C(5,180)]],["l",[C(5,38),C(5,218)]],["g",[0,0],C(5,0),C(5,38),"38°"],["g",[0,0],C(5,180),C(5,218),"x"]],{alto:250}));
B(1,"Calcula $27° \\, 45' + 13° \\, 30'$",["$$40° \\, 75' = 41° \\, 15'$$"],"Minutos",["$41° \\, 15'$","$40° \\, 15'$","$41° \\, 75'$"],"","60 minutos son un grado.");
B(1,"Calcula $60° - 18° \\, 25'$",["$$59° \\, 60' - 18° \\, 25' = 41° \\, 35'$$"],"Minutos",["$41° \\, 35'$","$42° \\, 25'$","$41° \\, 75'$"],"","Cambia un grado por 60 minutos.");
B(2,"Un triángulo tiene ángulos de 55° y 62°. ¿Cuánto mide el tercero?",["$$180° - 55° - 62° = 63°$$"],"Triángulo",63,"°","Los tres suman 180°.");
B(2,"Un triángulo tiene los lados de 6, 6 y 10 cm. ¿Cómo es?",["Tiene dos lados iguales."],"Clasificar",["Isósceles","Escaleno","Equilátero"],"","¿Cuántos lados iguales tiene?");
B(2,"En un triángulo rectángulo, un ángulo agudo mide 41°. ¿Cuánto mide el otro?",["$$180° - 90° - 41° = 49°$$"],"Triángulo",49,"°","Los dos agudos suman 90°.");
B(2,"¿Con qué lados se puede formar un triángulo?",["$5 + 6 = 11$, más que 9. En los otros, $3 + 4 = 7$ y $2 + 5 = 7$, menos que el lado mayor."],"Lados",["5, 6 y 9 cm","3, 4 y 8 cm","2, 5 y 10 cm"],"","El mayor tiene que ser menor que la suma de los otros.");
B(2,"Los dos ángulos iguales de un triángulo isósceles miden 72°. ¿Cuánto mide el otro?",["$$180° - 2 \\cdot 72° = 36°$$"],"Isósceles",36,"°","Resta los dos a 180°.");
B(2,"Tres ángulos de un cuadrilátero convexo miden 90°, 85° y 120°. ¿Cuánto mide el cuarto?",["$$360° - 90° - 85° - 120° = 65°$$"],"Cuadrilátero",65,"°","Suman 360°.");
B(2,"Un cuadrilátero tiene solo dos lados paralelos. ¿Qué es?",["Un <b>trapecio</b>."],"Cuadriláteros",["Un trapecio","Un romboide","Un rombo"],"","Los paralelogramos tienen dos pares.");
B(2,"Un ángulo de un rombo mide 50°. ¿Cuánto mide cada uno de los dos ángulos obtusos?",["$$360° - 2 \\cdot 50° = 260°$$$$260° : 2 = 130°$$"],"Rombo",130,"°","Los opuestos son iguales y todos suman 360°.");
B(3,"¿Cuánto mide cada ángulo de un hexágono regular?",["Se parte en 4 triángulos.$$4 \\cdot 180° = 720°$$","$$720° : 6 = 120°$$"],"Polígonos",120,"°","Pártelo en triángulos desde un vértice.");
B(3,"¿Cuántas diagonales tiene un octógono?",["$$\\dfrac{8 \\cdot (8 - 3)}{2} = 20$$"],"Diagonales",20,"diagonales","De cada vértice salen 5. No las cuentes dos veces.");
B(3,"El diámetro de una circunferencia mide 17 cm. ¿Cuánto mide el radio?",["$$17 : 2 = 8,5 \\text{ cm}$$"],"Circunferencia",8.5,"cm","La mitad.");
B(3,"Una recta está a 3 cm del centro de una circunferencia de 3 cm de radio. ¿Cómo es?",["La distancia es igual al radio: la toca en un punto."],"Posiciones",["Tangente","Secante","Exterior"],"","Compara la distancia con el radio.");
B(3,"¿Cuántos ejes de simetría tiene un triángulo equilátero?",["Tantos como lados: 3."],"Simetría",3,"ejes","Es un polígono regular.");
B(3,"Un segmento une dos puntos de una circunferencia sin pasar por el centro. ¿Qué es?",["Una <b>cuerda</b>. Si pasara por el centro sería un diámetro."],"Circunferencia",["Una cuerda","Un radio","Un diámetro"],"","El diámetro sí pasa por el centro.");
})();
