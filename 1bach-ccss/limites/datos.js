/* 1.º Bach CCSS · Límites y continuidad */
(function(){
var R = String.raw, I = K.it;
function li(a, e){ return R`\lim\limits_{x \to ` + a + "} " + e; }
function TR(){ var a = [].slice.call(arguments); return R`f(x) = \left\{\begin{array}{ll}` + a.map(function(t){ return t[0] + R` & \text{si } ` + t[1]; }).join(R`\\`) + R`\end{array}\right.`; }
K.tema("1.º Bachillerato", "1bach-ccss.html", "Límites y continuidad", "Límites en un punto y en el infinito, indeterminaciones, asíntotas y continuidad.", [
{t:"Límite de una función", d:"A qué valor se acerca, en la gráfica y con la fórmula.",
 f:[
 ["Límite en un punto", R`<p>$${li("a","f(x) = L")}$: cuando $x$ se acerca a $a$, $f(x)$ se acerca a $L$. No importa lo que pase <b>en</b> $a$.</p><p><b>Límites laterales</b>: por la izquierda, $a^-$, y por la derecha, $a^+$.</p><div class='tc-reg'><p>El límite existe si los dos laterales son iguales.</p></div><p>En la gráfica, en $x = 1$:</p>$$${li("1^-","f(x) = 3")}$$$$${li("1^+","f(x) = 1")}$$<p>Son distintos: <b>no existe</b> el límite.</p>`, {x:[-3,5,1],y:[-1,5,1],e:[["r",1,2,{b:1}],["p",1,3,"",{h:1}],["r",.5,.5,{a:1,c:"rojo"}],["p",1,1,"",{c:"rojo"}]]}],
 ["Calcular límites", R`<p><b>En un punto</b>: sustituyo. Si sale un número, ese es.</p>$$${li("2","(x^2 + 3x) = 4 + 6 = 10")}$$<p><b>En el infinito</b>, en un polinomio manda el término de mayor grado.</p>$$${li("+\\infty","(-2x^3 + 5x) = -\\infty")}$$<p><b>Número entre 0</b>: es infinito. Hago los laterales para saber el signo.</p>$$${li("3^+",R`\dfrac{5}{x - 3} = \dfrac{5}{0^+} = +\infty`)}$$<p><b>Número entre infinito</b>: es 0.</p>`]],
 e:[
 ["En la gráfica", R`Halla los límites de la función en $x = -2$, en $x = 2$, y cuando $x \to +\infty$.`, [R`En $-2$: por la izquierda y por la derecha se acerca a 2.$$${li("-2","f(x) = 2")}$$El límite existe aunque en $x = -2$ haya un hueco.`, R`En 2, por la izquierda se va hacia arriba y por la derecha vale 1.$$${li("2^-","f(x) = +\\infty")}$$$$${li("2^+","f(x) = 1")}$$No existe.`, R`A la derecha es siempre 1.$$${li("+\\infty","f(x) = 1")}$$`], {x:[-6,6,1],y:[-1,6,1],e:[["v",2,{c:"gris"}],["f",x=>1+4/(2-x),-6,1.2],["p",-2,2,"",{h:1}],["r",0,1,{a:2,c:"rojo"}],["p",2,1,"",{c:"rojo"}]]}],
 ["Por sustitución", ...I("Calcula:", [["$" + li("-1","(x^3 - 4x + 2)") + "$","$-1 + 4 + 2 = 5$"],["$" + li("4",R`\dfrac{x + 2}{\sqrt{x}}`) + "$",R`$\dfrac{6}{2} = 3$`],["$" + li("+\\infty","(3x^2 - 100x)") + "$",R`Manda $3x^2$: $+\infty$`],["$" + li("-\\infty","(x^3 + x^2)") + "$",R`Manda $x^3$: $-\infty$`],["$" + li("+\\infty",R`\dfrac{8}{x^2}`) + "$","$0$"]])],
 ["Número entre cero", R`Calcula $${li("2",R`\dfrac{x + 1}{x - 2}`)}$.`, [R`Sale $\dfrac{3}{0}$: hago los laterales.`, R`Por la izquierda, por ejemplo $1,9$: abajo es negativo.$$${li("2^-",R`\dfrac{x + 1}{x - 2} = \dfrac{3}{0^-} = -\infty`)}$$`, R`Por la derecha, abajo es positivo.$$${li("2^+",R`\dfrac{x + 1}{x - 2} = \dfrac{3}{0^+} = +\infty`)}$$Son distintos: <b>no existe</b> el límite.`]]],
 o:[[1],[2,3]],
 c:[
 I("Calcula:", [["$" + li("0","(5x^2 - x + 7)") + "$","$7$"],["$" + li("3",R`\dfrac{x^2 - 1}{x + 1}`) + "$",R`$\dfrac{8}{4} = 2$`],["$" + li("-2","2^x") + "$",R`$2^{-2} = \dfrac{1}{4}$`]]),
 I("Calcula:", [["$" + li("+\\infty","(x^4 - 3x^5)") + "$",R`$-\infty$`],["$" + li("-\\infty","(2x^2 + 7x)") + "$",R`$+\infty$`],["$" + li("+\\infty",R`\dfrac{-6}{x}`) + "$","$0$"]]),
 I("Calcula:", [["$" + li("+\\infty","3^x") + "$",R`$+\infty$`],["$" + li("-\\infty","3^x") + "$","$0$"],["$" + li("+\\infty",R`\left(\dfrac{1}{2}\right)^x`) + "$","$0$"]]),
 [R`Calcula $${li("1",R`\dfrac{4}{(x - 1)^2}`)}$.`, [R`$\dfrac{4}{0}$. El cuadrado es positivo por los dos lados.$$${li("1",R`\dfrac{4}{(x - 1)^2} = \dfrac{4}{0^+} = +\infty`)}$$`]],
 [R`Calcula los límites laterales de $\;f(x) = \dfrac{x}{x + 3}\;$ en $x = -3$.`, [R`$$${li("-3^-",R`\dfrac{x}{x + 3} = \dfrac{-3}{0^-} = +\infty`)}$$`, R`$$${li("-3^+",R`\dfrac{x}{x + 3} = \dfrac{-3}{0^+} = -\infty`)}$$`]],
 [R`Calcula los límites laterales en $x = 2$ de $\;$` + "$" + TR(["x^2 - 1","x < 2"],["5 - x","x \\ge 2"]) + "$. ¿Existe el límite?", [R`$$${li("2^-","(x^2 - 1) = 3")}$$$$${li("2^+","(5 - x) = 3")}$$Son iguales: <b>existe y vale 3</b>.`]],
 [R`Halla $k$ para que exista el límite en $x = 1$ de $\;$` + "$" + TR(["3x + k","x < 1"],["x^2 - 4","x \\ge 1"]) + "$", [R`$$3 + k = 1 - 4$$$$k = -6$$`]],
 [R`El número de clientes de una web, en miles, a los $t$ meses es $N(t) = 20 - \dfrac{18}{t + 1}$. ¿Con cuántos empieza? ¿A cuántos se acerca con el tiempo?`, [R`$$N(0) = 20 - 18 = 2$$`, R`$$\lim\limits_{t \to +\infty} N(t) = 20 - 0 = 20$$Empieza con <b>2000</b> y se acerca a <b>20 000</b>.`]]]},
{t:"Indeterminaciones", d:"Cuando al sustituir no se sabe cuánto da.",
 f:[
 ["Cero entre cero", R`<p>Factorizo arriba y abajo y <b>simplifico</b>: el factor $x - a$ se va.</p><div class='tc-ej'>$$${li("2",R`\dfrac{x^2 - 4}{x^2 - 2x}`)} = \left[\dfrac{0}{0}\right]$$$$${li("2",R`\dfrac{(x + 2)(x - 2)}{x(x - 2)}`)} = ${li("2",R`\dfrac{x + 2}{x} = 2`)}$$</div><p>Si hay <b>raíces</b>, multiplico arriba y abajo por el conjugado.</p><p class='tc-ojo'>$\dfrac{0}{0}$ no es 0 ni 1 ni «no existe»: hay que seguir.</p>`],
 ["Infinito entre infinito", R`<p>Comparo los <b>grados</b> del numerador y del denominador.</p><ul><li>Mayor el de <b>arriba</b>: $\pm\infty$.</li><li>Mayor el de <b>abajo</b>: 0.</li><li><b>Iguales</b>: el cociente de los coeficientes principales.</li></ul><div class='tc-ej'>$$${li("+\\infty",R`\dfrac{6x^2 - x}{2x^2 + 5}`)} = \dfrac{6}{2} = 3$$</div><p><b>Infinito menos infinito</b>: opero las fracciones, o multiplico por el conjugado si hay raíces.</p>`]],
 e:[
 ["Cero entre cero", R`Calcula $${li("3",R`\dfrac{x^2 - 9}{x^2 - 5x + 6}`)}$.`, [R`Al sustituir, $\left[\dfrac{0}{0}\right]$. Factorizo.$$${li("3",R`\dfrac{(x + 3)(x - 3)}{(x - 2)(x - 3)}`)}$$`, R`Simplifico y sustituyo.$$${li("3",R`\dfrac{x + 3}{x - 2}`)} = \dfrac{6}{1} = 6$$`]],
 ["Con raíces", R`Calcula $${li("4",R`\dfrac{\sqrt{x} - 2}{x - 4}`)}$.`, [R`$\left[\dfrac{0}{0}\right]$. Multiplico por el conjugado.$$${li("4",R`\dfrac{(\sqrt{x} - 2)(\sqrt{x} + 2)}{(x - 4)(\sqrt{x} + 2)}`)}$$`, R`$$${li("4",R`\dfrac{x - 4}{(x - 4)(\sqrt{x} + 2)}`)} = ${li("4",R`\dfrac{1}{\sqrt{x} + 2}`)} = \dfrac{1}{4}$$`]],
 ["En el infinito", ...I("Calcula:", [["$" + li("+\\infty",R`\dfrac{4x^3 - x}{1 - 2x^3}`) + "$",R`Mismo grado: $\dfrac{4}{-2} = -2$`],["$" + li("+\\infty",R`\dfrac{5x + 1}{x^2 + 3}`) + "$","Mayor el grado de abajo: $0$"],["$" + li("-\\infty",R`\dfrac{x^3 + 2}{x^2 - 1}`) + "$",R`Mayor el de arriba. Se comporta como $x$: $-\infty$`]])],
 ["Infinito menos infinito", R`Calcula $${li("+\\infty",R`\left(\dfrac{x^2}{x + 1} - x\right)`)}$.`, [R`Opero.$$\dfrac{x^2 - x(x + 1)}{x + 1} = \dfrac{-x}{x + 1}$$`, R`Mismo grado.$$${li("+\\infty",R`\dfrac{-x}{x + 1}`)} = -1$$`]]],
 o:[[1,2],[3,4]],
 c:[
 [R`Calcula $${li("5",R`\dfrac{x^2 - 25}{x - 5}`)}$.`, [R`$$${li("5",R`\dfrac{(x + 5)(x - 5)}{x - 5}`)} = ${li("5","(x + 5)")} = 10$$`]],
 [R`Calcula $${li("0",R`\dfrac{x^3 - 2x^2}{x^2 + 4x}`)}$.`, [R`$$${li("0",R`\dfrac{x^2(x - 2)}{x(x + 4)}`)} = ${li("0",R`\dfrac{x(x - 2)}{x + 4}`)} = \dfrac{0}{4} = 0$$`]],
 [R`Calcula $${li("-1",R`\dfrac{x^2 + 3x + 2}{x^2 - 1}`)}$.`, [R`$$${li("-1",R`\dfrac{(x + 1)(x + 2)}{(x + 1)(x - 1)}`)} = ${li("-1",R`\dfrac{x + 2}{x - 1}`)} = -\dfrac{1}{2}$$`]],
 [R`Calcula $${li("2",R`\dfrac{x^3 - 3x - 2}{x - 2}`)}$.`, ["Ruffini con 2." + ALG.ruffini([1,0,-3,-2],2), R`$$${li("2","(x^2 + 2x + 1)")} = 9$$`]],
 I("Calcula:", [["$" + li("+\\infty",R`\dfrac{3x - 7}{6x + 1}`) + "$",R`$\dfrac{3}{6} = \dfrac{1}{2}$`],["$" + li("+\\infty",R`\dfrac{x^2 + 1}{x^4}`) + "$","$0$"],["$" + li("+\\infty",R`\dfrac{2x^2}{1 - x}`) + "$",R`$-\infty$`]]),
 [R`Calcula $${li("1",R`\dfrac{x - 1}{\sqrt{x + 3} - 2}`)}$.`, [R`Conjugado: $\sqrt{x + 3} + 2$.$$${li("1",R`\dfrac{(x - 1)(\sqrt{x + 3} + 2)}{x + 3 - 4}`)} = ${li("1",R`(\sqrt{x + 3} + 2)`)} = 4$$`]],
 [R`Calcula $\lim\limits_{x \to +\infty} (\sqrt{x^2 + 10x} - x)$.`, [R`Sale $[\infty - \infty]$. Por el conjugado:$$\lim\limits_{x \to +\infty} \dfrac{x^2 + 10x - x^2}{\sqrt{x^2 + 10x} + x}$$`, R`$$\lim\limits_{x \to +\infty} \dfrac{10x}{\sqrt{x^2 + 10x} + x} = \dfrac{10}{1 + 1} = 5$$`]],
 [R`El coste medio de fabricar $x$ unidades es $C(x) = \dfrac{3x^2 + 500}{x^2 + 20}$ euros. ¿A cuánto se acerca si se fabrican muchísimas?`, [R`Mismo grado.$$${li("+\\infty",R`\dfrac{3x^2 + 500}{x^2 + 20}`)} = 3$$Se acerca a <b>3 €</b> por unidad.`]]]},
{t:"Asíntotas", d:"Las rectas a las que se acerca la gráfica.",
 f:[
 ["Verticales y horizontales", R`<p><b>Vertical</b>, $x = a$: el límite en $a$ es infinito.</p><div class='tc-reg'>$$${li("a",R`f(x) = \pm\infty`)}$$</div><p>Busco los valores que anulan el denominador, y compruebo el límite en cada uno.</p><p><b>Horizontal</b>, $y = b$: el límite en el infinito es un número.</p><div class='tc-reg'>$$${li("\\pm\\infty","f(x) = b")}$$</div><p class='tc-ojo'>Si arriba y abajo se anulan a la vez, puede ser un hueco y no una asíntota.</p>`, {x:[-5,7,1],y:[-5,7,1],e:[["v",1,{c:"rojo"}],["h",2,{c:"rojo"}],["f",x=>(2*x+1)/(x-1),-5,.57],["f",x=>(2*x+1)/(x-1),1.6,7],["t",1.2,-4.4,"x = 1",{c:"rojo",a:"start"}],["t",-4,2.5,"y = 2",{c:"rojo"}]]}]],
 e:[
 ["Las dos", R`Halla las asíntotas de $f(x) = \dfrac{3x - 1}{x + 2}$ y estudia cómo se acerca a la vertical.`, [R`Vertical: $x = -2$ anula el denominador.$$${li("-2^-",R`\dfrac{3x - 1}{x + 2} = \dfrac{-7}{0^-} = +\infty`)}$$$$${li("-2^+",R`\dfrac{3x - 1}{x + 2} = \dfrac{-7}{0^+} = -\infty`)}$$Asíntota vertical <b>$x = -2$</b>.`, R`Horizontal:$$${li("\\pm\\infty",R`\dfrac{3x - 1}{x + 2}`)} = 3$$Asíntota horizontal <b>$y = 3$</b>.`], {x:[-9,6,1],y:[-6,11,1],e:[["v",-2,{k:1,c:"rojo"}],["h",3,{k:2,c:"rojo"}],["f",x=>(3*x-1)/(x+2),-9,-2.8,{k:2}],["f",x=>(3*x-1)/(x+2),-1.25,6,{k:2}]]}],
 ["Un hueco", R`Halla las asíntotas de $f(x) = \dfrac{x^2 - x}{x^2 - 1}$.`, [R`El denominador se anula en 1 y en −1. En $x = 1$:$$${li("1",R`\dfrac{x(x - 1)}{(x + 1)(x - 1)}`)} = \dfrac{1}{2}$$Es un hueco, <b>no hay asíntota</b>.`, R`En $x = -1$ el numerador vale 2: el límite es infinito. Asíntota vertical <b>$x = -1$</b>.`, R`$$${li("\\pm\\infty",R`\dfrac{x^2 - x}{x^2 - 1}`)} = 1$$Asíntota horizontal <b>$y = 1$</b>.`]]],
 o:[[1,2]],
 c:[
 I("Halla las asíntotas:", [[R`$f(x) = \dfrac{5}{x - 7}$`,"$x = 7$ e $y = 0$"],[R`$f(x) = \dfrac{2x}{x + 4}$`,"$x = -4$ e $y = 2$"]]),
 [R`Halla las asíntotas de $f(x) = \dfrac{x + 1}{x^2 - 9}$.`, [R`Verticales: $x = 3$ y $x = -3$; el numerador no se anula ahí.`, R`$$${li("\\pm\\infty",R`\dfrac{x + 1}{x^2 - 9}`)} = 0$$Horizontal: $y = 0$.`]],
 [R`Halla las asíntotas de $f(x) = \dfrac{x^2}{x^2 + 1}$.`, [R`$x^2 + 1$ no se anula: no hay verticales.`, R`$$${li("\\pm\\infty",R`\dfrac{x^2}{x^2 + 1}`)} = 1$$Horizontal: $y = 1$.`]],
 [R`¿Tiene asíntotas $f(x) = \dfrac{x^2 - 4}{x - 2}$?`, [R`$$\dfrac{(x + 2)(x - 2)}{x - 2} = x + 2$$Es una recta con un hueco en $(2, 4)$: <b>no tiene</b>.`]],
 [R`Halla la asíntota de $f(x) = 2^x + 5$ y la de $g(x) = \ln (x - 1)$.`, [R`$$${li("-\\infty","(2^x + 5)")} = 5$$Horizontal: $y = 5$.`, R`$$\lim\limits_{x \to 1^+} \ln (x - 1) = -\infty$$Vertical: $x = 1$.`]],
 ["Escribe las asíntotas de la función de la gráfica.", ["Vertical: <b>$x = -1$</b>. Horizontal: <b>$y = -2$</b>."], {x:[-7,5,1],y:[-7,4,1],e:[["f",x=>3/(x+1)-2,-7,-1.6],["f",x=>3/(x+1)-2,-.5,5]]}],
 [R`Halla $a$ para que $f(x) = \dfrac{ax + 3}{2x - 1}$ tenga la asíntota horizontal $y = 4$.`, [R`$$\dfrac{a}{2} = 4$$$$a = 8$$`]],
 [R`Un virus infecta a $f(t) = \dfrac{900t}{t + 5}$ personas a los $t$ días. ¿Cuál es la asíntota horizontal y qué quiere decir? ¿La curva va por encima o por debajo?`, [R`$$\lim\limits_{t \to +\infty} \dfrac{900t}{t + 5} = 900$$$y = 900$: con el tiempo, el número de infectados se acerca a <b>900</b>, sin llegar.`, R`$$f(t) - 900 = \dfrac{-4500}{t + 5} \to 0^-$$Va por <b>debajo</b>.`]]]},
{t:"Continuidad", d:"Cuándo la gráfica no se corta, y los tipos de discontinuidad.",
 f:[
 ["Las tres condiciones", R`<p>$f$ es <b>continua en $x = a$</b> si:</p><ol class='tc-pasosf'><li>Existe $f(a)$.</li><li>Existe $${li("a","f(x)")}$: los dos laterales son iguales.</li><li>Son iguales.</li></ol><div class='tc-reg'>$$${li("a","f(x) = f(a)")}$$</div><p>Las funciones elementales son continuas en su dominio. En las de <b>trozos</b> hay que mirar cada trozo y los puntos donde cambia.</p>`],
 ["Tipos de discontinuidad", R`<ul><li><b>Evitable</b>: existe el límite, pero no coincide con $f(a)$ o no existe $f(a)$. Es un hueco.</li><li><b>De salto finito</b>: los laterales son dos números distintos.</li><li><b>De salto infinito</b>: algún lateral es infinito.</li></ul>`, [{x:[-2,4,1],y:[-1,4,1],chica:1,pie:"Evitable",e:[["r",.5,1.5],["p",1,2,"",{h:1}]]},{x:[-2,4,1],y:[-1,4,1],chica:1,pie:"Salto finito",e:[["r",.5,.5,{b:1}],["p",1,1,""],["r",-.5,3.5,{a:1}],["p",1,3,"",{h:1}]]},{x:[-2,4,1],y:[-1,4,1],chica:1,pie:"Salto infinito",e:[["v",1,{c:"rojo"}],["f",x=>1/((x-1)*(x-1))+.3,-2,.48],["f",x=>1/((x-1)*(x-1))+.3,1.52,4]]}]]],
 e:[
 ["Una función a trozos", R`Estudia la continuidad de $\;$` + "$" + TR(["x^2 + 1","x < 1"],["3x - 1","1 \\le x < 3"],["5","x \\ge 3"]) + "$", ["Cada trozo es un polinomio, continuo en su zona. Miro $x = 1$ y $x = 3$.", R`En $x = 1$:$$${li("1^-","(x^2 + 1) = 2")}$$$$${li("1^+","(3x - 1) = 2")}$$$$f(1) = 2$$<b>Continua</b>.`, R`En $x = 3$:$$${li("3^-","(3x - 1) = 8")}$$$$${li("3^+","5 = 5")}$$Discontinua, de <b>salto finito</b>.`, R`Es continua en $\mathbb{R} - \{3\}$.`], {x:[-3,6,1],y:[-1,9,1],e:[["f",x=>x*x+1,-2.8,1,{k:4}],["r",3,-1,{a:1,b:3,k:4,c:"rojo"}],["p",3,8,"",{k:4,h:1,c:"rojo"}],["r",0,5,{a:3,k:4,c:"verde"}],["p",3,5,"",{k:4,c:"verde"}]]}],
 ["Racional", R`Estudia la continuidad de $f(x) = \dfrac{x - 2}{x^2 - 4}$.`, [R`No está definida en 2 ni en −2. En lo demás, continua.`, R`En $x = 2$:$$${li("2",R`\dfrac{x - 2}{(x - 2)(x + 2)}`)} = \dfrac{1}{4}$$Existe el límite: <b>evitable</b>.`, R`En $x = -2$, el límite es infinito: <b>salto infinito</b>.`]],
 ["Con un parámetro", R`Halla $a$ para que sea continua $\;$` + "$" + TR(["ax + 1","x \\le 2"],["x^2 - 5","x > 2"]) + "$", [R`Fuera de $x = 2$ es continua. En $x = 2$, los laterales tienen que ser iguales.$$2a + 1 = 4 - 5$$`, R`$$2a = -2$$$$a = -1$$`]]],
 o:[[1,3],[2]],
 c:[
 ["¿Dónde es discontinua? Di el tipo.", ["En $x = -1$, <b>evitable</b>: hay un hueco. En $x = 2$, de <b>salto finito</b>."], {x:[-4,6,1],y:[-2,5,1],e:[["r",1,2,{b:2}],["p",-1,1,"",{h:1}],["p",2,4,""],["r",0,-1,{a:2}],["p",2,-1,"",{h:1}]]}],
 [R`¿Es continua en $x = 0$ la función $\;$` + "$" + TR(["2 - x","x \\le 0"],["x^2 + 2","x > 0"]) + "$?", [R`$$${li("0^-","(2 - x) = 2")}$$$$${li("0^+","(x^2 + 2) = 2")}$$$$f(0) = 2$$<b>Sí</b>.`]],
 [R`Estudia la continuidad de $f(x) = \dfrac{x^2 - 3x}{x}$.`, [R`No está definida en $x = 0$.$$${li("0",R`\dfrac{x(x - 3)}{x}`)} = -3$$Discontinuidad <b>evitable</b> en $x = 0$.`]],
 [R`Halla $k$ para que sea continua en $x = 3$ $\;$` + "$" + TR(["x^2 - k","x < 3"],["2x + 1","x \\ge 3"]) + "$", [R`$$9 - k = 7$$$$k = 2$$`]],
 [R`Halla $a$ y $b$ para que sea continua $\;$` + "$" + TR(["x + a","x < 0"],["x^2 + 3","0 \\le x \\le 1"],["bx","x > 1"]) + "$", [R`En $x = 0$:$$a = 3$$`, R`En $x = 1$:$$1 + 3 = b$$$$b = 4$$`]],
 [R`Estudia la continuidad de $f(x) = |x - 5|$.`, [R`$x - 5$ a la derecha y $5 - x$ a la izquierda. En $x = 5$ los dos valen 0: es <b>continua en $\mathbb{R}$</b>.`]],
 [R`¿Qué valor hay que darle a $f(2)$ para que $f(x) = \dfrac{x^2 + x - 6}{x - 2}$ sea continua?`, [R`$$${li("2",R`\dfrac{(x - 2)(x + 3)}{x - 2}`)} = 5$$Hay que definir $f(2) = 5$.`]],
 ["Una imprenta cobra 0,10 € por copia hasta 100 copias y 0,07 € por copia, todas, si son más de 100. ¿Es continua la función del precio? ¿Qué ocurre entre 90 y 110 copias?", [R`$$${TR(["0,1x","0 \\le x \\le 100"],["0,07x","x > 100"])}$$`, R`En 100 pasa de 10 € a 7 €: <b>salto finito</b>. Cuestan 9 € 90 copias y 7,70 € 110: sale más barato pedir <b>algo más de 100</b>.`]]]}
]);
})();
window.TEMA.num = 7;
