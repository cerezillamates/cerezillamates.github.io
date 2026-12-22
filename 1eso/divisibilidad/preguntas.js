/* Batería de 20 para el control: apartado, enunciado, pasos, tipo, respuesta (número, o lista con la buena la primera), unidad, pista */
(function(){
var B = K.bat, M = (a, b) => `${K.vmcd(a,b)} y ${K.vmcm(a,b)}`;
B(1,"¿Cuál de estos números es divisor de 42?",["$42 : 7 = 6$, exacta. $42 : 8$ y $42 : 5$ no lo son: es el <b>7</b>."],"Divisores",["7","8","84"],"","Un divisor hace que la división sea exacta.");
B(1,"¿Cuántos divisores tiene 20?",["Por parejas: $1 \\cdot 20$, $2 \\cdot 10$ y $4 \\cdot 5$.","Son 1, 2, 4, 5, 10 y 20: <b>6 divisores</b>."],"Divisores",6,"","Búscalos por parejas y no olvides el 1 ni el 20.");
B(1,"¿Cuál es divisible entre 9?",["$5 + 6 + 7 = 18$, múltiplo de 9: es <b>567</b>. Los otros suman 10 y 15."],"Criterios",["567","703","348"],"","Suma las cifras.");
B(1,"¿Cuál es el mayor múltiplo de 7 menor que 60?",["$7 \\cdot 8 = 56$ y $7 \\cdot 9 = 63$, que ya se pasa: es el <b>56</b>."],"Múltiplos",56,"","Repasa la tabla del 7.");
B(1,"El número 330 es divisible entre…",["Acaba en 0: entre 2 y 5. $3 + 3 + 0 = 6$: entre 3 y no entre 9.","Entre <b>2, 3 y 5</b>."],"Criterios",["2, 3 y 5","2, 5 y 9","solo 2 y 5"],"","Mira la última cifra y después suma las cifras.");
B(2,"¿Cuál es primo?",["$39 = 3 \\cdot 13$ y $49 = 7 \\cdot 7$. El <b>41</b> solo tiene dos divisores."],"Primos",["41","39","49"],"","Prueba a dividir entre 2, 3, 5 y 7.");
B(2,"¿Cuál es la descomposición de 72 en factores primos?",K.desc(72),"Factorizar",["$2^3 \\cdot 3^2$","$2^2 \\cdot 3^3$","$8 \\cdot 9$"],"","Haz la raya vertical y empieza por el 2.");
B(2,"¿Qué número es $2^2 \\cdot 3 \\cdot 5$?",["$2^2 \\cdot 3 \\cdot 5 = 4 \\cdot 3 \\cdot 5 = 60$"],"Factorizar",60,"","Primero la potencia.");
B(2,"¿Cuál es la descomposición de 150?",K.desc(150),"Factorizar",["$2 \\cdot 3 \\cdot 5^2$","$2 \\cdot 3^2 \\cdot 5$","$2 \\cdot 5 \\cdot 15$"],"","Todos los factores tienen que ser primos.");
B(2,"¿Cuántos números primos hay entre 10 y 20?",["Son 11, 13, 17 y 19: <b>4</b>. El 15 es $3 \\cdot 5$."],"Primos",4,"","Quita los pares y el 15.");
B(3,"Calcula el MCD de 18 y 24.",K.mcd(18,24),"MCD",6,"","Factores comunes con el menor exponente.");
B(3,"Calcula el mcm de 10 y 12.",K.mcm(10,12),"mcm",60,"","Factores comunes y no comunes con el mayor exponente.");
B(3,"¿Cuáles son el MCD y el mcm de 12 y 20, en ese orden?",K.ambos(12,20),"MCD y mcm",[M(12,20),"2 y 120","4 y 240"],"","Descompón los dos números.");
B(3,"¿Cuál es el mcm de 9 y 36?",["36 es múltiplo de 9, así que el mcm es el grande: <b>36</b>."],"De cabeza",36,"","¿Es uno múltiplo del otro?");
B(3,"Calcula el MCD de 48 y 60.",K.mcd(48,60),"MCD",12,"","Factores comunes con el menor exponente.");
B(4,"Una luz parpadea cada 8 segundos y otra cada 10. ¿Cada cuántos segundos coinciden?",["Coincidir: <b>mcm</b>.",...K.mcm(8,10),"Cada <b>40 segundos</b>."],"Coincidir",40,"s","¿Repartir en partes iguales o volver a coincidir?");
B(4,"Se cortan dos tablas, de 45 cm y 60 cm, en trozos iguales lo más largos posible y sin que sobre nada. ¿Cuánto mide cada trozo?",["Partes iguales: <b>MCD</b>.",...K.mcd(45,60),"Cada trozo mide <b>15 cm</b>."],"Partes iguales",15,"cm","El trozo no puede ser mayor que la tabla pequeña.");
B(4,"«Quiero hacer bolsas iguales con 24 caramelos y 32 chicles, el mayor número posible de bolsas». ¿Qué calculo?",["Repartir en partes iguales, las máximas: el <b>MCD</b>.","$$\\text{MCD}(24, 32) = 8$$"],"¿MCD o mcm?",["El MCD de 24 y 32","El mcm de 24 y 32","La suma de 24 y 32"],"","¿Vas a repartir o a ver cuándo coinciden?");
B(4,"Un tren sale cada 20 minutos y otro cada 30. Salen juntos a las 10:00. ¿A qué hora vuelven a salir a la vez?",["Coincidir: <b>mcm</b>.",...K.mcm(20,30),"Pasan 60 minutos: a las <b>11:00</b>."],"Coincidir",["A las 11:00","A las 10:50","A las 10:10"],"","Calcula cada cuántos minutos coinciden.");
B(4,"Con 36 niñas y 28 niños se hacen equipos iguales, el mayor número posible, con las mismas niñas y los mismos niños en cada uno. ¿Cuántos equipos salen?",["Repartir en partes iguales: <b>MCD</b>.",...K.mcd(36,28),"Salen <b>4 equipos</b>, con 9 niñas y 7 niños."],"Partes iguales",4,"equipos","Es un reparto en partes iguales.");
})();
