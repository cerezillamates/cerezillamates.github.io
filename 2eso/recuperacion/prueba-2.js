/* Recuperación de 2.º ESO · 2.ª prueba. Relación de actividades resuelta */
(function(){
var R = String.raw, E = REL.E;
var res = function(t){ return "<p class='r-res'>" + t + "</p>"; };
var D = function(t){ return "$\\displaystyle " + t + "$"; };
/* P("enunciado", "renglón", …): expresión y su cuenta */
var P = function(en){ var L = [].slice.call(arguments, 1); return [D(en), "$$\\begin{aligned}&" + L.join("\\\\&= ") + "\\end{aligned}$$"]; };
/* Q("ecuación", "renglón", …): renglones de una ecuación, alineados en el igual; [texto] intercala una frase */
var Q = function(en){ return [D(en.replace("&", "")), pasos([].slice.call(arguments, 1))]; };
function pasos(L){ var h = "", b = []; function cierra(){ if(b.length) h += E.apply(null, b); b = []; } L.forEach(function(x){ if(Array.isArray(x)){ cierra(); h += "<p>" + x[0] + "</p>"; } else b.push(x); }); cierra(); return h; }
var S = function(a, b){ return R`\left\{\begin{aligned}${a}\\${b}\end{aligned}\right.`; };
var sis = function(a, b){ return [D(S(a, b)), pasos([].slice.call(arguments, 2))]; };
REL.fichas["3eso:polinomios/4"] = "Fracciones algebraicas (3.º ESO)";
REL.pon({bloques:[
{t:"Polinomios", e:[
 {n:23, en:"Reduce:", th:"polinomios/3", c:2, a:[
  P("2(3x - 1) + 3(x + 2)", "6x - 2 + 3x + 6", "9x + 4"),
  P("3(x^2 - 2x - 1) - 2(x + 5)", "3x^2 - 6x - 3 - 2x - 10", "3x^2 - 8x - 13"),
  P("4(2x^2 - 5x + 3) - 3(x^2 + x + 1)", "8x^2 - 20x + 12 - 3x^2 - 3x - 3", "5x^2 - 23x + 9"),
  P("6(3x^2 - 4x + 4) - 5(3x^2 - 2x + 3)", "18x^2 - 24x + 24 - 15x^2 + 10x - 15", "3x^2 - 14x + 9")]},
 {n:24, en:"Multiplica:", th:"polinomios/3", c:2, sc:1, p:"Todos por todos.", a:[
  P(R`(x - 1) \cdot (2x - 3)`, "2x^2 - 3x - 2x + 3", "2x^2 - 5x + 3"),
  P(R`(3x - 2) \cdot (x - 5)`, "3x^2 - 15x - 2x + 10", "3x^2 - 17x + 10"),
  P(R`(2x + 3) \cdot (3x - 4)`, "6x^2 - 8x + 9x - 12", "6x^2 + x - 12"),
  P(R`(x + 1) \cdot (x^2 + x + 1)`, "x^3 + x^2 + x + x^2 + x + 1", "x^3 + 2x^2 + 2x + 1"),
  P(R`(3x + 2) \cdot (x^3 - 2x^2 + 5x + 1)`, "3x^4 - 6x^3 + 15x^2 + 3x + 2x^3 - 4x^2 + 10x + 2", "3x^4 - 4x^3 + 11x^2 + 13x + 2"),
  P(R`(x^2 - 2x - 3) \cdot (2x^3 - 5x^2 - 4x + 3)`, "2x^5 - 5x^4 - 4x^3 + 3x^2 - 4x^4 + 10x^3 + 8x^2 - 6x - 6x^3 + 15x^2 + 12x - 9", "2x^5 - 9x^4 + 26x^2 + 6x - 9")]},
 {n:26, en:"Calcula:", th:"polinomios/3", c:2, a:[
  P(R`(x^2 + 1) \cdot (x - 2)`, "x^3 - 2x^2 + x - 2"),
  P(R`(2x^2 - 1) \cdot (x^2 + 3)`, "2x^4 + 6x^2 - x^2 - 3", "2x^4 + 5x^2 - 3"),
  P(R`(2x - 3) \cdot (3x^3 - 2x + 2)`, "6x^4 - 4x^2 + 4x - 9x^3 + 6x - 6", "6x^4 - 9x^3 - 4x^2 + 10x - 6"),
  P(R`(x^2 + 2) \cdot (x^3 - 3x + 1)`, "x^5 - 3x^3 + x^2 + 2x^3 - 6x + 2", "x^5 - x^3 + x^2 - 6x + 2")]},
 {n:28, en:"Reduce:", th:"polinomios/3", c:2, p:"Primero los productos. El menos cambia todos los signos del paréntesis.", a:[
  P(R`(x + 1) \cdot (2x + 3) - 2 \cdot (x^2 + 1)`, "2x^2 + 3x + 2x + 3 - 2x^2 - 2", "5x + 1"),
  P(R`(2x - 5) \cdot (x + 2) + 3x \cdot (x + 2)`, "2x^2 + 4x - 5x - 10 + 3x^2 + 6x", "5x^2 + 5x - 10"),
  P(R`(x^2 - 3) \cdot (x + 1) - (x^2 + 5) \cdot (x - 2)`, "x^3 + x^2 - 3x - 3 - (x^3 - 2x^2 + 5x - 10)", "x^3 + x^2 - 3x - 3 - x^3 + 2x^2 - 5x + 10", "3x^2 - 8x + 7"),
  P(R`(4x + 3) \cdot (2x - 5) - (6x^2 - 10x - 12)`, "8x^2 - 20x + 6x - 15 - 6x^2 + 10x + 12", "2x^2 - 4x - 3")]},
 {n:31, en:"Extrae factor común:", th:"polinomios/4", c:4, a:[
  P("3x + 3y + 3z", "3(x + y + z)"), P("2x - 5xy + 3xz", "x(2 - 5y + 3z)"), P("a^2 + 3a", "a(a + 3)"), P("3a - 6b", "3(a - 2b)"),
  P("2x + 4y + 6z", "2(x + 2y + 3z)"), P("4x - 8x^2 + 12x^3", "4x(1 - 2x + 3x^2)"), P("9a + 6a^2 + 3a^3", "3a(3 + 2a + a^2)"), P("2a^2 - 5a^3 + a^4", "a^2(2 - 5a + a^2)")]},
 {n:34, en:"Descompón en factores:", th:"polinomios/4", p:"Primero, factor común. Después miro si queda una identidad notable.", a:[
  P("x^2 - 6x + 9", R`x^2 - 2 \cdot x \cdot 3 + 3^2`, "(x - 3)^2"), P("x^3 - 9x", "x(x^2 - 9)", "x(x + 3)(x - 3)"), P("3x^2 + 6x + 3", "3(x^2 + 2x + 1)", "3(x + 1)^2"),
  P("2x^3 - 12x^2 + 18x", "2x(x^2 - 6x + 9)", "2x(x - 3)^2"), P("x^4 - x^2", "x^2(x^2 - 1)", "x^2(x + 1)(x - 1)"), P("4x^2 + 4x + 1", R`(2x)^2 + 2 \cdot 2x \cdot 1 + 1^2`, "(2x + 1)^2")]},
 {n:35, en:"Saca factor común en el numerador y en el denominador y, después, simplifica:", th:"3eso:polinomios/4", a:[
  P(R`\dfrac{x}{x^2 + 2x}`, R`\dfrac{x}{x(x + 2)}`, R`\dfrac{1}{x + 2}`), P(R`\dfrac{2x^2 + 10x}{3x^3 + 15x^2}`, R`\dfrac{2x(x + 5)}{3x^2(x + 5)}`, R`\dfrac{2}{3x}`), P(R`\dfrac{2x^2 - 2x}{2x^3}`, R`\dfrac{2x(x - 1)}{2x^3}`, R`\dfrac{x - 1}{x^2}`)]},
 {n:9, en:"Calcula:", th:"polinomios/4", a:[
  P("(x - 3)^2", R`x^2 - 2 \cdot x \cdot 3 + 3^2`, "x^2 - 6x + 9"), P("(1 + 2x)^2", R`1^2 + 2 \cdot 1 \cdot 2x + (2x)^2`, "1 + 4x + 4x^2"), P(R`(x - 3) \cdot (x + 3)`, "x^2 - 3^2", "x^2 - 9")]},
 {n:10, en:"Saca factor común:", th:"polinomios/4", c:2, a:[P("3a^2 + 6a", "3a(a + 2)"), P("4x^3 + 6x^2 - 2x", "2x(2x^2 + 3x - 1)")]},
 {n:11, en:"Simplifica:", th:"3eso:polinomios/4", c:2, a:[P(R`\dfrac{3a}{3a^2 + 6a}`, R`\dfrac{3a}{3a(a + 2)}`, R`\dfrac{1}{a + 2}`), P(R`\dfrac{x^2 - 9}{x^2 - 6x + 9}`, R`\dfrac{(x + 3)(x - 3)}{(x - 3)^2}`, R`\dfrac{x + 3}{x - 3}`)]}]},
{t:"Ecuaciones de primer grado", e:[
 {n:6, en:"Elimina denominadores y resuelve:", th:"ecuaciones/2", a:[
  Q(R`1 - \dfrac{x + 1}{3} = 2x - \dfrac{1}{3}`, ["Multiplico todo por 3:"], "3 - (x + 1) &= 6x - 1", "3 - x - 1 &= 6x - 1", "-x - 6x &= -1 - 3 + 1", "-7x &= -3", R`x &= \dfrac{3}{7}`),
  Q(R`1 - \dfrac{1 - x}{3} = x + \dfrac{1}{2}`, ["Multiplico todo por 6:"], "6 - 2(1 - x) &= 6x + 3", "6 - 2 + 2x &= 6x + 3", "2x - 6x &= 3 - 6 + 2", "-4x &= -1", R`x &= \dfrac{1}{4}`),
  Q(R`\dfrac{3x - 1}{2} - 1 = 2x - 2`, ["Multiplico todo por 2:"], "3x - 1 - 2 &= 4x - 4", "3x - 4x &= -4 + 1 + 2", "-x &= -1", "x &= 1"),
  Q(R`x + \dfrac{2 - 3x}{5} = \dfrac{x}{2} + 1`, ["Multiplico todo por 10:"], "10x + 2(2 - 3x) &= 5x + 10", "10x + 4 - 6x &= 5x + 10", "4x - 5x &= 10 - 4", "-x &= 6", "x &= -6"),
  Q(R`2x + \dfrac{x - 3}{2} = \dfrac{x - 3}{4}`, ["Multiplico todo por 4:"], "8x + 2(x - 3) &= x - 3", "8x + 2x - 6 &= x - 3", "10x - x &= -3 + 6", "9x &= 3", R`x &= \dfrac{3}{9} = \dfrac{1}{3}`),
  Q(R`\dfrac{3x}{5} - 1 = x - \dfrac{x + 1}{2}`, ["Multiplico todo por 10:"], "6x - 10 &= 10x - 5(x + 1)", "6x - 10 &= 10x - 5x - 5", "6x - 5x &= -5 + 10", "x &= 5"),
  Q(R`\dfrac{x + 3}{5} - \dfrac{x - 6}{7} = 1`, ["Multiplico todo por 35:"], "7(x + 3) - 5(x - 6) &= 35", "7x + 21 - 5x + 30 &= 35", "2x &= 35 - 21 - 30", "2x &= -16", "x &= -8"),
  Q(R`\dfrac{1 - x}{3} - \dfrac{x - 1}{12} = \dfrac{3x - 1}{4}`, ["Multiplico todo por 12:"], "4(1 - x) - (x - 1) &= 3(3x - 1)", "4 - 4x - x + 1 &= 9x - 3", "-5x - 9x &= -3 - 5", "-14x &= -8", R`x &= \dfrac{8}{14} = \dfrac{4}{7}`)]},
 {n:7, en:"Resuelve las siguientes ecuaciones:", th:["ecuaciones/1","ecuaciones/2"], c:2, a:[
  Q("3x - 1 - 2x = 5(x + 1) - 3x", "x - 1 &= 5x + 5 - 3x", "x - 2x &= 5 + 1", "-x &= 6", "x &= -6"),
  Q("2(x + 5) + 3(x - 2) = 24", "2x + 10 + 3x - 6 &= 24", "5x &= 24 - 10 + 6", "5x &= 20", "x &= 4"),
  Q("2(3x - 2) - (x - 4) = 10", "6x - 4 - x + 4 &= 10", "5x &= 10", "x &= 2"),
  Q(R`\dfrac{x}{2} - \dfrac{2}{5} = \dfrac{x}{5} - \dfrac{1}{2}`, ["Multiplico todo por 10:"], "5x - 4 &= 2x - 5", "5x - 2x &= -5 + 4", "3x &= -1", R`x &= -\dfrac{1}{3}`),
  Q(R`\dfrac{5x - 1}{6} = \dfrac{1}{3}(4 + x) + 1`, ["Multiplico todo por 6:"], "5x - 1 &= 2(4 + x) + 6", "5x - 1 &= 8 + 2x + 6", "5x - 2x &= 14 + 1", "3x &= 15", "x &= 5"),
  Q(R`\dfrac{x - 3}{4} - \dfrac{x - 5}{6} = \dfrac{x - 2}{9}`, ["Multiplico todo por 36:"], "9(x - 3) - 6(x - 5) &= 4(x - 2)", "9x - 27 - 6x + 30 &= 4x - 8", "3x - 4x &= -8 + 27 - 30", "-x &= -11", "x &= 11"),
  Q(R`4(x - 2) + \dfrac{x + 7}{2} = 8(1 - x)`, ["Multiplico todo por 2:"], "8(x - 2) + x + 7 &= 16(1 - x)", "8x - 16 + x + 7 &= 16 - 16x", "9x + 16x &= 16 + 16 - 7", "25x &= 25", "x &= 1"),
  Q(R`\dfrac{x - 4}{5} + \dfrac{x + 3}{6} - \dfrac{x + 7}{2} = 1 + \dfrac{2(x - 6)}{3}`, ["Multiplico todo por 30:"], "6(x - 4) + 5(x + 3) - 15(x + 7) &= 30 + 20(x - 6)", "6x - 24 + 5x + 15 - 15x - 105 &= 30 + 20x - 120", "-4x - 114 &= 20x - 90", "-4x - 20x &= -90 + 114", "-24x &= 24", "x &= -1"),
  Q(R`\dfrac{1}{x + 1} = \dfrac{5}{2x - 4}`, ["Multiplico en cruz:"], "2x - 4 &= 5(x + 1)", "2x - 4 &= 5x + 5", "2x - 5x &= 5 + 4", "-3x &= 9", "x &= -3"),
  Q(R`x - \dfrac{1}{2} = \dfrac{5x}{8} - \dfrac{3}{4}`, ["Multiplico todo por 8:"], "8x - 4 &= 5x - 6", "8x - 5x &= -6 + 4", "3x &= -2", R`x &= -\dfrac{2}{3}`),
  Q(R`\dfrac{2}{3}\left(\dfrac{1}{2} - \dfrac{x + 1}{4}\right) = 4x`, ["Quito el paréntesis:"], R`\dfrac{2}{6} - \dfrac{2(x + 1)}{12} &= 4x`, ["Multiplico todo por 12:"], "4 - 2(x + 1) &= 48x", "4 - 2x - 2 &= 48x", "-2x - 48x &= -2", "-50x &= -2", R`x &= \dfrac{2}{50} = \dfrac{1}{25}`)]},
 {n:23, en:"Tres agricultores reciben una indemnización de 100 000 € por la expropiación de terrenos para la construcción de una autopista. ¿Cómo han de repartirse el dinero, sabiendo que el primero ha perdido el doble de terreno que el segundo, y este, el triple de terreno que el tercero?", th:"ecuaciones/4",
  s:"Tercero: $x$. Segundo: $3x$. Primero, el doble que el segundo: $6x$." + pasos([R`6x + 3x + x &= 100\,000`, R`10x &= 100\,000`, R`x &= 10\,000`]) + E(R`3 \cdot 10\,000 &= 30\,000`, R`6 \cdot 10\,000 &= 60\,000`) + res("El primero recibe 60 000 €, el segundo 30 000 € y el tercero 10 000 €.")},
 {n:29, en:"La edad de doña Adela es seis veces la de su nieto Juan, pero dentro de 8 años solo será el cuádruple. ¿Qué edad tiene cada uno?", th:"ecuaciones/4",
  s:"Hoy, Juan tiene $x$ años y Adela, $6x$. Dentro de 8 años tendrán $x + 8$ y $6x + 8$." + pasos(["6x + 8 &= 4(x + 8)", "6x + 8 &= 4x + 32", "2x &= 24", "x &= 12"]) + E(R`6 \cdot 12 &= 72`) + res("Juan tiene 12 años y doña Adela, 72.")},
 {n:38, en:R`Un fabricante de queso ha mezclado cierta cantidad de leche de vaca, a $0,50$ €/L, con otra cantidad de leche de oveja, a $0,80$ €/L, obteniendo 300 litros de mezcla a un precio medio de $0,70$ €/L. ¿Cuántos litros de cada tipo de leche empleó?`, th:"ecuaciones/4",
  s:"Leche de vaca: $x$ litros. Leche de oveja: $300 - x$ litros. Lo que cuestan las dos juntas es lo que cuesta la mezcla." + pasos([R`0,50x + 0,80(300 - x) &= 0,70 \cdot 300`, "0,50x + 240 - 0,80x &= 210", "-0,30x &= -30", "x &= 100"]) + E("300 - 100 &= 200") + res("Empleó 100 litros de leche de vaca y 200 de leche de oveja.")},
 {n:43, en:"Si el doble de un número se multiplica por ese mismo número disminuido en 5 unidades, da 12. ¿De qué número se trata?", th:["ecuaciones/4","ecuaciones/3"],
  s:"El número es $x$; su doble, $2x$; disminuido en 5, $x - 5$." + pasos(["2x(x - 5) &= 12", "2x^2 - 10x - 12 &= 0", "x^2 - 5x - 6 &= 0", R`x &= \dfrac{5 \pm \sqrt{25 + 24}}{2} = \dfrac{5 \pm 7}{2}`]) + "$x = 6$ y $x = -1$" + res("Puede ser el 6 o el −1: los dos cumplen el enunciado.")},
 {n:44, en:"Problemas:", th:"ecuaciones/4", c:1, a:[
  ["La suma de dos números es 44 y su diferencia es 8. Calcula dichos números.", "El menor es $x$ y el mayor, $x + 8$." + pasos(["x + x + 8 &= 44", "2x &= 36", "x &= 18"]) + E("18 + 8 &= 26") + res("Los números son 18 y 26.")],
  ["Juan tiene 28 años menos que su padre y 24 años más que su hijo. ¿Cuál es la edad de cada uno, sabiendo que entre los tres suman 100 años?", "Juan: $x$. Su padre: $x + 28$. Su hijo: $x - 24$." + pasos(["x + x + 28 + x - 24 &= 100", "3x + 4 &= 100", "3x &= 96", "x &= 32"]) + E("32 + 28 &= 60", "32 - 24 &= 8") + res("Juan tiene 32 años, su padre 60 y su hijo 8.")],
  ["Compro 5 bolígrafos y me sobran 2 €. Si hubiese necesitado comprar 9 bolígrafos, me habría faltado 1 €. ¿Cuánto cuesta un bolígrafo? ¿Cuánto dinero llevo?", "Un bolígrafo cuesta $x$. El dinero que llevo es el mismo en los dos casos." + pasos(["5x + 2 &= 9x - 1", "5x - 9x &= -1 - 2", "-4x &= -3", R`x &= \dfrac{3}{4} = 0,75`]) + E(R`5 \cdot 0,75 + 2 &= 5,75`) + res("Un bolígrafo cuesta 0,75 € y llevo 5,75 €.")],
  ["Un número es triple que otro y la diferencia de ambos es 26. ¿Cuáles son esos números?", "Los números son $x$ y $3x$." + pasos(["3x - x &= 26", "2x &= 26", "x &= 13"]) + E(R`3 \cdot 13 &= 39`) + res("Los números son 13 y 39.")],
  ["La mitad, el tercio y la cuarta parte de los años de una persona suman la edad que tiene más tres. Calcula la edad de dicha persona.", "Su edad es $x$." + pasos([R`\dfrac{x}{2} + \dfrac{x}{3} + \dfrac{x}{4} &= x + 3`, ["Multiplico todo por 12:"], "6x + 4x + 3x &= 12x + 36", "13x - 12x &= 36", "x &= 36"]) + res("Esa persona tiene 36 años.")],
  ["Un aula tiene el doble de largo que de ancho. Si el largo se disminuye en 6 m y el ancho se aumenta en 4 m, la superficie del aula no varía. ¿Cuáles son las dimensiones del aula?", "Ancho: $x$. Largo: $2x$. Las dos superficies son iguales." + pasos([R`2x \cdot x &= (2x - 6)(x + 4)`, "2x^2 &= 2x^2 + 8x - 6x - 24", "0 &= 2x - 24", "x &= 12"]) + E(R`2 \cdot 12 &= 24`) + res("El aula mide 24 m de largo y 12 m de ancho.")],
  ["Una madre tiene 40 años y su hijo 10. ¿Cuántos años han de transcurrir para que la edad de la madre sea el triple de la edad del hijo?", "Han de pasar $x$ años, y pasan para los dos." + pasos(["40 + x &= 3(10 + x)", "40 + x &= 30 + 3x", "-2x &= -10", "x &= 5"]) + res("Han de transcurrir 5 años.")],
  ["Si a la quinta parte de un número se le añaden 9 unidades, se obtiene la mitad del número. ¿De qué número se trata?", "El número es $x$." + pasos([R`\dfrac{x}{5} + 9 &= \dfrac{x}{2}`, ["Multiplico todo por 10:"], "2x + 90 &= 5x", "-3x &= -90", "x &= 30"]) + res("Se trata del 30.")],
  ["Dos ciudades, A y B, distan 285 km. Un coche sale de A hacia B a 110 km/h. A la vez sale de B hacia A un camión a 80 km/h. ¿Cuánto tardarán en encontrarse?", "Se encuentran a las $x$ horas. Entre los dos recorren los 285 km." + pasos(["110x + 80x &= 285", "190x &= 285", R`x &= \dfrac{285}{190} = 1,5`]) + res("Tardarán 1 hora y media en encontrarse.")],
  ["Un camión sale de cierta población, por una autopista, a 80 km/h. Una hora más tarde, sale en su persecución un coche a 120 km/h. ¿Cuánto tardará en alcanzarle?", "El coche tarda $x$ horas. El camión lleva una más: $x + 1$. Al alcanzarlo han recorrido lo mismo." + pasos(["120x &= 80(x + 1)", "120x &= 80x + 80", "40x &= 80", "x &= 2"]) + res("El coche tardará 2 horas en alcanzarle.")],
  ["Un hortelano planta dos tercios de su huerta de tomates y un quinto de pimientos. Si aún le quedan 400 m² sin cultivar, ¿cuál es la superficie total de la huerta?", "La huerta mide $x$ metros cuadrados." + pasos([R`\dfrac{2x}{3} + \dfrac{x}{5} + 400 &= x`, ["Multiplico todo por 15:"], "10x + 3x + 6000 &= 15x", "-2x &= -6000", "x &= 3000"]) + res("La superficie total de la huerta es de 3000 m².")]]}]},
{t:"Ecuaciones de segundo grado", e:[
 {n:1, en:"Resuelve las siguientes ecuaciones:", th:"ecuaciones/3", sc:2, a:[
  Q("2x^2 - 32 = 0", "2x^2 &= 32", "x^2 &= 16", R`x &= \pm 4`),
  Q("3x^2 + 75 = 0", "3x^2 &= -75", "x^2 &= -25", ["Ningún número al cuadrado da negativo: no tiene solución."]),
  Q("2x^2 - 4x = 0", "2x(x - 2) &= 0", ["$x = 0$ y $x = 2$"]),
  Q("x^2 - 12x = 0", "x(x - 12) &= 0", ["$x = 0$ y $x = 12$"]),
  Q("3x^2 - 5 = 70", "3x^2 &= 75", "x^2 &= 25", R`x &= \pm 5`),
  Q("x^2 - 4x + 3 = 0", R`x &= \dfrac{4 \pm \sqrt{16 - 12}}{2}`, R`x &= \dfrac{4 \pm 2}{2}`, ["$x = 3$ y $x = 1$"]),
  Q("5x^2 = 2000", "x^2 &= 400", R`x &= \pm 20`),
  Q("x^2 - 6 = 30", "x^2 &= 36", R`x &= \pm 6`),
  Q("3x = 4x^2", "3x - 4x^2 &= 0", "x(3 - 4x) &= 0", [R`$x = 0$ y $x = \dfrac{3}{4}$`]),
  Q("3x^2 - 5x + 2 = 0", R`x &= \dfrac{5 \pm \sqrt{25 - 24}}{6}`, R`x &= \dfrac{5 \pm 1}{6}`, [R`$x = 1$ y $x = \dfrac{2}{3}$`]),
  Q("(3x - 1)^2 = 0", "3x - 1 &= 0", "3x &= 1", R`x &= \dfrac{1}{3}`, ["Es una solución doble."]),
  Q("(x - 3)(x + 2) = 14", "x^2 + 2x - 3x - 6 &= 14", "x^2 - x - 20 &= 0", R`x &= \dfrac{1 \pm \sqrt{1 + 80}}{2} = \dfrac{1 \pm 9}{2}`, ["$x = 5$ y $x = -4$"]),
  Q(R`\dfrac{x^2}{2} + \dfrac{5x}{3} = x - \dfrac{1}{6}`, ["Multiplico todo por 6:"], "3x^2 + 10x &= 6x - 1", "3x^2 + 4x + 1 &= 0", R`x &= \dfrac{-4 \pm \sqrt{16 - 12}}{6} = \dfrac{-4 \pm 2}{6}`, [R`$x = -\dfrac{1}{3}$ y $x = -1$`]),
  Q("6x^2 - 7x + 2 = 0", R`x &= \dfrac{7 \pm \sqrt{49 - 48}}{12}`, R`x &= \dfrac{7 \pm 1}{12}`, [R`$x = \dfrac{2}{3}$ y $x = \dfrac{1}{2}$`]),
  Q("9x^2 + 6x + 1 = 0", R`x &= \dfrac{-6 \pm \sqrt{36 - 36}}{18}`, R`x &= \dfrac{-6}{18} = -\dfrac{1}{3}`, ["Es una solución doble."]),
  Q(R`\dfrac{x^2 - 1}{3} = \dfrac{x^2 - 2x + 1}{2}`, ["Multiplico todo por 6:"], "2(x^2 - 1) &= 3(x^2 - 2x + 1)", "2x^2 - 2 &= 3x^2 - 6x + 3", "-x^2 + 6x - 5 &= 0", "x^2 - 6x + 5 &= 0", R`x &= \dfrac{6 \pm \sqrt{36 - 20}}{2} = \dfrac{6 \pm 4}{2}`, ["$x = 5$ y $x = 1$"]),
  Q("3(x^2 - 1) - 4x = x^2 - 5", "3x^2 - 3 - 4x &= x^2 - 5", "2x^2 - 4x + 2 &= 0", "x^2 - 2x + 1 &= 0", R`x &= \dfrac{2 \pm \sqrt{4 - 4}}{2} = 1`, ["Es una solución doble."])]},
 {n:2, en:"Problemas:", th:["ecuaciones/4","ecuaciones/3"], c:1, a:[
  ["La suma de los cuadrados de dos números consecutivos es 265. Halla dichos números.", "Los números son $x$ y $x + 1$." + pasos(["x^2 + (x + 1)^2 &= 265", "x^2 + x^2 + 2x + 1 &= 265", "2x^2 + 2x - 264 &= 0", "x^2 + x - 132 &= 0", R`x &= \dfrac{-1 \pm \sqrt{1 + 528}}{2} = \dfrac{-1 \pm 23}{2}`]) + "$x = 11$ y $x = -12$" + res("Los números son 11 y 12, o también −12 y −11.")],
  ["Calcula dos números enteros consecutivos cuyo producto sea 1260.", "Los números son $x$ y $x + 1$." + pasos(["x(x + 1) &= 1260", "x^2 + x - 1260 &= 0", R`x &= \dfrac{-1 \pm \sqrt{1 + 5040}}{2} = \dfrac{-1 \pm 71}{2}`]) + "$x = 35$ y $x = -36$" + res("Los números son 35 y 36, o también −36 y −35.")],
  ["Para cercar una parcela rectangular de 1000 m² de superficie se han necesitado 140 m de alambrada. ¿Cuáles son sus dimensiones?", "Largo más ancho es la mitad del perímetro, 70 m. Si un lado es $x$, el otro es $70 - x$." + pasos(["x(70 - x) &= 1000", "70x - x^2 &= 1000", "x^2 - 70x + 1000 &= 0", R`x &= \dfrac{70 \pm \sqrt{4900 - 4000}}{2} = \dfrac{70 \pm 30}{2}`]) + "$x = 50$ y $x = 20$" + res("La parcela mide 50 m de largo y 20 m de ancho.")],
  ["Calcula la longitud de los catetos de un triángulo rectángulo isósceles de área 50 m².", "Los dos catetos miden $x$." + pasos([R`\dfrac{x \cdot x}{2} &= 50`, "x^2 &= 100", R`x &= \pm 10`]) + "Una longitud no puede ser negativa." + res("Los catetos miden 10 m.")]]}]},
{t:"Sistemas de ecuaciones", e:[
 {n:6, en:"Resuelve por el método que te parezca más adecuado:", th:"sistemas/1", a:[
  sis("2y &= x + 8", "y &= 2x + 10", ["<b>Sustitución.</b> La $y$ ya está despejada."], "2(2x + 10) &= x + 8", "4x + 20 &= x + 8", "3x &= -12", "x &= -4", [R`$y = 2 \cdot (-4) + 10 = 2$`], ["<b>$x = -4$, $y = 2$</b>"]),
  sis("x + y &= -4", "2x + y &= -1", ["<b>Reducción.</b> A la segunda le resto la primera."], "x &= 3", ["Sustituyo en la primera:"], "3 + y &= -4", "y &= -7", ["<b>$x = 3$, $y = -7$</b>"]),
  sis("x + 2y &= -5", "x - 3y &= 5", ["<b>Reducción.</b> A la primera le resto la segunda."], "5y &= -10", "y &= -2", ["Sustituyo en la primera:"], "x - 4 &= -5", "x &= -1", ["<b>$x = -1$, $y = -2$</b>"]),
  sis("3x - y &= 1", "5x + 2y &= 9", ["<b>Sustitución.</b> Despejo la $y$ de la primera: $y = 3x - 1$"], "5x + 2(3x - 1) &= 9", "5x + 6x - 2 &= 9", "11x &= 11", "x &= 1", [R`$y = 3 \cdot 1 - 1 = 2$`], ["<b>$x = 1$, $y = 2$</b>"]),
  sis("6x - 2y &= 0", "3x - 5y &= 12", ["<b>Sustitución.</b> De la primera, $y = 3x$"], R`3x - 5 \cdot 3x &= 12`, "-12x &= 12", "x &= -1", [R`$y = 3 \cdot (-1) = -3$`], ["<b>$x = -1$, $y = -3$</b>"]),
  sis("7x - 5y &= 10", "2x - 3y &= -5", ["<b>Reducción.</b> Multiplico la primera por 3 y la segunda por $-5$, y sumo."], "21x - 15y &= 30", "-10x + 15y &= 25", ["Al sumar se va la $y$:"], "11x &= 55", "x &= 5", ["Sustituyo en la segunda:"], "10 - 3y &= -5", "-3y &= -15", "y &= 5", ["<b>$x = 5$, $y = 5$</b>"])]},
 {n:8, en:"Resuelve los siguientes sistemas:", th:"sistemas/1", p:"Primero arreglo cada ecuación hasta dejarla con las letras a un lado y el número al otro.", a:[
  sis("2(3x + y) + x &= 4(x + 1)", "6(x - 2) + y &= 2(y - 1) + 3", ["Primera:"], "6x + 2y + x &= 4x + 4", "3x + 2y &= 4", ["Segunda:"], "6x - 12 + y &= 2y - 2 + 3", "6x - y &= 13", ["<b>Sustitución.</b> De la segunda, $y = 6x - 13$"], "3x + 2(6x - 13) &= 4", "15x &= 30", "x &= 2", [R`$y = 6 \cdot 2 - 13 = -1$`], ["<b>$x = 2$, $y = -1$</b>"]),
  sis("5(2x + 1) &= 4(x - y) - 1", R`\dfrac{x - y}{2} &= \dfrac{x + 5}{3}`, ["Primera:"], "10x + 5 &= 4x - 4y - 1", "6x + 4y &= -6", "3x + 2y &= -3", ["Segunda, multiplico todo por 6:"], "3(x - y) &= 2(x + 5)", "3x - 3y &= 2x + 10", "x - 3y &= 10", ["<b>Sustitución.</b> De la segunda, $x = 3y + 10$"], "3(3y + 10) + 2y &= -3", "11y &= -33", "y &= -3", [R`$x = 3 \cdot (-3) + 10 = 1$`], ["<b>$x = 1$, $y = -3$</b>"]),
  sis(R`\dfrac{x - 4}{2} - \dfrac{y - 5}{3} &= 0`, R`\dfrac{x}{3} + \dfrac{y}{4} &= 2x - y`, ["Primera, multiplico todo por 6:"], "3(x - 4) - 2(y - 5) &= 0", "3x - 12 - 2y + 10 &= 0", "3x - 2y &= 2", ["Segunda, multiplico todo por 12:"], "4x + 3y &= 24x - 12y", "-20x + 15y &= 0", "-4x + 3y &= 0", [R`<b>Sustitución.</b> De la segunda, $y = \dfrac{4x}{3}$`], R`3x - 2 \cdot \dfrac{4x}{3} &= 2`, ["Multiplico todo por 3:"], "9x - 8x &= 6", "x &= 6", [R`$y = \dfrac{4 \cdot 6}{3} = 8$`], ["<b>$x = 6$, $y = 8$</b>"])]},
 {n:10, en:"Calcula dos números sabiendo que su diferencia es 16 y que el doble del menor sobrepasa en cinco unidades al mayor.", th:"sistemas/2",
  s:"El mayor es $x$ y el menor, $y$.$$" + S("x - y &= 16", "2y &= x + 5") + "$$De la primera, $x = y + 16$" + pasos(["2y &= y + 16 + 5", "y &= 21"]) + E("x &= 21 + 16 = 37") + res("Los números son 37 y 21.")},
 {n:14, en:R`En cierta cafetería, por dos cafés y un refresco nos cobraron el otro día $2,70$ €. Hoy hemos tomado un café y tres refrescos, y nos han cobrado $4,10$ €. ¿Cuánto cuesta un café? ¿Y un refresco?`, th:"sistemas/2",
  s:"Un café cuesta $x$ y un refresco, $y$.$$" + S("2x + y &= 2,70", "x + 3y &= 4,10") + "$$De la primera, $y = 2,70 - 2x$" + pasos(["x + 3(2,70 - 2x) &= 4,10", "x + 8,10 - 6x &= 4,10", "-5x &= -4", "x &= 0,80"]) + E(R`y &= 2,70 - 2 \cdot 0,80 = 1,10`) + res("Un café cuesta 0,80 € y un refresco, 1,10 €.")},
 {n:18, en:"Una tienda de artículos para el hogar pone a la venta 100 juegos de cama a 70 € el juego. Cuando lleva vendida una buena parte, los rebaja a 50 €, continuando la venta hasta que se agotan. La recaudación total ha sido de 6600 €. ¿Cuántos juegos ha vendido sin rebajar y cuántos rebajados?", th:"sistemas/2",
  s:"Sin rebajar, $x$; rebajados, $y$.$$" + S("x + y &= 100", "70x + 50y &= 6600") + "$$De la primera, $y = 100 - x$" + pasos(["70x + 50(100 - x) &= 6600", "70x + 5000 - 50x &= 6600", "20x &= 1600", "x &= 80"]) + E("y &= 100 - 80 = 20") + res("Ha vendido 80 juegos sin rebajar y 20 rebajados.")},
 {n:19, en:"Un frutero pone a la venta 80 kg de cerezas. Al cabo de unos días ha vendido la mayor parte, pero considera que la mercancía restante no está en buenas condiciones y la retira. Sabiendo que por cada kilo vendido ha ganado 1 €, que por cada kilo retirado ha perdido 2 € y que la ganancia ha sido de 56 €, ¿cuántos kilos ha vendido y cuántos ha retirado?", th:"sistemas/2",
  s:"Kilos vendidos, $x$; retirados, $y$.$$" + S("x + y &= 80", "x - 2y &= 56") + "$$A la primera le resto la segunda." + pasos(["3y &= 24", "y &= 8"]) + E("x &= 80 - 8 = 72") + res("Ha vendido 72 kg y ha retirado 8 kg.")},
 {n:23, en:"Cristina tiene el triple de edad que su prima María, pero dentro de diez años solo tendrá el doble. ¿Cuál es la edad de cada una?", th:"sistemas/2",
  s:'<table class="r-cua"><tr><th></th><th>Hoy</th><th>Dentro de 10 años</th></tr><tr><td>Cristina</td><td>$x$</td><td>$x + 10$</td></tr><tr><td>María</td><td>$y$</td><td>$y + 10$</td></tr></table>$$' + S("x &= 3y", "x + 10 &= 2(y + 10)") + "$$Pongo $3y$ en lugar de $x$." + pasos(["3y + 10 &= 2y + 20", "y &= 10"]) + E(R`x &= 3 \cdot 10 = 30`) + res("Cristina tiene 30 años y María, 10.")},
 {n:9, en:R`En la cafetería, ayer pagamos 3 € por dos cafés y una tostada. Sin embargo, hoy nos han cobrado $6,30$ € por tres cafés y tres tostadas. ¿Cuánto cuesta un café y cuánto una tostada?`, th:"sistemas/2",
  s:"Un café cuesta $x$ y una tostada, $y$.$$" + S("2x + y &= 3", "3x + 3y &= 6,30") + "$$Divido la segunda entre 3 y se la resto a la primera." + pasos(["x + y &= 2,10"]) + pasos(["x &= 3 - 2,10 = 0,90"]) + E("y &= 2,10 - 0,90 = 1,20") + res("Un café cuesta 0,90 € y una tostada, 1,20 €.")},
 {n:"10 bis", en:"La base de un rectángulo es 8 cm más larga que la altura y el perímetro mide 42 cm. Calcula las dimensiones del rectángulo.", th:"sistemas/2",
  s:"Base, $x$; altura, $y$.$$" + S("x &= y + 8", "2x + 2y &= 42") + "$$Pongo $y + 8$ en lugar de $x$." + pasos(["2(y + 8) + 2y &= 42", "4y + 16 &= 42", "4y &= 26", "y &= 6,5"]) + E("x &= 6,5 + 8 = 14,5") + res("El rectángulo mide 14,5 cm de base y 6,5 cm de altura.")},
 {n:11, en:"Calcula dos números sabiendo que la suma de ambos es 81 y su diferencia es 19.", th:"sistemas/2",
  s:"El mayor es $x$ y el menor, $y$.$$" + S("x + y &= 81", "x - y &= 19") + "$$Sumo las dos ecuaciones." + pasos(["2x &= 100", "x &= 50"]) + E("y &= 81 - 50 = 31") + res("Los números son 50 y 31.")},
 {n:12, en:R`Entre Pedro y yo tenemos 12 €. Si yo le diera $1,70$ €, él tendría el doble que yo. ¿Cuánto tenemos cada uno?`, th:"sistemas/2",
  s:"Yo tengo $x$ y Pedro, $y$. Si le doy 1,70 €, yo los pierdo y él los gana.$$" + S("x + y &= 12", "y + 1,70 &= 2(x - 1,70)") + "$$De la primera, $y = 12 - x$" + pasos(["12 - x + 1,70 &= 2x - 3,40", "-3x &= -17,10", "x &= 5,70"]) + E("y &= 12 - 5,70 = 6,30") + res("Yo tengo 5,70 € y Pedro, 6,30 €.")},
 {n:13, en:"María tiene el triple de años que su hermana Rosa, pero dentro de 5 años solo tendrá el doble. ¿Cuál es la edad de cada una?", th:"sistemas/2",
  s:"Hoy, María tiene $x$ años y Rosa, $y$.$$" + S("x &= 3y", "x + 5 &= 2(y + 5)") + "$$Pongo $3y$ en lugar de $x$." + pasos(["3y + 5 &= 2y + 10", "y &= 5"]) + E(R`x &= 3 \cdot 5 = 15`) + res("María tiene 15 años y Rosa, 5.")},
 {n:"14 bis", en:"En una granja, entre gallinas y conejos, hay 100 cabezas y 252 patas. ¿Cuántas gallinas y cuántos conejos hay en la granja?", th:"sistemas/2",
  s:"Gallinas, $x$; conejos, $y$. Una gallina tiene 2 patas y un conejo, 4.$$" + S("x + y &= 100", "2x + 4y &= 252") + "$$De la primera, $x = 100 - y$" + pasos(["2(100 - y) + 4y &= 252", "200 + 2y &= 252", "2y &= 52", "y &= 26"]) + E("x &= 100 - 26 = 74") + res("En la granja hay 74 gallinas y 26 conejos.")}]}
]});
})();
