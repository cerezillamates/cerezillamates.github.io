/* Batería de 20 para el examen */
(function(){
var B = K.bat, P = G.pi;
B(1,"¿Cuántas aristas tiene un prisma pentagonal?",["5 en cada base y 5 laterales.$$5 + 5 + 5 = 15$$"],"Elementos",15,"aristas","Cuenta las de las dos bases y las laterales.");
B(1,"Un poliedro convexo tiene 9 caras y 16 aristas. ¿Cuántos vértices tiene?",["$$9 + V = 16 + 2$$$$V = 18 - 9 = 9$$"],"Euler",9,"vértices","Caras más vértices es aristas más 2.");
B(1,"¿Qué poliedro regular tiene 8 caras?",["El <b>octaedro</b>, con 8 triángulos."],"Regulares",["Octaedro","Dodecaedro","Icosaedro"],"","«Octo» es ocho.");
B(1,"Al girar un triángulo rectángulo alrededor de un cateto sale…",["Un <b>cono</b>: ese cateto es la altura y el otro, el radio."],"Revolución",["Un cono","Un cilindro","Una pirámide"],"","¿Qué dibuja la hipotenusa al girar?");
B(1,"Un cono tiene 8 cm de radio y 15 cm de altura. ¿Cuánto mide la generatriz?",[G.hip(8,15,"cm","g")],"Generatriz",17,"cm","Es la hipotenusa.",G.cono(8,15,["8 cm","15 cm","g"]));
B(2,"Halla el área total de un ortoedro de 7, 3 y 5 cm.",["Tres parejas de caras iguales.$$2 \\cdot 7 \\cdot 3 + 2 \\cdot 7 \\cdot 5 + 2 \\cdot 3 \\cdot 5$$","$$42 + 70 + 30 = 142 \\text{ cm}^2$$"],"Ortoedro",142,"cm²","Son tres parejas de rectángulos.",G.caja(7,3,5,["7 cm","3 cm","5 cm"]));
B(2,"Halla el área total de un cubo de 8 cm de arista.",["$$6 \\cdot 8^2 = 6 \\cdot 64 = 384 \\text{ cm}^2$$"],"Cubo",384,"cm²","Seis caras cuadradas.");
B(2,"El área lateral de un cilindro de radio 6 cm y altura 5 cm es…",["$$A_L = 2 \\pi \\cdot 6 \\cdot 5 = "+P(60,"cm^2")+"$$"],"Cilindro",["$60 \\pi$ cm²","$30 \\pi$ cm²","$180 \\pi$ cm²"],"","Longitud de la circunferencia por altura.");
B(2,"El área total de un cilindro de radio 3 cm y altura 4 cm es…",["$$A_L = 2 \\pi \\cdot 3 \\cdot 4 = 24 \\pi$$","$$A_T = 24 \\pi + 2 \\pi \\cdot 3^2 = 24 \\pi + 18 \\pi = "+P(42,"cm^2")+"$$"],"Cilindro",["$42 \\pi$ cm²","$24 \\pi$ cm²","$33 \\pi$ cm²"],"","Lateral más las dos bases.");
B(2,"Un prisma recto de 9 cm de altura tiene por base un cuadrado de 4 cm de lado. ¿Cuál es su área lateral?",["$$A_L = 4 \\cdot 4 \\cdot 9 = 144 \\text{ cm}^2$$"],"Prisma",144,"cm²","Perímetro de la base por altura.");
B(3,"Una pirámide regular de base cuadrada tiene 16 cm de lado y 6 cm de altura. ¿Cuánto mide su apotema?",["Medio lado: 8 cm."+G.hip(6,8,"cm")],"Apotema",10,"cm","Altura y medio lado son los catetos.",G.pir(16,6,["16 cm","6 cm","a"]));
B(3,"Halla el área total de una pirámide regular de base cuadrada de 8 cm de lado y 11 cm de apotema.",["$$A_L = \\dfrac{4 \\cdot 8 \\cdot 11}{2} = 176 \\text{ cm}^2$$","$$A_T = 176 + 8^2 = 240 \\text{ cm}^2$$"],"Pirámide",240,"cm²","Cuatro triángulos y la base.");
B(3,"El área lateral de un cono de radio 4 cm y generatriz 9 cm es…",["$$A_L = \\pi \\cdot 4 \\cdot 9 = "+P(36,"cm^2")+"$$"],"Cono",["$36 \\pi$ cm²","$72 \\pi$ cm²","$52 \\pi$ cm²"],"","Pi por radio por generatriz.");
B(3,"El área de una esfera de 10 cm de radio es…",["$$A = 4 \\pi \\cdot 10^2 = "+P(400,"cm^2")+"$$"],"Esfera",["$400 \\pi$ cm²","$100 \\pi$ cm²","$40 \\pi$ cm²"],"","Cuatro círculos.");
B(4,"¿Cuántos litros caben en un depósito de 2 m por 1,5 m y 1 m de alto?",["$$V = 2 \\cdot 1,5 \\cdot 1 = 3 \\text{ m}^3$$","$$3 \\cdot 1000 = 3000 \\text{ litros}$$Caben <b>3 000 litros</b>."],"Capacidad",3000,"litros","1 m³ son 1 000 litros.");
B(4,"El volumen de un cilindro de 5 cm de radio y 4 cm de altura es…",["$$V = \\pi \\cdot 5^2 \\cdot 4 = "+P(100,"cm^3")+"$$"],"Cilindro",["$100 \\pi$ cm³","$40 \\pi$ cm³","$20 \\pi$ cm³"],"","Área del círculo por altura.");
B(4,"Halla el volumen de una pirámide de base cuadrada de 6 cm de lado y 7 cm de altura.",["$$V = \\dfrac{6^2 \\cdot 7}{3} = \\dfrac{252}{3} = 84 \\text{ cm}^3$$"],"Pirámide",84,"cm³","La tercera parte del prisma.");
B(4,"Un cono tiene 3 cm de radio y 5 cm de generatriz. Su volumen es…",["Altura."+G.cat(5,3,"cm","h"),"$$V = \\dfrac{\\pi \\cdot 3^2 \\cdot 4}{3} = "+P(12,"cm^3")+"$$"],"Cono",["$12 \\pi$ cm³","$15 \\pi$ cm³","$36 \\pi$ cm³"],"","Necesitas la altura, no la generatriz.");
B(4,"El volumen de una esfera de 9 cm de radio es…",["$$V = \\dfrac{4}{3} \\pi \\cdot 9^3 = \\dfrac{4 \\cdot 729}{3} \\pi = "+P(972,"cm^3")+"$$"],"Esfera",["$972 \\pi$ cm³","$324 \\pi$ cm³","$729 \\pi$ cm³"],"","Cuatro tercios de pi por el radio al cubo.");
B(4,"El agua de un recipiente con forma de ortoedro, de base 30 cm por 20 cm, sube 2 cm al meter una piedra que queda cubierta. ¿Cuál es el volumen de la piedra?",["Es el volumen que sube.$$30 \\cdot 20 \\cdot 2 = 1200 \\text{ cm}^3$$La piedra tiene un volumen de <b>1 200 cm³</b>."],"Problema",1200,"cm³","La piedra desplaza agua: ¿qué forma tiene lo que ha subido?");
})();
