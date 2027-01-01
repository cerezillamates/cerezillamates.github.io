/* Batería de 20 para el examen */
(function(){
var B = K.bat, R = String.raw;
B(1,R`$(2 + 3i) + (4 - 5i)$ es…`,["Real con real e imaginaria con imaginaria."],"Operaciones",["$6 - 2i$","$6 + 8i$","$4i$"],"","Suma cada parte por su lado.");
B(1,R`¿Cuánto vale $(3 + 2i)(3 - 2i)$?`,[R`$$9 - 4i^2 = 9 + 4 = 13$$`],"Conjugado",13,"",R`$a^2 + b^2$`);
B(1,R`$(1 + i)^2$ es…`,[R`$$1 + 2i + i^2 = 2i$$`],"Operaciones",["$2i$","$2$","$1 + 2i$"],"","Cuadrado de una suma.");
B(1,"$i^{2027}$ es…",[R`$2027 = 4 \cdot 506 + 3$: $\;i^3 = -i$`],"Potencias de i",["$-i$","$i$","$-1$"],"","Divide el exponente entre 4.");
B(1,R`¿Cuál es la parte real de $\dfrac{4 + 2i}{1 + i}$?`,[R`$$\dfrac{(4 + 2i)(1 - i)}{2} = \dfrac{6 - 2i}{2} = 3 - i$$`],"Dividir",3,"","Multiplica por el conjugado de abajo.");
B(1,R`Las soluciones de $x^2 + 25 = 0$ son…`,[R`$$x = \pm\sqrt{-25} = \pm 5i$$`],"Ecuaciones",[R`$\pm 5i$`,R`$\pm 5$`,"no tiene, ni siquiera complejas"],"",R`$\sqrt{-25} = 5i$`);
B(1,R`¿Qué valor de $k$ hace que $(k - 4) + 3i$ sea imaginario puro?`,["$k - 4 = 0$"],"Parámetros",4,"","La parte real tiene que ser 0.");
B(2,R`¿Cuál es el módulo de $6 - 8i$?`,[R`$$\sqrt{36 + 64} = 10$$`],"Módulo",10,"","Pitágoras.");
B(2,R`¿Cuál es el argumento de $-1 + i$, en grados?`,["Segundo cuadrante: $180° - 45°$"],"Argumento",135,"°","Dibuja el punto.");
B(2,R`$2_{180^\circ}$ es…`,["Está en el eje real, a la izquierda."],"A binómica",["$-2$","$2i$","$-2i$"],"","¿Dónde cae media vuelta?");
B(2,R`$6_{70^\circ} \cdot 2_{50^\circ}$ es…`,["Multiplico los módulos y sumo los argumentos."],"Producto",[R`$12_{120^\circ}$`,R`$8_{120^\circ}$`,R`$12_{3500^\circ}$`],"","Módulos por un lado y ángulos por otro.");
B(2,R`¿Cuál es el módulo de $(2_{15^\circ})^5$?`,["$2^5 = 32$"],"Potencia",32,"","Se eleva el módulo.");
B(2,R`¿Cuánto vale $(1 + i)^8$?`,[R`$$\left((\sqrt{2})_{45^\circ}\right)^8 = 16_{360^\circ} = 16$$`],"Potencia",16,"","Pasa a polar.");
B(2,"Multiplicar un complejo por $i$ es…",[R`$i = 1_{90^\circ}$`],"Girar",["girarlo 90°","girarlo 180°","hacer su simétrico"],"",R`Escribe $i$ en forma polar.`);
B(3,"¿Cuántas raíces sextas tiene un número complejo distinto de 0?",["Tantas como el índice: 6."],"Raíces",6,"","Son los vértices de un polígono.");
B(3,R`Las raíces cuadradas de $9_{80^\circ}$ son…`,["$80° : 2 = 40°$ y sumo 180°."],"Raíces",[R`$3_{40^\circ}$ y $3_{220^\circ}$`,R`$3_{40^\circ}$ y $3_{130^\circ}$`,R`$3_{80^\circ}$ y $3_{260^\circ}$`],"","El ángulo también se divide.");
B(3,R`Una raíz cúbica es $5_{10^\circ}$. Otra es…`,["$10° + 120° = 130°$"],"Raíces",[R`$5_{130^\circ}$`,R`$5_{100^\circ}$`,R`$5_{190^\circ}$`],"","360° entre 3.");
B(3,R`Una raíz cuadrada de $z$ es $4 - i$. La otra es…`,["Están separadas 180°: es la opuesta."],"Raíces",["$-4 + i$","$4 + i$","$-4 - i$"],"","Media vuelta.");
B(3,R`¿Cuántas soluciones reales tiene $z^4 = 16$?`,[R`Las cuatro son $2$, $-2$, $2i$ y $-2i$: reales, dos.`],"Ecuaciones",2,"","Dibuja las cuatro.");
B(3,"Las raíces cuartas de un número forman…",["Mismo módulo y separadas 90°."],"Dibujo",["un cuadrado","un rombo sin ángulos rectos","un triángulo"],"","¿Cuántos grados hay entre una y otra?");
})();
