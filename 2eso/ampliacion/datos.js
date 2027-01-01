/* 2.º ESO · Ampliación: lo que no entra en los temas. Mismo formato que 2eso/funciones */
(function(){
var T = TABLA, X = "$x$", Y = "$y$", I = K.it, R = String.raw;
function E(e, x, y){ return {x:x||[-5,5,1], y:y||[-5,5,1], e:e}; }
function C(xl, x, yl, y, e){ return {xl:xl, x:x, yl:yl, y:y, e:e}; }
function P(x, y, n, k, d, c){ return ["p",x,y,n||"",{k:k||0,d:d||"ne",c:c}]; }
function L(p, k, c){ return ["l",p,{k:k||0,c:c}]; }
function RR(m, n, k, c){ return ["r",m,n,{k:k||0,c:c}]; }
function G(x, y, k){ return ["g",x,y,{k:k,c:"rojo"}]; }
function Q(a, b, c, r, k, col){ return ["f",function(x){return a*x*x+b*x+c;},-b/(2*a)-r,-b/(2*a)+r,{k:k||0,c:col}]; }
K.tema("2.º ESO", "2eso.html", "Ampliación", "Parábolas y fracciones algebraicas.", [
{t:"Simplificar fracciones algebraicas", d:"Descomponer arriba y abajo y tachar los factores repetidos.",
 f:[
 ["Simplificar", R`<p>Una <b>fracción algebraica</b> tiene letras en el denominador. Se simplifica como las de números.</p><ol><li><b>Descompongo</b> arriba y abajo: factor común e identidades.</li><li><b>Tacho</b> lo que multiplica a todo.</li></ol>$$\dfrac{3x^2 + 6x}{5x + 10} = \dfrac{3x(x + 2)}{5(x + 2)} = \dfrac{3x}{5}$$<p class="tc-ojo">Los sumandos no se tachan: en $\dfrac{x + 5}{x}$ no se simplifica nada.</p>`]],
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
 [R`Simplifica:$$\dfrac{2x^2 - 8}{2x^2 - 8x + 8}$$`, ["Primero, factor común 2." + R`$$= \dfrac{2(x^2 - 4)}{2(x^2 - 4x + 4)}$$`, R`$$= \dfrac{(x + 2)(x - 2)}{(x - 2)^2} = \dfrac{x + 2}{x - 2}$$`]]]}
]);
TEMA.control = null; TEMA.num = 14;
var P0 = { t:"¿Recta o parábola?", d:"Reconocer las funciones con x² por la fórmula, la tabla y la gráfica.", fichas:[
 {t:"Recta o parábola", h:"<p><b>Función lineal o afín</b>: la $x$ no tiene exponente. Es una <b>recta</b>. La $y$ aumenta siempre lo mismo.</p>"+T([[X,-2,-1,0,1,2],["$y = 2x$",-4,-2,0,2,4]])+"<p><b>Función cuadrática</b>: aparece $x^2$. Es una <b>parábola</b>. La $y$ no aumenta siempre lo mismo y los valores se repiten a los dos lados.</p>"+T([[X,-2,-1,0,1,2],["$y = x^2$",4,1,0,1,4]]),
  g:{x:[-4,4,1],y:[-5,6,1],e:[["r",2,0],["f",function(x){return x*x;},-2.45,2.45,{c:"rojo"}],["p",-2,4,"",{c:"rojo"}],["p",-1,1,"",{c:"rojo"}],["p",2,4,"",{c:"tinta"}],["p",1,1,"",{c:"rojo"}],["p",0,0,"",{c:"tinta"}],["t",-2.6,5.4,"y = x²",{c:"rojo",a:"end"}],["t",-2.4,-3.6,"y = 2x",{a:"end"}]]}},
 {t:"La forma de la parábola", h:"<ul><li>Si $x^2$ lleva signo <b>positivo</b>, se abre hacia <b>arriba</b>, ∪. Tiene un mínimo.</li><li>Si $x^2$ lleva signo <b>negativo</b>, se abre hacia <b>abajo</b>, ∩. Tiene un máximo.</li></ul><p><b>Vértice</b>: el punto más bajo o más alto.</p><p><b>Eje de simetría</b>: la recta vertical que pasa por el vértice. Los dos lados son iguales.</p>",
  g:{x:[-5,5,1],y:[-5,5,1],e:[["f",function(x){return x*x+1;},-2.1,2.1],["f",function(x){return -x*x-1;},-2.1,2.1,{c:"rojo"}],["p",0,1,"vértice",{d:"se"}],["p",0,-1,"vértice",{c:"rojo",d:"ne"}],["t",2.2,4.3,"y = x² + 1",{a:"start"}],["t",2.2,-4.5,"y = −x² − 1",{c:"rojo",a:"start"}]]}}],
 ejercicios:[
 {t:"Clasificar por la fórmula", en:"Di si la gráfica es una recta o una parábola, y cómo es: <ol><li>a) $y = 3x - 1$</li><li>b) $y = x^2 + 2$</li><li>c) $y = 5$</li><li>d) $y = -2x^2$</li></ol>",
  p:["a) La $x$ no tiene exponente: es una <b>recta</b>. Sube, porque $m = 3$ es positiva.","b) Aparece $x^2$ con signo positivo: es una <b>parábola abierta hacia arriba</b>, ∪.","c) No hay $x$: es una <b>recta horizontal</b>, a la altura 5.","d) Aparece $x^2$ con signo negativo: es una <b>parábola abierta hacia abajo</b>, ∩."]},
 {t:"Dibujar una parábola", en:"Representa la función $y = x^2 - 4$ dando a $x$ los valores del $-3$ al $3$.", g:{x:[-4,4,1],y:[-5,6,1],e:[["p",-3,5,"",{k:2}],["p",3,5,"",{k:2}],["p",-2,0,"",{k:2}],["p",2,0,"",{k:2}],["p",-1,-3,"",{k:2}],["p",1,-3,"",{k:2}],["p",0,-4,"(0, −4)",{k:2,d:"se"}],["f",function(x){return x*x-4;},-3.2,3.2,{k:3}]]},
  p:["Empiezo por $x = -3$. Con paréntesis, porque es negativo.$$y = (-3)^2 - 4 = 9 - 4 = 5$$","Completo la tabla y dibujo los puntos."+T([[X,-3,-2,-1,0,1,2,3],[Y,5,0,-3,-4,-3,0,5]]),"Los uno con una <b>curva suave</b>, sin regla. Es una parábola: el lado izquierdo es igual que el derecho."]},
 {t:"Perímetro y área del cuadrado", en:"Haz una tabla con el perímetro y el área de un cuadrado de lado $x$ y represéntalos juntos. ¿Para qué lado coinciden los dos números?", g:{x:[0,6,1],y:[0,28,4],xl:"Lado (cm)",yl:"Perímetro (cm) y área (cm²)",e:[["l",[[0,0],[6,24]],{k:3}],["f",function(x){return x*x;},0,5.2,{k:4,c:"rojo"}],["t",1.8,10,"perímetro",{k:3,a:"end"}],["t",4.95,26,"área",{k:4,c:"rojo",a:"end"}],["g",4,16,{k:5,c:"verde"}],["p",4,16,"(4, 16)",{k:5,c:"verde",d:"se"}]]},
  p:["Perímetro: cuatro lados. Área: lado por lado.$$P = 4x$$$$A = x^2$$","Completo la tabla."+T([["Lado, "+X,0,1,2,3,4,5],["Perímetro",0,4,8,12,16,20],["Área",0,1,4,9,16,25]]),"El perímetro sube siempre 4: es una <b>recta</b>.","El área sube 1, 3, 5, 7 y 9: es una <b>curva</b>, media parábola, porque un lado no puede ser negativo.","Coinciden donde se cortan: en un cuadrado de <b>4 cm de lado</b> los dos números son 16. (También en 0, pero ahí no hay cuadrado)."]},
 {t:"Cortes con los ejes", en:"Halla los cortes con los ejes de $y = x^2 - 9$.", p:["Eje Y, $x = 0$: corta en $(0, -9)$.","Eje X, $y = 0$:$$x^2 - 9 = 0$$$$x^2 = 9$$Hay dos números que al cuadrado dan 9: 3 y $-3$. Corta en $(3, 0)$ y $(-3, 0)$."], g:E([P(0,-9,"(0, −9)",1,"se"),P(3,0,"(3, 0)",2,"se"),P(-3,0,"(−3, 0)",2,"so"),Q(1,0,-9,3.6,2)],[-6,6,1],[-10,4,2])},
 {t:"El balón", en:"Un balón sigue la trayectoria $y = 4x - x^2$, en metros. Haz la tabla y la gráfica. ¿Qué altura máxima alcanza? ¿A qué distancia cae?", g:{x:[0,5,1],y:[0,5,1],xl:"Distancia (m)",yl:"Altura (m)",e:[["p",0,0,"",{k:2}],["p",1,3,"",{k:2}],["p",2,4,"",{k:2}],["p",3,3,"",{k:2}],["p",4,0,"",{k:2}],["f",function(x){return 4*x-x*x;},0,4,{k:2}],["p",2,4,"máximo (2, 4)",{k:3,c:"rojo",d:"n"}],["p",4,0,"cae",{k:4,c:"verde"}]]},
  p:["Calculo para $x = 1$:$$y = 4 \\cdot 1 - 1^2 = 4 - 1 = 3$$","Completo la tabla y dibujo una curva suave."+T([[X,0,1,2,3,4],[Y,0,3,4,3,0]]),"El punto más alto es el vértice, $(2, 4)$: alcanza <b>4 m de altura</b>, a 2 m de donde sale.","Cae donde la altura vuelve a ser 0: a <b>4 m de distancia</b>."]}],
 detras:[[1,2,3],[4,5]]};
P0.clase = [
 ["¿Recta o parábola? Di cómo es:<ol><li>a) $y = 2 - x^2$</li><li>b) $y = 4x$</li><li>c) $y = x^2 - x$</li><li>d) $y = -3$</li></ol>", ["a) <b>Parábola</b> hacia abajo, ∩: $x^2$ lleva signo negativo.<br>b) <b>Recta</b> que sube y pasa por el origen.","c) <b>Parábola</b> hacia arriba, ∪.<br>d) <b>Recta</b> horizontal."]],
 ["Representa $y = x^2 + 1$ con $x$ de $-2$ a $2$ y di el vértice.", [T([[X,-2,-1,0,1,2],[Y,5,2,1,2,5]]),"El punto más bajo es el vértice, $(0, 1)$."], E([P(-2,5,"",1),P(-1,2,"",1),P(0,1,"",1),P(1,2,"",1),P(2,5,"",1),Q(1,0,1,2.2,1),P(0,1,"vértice",2,"se","rojo")],[-4,4,1],[-2,6,1])],
 ["Representa $y = -x^2 + 4$. Di el vértice y los cortes con el eje X.", [T([[X,-3,-2,-1,0,1,2,3],[Y,-5,0,3,4,3,0,-5]]),"Vértice $(0, 4)$: es el máximo.","Corta al eje X en $(-2, 0)$ y $(2, 0)$."], E([Q(-1,0,4,3,1),P(-3,-5,"",1),P(-1,3,"",1),P(1,3,"",1),P(3,-5,"",1),P(0,4,"vértice",2,"ne","rojo"),P(-2,0,"",3,"","verde"),P(2,0,"",3,"","verde")],[-5,5,1],[-6,5,1])],
 ["¿Qué tabla es de una recta y cuál de una parábola?"+T([["A: "+X,0,1,2,3,4],[Y,3,5,7,9,11]])+T([["B: "+X,-2,-1,0,1,2],[Y,5,2,1,2,5]]), ["A: aumenta siempre 2. Es una <b>recta</b>.","B: baja y sube, y los valores se repiten a los dos lados. Es una <b>parábola</b> de vértice $(0, 1)$."]],
 ["Una parábola tiene el vértice en $(2, -1)$ y pasa por $(0, 3)$. ¿Qué otro punto de altura 3 tiene?", ["El eje de simetría es la recta vertical $x = 2$.","$(0, 3)$ está 2 a la izquierda del eje. El otro está 2 a la derecha: <b>$(4, 3)$</b>."], E([P(2,-1,"(2, −1)",0,"se"),P(0,3,"(0, 3)",0,"no"),["v",2,{k:1,c:"verde"}],P(4,3,"(4, 3)",2,"e","rojo"),Q(1,-4,3,2.6,2)],[-3,7,1],[-3,5,1])],
 ["Se deja caer una piedra. Su altura es $h = 20 - 5t^2$ (metros y segundos). ¿Desde qué altura cae? ¿Cuándo llega al suelo?", ["Al principio, $t = 0$: cae desde <b>20 m</b>.",T([["$t$",0,1,2],["$h$",20,15,0]]),"La altura es 0 a los <b>2 segundos</b>."], C("Tiempo (s)",[0,3,.5],"Altura (m)",[0,25,5],[P(0,20,"",1),["f",function(x){return 20-5*x*x;},0,2,{k:2}],P(1,15,"",2),P(2,0,"(2, 0)",3,"ne","rojo")])],
 ["Un rectángulo tiene $x$ cm de base y 2 cm más de altura. Escribe la fórmula del área y haz una tabla de $x = 1$ a $x = 4$. ¿Es una recta?", ["Base $x$ y altura $x + 2$.$$y = x(x + 2) = x^2 + 2x$$",T([[X,1,2,3,4],[Y,3,8,15,24]]),"Aparece $x^2$ y aumenta 5, 7 y 9: es una <b>parábola</b>."]],
 ["Relaciona $a$, $b$ y $c$ con su fórmula:<ol><li>$y = x^2 - 3$</li><li>$y = -x^2 + 2$</li><li>$y = x + 1$</li></ol>", ["$b$ es la recta: $y = x + 1$.","$a$ se abre hacia arriba: $y = x^2 - 3$. $c$ se abre hacia abajo: $y = -x^2 + 2$."], E([Q(1,0,-3,2.8),RR(1,1,0,"verde"),Q(-1,0,2,2.6,0,"rojo"),["t",-3,3.4,"a",{}],["t",-4,-2.4,"b",{c:"verde"}],["t",2.4,-4.5,"c",{c:"rojo",a:"start"}]])]];
TEMA.apartados.unshift(P0);
})();
