/* Batería de 20 para el examen */
(function(){
var B = K.bat, R = String.raw;
B(1,R`¿Cuál de estos números es irracional?`,[R`$\sqrt{49} = 7$ y $2,\overline{5}$ es periódico. $\sqrt{15}$ no es exacta.`],"Clasificar",[R`$\sqrt{15}$`,R`$\sqrt{49}$`,R`$2,\overline{5}$`],"","¿Alguna raíz es exacta?");
B(1,R`El conjunto más pequeño al que pertenece $-\dfrac{18}{3}$ es…`,[R`$$-\dfrac{18}{3} = -6$$Es un entero.`],"Clasificar",["Enteros","Racionales","Naturales"],"","Haz la división.");
B(1,R`¿Qué fracción es $0,\overline{45}$?`,[R`$$\dfrac{45}{99} = \dfrac{5}{11}$$`],"Fracción generatriz",[R`$\dfrac{5}{11}$`,R`$\dfrac{9}{20}$`,R`$\dfrac{45}{90}$`],"","Dos cifras de periodo: dos nueves.");
B(1,R`Para representar $\sqrt{17}$, ¿qué catetos sirven?`,[R`$$4^2 + 1^2 = 17$$`],"Representar",["4 y 1","3 y 3","16 y 1"],"","La suma de los cuadrados tiene que dar 17.");
B(1,R`¿Cuál es el mayor?`,[R`$\sqrt{3} \approx 1,732$, $\dfrac{12}{7} \approx 1,714$ y $1,7$.`],"Ordenar",[R`$\sqrt{3}$`,"$1,7$",R`$\dfrac{12}{7}$`],"","Pásalos a decimal.");
B(2,R`$-3 < x \le 5$ se escribe…`,["El −3 no entra y el 5, sí: $(-3, 5]$."],"Intervalos",["$(-3, 5]$","$[-3, 5)$","$[-3, 5]$"],"","Corchete si entra.");
B(2,R`$x \ge -1$ se escribe…`,[R`El −1 entra y no acaba: $[-1, +\infty)$.`],"Semirrectas",[R`$[-1, +\infty)$`,R`$(-\infty, -1]$`,R`$(-1, +\infty)$`],"","¿Hacia qué lado va?");
B(2,"¿Qué intervalo está dibujado?",["Relleno en −2 y hueco en 1: $[-2, 1)$."],"Leer la recta",["$[-2, 1)$","$(-2, 1]$","$(-2, 1)$"],"","Punto hueco: no entra.",L.int(-4,3,[[-2,1,1,0]]));
B(2,R`$[-4, 2] \cap (0, 6)$ es…`,["Lo común va del 0, que no entra, al 2, que sí."],"Intersección",["$(0, 2]$","$[-4, 6)$","$[0, 2]$"],"","Lo que está en los dos.");
B(2,R`$[-4, 2] \cup (0, 6)$ es…`,["Va del −4, que entra, al 6, que no."],"Unión",["$[-4, 6)$","$(0, 2]$","$[-4, 6]$"],"","Todo lo que está en alguno.");
B(2,R`¿Está $\sqrt{2}$ en el intervalo $(1,4;\ 1,41)$?`,[R`$\sqrt{2} = 1,4142\ldots$ es mayor que $1,41$: no está.`],"¿Está dentro?",["No, es mayor que 1,41","Sí, está dentro","No, es menor que 1,4"],"",R`$\sqrt{2} = 1,4142\ldots$`);
B(3,R`Redondea $8,3462$ a las centésimas.`,["La primera cifra que quito es un 6: sumo 1 a la anterior. Queda $8,35$."],"Redondear",["$8,35$","$8,34$","$8,346$"],"","Mira la cifra de las milésimas.");
B(3,"Una caja pesa 2,5 kg y la báscula marca 2,45 kg. ¿Cuál es el error relativo, en %?",[R`$$E_a = |2,5 - 2,45| = 0,05 \text{ kg}$$`,R`$$E_r = \dfrac{0,05}{2,5} = 0,02 = 2 \%$$`],"Error relativo",2,"%","Error absoluto entre valor real.");
B(3,R`$0,00047$ en notación científica es…`,[R`Muevo la coma 4 lugares: $4,7 \cdot 10^{-4}$.`],"Notación científica",[R`$4,7 \cdot 10^{-4}$`,R`$47 \cdot 10^{-5}$`,R`$4,7 \cdot 10^{4}$`],"","Una sola cifra antes de la coma.");
B(3,R`$6 \cdot 10^4 + 3 \cdot 10^3$ es…`,[R`$$6 \cdot 10^4 + 0,3 \cdot 10^4 = 6,3 \cdot 10^4$$`],"Sumar",[R`$6,3 \cdot 10^4$`,R`$9 \cdot 10^7$`,R`$9 \cdot 10^4$`],"","Pon la misma potencia de 10.");
B(3,"Un muro de 20 m se mide con 10 cm de error y un folio de 30 cm, con 0,3 cm de error. ¿Cuál es la mejor medida?",[R`Muro:$$E_r = \dfrac{0,1}{20} = 0,005 = 0,5 \%$$`,R`Folio:$$E_r = \dfrac{0,3}{30} = 0,01 = 1 \%$$Es mejor la del <b>muro</b>.`],"Comparar errores",["La del muro","La del folio","Las dos igual"],"","Compara los errores relativos.");
B(4,"Rebajada un 40 %, una camiseta cuesta 15 €. ¿Cuántos euros costaba?",[R`$$\dfrac{15}{0,6} = 25$$Costaba <b>25 €</b>.`],"Volver atrás",25,"€","15 € es el 60 % del precio.");
B(4,"Un precio pasa de 80 € a 68 €. ¿Qué tanto por ciento baja?",[R`$$\dfrac{68}{80} = 0,85$$Baja un <b>15 %</b>.`],"Hallar el porcentaje",15,"%","Divide el final entre el inicial.");
B(4,"El 80 % de una clase aprueba y, de los que aprueban, el 25 % saca sobresaliente. ¿Qué tanto por ciento de la clase saca sobresaliente?",[R`$$0,8 \cdot 0,25 = 0,2$$El <b>20 %</b>.`],"Una parte de otra",20,"%","Una parte de otra parte: se multiplica.");
B(4,"Un precio sube un 50 % y después baja un 20 %. Al final…",[R`$$1,5 \cdot 0,8 = 1,2$$`],"Encadenados",["sube un 20 %","sube un 30 %","baja un 20 %"],"","Multiplica los índices.");
})();
