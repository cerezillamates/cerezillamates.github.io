"""porcentajes4b.py : 4.º ESO B, Números reales: apartado 4, Porcentajes (los de «Reales, conjuntos y porcentajes» de Mercedes). Ya está en la web: no volver a ejecutar."""
from lib import T,cambia
N='4eso/numeros/'
# ---------- lo que hacen en clase
cambia(N+'datos.js', r'''Al redondear hacia arriba, sobra <b>1 céntimo</b>.`]]]}
]);''', r'''Al redondear hacia arriba, sobra <b>1 céntimo</b>.`]]]},
{t:"Porcentajes", d:"Subir, bajar, encadenar cambios y volver al principio.",
 f:[], e:[], o:[],
 c:[
 I("Escribe el índice de variación:", [["Sube un 3 %","$1,03$"],["Baja un 12 %","$0,88$"],["Sube un 110 %","$2,1$"]]),
 ["Un alquiler de 650 € sube un 2,4 %. ¿De cuánto es ahora?", [R`$$650 \cdot 1,024 = 665,6$$Es de <b>665,60 €</b>.`]],
 ["Una bici rebajada un 35 % cuesta 273 €. ¿Cuánto costaba?", [R`$$\dfrac{273}{0,65} = 420$$Costaba <b>420 €</b>.`]],
 ["En una factura de ropa hay 10,50 € de IVA, que es el 21 % del precio. ¿Cuánto se paga en total?", [R`$$0,21 \cdot x = 10,5$$$$x = 50$$`, R`$$50 + 10,5 = 60,5$$Se pagan <b>60,50 €</b>.`]],
 ["La cuenta de un restaurante es de 32 € y, con la tarjeta de socio, se pagan 27,20 €. ¿Qué descuento hace la tarjeta?", [R`$$\dfrac{27,2}{32} = 0,85$$Un <b>15 %</b>.`]],
 ["El 70 % de los estudiantes de un instituto va a una excursión y, de ellos, el 20 % se marea en el autobús. ¿Qué tanto por ciento del instituto se marea?", [R`$$0,7 \cdot 0,2 = 0,14$$El <b>14 %</b>.`]],
 ["El precio del aceite sube un 30 % y después baja un 30 %. ¿Se queda igual?", [R`$$1,3 \cdot 0,7 = 0,91$$No: en total, baja un <b>9 %</b>.`]],
 ["Una tienda sube un 20 % lo que le cuesta cada cosa y después le suma el IVA del 21 %. ¿Cuánto le costó algo que vende a 43,56 €?", [R`$$1,2 \cdot 1,21 = 1,452$$`, R`$$\dfrac{43,56}{1,452} = 30$$Le costó <b>30 €</b>.`]]]}
]);''')
cambia(N+'datos.js','"Racionales e irracionales, intervalos, redondeos y errores."','"Racionales e irracionales, intervalos, errores y porcentajes."')
# ---------- fichas
import re
p='/home/claude/cerezillamates.github.io/'+N+'tipos.js'; s=open(p,encoding='utf8').read(); assert s.rstrip().endswith('})();')
i=s.rindex('})();'); s=s[:i]+r'''K.tipos(4, [
["Subir, bajar y volver atrás", F(["¿Sube o baja?", "Índice de variación", "Multiplico. Para volver atrás, divido"], "$C_F = I_V \\cdot C_I$") + C(["El índice", TABLA([["Sube un 4 %","$1 + 0,04 = 1,04$"],["Baja un 30 %","$1 - 0,3 = 0,7$"]])], ["Volver atrás", R`Rebajado un 30 % cuesta 63 €:$$C_I = \dfrac{63}{0,7} = 90 \text{ €}$$`]) + O("Para volver atrás no se suma el 30 %: el 30 % de 63 no es el 30 % de 90."), 0, "c1 c2 c3 c4", [["Con receta", "Una medicina cuesta un 60 % menos con receta. Con receta se pagan 1,80 €. ¿Cuánto cuesta sin receta?", [R`Baja un 60 %: el índice es $0,4$.$$C_I = \dfrac{1,8}{0,4} = 4,5$$Cuesta <b>4,50 €</b>.`]], ["Solo sé lo que ha bajado", "Un depósito pierde 180 litros, que son el 15 % del agua que tenía. ¿Cuánta le queda?", [R`180 litros son el 15 %, no lo que queda.$$0,15 \cdot x = 180$$$$x = 1200$$`, R`$$1200 - 180 = 1020$$Le quedan <b>1020 litros</b>.`]]]],
["Hallar el porcentaje", F(["¿Respecto de qué?", "Divido entre eso", "Paso a tanto por ciento"]) + A(["Una parte", R`parte entre total$$\dfrac{18}{24} = 0,75$$el 75 %`, "a"], ["Un cambio", R`final entre inicial$$\dfrac{45}{60} = 0,75$$baja un 25 %`, "v"], ["Una parte de otra", R`multiplico$$0,6 \cdot 0,3 = 0,18$$el 18 % del total`, "r"]) + O("En los cambios se divide siempre entre el valor del <b>principio</b>."), 0, "c5 c6", [["Los impuestos de un piso", "Un piso se anuncia por 160 000 € y, con los impuestos, cuesta 176 000 €. ¿Qué tanto por ciento suben los impuestos?", [R`$$\dfrac{176\,000}{160\,000} = 1,1$$Suben un <b>10 %</b>.`]], ["Una parte de otra parte", "En un campamento hay 250 personas. El 60 % son europeas y, de ellas, el 40 % son españolas. ¿Qué tanto por ciento del total son españolas? ¿Cuántas son?", [R`$$0,6 \cdot 0,4 = 0,24$$Son el <b>24 %</b> del total.`, R`$$0,24 \cdot 250 = 60$$Son <b>60 personas</b>.`]]]],
["Porcentajes encadenados", F(["Un índice por cada cambio", "Los multiplico", "Comparo con 1"]) + C(["Así", R`Sube un 20 %, baja un 10 % y baja un 5 %:$$1,2 \cdot 0,9 \cdot 0,95 = 1,026$$En total, sube un <b>2,6 %</b>.`], ["¿Cuánto costaba?", R`Si ahora cuesta 51,30 €:$$\dfrac{51,3}{1,026} = 50 \text{ €}$$`]) + O("Los porcentajes no se suman ni se restan."), 0, "c7 c8", [["El precio de la gasolina", "La gasolina sube un 4 % en octubre, baja un 10 % en noviembre y sube un 5 % en diciembre. Ahora está a 1,769 € el litro. ¿Qué tanto por ciento ha cambiado en total? ¿A cuánto estaba en septiembre?", [R`$$1,04 \cdot 0,9 \cdot 1,05 = 0,9828$$$$1 - 0,9828 = 0,0172$$Ha bajado un <b>1,72 %</b>.`, R`$$\dfrac{1,769}{0,9828} \approx 1,8$$Estaba a <b>1,80 €</b>.`]], ["¿Cuánto hay que subir?", "Un precio baja un 20 %. ¿Qué tanto por ciento tiene que subir para volver a ser el de antes?", [R`El índice que busco deshace el $0,8$.$$0,8 \cdot x = 1$$$$x = \dfrac{1}{0,8} = 1,25$$Tiene que subir un <b>25 %</b>.`]]]]],
{ojo:["Un 4 % es $0,04$, no $0,4$."], truco:["Índice mayor que 1, sube; menor que 1, baja."]});
'''+s[i:]; open(p,'w',encoding='utf8').write(s)
# ---------- para empezar y ¿dónde está el error? (sesion.py lo pasa a sesion.js)
p='/home/claude/kit/sesiones/4eso-numeros.txt'; s=open(p,encoding='utf8').read(); assert 'Porcentajes' not in s
s=s.rstrip('\n')+r"""

## Porcentajes
? Escribe $0,07$ como porcentaje || El 7 %
? Calcula el 10 % de 45 € || $4,50$ €
? ¿Qué tanto por ciento de 40 es 10? || El 25 %
? Resuelve $0,8x = 16$ || $x = 20$
! Un libro rebajado un 20 % cuesta 16 €. ¿Cuánto costaba? || ~El 20 % de 16 es 3,2. ;; ~16 + 3,2 = 19,20 € || 1 || ~16 € es el 80 % del precio. ;; $\dfrac{16}{0,8} = 20$ € || La rebaja era el 20 % del precio de antes, no de los 16 €.
! El 50 % de una clase hace deporte y, de ellos, el 40 % juega al fútbol. ¿Qué tanto por ciento de la clase juega al fútbol? || ~De los que hacen deporte, el 40 %. ;; ~Juega el 40 %. || 2 || 0,5 \cdot 0,4 = 0,2 ;; ~Juega el 20 %. || El 40 % es de los que hacen deporte, no de toda la clase.
! Un precio baja un 10 % y después otro 10 %. ¿Cuánto baja en total? || 0,9 \cdot 0,9 = 0,81 ;; ~Baja un 81 %. || 2 || ~Baja un 19 %. || El 81 % es lo que queda. Baja lo que falta hasta el 100 %.
"""
open(p,'w',encoding='utf8').write(s)
# ---------- batería: cuatro de porcentajes en lugar de cuatro repetidas
p='/home/claude/cerezillamates.github.io/'+N+'preguntas.js'; L=open(p,encoding='utf8').read().split('\n')
for q in (r'''B(1,R`Escribe $1,\overline{3}$ como''',r'''B(1,R`¿Cuántos números enteros hay entre $-\sqrt{10}$''',r'''B(2,R`¿Cuántos números naturales hay en $[2, 9)$''',r'''B(3,R`$(5 \cdot 10^6) \cdot (4'''):
    k=[n for n,l in enumerate(L) if l.startswith(q)]; assert len(k)==1,(q,k); L.pop(k[0])
