/* 4.º ESO A · Números reales */
(function(){
var R = String.raw, I = K.it, F = K.fl, C = K.co, A = K.ra, O = K.ob, n = L.n;
K.tema("4.º ESO A", "4eso-a.html", "Números reales", "Racionales e irracionales, errores y notación científica.", [
{t:"Racionales e irracionales", d:"Clasificar, pasar a fracción, ordenar e intervalos.",
 tp:[
 ["Clasificar", F(["Calculo, si se puede", "¿Exacto o periódico?"]) + A(["Sí: racional", R`se puede escribir como fracción$$-3 \qquad 0,75 \qquad 1,\overline{6}$$`, "v"], ["No: irracional", R`infinitas cifras que no se repiten$$\sqrt{2} \qquad \pi$$`, "r"]) + C(["El conjunto más pequeño", TABLA([[R`Naturales, $\mathbb{N}$`,"0, 1, 2, 3…"],[R`Enteros, $\mathbb{Z}$`,"…, −2, −1, 0, 1, 2…"],[R`Racionales, $\mathbb{Q}$`,"fracciones, y decimales exactos o periódicos"]])]) + O(R`$\sqrt{25} = 5$ es racional: la raíz es exacta.`), 0,
  [["¿Racional o irracional?", ...I("Di si es racional o irracional:", [[R`$\dfrac{7}{3}$`,"Es una fracción: <b>racional</b>"],[R`$\sqrt{10}$`,"No es exacta: <b>irracional</b>"],[R`$-\sqrt{36}$`,"$-6$: <b>racional</b>"],["$2,010010001…$","No se repite: <b>irracional</b>"]])]]],
 ["De decimal a fracción", A(["Exacto", R`un 0 por cada decimal$$1,25 = \dfrac{125}{100} = \dfrac{5}{4}$$`, "a"], ["Periódico puro", R`un 9 por cada cifra del periodo$$1,\overline{3} = \dfrac{13 - 1}{9} = \dfrac{12}{9} = \dfrac{4}{3}$$`, "v"], ["Periódico mixto", R`9 y 0$$0,1\overline{6} = \dfrac{16 - 1}{90} = \dfrac{15}{90} = \dfrac{1}{6}$$`, "r"]) + C(["Arriba", "El número entero sin la coma, menos la parte que no se repite."], ["Abajo", "Un 9 por cada cifra que se repite y un 0 por cada decimal que no."]) + O("Al final, simplifico."), 0,
  [["Los tres tipos", ...I("Escribe como fracción irreducible:", [["$0,48$",R`$\dfrac{48}{100} = \dfrac{12}{25}$`],[R`$0,\overline{27}$`,R`$\dfrac{27}{99} = \dfrac{3}{11}$`],[R`$2,1\overline{5}$`,R`$\dfrac{215 - 21}{90} = \dfrac{194}{90} = \dfrac{97}{45}$`]])]]],
 ["Ordenar e intervalos", F(["Todos con decimales", "Los comparo"]) + C(["Intervalo", TABLA([["$(a, b)$","$a < x < b$"],["$[a, b]$",R`$a \le x \le b$`],["$[a, b)$",R`$a \le x < b$`],[R`$[a, +\infty)$`,R`$x \ge a$`]]) + R`<p>$\sqrt{20}$ está entre 4 y 5, porque $4^2 = 16$ y $5^2 = 25$.</p>`]) + O("Corchete y punto relleno si el extremo entra; paréntesis y punto hueco si no."), L.int(-3, 5, [[-1, 3, 1, 0, "azul"]]),
  [["Ordenar", R`Ordena de menor a mayor: $\;\dfrac{5}{3}$, $\sqrt{3}$, $1,7$ y $1,\overline{7}$`, [R`$$\dfrac{5}{3} \approx 1,667 \qquad \sqrt{3} \approx 1,732$$$$1,7 = 1,700 \qquad 1,\overline{7} \approx 1,778$$`, R`$$\dfrac{5}{3} < 1,7 < \sqrt{3} < 1,\overline{7}$$`]],
   ["Escribir intervalos", ...I("Escribe como intervalo y dibújalo:", [[R`$-2 < x \le 1$`,"$(-2, 1]$" + L.int(-4,4,[[-2,1,0,1]])],[R`$x \ge 0$`,R`$[0, +\infty)$` + L.int(-4,4,[[0,null,1,0]])]])]]],
 ["Tres irracionales con nombre", A(["π", R`longitud de la circunferencia entre el diámetro$$\pi \approx 3,1416$$`, "a"], ["Número de oro", R`largo entre ancho del rectángulo áureo$$\dfrac{1 + \sqrt{5}}{2} \approx 1,618$$`, "v"], ["Número cordobés", R`radio entre lado del octógono regular$$\dfrac{1}{\sqrt{2 - \sqrt{2}}} \approx 1,307$$`, "r"]) + C(["Dónde están", "El de oro, en el pentágono regular: es la diagonal entre el lado. El cordobés lo estudió el arquitecto Rafael de la Hoz en los edificios de Córdoba."]) + O("1,618 y 1,307 son aproximaciones: los tres tienen infinitas cifras que no se repiten."), 0,
  [["Un rectángulo áureo", "Un cartel es un rectángulo áureo de 50 cm de ancho. ¿Cuánto mide de largo?", [R`El largo entre el ancho es 1,618.$$\dfrac{x}{50} = 1,618$$$$x = 50 \cdot 1,618 = 80,9$$Mide <b>80,9 cm</b> de largo.`]], ["¿De oro o cordobés?", "Una ventana mide 196 cm de alto y 150 cm de ancho. ¿A cuál de los dos números se acerca su proporción?", [R`$$\dfrac{196}{150} \approx 1,307$$Al <b>cordobés</b>.`]]]]],
 ojo:{ojo:["$0,3$ y $0,\\overline{3}$ no son el mismo número."], truco:["Comprueba la fracción con la calculadora."]},
 c:[
 I("¿Racional o irracional? Si es racional, di el conjunto más pequeño en el que está:", [[R`$\sqrt{81}$`,R`$9$: <b>racional</b>, natural`],[R`$\sqrt{7}$`,"<b>Irracional</b>"],["$-4,2$","<b>Racional</b>, no es entero"],[R`$-\dfrac{12}{3}$`,"$-4$: <b>racional</b>, entero"]]),
 I("Escribe como fracción irreducible:", [["$0,6$",R`$\dfrac{6}{10} = \dfrac{3}{5}$`],["$2,75$",R`$\dfrac{275}{100} = \dfrac{11}{4}$`],[R`$0,\overline{8}$`,R`$\dfrac{8}{9}$`]]),
 I("Escribe como fracción irreducible:", [[R`$3,\overline{5}$`,R`$\dfrac{35 - 3}{9} = \dfrac{32}{9}$`],[R`$0,2\overline{7}$`,R`$\dfrac{27 - 2}{90} = \dfrac{25}{90} = \dfrac{5}{18}$`]]),
 [R`Ordena de menor a mayor: $\;-\dfrac{3}{2}$, $-\sqrt{2}$, $-1,45$`, [R`$$-1,5 \qquad -1,414 \qquad -1,45$$`, R`$$-\dfrac{3}{2} < -1,45 < -\sqrt{2}$$`]],
 I("Escribe como intervalo:", [["$x < 4$",R`$(-\infty, 4)$`],[R`$1 \le x \le 6$`,"$[1, 6]$"],["$-3 < x < 0$","$(-3, 0)$"]]),
 ["Escribe el intervalo que está dibujado.", ["El −2 no entra y el 4 sí.$$(-2, 4]$$"], L.int(-4, 6, [[-2, 4, 0, 1]])],
 ["¿Entre qué dos números enteros está $\\sqrt{50}$? ¿De cuál está más cerca?", [R`$$7^2 = 49 \qquad 8^2 = 64$$Entre 7 y 8, muy cerca del <b>7</b>.`]],
 ["Una piscina tiene que tener el agua a 24 °C como mínimo y a menos de 30 °C. Escríbelo con un intervalo.", ["El 24 entra y el 30 no. La temperatura tiene que estar en <b>$[24, 30)$</b>."]]]},
{t:"Aproximaciones y errores", d:"Redondear y saber cuánto me equivoco.",
 tp:[
 ["Redondear", F(["Miro la primera cifra que quito", "0 a 4: igual", "5 a 9: sumo 1"]) + C(["Así", TABLA([["$3,1416$","Redondeo"],["A las décimas","$3,1$"],["A las centésimas","$3,14$"],["A las milésimas","$3,142$"]])], ["Con números grandes", "18 742 a los miles: <b>19 000</b>.<br>Pongo ceros en lo que quito."]) + O("$4,97$ a las décimas es $5,0$."), 0,
  [["Redondear", ...I("Redondea:", [["$7,3862$ a las centésimas","$7,39$"],["$0,0547$ a las milésimas","$0,055$"],["$253\\,480$ a los miles","$253\\,000$"],[R`$\sqrt{5}$ a las décimas`,R`$\sqrt{5} \approx 2,236$: $2,2$`]])]]],
 ["Error absoluto y relativo", F(["Real y aproximado", "Los resto: absoluto", "Entre el real: relativo", "Por 100: en %"]) + C(["Fórmulas", R`$$E_a = |\text{real} - \text{aprox.}|$$$$E_r = \dfrac{E_a}{\text{real}}$$`], ["Así", R`Real 250 g, digo 240 g:$$E_a = 10 \text{ g}$$$$E_r = \dfrac{10}{250} = 0,04$$Un 4 %.<p>Al revés: $E_a = E_r \cdot \text{real}$</p>`]) + O("Para saber qué medida es mejor, comparo los errores <b>relativos</b>."), 0,
  [["¿Quién mide mejor?", "Ana mide una mesa de 120 cm y dice 118 cm. Luis mide un pasillo de 15 m y dice 14,9 m. ¿Quién ha medido mejor?", [R`Ana:$$E_a = 2 \text{ cm}$$$$E_r = \dfrac{2}{120} \approx 0,0167$$Un 1,67 %.`, R`Luis:$$E_a = 0,1 \text{ m}$$$$E_r = \dfrac{0,1}{15} \approx 0,0067$$Un 0,67 %.`, "Ha medido mejor <b>Luis</b>, aunque se ha equivocado en 10 cm y Ana, en 2 cm."]]]]],
 ojo:{ojo:["Redondea una sola vez, desde el número del principio: $2,346$ a las décimas es $2,3$, aunque $2,346 \\approx 2,35$."], truco:["En los problemas, no redondees hasta el final."]},
 c:[
 I("Redondea a las centésimas:", [["$5,678$","$5,68$"],["$12,0349$","$12,03$"],["$0,996$","$1,00$"]]),
 I("Redondea a los millares:", [["$48\\,620$","$49\\,000$"],["$7391$","$7000$"]]),
 ["El precio de una bici es de 298 € y digo que cuesta 300 €. Calcula los dos errores.", [R`$$E_a = |298 - 300| = 2 \text{ €}$$`, R`$$E_r = \dfrac{2}{298} \approx 0,0067$$El error absoluto es de <b>2 €</b> y el relativo, del <b>0,67 %</b>.`]],
 ["Una balanza dice 1,02 kg al pesar 1 kg. ¿Qué error relativo tiene, en %?", [R`$$E_a = 0,02 \text{ kg}$$$$E_r = \dfrac{0,02}{1} = 0,02$$Tiene un error del <b>2 %</b>.`]],
 ["En una manifestación hay 4800 personas. Un periódico dice 5000 y otro, 4500. ¿Cuál se equivoca menos?", ["El primero, en 200 personas. El segundo, en 300. Como el número real es el mismo, basta comparar esos errores: se equivoca menos <b>el primero</b>."]],
 [R`Una rueda tiene 25 cm de radio. Halla su longitud con la tecla $\pi$ y con $3,14$. ¿Qué error absoluto hay al usar $3,14$?`, [R`$$2 \cdot \pi \cdot 25 \approx 157,08 \text{ cm}$$$$2 \cdot 3,14 \cdot 25 = 157 \text{ cm}$$`, R`$$E_a = 157,08 - 157 = 0,08$$El error es de <b>0,08 cm</b>.`]],
 ["Tres amigos pagan 25 € a partes iguales. ¿Cuánto pone cada uno? ¿Falta o sobra dinero?", [R`$$25 : 3 = 8,333…$$Si ponen 8,33 €:$$8,33 \cdot 3 = 24,99$$Cada uno pone <b>8,33 €</b> y falta <b>1 céntimo</b>.`]],
 ["El error relativo de una medida es del 5 % y el valor real, 80 cm. ¿Cuánto es el error absoluto?", [R`$$0,05 \cdot 80 = 4$$El error absoluto es de <b>4 cm</b>.`]]]},
{t:"Notación científica", d:"Números muy grandes y muy pequeños.",
 tp:[
 ["Escribir y leer", F(["Una cifra antes de la coma, que no sea 0", "Cuento los lugares que se mueve la coma"]) + A(["Número grande", R`exponente positivo$$45\,000\,000 = 4,5 \cdot 10^7$$`, "v"], ["Número pequeño", R`exponente negativo$$0,00032 = 3,2 \cdot 10^{-4}$$`, "a"]) + C(["Comparar", "Primero miro el exponente; si es igual, el número.$$3 \\cdot 10^8 > 9 \\cdot 10^7$$"], ["En la calculadora", "4.5ₓ₁₀07 o 4.5E7 es $4,5 \\cdot 10^7$."]) + O(R`$45 \cdot 10^6$ no está en notación científica: antes de la coma va una sola cifra.`), 0,
  [["En los dos sentidos", ...I("Pasa de una forma a la otra:", [["$384\\,000$","$3,84 \\cdot 10^5$"],["$0,0000071$","$7,1 \\cdot 10^{-6}$"],["$2,06 \\cdot 10^4$","$20\\,600$"],["$9 \\cdot 10^{-3}$","$0,009$"]])]]],
 ["Multiplicar y dividir", F(["Números por un lado", "Potencias por otro", "Coloco la coma"]) + C(["Multiplicar", R`$$(4 \cdot 10^5) \cdot (3 \cdot 10^2)$$$$12 \cdot 10^7 = 1,2 \cdot 10^8$$`], ["Dividir", R`$$(3 \cdot 10^8) : (6 \cdot 10^2)$$$$0,5 \cdot 10^6 = 5 \cdot 10^5$$`]) + O("Si el número se hace 10 veces más pequeño, el exponente sube 1."), 0,
  [["Con un problema", "La luz recorre $3 \\cdot 10^8$ metros cada segundo. ¿Cuántos metros recorre en una hora? Da el resultado en notación científica.", [R`Una hora son 3600 segundos:$$3600 = 3,6 \cdot 10^3$$`, R`$$(3 \cdot 10^8) \cdot (3,6 \cdot 10^3) = 10,8 \cdot 10^{11}$$`, R`$$1,08 \cdot 10^{12}$$En una hora recorre <b>$1,08 \cdot 10^{12}$ m</b>.`]]]],
 ["Sumar y restar", F(["El mismo exponente en los dos", "Sumo o resto los números", "Dejo la potencia"]) + C(["Así", R`$$6 \cdot 10^5 + 2 \cdot 10^4$$$$6 \cdot 10^5 + 0,2 \cdot 10^5$$$$6,2 \cdot 10^5$$`], ["Restar", R`$$5 \cdot 10^{-3} - 4 \cdot 10^{-4}$$$$5 \cdot 10^{-3} - 0,4 \cdot 10^{-3}$$$$4,6 \cdot 10^{-3}$$`]) + O("Los exponentes no se suman: eso es al multiplicar."), 0,
  [["Sumar", R`Calcula: $\;7,2 \cdot 10^6 + 5 \cdot 10^5$`, [R`$$5 \cdot 10^5 = 0,5 \cdot 10^6$$`, R`$$7,2 \cdot 10^6 + 0,5 \cdot 10^6 = 7,7 \cdot 10^6$$`]]]]],
 ojo:{ojo:["Exponente negativo es número pequeño, no número negativo."], truco:["Comprueba con la calculadora: usa la tecla ×10ˣ o EXP."]},
 c:[
 I("Escribe en notación científica:", [["$6\\,200\\,000$","$6,2 \\cdot 10^6$"],["$0,00045$","$4,5 \\cdot 10^{-4}$"],["$35 \\cdot 10^4$","$3,5 \\cdot 10^5$"]]),
 I("Escribe con todas las cifras:", [["$1,7 \\cdot 10^5$","$170\\,000$"],["$8 \\cdot 10^{-5}$","$0,00008$"]]),
 [R`Ordena de menor a mayor: $\;4 \cdot 10^{-3}$, $9 \cdot 10^{-4}$, $1,2 \cdot 10^{-3}$`, [R`El exponente menor es $-4$.$$9 \cdot 10^{-4} < 1,2 \cdot 10^{-3} < 4 \cdot 10^{-3}$$`]],
 [R`Calcula: $\;(2,5 \cdot 10^3) \cdot (4 \cdot 10^6)$`, [R`$$10 \cdot 10^9 = 1 \cdot 10^{10}$$`]],
 I("Calcula:", [[R`$(8,4 \cdot 10^7) : (2 \cdot 10^3)$`,R`$4,2 \cdot 10^4$`],[R`$(1,5 \cdot 10^4) : (5 \cdot 10^{-3})$`,R`$0,3 \cdot 10^7 = 3 \cdot 10^6$`]]),
 I("Calcula:", [[R`$9 \cdot 10^4 + 3 \cdot 10^3$`,R`$9 \cdot 10^4 + 0,3 \cdot 10^4 = 9,3 \cdot 10^4$`],[R`$6 \cdot 10^{-5} - 8 \cdot 10^{-6}$`,R`$6 \cdot 10^{-5} - 0,8 \cdot 10^{-5} = 5,2 \cdot 10^{-5}$`]]),
 ["En la sangre hay unos $5 \\cdot 10^6$ glóbulos rojos por mm³. ¿Cuántos hay en 40 mm³?", [R`$$5 \cdot 10^6 \cdot 40 = 200 \cdot 10^6 = 2 \cdot 10^8$$Hay unos <b>200 millones</b>.`]],
 ["Un cabello mide $8 \\cdot 10^{-5}$ m de grueso. ¿Cuántos hay que poner juntos para tener 1 cm?", [R`$$1 \text{ cm} = 10^{-2} \text{ m}$$`, R`$$\dfrac{10^{-2}}{8 \cdot 10^{-5}} = 0,125 \cdot 10^3 = 125$$Hacen falta <b>125 cabellos</b>.`]]]}
]);
})();
window.TEMA.num = 1;
