/* Batería de 20 para el examen */
(function(){
var B = K.bat, f = (a, b) => `$${K.fr(a,b)}$`, u = "Paréntesis, multiplicaciones y divisiones, y al final sumas y restas.";
function op(a, s, ap, m1, m2, pista){ var p = K.op(s), r = K.res; B(ap, "Calcula y simplifica:"+K.ltex(s).replace(/^\$/,"$$$$").replace(/\$$/,"$$$$"), p, a, [f(r.n,r.d), m1, m2], "", pista || u); }
B(1,"¿Cuál es la fracción irreducible de $\\dfrac{54}{72}$?",["El MCD de 54 y 72 es 18.$$\\dfrac{54}{72} = \\dfrac{3}{4}$$"],"Simplificar",[f(3,4),f(6,8),f(2,3)],"","Divide entre el MCD.");
B(1,"Calcula y simplifica:$$\\dfrac{1}{6} - \\dfrac{5}{8}$$",K.suma("1/6 - 5/8"),"Restar",[f(-11,24),f(11,24),f(-4,2)],"","El mcm de 6 y 8 es 24. Cuidado con el signo.");
op("Multiplicar","(-3/5)*10/9",1,f(2,3),f(-13,45),"Signos distintos, menos.");
op("Dividir","(-3/4) : (-9/8)",1,f(-2,3),f(27,32),"En cruz, y signos iguales, más.");
B(1,"¿Cuál es el orden correcto?",["Con denominador 20: $-\\dfrac{15}{20}$, $-\\dfrac{14}{20}$ y $\\dfrac{4}{20}$.","$$-\\dfrac{3}{4} < -\\dfrac{7}{10} < \\dfrac{1}{5}$$"],"Ordenar",["$-\\dfrac{3}{4} < -\\dfrac{7}{10} < \\dfrac{1}{5}$","$-\\dfrac{7}{10} < -\\dfrac{3}{4} < \\dfrac{1}{5}$","$\\dfrac{1}{5} < -\\dfrac{7}{10} < -\\dfrac{3}{4}$"],"","Pasa a denominador 20 y piensa en la recta.");
op("Combinadas","1/3 + 2/3 * 3/4",2,f(3,4),f(1,2));
op("Combinadas","5/2 - 3/4 : 1/2",2,f(7,2),f(17,8));
op("Con paréntesis","(3/4 + 1/6) * 12/11",2,f(41,44),f(12,11));
op("Con corchetes","2 : [1 - (1/2 - 1/4)]",2,f(8,1),f(3,2));
op("Con corchetes","1/2 + [3/5 * (2 - 1/3)]",2,f(1,2),f(11,6));
B(3,"Los $\\dfrac{3}{8}$ de una finca son 45 hectáreas. ¿Cuántas hectáreas tiene la finca?",["Conozco la parte. "+K.total(3,8,45,"ha"), "La finca tiene <b>120 hectáreas</b>."],"El total",120,"ha","45 es la parte, no el total.");
B(3,"Un depósito de 24 000 litros gasta $\\dfrac{3}{8}$ en una semana. ¿Cuántos litros quedan?",["Gasta:"+K.de(3,8,24000,"L"),"Quedan:$$24\\,000 - 9000 = 15\\,000 \\text{ L}$$", "Quedan <b>15 000 litros</b>."],"Fracción de una cantidad",15000,"L","Pregunta por lo que queda.");
B(3,"¿Cuántas botellas de $\\dfrac{3}{4}$ de litro se llenan con un bidón de 60 litros?",["$$60 : \\dfrac{3}{4} = \\dfrac{60 \\cdot 4}{3} = \\dfrac{240}{3} = 80$$", "Se llenan <b>80 botellas</b>."],"¿Cuántas veces cabe?",80,"botellas","Es una división.");
B(3,"Los $\\dfrac{4}{5}$ de un viaje cuestan 200 €. ¿Cuánto cuestan los $\\dfrac{3}{10}$ del viaje?",["Primero el total. "+K.total(4,5,200,"€"),"Ahora $\\dfrac{3}{10}$."+K.de(3,10,250,"€"), "Esa parte del viaje cuesta <b>75 €</b>."],"Primero el total",75,"€","Calcula antes lo que cuesta el viaje entero.");
B(3,"Imane estudia 150 minutos. Dedica $\\dfrac{1}{3}$ a Matemáticas y $\\dfrac{1}{5}$ a Ciencias. ¿Cuántos minutos le quedan para el resto?",["Matemáticas: $150 : 3 = 50$. Ciencias: $150 : 5 = 30$.","$$150 - 50 - 30 = 70 \\text{ min}$$", "Le quedan <b>70 minutos</b>."],"Fracción de una cantidad",70,"min","Calcula los minutos de cada una y réstalos.");
B(4,"He gastado $\\dfrac{3}{7}$ de mi dinero y me quedan 32 €. ¿Cuánto tenía?",["Me quedan $1 - \\dfrac{3}{7} = \\dfrac{4}{7}$. "+K.total(4,7,32,"€"), "Tenía <b>56 €</b>."],"Lo que queda",56,"€","¿Qué fracción son los 32 €?");
B(4,"Tres pueblos repueblan un monte. Uno se encarga de $\\dfrac{2}{5}$ y otro de $\\dfrac{3}{8}$. ¿Qué parte le toca al tercero?",["$$\\dfrac{2}{5} + \\dfrac{3}{8} = \\dfrac{16}{40} + \\dfrac{15}{40} = \\dfrac{31}{40}$$","$$1 - \\dfrac{31}{40} = \\dfrac{9}{40}$$Al tercero le tocan $\\dfrac{9}{40}$ del monte."],"El resto",[f(9,40),f(31,40),f(8,13)],"","Suma las dos y réstalo de 1.");
B(4,"Un profesor ha corregido $\\dfrac{2}{5}$ de los exámenes el lunes y $\\dfrac{1}{4}$ el martes. Le quedan 42. ¿Cuántos exámenes tenía?",["$$\\dfrac{2}{5} + \\dfrac{1}{4} = \\dfrac{8}{20} + \\dfrac{5}{20} = \\dfrac{13}{20}$$","Quedan $1 - \\dfrac{13}{20} = \\dfrac{7}{20}$. "+K.total(7,20,42,"exámenes"), "Tenía <b>120 exámenes</b>."],"El resto",120,"exámenes","Busca qué fracción son los 42.");
B(4,"Una bici y un casco cuestan juntos 280 €. El casco cuesta $\\dfrac{1}{6}$ del precio de la bici. ¿Cuánto cuesta la bici?",["La bici son 6 partes y el casco, 1: en total 7 partes.$$280 : 7 = 40 \\text{ €}$$","$$6 \\cdot 40 = 240 \\text{ €}$$", "La bici cuesta <b>240 €</b>."],"En partes",240,"€","Bici: 6 partes. Casco: 1 parte.");
B(4,"De una tarta se come $\\dfrac{1}{3}$ y después la mitad <b>de lo que queda</b>. ¿Qué fracción sobra?",["Quedan $1 - \\dfrac{1}{3} = \\dfrac{2}{3}$.","Se come la mitad y sobra la otra mitad.$$\\dfrac{1}{2} \\cdot \\dfrac{2}{3} = \\dfrac{2}{6} = \\dfrac{1}{3}$$Sobra $\\dfrac{1}{3}$ de la tarta."],"De lo que queda",[f(1,3),f(1,6),f(1,2)],"","La mitad es de lo que queda, no del total.");
})();
