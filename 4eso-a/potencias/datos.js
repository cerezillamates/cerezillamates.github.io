/* 4.º ESO A · Potencias y raíces */
(function(){
var R = String.raw, I = K.it, F = K.fl, C = K.co, A = K.ra, O = K.ob, n = L.n;
K.tema("4.º ESO A", "4eso-a.html", "Potencias y raíces", "Potencias de exponente entero y operaciones con raíces.", [
{t:"Potencias", d:"Exponente positivo, cero y negativo.",
 tp:[
 ["Calcular potencias", F(["¿Qué signo tiene?", "¿El exponente es negativo?", "Multiplico"]) + C(["Signo", TABLA([["$(-2)^4$","par: $16$"],["$(-2)^3$","impar: $-8$"],["$-2^4$","sin paréntesis: $-16$"]])], ["Exponente 0 y negativo", R`$$a^0 = 1 \qquad a^{-n} = \dfrac{1}{a^n}$$$$5^{-2} = \dfrac{1}{5^2} = \dfrac{1}{25}$$$$\left(\dfrac{2}{3}\right)^{-2} = \left(\dfrac{3}{2}\right)^2 = \dfrac{9}{4}$$`]) + O("Exponente negativo es dar la vuelta, no cambiar el signo."), 0,
  [["De todos los tipos", ...I("Calcula:", [["$(-3)^4$","$81$"],["$-3^4$","$-81$"],["$2^{-5}$",R`$\dfrac{1}{32}$`],[R`$\left(\dfrac{1}{4}\right)^{-3}$`,"$4^3 = 64$"],["$(-7)^0$","$1$"]])]]],
 ["Juntar en una sola potencia", C(["Misma base", R`$$a^m \cdot a^n = a^{m + n}$$$$a^m : a^n = a^{m - n}$$$$(a^m)^n = a^{m \cdot n}$$`], ["Mismo exponente", R`$$a^n \cdot b^n = (a \cdot b)^n$$$$a^n : b^n = (a : b)^n$$$$5^3 \cdot 2^3 = 10^3$$`]) + F(["Primero los paréntesis", "De izquierda a derecha", "Una sola potencia"]) + O("$2^3 + 2^4$ no se puede juntar: $8 + 16 = 24$."), 0,
  [["Una sola potencia", ...I("Escribe como una sola potencia:", [[R`$7^5 \cdot 7^{-2}$`,"$7^{5 - 2} = 7^3$"],["$3^4 : 3^{-1}$","$3^{4 + 1} = 3^5$"],[R`$(2^3)^4 \cdot 2^{-5}$`,"$2^{12 - 5} = 2^7$"],["$12^5 : 4^5$","$3^5$"]])]]],
 ["Con bases distintas", F(["Factorizo las bases", "Quito paréntesis", "Junto las que tienen la misma base"]) + C(["Así", R`$$\dfrac{4^3 \cdot 3^2}{6^2} = \dfrac{(2^2)^3 \cdot 3^2}{(2 \cdot 3)^2}$$$$\dfrac{2^6 \cdot 3^2}{2^2 \cdot 3^2} = 2^4 = 16$$`], ["De memoria", R`$$4 = 2^2 \quad 8 = 2^3 \quad 16 = 2^4$$$$9 = 3^2 \quad 27 = 3^3 \quad 25 = 5^2$$`]) + O("El exponente de fuera va a <b>todos</b> los factores del paréntesis."), 0,
  [["Simplificar", R`Simplifica: $\;\dfrac{8^2 \cdot 9^3}{6^5}$`, [R`$$\dfrac{(2^3)^2 \cdot (3^2)^3}{(2 \cdot 3)^5} = \dfrac{2^6 \cdot 3^6}{2^5 \cdot 3^5}$$`, R`$$2^{6-5} \cdot 3^{6-5} = 2 \cdot 3 = 6$$`]]]]],
 ojo:{ojo:["$2^3 = 8$, no $6$."], truco:["Al pasar una potencia de abajo arriba, el exponente cambia de signo."]},
 c:[
 I("Calcula:", [["$(-5)^2$","$25$"],["$-5^2$","$-25$"],["$(-1)^{15}$","$-1$"],["$10^{-3}$",R`$\dfrac{1}{1000} = 0,001$`]]),
 I("Calcula:", [["$4^{-2}$",R`$\dfrac{1}{16}$`],[R`$\left(\dfrac{3}{5}\right)^{-1}$`,R`$\dfrac{5}{3}$`],[R`$\left(\dfrac{1}{2}\right)^{-4}$`,"$2^4 = 16$"]]),
 I("Escribe como una sola potencia:", [[R`$5^3 \cdot 5^4$`,"$5^7$"],["$2^9 : 2^6$","$2^3$"],["$(3^2)^5$","$3^{10}$"]]),
 I("Escribe como una sola potencia:", [[R`$6^{-2} \cdot 6^5$`,"$6^3$"],["$10^4 : 10^{-3}$","$10^7$"],[R`$2^7 \cdot 5^7$`,"$10^7$"]]),
 [R`Simplifica: $\;\dfrac{x^5 \cdot x^{-2}}{x^4}$`, [R`$$x^{5 - 2 - 4} = x^{-1} = \dfrac{1}{x}$$`]],
 [R`Simplifica: $\;\dfrac{27^2 \cdot 2^5}{9^2 \cdot 4}$`, [R`$$\dfrac{3^6 \cdot 2^5}{3^4 \cdot 2^2} = 3^2 \cdot 2^3$$`, R`$$9 \cdot 8 = 72$$`]],
 [R`Calcula: $\;2^{-1} + 3^{-1}$`, [R`$$\dfrac{1}{2} + \dfrac{1}{3} = \dfrac{5}{6}$$`]],
 ["Una bacteria se divide en dos cada hora. Si hay $2^4$ bacterias, ¿cuántas habrá dentro de 6 horas? Escríbelo como potencia.", [R`Se multiplica por 2 seis veces.$$2^4 \cdot 2^6 = 2^{10}$$Habrá <b>$2^{10} = 1024$ bacterias</b>.`]]]},
{t:"Raíces", d:"Calcular, sacar factores, sumar y multiplicar.",
 tp:[
 ["Raíces y potencias", F(["Factorizo lo de dentro", "Divido el exponente entre el índice"], R`$\sqrt[n]{a^m} = a^{\frac{m}{n}}$`) + C(["Calcular", R`$$\sqrt[3]{64} = \sqrt[3]{2^6} = 2^2 = 4$$$$\sqrt{144} = 12$$`], ["Exponente en fracción", R`$$25^{\frac{1}{2}} = \sqrt{25} = 5$$$$8^{\frac{2}{3}} = \sqrt[3]{8^2} = \sqrt[3]{64} = 4$$`]) + O(R`$\sqrt{-9}$ no existe; $\sqrt[3]{-8} = -2$ sí.`), 0,
  [["En los dos sentidos", ...I("Calcula:", [[R`$\sqrt[3]{125}$`,R`$\sqrt[3]{5^3} = 5$`],[R`$\sqrt[4]{81}$`,R`$\sqrt[4]{3^4} = 3$`],[R`$36^{\frac{1}{2}}$`,R`$\sqrt{36} = 6$`],[R`$\sqrt[3]{-27}$`,"$-3$"]])]]],
 ["Sacar y meter factores", A(["Sacar", R`de dos en dos, si es cuadrada$$\sqrt{50} = \sqrt{2 \cdot 5^2} = 5\sqrt{2}$$`, "v"], ["Meter", R`elevo al índice$$3\sqrt{2} = \sqrt{3^2 \cdot 2} = \sqrt{18}$$`, "a"]) + C(["Con varios factores", R`$$\sqrt{360} = \sqrt{2^3 \cdot 3^2 \cdot 5}$$$$2 \cdot 3\sqrt{2 \cdot 5} = 6\sqrt{10}$$`], ["Raíz cúbica: de tres en tres", R`$$\sqrt[3]{54} = \sqrt[3]{2 \cdot 3^3} = 3\sqrt[3]{2}$$`]) + O("Los que salen, se multiplican."), 0,
  [["Sacar factores", ...I("Saca todos los factores que puedas:", [[R`$\sqrt{75}$`,R`$\sqrt{3 \cdot 5^2} = 5\sqrt{3}$`],[R`$\sqrt{128}$`,R`$\sqrt{2^7} = 2^3\sqrt{2} = 8\sqrt{2}$`],[R`$\sqrt[3]{40}$`,R`$\sqrt[3]{2^3 \cdot 5} = 2\sqrt[3]{5}$`]])]]],
 ["Operar con raíces", A(["Multiplicar y dividir", R`una sola raíz$$\sqrt{3} \cdot \sqrt{12} = \sqrt{36} = 6$$$$\sqrt{50} : \sqrt{2} = \sqrt{25} = 5$$`, "v"], ["Sumar y restar", R`solo raíces iguales$$\sqrt{12} + \sqrt{27}$$$$2\sqrt{3} + 3\sqrt{3} = 5\sqrt{3}$$`, "r"]) + F(["Saco factores", "¿Han quedado iguales?", "Sumo los de fuera"]) + O(R`$\sqrt{9} + \sqrt{16} = 7$, pero $\sqrt{25} = 5$.`), 0,
  [["Sumar", R`Simplifica: $\;\sqrt{8} + 3\sqrt{18} - \sqrt{50}$`, [R`$$\sqrt{8} = 2\sqrt{2} \qquad \sqrt{18} = 3\sqrt{2} \qquad \sqrt{50} = 5\sqrt{2}$$`, R`$$2\sqrt{2} + 3 \cdot 3\sqrt{2} - 5\sqrt{2}$$`, R`$$2\sqrt{2} + 9\sqrt{2} - 5\sqrt{2} = 6\sqrt{2}$$`]]]]],
 ojo:{ojo:["$2\\sqrt{3} + 5\\sqrt{2}$ se queda así: no son raíces iguales."], truco:["Comprueba con la calculadora el principio y el final."]},
 c:[
 I("Calcula:", [[R`$\sqrt{121}$`,"$11$"],[R`$\sqrt[5]{32}$`,"$2$"],[R`$\sqrt[3]{-64}$`,"$-4$"],[R`$16^{\frac{3}{4}}$`,R`$\sqrt[4]{16^3} = \sqrt[4]{2^{12}} = 2^3 = 8$`]]),
 I("Escribe como potencia o como raíz:", [[R`$\sqrt[3]{5}$`,R`$5^{\frac{1}{3}}$`],[R`$\sqrt{7^3}$`,R`$7^{\frac{3}{2}}$`],[R`$2^{\frac{3}{4}}$`,R`$\sqrt[4]{2^3} = \sqrt[4]{8}$`]]),
 I("Saca factores:", [[R`$\sqrt{20}$`,R`$2\sqrt{5}$`],[R`$\sqrt{98}$`,R`$7\sqrt{2}$`],[R`$\sqrt{180}$`,R`$\sqrt{2^2 \cdot 3^2 \cdot 5} = 6\sqrt{5}$`]]),
 I("Mete el número dentro de la raíz:", [[R`$2\sqrt{7}$`,R`$\sqrt{4 \cdot 7} = \sqrt{28}$`],[R`$5\sqrt{3}$`,R`$\sqrt{25 \cdot 3} = \sqrt{75}$`]]),
 I("Calcula:", [[R`$\sqrt{2} \cdot \sqrt{18}$`,R`$\sqrt{36} = 6$`],[R`$\sqrt{45} : \sqrt{5}$`,R`$\sqrt{9} = 3$`]]),
 [R`Simplifica: $\;4\sqrt{5} + \sqrt{20}$`, [R`$$4\sqrt{5} + 2\sqrt{5} = 6\sqrt{5}$$`]],
 [R`Simplifica: $\;\sqrt{48} - \sqrt{75} + 2\sqrt{3}$`, [R`$$4\sqrt{3} - 5\sqrt{3} + 2\sqrt{3} = \sqrt{3}$$`]],
 ["Un campo cuadrado tiene 1764 m² de área. ¿Cuántos metros de valla hacen falta para rodearlo?", [R`Lado:$$\sqrt{1764} = 42 \text{ m}$$`, R`$$42 \cdot 4 = 168$$Hacen falta <b>168 m</b> de valla.`]]]}
]);
})();
window.TEMA.num = 2;
