/* 2.º Bach CCSS · Para la PAU: cómo es y cómo se corrige el examen y, de cada tema, lo que quita décimas.
   «Para empezar» y «¿Dónde está el error?» están en sesion.js (kit/sesiones/2bach-ccss-repaso.txt), en el mismo orden de apartados.
   El examen: Orientaciones de la PAU de Andalucía para Matemáticas Aplicadas a las CCSS II, curso 2026-27. */
(function(){
var R = String.raw, ORI = "https://www.juntadeandalucia.es/economiaconocimientoempresasyuniversidad/sguit/examanes_anios_anteriores/selectividad/sel_2026-2027-Orientaciones_matematicas_aplicadas.pdf";
var fuente = '<p><a href="' + ORI + '" target="_blank" rel="noopener">Orientaciones de la PAU de Andalucía 2026-27</a></p>';
function lista(x){ return "<ul>" + x.map(function(l){ return "<li>" + l + "</li>"; }).join("") + "</ul>"; }
function tema(t, d, x){ return {t: t, d: d, f: [["Lo que quita décimas", lista(x)]], e: [], c: []}; }
K.tema("2.º Bachillerato CCSS", "2bach-ccss.html", "Para la PAU", "Cómo es el examen, cómo se corrige y los errores que quitan puntos en cada tema.", [
{t:"El examen", d:"Cómo es, cómo se corrige y cómo repartir los 90 minutos.", f:[
 ["La prueba", R`<p>4 ejercicios en <b>1 h 30 min</b>.</p>${TABLA([["Ejercicio","Temas","Puntos"],["1","Matrices, sistemas y programación lineal","3"],["2","Análisis","3"],["3 y 4","Probabilidad e inferencia","2 cada uno"]])}` + lista([
  "Algunos ejercicios llevan opción A y opción B; en el modelo de este curso, el 1 y el 3. Si haces las dos, solo se corrige la que aparezca primero.",
  "Puedes contestar en el orden que quieras y sin copiar los enunciados.",
  "Te dan la tabla de la normal. La calculadora, no programable, sin gráficos y que no guarde ni transmita datos."]) + fuente],
 ["Cómo se corrige", lista([
  "Cuentan el planteamiento y su desarrollo. Decir lo que harías, sin hacerlo, no puntúa.",
  "Todo justificado. Si un resultado sale de la calculadora, hay que escribir los pasos.",
  "Se valoran el orden, la claridad, la notación y la interpretación de la solución en su contexto.",
  "Un error de cálculo que no sea de concepto quita, como mucho, el <b>10 %</b> del ejercicio o del apartado.",
  "Las dos primeras faltas de ortografía no restan. Desde la tercera, <b>0,1 puntos</b> cada una, hasta 1 punto.",
  "Por la redacción y la presentación se pueden quitar hasta 0,5 puntos."]) + fuente],
 ["Dónde están los puntos", "<p>Así se reparten en el modelo oficial de este curso:</p>" + TABLA([["Ejercicio","Puntos"],["Problema con un sistema","plantear, 0,75; resolver, 1; contestar lo que piden, 0,5"],["Programación lineal","plantear, 1; recinto y vértices, 1; dónde se alcanza el máximo, 0,5; cuánto vale, 0,5"],["Área entre dos curvas","dibujo, 0,3; cálculo, 1"],["Probabilidad de un suceso","definir el suceso, 0,5; calcular, 0,5"],["Normal","definir el suceso y tipificar, 0,5; resultado, 0,25"],["Binomial con la normal","aproximar, 0,5; cuentas y respuesta, 0,75"],["Intervalo o tamaño de la muestra","plantear, 0,5; resolver, 0,5"]]) + "<p>Aunque falle una cuenta, el planteamiento bien escrito ya da puntos.</p>" + fuente],
 ["La notación del examen", TABLA([["Decimales","con punto: $7.5$ es 7 unidades y 5 décimas"],["$A^t$, $I_n$, $O$","traspuesta, identidad y matriz nula"],[R`$\ln x$ y $\log x$`,R`neperiano y decimal: $\log 10 = 1$`],["Discontinuidad","evitable, de salto finito o de salto infinito"],[R`Convexa, $\cup$`,"$f''(x) > 0$"],["Tabla normal, al revés","el valor más cercano o interpolando"],["Binomial con la normal",R`$np \ge 5$, $n(1-p) \ge 5$ y siempre corrección por continuidad`],["Muestra grande",R`$n \ge 30$`]]) + fuente],
 ["Los 90 minutos", "<p>8 minutos por punto y 10 para leer y repasar:</p>" + TABLA([["","Minutos"],["Leer todo y elegir A o B","5"],["Ejercicio 1 (3 puntos)","24"],["Ejercicio 2 (3 puntos)","24"],["Ejercicio 3 (2 puntos)","16"],["Ejercicio 4 (2 puntos)","16"],["Repasar","5"]]) + lista([
  "Si te atascas 5 minutos, deja hueco y sigue.",
  "Al repasar: ¿he contestado a lo que preguntan?, ¿tiene sentido el resultado?, ¿está la frase final?"])]], e:[], c:[]},
tema("Matrices", "Producto, inversa, ecuaciones y rango.", [
  "Di por qué se puede multiplicar: columnas de la primera igual a filas de la segunda.",
  R`Antes de escribir $A^{-1}$, comprueba que $|A| \ne 0$.`,
  "Despeja la ecuación con letras y sustituye al final.",
  R`Comprueba la inversa: $A \cdot A^{-1} = I$.`,
  "En un problema, di qué son las filas y qué son las columnas."]),
tema("Sistemas", "Plantear, clasificar y resolver.", [
  "Escribe qué es cada incógnita, con su unidad.",
  R`Para clasificar, los dos rangos y el teorema de Rouché-Frobenius.`,
  R`Si es S.C.I., la solución general, con $t \in \mathbb{R}$.`,
  "Con un parámetro, estudia uno por uno todos los valores que salen.",
  "Comprueba la solución en el enunciado, no solo en las ecuaciones, y acaba con una frase."]),
tema("Programación lineal", "Región, vértices y óptimo.", [
  R`No te dejes $x \ge 0$ e $y \ge 0$.`,
  "En el dibujo: el nombre de las rectas, los números en los ejes y la región marcada.",
  "Los vértices se calculan con su sistema, no se leen en el dibujo.",
  "Escribe el valor de $F$ en todos los vértices.",
  "En la respuesta, el óptimo y dónde se alcanza, con las unidades del problema."]),
tema("Límites y continuidad", "Asíntotas, continuidad y parámetros.", [
  R`Escribe la indeterminación antes de resolverla: $\left[\dfrac{0}{0}\right]$, $\left[\dfrac{\infty}{\infty}\right]$.`,
  "En la frontera, los dos laterales y $f(a)$, aunque parezca evidente.",
  "Di también por qué es continua dentro de cada trozo.",
  "Clasifica la discontinuidad y di por qué.",
  "Una asíntota es una recta: $y = 2$, no «2»."]),
tema("Derivadas", "Reglas, tangente, extremos y curvatura.", [
  "Antes de estudiar si es derivable en un punto, comprueba que es continua.",
  "En la tabla de signos van también los puntos que no son del dominio.",
  "De un extremo se dan las dos coordenadas y si es máximo o mínimo.",
  R`Que $f'(a) = 0$ no basta: mira el signo de $f'$ a los dos lados o el de $f''(a)$.`,
  "El crecimiento se da por intervalos, separados por «y».",
  "En un problema, contesta con una frase y con unidades."]),
tema("Integrales", "Primitivas, Barrow y áreas.", [
  "En la indefinida, $+\\,C$.",
  "Calcula los puntos de corte. No los leas en el dibujo.",
  "Di qué curva va por encima en cada trozo y por qué.",
  "En Barrow, $F(b) - F(a)$ con paréntesis.",
  R`El área, en $\text{u}^2$ o en la unidad del problema, y siempre positiva.`]),
tema("Probabilidad", "Sucesos, condicionada, total y Bayes.", [
  "Pon nombre a los sucesos antes de empezar.",
  "Escribe la fórmula, sustituye y calcula.",
  R`«De los que», «si» y «sabiendo que» ponen una condición: $P(A\,|\,B)$.`,
  "En el árbol, las ramas que salen de un mismo punto suman 1.",
  "Para decir si son independientes, enseña los dos números que comparas.",
  "Si sale más de 1 o menos de 0, hay un error."]),
tema("Binomial y normal", "Éxitos, tipificar y aproximar.", [
  "Escribe qué cuenta $X$ y qué distribución sigue.",
  "«Más de 3» empieza en 4. «Al menos 3» empieza en 3.",
  "Dibuja la campana y colorea lo que te piden.",
  "Si te dan la varianza, saca la raíz.",
  R`Al aproximar, comprueba $np \ge 5$ y $n(1 - p) \ge 5$ y corrige por continuidad.`]),
tema("Inferencia", "Media muestral, intervalos y tamaño.", [
  R`Di por qué $\bar X$ es normal: lo es la población o $n \ge 30$.`,
  R`Enseña de dónde sale $z_{\alpha/2}$.`,
  R`$\hat p$ es de la muestra y $p$, de la población.`,
  "La amplitud es el doble del error.",
  "El tamaño de la muestra, siempre hacia arriba.",
  "Interpreta el intervalo con una frase."])
]);
window.TEMA.num = 7; window.TEMA.control = 0;
})();
