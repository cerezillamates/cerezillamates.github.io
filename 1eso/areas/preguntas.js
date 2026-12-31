/* Batería de 20 para el examen */
(function(){
var B = K.bat, P = G.pi;
B(1,"¿Cuál es el perímetro de un rectángulo de 13 cm por 6 cm?",["$$2 \\cdot 13 + 2 \\cdot 6 = 38 \\text{ cm}$$"],"Perímetro",38,"cm","Suma los cuatro lados.");
B(1,"El perímetro de un cuadrado es 28 cm. ¿Cuál es su área?",["$$28 : 4 = 7 \\text{ cm}$$$$7 \\cdot 7 = 49 \\text{ cm}^2$$"],"Cuadrado",49,"cm²","Primero, el lado.");
B(1,"¿Cuántos centímetros cuadrados son 2 m²?",["$$2 \\cdot 10\\,000 = 20\\,000 \\text{ cm}^2$$"],"Unidades",["20 000 cm²","200 cm²","2 000 cm²"],"","Un metro cuadrado es un cuadrado de 100 por 100 cm.");
B(1,"¿Cuántos metros cuadrados son 450 dm²?",["$$450 : 100 = 4,5 \\text{ m}^2$$"],"Unidades",4.5,"m²","En superficie va de 100 en 100.");
B(1,"¿Cuántas hectáreas son 60 000 m²?",["$$60\\,000 : 10\\,000 = 6 \\text{ ha}$$"],"Unidades",6,"ha","Una hectárea son 10 000 m².");
B(1,"Un pentágono regular tiene 35 cm de perímetro. ¿Cuánto mide el lado?",["$$35 : 5 = 7 \\text{ cm}$$"],"Perímetro",7,"cm","Tiene 5 lados iguales.");
B(2,"Halla el área de un triángulo de 16 cm de base y 7 cm de altura.",["$$\\dfrac{16 \\cdot 7}{2} = 56 \\text{ cm}^2$$"],"Triángulo",56,"cm²","Base por altura entre 2.");
B(2,"Halla el área de este romboide.",["La altura es 4 cm.$$9 \\cdot 4 = 36 \\text{ cm}^2$$"],"Paralelogramo",36,"cm²","La altura es perpendicular a la base.",G.f([["p",[[0,0],[9,0],[12,4],[3,4]],{lados:["9 cm","5 cm","",""]}],["l",[[3,0],[3,4]],{c:"rojo",d:1}],["r",[3,0],[9,0],[3,4]],["n",[3,0],[3,4],"4 cm",1]],{alto:240}));
B(2,"Las diagonales de un rombo miden 18 cm y 11 cm. ¿Cuál es su área?",["$$\\dfrac{18 \\cdot 11}{2} = 99 \\text{ cm}^2$$"],"Rombo",99,"cm²","Diagonal por diagonal entre 2.");
B(2,"Un trapecio tiene bases de 15 cm y 9 cm y 8 cm de altura. ¿Cuál es su área?",["$$\\dfrac{(15 + 9) \\cdot 8}{2} = 96 \\text{ cm}^2$$"],"Trapecio",96,"cm²","Suma las bases, por la altura, entre 2.");
B(2,"Un hexágono regular tiene 6 cm de lado y unos 5,2 cm de apotema. ¿Cuál es su área aproximada?",["$$P = 36 \\text{ cm}$$$$A \\approx \\dfrac{36 \\cdot 5,2}{2} = 93,6 \\text{ cm}^2$$"],"Polígono regular",93.6,"cm²","Perímetro por apotema entre 2.");
B(2,"El área de un rectángulo es 91 cm² y la base mide 13 cm. ¿Cuánto mide la altura?",["$$91 : 13 = 7 \\text{ cm}$$"],"Hacia atrás",7,"cm","Divide.");
B(2,"Los catetos de un triángulo rectángulo miden 5 cm y 12 cm. ¿Cuál es su área?",["$$\\dfrac{5 \\cdot 12}{2} = 30 \\text{ cm}^2$$"],"Triángulo",30,"cm²","Un cateto es la base y el otro la altura.");
B(3,"La longitud de una circunferencia de 4 cm de radio es…",["$$2 \\cdot \\pi \\cdot 4 = "+P(8,"cm")+"$$"],"Longitud",["$8 \\pi$ cm","$16 \\pi$ cm","$4 \\pi$ cm"],"","Dos por pi por el radio.");
B(3,"El área de un círculo de 6 cm de radio es…",["$$\\pi \\cdot 6^2 = "+P(36,"cm^2")+"$$"],"Área",["$36 \\pi$ cm²","$12 \\pi$ cm²","$6 \\pi$ cm²"],"","El radio, al cuadrado.");
B(3,"El área de un círculo de 10 cm de diámetro es…",["Radio: 5 cm.$$\\pi \\cdot 5^2 = "+P(25,"cm^2")+"$$"],"Área",["$25 \\pi$ cm²","$100 \\pi$ cm²","$10 \\pi$ cm²"],"","Primero, el radio.");
B(3,"Halla el área de esta figura. Todos los ángulos son rectos.",["$$8 \\cdot 2 = 16 \\qquad 3 \\cdot (6 - 2) = 12$$","$$16 + 12 = 28 \\text{ cm}^2$$"],"Compuesta",28,"cm²","Divídela en dos rectángulos.",G.f([["p",[[0,0],[8,0],[8,2],[3,2],[3,6],[0,6]],{lados:["8 cm","2 cm","","","3 cm","6 cm"]}]],{alto:270}));
B(3,"En una pared de 5 m por 3 m hay una ventana de 1,5 m por 1 m. ¿Cuántos metros cuadrados hay que pintar?",["$$5 \\cdot 3 = 15 \\text{ m}^2$$$$1,5 \\cdot 1 = 1,5 \\text{ m}^2$$","$$15 - 1,5 = 13,5$$Hay que pintar <b>13,5 m²</b>."],"Con un hueco",13.5,"m²","Resta la ventana.");
B(3,"El área de medio círculo de 4 cm de radio es…",["$$\\dfrac{\\pi \\cdot 4^2}{2} = "+P(8,"cm^2")+"$$"],"Medio círculo",["$8 \\pi$ cm²","$16 \\pi$ cm²","$4 \\pi$ cm²"],"","La mitad del círculo entero.");
B(3,"Una rueda tiene 50 cm de diámetro. ¿Cuántos metros avanza en 100 vueltas? Toma $\\pi \\approx 3,14$.",["El diámetro son 0,5 m. En una vuelta avanza:$$3,14 \\cdot 0,5 = 1,57 \\text{ m}$$","$$100 \\cdot 1,57 = 157$$Avanza <b>157 m</b>."],"Rueda",157,"m","En cada vuelta avanza la longitud de la circunferencia.");
})();
