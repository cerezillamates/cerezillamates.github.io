/* 4.º ESO A · Semejanza, áreas y volúmenes */
(function(){
var R = String.raw, I = K.it, F = K.fl, C = K.co, A = K.ra, O = K.ob, n = L.n;
/* dos triángulos en posición de Tales: lado de abajo a y b (total), altura h; N = nombres */
function tales(a, b, h, N){ var k = a / b; return G.f([["p", [[0,0],[b,0],[b,h]], {}], ["l", [[a,0],[a,h*k]], {c:"rojo",w:3}], ["r", [b,0],[0,0],[b,h]], ["r", [a,0],[0,0],[a,h*k]], ["n", [0,0],[a,0], N[0], 1], ["n", [a,0],[b,0], N[1], 1], ["n", [a,h*k],[a,0], N[2], 1], ["n", [b,0],[b,h], N[3], 1]]); }
K.tema("4.º ESO A", "4eso-a.html", "Semejanza, áreas y volúmenes", "Medir lo que no se puede tocar, superficies y capacidades.", [
{t:"Semejanza", d:"Teorema de Tales, escalas y razón de áreas y volúmenes.",
 tp:[
 ["Teorema de Tales y triángulos semejantes", F(["¿Tienen los mismos ángulos?", "Emparejo los lados", "Igualo las razones", "Despejo"]) + C(["", R`$$\dfrac{x}{2} = \dfrac{6}{4}$$$$x = \dfrac{2 \cdot 6}{4} = 3$$El grande con el grande y el pequeño con el pequeño, en las dos fracciones.`]) + O("El lado del triángulo grande es entero: $4 + 2 = 6$, no 2."), tales(4, 6, 3, ["4","2","2","x"]),
  [["La sombra", "A la misma hora, un palo de 1,20 m da una sombra de 0,80 m y un edificio, de 14 m. ¿Cuánto mide el edificio?", ["Los rayos del sol son paralelos: los triángulos son semejantes.", R`$$\dfrac{h}{1,2} = \dfrac{14}{0,8}$$$$h = \dfrac{1,2 \cdot 14}{0,8} = 21$$`, "El edificio mide <b>21 m</b>."]],
   ["Dos triángulos juntos", "Halla $x$.", [R`El lado de abajo del grande mide $5 + 3 = 8$.$$\dfrac{x}{4} = \dfrac{8}{5}$$$$x = \dfrac{4 \cdot 8}{5} = 6,4$$`], tales(5, 8, 6.4, ["5","3","4","x"])]]],
 ["Escalas", F(["Mismas unidades", "Plano entre realidad", "1 : cuántas veces"]) + C(["Del plano a la realidad", R`Escala 1 : 200. En el plano, 3,5 cm:$$3,5 \cdot 200 = 700 \text{ cm} = 7 \text{ m}$$`], ["De la realidad al plano", R`Una pared de 9 m:$$900 : 200 = 4,5 \text{ cm}$$Hallar la escala: 4 cm son 2 km.$$200\,000 : 4 = 50\,000$$$1 : 50\,000$`]) + O("1 km son 100 000 cm."), 0,
  [["Un mapa", "En un mapa de escala $1 : 300\\,000$, dos pueblos están a 7 cm. ¿A cuántos kilómetros están? ¿A cuántos centímetros están en el mapa dos pueblos separados 36 km?", [R`$$7 \cdot 300\,000 = 2\,100\,000 \text{ cm}$$Son <b>21 km</b>.`, R`$$36 \text{ km} = 3\,600\,000 \text{ cm}$$$$3\,600\,000 : 300\,000 = 12$$<b>12 cm</b>.`]]]],
 ["Razón de áreas y volúmenes", F(["Razón de semejanza, $k$: lado entre lado"]) + A(["Longitudes", "por $k$", "a"], ["Áreas", "por $k^2$", "v"], ["Volúmenes", "por $k^3$", "r"]) + C(["Así", R`Un cubo con el <b>doble</b> de arista, $k = 2$:$$\text{Área: } 2^2 = 4 \text{ veces más}$$$$\text{Volumen: } 2^3 = 8 \text{ veces más}$$`], ["Al revés", R`El área es 9 veces mayor:$$k^2 = 9 \qquad k = 3$$Los lados son el triple.`]) + O("El doble de lado <b>no</b> es el doble de área."), 0,
  [["Una maqueta", "Una maqueta de escala $1 : 50$ de una piscina tiene 40 cm² de superficie y caben 16 cm³ de agua. ¿Cuál es la superficie y la capacidad de la piscina?", [R`$k = 50$. Área:$$40 \cdot 50^2 = 100\,000 \text{ cm}^2 = 10 \text{ m}^2$$`, R`Volumen:$$16 \cdot 50^3 = 2\,000\,000 \text{ cm}^3 = 2 \text{ m}^3$$`]]]]],
 ojo:{ojo:["Semejantes no es parecidos: ángulos iguales y lados proporcionales."], truco:["Una hoja A4 y una A3 son semejantes: la A3 tiene el doble de área, así que sus lados son $\\sqrt{2}$ veces mayores."]},
 c:[
 ["Los lados de un triángulo miden 4, 6 y 9 cm. El lado menor de otro semejante mide 6 cm. ¿Cuánto miden los otros dos?", [R`$$k = \dfrac{6}{4} = 1,5$$`, R`$$6 \cdot 1,5 = 9 \qquad 9 \cdot 1,5 = 13,5$$<b>9 cm y 13,5 cm</b>.`]],
 ["Halla $x$.", [R`$$\dfrac{x}{3} = \dfrac{10}{6}$$$$x = \dfrac{3 \cdot 10}{6} = 5$$`], tales(6, 10, 5, ["6","4","3","x"])],
 ["Una persona de 1,75 m da una sombra de 2,10 m. A la misma hora, un árbol da una de 9 m. ¿Cuánto mide el árbol?", [R`$$\dfrac{h}{1,75} = \dfrac{9}{2,1}$$$$h = \dfrac{1,75 \cdot 9}{2,1} = 7,5$$<b>7,5 m</b>.`]],
 ["En un plano a escala $1 : 75$, una habitación mide 6 cm por 4 cm. ¿Cuánto mide de verdad?", [R`$$6 \cdot 75 = 450 \text{ cm} \qquad 4 \cdot 75 = 300 \text{ cm}$$<b>4,5 m por 3 m</b>.`]],
 ["Un coche de 4,30 m tiene una maqueta de 10 cm. ¿Cuál es la escala?", [R`$$430 : 10 = 43$$<b>1 : 43</b>.`]],
 ["Dos fotos semejantes tienen de ancho 10 cm y 30 cm. ¿Cuántas veces es mayor el área de la grande?", [R`$$k = 3 \qquad k^2 = 9$$<b>9 veces</b>.`]],
 ["Una botella de 25 cm de alto tiene 1 litro. Otra semejante mide 50 cm. ¿Cuántos litros tiene?", [R`$$k = 2 \qquad k^3 = 8$$<b>8 litros</b>.`]],
 ["Una pizza de 20 cm de diámetro cuesta 6 € y una de 40 cm, 15 €. ¿Cuál conviene más?", [R`La grande tiene $2^2 = 4$ veces más pizza. Cuatro pequeñas costarían 24 €.`, "Conviene <b>la grande</b>."]]]},
{t:"Pitágoras y áreas", d:"Lados que faltan y superficies de figuras planas.",
 tp:[
 ["Teorema de Pitágoras", F(["¿Es rectángulo?", "¿Falta la hipotenusa o un cateto?"], "$a^2 = b^2 + c^2$") + C(["La hipotenusa: sumo", "Catetos 5 y 12:" + G.hip(5,12,"cm")], ["Un cateto: resto", "Hipotenusa 10 y cateto 6:" + G.cat(10,6,"cm")]) + O("La hipotenusa es siempre el lado más largo."), 0,
  [["En un triángulo isósceles", "Un triángulo isósceles tiene los lados iguales de 13 cm y la base de 10 cm. Halla su altura y su área.", ["La altura parte la base por la mitad: 5 cm." + G.cat(13,5,"cm","h"), R`$$\text{Área} = \dfrac{10 \cdot 12}{2} = 60 \text{ cm}^2$$`]]]],
 ["Áreas de figuras planas", F(["¿Qué figura es?", "¿Tengo todos los datos?", "Fórmula", "Unidades²"]) + C(["Polígonos", TABLA([["Rectángulo",R`$b \cdot h$`],["Triángulo",R`$\dfrac{b \cdot h}{2}$`],["Rombo",R`$\dfrac{D \cdot d}{2}$`],["Trapecio",R`$\dfrac{(B + b) \cdot h}{2}$`],["Regular",R`$\dfrac{\text{perímetro} \cdot \text{apotema}}{2}$`]])], ["Círculo", TABLA([["Longitud",R`$2\pi r$`],["Área",R`$\pi r^2$`],["Sector de $n°$",R`$\dfrac{\pi r^2 \cdot n}{360}$`]])]) + O("La altura es perpendicular a la base."), 0,
  [["Un trapecio", "Halla el área de un trapecio rectángulo de bases 12 cm y 7 cm, si el lado inclinado mide 13 cm.", [R`La diferencia de las bases es $12 - 7 = 5$ cm.` + G.cat(13,5,"cm","h"), R`$$\text{Área} = \dfrac{(12 + 7) \cdot 12}{2} = 114 \text{ cm}^2$$`]]]],
 ["Figuras compuestas y problemas", F(["La parto en figuras que sé", "Sumo o resto áreas", "Contesto lo que piden"]) + C(["Restar", R`Un cuadrado de 10 cm con un círculo de 5 cm de radio recortado:$$10^2 - \pi \cdot 5^2$$$$100 - 78,54 = 21,46 \text{ cm}^2$$`], ["Precio", R`Suelo de 24 m² a 18 €/m²:$$24 \cdot 18 = 432 \text{ €}$$`]) + O("Mira las unidades: 1 m² son 10 000 cm²."), 0,
  [["Un jardín", "Un jardín rectangular de 20 m por 14 m tiene en el centro una fuente circular de 3 m de radio. El resto es césped, que cuesta 6 €/m². ¿Cuánto cuesta?", [R`$$20 \cdot 14 = 280 \text{ m}^2$$$$\pi \cdot 3^2 \approx 28,27 \text{ m}^2$$`, R`$$280 - 28,27 = 251,73 \text{ m}^2$$`, R`$$251,73 \cdot 6 = 1510,38 \text{ €}$$`]]]]],
 ojo:{ojo:["El diámetro es el doble del radio: mira cuál te dan."], truco:["Ternas para reconocer a simple vista: 3-4-5, 6-8-10, 5-12-13, 8-15-17."]},
 c:[
 ["Halla la diagonal de un rectángulo de 9 cm por 12 cm.", [G.hip(9,12,"cm","d")]],
 ["Una escalera de 6,5 m está apoyada en una pared, a 2,5 m del pie. ¿A qué altura llega?", [G.cat(6.5,2.5,"m","h")]],
 ["¿Es rectángulo un triángulo de lados 7, 9 y 12 cm?", [R`$$7^2 + 9^2 = 49 + 81 = 130$$$$12^2 = 144$$No son iguales: <b>no</b>.`]],
 ["Halla el área de un rombo de diagonales 16 cm y 12 cm, y su perímetro.", [R`$$\text{Área} = \dfrac{16 \cdot 12}{2} = 96 \text{ cm}^2$$`, "Lado: catetos de 8 y 6." + G.hip(8,6,"cm","l"), R`$$4 \cdot 10 = 40 \text{ cm}$$`]],
 ["Un hexágono regular tiene 6 cm de lado y 5,2 cm de apotema. Halla su área.", [R`$$\dfrac{6 \cdot 6 \cdot 5,2}{2} = 93,6 \text{ cm}^2$$`]],
 ["Una rueda tiene 35 cm de radio. ¿Cuántos metros avanza en 100 vueltas?", [R`$$2\pi \cdot 35 \approx 219,91 \text{ cm}$$`, R`$$219,91 \cdot 100 = 21\,991 \text{ cm}$$Unos <b>220 m</b>.`]],
 ["Halla el área de una porción de pizza de 60° y 15 cm de radio.", [R`$$\dfrac{\pi \cdot 15^2 \cdot 60}{360} \approx 117,81 \text{ cm}^2$$`]],
 ["Hay que pintar una pared de 5 m por 2,8 m con una puerta de 0,9 m por 2 m. Con un litro se pintan 8 m². ¿Cuántos litros hacen falta?", [R`$$5 \cdot 2,8 = 14 \text{ m}^2$$$$0,9 \cdot 2 = 1,8 \text{ m}^2$$$$14 - 1,8 = 12,2 \text{ m}^2$$`, R`$$12,2 : 8 = 1,525$$Hacen falta <b>1,53 litros</b>: 2 botes de un litro.`]]]},
{t:"Volúmenes", d:"Prismas, cilindros, pirámides, conos y esferas.",
 tp:[
 ["Prismas y cilindros", F(["Área de la base", "Por la altura"], R`$V = A_{base} \cdot h$`) + C(["", TABLA([["Prisma",R`$A_{base} \cdot h$`],["Cilindro",R`$\pi r^2 \cdot h$`],["Lado del cilindro",R`$2\pi r \cdot h$`],["Las dos tapas",R`$2 \cdot \pi r^2$`]]) + R`$r = 3$ cm y $h = 5$ cm:$$V = \pi \cdot 3^2 \cdot 5 = 45\pi \approx 141,37 \text{ cm}^3$$`]) + O("1 dm³ es 1 litro. 1 m³ son 1000 litros."), G.cil(3, 5, ["3","5"]),
  [["Una lata", "Una lata cilíndrica tiene 6 cm de diámetro y 12 cm de alto. ¿Cuántos centilitros caben? ¿Cuánto metal lleva?", [R`$r = 3$ cm.$$V = \pi \cdot 3^2 \cdot 12 \approx 339,29 \text{ cm}^3$$Son <b>33,9 cl</b>, más o menos.`, R`Lado:$$2\pi \cdot 3 \cdot 12 \approx 226,19 \text{ cm}^2$$`, R`Tapas:$$2 \cdot \pi \cdot 3^2 \approx 56,55 \text{ cm}^2$$En total, <b>282,74 cm²</b>.`]]]],
 ["Pirámides y conos", F(["Área de la base", "Por la altura", "Entre 3"], R`$V = \dfrac{A_{base} \cdot h}{3}$`) + C(["", R`Cono de $r = 3$ y $h = 4$:$$V = \dfrac{\pi \cdot 3^2 \cdot 4}{3} \approx 37,70 \text{ cm}^3$$La generatriz, con Pitágoras:$$g = \sqrt{3^2 + 4^2} = 5$$Área lateral: $\pi r g$.`]) + O("La altura no es la generatriz ni la apotema: es la que cae al centro."), G.cono(3, 4, ["3","4","5"]),
  [["Una pirámide", "Una pirámide de base cuadrada tiene 10 cm de lado y 12 cm de altura. Halla su volumen y su área total.", [R`$$V = \dfrac{10^2 \cdot 12}{3} = 400 \text{ cm}^3$$`, "Apotema: catetos de 12 y 5." + G.hip(12,5,"cm","p"), R`Cuatro triángulos y la base:$$4 \cdot \dfrac{10 \cdot 13}{2} + 100 = 360 \text{ cm}^2$$`], G.pir(10, 12, ["10","12",""])]]],
 ["Esferas y cuerpos compuestos", F(["Parto el cuerpo", "Volumen de cada parte", "Sumo o resto"]) + C(["Esfera", R`$$V = \dfrac{4}{3}\pi r^3$$$$A = 4\pi r^2$$$r = 3$ cm:$$V = 36\pi \approx 113,10 \text{ cm}^3$$`], ["Un silo", R`Cilindro y media esfera, $r = 2$ m y $h = 6$ m:$$\pi \cdot 2^2 \cdot 6 \approx 75,40$$$$\dfrac{1}{2} \cdot \dfrac{4}{3}\pi \cdot 2^3 \approx 16,76$$$$V \approx 92,16 \text{ m}^3$$`]) + O("En la esfera, el volumen lleva $r^3$ y el área, $r^2$."), 0,
  [["Un helado", "Un cucurucho es un cono de 3 cm de radio y 10 cm de alto, lleno de helado y con media bola encima. ¿Cuántos centímetros cúbicos de helado lleva?", [R`Cono:$$\dfrac{\pi \cdot 3^2 \cdot 10}{3} = 30\pi$$`, R`Media esfera:$$\dfrac{1}{2} \cdot \dfrac{4}{3}\pi \cdot 3^3 = 18\pi$$`, R`$$30\pi + 18\pi = 48\pi \approx 150,80 \text{ cm}^3$$`]]]]],
 ojo:{ojo:["Todo en la misma unidad antes de multiplicar."], truco:["Un cono es la tercera parte del cilindro que lo contiene."]},
 c:[
 ["Una caja mide 40 cm por 25 cm por 20 cm. ¿Cuántos litros caben?", [R`$$40 \cdot 25 \cdot 20 = 20\,000 \text{ cm}^3$$Son 20 dm³: <b>20 litros</b>.`]],
 ["Una piscina de 10 m por 5 m tiene 1,60 m de profundidad. ¿Cuántos litros de agua hacen falta para llenarla?", [R`$$10 \cdot 5 \cdot 1,6 = 80 \text{ m}^3$$<b>80 000 litros</b>.`]],
 ["Halla el volumen de un cilindro de 5 cm de radio y 8 cm de altura.", [R`$$\pi \cdot 5^2 \cdot 8 = 200\pi \approx 628,32 \text{ cm}^3$$`]],
 ["Halla el volumen de un cono de 6 cm de radio y 8 cm de altura, y su generatriz.", [R`$$\dfrac{\pi \cdot 6^2 \cdot 8}{3} = 96\pi \approx 301,59 \text{ cm}^3$$`, G.hip(6,8,"cm","g")]],
 ["La pirámide de Keops tiene 230 m de lado y 146 m de altura, aproximadamente. ¿Cuál es su volumen?", [R`$$\dfrac{230^2 \cdot 146}{3} \approx 2\,574\,466,67 \text{ m}^3$$Más de <b>dos millones y medio</b> de metros cúbicos.`]],
 ["Un balón tiene 11 cm de radio. Halla su volumen y su superficie.", [R`$$\dfrac{4}{3}\pi \cdot 11^3 \approx 5575,28 \text{ cm}^3$$`, R`$$4\pi \cdot 11^2 \approx 1520,53 \text{ cm}^2$$`]],
 ["Un vaso cilíndrico de 4 cm de radio tiene agua hasta la mitad. Se mete una canica de 2 cm de radio, que se hunde. ¿Cuánto sube el agua?", [R`Canica:$$\dfrac{4}{3}\pi \cdot 2^3 \approx 33,51 \text{ cm}^3$$`, R`$$\pi \cdot 4^2 \cdot h = 33,51$$$$h = \dfrac{33,51}{50,27} \approx 0,67$$Sube <b>0,67 cm</b>.`]],
 ["¿Cuántos vasos de 250 ml se llenan con una jarra cilíndrica de 10 cm de diámetro y 20 cm de alto?", [R`$$\pi \cdot 5^2 \cdot 20 \approx 1570,80 \text{ cm}^3$$Son 1570,80 ml.`, R`$$1570,8 : 250 \approx 6,28$$<b>6 vasos</b>, y sobra un poco.`]]]}
]);
})();
window.TEMA.num = 7;
