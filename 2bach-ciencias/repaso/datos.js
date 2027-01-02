/* 2.º Bach Ciencias · Para la PAU: cómo es y cómo se corrige el examen y, de cada tema, lo que quita décimas.
   «Para empezar» y «¿Dónde está el error?» están en sesion.js, en el mismo orden de apartados.
   El examen: Orientaciones de la PAU de Andalucía para Matemáticas II, curso 2026-27. */
(function(){
var R = String.raw, ORI = "https://www.juntadeandalucia.es/economiaconocimientoempresasyuniversidad/sguit/examanes_anios_anteriores/selectividad/sel_2026-2027-Orientaciones_matematicas.pdf";
var fuente = '<p><a href="' + ORI + '" target="_blank" rel="noopener">Orientaciones de la PAU de Andalucía 2026-27</a></p>';
function lista(x){ return "<ul>" + x.map(function(l){ return "<li>" + l + "</li>"; }).join("") + "</ul>"; }
function tema(t, d, x){ return {t: t, d: d, f: [["Lo que quita décimas", lista(x)]], e: [], c: []}; }
K.tema("2.º Bachillerato Ciencias", "2bach-ciencias.html", "Para la PAU", "Cómo es el examen, cómo se corrige y los errores que quitan puntos en cada tema.", [
{t:"El examen", d:"Cómo es, cómo se corrige y cómo repartir los 90 minutos.", f:[
 ["La prueba", "<p>Se hacen 5 ejercicios de <b>2 puntos</b> en <b>1 h 30 min</b>.</p>" + TABLA([["Ejercicio","¿Se elige?"],["1, 2 y 3","No: son obligatorios"],["4","Sí: 4.1 o 4.2"],["5","Sí: 5.1 o 5.2"]]) + lista([
  "De los 5: 2 de Análisis, 1 de Álgebra, 1 de Geometría y 1 de Probabilidad.",
  "Si haces las dos opciones, solo se corrige la primera.",
  "Te dan la tabla de la normal. La calculadora, no programable, sin gráficos y que no transmita datos. Puedes llevar regla."]) + fuente],
 ["Cómo se corrige", lista([
  "Hay que razonarlo todo. Un resultado sin justificar no vale.",
  "Los fallos de cálculo sencillos quitan, como mucho, <b>0,2 puntos</b> por ejercicio.",
  "Otros <b>0,2 puntos</b> de cada ejercicio son por el lenguaje matemático y la estrategia.",
  "Un mismo error no se descuenta dos veces.",
  "Las dos primeras faltas de ortografía no restan. Desde la tercera, <b>0,1 puntos</b> cada una.",
  "Por la presentación se pueden quitar hasta 0,5 puntos. Entre las dos cosas, 1 punto como máximo."]) + fuente],
 ["Dónde están los puntos", "<p>Así se reparten en el modelo oficial de este curso:</p>" + TABLA([["Ejercicio","De los 2 puntos"],["Probabilidad","cada apartado, 1; la mitad es el planteamiento"],["Puntos de una recta, volumen","plantear bien la ecuación, 1,5"],["Límite con L'Hôpital","decir la indeterminación, 0,25; primera derivada, 0,5; la primera letra, 0,25"],["Ecuación con matrices","despejar con letras, 0,5 de 0,75"],["Problema con un sistema","cada ecuación, 0,5"],["Integral definida","regla de Barrow, 0,5"],["Extremos absolutos","derivabilidad y puntos críticos, 1,5"]]) + "<p>El planteamiento vale más que el resultado: escríbelo siempre.</p>" + fuente],
 ["La notación del examen", TABLA([["$|A|$ o $\\det(A)$","determinante"],["$A^t$, $I$, $O$","traspuesta, identidad y matriz nula"],[R`$\ln x$ y $\log x$`,"neperiano y decimal"],[R`$\operatorname{sen}x$, $\operatorname{tg}x$, $\operatorname{arctg}x$`,"seno, tangente y arco tangente"],[R`Convexa, $\cup$`,"$f''(x) > 0$"],[R`$X^c$ o $\overline{X}$`,"suceso contrario"],[R`$P(X\,|\,Y)$ o $P(X/Y)$`,"probabilidad de $X$ si ha pasado $Y$"],["Probabilidades","con 4 cifras decimales"]]) + fuente],
 ["Los 90 minutos", "<p>16 minutos por ejercicio y 10 para leer y repasar:</p>" + TABLA([["","Minutos"],["Leer todo y elegir el 4 y el 5","5"],["Cada uno de los 5 ejercicios","16"],["Repasar","5"]]) + lista([
  "Empieza por el que mejor te salga: el orden da igual.",
  "Si te atascas 5 minutos, deja hueco y sigue.",
  "Al repasar: ¿he contestado a todo?, ¿tiene sentido el resultado?, ¿están las unidades?"])]], e:[], c:[]},
tema("Matrices", "Producto, determinantes, rango, inversa y ecuaciones.", [
  R`Antes de escribir $A^{-1}$, comprueba que $|A| \ne 0$.`,
  "Despeja la ecuación con letras y sustituye al final.",
  "En el producto importa el orden: di por qué lado multiplicas.",
  R`Con orden 3, $|kA| = k^3\,|A|$.`,
  "En las propiedades de los determinantes, escribe cuál usas en cada paso."]),
tema("Sistemas", "Discutir, resolver y plantear.", [
  "Di los dos rangos y el teorema de Rouché-Fröbenius en cada caso.",
  "Estudia uno por uno todos los valores que anulan el determinante.",
  R`Si es S.C.I., la solución general, con $t \in \mathbb{R}$.`,
  "En un problema, escribe qué es cada incógnita, con su unidad.",
  "Acaba con una frase que conteste a la pregunta."]),
tema("Geometría", "Rectas, planos, distancias, áreas y volúmenes.", [
  "Di de dónde sale cada vector: director de $r$, normal de $\\pi$.",
  R`$\vec u \cdot \vec n = 0$ no basta para decir «paralelos»: mira si la recta está dentro.`,
  "El valor absoluto de un área o de un volumen suele dar dos soluciones.",
  R`Triángulo: $\frac12$. Tetraedro: $\frac16$.`,
  "Usa letras distintas para el parámetro de cada recta."]),
tema("Límites y continuidad", "L'Hôpital, continuidad y derivabilidad.", [
  R`Escribe la indeterminación antes de usar L'Hôpital: $\left[\dfrac00\right]$, $\left[\dfrac\infty\infty\right]$.`,
  "Di por qué el numerador tiene que valer 0 cuando buscas una letra.",
  "En la frontera, los dos laterales y $f(a)$.",
  "Derivable: primero continua, y después las derivadas laterales iguales.",
  R`Una asíntota es una recta: $y = 2$, no «2».`]),
tema("Derivadas", "Tangente, extremos, curvatura y optimización.", [
  "En la tabla de signos van también los puntos que no son del dominio.",
  "De un extremo se dan las dos coordenadas y si es máximo o mínimo.",
  R`Que $f'(a) = 0$ no basta: mira el signo de $f'$ a los dos lados o el de $f''(a)$.`,
  "El crecimiento se da por intervalos, separados por «y en».",
  "En optimización, justifica que es máximo o mínimo y contesta con unidades.",
  "En un intervalo cerrado, compara también los bordes y los puntos sin derivada."]),
tema("Integrales", "Primitivas, Barrow, áreas y volúmenes.", [
  "En la indefinida, $+\\,C$.",
  "Al cambiar de variable, cambia $dx$ y los límites.",
  "Calcula los puntos de corte. No los leas en el dibujo.",
  "Di qué función va por encima en cada trozo y por qué.",
  R`El área, en $\text{u}^2$ y siempre positiva. El volumen, en $\text{u}^3$ y con $\pi$.`]),
tema("Probabilidad", "Sucesos, condicionada, total y Bayes.", [
  "Pon nombre a los sucesos antes de empezar.",
  "Escribe la fórmula, sustituye y calcula.",
  R`«De los que», «si» y «sabiendo que» ponen una condición: $P(A\,|\,B)$.`,
  "En el árbol, las ramas que salen de un mismo punto suman 1.",
  "Para decir si son independientes, enseña los dos números que comparas.",
  "Da el resultado con 4 decimales."]),
tema("Binomial y normal", "Éxitos, tipificar y aproximar.", [
  "Escribe qué cuenta $X$ y qué distribución sigue.",
  "«Más de 3» empieza en 4. «Al menos 3» empieza en 3.",
  "Dibuja la campana y colorea lo que te piden.",
  "Si te dan la varianza, saca la raíz.",
  R`Al aproximar, comprueba $np \ge 5$ y $n(1 - p) \ge 5$ y corrige por continuidad.`])
]);
window.TEMA.num = 6; window.TEMA.control = 0;
})();
