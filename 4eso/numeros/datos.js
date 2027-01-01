/* 4.º ESO · Números reales */
(function(){
var R = String.raw, I = K.it;
K.tema("4.º ESO B", "4eso.html", "Números reales", "Racionales e irracionales, intervalos, errores y porcentajes.", [
{t:"Números reales", d:"De qué tipo es cada número y cómo se representa.",
 f:[
 ["Qué tipo de número es", R`<ul><li><b>Naturales</b>, $\mathbb{N}$: 0, 1, 2, 3…</li><li><b>Enteros</b>, $\mathbb{Z}$: los naturales y los negativos.</li><li><b>Racionales</b>, $\mathbb{Q}$: los que se pueden escribir como fracción. Sus decimales son exactos o periódicos.</li><li><b>Irracionales</b>, $\mathbb{I}$: tienen infinitos decimales no periódicos.</li><li><b>Reales</b>, $\mathbb{R}$: todos juntos.</li></ul><p>Son irracionales $\pi$ y las raíces que no salen exactas:</p>$$\sqrt{2} = 1,41421\ldots$$<p class='tc-ojo'>Primero simplifica: $\sqrt{9} = 3$ y $\dfrac{6}{2} = 3$ son naturales.</p>`],
 ["Representar una raíz", R`<p>Busco dos cuadrados que sumen lo de dentro y uso Pitágoras.</p>$$5 = 2^2 + 1^2$$<ol class='tc-pasosf'><li>Dibujo un triángulo rectángulo de catetos 2 y 1. Su hipotenusa mide $\sqrt{5}$.</li><li>Con el compás en el 0, llevo la hipotenusa a la recta.</li></ol><p>Las fracciones se representan con Tales o dividiendo cada unidad en partes iguales.</p>`, G.f([["l",[[-.3,0],[3.2,0]],{w:3}],["p",[[0,0],[2,0],[2,1]],{lados:["2","1",""]}],["n",[0,0],[2,1],"√5",-1,{c:"rojo"}],["l",Array.from({length:21},(_, i)=>[Math.sqrt(5)*Math.cos((1-i/20)*Math.atan2(1,2)),Math.sqrt(5)*Math.sin((1-i/20)*Math.atan2(1,2))]),{c:"rojo",d:1}],["o",0,0,"0",0,24],["o",Math.sqrt(5),0,"√5",14,24]],{alto:260})]],
 e:[
 ["Clasificar", R`Di el conjunto más pequeño al que pertenece cada número: <ol><li>a) $-\sqrt{49}$</li><li>b) $\dfrac{12}{5}$</li><li>c) $\sqrt{8}$</li><li>d) $3,\overline{27}$</li><li>e) $\dfrac{20}{4}$</li></ol>`, [R`a) $-\sqrt{49} = -7$: <b>entero</b>.`, R`b) $\dfrac{12}{5} = 2,4$, decimal exacto: <b>racional</b>.`, R`c) 8 no es un cuadrado: <b>irracional</b>.`, "d) Decimal periódico: <b>racional</b>.", R`e) $\dfrac{20}{4} = 5$: <b>natural</b>.`]],
 ["De decimal a fracción", R`Escribe como fracción: <ol><li>a) $2,35$</li><li>b) $1,\overline{6}$</li><li>c) $1,3\overline{8}$</li></ol>`, [R`a) Decimal exacto: dos decimales, entre 100.$$2,35 = \dfrac{235}{100} = \dfrac{47}{20}$$`, R`b) Periódico puro: el número sin coma menos la parte entera, entre un 9.$$\dfrac{16 - 1}{9} = \dfrac{15}{9} = \dfrac{5}{3}$$`, R`c) Periódico mixto: un 9 por la cifra del periodo y un 0 por la otra.$$\dfrac{138 - 13}{90} = \dfrac{125}{90} = \dfrac{25}{18}$$`]],
 ["Representar", R`¿Qué triángulos rectángulos sirven para representar $\sqrt{10}$ y $\sqrt{13}$?`, [R`Busco dos cuadrados que sumen 10.$$10 = 3^2 + 1^2$$Catetos 3 y 1: la hipotenusa mide $\sqrt{10}$.`, R`Lo mismo con 13.$$13 = 3^2 + 2^2$$Catetos 3 y 2: la hipotenusa mide $\sqrt{13}$.`]],
 ["Ordenar", R`Ordena de menor a mayor: $\;\dfrac{7}{5}$, $\sqrt{2}$, $1,4\overline{1}$ y $\dfrac{10}{7}$`, [R`Los paso a decimales, con tres cifras.$$\dfrac{7}{5} = 1,4 \qquad \sqrt{2} \approx 1,4142 \qquad \dfrac{10}{7} \approx 1,4286$$`, R`$1,4\overline{1} = 1,4111\ldots$`, R`De menor a mayor:$$\dfrac{7}{5} < 1,4\overline{1} < \sqrt{2} < \dfrac{10}{7}$$`]]],
 o:[[1,2,4],[3]],
 c:[
 I("¿Racional o irracional?", [[R`$\sqrt{36}$`,"Es 6: <b>racional</b> (natural)."],[R`$\sqrt{20}$`,"No es exacta: <b>irracional</b>."],[R`$\dfrac{\pi}{2}$`,"Con $\\pi$ sale <b>irracional</b>."],[R`$0,125$`,R`$\dfrac{1}{8}$: <b>racional</b>.`]]),
 [R`Escribe tres números racionales y uno irracional entre 3 y 4.`, [R`Racionales, por ejemplo: $3,1$, $3,5$ y $\dfrac{11}{3}$.`, R`Irracional: $\sqrt{10} \approx 3,16$, porque 10 está entre 9 y 16. También vale $\pi$.`]],
 I("Escribe como fracción irreducible:", [["$0,36$",R`$\dfrac{36}{100} = \dfrac{9}{25}$`],[R`$3,\overline{2}$`,R`$\dfrac{32 - 3}{9} = \dfrac{29}{9}$`],[R`$0,\overline{36}$`,R`$\dfrac{36}{99} = \dfrac{4}{11}$`]]),
 [R`Escribe como fracción $1,1\overline{6}$.`, [R`Una cifra de periodo y una de anteperiodo.$$\dfrac{116 - 11}{90} = \dfrac{105}{90} = \dfrac{7}{6}$$`]],
 I("¿Verdadero o falso?", [["Todo número entero es racional.",R`<b>Verdadero</b>: $5 = \dfrac{5}{1}$.`],["Todas las raíces cuadradas son irracionales.",R`<b>Falso</b>: $\sqrt{4} = 2$.`],["La suma de dos irracionales es siempre irracional.",R`<b>Falso</b>: $\sqrt{2} + (-\sqrt{2}) = 0$.`]]),
 [R`¿Entre qué dos números enteros está $\sqrt{75}$? ¿Y $-\sqrt{30}$?`, [R`$64 < 75 < 81$: está entre <b>8 y 9</b>.`, R`$25 < 30 < 36$: $\sqrt{30}$ está entre 5 y 6, así que $-\sqrt{30}$ está entre <b>−6 y −5</b>.`]],
 [R`El lado de un cuadrado mide $\sqrt{8}$ cm. ¿Su área y su diagonal son números racionales?`, [R`Área:$$A = (\sqrt{8})^2 = 8$$`, R`Diagonal, por Pitágoras:$$d = \sqrt{8 + 8} = \sqrt{16} = 4$$El área, 8 cm², y la diagonal, 4 cm, <b>son racionales</b>, aunque el lado no lo sea.`]],
 [R`Ordena de menor a mayor: $\;-\sqrt{3}$, $-1,7$, $-\dfrac{7}{4}$`, [R`$$-\sqrt{3} \approx -1,732 \qquad -\dfrac{7}{4} = -1,75$$`, R`Entre negativos, es menor el que está más lejos del 0.$$-\dfrac{7}{4} < -\sqrt{3} < -1,7$$`]]]},
{t:"Intervalos y semirrectas", d:"Todos los números que hay entre dos, o a un lado de uno.",
 f:[
 ["Los tipos de intervalo", R`<div class='tc-par'><div><p><b>Abierto</b>: los extremos no entran.</p>$$(-2, 3) \qquad -2 < x < 3$$</div><div><p><b>Cerrado</b>: los dos extremos entran.</p>$$[-2, 3] \qquad -2 \le x \le 3$$</div><div><p><b>Semiabierto</b>: entra uno.</p>$$[-2, 3) \qquad -2 \le x < 3$$</div><div><p><b>Semirrecta</b>: no acaba.</p>$$[1, +\infty) \qquad x \ge 1$$</div></div><p>Punto relleno: entra. Punto hueco: no entra.</p><p class='tc-ojo'>En el infinito, siempre paréntesis.</p>`, L.int(-4,5,[[-2,3,1,0]])],
 ["Unión e intersección", R`<p><b>Unión</b>, $A \cup B$: los números que están en A <b>o</b> en B.</p><p><b>Intersección</b>, $A \cap B$: los que están en los <b>dos</b> a la vez.</p><p>Con $A = [-3, 2]$ y $B = (0, 4)$:</p>$$A \cup B = [-3, 4)$$$$A \cap B = (0, 2]$$<p class='tc-ojo'>Dibuja los dos en la misma recta, uno encima de otro. Si no coinciden en nada, la intersección es $\varnothing$.</p>`, L.int(-4,5,[[-3,2,1,1],[0,4,0,0,"rojo"]])]],
 e:[
 ["De una forma a otra", R`Completa la tabla: ${TABLA([["Intervalo","Desigualdad"],["$[-1, 4)$","?"],["?","$x < 2$"],["?","$-3 \\le x \\le 0$"],["$(5, +\\infty)$","?"]])}`, [R`$[-1, 4)$: el $-1$ entra y el 4 no.$$-1 \le x < 4$$`, R`$x < 2$: todos los menores que 2.$$(-\infty, 2)$$`, R`$-3 \le x \le 0$: entran los dos.$$[-3, 0]$$`, R`$(5, +\infty)$: mayores que 5.$$x > 5$$`]],
 ["Unión e intersección", R`Halla la unión y la intersección de $A = (-\infty, 1]$ y $B = [-2, 5)$.`, ["Los dibujo en la misma recta.", R`Unión: todo lo pintado.$$A \cup B = (-\infty, 5)$$`, R`Intersección: donde están los dos colores.$$A \cap B = [-2, 1]$$`], L.int(-4,6,[[null,1,0,1],[-2,5,1,0,"rojo"]])],
 ["Con una frase", R`Escribe como intervalo: <ol><li>a) La temperatura no bajó de 4 °C ni llegó a 15 °C.</li><li>b) Hay que medir 1,20 m como mínimo.</li></ol>`, [R`a) No bajó de 4: el 4 entra. No llegó a 15: el 15 no entra.$$[4, 15)$$`, R`b) 1,20 o más.$$[1,20, +\infty)$$`.replace("[1,20, +","[1{,}20\\,;\\, +")]],
 ["Intersección vacía", R`Halla $A \cap B$ y $A \cup B$ con $A = [-3, 0)$ y $B = [0, 2]$.`, [R`El 0 está en B, pero no en A: no hay ningún número común.$$A \cap B = \varnothing$$`, R`La unión no deja huecos, porque el 0 lo pone B.$$A \cup B = [-3, 2]$$`], L.int(-4,4,[[-3,0,1,0],[0,2,1,1,"rojo"]])]],
 o:[[1,3],[2,4]],
 c:[
 I("Escribe como desigualdad:", [["$(-4, 1]$",R`$-4 < x \le 1$`],[R`$(-\infty, 3]$`,R`$x \le 3$`],["$[2, 7]$",R`$2 \le x \le 7$`]]),
 I("Escribe como intervalo:", [["$x > -2$",R`$(-2, +\infty)$`],[R`$0 \le x < 6$`,"$[0, 6)$"],["$-1 < x < 1$","$(-1, 1)$"]]),
 ["Escribe el intervalo que está dibujado.", [R`En $-1$, punto hueco: no entra. En 3, relleno: entra.$$(-1, 3]$$`], L.int(-3,5,[[-1,3,0,1]])],
 [R`¿Cuáles de estos números están en $[-2, \sqrt{5})$? $\;-2$, $\;2,2$, $\;\sqrt{5}$, $\;2,3$`, [R`$\sqrt{5} \approx 2,236$.`, R`Están <b>$-2$ y $2,2$</b>. No están $\sqrt{5}$, porque ahí el intervalo es abierto, ni $2,3$, que es mayor.`]],
 [R`Halla $A \cap B$ y $A \cup B$ con $A = (-1, 4)$ y $B = [2, 6]$.`, [R`$$A \cap B = [2, 4)$$`, R`$$A \cup B = (-1, 6]$$`]],
 [R`Halla $A \cap B$ y $A \cup B$ con $A = (-\infty, 0)$ y $B = [3, +\infty)$.`, [R`No tienen nada en común.$$A \cap B = \varnothing$$`, R`La unión son dos trozos.$$(-\infty, 0) \cup [3, +\infty)$$`]],
 [R`Escribe los números enteros que hay en $(-3, 2]$.`, [R`El $-3$ no entra y el 2, sí: <b>−2, −1, 0, 1 y 2</b>.`]],
 ["Un ascensor admite 450 kg como máximo. Escribe con un intervalo los pesos que puede llevar.", [R`Un peso no es negativo, y el 450 entra.$$[0, 450]$$Puede llevar <b>de 0 a 450 kg</b>, los dos incluidos.`]]]},
{t:"Aproximaciones y errores", d:"Redondear, medir el error y usar la notación científica.",
 f:[
 ["Redondear", R`<p>Miro la <b>primera cifra que quito</b>:</p><ul><li>Si es 0, 1, 2, 3 o 4, dejo la anterior igual.</li><li>Si es 5 o más, sumo 1 a la anterior.</li></ul><p>$\sqrt{7} = 2,64575\ldots$ redondeado:</p>$$\text{a las décimas: } 2,6$$$$\text{a las centésimas: } 2,65$$$$\text{a las milésimas: } 2,646$$<p><b>Truncar</b> es cortar sin mirar: a las centésimas, 2,64.</p>`],
 ["Error absoluto y error relativo", R`<div class='tc-reg'>$$E_a = |\text{valor real} - \text{aproximación}|$$</div><div class='tc-reg'>$$E_r = \dfrac{E_a}{\text{valor real}}$$</div><p>El absoluto tiene unidades. El relativo no: se da en <b>%</b> y sirve para comparar.</p><div class='tc-ej'><p>Una mesa de 125 cm medida como 127 cm:</p>$$E_a = |125 - 127| = 2 \text{ cm}$$$$E_r = \dfrac{2}{125} = 0,016 = 1,6 \%$$</div><p class='tc-ojo'>Es mejor medida la que tiene menor error relativo, no menor error absoluto.</p>`],
 ["Notación científica", R`<p>Un número con <b>una sola cifra</b> no nula antes de la coma, por una potencia de 10.</p>$$45\,000\,000 = 4,5 \cdot 10^7$$$$0,00032 = 3,2 \cdot 10^{-4}$$<ul><li><b>Multiplicar o dividir</b>: por un lado los números y por otro las potencias.</li><li><b>Sumar o restar</b>: pongo la misma potencia y saco factor común.</li></ul><p class='tc-ojo'>Si sale $24 \cdot 10^5$, hay que ajustar: $2,4 \cdot 10^6$.</p>`]],
 e:[
 ["Redondeos", R`Redondea a las centésimas: <ol><li>a) $\dfrac{17}{6}$</li><li>b) $\sqrt{11}$</li><li>c) $5,997$</li></ol>`, [R`a) $\dfrac{17}{6} = 2,8333\ldots$ Quito un 3: <b>2,83</b>.`, R`b) $\sqrt{11} = 3,3166\ldots$ Quito un 6: <b>3,32</b>.`, "c) Quito un 7 y sumo 1 a la centésima, que era 9: <b>6,00</b>."]],
 ["¿Qué medida es mejor?", R`Una pista de 400 m se mide como 398 m, y un lápiz de 18 cm, como 17,5 cm. ¿Qué medida es mejor?`, [R`Pista:$$E_a = |400 - 398| = 2 \text{ m}$$$$E_r = \dfrac{2}{400} = 0,005 = 0,5 \%$$`, R`Lápiz:$$E_a = |18 - 17,5| = 0,5 \text{ cm}$$$$E_r = \dfrac{0,5}{18} \approx 0,028 = 2,8 \%$$`, "Es mejor la medida de <b>la pista</b>: su error relativo es menor."]],
 ["Multiplicar y dividir", R`Calcula en notación científica: <ol><li>a) $(3 \cdot 10^5) \cdot (8 \cdot 10^{-2})$</li><li>b) $(4,2 \cdot 10^9) : (7 \cdot 10^4)$</li></ol>`, [R`a) Números por un lado y potencias por otro.$$3 \cdot 8 \cdot 10^{5-2} = 24 \cdot 10^3 = 2,4 \cdot 10^4$$`, R`b) Divido los números y resto los exponentes.$$(4,2 : 7) \cdot 10^{9-4} = 0,6 \cdot 10^5 = 6 \cdot 10^4$$`]],
 ["Sumar", R`Calcula en notación científica: $\;5,3 \cdot 10^6 + 4 \cdot 10^5$`, [R`Paso todo a la potencia mayor.$$4 \cdot 10^5 = 0,4 \cdot 10^6$$`, R`Factor común $10^6$.$$(5,3 + 0,4) \cdot 10^6 = 5,7 \cdot 10^6$$`]]],
 o:[[1],[2],[3,4]],
 c:[
 I("Redondea a las décimas:", [["$7,46$","$7,5$"],["$12,249$","$12,2$"],[R`$\pi$`,"$3,1$"]]),
 [R`Se toma $3,14$ como valor de $\pi$. ¿Qué error absoluto se comete, con una sola cifra distinta de 0?`, [R`$$E_a = |3,14159\ldots - 3,14| = 0,00159\ldots$$Con una cifra: <b>0,002</b>.`]],
 [R`En un concierto hay 1960 personas y el periódico dice 2000. Calcula los dos errores.`, [R`$$E_a = |1960 - 2000| = 40 \text{ personas}$$`, R`$$E_r = \dfrac{40}{1960} \approx 0,0204 = 2,04 \%$$El error absoluto es de 40 personas y el relativo, del <b>2 %</b>.`]],
 I("Escribe en notación científica:", [["Distancia al Sol: 150 000 000 km",R`$1,5 \cdot 10^8$ km`],["Un virus: 0,00000012 m",R`$1,2 \cdot 10^{-7}$ m`],[R`$340 \cdot 10^4$`,R`$3,4 \cdot 10^6$`]]),
 I("Calcula en notación científica:", [[R`$(2,5 \cdot 10^4) \cdot (6 \cdot 10^3)$`,R`$15 \cdot 10^7 = 1,5 \cdot 10^8$`],[R`$(9 \cdot 10^{-3}) : (3 \cdot 10^2)$`,R`$3 \cdot 10^{-5}$`]]),
 [R`Calcula en notación científica: $\;8 \cdot 10^{-3} - 5 \cdot 10^{-4}$`, [R`Misma potencia, la mayor.$$5 \cdot 10^{-4} = 0,5 \cdot 10^{-3}$$`, R`$$(8 - 0,5) \cdot 10^{-3} = 7,5 \cdot 10^{-3}$$`]],
 [R`La luz recorre $3 \cdot 10^5$ km cada segundo. ¿Cuánto tarda en llegar la luz del Sol, que está a $1,5 \cdot 10^8$ km?`, [R`Tiempo es distancia entre velocidad.$$\dfrac{1,5 \cdot 10^8}{3 \cdot 10^5} = 0,5 \cdot 10^3 = 500$$`, "Tarda <b>500 segundos</b>, unos 8 minutos y 20 segundos."]],
 [R`Tres amigos pagan 20 € a partes iguales y cada uno pone 6,67 €. ¿Cuánto dinero sobra?`, [R`$$3 \cdot 6,67 = 20,01 \text{ €}$$Al redondear hacia arriba, sobra <b>1 céntimo</b>.`]]]},
{t:"Proporcionalidad y porcentajes", d:"Subir, bajar, encadenar cambios y volver al principio.",
 f:[], e:[], o:[],
 c:[
 I("Escribe el índice de variación:", [["Sube un 3 %","$1,03$"],["Baja un 12 %","$0,88$"],["Sube un 110 %","$2,1$"]]),
 ["Un alquiler de 650 € sube un 2,4 %. ¿De cuánto es ahora?", [R`$$650 \cdot 1,024 = 665,6$$Es de <b>665,60 €</b>.`]],
 ["Una bici rebajada un 35 % cuesta 273 €. ¿Cuánto costaba?", [R`$$\dfrac{273}{0,65} = 420$$Costaba <b>420 €</b>.`]],
 ["En una factura de ropa hay 10,50 € de IVA, que es el 21 % del precio. ¿Cuánto se paga en total?", [R`$$0,21 \cdot x = 10,5$$$$x = 50$$`, R`$$50 + 10,5 = 60,5$$Se pagan <b>60,50 €</b>.`]],
 ["La cuenta de un restaurante es de 32 € y, con la tarjeta de socio, se pagan 27,20 €. ¿Qué descuento hace la tarjeta?", [R`$$\dfrac{27,2}{32} = 0,85$$Un <b>15 %</b>.`]],
 ["El 70 % de los estudiantes de un instituto va a una excursión y, de ellos, el 20 % se marea en el autobús. ¿Qué tanto por ciento del instituto se marea?", [R`$$0,7 \cdot 0,2 = 0,14$$El <b>14 %</b>.`]],
 ["El precio del aceite sube un 30 % y después baja un 30 %. ¿Se queda igual?", [R`$$1,3 \cdot 0,7 = 0,91$$No: en total, baja un <b>9 %</b>.`]],
 ["Una tienda sube un 20 % lo que le cuesta cada cosa y después le suma el IVA del 21 %. ¿Cuánto le costó algo que vende a 43,56 €?", [R`$$1,2 \cdot 1,21 = 1,452$$`, R`$$\dfrac{43,56}{1,452} = 30$$Le costó <b>30 €</b>.`]]]}
]);
})();
window.TEMA.num = 1;