s='\n'.join(L); i=s.rindex('})();')
s=s[:i]+r'''B(4,"Rebajada un 40 %, una camiseta cuesta 15 €. ¿Cuántos euros costaba?",[R`$$\dfrac{15}{0,6} = 25$$Costaba <b>25 €</b>.`],"Volver atrás",25,"€","15 € es el 60 % del precio.");
B(4,"Un precio pasa de 80 € a 68 €. ¿Qué tanto por ciento baja?",[R`$$\dfrac{68}{80} = 0,85$$Baja un <b>15 %</b>.`],"Hallar el porcentaje",15,"%","Divide el final entre el inicial.");
B(4,"El 80 % de una clase aprueba y, de los que aprueban, el 25 % saca sobresaliente. ¿Qué tanto por ciento de la clase saca sobresaliente?",[R`$$0,8 \cdot 0,25 = 0,2$$El <b>20 %</b>.`],"Una parte de otra",20,"%","Una parte de otra parte: se multiplica.");
B(4,"Un precio sube un 50 % y después baja un 20 %. Al final…",[R`$$1,5 \cdot 0,8 = 1,2$$`],"Encadenados",["sube un 20 %","sube un 30 %","baja un 20 %"],"","Multiplica los índices.");
'''+s[i:]; open(p,'w',encoding='utf8').write(s)
# ---------- radicales: elevar una raíz (examen de diciembre de 2022)
t=T('4eso/potencias')
t.ejercicio('Multiplicar y dividir raíces', r'''["Elevar una raíz", R`Simplifica: $\;\left(\sqrt[4]{12x^3y}\right)^6$`, [R`El 6 entra como exponente y se simplifica con el índice.$$\sqrt[4]{(12x^3y)^6} = \sqrt{(12x^3y)^3}$$`, R`$$\sqrt{2^6 \cdot 3^3 \cdot x^9 \cdot y^3}$$`, R`Saco lo que puedo.$$2^3 \cdot 3x^4y\sqrt{3xy} = 24x^4y\sqrt{3xy}$$`]]''')
t.guarda()
