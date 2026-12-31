/* Batería de 20 para el examen */
(function(){
var B = K.bat;
B(1,"«Al doble de un número le sumo 7» se escribe…",["El doble es $2x$. Más 7: $2x + 7$."],"Traducir",["$2x + 7$","$2 \\cdot (x + 7)$","$x^2 + 7$"],"","El doble es solo del número.");
B(1,"«A la mitad de un número le resto 3» se escribe…",["La mitad es $\\dfrac{x}{2}$. Menos 3: $\\dfrac{x}{2} - 3$."],"Traducir",["$\\dfrac{x}{2} - 3$","$2x - 3$","$\\dfrac{x - 3}{2}$"],"","La mitad es dividir entre 2.");
B(1,"¿Cuánto vale $4x - 9$ para $x = 5$?",["$$4 \\cdot 5 - 9 = 11$$"],"Valor numérico",11,"","Cambia la x por 5.");
B(1,"¿Cuánto vale $3x + 1$ para $x = -2$?",["$$3 \\cdot (-2) + 1 = -6 + 1 = -5$$"],"Valor numérico",["$-5$","$7$","$-7$"],"","Pon el −2 entre paréntesis.");
B(1,"Reduce $9x - 4 - 2x + 10$",["$$9x - 2x = 7x \\qquad -4 + 10 = 6$$$$7x + 6$$"],"Reducir",["$7x + 6$","$13x$","$7x - 14$"],"","Las x por un lado y los números por otro.");
B(1,"Quita el paréntesis: $6 \\cdot (x - 2)$",["$$6x - 12$$"],"Paréntesis",["$6x - 12$","$6x - 2$","$x - 12$"],"","Multiplica los dos términos.");
B(2,"¿Qué número es solución de $2x + 3 = 11$?",["$$2x = 8$$$$x = 4$$"],"Solución",["$4$","$7$","$3$"],"","Prueba cada uno.");
B(2,"Resuelve $9x = 63$",["$$x = \\dfrac{63}{9} = 7$$"],"Un paso",7,"","Divide entre 9.");
B(2,"Resuelve $\\dfrac{x}{6} = 4$",["$$x = 4 \\cdot 6 = 24$$"],"Un paso",24,"","Multiplica por 6.");
B(2,"Resuelve $5x - 8 = 27$",["$$5x = 35$$$$x = 7$$"],"Dos pasos",7,"","Primero suma 8.");
B(2,"Resuelve $x + 9 = 4$",["$$x = 4 - 9 = -5$$"],"Un paso",["$x = -5$","$x = 5$","$x = 13$"],"","Resta 9.");
B(2,"Resuelve $20 - 3x = 2$",["$$-3x = 2 - 20 = -18$$$$x = \\dfrac{-18}{-3} = 6$$"],"Dos pasos",6,"","El 20 está sumando: pasa restando. El −3 divide con su signo.");
B(2,"Resuelve $6x + 1 = 2x + 21$",["$$6x - 2x = 21 - 1$$$$4x = 20$$$$x = 5$$"],"x en los dos lados",5,"","Pasa las x a un miembro.");
B(2,"Resuelve $4 \\cdot (x - 3) = 20$",["$$4x - 12 = 20$$$$4x = 32$$$$x = 8$$"],"Paréntesis",8,"","Quita primero el paréntesis.");
B(3,"Si al doble de un número le resto 9, sale 13. ¿Qué número es?",["$$2x - 9 = 13$$$$2x = 22$$$$x = 11$$El número es el <b>11</b>."],"Números",11,"","Escribe la ecuación.");
B(3,"Un número y su siguiente suman 51. ¿Cuál es el menor?",["$$x + x + 1 = 51$$$$2x = 50$$$$x = 25$$El menor es el <b>25</b>."],"Números",25,"","El siguiente es x + 1.");
B(3,"En una granja hay 60 animales, entre ovejas y cabras. Hay el triple de ovejas que de cabras. ¿Cuántas ovejas hay?",["Cabras: $x$. Ovejas: $3x$.$$4x = 60$$$$x = 15$$","Ovejas: $3 \\cdot 15 = 45$. Hay <b>45 ovejas</b>."],"Reparto",45,"ovejas","Mira bien qué preguntan.");
B(3,"El largo de un rectángulo mide 4 cm más que el ancho y el perímetro es 28 cm. ¿Cuánto mide el ancho?",["$$x + x + 4 + x + x + 4 = 28$$$$4x + 8 = 28$$$$4x = 20$$$$x = 5$$El ancho mide <b>5 cm</b>."],"Geometría",5,"cm","Suma los cuatro lados.");
B(3,"Compro 3 cuadernos iguales y un estuche de 6 €. Pago 18 €. ¿Cuánto cuesta un cuaderno?",["$$3x + 6 = 18$$$$3x = 12$$$$x = 4$$Cada cuaderno cuesta <b>4 €</b>."],"Compra",4,"€","Quita antes el estuche.");
B(3,"Ana tiene $x$ años y su hermano 3 menos. Entre los dos suman 25. ¿Qué ecuación lo expresa?",["El hermano tiene $x - 3$.$$x + x - 3 = 25$$"],"Plantear",["$x + x - 3 = 25$","$x - 3 = 25$","$x + 3x = 25$"],"","El hermano tiene x − 3.");
})();
