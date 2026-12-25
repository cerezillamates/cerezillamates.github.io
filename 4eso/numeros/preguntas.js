/* Batería de 20 para el examen */
(function(){
var B = K.bat, R = String.raw;
B(1,R`¿Cuál de estos números es irracional?`,[R`$\sqrt{49} = 7$ y $2,\overline{5}$ es periódico. $\sqrt{15}$ no es exacta.`],"Clasificar",[R`$\sqrt{15}$`,R`$\sqrt{49}$`,R`$2,\overline{5}$`],"","¿Alguna raíz es exacta?");
B(1,R`El conjunto más pequeño al que pertenece $-\dfrac{18}{3}$ es…`,[R`$$-\dfrac{18}{3} = -6$$Es un entero.`],"Clasificar",["Enteros","Racionales","Naturales"],"","Haz la división.");
B(1,R`¿Qué fracción es $0,\overline{45}$?`,[R`$$\dfrac{45}{99} = \dfrac{5}{11}$$`],"Fracción generatriz",[R`$\dfrac{5}{11}$`,R`$\dfrac{9}{20}$`,R`$\dfrac{45}{90}$`],"","Dos cifras de periodo: dos nueves.");
B(1,R`Escribe $1,\overline{3}$ como fracción irreducible. ¿Cuál es el numerador?`,[R`$$\dfrac{13 - 1}{9} = \dfrac{12}{9} = \dfrac{4}{3}$$El numerador es 4.`],"Fracción generatriz",4,"","Resta la parte entera y divide entre 9.");
B(1,R`Para representar $\sqrt{17}$, ¿qué catetos sirven?`,[R`$$4^2 + 1^2 = 17$$`],"Representar",["4 y 1","3 y 3","16 y 1"],"","La suma de los cuadrados tiene que dar 17.");
B(1,R`¿Cuál es el mayor?`,[R`$\sqrt{3} \approx 1,732$, $\dfrac{12}{7} \approx 1,714$ y $1,7$.`],"Ordenar",[R`$\sqrt{3}$`,"$1,7$",R`$\dfrac{12}{7}$`],"","Pásalos a decimal.");
B(1,R`¿Cuántos números enteros hay entre $-\sqrt{10}$ y $\sqrt{10}$?`,[R`$\sqrt{10} \approx 3,16$: van de −3 a 3. Hay <b>7</b>.`],"Entre dos raíces",7,"","Y no te olvides del 0.");
B(2,R`$-3 < x \le 5$ se escribe…`,["El −3 no entra y el 5, sí: $(-3, 5]$."],"Intervalos",["$(-3, 5]$","$[-3, 5)$","$[-3, 5]$"],"","Corchete si entra.");
B(2,R`$x \ge -1$ se escribe…`,[R`El −1 entra y no acaba: $[-1, +\infty)$.`],"Semirrectas",[R`$[-1, +\infty)$`,R`$(-\infty, -1]$`,R`$(-1, +\infty)$`],"","¿Hacia qué lado va?");
B(2,"¿Qué intervalo está dibujado?",["Relleno en −2 y hueco en 1: $[-2, 1)$."],"Leer la recta",["$[-2, 1)$","$(-2, 1]$","$(-2, 1)$"],"","Punto hueco: no entra.",L.int(-4,3,[[-2,1,1,0]]));
B(2,R`$[-4, 2] \cap (0, 6)$ es…`,["Lo común va del 0, que no entra, al 2, que sí."],"Intersección",["$(0, 2]$","$[-4, 6)$","$[0, 2]$"],"","Lo que está en los dos.");
B(2,R`$[-4, 2] \cup (0, 6)$ es…`,["Va del −4, que entra, al 6, que no."],"Unión",["$[-4, 6)$","$(0, 2]$","$[-4, 6]$"],"","Todo lo que está en alguno.");
B(2,R`¿Cuántos números naturales hay en $[2, 9)$?`,["2, 3, 4, 5, 6, 7 y 8: hay <b>7</b>."],"Contar",7,"","El 9 no entra.");
B(2,R`¿Está $\sqrt{2}$ en el intervalo $(1,4;\ 1,41)$?`,[R`$\sqrt{2} = 1,4142\ldots$ es mayor que $1,41$: no está.`],"¿Está dentro?",["No, es mayor que 1,41","Sí, está dentro","No, es menor que 1,4"],"",R`$\sqrt{2} = 1,4142\ldots$`);
B(3,R`Redondea $8,3462$ a las centésimas.`,["La primera cifra que quito es un 6: sumo 1 a la anterior. Queda $8,35$."],"Redondear",["$8,35$","$8,34$","$8,346$"],"","Mira la cifra de las milésimas.");
B(3,"Una caja pesa 2,5 kg y la báscula marca 2,45 kg. ¿Cuál es el error relativo, en %?",[R`$$E_a = |2,5 - 2,45| = 0,05 \text{ kg}$$`,R`$$E_r = \dfrac{0,05}{2,5} = 0,02 = 2 \%$$`],"Error relativo",2,"%","Error absoluto entre valor real.");
B(3,R`$0,00047$ en notación científica es…`,[R`Muevo la coma 4 lugares: $4,7 \cdot 10^{-4}$.`],"Notación científica",[R`$4,7 \cdot 10^{-4}$`,R`$47 \cdot 10^{-5}$`,R`$4,7 \cdot 10^{4}$`],"","Una sola cifra antes de la coma.");
B(3,R`$(5 \cdot 10^6) \cdot (4 \cdot 10^{-2})$ es…`,[R`$$20 \cdot 10^4 = 2 \cdot 10^5$$`],"Multiplicar",[R`$2 \cdot 10^5$`,R`$2 \cdot 10^4$`,R`$2 \cdot 10^8$`],"","Al final hay que ajustar.");
B(3,R`$6 \cdot 10^4 + 3 \cdot 10^3$ es…`,[R`$$6 \cdot 10^4 + 0,3 \cdot 10^4 = 6,3 \cdot 10^4$$`],"Sumar",[R`$6,3 \cdot 10^4$`,R`$9 \cdot 10^7$`,R`$9 \cdot 10^4$`],"","Pon la misma potencia de 10.");
B(3,"Un muro de 20 m se mide con 10 cm de error y un folio de 30 cm, con 0,3 cm de error. ¿Cuál es la mejor medida?",[R`Muro:$$E_r = \dfrac{0,1}{20} = 0,005 = 0,5 \%$$`,R`Folio:$$E_r = \dfrac{0,3}{30} = 0,01 = 1 \%$$Es mejor la del <b>muro</b>.`],"Comparar errores",["La del muro","La del folio","Las dos igual"],"","Compara los errores relativos.");
})();
