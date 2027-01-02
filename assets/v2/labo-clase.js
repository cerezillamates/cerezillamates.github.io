/* Laboratorio, para toda la clase: «¿Puede ser?» (resultados imposibles que se ven sin repetir la cuenta), «Termínalo tú» (el mismo ejercicio con otros números y cada vez menos pasos escritos) y «Sin pregunta» (datos, y todo lo que se puede calcular con ellos).
   Se carga después de labo-corrige.js, porque en la ESO «Termínalo tú» usa sus generadores. */
(function(){
"use strict";
var L = LABO, az = L.az, de = L.de, N = L.N, K = L.K, fr = L.fr, pol = L.pol, S = String.raw;

/* ---------- ¿Puede ser? [lo que se pide y lo que ha salido, puede (1) o no (0), cómo se ve] ---------- */
var P = {
"1eso": [
  [S`$12{,}5 : 0{,}5 = 6{,}25$`, 0, "Al dividir entre un número menor que 1 sale un número mayor que el primero. Son 25."],
  ["El 30 % de 80 € son 96 €", 0, "El 30 % es una parte de 80 €: tiene que salir menos de 80 €."],
  [S`$\dfrac{3}{4} + \dfrac{2}{5} = \dfrac{5}{9}$`, 0, S`$\dfrac{5}{9}$ es menor que $\dfrac{3}{4}$, y al sumar tiene que salir más.`],
  ["El mcm de 12 y 18 es 6", 0, "Un múltiplo de 18 no puede ser menor que 18. El 6 es el MCD."],
  ["El MCD de 24 y 36 es 12", 1, "12 divide a los dos y no es mayor que 24."],
  [S`$4{,}8 \cdot 0{,}9 = 4{,}32$`, 1, "Al multiplicar por 0,9 sale un poco menos que 4,8."],
  ["Un triángulo tiene ángulos de 80°, 60° y 50°", 0, "Suman 190°, y los tres ángulos de un triángulo suman 180°."],
  ["La media de 5, 7, 8 y 6 es 8,5", 0, "La media está entre el dato menor y el mayor: no puede pasar de 8."],
  ["La media de 4, 9 y 5 es 6", 1, "Está entre 4 y 9. Además, la suma es 18 y 18 : 3 = 6."],
  [S`$-8 + 5 = -13$`, 0, "Al sumar 5 se avanza hacia la derecha: tiene que salir un número mayor que −8."],
  [S`La probabilidad de sacar una bola roja es $\dfrac{5}{4}$`, 0, "Una probabilidad está entre 0 y 1."],
  ["Van 180 personas en autobuses de 50 plazas. Hacen falta 3,6 autobuses", 0, "El número de autobuses es entero: hacen falta 4."],
  ["Los lados de un triángulo miden 3 cm, 4 cm y 9 cm", 0, "3 + 4 = 7. Los dos lados cortos no llegan a juntarse."],
  ["Un cuadrado de 36 cm² de área tiene 24 cm de perímetro", 1, "El lado mide 6 cm, y 4 · 6 = 24."]],
"2eso": [
  ["La hipotenusa mide 10 cm y un cateto, 6 cm. El otro cateto mide 11,7 cm", 0, "Un cateto no puede medir más que la hipotenusa."],
  ["Los catetos miden 5 cm y 12 cm. La hipotenusa mide 13 cm", 1, "Es mayor que cada cateto y menor que la suma de los dos, 17 cm."],
  [S`$2x + 3 = 11$. Solución: $x = 7$`, 0, S`Cambia $x$ por 7: $2 \cdot 7 + 3 = 17$, no 11.`],
  ["En una clase hay 11,5 chicos", 0, "El número de personas es entero. Hay que volver a mirar la ecuación."],
  ["Un pantalón rebajado un 20 % cuesta 40 €. Antes costaba 32 €", 0, "Antes de la rebaja costaba más, no menos."],
  ["Una chaqueta de 60 € rebajada un 15 % cuesta 51 €", 1, "El 10 % son 6 € y el 5 %, 3 €. Se rebajan 9 €."],
  [S`$(x + 3)^2 = x^2 + 9$`, 0, S`Prueba con $x = 1$: a la izquierda sale 16 y a la derecha, 10.`],
  [S`$(-2)^5 = 32$`, 0, "Un número negativo elevado a un exponente impar sale negativo."],
  ["Cinco pintores tardan 6 días. Diez pintores tardan 12 días", 0, "Con más pintores se tarda menos: es inversa. Tardan 3 días."],
  ["En un mapa de escala 1 : 50 000, 4 cm son 2 km", 1, "1 cm son 50 000 cm, que son 0,5 km."],
  ["Un cubo de 3 cm de arista tiene 27 cm² de volumen", 0, "El volumen se mide en cm³. Los cm² son de área."],
  ["La mediana de 3, 5, 5, 8 y 9 es 5", 1, "Están ordenados y el del centro es el 5."],
  [S`$P(\text{rojo}) = 0{,}35$ y $P(\text{no rojo}) = 0{,}75$`, 0, "Son contrarios: tienen que sumar 1, y suman 1,10."],
  [S`La recta $y = 2x - 1$ pasa por el punto $(3, 5)$`, 1, S`Con $x = 3$ sale $y = 2 \cdot 3 - 1 = 5$.`],
  [S`$\begin{cases} x + y = 5 \\ x - y = 1 \end{cases}$. Solución: $x = 2$, $y = 3$`, 0, S`La primera se cumple, pero $2 - 3 = -1$. Hay que comprobar en las dos.`]],
"3eso": [
  [S`$x^2 - 5x + 6 = 0$. Soluciones: $x = -2$ y $x = -3$`, 0, S`Con un $x$ negativo, los tres sumandos son positivos: no pueden sumar 0.`],
  [S`$x^2 + 4 = 0$. Soluciones: $x = 2$ y $x = -2$`, 0, S`$x^2$ nunca es negativo, y al sumarle 4 no puede salir 0. No tiene solución.`],
  [S`$2^{-3} = -8$`, 0, S`Una potencia de 2 siempre es positiva: $2^{-3} = \dfrac{1}{8}$`],
  [S`$3{,}2 \cdot 10^5 \cdot 2 \cdot 10^3 = 6{,}4 \cdot 10^8$`, 1, "Se multiplican los números y se suman los exponentes."],
  [S`En la progresión aritmética $5, 9, 13, \dots$, $a_{20} = 82$`, 0, "Empieza en un impar y suma 4: todos los términos son impares."],
  [S`En la progresión geométrica $3, 6, 12, \dots$, $a_8 = 384$`, 1, S`$3 \cdot 2^7 = 3 \cdot 128 = 384$`],
  ["Un cilindro tiene 141 cm³ de volumen. El cono con la misma base y la misma altura tiene 141 cm³", 0, "El cono ocupa la tercera parte del cilindro: 47 cm³."],
  ["Dos figuras semejantes tienen razón 3. La pequeña tiene 5 cm² de área y la grande, 15 cm²", 0, S`Las áreas se multiplican por $3^2 = 9$. Son 45 cm².`],
  [S`El resto de dividir un polinomio entre $x - 1$ es $3x + 1$`, 0, S`El grado del resto es menor que el del divisor: entre $x - 1$, el resto es un número.`],
  [S`$x^3 - 4x = x(x + 2)(x - 2)$`, 1, S`$(x + 2)(x - 2) = x^2 - 4$, y por $x$ queda $x^3 - 4x$.`],
  ["La desviación típica de unas notas es −1,2", 0, "Es una raíz cuadrada: no puede ser negativa."],
  ["La probabilidad de que la primera bola sea roja es 0,5. La de que las dos sean rojas es 0,6", 0, "Que salgan las dos rojas es más difícil que que salga roja la primera."],
  [S`La recta que pasa por $(1, 2)$ y $(3, 8)$ tiene pendiente $-3$`, 0, "Al avanzar de 1 a 3, sube de 2 a 8: la pendiente es positiva."],
  ["2000 € al 3 % de interés simple dan 240 € de intereses en 4 años", 1, "Cada año dan 60 €."],
  ["Hace 6 años, Marta tenía −2 años", 0, "Una edad no puede ser negativa. Hay que volver a mirar la ecuación."]],
"4eso-a": [
  ["1000 € al 5 % de interés compuesto anual son 1100 € a los 2 años", 0, "Con interés simple serían 1100 €. Con el compuesto sale algo más."],
  [S`El vértice de $y = x^2 - 6x + 5$ es $(3, 4)$`, 0, "Corta al eje X en 1 y en 5 y se abre hacia arriba: el vértice queda por debajo del eje."],
  [S`$\begin{cases} 2x + y = 7 \\ x - y = 2 \end{cases}$. Solución: $x = 3$, $y = 1$`, 1, S`$2 \cdot 3 + 1 = 7$ y $3 - 1 = 2$.`],
  [S`$-3x < 12$. Solución: $x < -4$`, 0, S`Prueba con $x = 0$: $0 < 12$ se cumple, y 0 no está en la solución.`],
  [S`$\sqrt{50} \approx 7{,}07$`, 1, S`$7^2 = 49$ y $8^2 = 64$: está entre 7 y 8, muy cerca de 7.`],
  [S`$\sqrt{20} + \sqrt{5} = 5$`, 0, S`$\sqrt{20}$ es más de 4 y $\sqrt{5}$ es más de 2: la suma pasa de 6.`],
  ["Dos botellas semejantes: la grande es el doble de alta. En la pequeña cabe medio litro y en la grande, 1 litro", 0, S`El volumen se multiplica por $2^3 = 8$. Caben 4 litros.`],
  ["Todos los datos están entre 7 y 9, y la media es 6", 0, "La media está entre el dato menor y el mayor."],
  [S`$P(A) = 0{,}3$, $P(B) = 0{,}4$ y $P(A \cup B) = 0{,}9$`, 0, "La unión no puede pasar de la suma, que es 0,7."],
  [S`Al lanzar dos monedas, $P(\text{al menos una cara}) = \dfrac{3}{4}$`, 1, "De los cuatro casos solo falla cruz y cruz."],
  [S`$x^2 - 10x + 25 = 0$ tiene una sola solución, $x = 5$`, 1, S`$x^2 - 10x + 25 = (x - 5)^2$: la solución es doble.`],
  ["Un precio sube un 10 % y después baja un 10 %. Queda como estaba", 0, S`$1{,}1 \cdot 0{,}9 = 0{,}99$: queda un 1 % más barato.`],
  ["Un corredor tarda −3 minutos", 0, "Un tiempo no puede ser negativo: esa solución de la ecuación no vale."]],
"4eso": [
  [S`$\text{sen}\,\alpha = 1{,}3$`, 0, "El seno está entre −1 y 1."],
  [S`$\text{tg}\,\alpha = 5$`, 1, "La tangente puede valer cualquier número."],
  [S`$\alpha$ está en el segundo cuadrante y $\cos \alpha = -0{,}8$`, 1, "En el segundo cuadrante el coseno es negativo, y está entre −1 y 1."],
  [S`$\text{sen}\,\alpha = 0{,}6$ y $\cos \alpha = 0{,}6$`, 0, S`$0{,}6^2 + 0{,}6^2 = 0{,}72$, y $\text{sen}^2\alpha + \cos^2\alpha = 1$.`],
  [S`$\log_2 10 = 5$`, 0, S`$2^5 = 32$. Como $2^3 = 8$ y $2^4 = 16$, está entre 3 y 4.`],
  [S`$\log 0{,}01 = -2$`, 1, S`$10^{-2} = 0{,}01$. Un logaritmo sí puede ser negativo.`],
  [S`$\sqrt{x + 3} = x - 3$. Solución: $x = 1$`, 0, S`Con $x = 1$, a la derecha queda $-2$, y una raíz cuadrada no es negativa.`],
  [S`$\log (x - 2) + \log (x + 1) = 1$. Solución: $x = -3$`, 0, S`Con $x = -3$ queda $\log(-5)$, que no existe.`],
  [S`El dominio de $f(x) = \sqrt{x - 4}$ es $(-\infty, 4]$`, 0, S`Prueba con $x = 0$: $\sqrt{-4}$ no existe, y 0 está en ese intervalo.`],
  [S`$x^2 - 5x + 4 < 0$. Solución: $(-\infty, 1) \cup (4, +\infty)$`, 0, S`Prueba con $x = 0$: queda $4 < 0$, que es falso.`],
  ["A 30 m de una torre, el ángulo de elevación es de 40°. La torre mide 25,2 m", 1, "Con 45° mediría lo mismo que la distancia, 30 m. Con 40°, algo menos."],
  ["La hipotenusa mide 8 cm y un cateto, 9,2 cm", 0, "Un cateto no puede medir más que la hipotenusa."],
  [S`La distancia entre $(2, 1)$ y $(5, 5)$ es $-5$`, 0, "Una distancia no puede ser negativa."],
  [S`$P(A) = 0{,}4$ y $P(A \cap B) = 0{,}5$`, 0, S`$A \cap B$ está dentro de $A$: su probabilidad no puede ser mayor.`],
  ["Cinco personas se pueden poner en fila de 120 formas distintas", 1, S`$5 \cdot 4 \cdot 3 \cdot 2 \cdot 1 = 120$`],
  [S`El coeficiente de correlación es $r = -1{,}2$`, 0, S`$r$ está entre −1 y 1.`]],
"1bach-ccss": [
  [S`El coeficiente de correlación es $r = 1{,}08$`, 0, S`$r$ está entre −1 y 1.`],
  [S`$r = -0{,}9$ y la recta de regresión es $y = 2x + 1$`, 0, S`$r$ y la pendiente tienen el mismo signo.`],
  [S`$X \sim B(5;\, 0{,}5)$ y $P(X = 3) = 0{,}3125$`, 1, S`Es como lanzar 5 monedas: $\dbinom{5}{3} = 10$ casos de 32.`],
  [S`$P(X \le 1) = 0{,}6$ y $P(X \le 2) = 0{,}4$`, 0, S`En $X \le 2$ entran todos los casos de $X \le 1$ y alguno más: no puede bajar.`],
  [S`$X \sim N(50;\, 4)$ y $P(X < 45) = 0{,}8944$`, 0, "45 está por debajo de la media: a su izquierda queda menos de la mitad."],
  [S`$P(Z < -1) = 0{,}1587$`, 1, "−1 está a la izquierda del 0: tiene que salir menos de 0,5."],
  ["Un banco da un 5 % nominal anual, con intereses cada mes. La TAE es del 4,8 %", 0, "Los intereses de cada mes también dan intereses: la TAE no puede ser menor que el 5 %."],
  ["Un préstamo de 6000 € se devuelve en 24 cuotas de 240 €", 0, S`$24 \cdot 240 = 5760$ €: se devolvería menos de lo prestado.`],
  [S`$\log x + \log (x - 9) = 1$. Solución: $x = -1$`, 0, S`$\log(-1)$ no existe.`],
  [S`$2^x = -8$. Solución: $x = -3$`, 0, S`$2^x$ siempre es positivo. No tiene solución.`],
  [S`$\displaystyle\lim_{x \to +\infty} \dfrac{2x^2 + 1}{x^2 - 3} = 2$`, 1, "Tienen el mismo grado: es el cociente de los coeficientes de mayor grado."],
  [S`$f$ es creciente en $(0, 3)$ y $f'(2) = -4$`, 0, "Donde la función crece, la derivada no puede ser negativa."],
  [S`La recta tangente a $f(x) = x^2$ en $x = 2$ es $y = 4x - 4$`, 1, S`Pasa por $(2, 4)$ y su pendiente es $f'(2) = 4$.`],
  [S`La desviación típica de 3, 3, 3 y 3 es 0`, 1, "Todos los datos son iguales a la media: no se separan nada."],
  [S`$P(B) = 0{,}2$ y $P(A \cap B) = 0{,}3$`, 0, S`$A \cap B$ está dentro de $B$: su probabilidad no puede ser mayor.`]],
"2bach-ccss": [
  [S`El área de un recinto es $-\dfrac{4}{3}$ u²`, 0, "Un área no puede ser negativa. Falta el valor absoluto o la resta está al revés."],
  ["El beneficio máximo se alcanza vendiendo 11,25 coches", 0, "El número de coches es entero. Se compara el beneficio con 11 y con 12, o hay un fallo en la función."],
  [S`En $[0, 3]$, $f(x) = x^2 - 4x + 7$ tiene máximo 7 y mínimo 3`, 1, S`$f(0) = 7$, $f(3) = 4$ y en el vértice $f(2) = 3$.`],
  [S`En $[0, 4]$, el máximo absoluto de $f$ es 5 y $f(4) = 9$`, 0, "Ningún valor de la función en el intervalo puede pasar del máximo absoluto. Faltaba mirar los extremos."],
  [S`La recta $x = -1$ es A.V. de $f(x) = \dfrac{1}{x^2 + 1}$`, 0, S`El denominador nunca es 0: $\nexists$ A.V.`],
  [S`La recta $y = 3$ es A.H. de $f(x) = x^2 + 3$`, 0, S`Es una función polinómica: $\displaystyle\lim_{x \to \pm\infty} f(x) = +\infty$ y $\nexists$ A.H.`],
  [S`La recta $y = 2$ es A.H. de $f(x) = \dfrac{4x - 1}{2x + 3}$`, 1, S`$\displaystyle\lim_{x \to \pm\infty} \dfrac{4x - 1}{2x + 3} = \dfrac{4}{2} = 2$`],
  [S`$f'(2) = 0$, $f''(2) = -6$ y $f$ tiene un mínimo relativo en $x = 2$`, 0, S`Si $f''(2) < 0$, es un máximo relativo.`],
  [S`La recta tangente a $f(x) = x^2$ en $x = 1$ es $y = 2x - 1$`, 1, S`Pasa por $(1, 1)$ y su pendiente es $f'(1) = 2$.`],
  [S`$f(2) = 7$ y la recta tangente en $x = 2$ es $y = 3x - 1$`, 0, S`En $x = 2$ la recta vale 5. Tiene que pasar por el punto $(2, 7)$.`],
  [S`$\displaystyle\int_0^2 (x^2 + 1)\,dx = -2$`, 0, S`$x^2 + 1$ va siempre por encima del eje X: la integral es positiva.`],
  [S`$\displaystyle\int_0^3 (2x - 4)\,dx = -3$`, 1, "Una integral sí puede ser negativa. Un área, no."],
  [S`$f$ no es continua en $x = 1$ y $f'(1) = 3$`, 0, "Si es derivable en un punto, es continua en ese punto."],
  [S`$F(x) = x^3 - x$ es una primitiva de $f(x) = 3x^2 - 1$`, 1, S`Se deriva: $F'(x) = 3x^2 - 1$.`],
  [S`El dominio de $B(x)$ es $[0, 30]$ y el beneficio máximo se alcanza en $x = 35$`, 0, "35 no está en el dominio. Hay que mirar los extremos del intervalo."],
  [S`$f(x) = x^3 + x$ tiene un máximo relativo en $x = 1$`, 0, S`$f'(1) = 4$. En un extremo relativo la derivada vale 0.`]],
"2bach-prob": [
  [S`$P(D) = 1{,}07$`, 0, "Una probabilidad no puede ser mayor que 1."],
  ["Son defectuosas el 5 % de las piezas de una máquina y el 10 % de las de la otra. En total es defectuoso el 12 %", 0, "El total queda entre el 5 % y el 10 %, según cuántas piezas haga cada máquina."],
  [S`$P(A) = 0{,}3$ y $P(A \cap B) = 0{,}4$`, 0, S`$A \cap B$ está dentro de $A$: su probabilidad no puede ser mayor.`],
  [S`$P(A) = 0{,}2$ y $P(A\,|\,B) = 0{,}9$`, 1, S`Saber que ha pasado $B$ puede cambiar mucho la probabilidad de $A$.`],
  ["El valor crítico para una confianza del 95 % es 0,95", 0, S`0,95 es la confianza. Se busca 0,975 dentro de la tabla: $z_{\alpha/2} = 1{,}96$.`],
  [S`$\bar x = 82$ y el intervalo de confianza para $\mu$ es $(76{,}08;\; 83{,}92)$`, 0, S`$\bar x$ es el centro del intervalo, y el centro es 80.`],
  ["Hace falta una muestra de 42,68 personas", 0, "El número de personas es entero, y se redondea hacia arriba: 43."],
  [S`Al despejar sale $\sigma = -93$`, 0, "La desviación típica no puede ser negativa."],
  ["Con la misma muestra, el intervalo al 99 % es más estrecho que el del 95 %", 0, "Con más confianza el intervalo es más ancho."],
  ["Con una muestra 4 veces mayor, el error pasa de 6 a 3", 1, S`$n$ está dentro de una raíz: $\sqrt 4 = 2$, y el error se divide entre 2.`],
  [S`$\bar X \sim N(20;\, 2)$ y $P(\bar X < 22) = 0{,}3$`, 0, "22 está por encima de la media: a su izquierda queda más de la mitad."],
  [S`$P(A) = 0{,}6$ y $P(A \cup B) = 0{,}5$`, 0, S`En $A \cup B$ está todo $A$: su probabilidad no puede ser menor.`],
  [S`$A$ y $B$ son incompatibles, $P(A) = 0{,}7$ y $P(B) = 0{,}5$`, 0, S`Entonces $P(A \cup B) = 0{,}7 + 0{,}5 = 1{,}2$, mayor que 1.`],
  [S`$A$ y $B$ son independientes, $P(A) = 0{,}5$, $P(B) = 0{,}4$ y $P(A \cap B) = 0{,}2$`, 1, S`$0{,}5 \cdot 0{,}4 = 0{,}2$`],
  [S`De 100 personas, 50 están a favor. El intervalo para la proporción es $(0{,}402;\; 0{,}598)$`, 1, S`El centro es 0,5, igual que $\hat p = \dfrac{50}{100}$.`]]
};
L.puede = P;
L.pon("puedeser", {t: "¿Puede ser?", g: "juego", d: "Esto es lo que ha salido al hacer un ejercicio. Di si puede ser, sin repetir la cuenta.", f: function(m, dib, c){
  m.parentNode.style.display = "block"; m.className = "lb-co"; var cola = [], q, n = 0, bien = 0, E = L.el("p", "lb-pu"), R, B, T; m.append(E);
  B = L.botones(m, [["Puede ser", function(){ responde(1); }], ["No puede ser", function(){ responde(0); }]]); R = L.resul(m); T = L.botones(m, [["Siguiente", nueva, 1]]);
  function nueva(){ if(!cola.length) cola = L.baraja(P[c]); q = cola.pop(); E.innerHTML = L.tx(q[0]); B.forEach(function(b){ b.disabled = false; b.removeAttribute("aria-pressed"); }); T[0].disabled = true; R(n ? "<p>Llevas " + bien + " de " + n + "</p>" : "<p>Antes de tocar, di en qué te fijas.</p>"); }
  function responde(v){ if(B[0].disabled) return; var ok = v === q[1]; n++; if(ok) bien++; B.forEach(function(b){ b.disabled = true; }); B[v ? 0 : 1].setAttribute("aria-pressed", true); T[0].disabled = false;
    R("<p class=" + (ok ? "ve" : "ro") + ">" + (q[1] ? "Puede ser." : "No puede ser.") + "</p><p>" + q[2] + "</p><p>Llevas " + bien + " de " + n + "</p>"); }
  nueva(); }});

/* ---------- Termínalo tú. Cada generador devuelve {e: enunciado, L: [líneas], x: a qué hay que estar atento} ---------- */
function mas(v){ return v < 0 ? "- " + K(-v) : "+ " + K(v); } function par(v){ return v < 0 ? "(" + K(v) + ")" : K(v); } function xm(p){ return p ? "x " + mas(-p) : "x"; } function ent(p){ return p ? "(" + xm(p) + ")" : "x"; }
function recta(m, n){ return "y = " + pol([[m, "x"], [n, ""]]); } function izq(v){ return v ? "y " + mas(-v) : "y"; } function R4(v){ return +v.toFixed(4); } function ig(v, d){ return Math.abs(v - +v.toFixed(d)) < 1e-9 ? "=" : "\\approx"; }
var ZT = [[.5, .6915], [1, .8413], [1.5, .9332], [2, .9772], [1.25, .8944], [.75, .7734]], ZC = [[90, .95, 1.645], [95, .975, 1.96], [99, .995, 2.575]];
var B = {
  tangente: function(){ var a = de([1, 1, -1, 2]), b = az(-5, 5), c = az(-4, 6), p = az(-2, 3), v = a * p * p + b * p + c, m = 2 * a * p + b; if(!m || !p) return null;
    return {e: "Halla la recta tangente a $f(x) = " + pol([[a, "x^2"], [b, "x"], [c, ""]]) + "$ en $x = " + p + "$.", L: ["$r_{tg}:\\ y - f(" + p + ") = f'(" + p + ")(" + xm(p) + ")$", "$f(" + p + ") = " + v + "$", "$f'(x) = " + pol([[2 * a, "x"], [b, ""]]) + "$, $\\ f'(" + p + ") = " + m + "$", "$" + izq(v) + " = " + (m === 1 ? "" : m === -1 ? "-" : m) + ent(p) + "$", "$" + recta(m, v - m * p) + "$"], x: "$f(" + p + ")$ es la $y$ del punto y $f'(" + p + ")$ es la pendiente."}; },
  paralela: function(){ var b = az(-6, 6), c = az(-4, 6), p = az(-3, 4), m = 2 * p + b, v = p * p + b * p + c, n = az(-6, 6); if(!m || !p || n === v - m * p) return null;
    return {e: "Halla la recta tangente a $f(x) = " + pol([[1, "x^2"], [b, "x"], [c, ""]]) + "$ paralela a $s:\\ " + recta(m, n) + "$.", L: ["$r_{tg} \\parallel s \\iff f'(a) = " + m + "$", "$f'(x) = " + pol([[2, "x"], [b, ""]]) + "$", "$" + pol([[2, "a"], [b, ""]]) + " = " + m + " \\iff a = " + p + "$", "$f(" + p + ") = " + v + "$", "$" + izq(v) + " = " + (m === 1 ? "" : m === -1 ? "-" : m) + ent(p) + "$", "$" + recta(m, v - m * p) + "$"], x: "Si son paralelas, tienen la misma pendiente."}; },
  monotonia: function(){ var p = az(-3, 1), q = p + de([2, 2, 4]), s = 3 * (p + q) / 2, t = 3 * p * q, c = az(-3, 5), f = function(x){ return x * x * x - s * x * x + t * x + c; };
    return {e: "Estudia la monotonía y los extremos relativos de $f(x) = " + pol([[1, "x^3"], [-s, "x^2"], [t, "x"], [c, ""]]) + "$.", L: ["$f'(x) = " + pol([[3, "x^2"], [-2 * s, "x"], [t, ""]]) + "$", "$f'(x) = 0 \\iff x = " + p + ",\\ x = " + q + "$", "$f'$ es una parábola $\\cup$: $f' > 0$ si $x < " + p + "$ o $x > " + q + "$, y $f' < 0$ entre $" + p + "$ y $" + q + "$", "$f$ es creciente en $(-\\infty, " + p + ")$ y en $(" + q + ", +\\infty)$, y decreciente en $(" + p + ", " + q + ")$", "$f(" + p + ") = " + f(p) + "$, $\\ f(" + q + ") = " + f(q) + "$", "Máximo relativo en $(" + p + ", " + f(p) + ")$ y mínimo relativo en $(" + q + ", " + f(q) + ")$"], x: "La $y$ de los extremos se calcula en $f$, no en $f'$."}; },
  asintotas: function(){ var a = de([1, 2, 3, -1, -2, 4]), b = az(-5, 5), c = de([-4, -3, -2, -1, 1, 2, 3, 4]), v = a * c + b, F = "\\dfrac{" + pol([[a, "x"], [b, ""]]) + "}{" + xm(c) + "}"; if(!v || !b) return null;
    return {e: "Halla las asíntotas de $f(x) = " + F + "$.", L: ["$" + xm(c) + " = 0 \\iff x = " + c + "$. $\\ \\text{Dom}\\,f = \\mathbb{R} - \\{" + c + "\\}$", "$\\displaystyle\\lim_{x \\to " + c + "} " + F + " \\overset{[" + c + "]}{=} \\left[\\dfrac{" + v + "}{0} = \\infty\\right]$", "A.V.: $x = " + c + "$", "$\\displaystyle\\lim_{x \\to \\pm\\infty} " + F + " = \\dfrac{" + a + "}{1} = " + a + "$", "A.H.: $y = " + a + "$"], x: "La vertical se escribe $x = \\dots$ y la horizontal, $y = \\dots$"}; },
  continua: function(){ var p = az(-1, 3), b = de([-3, -2, 2, 3, 4]), d = az(-5, 5), v = b * p + d, w = v - p * p; if(!p) return null; var t = pol([[b, "x"], [d, ""]]);
    return {e: "Halla $a$ para que $f(x) = \\begin{cases} x^2 + a & \\text{si } x \\le " + p + " \\\\ " + t + " & \\text{si } x > " + p + " \\end{cases}$ sea continua en $x = " + p + "$.", L: ["$\\displaystyle\\lim_{x \\to " + p + "^-} f(x) = \\lim_{x \\to " + p + "^-} (x^2 + a) \\overset{[" + p + "]}{=} " + p * p + " + a$", "$\\displaystyle\\lim_{x \\to " + p + "^+} f(x) = \\lim_{x \\to " + p + "^+} (" + t + ") \\overset{[" + p + "]}{=} " + v + "$", "$" + p * p + " + a = " + v + " \\iff a = " + w + "$"], x: "Cada límite lateral se calcula en su trozo. Después se igualan."}; },
  area: function(){ var p = az(-2, 1), q = p + az(2, 3), g = de([1, -1]), s = p + q, F = function(x){ return g * (2 * x * x * x - 3 * s * x * x + 6 * p * q * x); }, d = F(q) - F(p), P2 = pol([[g, "x^2"], [-g * s, "x"], [g * p * q, ""]]);
    var pr = (g < 0 ? "-" : "") + "\\tfrac{x^3}{3}" + (s ? (-g * s < 0 ? " - " : " + ") + (s % 2 ? "\\tfrac{" + (Math.abs(s) === 1 ? "" : Math.abs(s)) + "x^2}{2}" : pol([[Math.abs(s) / 2, "x^2"]])) : "") + (p * q ? " " + (g * p * q < 0 ? "- " : "+ ") + pol([[Math.abs(p * q), "x"]]) : "");
    return {e: "Halla el área del recinto que encierran $f(x) = " + P2 + "$ y el eje OX.", L: ["$" + P2 + " = 0 \\iff x = " + p + ",\\ x = " + q + "$", "$\\displaystyle\\int_{" + p + "}^{" + q + "} (" + P2 + ")\\,dx = \\Big[" + pr + "\\Big]_{" + p + "}^{" + q + "}$", "$= " + fr(F(q), 6) + " - " + (F(p) < 0 ? "\\left(" + fr(F(p), 6) + "\\right)" : fr(F(p), 6)) + " = " + fr(d, 6) + "$", (d < 0 ? "$A = \\left|" + fr(d, 6) + "\\right| = " + fr(-d, 6) + "$ u²" : "$A = " + fr(d, 6) + "$ u²")], x: d < 0 ? "La integral sale negativa porque la curva va por debajo del eje. El área es su valor absoluto." : "Se resta todo el valor de abajo, y por eso va entre paréntesis si es negativo."}; },
  beneficio: function(){ var a = de([1, 2, 3]), h = az(8, 30), c = 50 * az(1, 6), v = a * h * h - c; if(v < 100) return null;
    return {e: "El beneficio diario de un taller, en euros, al vender $x$ unidades es $B(x) = " + pol([[-a, "x^2"], [2 * a * h, "x"], [-c, ""]]) + "$. ¿Cuántas tiene que vender para que sea máximo? ¿Cuál es ese beneficio?", L: ["$B'(x) = " + pol([[-2 * a, "x"], [2 * a * h, ""]]) + "$", "$B'(x) = 0 \\iff x = " + h + "$", "$B''(x) = " + -2 * a + " < 0 \\Rightarrow$ máximo", "$B(" + h + ") = " + v + "$", "El beneficio máximo es de " + N(v) + " € y se alcanza vendiendo " + h + " unidades."], x: "Hay dos preguntas: cuántas unidades y cuánto beneficio."}; },

  bayes: function(){ var a = de([.6, .7, .8, .55, .4]), D = L.baraja([.02, .04, .05, .1, .08]), b = R4(1 - a), x = R4(a * D[0]), y = R4(b * D[1]), t = R4(x + y), q = x / t, Z = de([["de las piezas es de la máquina $A$ y el resto, de la $B$. Son defectuosas", "D", "Una pieza es defectuosa. ¿Qué probabilidad hay de que sea de $A$?"], ["de los pedidos los reparte la empresa $A$ y el resto, la $B$. Llegan tarde", "T", "Un pedido llega tarde. ¿Qué probabilidad hay de que lo reparta $A$?"]]), d = Z[1];
    return {e: "El " + N(100 * a) + " % " + Z[0] + " el " + N(100 * D[0]) + " % de los de $A$ y el ".replace("los", d === "D" ? "las" : "los") + N(100 * D[1]) + " % de " + (d === "D" ? "las" : "los") + " de $B$. " + Z[2], L: ["$P(A \\cap " + d + ") = " + K(a) + " \\cdot " + K(D[0]) + " = " + K(x, 4) + "$", "$P(B \\cap " + d + ") = " + K(b) + " \\cdot " + K(D[1]) + " = " + K(y, 4) + "$", "$P(" + d + ") = " + K(x, 4) + " + " + K(y, 4) + " = " + K(t, 4) + "$", "$P(A\\,|\\," + d + ") = \\dfrac{P(A \\cap " + d + ")}{P(" + d + ")} = \\dfrac{" + K(x, 4) + "}{" + K(t, 4) + "} " + ig(q, 4) + " " + K(q, 4) + "$"], x: "Dibuja el árbol. Arriba va el camino entero, no solo la última rama."}; },
  sucesos: function(){ var a = az(3, 7), b = az(3, 6), c = az(1, Math.min(a, b) - 1), u = a + b - c; if(u > 9) return null; var q = c / b; a /= 10; b /= 10; c /= 10; u /= 10;
    return {e: "$P(A) = " + K(a) + "$, $P(B) = " + K(b) + "$ y $P(A \\cap B) = " + K(c) + "$. Halla $P(A \\cup B)$, $P(\\bar A \\cap \\bar B)$ y $P(A\\,|\\,B)$.", L: ["$P(A \\cup B) = " + K(a) + " + " + K(b) + " - " + K(c) + " = " + K(u) + "$", "$P(\\bar A \\cap \\bar B) = P(\\overline{A \\cup B}) = 1 - " + K(u) + " = " + K(1 - u) + "$", "$P(A\\,|\\,B) = \\dfrac{P(A \\cap B)}{P(B)} = \\dfrac{" + K(c) + "}{" + K(b) + "} " + ig(q, 4) + " " + K(q, 4) + "$"], x: "No pasa ni $A$ ni $B$: es el contrario de la unión."}; },
  muestral: function(){ var n = de([9, 16, 25, 36]), r = Math.sqrt(n), s = de([2, 4]), mu = 10 * az(4, 9), z = de(ZT), k = mu + z[0] * s, may = Math.random() < .5;
    return {e: "$X \\sim N(" + mu + ";\\, " + s * r + ")$. Se toman muestras de " + n + ". Halla la probabilidad de que la media de la muestra sea " + (may ? "mayor" : "menor") + " que " + N(k) + ".", L: ["$\\bar X \\sim N\\left(" + mu + ";\\, \\dfrac{" + s * r + "}{\\sqrt{" + n + "}}\\right) = N(" + mu + ";\\, " + s + ")$", "$P(\\bar X " + (may ? ">" : "<") + " " + K(k) + ") = P\\left(Z " + (may ? ">" : "<") + " \\dfrac{" + K(k) + " - " + mu + "}{" + s + "}\\right) = P(Z " + (may ? ">" : "<") + " " + K(z[0]) + ")$"].concat(may ? ["$= 1 - P(Z \\le " + K(z[0]) + ")$", "$= 1 - " + K(z[1], 4) + " = " + K(1 - z[1], 4) + "$"] : ["$= " + K(z[1], 4) + "$"]), x: "Es la media de " + n + " datos: la desviación típica es $\\dfrac{\\sigma}{\\sqrt n}$."}; },
  intervalo: function(){ var c = de(ZC), r = az(4, 10), s = de([6, 8, 10, 12, 15]), x = az(50, 120), E = c[2] * s / r, e = +E.toFixed(2);
    return {e: "$X$ sigue una normal con $\\sigma = " + s + "$. En una muestra de " + r * r + ", $\\bar x = " + x + "$. Halla el intervalo de confianza para $\\mu$ al " + c[0] + " %.", L: ["$P(Z \\le z_{\\alpha/2}) = " + K(c[1], 3) + " \\Rightarrow z_{\\alpha/2} = " + K(c[2], 3) + "$", "$E = " + K(c[2], 3) + " \\cdot \\dfrac{" + s + "}{\\sqrt{" + r * r + "}} " + ig(E, 2) + " " + K(e) + "$", "$(" + x + " - " + K(e) + ";\\; " + x + " + " + K(e) + ") = (" + K(x - e) + ";\\; " + K(x + e) + ")$", "Con una confianza del " + c[0] + " %, $\\mu \\in (" + K(x - e) + ";\\; " + K(x + e) + ")$"], x: "Lo que sobra se reparte entre las dos colas: por eso se busca " + N(c[1], 3) + " en la tabla."}; },
  tamano: function(){ var c = de(ZC), s = de([6, 8, 10, 12, 15]), E = de([1, 2, 3]), q = c[2] * s / E, n = Math.ceil(q * q);
    if(q * q > n - .02 || q * q < n - .98) return null; return {e: "$X$ sigue una normal con $\\sigma = " + s + "$. ¿Cuántos datos hacen falta, como mínimo, para que el error sea menor que " + E + " con una confianza del " + c[0] + " %?", L: ["$z_{\\alpha/2} = " + K(c[2], 3) + "$", "$" + K(c[2], 3) + " \\cdot \\dfrac{" + s + "}{\\sqrt n} < " + E + " \\Leftrightarrow \\sqrt n > \\dfrac{" + K(c[2], 3) + " \\cdot " + s + "}{" + E + "}$", "$n > \\left(\\dfrac{" + K(c[2], 3) + " \\cdot " + s + "}{" + E + "}\\right)^2 " + ig(q * q, 2) + " " + K(q * q) + "$", "Hacen falta " + n + " datos como mínimo."], x: "El tamaño se redondea siempre hacia arriba."}; },
  proporcion: function(){ var n = de([100, 200, 400, 500]), p = de([.2, .3, .4, .6, .7, .8]), c = de(ZC), E = c[2] * Math.sqrt(p * (1 - p) / n), e = +E.toFixed(4), a = R4(p - e), b = R4(p + e);
    return {e: "En una encuesta a " + n + " personas, " + Math.round(n * p) + " están a favor. Halla el intervalo de confianza para la proporción al " + c[0] + " %.", L: ["$\\hat p = \\dfrac{" + Math.round(n * p) + "}{" + n + "} = " + K(p) + "$, $\\ \\hat q = " + K(1 - p) + "$", "$P(Z \\le z_{\\alpha/2}) = " + K(c[1], 3) + " \\Rightarrow z_{\\alpha/2} = " + K(c[2], 3) + "$", "$E = " + K(c[2], 3) + " \\cdot \\sqrt{\\dfrac{" + K(p) + " \\cdot " + K(1 - p) + "}{" + n + "}} \\approx " + K(e, 4) + "$", "$(" + K(p) + " - " + K(e, 4) + ";\\; " + K(p) + " + " + K(e, 4) + ") = (" + K(a, 4) + ";\\; " + K(b, 4) + ")$", "Con una confianza del " + c[0] + " %, está a favor entre el " + N(100 * a) + " % y el " + N(100 * b) + " % de la población."], x: "La proporción va en tanto por uno: no es " + Math.round(n * p) + "."}; },

  binomial: function(){ var n = az(4, 6), p = de([.1, .2, .3, .4, .5]), k = az(1, 3), C = 1, i; for(i = 1; i <= k; i++) C = C * (n - k + i) / i; var v = C * Math.pow(p, k) * Math.pow(1 - p, n - k), c0 = Math.pow(1 - p, n);
    return {e: "$X \\sim B(" + n + ";\\, " + K(p) + ")$. Halla $P(X = " + k + ")$ y $P(X \\ge 1)$.", L: ["$P(X = " + k + ") = \\dbinom{" + n + "}{" + k + "} \\cdot " + K(p) + (k > 1 ? "^" + k : "") + " \\cdot " + K(1 - p) + (n - k > 1 ? "^" + (n - k) : "") + "$", "$\\dbinom{" + n + "}{" + k + "} = " + C + "$", "$P(X = " + k + ") " + ig(v, 4) + " " + K(v, 4) + "$", "$P(X \\ge 1) = 1 - P(X = 0) = 1 - " + K(1 - p) + "^" + n + "$", "$P(X \\ge 1) " + ig(1 - c0, 4) + " " + K(1 - c0, 4) + "$"], x: "El contrario de «al menos uno» es «ninguno»."}; },
  normal: function(){ var mu = 10 * az(4, 17), s = de([4, 8, 12]), z = de(ZT), k = mu + z[0] * s, may = Math.random() < .5;
    return {e: "$X \\sim N(" + mu + ";\\, " + s + ")$. Halla $P(X " + (may ? ">" : "<") + " " + K(k) + ")$.", L: ["$P(X " + (may ? ">" : "<") + " " + K(k) + ") = P\\left(Z " + (may ? ">" : "<") + " \\dfrac{" + K(k) + " - " + mu + "}{" + s + "}\\right)$", "$= P(Z " + (may ? ">" : "<") + " " + K(z[0]) + ")$"].concat(may ? ["$= 1 - P(Z \\le " + K(z[0]) + ")$", "$= 1 - " + K(z[1], 4) + " = " + K(1 - z[1], 4) + "$"] : ["$= " + K(z[1], 4) + "$"]), x: "La tabla da lo que queda a la izquierda."}; }
};
var C = {"1eso": "jerarquia enteros sumafr potencia mcm descuento ec1", "2eso": "restapol ecpar ecden menosfr reduc sistema cuadsuma comun sumafr cateto", "3eso": "ec2 incompleta ecden reduc sistema restapol cuadresta ruffini aritmetica sindevolver", "4eso-a": "ec2 incompleta ecden inecuacion vertice compuesto semejanza sindevolver", "4eso": "ecradical inec2 inecuacion logaritmo fracalg radical vertice sindevolver",
  "1bach-ccss": "ecradical inec2 compuesto asintotas tangente monotonia binomial normal", "2bach-ccss": "tangente paralela monotonia asintotas continua beneficio area", "2bach-prob": "bayes sucesos muestral intervalo tamano proporcion"};
L.termina = {B: B, C: C};
function haz(id){ var q, G = L.corrige.G; do q = B[id] ? B[id]() : G[id](false); while(!q); if(!B[id]) q.x = id === "descuento" ? "Lo que se calcula primero es la rebaja, no el precio." : id === "sumafr" ? "Se suman los numeradores. El denominador se queda igual." : q.x.replace(/^Eso es [^.]*\. /, "").replace("Falta el doble", "No olvides el doble"); return q; }
L.pon("termina", {t: "Termínalo tú", g: "juego", d: "Primero, un ejercicio resuelto. Después, el mismo con otros números y cada vez con menos pasos. Escribe en tu cuaderno los que faltan y compruébalos.", f: function(m, dib, c){
  m.parentNode.style.display = "block"; m.className = "lb-co lb-te"; var cola = [], id, paso, q, vis, E = L.el("p", ""), A = L.el("p", "lb-av"), O = L.el("ol"), X = L.el("p", "lb-oj"), T; m.append(A, E, O); A.setAttribute("aria-live", "polite");
  T = L.botones(m, [["Ver el paso siguiente", function(){ vis++; pinta(); }], ["Con otros números", function(){ paso++; nueva(); }, 1], ["Otro ejercicio", otro]]); m.append(X);
  function otro(){ if(!cola.length) cola = C[c].split(" ").reverse(); id = cola.pop(); paso = 0; q = null; nueva(); }
  function nueva(){ var v = q && q.e, k = 0; do q = haz(id); while(q.e === v && k++ < 20); var n = q.L.length, F = [0, 1, Math.ceil(n / 2), n].filter(function(h, i, L){ return L.indexOf(h) === i; }), h = F[Math.min(paso, F.length - 1)]; vis = n - h;
    A.textContent = !h ? "Mira cómo se hace." : h === 1 ? "Falta el último paso." : h === n ? "Hazlo entero." : "Faltan los " + h + " últimos pasos."; E.innerHTML = L.tx(q.e); X.innerHTML = L.tx(q.x); pinta(); }
  function pinta(){ O.innerHTML = ""; q.L.forEach(function(t, i){ O.append(i < vis ? L.el("li", "", t) : L.el("li", "no", "<span class=sr>Paso " + (i + 1) + ", sin escribir</span>")); }); var f = vis >= q.L.length; X.style.visibility = f ? "" : "hidden"; T[0].disabled = f; T[1].disabled = !f; }
  otro(); }});

/* ---------- Sin pregunta: [datos, [[lo que se puede calcular, cómo sale], …]] ---------- */
var Q = {
"1eso": [
  ["Un rectángulo mide 12 cm de largo y 8 cm de ancho.", [["El perímetro", "$2 \\cdot 12 + 2 \\cdot 8 = 40$ cm"], ["El área", "$12 \\cdot 8 = 96$ cm²"], ["Qué fracción del largo es el ancho", "$\\dfrac{8}{12} = \\dfrac{2}{3}$"], ["El lado de los cuadrados iguales más grandes en los que se puede cortar", "MCD(12, 8) = 4 cm"], ["Cuántos de esos cuadrados salen", "$3 \\cdot 2 = 6$"]]],
  ["Estas son las notas de 10 alumnos: 5, 7, 4, 8, 7, 6, 9, 7, 3 y 4.", [["La media", "$\\dfrac{60}{10} = 6$"], ["La moda", "7, que es la que más se repite"], ["La mediana", "Se ordenan: 3, 4, 4, 5, 6, 7, 7, 7, 8, 9. Es $\\dfrac{6 + 7}{2} = 6{,}5$"], ["El rango", "$9 - 3 = 6$"], ["El porcentaje de aprobados", "Son 7 de 10: el 70 %"], ["La probabilidad de elegir al azar a alguien con un 7", "$\\dfrac{3}{10}$"]]],
  ["Un bizcocho para 6 personas lleva 300 g de harina, 3 huevos y 150 g de azúcar.", [["La harina para una persona", "$300 : 6 = 50$ g"], ["La harina para 10 personas", "$50 \\cdot 10 = 500$ g"], ["Los huevos para 10 personas", "Medio huevo cada una: 5 huevos"], ["Qué parte de la harina es el azúcar", "$\\dfrac{150}{300} = \\dfrac{1}{2}$"], ["Para cuántas personas da 1 kg de harina", "$1000 : 50 = 20$ personas"]]],
  ["Un patinete cuesta 240 €. Lo rebajan un 25 %.", [["Cuánto se rebaja", "$\\dfrac{25 \\cdot 240}{100} = 60$ €"], ["Cuánto se paga", "$240 - 60 = 180$ €"], ["Qué fracción del precio se paga", "El 75 %, que es $\\dfrac{3}{4}$"], ["Cuánto se paga cada mes en 3 meses", "$180 : 3 = 60$ €"], ["Cuánto cuesta si después lo rebajan otro 10 %", "$180 - 18 = 162$ €"]]]],
"2eso": [
  ["Una escalera de 5 m está apoyada en una pared. El pie está a 3 m de la pared.", [["La altura a la que llega", "$\\sqrt{5^2 - 3^2} = \\sqrt{16} = 4$ m"], ["El perímetro del triángulo que forma", "$3 + 4 + 5 = 12$ m"], ["El área de ese triángulo", "$\\dfrac{3 \\cdot 4}{2} = 6$ m²"], ["La altura a la que llega si el pie se pone a 1,4 m", "$\\sqrt{25 - 1{,}96} = \\sqrt{23{,}04} = 4{,}8$ m"]]],
  ["Un coche gasta 6 litros cada 100 km. El litro cuesta 1,50 €.", [["Lo que cuesta recorrer 100 km", "$6 \\cdot 1{,}5 = 9$ €"], ["Los litros para 250 km", "$\\dfrac{6 \\cdot 250}{100} = 15$ litros"], ["Lo que cuestan esos 250 km", "$15 \\cdot 1{,}5 = 22{,}50$ €"], ["Los kilómetros que hace con 45 litros", "$\\dfrac{45 \\cdot 100}{6} = 750$ km"], ["La función que da el coste según los kilómetros", "$y = 0{,}09x$"]]],
  ["$y = 2x + 3$", [["La pendiente", "$m = 2$: la recta crece"], ["El corte con el eje Y", "$(0, 3)$"], ["El corte con el eje X", "$2x + 3 = 0 \\Rightarrow x = -1{,}5$. Es $(-1{,}5;\\, 0)$"], ["Si pasa por $(5, 13)$", "$2 \\cdot 5 + 3 = 13$: sí pasa"], ["Cuánto vale $x$ cuando $y = 9$", "$2x + 3 = 9 \\Rightarrow x = 3$"]]],
  ["Se lanzan dos dados y se suman los puntos.", [["Cuántos resultados hay", "$6 \\cdot 6 = 36$"], ["La suma más fácil de sacar", "El 7, que sale de 6 formas"], ["La probabilidad de sumar 7", "$\\dfrac{6}{36} = \\dfrac{1}{6}$"], ["La probabilidad de no sumar 7", "$1 - \\dfrac{1}{6} = \\dfrac{5}{6}$"], ["La probabilidad de sumar más de 10", "El 11 sale de 2 formas y el 12, de una: $\\dfrac{3}{36} = \\dfrac{1}{12}$"], ["La probabilidad de que los dos dados sean iguales", "$\\dfrac{6}{36} = \\dfrac{1}{6}$"]]]],
"3eso": [
  ["En una progresión aritmética, $a_1 = 4$ y $d = 3$.", [["El término general", "$a_n = 4 + (n - 1) \\cdot 3 = 3n + 1$"], ["El término 10", "$a_{10} = 31$"], ["La suma de los 10 primeros", "$S_{10} = \\dfrac{(4 + 31) \\cdot 10}{2} = 175$"], ["Si 100 es un término", "$3n + 1 = 100 \\Rightarrow n = 33$: sí, es $a_{33}$"], ["El primer término mayor que 200", "$3n + 1 > 200 \\Rightarrow n > 66{,}33$. Es $a_{67} = 202$"]]],
  ["Un cono tiene 6 cm de radio y 8 cm de altura.", [["La generatriz", "$g = \\sqrt{6^2 + 8^2} = 10$ cm"], ["El área de la base", "$\\pi \\cdot 6^2 \\approx 113{,}10$ cm²"], ["El área lateral", "$\\pi \\cdot 6 \\cdot 10 \\approx 188{,}50$ cm²"], ["El área total", "$36\\pi + 60\\pi = 96\\pi \\approx 301{,}59$ cm²"], ["El volumen", "$\\dfrac{\\pi \\cdot 6^2 \\cdot 8}{3} \\approx 301{,}59$ cm³"], ["El volumen del cilindro con la misma base y la misma altura", "El triple: $288\\pi \\approx 904{,}78$ cm³"]]],
  ["$y = x^2 - 4x + 3$", [["Hacia dónde se abre", "$a = 1 > 0$: hacia arriba"], ["El corte con el eje Y", "$(0, 3)$"], ["Los cortes con el eje X", "$x^2 - 4x + 3 = 0 \\Rightarrow x = 1,\\ x = 3$. Son $(1, 0)$ y $(3, 0)$"], ["El vértice", "$x = \\dfrac{4}{2} = 2$, $y = -1$. Es $(2, -1)$"], ["El polinomio en factores", "$(x - 1)(x - 3)$"]]],
  ["Una bolsa tiene 5 bolas rojas y 3 azules. Se sacan dos sin devolver la primera.", [["La probabilidad de que la primera sea roja", "$\\dfrac{5}{8}$"], ["La probabilidad de que las dos sean rojas", "$\\dfrac{5}{8} \\cdot \\dfrac{4}{7} = \\dfrac{5}{14}$"], ["La probabilidad de que las dos sean azules", "$\\dfrac{3}{8} \\cdot \\dfrac{2}{7} = \\dfrac{3}{28}$"], ["La probabilidad de que salga al menos una roja", "$1 - \\dfrac{3}{28} = \\dfrac{25}{28}$"], ["La probabilidad de que sean de distinto color", "$\\dfrac{5}{8} \\cdot \\dfrac{3}{7} + \\dfrac{3}{8} \\cdot \\dfrac{5}{7} = \\dfrac{15}{28}$"]]]],
"4eso-a": [
  ["Se ponen 2000 € al 3 % de interés compuesto anual.", [["El dinero que hay al acabar el primer año", "$2000 \\cdot 1{,}03 = 2060$ €"], ["El dinero que hay a los 3 años", "$2000 \\cdot 1{,}03^3 \\approx 2185{,}45$ €"], ["Los intereses de los 3 años", "$2185{,}45 - 2000 = 185{,}45$ €"], ["Lo que habría con interés simple", "$2000 + 3 \\cdot 60 = 2180$ €"], ["El porcentaje que sube en 5 años", "$1{,}03^5 \\approx 1{,}1593$: un 15,93 %"]]],
  ["La maqueta de una casa, a escala 1 : 50, mide 24 cm de largo, 10 cm de ancho y 8 cm de alto.", [["Las medidas de la casa", "$24 \\cdot 50 = 1200$ cm: 12 m de largo. Las otras dos, 5 m y 4 m"], ["El área de la planta en la maqueta", "$24 \\cdot 10 = 240$ cm²"], ["El área de la planta de la casa", "$12 \\cdot 5 = 60$ m²"], ["La razón de las áreas", "$50^2 = 2500$"], ["El volumen de la casa, si es un ortoedro", "$12 \\cdot 5 \\cdot 4 = 240$ m³"]]],
  ["Estos son los datos: 2, 4, 4, 5, 7, 8, 8, 8, 9 y 15.", [["La media", "$\\dfrac{70}{10} = 7$"], ["La moda", "8"], ["La mediana", "$\\dfrac{7 + 8}{2} = 7{,}5$"], ["El rango", "$15 - 2 = 13$"], ["Los cuartiles", "$Q_1 = 4$ y $Q_3 = 8$"], ["La desviación típica", "$\\sigma = \\sqrt{\\dfrac{118}{10}} \\approx 3{,}44$"]]],
  ["$y = x^2 - 6x + 5$", [["Hacia dónde se abre", "$a = 1 > 0$: hacia arriba"], ["Los cortes con los ejes", "$(0, 5)$, $(1, 0)$ y $(5, 0)$"], ["El vértice", "$x = \\dfrac{6}{2} = 3$, $y = -4$. Es un mínimo"], ["Dónde decrece y dónde crece", "Decrece hasta $x = 3$ y después crece"], ["Dónde está por debajo del eje X", "Entre $x = 1$ y $x = 5$"]]]],
"4eso": [
  ["$A(1, 2)$ y $B(4, 6)$", [["El vector $\\overrightarrow{AB}$", "$(4 - 1,\\ 6 - 2) = (3, 4)$"], ["La distancia entre los dos puntos", "$\\sqrt{3^2 + 4^2} = 5$"], ["El punto medio", "$\\left(\\dfrac{5}{2},\\ 4\\right)$"], ["La pendiente de la recta que pasa por los dos", "$m = \\dfrac{4}{3}$"], ["La ecuación de esa recta", "$y - 2 = \\dfrac{4}{3}(x - 1)$"], ["La pendiente de una recta perpendicular", "$-\\dfrac{3}{4}$"]]],
  ["La hipotenusa de un triángulo rectángulo mide 10 cm y uno de sus ángulos, 35°.", [["El otro ángulo agudo", "90° − 35° = 55°"], ["El cateto opuesto al ángulo de 35°", "$10 \\cdot \\text{sen}\\,35° \\approx 5{,}74$ cm"], ["El otro cateto", "$10 \\cdot \\cos 35° \\approx 8{,}19$ cm"], ["El perímetro", "$10 + 5{,}74 + 8{,}19 = 23{,}93$ cm"], ["El área", "$\\dfrac{5{,}74 \\cdot 8{,}19}{2} \\approx 23{,}5$ cm²"]]],
  ["$f(x) = \\dfrac{2x - 4}{x - 1}$", [["El dominio", "$\\text{Dom}\\,f = \\mathbb{R} - \\{1\\}$"], ["El corte con el eje X", "$2x - 4 = 0 \\Rightarrow x = 2$. Es $(2, 0)$"], ["El corte con el eje Y", "$f(0) = \\dfrac{-4}{-1} = 4$. Es $(0, 4)$"], ["La asíntota vertical", "$x = 1$"], ["La asíntota horizontal", "$y = 2$"]]],
  ["$P(A) = 0{,}6$, $P(B) = 0{,}5$ y $P(A \\cap B) = 0{,}3$", [["$P(A \\cup B)$", "$0{,}6 + 0{,}5 - 0{,}3 = 0{,}8$"], ["La probabilidad de que no pase ninguno", "$1 - 0{,}8 = 0{,}2$"], ["La probabilidad de que pase solo $A$", "$0{,}6 - 0{,}3 = 0{,}3$"], ["$P(A\\,|\\,B)$", "$\\dfrac{0{,}3}{0{,}5} = 0{,}6$"], ["Si son independientes", "$0{,}6 \\cdot 0{,}5 = 0{,}3$: sí lo son"]]]],
"1bach-ccss": [
  ["$f(x) = x^3 - 3x$", [["El dominio", "$\\mathbb{R}$, porque es un polinomio"], ["Los cortes con el eje X", "$x(x^2 - 3) = 0 \\Rightarrow x = 0,\\ x = \\pm\\sqrt{3}$"], ["La derivada", "$f'(x) = 3x^2 - 3$"], ["Los extremos relativos", "$f'(x) = 0 \\iff x = \\pm 1$. Máximo en $(-1, 2)$ y mínimo en $(1, -2)$"], ["Dónde crece", "En $(-\\infty, -1)$ y en $(1, +\\infty)$"], ["La recta tangente en $x = 0$", "$f(0) = 0$ y $f'(0) = -3$: $y = -3x$"]]],
  ["$X \\sim B(5;\\, 0{,}4)$", [["$P(X = 0)$", "$0{,}6^5 = 0{,}07776$"], ["$P(X \\ge 1)$", "$1 - 0{,}07776 = 0{,}92224$"], ["$P(X = 2)$", "$\\dbinom{5}{2} \\cdot 0{,}4^2 \\cdot 0{,}6^3 = 0{,}3456$"], ["La media", "$5 \\cdot 0{,}4 = 2$"], ["La desviación típica", "$\\sqrt{5 \\cdot 0{,}4 \\cdot 0{,}6} = \\sqrt{1{,}2} \\approx 1{,}10$"]]],
  ["$\\bar x = 5$, $\\ \\bar y = 12$, $\\ \\sigma_x = 2$, $\\ \\sigma_y = 4$, $\\ \\sigma_{xy} = 7{,}2$", [["El coeficiente de correlación", "$r = \\dfrac{7{,}2}{2 \\cdot 4} = 0{,}9$"], ["Cómo es la relación", "Fuerte y directa: si $x$ aumenta, $y$ también"], ["La pendiente de la recta de regresión de $y$ sobre $x$", "$\\dfrac{7{,}2}{2^2} = 1{,}8$"], ["La recta de regresión", "$y - 12 = 1{,}8(x - 5)$, que es $y = 1{,}8x + 3$"], ["La $y$ que se espera para $x = 6$", "$1{,}8 \\cdot 6 + 3 = 13{,}8$"]]],
  ["Un préstamo de 12 000 € al 4 % anual se devuelve en 5 cuotas anuales iguales.", [["La cuota", "$\\dfrac{12\\,000 \\cdot 0{,}04}{1 - 1{,}04^{-5}} \\approx 2695{,}53$ €"], ["Lo que se paga en total", "$5 \\cdot 2695{,}53 = 13\\,477{,}65$ €"], ["Los intereses que se pagan", "$13\\,477{,}65 - 12\\,000 = 1477{,}65$ €"], ["Los intereses del primer año", "El 4 % de 12 000 €: 480 €"], ["Lo que se debe después de la primera cuota", "$12\\,000 - (2695{,}53 - 480) = 9784{,}47$ €"]]]],
"2bach-ccss": [
  ["$f(x) = x^3 - 6x^2 + 9x$", [["Los cortes con los ejes", "$x(x - 3)^2 = 0 \\iff x = 0,\\ x = 3$. Son $(0, 0)$ y $(3, 0)$"], ["La monotonía", "$f'(x) = 3x^2 - 12x + 9 = 0 \\iff x = 1,\\ x = 3$. Creciente en $(-\\infty, 1)$ y en $(3, +\\infty)$, y decreciente en $(1, 3)$"], ["Los extremos relativos", "Máximo en $(1, 4)$ y mínimo en $(3, 0)$"], ["La curvatura y el punto de inflexión", "$f''(x) = 6x - 12$. Cóncava ($\\cap$) en $(-\\infty, 2)$ y convexa ($\\cup$) en $(2, +\\infty)$. P.I.: $(2, 2)$"], ["La recta tangente en $x = 2$", "$y - 2 = -3(x - 2)$, que es $y = -3x + 8$"], ["El área que encierra con el eje OX", "$\\displaystyle\\int_0^3 (x^3 - 6x^2 + 9x)\\,dx = \\dfrac{27}{4}$ u²"]]],
  ["$f(x) = \\dfrac{2x + 1}{x - 3}$", [["El dominio", "$\\mathbb{R} - \\{3\\}$"], ["Las asíntotas", "A.V.: $x = 3$. A.H.: $y = 2$"], ["Los cortes con los ejes", "$\\left(-\\dfrac12,\\ 0\\right)$ y $\\left(0,\\ -\\dfrac13\\right)$"], ["La derivada", "$f'(x) = \\dfrac{2(x - 3) - (2x + 1)}{(x - 3)^2} = \\dfrac{-7}{(x - 3)^2}$"], ["La monotonía", "$f'(x) < 0$: decreciente en $(-\\infty, 3)$ y en $(3, +\\infty)$. No tiene extremos relativos"], ["La recta tangente en $x = 4$", "$f(4) = 9$ y $f'(4) = -7$: $y = -7x + 37$"]]],
  ["$f(x) = \\begin{cases} x^2 + 1 & \\text{si } x \\le 1 \\\\ 3 - x & \\text{si } x > 1 \\end{cases}$", [["Si es continua en $x = 1$", "$f(1) = 2$ y los dos límites laterales valen 2: sí"], ["Si es derivable en $x = 1$", "$f'(1^-) = 2$ y $f'(1^+) = -1$: no"], ["La monotonía", "Decreciente en $(-\\infty, 0)$ y en $(1, +\\infty)$, y creciente en $(0, 1)$"], ["Los extremos relativos", "Mínimo en $(0, 1)$ y máximo en $(1, 2)$, aunque en $x = 1$ no es derivable"], ["$\\displaystyle\\int_0^2 f(x)\\,dx$", "Se parte en $x = 1$: $\\dfrac43 + \\dfrac32 = \\dfrac{17}{6}$"]]],
  ["El beneficio de una tienda, en euros, al vender $x$ unidades es $B(x) = -x^2 + 40x - 300$.", [["Qué pasa si no vende nada", "$B(0) = -300$: pierde 300 €"], ["Con cuántas unidades ni gana ni pierde", "$B(x) = 0 \\iff x = 10,\\ x = 30$"], ["Cuándo tiene beneficios", "Entre 10 y 30 unidades, porque la parábola es $\\cap$"], ["El beneficio máximo", "$B'(x) = -2x + 40 = 0 \\iff x = 20$. Son $B(20) = 100$ €"], ["Si con 15 unidades el beneficio está creciendo", "$B'(15) = 10 > 0$: sí"]]]],
"2bach-prob": [
  ["El 60 % de los alumnos estudia inglés, el 30 % estudia francés y el 20 %, los dos.", [["La probabilidad de que estudie alguno", "$P(I \\cup F) = 0{,}6 + 0{,}3 - 0{,}2 = 0{,}7$"], ["La probabilidad de que no estudie ninguno", "$1 - 0{,}7 = 0{,}3$"], ["La probabilidad de que estudie solo inglés", "$0{,}6 - 0{,}2 = 0{,}4$"], ["La probabilidad de que estudie inglés, sabiendo que estudia francés", "$P(I\\,|\\,F) = \\dfrac{0{,}2}{0{,}3} \\approx 0{,}6667$"], ["Si son independientes", "$0{,}6 \\cdot 0{,}3 = 0{,}18 \\neq 0{,}2$: no"], ["La probabilidad de que estudie francés, sabiendo que no estudia inglés", "$P(F\\,|\\,\\bar I) = \\dfrac{0{,}1}{0{,}4} = 0{,}25$"]]],
  ["La fábrica $A$ hace el 70 % de las piezas y la $B$, el 30 %. Son defectuosas el 2 % de las de $A$ y el 5 % de las de $B$.", [["La probabilidad de que una pieza sea de $A$ y defectuosa", "$0{,}7 \\cdot 0{,}02 = 0{,}014$"], ["La probabilidad de que sea defectuosa", "$P(D) = 0{,}014 + 0{,}3 \\cdot 0{,}05 = 0{,}029$"], ["La probabilidad de que no lo sea", "$1 - 0{,}029 = 0{,}971$"], ["Si es defectuosa, la probabilidad de que sea de $A$", "$P(A\\,|\\,D) = \\dfrac{0{,}014}{0{,}029} \\approx 0{,}4828$"], ["De qué fábrica es más fácil que venga una pieza defectuosa", "De $B$: $P(B\\,|\\,D) \\approx 1 - 0{,}4828 = 0{,}5172$"]]],
  ["La estatura de unos alumnos, en cm, sigue una $N(170;\\, 8)$. Se eligen muestras de 16.", [["La probabilidad de que un alumno mida menos de 178 cm", "$P(Z < 1) = 0{,}8413$"], ["La distribución de la media de la muestra", "$\\bar X \\sim N\\left(170;\\, \\dfrac{8}{\\sqrt{16}}\\right) = N(170;\\, 2)$"], ["La probabilidad de que la media sea menor que 172 cm", "$P(Z < 1) = 0{,}8413$"], ["La probabilidad de que la media pase de 173 cm", "$P(Z > 1{,}5) = 1 - 0{,}9332 = 0{,}0668$"], ["La probabilidad de que la media esté entre 168 y 172 cm", "$P(-1 < Z < 1) = 2 \\cdot 0{,}8413 - 1 = 0{,}6826$"]]],
  ["$X$ sigue una normal con $\\sigma = 8$. En una muestra de 64 datos, $\\bar x = 50$.", [["El error máximo al 95 %", "$E = 1{,}96 \\cdot \\dfrac{8}{\\sqrt{64}} = 1{,}96$"], ["El intervalo de confianza al 95 %", "$(48{,}04;\\; 51{,}96)$"], ["La amplitud de ese intervalo", "$2 \\cdot 1{,}96 = 3{,}92$"], ["El intervalo de confianza al 90 %", "$E = 1{,}645$: $(48{,}355;\\; 51{,}645)$"], ["Cuántos datos hacen falta para que el error sea menor que 1, al 95 %", "$\\sqrt n > 15{,}68 \\Rightarrow n > 245{,}86$. Como mínimo, 246"]]]]
};
L.sinp = Q;
L.pon("sinpregunta", {t: "Sin pregunta", g: "juego", d: "Aquí solo hay datos. Escribid todo lo que se pueda calcular con ellos. Después, mirad si coincide con esto.", f: function(m, dib, c){
  m.parentNode.style.display = "block"; m.className = "lb-co lb-sp"; var k = -1, n, q, E = L.el("p", "lb-pu"), A = L.el("p", "lb-av"), O = L.el("ol"), T; m.append(E, A, O);
  T = L.botones(m, [["Ver una", function(){ n++; pinta(); }], ["Otros datos", nueva, 1]]);
  function nueva(){ k = (k + 1) % Q[c].length; q = Q[c][k]; n = 0; E.innerHTML = L.tx(q[0]); O.innerHTML = ""; pinta(); }
  function pinta(){ if(n){ var z = q[1][n - 1]; O.append(L.el("li", "", "<details><summary>" + z[0] + "</summary><p>" + z[1] + "</p></details>")); } A.textContent = n ? "" : "¿Qué se puede calcular?"; A.hidden = n > 0; T[0].textContent = n ? "Ver otra" : "Ver una"; T[0].disabled = n >= q[1].length; }
  nueva(); }});
})();
