/* Batería de 20 para el examen */
(function(){
var B = K.bat;
B(1,"¿Cómo se escribe «doce unidades y 5 centésimas»?",["Las centésimas ocupan el segundo lugar: $12,05$."],"Escribir",["$12,05$","$12,5$","$12,005$"],"","Las centésimas ocupan dos lugares.");
B(1,"¿Cuál es el mayor?",["$0,30 > 0,29$ y $0,300 > 0,209$."],"Ordenar",["$0,3$","$0,29$","$0,209$"],"","Escríbelos con los mismos decimales.");
B(1,"¿Qué número está entre 1,7 y 1,8?",["$1,70 < 1,75 < 1,80$"],"Ordenar",["$1,75$","$1,07$","$1,85$"],"","Pon dos decimales: 1,70 y 1,80.");
B(1,"Trunca y redondea 5,867 a las décimas.",["Trunco: quito el 6 y el 7. Queda $5,8$.","Redondeo: la primera cifra que quito es 6, sumo 1. Queda $5,9$."],"Redondear y truncar",["Truncado $5,8$ y redondeado $5,9$","Truncado $5,9$ y redondeado $5,8$","Los dos $5,9$"],"","Truncar es solo quitar cifras.");
B(1,"Escribe en forma decimal $\\dfrac{19}{1000}$.",["$$19 : 1000 = 0,019$$"],"Fracción decimal",["$0,019$","$0,19$","$0,0019$"],"","Las milésimas ocupan tres lugares.");
B(2,"Calcula $15 - 6,72$",["$$15,00 - 6,72 = 8,28$$"],"Restar",8.28,"","15 es 15,00.");
B(2,"Calcula $0,4 \\cdot 0,05$",["$4 \\cdot 5 = 20$. Separo 3 decimales.$$0,020 = 0,02$$"],"Multiplicar",["$0,02$","$0,2$","$0,002$"],"","Cuenta los decimales de los dos.");
B(2,"Calcula $2,6 \\cdot 3,5$",["$26 \\cdot 35 = 910$. Separo 2 decimales.$$9,10 = 9,1$$"],"Multiplicar",9.1,"","Separa dos decimales.");
B(2,"Calcula $9 : 0,3$",["$$90 : 3 = 30$$"],"Dividir",30,"","Multiplica los dos por 10.");
B(2,"Calcula $4,2 : 1000$",["$$4,2 : 1000 = 0,0042$$"],"Unidad con ceros",["$0,0042$","$4200$","$0,042$"],"","La coma va a la izquierda.");
B(2,"Calcula $10 - 3 \\cdot 1,5$",["$$10 - 4,5 = 5,5$$"],"Combinadas",5.5,"","Primero la multiplicación.");
B(2,"Calcula $6,3 : 0,7 + 1,2$",["$$63 : 7 = 9$$$$9 + 1,2 = 10,2$$"],"Combinadas",10.2,"","Primero la división.");
B(3,"El kilo de pescado cuesta 12,80 €. ¿Cuánto cuestan 0,75 kg?",["$$0,75 \\cdot 12,80 = 9,60 \\text{ €}$$Cuestan <b>9,60 €</b>."],"Compra",9.6,"€","Multiplica.");
B(3,"Cinco entradas cuestan 32 €. ¿Cuánto cuesta una?",["$$32 : 5 = 6,40 \\text{ €}$$Cada entrada cuesta <b>6,40 €</b>."],"Precio por unidad",6.4,"€","Divide.");
B(3,"De una cinta de 3 m se cortan 4 trozos de 60 cm. ¿Cuántos metros quedan?",["60 cm son 0,6 m.$$4 \\cdot 0,6 = 2,4 \\text{ m}$$","$$3 - 2,4 = 0,6 \\text{ m}$$Quedan <b>0,6 m</b>."],"Distinta unidad",.6,"m","Pasa todo a metros.");
B(3,"¿Cuántas botellas de 0,75 L se llenan con 30 L?",["$$30 : 0,75 = 3000 : 75 = 40$$Se llenan <b>40 botellas</b>."],"Repartir",40,"botellas","Divide entre 0,75.");
B(4,"¿Cuántos metros son 0,65 km?",["$$0,65 \\cdot 1000 = 650 \\text{ m}$$Son <b>650 metros</b>."],"Unidades",650,"m","Un kilómetro son 1000 metros.");
B(4,"¿Cuántos kilos son 85 g?",["$$85 : 1000 = 0,085 \\text{ kg}$$"],"Unidades",["0,085 kg","0,85 kg","8,5 kg"],"","Divide entre 1000.");
B(4,"Pasa 3 hm 5 m 2 dm a metros.",["$$300 + 5 + 0,2 = 305,2 \\text{ m}$$"],"Forma compleja",305.2,"m","Pasa cada parte a metros y suma.");
B(4,"Escribe 2,06 L en forma compleja.",["El 2 son litros, no hay decilitros y el 6 son centilitros."],"Forma compleja",["2 L 6 cL","2 L 6 dL","2 daL 6 L"],"","La primera cifra decimal son los decilitros.");
})();
