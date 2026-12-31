/* Laboratorio: «Parecidos, pero distintos». Cuatro enunciados que se parecen y lo que se escribe primero en cada uno.
   PARES[curso] = [{e: qué se pregunta, L: [[enunciado, lo que se escribe, pista si se falla] × 4]}] */
(function(){
"use strict";
var L = LABO, S = String.raw;
var CUADRADOS = {e: "Desarrolla.", L: [
  [S`$(x + 3)^2$`, S`$x^2 + 6x + 9$`, "Es el cuadrado de una suma. El término del medio es el doble del primero por el segundo."],
  [S`$(x - 3)^2$`, S`$x^2 - 6x + 9$`, "Es el cuadrado de una diferencia. Solo cambia el signo del término del medio."],
  [S`$(x + 3)(x - 3)$`, S`$x^2 - 9$`, "Es suma por diferencia: los términos del medio se van."],
  [S`$3(x + 3)$`, S`$3x + 9$`, "Aquí no hay ningún cuadrado. El 3 multiplica a los dos sumandos."]]};
var METODO = {e: "¿Qué haces primero en cada sistema?", L: [
  [S`$\begin{cases} x = 2y - 1 \\ 3x + y = 11 \end{cases}$`, S`Cambio $x$ por $2y - 1$ en la otra`, "Mira si hay alguna incógnita ya despejada."],
  [S`$\begin{cases} y = 2x + 1 \\ y = 5x - 2 \end{cases}$`, S`Igualo: $2x + 1 = 5x - 2$`, "La $y$ está despejada en las dos ecuaciones."],
  [S`$\begin{cases} x + 2y = 7 \\ 3x - 2y = 5 \end{cases}$`, S`Sumo las dos ecuaciones`, "Mira los coeficientes de la $y$: son opuestos."],
  [S`$\begin{cases} x + 2y = 7 \\ x + 5y = 13 \end{cases}$`, S`Resto las dos ecuaciones`, "Mira los coeficientes de la $x$: son iguales."]]};
var GRADO2 = {e: "¿Qué haces en cada ecuación?", L: [
  [S`$x^2 - 9 = 0$`, S`Despejo $x^2$ y hago la raíz: $x = \pm 3$`, "No hay término con $x$: se despeja $x^2$."],
  [S`$x^2 - 9x = 0$`, S`Saco factor común: $x(x - 9) = 0$`, "Los dos términos tienen $x$."],
  [S`$x^2 - 9x + 8 = 0$`, S`Aplico la fórmula`, "Están los tres términos: es completa."],
  [S`$x^2 + 9 = 0$`, S`No tiene solución`, "Despeja $x^2$ y mira el signo del número que queda."]]};
var EDADES = {e: "Ana tiene $x$ años. ¿Qué ecuación planteas?", L: [
  ["Leo tiene 4 años más que Ana. Entre los dos suman 20.", S`$x + (x + 4) = 20$`, "Cuatro años más se escribe $x + 4$."],
  ["Leo tiene el cuádruple de años que Ana. Entre los dos suman 20.", S`$x + 4x = 20$`, "El cuádruple es multiplicar por 4."],
  ["Leo tiene 4 años menos que Ana. Entre los dos suman 20.", S`$x + (x - 4) = 20$`, "Cuatro años menos se escribe $x - 4$."],
  ["Dentro de 4 años, Ana tendrá 20.", S`$x + 4 = 20$`, "Aquí solo se habla de Ana."]]};
var PARES = {
"2eso": [
  {e: "¿Qué haces en los dos miembros para despejar $x$?", L: [
    [S`$x + 3 = 12$`, "Resto 3", "El 3 está sumando."], [S`$3x = 12$`, "Divido entre 3", "El 3 está multiplicando."],
    [S`$\dfrac{x}{3} = 12$`, "Multiplico por 3", "El 3 está dividiendo."], [S`$x - 3 = 12$`, "Sumo 3", "El 3 está restando."]]},
  {e: "Pasa cada frase a lenguaje algebraico.", L: [
    ["El doble de un número, más 3", S`$2x + 3$`, "Primero se hace el doble y después se suma 3."], ["El doble de la suma de un número y 3", S`$2(x + 3)$`, "El doble es de toda la suma."],
    ["Un número más el doble de 3", S`$x + 2 \cdot 3$`, "El doble es solo del 3."], ["La mitad de un número, más 3", S`$\dfrac{x}{2} + 3$`, "La mitad es dividir entre 2."]]},
  {e: "Calcula.", L: [
    [S`$2x + 3x$`, S`$5x$`, "Es una suma de monomios semejantes: la parte literal no cambia."], [S`$2x \cdot 3x$`, S`$6x^2$`, "Es un producto: se multiplican los coeficientes y también las letras."],
    [S`$2x + 3$`, "No se puede juntar", "Un término tiene $x$ y el otro no: no son semejantes."], [S`$(2x)^3$`, S`$8x^3$`, "El exponente afecta al 2 y a la $x$."]]},
  CUADRADOS, EDADES, GRADO2, METODO],
"3eso": [CUADRADOS,
  {e: "Factoriza.", L: [
    [S`$x^2 - 16$`, S`$(x + 4)(x - 4)$`, "Es una diferencia de cuadrados."], [S`$x^2 - 16x$`, S`$x(x - 16)$`, "Los dos términos tienen $x$: se saca factor común."],
    [S`$x^2 - 8x + 16$`, S`$(x - 4)^2$`, "Es un cuadrado perfecto: $8x$ es el doble de $x$ por 4."], [S`$x^2 + 6x - 16$`, S`$(x + 8)(x - 2)$`, "No es una identidad notable. Busca las raíces con la ecuación de segundo grado."]]},
  {e: "Simplifica, si se puede.", L: [
    [S`$\dfrac{x^2 - 9}{x - 3}$`, S`$x + 3$`, "Arriba hay una diferencia de cuadrados."], [S`$\dfrac{x^2 + 9}{x + 3}$`, "No se puede simplificar", "$x^2 + 9$ no se puede factorizar."],
    [S`$\dfrac{x^2 + 3x}{x + 3}$`, S`$x$`, "Arriba se saca factor común la $x$."], [S`$\dfrac{3x + 9}{x + 3}$`, S`$3$`, "Arriba se saca factor común el 3."]]},
  GRADO2, METODO,
  {e: "La base de un rectángulo mide 2 cm más que la altura, que es $x$. ¿Qué ecuación planteas?", L: [
    ["El perímetro mide 24 cm.", S`$2x + 2(x + 2) = 24$`, "El perímetro es la suma de los cuatro lados."], ["El área es de 24 cm².", S`$x(x + 2) = 24$`, "El área es la base por la altura."],
    ["La diagonal mide 10 cm.", S`$x^2 + (x + 2)^2 = 10^2$`, "La diagonal es la hipotenusa: teorema de Pitágoras."], ["La base mide 24 cm.", S`$x + 2 = 24$`, "Solo te dan la base."]]},
  EDADES],
"2bach-ccss": [
  {e: S`$f(x) = x^3 + ax^2 + bx + 1$. ¿Qué ecuación sale de cada dato?`, L: [
    [S`Pasa por el punto $(2, 3)$.`, S`$f(2) = 3$`, "En un punto de la gráfica, la $y$ es el valor de $f$."], [S`Tiene un extremo relativo en $x = 2$.`, S`$f'(2) = 0$`, "En un extremo relativo la tangente es horizontal."],
    [S`Tiene un punto de inflexión en $x = 2$.`, S`$f''(2) = 0$`, "El punto de inflexión se busca con la segunda derivada."], [S`La recta tangente en $x = 2$ es paralela a $y = 3x - 1$.`, S`$f'(2) = 3$`, "Las rectas paralelas tienen la misma pendiente, y la de la tangente es la derivada."]]},
  {e: S`$f(x) = x^2 - 4x$. ¿Qué resuelves?`, L: [
    ["¿En qué puntos corta al eje OX?", S`$f(x) = 0$`, "En el eje OX la $y$ vale 0."], ["¿Dónde tiene el extremo relativo?", S`$f'(x) = 0$`, "En un extremo relativo la tangente es horizontal."],
    ["¿En qué puntos la función vale 5?", S`$f(x) = 5$`, "Te dan el valor de la función."], ["¿En qué punto la recta tangente tiene pendiente 5?", S`$f'(x) = 5$`, "La pendiente de la recta tangente es la derivada."]]},
  {e: S`$B(x)$ es el beneficio, en euros, al vender $x$ unidades. ¿Qué resuelves?`, L: [
    ["¿Cuándo no hay ni ganancias ni pérdidas?", S`$B(x) = 0$`, "Ni ganancias ni pérdidas: el beneficio es nulo."], ["¿Cuándo hay pérdidas?", S`$B(x) < 0$`, "Con pérdidas, el beneficio es negativo."],
    ["¿Cuándo aumenta el beneficio?", S`$B'(x) > 0$`, "Aumentar es crecer: lo dice el signo de la derivada."], ["¿Qué ventas pueden dar el beneficio máximo?", S`$B'(x) = 0$`, "Los candidatos a máximo se buscan con la derivada."]]},
  {e: "¿Qué haces en cada límite después de sustituir?", L: [
    [S`$\displaystyle\lim_{x \to 2} \dfrac{x^2 - 4}{x - 2}$`, S`$\left[\dfrac{0}{0}, \text{IND}\right]$: factorizo o aplico L'Hôpital`, "Sustituye arriba y abajo: ¿qué sale en cada sitio?"], [S`$\displaystyle\lim_{x \to 2} \dfrac{x^2 + 4}{x - 2}$`, S`$\left[\dfrac{8}{0}\right]$: hago los límites laterales`, "Sustituye arriba y abajo: arriba no sale 0."],
    [S`$\displaystyle\lim_{x \to +\infty} \dfrac{x^2 - 4}{x - 2}$`, S`$\left[\dfrac{\infty}{\infty}, \text{IND}\right]$: comparo los grados`, "Aquí la $x$ tiende a infinito."], [S`$\displaystyle\lim_{x \to 3} \dfrac{x^2 - 4}{x - 2}$`, S`$\dfrac{5}{1} = 5$: ya está`, "Sustituye arriba y abajo: el denominador no se anula."]]},
  {e: S`$f(x) = \begin{cases} x^2 + a & \text{si } x \le 1 \\ bx & \text{si } x > 1 \end{cases}$ ¿Qué ecuación sale de cada dato?`, L: [
    [S`Es continua en $x = 1$.`, S`$1 + a = b$`, "Los límites laterales en 1 tienen que ser iguales."], [S`Es continua en $x = 1$ y, además, derivable. Escribe la segunda ecuación.`, S`$2 = b$`, "Se igualan las derivadas laterales en 1."],
    [S`Pasa por el punto $(0, 3)$.`, S`$a = 3$`, "Mira en qué trozo está $x = 0$."], [S`Pasa por el punto $(2, 8)$.`, S`$2b = 8$`, "Mira en qué trozo está $x = 2$."]]},
  {e: "Deriva.", L: [
    [S`$f(x) = x \cdot e^x$`, S`$f'(x) = 1 \cdot e^x + x \cdot e^x$`, "Es un producto."], [S`$f(x) = e^{x^2}$`, S`$f'(x) = 2x \cdot e^{x^2}$`, "Es una exponencial: se multiplica por la derivada del exponente."],
    [S`$f(x) = x^2 + e^x$`, S`$f'(x) = 2x + e^x$`, "Es una suma: se deriva cada sumando."], [S`$f(x) = \dfrac{e^x}{x}$`, S`$f'(x) = \dfrac{e^x \cdot x - e^x \cdot 1}{x^2}$`, "Es un cociente."]]},
  {e: S`Halla las asíntotas verticales y horizontales.`, L: [
    [S`$f(x) = \dfrac{x + 1}{x - 2}$`, S`A.V.: $x = 2$. A.H.: $y = 1$`, "Mira qué anula el denominador y compara los grados."], [S`$f(x) = \dfrac{x^2 + 1}{x - 2}$`, S`A.V.: $x = 2$. $\nexists$ A.H.`, "El numerador tiene más grado que el denominador."],
    [S`$f(x) = \dfrac{x^2 - 4}{x - 2}$`, S`$\nexists$ A.V. $\nexists$ A.H.`, "En $x = 2$ se anulan los dos: simplifica antes de decidir."], [S`$f(x) = \dfrac{3}{x^2 + 1}$`, S`$\nexists$ A.V. A.H.: $y = 0$`, "$x^2 + 1$ no se anula nunca."]]},
  {e: S`Halla la recta tangente a $f(x) = x^2 - 2x$. ¿Qué escribes con cada dato?`, L: [
    [S`En el punto de abscisa 3.`, S`$a = 3$`, "La abscisa es la $x$ del punto."], [S`En el punto de ordenada 3 con $x > 0$.`, S`$f(a) = 3$`, "La ordenada es la $y$ del punto."],
    [S`Paralela a la recta $y = 4x + 1$.`, S`$f'(a) = 4$`, "Las rectas paralelas tienen la misma pendiente."], ["Horizontal.", S`$f'(a) = 0$`, "Una recta horizontal tiene pendiente 0."]]},
  {e: S`$f(x) = x^2 - 4x + 3$ corta al eje OX en $x = 1$ y en $x = 3$. ¿Qué calculas?`, L: [
    [S`La integral de $f$ entre 0 y 3.`, S`$\displaystyle\int_0^3 f(x)\,dx$`, "Piden la integral, no el área: no hay que partir."], [S`El área entre $f$ y el eje OX, de $x = 0$ a $x = 3$.`, S`$\left|\displaystyle\int_0^1 f(x)\,dx\right| + \left|\int_1^3 f(x)\,dx\right|$`, "Piden un área y $f$ cambia de signo en $x = 1$."],
    [S`El área del recinto que encierran $f$ y el eje OX.`, S`$\left|\displaystyle\int_1^3 f(x)\,dx\right|$`, "El recinto está entre los dos cortes con el eje."], [S`La primitiva de $f$ que pasa por $(0, 2)$.`, S`$F(x) = \displaystyle\int f(x)\,dx$, con $F(0) = 2$`, "Una primitiva es una integral indefinida, y el punto sirve para hallar $C$."]]}]};
L.parecidos = PARES;
L.pon("parecidos", {t: "Parecidos, pero distintos", g: "juego", d: "Los cuatro enunciados se parecen, pero no se hacen igual. Toca un enunciado y después lo que le corresponde.", f: function(m, dib, c){
  m.parentNode.style.display = "block"; m.className = "lb-pa"; var cola = [], q, ya, elegido, limpio, tot = 0, bien = 0, E = L.el("p", "lb-pe"), A = L.el("ol"), O = L.el("div", "lb-po"), R; m.append(E, A, O); R = L.resul(m); L.botones(m, [["Otros cuatro", nueva, 1]]);
  function nueva(){ var otro = q; if(!cola.length){ cola = L.baraja(PARES[c]); if(cola[0] === otro) cola.push(cola.shift()); } q = cola.shift(); ya = [0, 0, 0, 0]; elegido = 0; limpio = true; E.innerHTML = L.tx(q.e); A.innerHTML = O.innerHTML = "";
    var en = L.baraja(q.L);
    en.forEach(function(z, i){ var li = L.el("li"), b = L.el("button", "", "<b>" + "abcd"[i] + ")</b><span>" + z[0] + "</span>"); b.type = "button"; b.onclick = function(){ if(!ya[i]){ elegido = i; marca(); } }; li.append(b); A.append(li); });
    L.baraja([0, 1, 2, 3]).forEach(function(k){ var b = L.el("button", "", en[k][1]); b.type = "button"; b.onclick = function(){ responde(b, k, en); }; O.append(b); }); marca(); R(tot ? cuenta() : ""); }
  function cuenta(){ return "<p>" + bien + " de " + tot + " sin fallos.</p>"; }
  function marca(){ [].forEach.call(A.children, function(li, i){ var b = li.firstChild; b.setAttribute("aria-pressed", !ya[i] && i === elegido); b.disabled = !!ya[i]; }); }
  function responde(b, k, en){ if(k !== elegido){ limpio = false; b.className = "mal"; setTimeout(function(){ b.className = ""; }, 700); R("<p class=ro>" + en[elegido][2] + "</p>"); return; }
    ya[k] = 1; b.remove(); A.children[k].append(L.el("p", "ve", en[k][1])); elegido = ya.indexOf(0); marca(); if(elegido > -1){ R(""); return; }
    tot++; if(limpio) bien++; R("<p class=ve>Los cuatro están.</p>" + cuenta()); }
  nueva(); }});
})();
