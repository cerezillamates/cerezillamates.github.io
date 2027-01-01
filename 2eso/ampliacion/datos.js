/* 2.º ESO · Ampliación: lo que no entra en los temas. Mismo formato que 2eso/funciones */
(function(){
var I = K.it, R = String.raw, P = G.pi;
/* tronco de pirámide de base cuadrada: lado mayor L, lado menor l, altura h; N = [L, l, h, apotema] */
function tpir(L, l, h, N){ var x = L*.42, y = L*.36, q = l/L, c = [(L+x)/2, y/2]; function s(p){ return [c[0]+(p[0]-c[0])*q, c[1]+h+(p[1]-c[1])*q]; }
  var A = [0,0], B = [L,0], C = [L+x,y], D = [x,y], a = s(A), b = s(B), e = s(C), d = s(D), m = [(B[0]+C[0])/2, (B[1]+C[1])/2], n = [(b[0]+e[0])/2, (b[1]+e[1])/2], k = [c[0], c[1]+h];
  return G.f([["p",[A,B,b,a],{}],["p",[B,C,e,b],{}],["l",[a,b,e,d,a]],["l",[A,D,C],{d:1}],["l",[D,d],{d:1}],["l",[c,k],{c:"rojo",d:1}],["l",[c,m],{c:"rojo",d:1}],["l",[k,n],{c:"rojo",d:1}],["l",[m,n],{c:"verde",w:3}],["n",A,B,N[0],1],["n",d,e,N[1],-1],["m",[0,c[1]],[0,k[1]],N[2],-14,{c:"rojo"}],["n",m,n,N[3],1,{c:"verde"}]], {mx:90, alt:"Tronco de pirámide con su altura y su apotema"}); }
/* tronco de cono: radio mayor S, radio menor r, altura h; N = [S, r, h, generatriz] */
function tcono(S, r, h, N){ function el(y, q, a, b){ var L = [], i, t; for(i = 0; i <= 40; i++){ t = (a+(b-a)*i/40)*Math.PI/180; L.push([q*Math.cos(t), y+q*.28*Math.sin(t)]); } return L; }
  return G.f([["l",el(h,r,0,360),{c:"azul",w:3}],["l",el(0,S,180,360),{c:"azul",w:3}],["l",el(0,S,0,180),{d:1}],["l",[[-S,0],[-r,h]],{c:"azul",w:3}],["l",[[S,0],[r,h]],{c:"azul",w:3}],["l",[[0,0],[0,h]],{c:"rojo",d:1}],["l",[[0,0],[S,0]],{c:"rojo",d:1}],["l",[[0,h],[r,h]],{c:"rojo"}],["n",[0,-S*.25],[S,-S*.25],N[0],1,{c:"rojo"}],["n",[0,h+r*.25],[r,h+r*.25],N[1],-1,{c:"rojo"}],["m",[-S,0],[-S,h],N[2],-20,{c:"rojo"}],["n",[S,0],[r,h],N[3],1]], {mx:96, alt:"Tronco de cono con sus radios, su altura y su generatriz"}); }
K.tema("2.º ESO", "2eso.html", "Ampliación", "Simplificar fracciones algebraicas y troncos de pirámide y de cono.", [
{t:"Simplificar fracciones algebraicas", d:"Descomponer arriba y abajo y tachar los factores repetidos.",
 f:[
 ["Simplificar", R`<p>Una <b>fracción algebraica</b> tiene letras en el denominador. Se simplifica como las de números.</p><ol><li><b>Descompongo</b> arriba y abajo: factor común e identidades.</li><li><b>Tacho</b> lo que multiplica a todo.</li></ol>$$\dfrac{3x^2 + 6x}{5x + 10} = \dfrac{3x(x + 2)}{5(x + 2)} = \dfrac{3x}{5}$$<p>Con tres términos, miro si es un <b>cuadrado</b>: $x^2$, $3^2$ y el doble, $2 \cdot x \cdot 3$.</p>$$x^2 - 6x + 9 = (x - 3)^2$$<p class="tc-ojo">Los sumandos no se tachan: en $\dfrac{x + 5}{x}$ no se simplifica nada.</p>`]],
 e:[
 ["Con factor común", ...I("Simplifica:", [[R`$\dfrac{x}{x^2 + 2x}$`, R`$\dfrac{x}{x(x + 2)} = \dfrac{1}{x + 2}$`],[R`$\dfrac{2x^2 - 2x}{2x^3}$`, R`$\dfrac{2x(x - 1)}{2x^3} = \dfrac{x - 1}{x^2}$`],[R`$\dfrac{2x^2 + 10x}{3x^3 + 15x^2}$`, R`$\dfrac{2x(x + 5)}{3x^2(x + 5)} = \dfrac{2}{3x}$`]])],
 ["Con una identidad", R`Simplifica:$$\dfrac{x^2 + 5x}{x^2 - 25}$$`, ["Arriba, factor común. Abajo, resta de cuadrados." + R`$$= \dfrac{x(x + 5)}{(x + 5)(x - 5)}$$`, R`$$= \dfrac{x}{x - 5}$$`]]],
 o:[[1,2]],
 c:[
 I("Simplifica:", [[R`$\dfrac{6x}{9x^2}$`, R`$\dfrac{2}{3x}$`],[R`$\dfrac{10x^3}{5x}$`, R`$2x^2$`]]),
 I("Simplifica:", [[R`$\dfrac{5x - 15}{x - 3}$`, R`$\dfrac{5(x - 3)}{x - 3} = 5$`],[R`$\dfrac{x^2 + 4x}{x + 4}$`, R`$\dfrac{x(x + 4)}{x + 4} = x$`]]),
 I("¿Se puede simplificar? Si se puede, hazlo.", [[R`$\dfrac{x + 3}{x}$`, "<b>No</b>: la $x$ de arriba es un sumando."],[R`$\dfrac{3x}{x}$`, "<b>Sí</b>: queda 3."],[R`$\dfrac{x^2 + x}{x}$`, R`<b>Sí</b>: $\dfrac{x(x + 1)}{x} = x + 1$`]]),
 [R`Simplifica:$$\dfrac{3a}{3a^2 + 6a}$$`, [R`$$= \dfrac{3a}{3a(a + 2)}$$`, R`$$= \dfrac{1}{a + 2}$$`]],
 [R`Simplifica:$$\dfrac{x^2 - 16}{3x + 12}$$`, [R`$$= \dfrac{(x + 4)(x - 4)}{3(x + 4)}$$`, R`$$= \dfrac{x - 4}{3}$$`]],
 [R`Simplifica:$$\dfrac{x^2 + 2x + 1}{x^2 + x}$$`, [R`$$= \dfrac{(x + 1)^2}{x(x + 1)}$$`, R`$$= \dfrac{x + 1}{x}$$`]],
 [R`Simplifica:$$\dfrac{x^2 - 9}{x^2 - 6x + 9}$$`, [R`$$= \dfrac{(x + 3)(x - 3)}{(x - 3)^2}$$`, R`$$= \dfrac{x + 3}{x - 3}$$`]],
 [R`Simplifica:$$\dfrac{2x^2 - 8}{2x^2 - 8x + 8}$$`, ["Primero, factor común 2." + R`$$= \dfrac{2(x^2 - 4)}{2(x^2 - 4x + 4)}$$`, R`$$= \dfrac{(x + 2)(x - 2)}{(x - 2)^2} = \dfrac{x + 2}{x - 2}$$`]]]},
{t:"Troncos de pirámide y de cono", d:"Lo que queda al cortar una pirámide o un cono por un plano paralelo a la base.",
 f:[
 ["Tronco de pirámide", R`<p>Tiene dos bases, una mayor y otra menor, y las caras laterales son <b>trapecios</b>. Su altura es la <b>apotema</b> del tronco, $a$.</p><p>Con bases cuadradas de lados $B$ y $b$, la apotema sale con Pitágoras:</p>$$a^2 = h^2 + \left(\dfrac{B - b}{2}\right)^2$$<p>Cuatro trapecios y las dos bases:</p>$$A_L = 4 \cdot \dfrac{(B + b) \cdot a}{2}$$$$A_T = A_L + B^2 + b^2$$`, tpir(8,4,5,["B","b","h","a"])],
 ["Tronco de cono", R`<p>Las bases son dos círculos de radios $R$ y $r$. La <b>generatriz</b> sale con Pitágoras:</p>$$g^2 = h^2 + (R - r)^2$$$$A_L = \pi (R + r) g$$$$A_T = A_L + \pi R^2 + \pi r^2$$<p>Con $R = 9$, $r = 4$ y $h = 12$ cm:</p>$$g^2 = 12^2 + 5^2 = 169$$$$g = 13 \text{ cm}$$$$A_L = \pi \cdot 13 \cdot 13 = 169 \pi$$$$A_T = 169 \pi + 81 \pi + 16 \pi$$$$A_T = ` + P(266,"cm^2") + "$$", tcono(6,3,6,["R","r","h","g"])],
 ["Volumen de un tronco", R`<p>Con $A_1$ y $A_2$, las áreas de las dos bases:</p>$$V = \dfrac{(A_1 + A_2 + \sqrt{A_1 \cdot A_2}) \cdot h}{3}$$<p>En el tronco de cono queda:</p>$$V = \dfrac{\pi (R^2 + r^2 + R \cdot r) \cdot h}{3}$$<p class="tc-ojo">En el volumen va la altura, no la apotema ni la generatriz.</p>`]],
 e:[
 ["Tronco de pirámide", "Halla el área total de un tronco de pirámide de bases cuadradas de 20 cm y 10 cm de lado y 12 cm de altura.", [R`Apotema: la altura, 12, y la mitad de la diferencia de los lados, $\dfrac{20 - 10}{2} = 5$.` + G.hip(12,5,"cm"), R`$$A_L = 4 \cdot \dfrac{(20 + 10) \cdot 13}{2} = 780 \text{ cm}^2$$`, R`$$A_T = 780 + 20^2 + 10^2 = 1280 \text{ cm}^2$$`], tpir(20,10,12,["20 cm","10 cm","12 cm","a"])],
 ["Una papelera", "Una papelera sin tapa tiene forma de tronco de cono: 15 cm de radio arriba, 8 cm abajo y 24 cm de altura. ¿Cuánto plástico tiene?", ["Generatriz: la diferencia de los radios es 7." + G.hip(24,7,"cm","g"), R`$$A_L = \pi (15 + 8) \cdot 25 = 575 \pi$$`, R`Solo la base de abajo.$$\pi \cdot 8^2 = 64 \pi$$`, R`$$575 \pi + 64 \pi = ` + P(639,"cm^2") + "$$Tiene unos <b>$" + G.n(639*Math.PI,2) + "$ cm²</b> de plástico."]],
 ["Un pedestal", "Un pedestal de hormigón es un tronco de pirámide de bases cuadradas de 6 dm y 3 dm de lado y 4 dm de altura. ¿Cuántos decímetros cúbicos de hormigón lleva?", [R`$$A_1 = 6^2 = 36 \qquad A_2 = 3^2 = 9$$$$\sqrt{36 \cdot 9} = \sqrt{324} = 18$$`, R`$$V = \dfrac{(36 + 9 + 18) \cdot 4}{3} = \dfrac{252}{3} = 84$$Lleva <b>84 dm³</b> de hormigón.`]]],
 o:[[1],[2],[3]],
 c:[
 I("Halla:", [["La generatriz de un tronco de cono de radios 11 cm y 5 cm y altura 8 cm", R`$g^2 = 8^2 + 6^2 = 100$, $\;g = 10$ cm`],["La apotema de un tronco de pirámide de bases cuadradas de 26 cm y 10 cm de lado y 6 cm de altura", R`$a^2 = 6^2 + 8^2 = 100$, $\;a = 10$ cm`]]),
 ["Un tronco de pirámide tiene bases cuadradas de 12 cm y 6 cm de lado y 4 cm de altura. Halla su área total.", [R`Medio lado de diferencia: $\dfrac{12 - 6}{2} = 3$.` + G.hip(4,3,"cm"), R`$$A_L = 4 \cdot \dfrac{(12 + 6) \cdot 5}{2} = 180 \text{ cm}^2$$`, R`$$A_T = 180 + 12^2 + 6^2 = 360 \text{ cm}^2$$`]],
 ["Halla el área lateral de un tronco de cono de radios 7 cm y 2 cm y altura 12 cm.", ["Generatriz." + G.hip(12,5,"cm","g"), R`$$A_L = \pi (7 + 2) \cdot 13 = ` + P(117,"cm^2") + "$$"]],
 ["Halla el volumen de un tronco de cono de radios 6 cm y 3 cm y altura 5 cm.", [R`$$V = \dfrac{\pi (6^2 + 3^2 + 6 \cdot 3) \cdot 5}{3}$$`, R`$$V = \dfrac{\pi \cdot 63 \cdot 5}{3} = ` + P(105,"cm^3") + "$$"]],
 ["Las bases de un tronco de pirámide tienen 81 cm² y 16 cm² de área. La altura es de 6 cm. Halla su volumen.", [R`$$\sqrt{81 \cdot 16} = \sqrt{1296} = 36$$`, R`$$V = \dfrac{(81 + 16 + 36) \cdot 6}{3} = \dfrac{798}{3} = 266 \text{ cm}^3$$`]],
 ["Una maceta tiene forma de tronco de cono: 15 cm de radio arriba, 10 cm abajo y 30 cm de altura. ¿Cuántos litros de tierra caben?", ["En decímetros: 1,5, 1 y 3.", R`$$V = \dfrac{\pi (1{,}5^2 + 1^2 + 1{,}5 \cdot 1) \cdot 3}{3}$$`, R`$$V = ` + P(4.75,"dm^3") + "$$Caben unos <b>14,92 litros</b>."]],
 ["Una pirámide de base cuadrada tiene 12 cm de lado y 12 cm de altura. Se corta por la mitad de la altura, con un plano paralelo a la base. Halla el volumen del tronco de dos formas.", [R`<b>Restando.</b> La pirámide que se quita tiene la mitad de lado y de altura: 6 cm.$$\dfrac{12^2 \cdot 12}{3} - \dfrac{6^2 \cdot 6}{3} = 576 - 72 = 504 \text{ cm}^3$$`, R`<b>Con la fórmula.</b>$$\sqrt{144 \cdot 36} = 72$$$$V = \dfrac{(144 + 36 + 72) \cdot 6}{3} = 504 \text{ cm}^3$$`]]]}
]);
TEMA.control = null; TEMA.num = 14;
})();
