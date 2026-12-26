"""probab.py : fichas de Probabilidad (2.º Bach) con su dibujo y un ejemplo con números. Se puede ejecutar varias veces."""
import sys; sys.path.insert(0,"/home/claude/kit/anade"); from probab_base import *
# ================= 1 Laplace
p=Pag("probabilidad/laplace.html")
p.ficha("tipo-1",dos(rec("Trucada",P("Todas las probabilidades suman 1.","Cara doble que cruz: $P(X)=p$, $P(C)=2p$"),F(r"p+2p=1\;\iff\;p=\tfrac13,\quad P(C)=\tfrac23"),P(r"Lanzamientos independientes: $P(C\,C\,X)=\tfrac23\cdot\tfrac23\cdot\tfrac13$")),
  barra([[(1/3,"cruz","s1","p"),(2/3,"cara","s2","2p")]],"La unidad repartida en tres partes iguales: una para la cruz y dos para la cara","Entre las dos suman 1: tres partes iguales")))
p.ficha("tipo-2",dos(rec("Regla de Laplace",F(r"P(A)=\frac{\text{casos favorables}}{\text{casos posibles}}"),P("Solo si los resultados son equiprobables."),F(r"P(\bar A)=1-P(A)"),F(r"P(\text{al menos uno})=1-P(\text{ninguno})")),
  sumas(7,"Tabla de las sumas de dos dados, con los seis casos que suman 7",r"Dos dados: 36 casos; $P(\text{suma }7)=\tfrac6{36}$, la mayor")))
p.ficha("tipo-3",dos(rec("Juegos con monedas y dados",P("Cada forma de ganar es un camino: se multiplican sus ramas.","Las formas de ganar se suman: son incompatibles."),F(r"P(\text{gana})=P(G_1)+P(G_2)+\dots")),
  rec("Ejemplo",P("Con cara, gano si después sale par; con cruz, si sale 6."),arbol([["cara","1/2",[["par","1/2"],["impar","1/2"]]],["cruz","1/2",[["6","1/6"],["otro","5/6"]]]]),F(r"P(\text{gana})=\tfrac12\cdot\tfrac12+\tfrac12\cdot\tfrac16=\tfrac14+\tfrac1{12}=\tfrac13"))))
p.guarda()
# ================= 2 Sucesos
p=Pag("probabilidad/sucesos.html")
p.ficha("tipo-1",dos(rec("Ni $A$ ni $B$: ninguno",F(r"P(\bar A\cap\bar B)=P(\overline{A\cup B})=1-P(A\cup B)"),venn(oscuro=["fuera"],alt="Coloreado lo que queda fuera de A y de B")),
  rec("Al menos uno no ocurre",F(r"P(\bar A\cup\bar B)=P(\overline{A\cap B})=1-P(A\cap B)"),venn(oscuro=["noAB"],alt="Coloreado todo menos la parte común")))+P(r"Son las leyes de De Morgan. Y la unión: $P(A\cup B)=P(A)+P(B)-P(A\cap B)$."))
p.ficha("tipo-2",flechas(r"Venn: primero $A\cap B$","Después las lunas",r"Fuera: $\bar A\cap\bar B$")+
  dos(rec("Solo $A$ (la luna)",F(r"P(A\cap\bar B)=P(A)-P(A\cap B)"),venn(oscuro=["A-B"],nums=("0,4","0,2","",""),alt="Coloreada la parte de A que no es de B",pie=r"$P(A)=0{,}6$, $P(A\cap B)=0{,}2$")),
      rec("Exactamente uno",F(r"P(\text{solo uno})=P(A)+P(B)-2P(A\cap B)"),venn(oscuro=["A-B","B-A"],nums=("0,4","0,2","0,3","0,1"),alt="Coloreadas las dos lunas",pie=r"$P(B)=0{,}5$. Todo el rectángulo suma $1$")))+P(r"No más de uno: $\overline{A\cap B}$."))
p.ficha("tipo-4",dos(rec("Unión",F(r"P(A\cup B)=P(A)+P(B)-P(A\cap B)"),P(r"$A\cup B$: $A$ o $B$, al menos uno.",r"$A\cap B$: $A$ y $B$, los dos.",r"Incompatibles: $P(A\cap B)=0$.")),
  rec("Ejemplo: despeja la que falta",venn(claro=["U"],oscuro=["AB"],alt="Coloreada la unión y, más oscura, la parte común"),P(r"$P(A)=0{,}6$, $P(B)=0{,}5$, $P(A\cup B)=0{,}9$"),F(r"0{,}9=0{,}6+0{,}5-P(A\cap B)"),F(r"P(A\cap B)=0{,}2"))))
p.guarda()
# ================= 3 Condicionada
p=Pag("probabilidad/condicionada.html")
p.ficha("tipo-1",P(r"Sabiendo que, si, de los que: lo que va detrás es la condición, $P(\,\cdot\,|\,\text{condición})$.")+
  dos(rec("Probabilidad condicionada",F(r"P(A\,|\,B)=\frac{P(A\cap B)}{P(B)}"),F(r"P(\bar A\,|\,B)=1-P(A\,|\,B)"),F(r"P(A\,|\,\bar B)=\frac{P(A\cap\bar B)}{P(\bar B)}=\frac{P(A)-P(A\cap B)}{1-P(B)}")),
      rec("Ejemplo",venn(claro=["B"],oscuro=["AB"],nums=("","0,2","0,3",""),alt="Coloreado B y, más oscura, su parte común con A",pie="El total pasa a ser $B$"),F(r"P(A\,|\,B)=\frac{0{,}2}{0{,}5}=0{,}4"))))
p.ficha("tipo-2",dos(rec("Regla del producto",F(r"P(A\cap B)=P(B)\cdot P(A\,|\,B)"),P(r"«De los que tienen $B$, el 20 % tiene $A$» es $P(A\,|\,B)=0{,}2$, no $P(A\cap B)$.","Primero la intersección; después, lo demás.")),
  rec("Ejemplo",P("$B$ es el 40 % y, de ellos, el 20 % tiene $A$:"),barra([[(.4,"B","s1","0,4"),(.6,"","s0","")],[(.08,"","s2","0,08"),(.32,"","s1",""),(.6,"","s0","")]],"El 40 por ciento es B; de ese trozo, el 20 por ciento tiene A: un 8 por ciento del total"),F(r"P(A\cap B)=0{,}4\cdot0{,}2=0{,}08"))))
p.ficha("tipo-3",dos(rec("Independientes",F(r"P(A\cap B)=P(A)\cdot P(B)\iff P(A\,|\,B)=P(A)"),cuadro(.6,.5,"Cuadrado partido por A y por B: B ocupa la misma parte dentro que fuera de A",r"$B$ ocupa la misma parte dentro y fuera de $A$"),P(r"También lo son $\bar A$ y $\bar B$.")),
      rec("Incompatibles",F(r"A\cap B=\emptyset\iff P(A\cap B)=0"),separados("Dos conjuntos separados","No ocurren a la vez"),P(r"Si $P(A),P(B)>0$, no son independientes.")))+'<p class="nota">Concluye: $0{,}12\\ne0{,}3\\cdot0{,}5\\iff A$ y $B$ no son independientes.</p>')
p.guarda()
# ================= 4 Tablas
def cont(c,F): return '<table class="tabla tabla-cont"><thead><tr><th></th>%s</tr></thead><tbody>%s</tbody></table>'%("".join("<th>%s</th>"%x for x in c),"".join("<tr><th>%s</th>%s</tr>"%(f[0],"".join('<td class="cal">%s</td>'%x[1:] if x[0]=="*" else "<td>%s</td>"%x for x in f[1:])) for f in F))
p=Pag("probabilidad/tablas.html")
p.ficha("tipo-1",dos(rec("La tabla",cont((r"$B$",r"$\bar B$","Total"),((r"$A$",r"$P(A\cap B)$",r"$P(A\cap\bar B)$",r"$P(A)$"),(r"$\bar A$",r"$P(\bar A\cap B)$",r"$P(\bar A\cap\bar B)$",r"$P(\bar A)$"),("Total",r"$P(B)$",r"$P(\bar B)$","$1$"))),
    P(r"Cada fila y cada columna suman su total: con una casilla y los totales se completa.",r"«De los que tienen $B$, tienen $A$» es $P(A\,|\,B)$. La casilla es $P(A\cap B)=P(B)\cdot P(A\,|\,B)$.")),
  rec("Ejemplo",P(r"El 60 % tiene perro ($A$), el 50 % tiene gato ($B$) y el 20 %, los dos:"),cont((r"$B$",r"$\bar B$","Total"),((r"$A$","0,2","*0,4","0,6"),(r"$\bar A$","*0,3","*0,1","*0,4"),("Total","0,5","*0,5","1"))),
    P("En azul, lo que se calcula restando."),F(r"P(\bar A\cap\bar B)=0{,}1\qquad P(A\,|\,B)=\frac{0{,}2}{0{,}5}=0{,}4"))))
p.ficha("tipo-3",dos(rec("Recuentos",F(r"P(A)=\frac{n(A)}{n}"),F(r"P(A\,|\,B)=\frac{n(A\cap B)}{n(B)}"),P("Si la tabla viene dada, añade los totales que falten y lee. Con números, divide al final.")),
  rec("Ejemplo",P("De 120 alumnos, 72 vienen en autobús. De los 50 de 1.º, 35 vienen en autobús:"),cont(("1.º","2.º","Total"),(("Autobús","35","*37","72"),("Andando","*15","*33","*48"),("Total","50","*70","120"))),
    F(r"P(\text{bus})=\tfrac{72}{120}=0{,}6"),F(r"P(\text{bus}\,|\,\text{1.º})=\tfrac{35}{50}=0{,}7"),F(r"P(\text{1.º}\,|\,\text{bus})=\tfrac{35}{72}\approx0{,}4861"))))
p.guarda()
# ================= 5 Árboles
p=Pag("probabilidad/arboles.html")
p.ficha("tipo-1",flechas("Las ramas de cada nudo suman $1$",r"Un camino: $\times$","Varios caminos: $+$")+
  dos(rec("Sin reemplazamiento",P("Urna con 5 M y 3 H. Cada vez, una menos arriba y abajo."),arbol([["M","5/8",[["M","4/7"],["H","3/7"]]],["H","3/8",[["M","5/7"],["H","2/7"]]]]),F(r"P(\text{una y una})=\tfrac58\cdot\tfrac37+\tfrac38\cdot\tfrac57=\tfrac{30}{56}")),
      rec("Con reemplazamiento",P("La urna no cambia: extracciones independientes."),F(r"P(MMM)=\Big(\frac58\Big)^3"))+rec("Tres extracciones",F(r"P(MMM)=\frac58\cdot\frac47\cdot\frac36"),F(r"P(\text{2 M y 1 H})=3\cdot\frac58\cdot\frac47\cdot\frac36"),P("Tres órdenes: MMH, MHM, HMM."))))
p.ficha("tipo-2",dos(rec("Sucesos independientes",F(r"P(A\cap B\cap C)=P(A)\cdot P(B)\cdot P(C)"),F(r"P(\text{al menos uno})=1-P(\bar A)\cdot P(\bar B)\cdot P(\bar C)")),
  rec("Ejemplo",P(r"Tres alarmas funcionan con probabilidades $0{,}9$, $0{,}8$ y $0{,}7$. ¿Y que funcione alguna?"),F(r"P(\text{ninguna})=0{,}1\cdot0{,}2\cdot0{,}3=0{,}006"),F(r"P(\text{alguna})=1-0{,}006=0{,}994"))))
p.guarda()
# ================= 6 Bayes
A=[["A₁","0{,}6",[["B","0{,}02"],["B’","0{,}98"]]],["A₂","0{,}4",[["B","0{,}05"],["B’","0{,}95"]]]]
p=Pag("probabilidad/bayes.html")
p.ficha("tipo-1",flechas(r"Primeras ramas: el reparto $A_1,A_2,\dots$","Segundas ramas: la característica $B$","Las ramas de cada nudo suman $1$")+
  dos(rec("Probabilidad total",F(r"P(B)=P(A_1)\,P(B\,|\,A_1)+P(A_2)\,P(B\,|\,A_2)+\dots"),P("Suma de los caminos que acaban en $B$."))+rec("Teorema de Bayes",F(r"P(A_i\,|\,B)=\frac{P(A_i)\,P(B\,|\,A_i)}{P(B)}"),P("Sabiendo que ha pasado $B$: su camino entre el total.")),
      rec("Ejemplo",P("Dos fábricas; $B$ es «defectuosa»."),arbol(A),F(r"P(B)=0{,}6\cdot0{,}02+0{,}4\cdot0{,}05=0{,}032"),F(r"P(A_1\,|\,B)=\frac{0{,}6\cdot0{,}02}{0{,}032}=0{,}375"))))
p.ficha("tipo-2",dos(rec("Leer el árbol",P(r"Un camino: $P(A_1\cap B)=P(A_1)\,P(B\,|\,A_1)$",r"Una rama: $P(B\,|\,A_1)$, dato del árbol."),F(r"P(A_1\cup B)=P(A_1)+P(B)-P(A_1\cap B)")),
  rec("Ejemplo",arbol(A),P(r"$P(B\,|\,A_1)=0{,}02$"),P(r"$P(A_1\cap B)=0{,}6\cdot0{,}02=0{,}012$"),P(r"$P(B)=0{,}012+0{,}4\cdot0{,}05=0{,}032$"),P(r"$P(A_1\cup B)=0{,}6+0{,}032-0{,}012=0{,}62$"))))
p.ficha("tipo-3",dos(rec("El total como dato",P(r"Dan $P(B)$ y falta una rama, $P(B\,|\,A_2)=x$:"),F(r"P(A_1)\,P(B\,|\,A_1)+P(A_2)\,x=P(B)")),
  rec("Ejemplo: $P(B)=0{,}032$",arbol([["A₁","0{,}6",[["B","0{,}02"],["B’","0{,}98"]]],["A₂","0{,}4",[["B","x"],["B’","1 − x"]]]]),F(r"0{,}6\cdot0{,}02+0{,}4x=0{,}032"),F(r"0{,}4x=0{,}02\iff x=0{,}05"))))
p.ficha("tipo-4",dos(rec("La urna cambia",P("Lo que sale en la primera extracción cambia la urna: escribe su composición en cada rama antes de la segunda."),F(r"P(R_2)=P(R_1)\,P(R_2\,|\,R_1)+P(V_1)\,P(R_2\,|\,V_1)")),
  rec("Ejemplo",P("3 bolas rojas y 2 verdes, sin devolver la primera:"),arbol([["R","3/5",[["R","2/4"],["V","2/4"]]],["V","2/5",[["R","3/4"],["V","1/4"]]]]),F(r"P(R_2)=\tfrac35\cdot\tfrac24+\tfrac25\cdot\tfrac34=\tfrac{12}{20}=\tfrac35"))))
p.guarda()
# ================= 7 Binomial
p=Pag("probabilidad/binomial.html")
p.ficha("tipo-2",dos(rec("Parámetros",F(r"\mu=E(X)=n\,p\qquad\sigma=\sqrt{n\,p\,q}"),P(r"Número esperado de éxitos: $\mu$.",r"Si la incógnita es $n$: $n\,p\ge$ valor pedido.")),
  rec("Ejemplo: test al azar",P("100 preguntas con 5 opciones: $p=0{,}2$"),F(r"\mu=100\cdot0{,}2=20\text{ aciertos}"),F(r"\sigma=\sqrt{100\cdot0{,}2\cdot0{,}8}=\sqrt{16}=4"),P(r"Para esperar 30: $0{,}2n\ge30\iff n\ge150$"))))
p.ficha("tipo-3",dos(rec("Condicionada con $X$",F(r"P(X=4\,|\,X\ge2)=\frac{P(X=4\,\cap\,X\ge2)}{P(X\ge2)}=\frac{P(X=4)}{P(X\ge2)}"),P("La intersección: los valores que cumplen las dos condiciones.")),
  rec(r"Ejemplo: $X\sim B(5;\,0{,}5)$",valores(5,{2,3,4,5},{4},"Valores del 0 al 5: del 2 al 5 los que cumplen la condición, y el 4","La condición, del 2 al 5; dentro, el 4"),F(r"P(X=4)=\binom54\,0{,}5^5=0{,}15625"),F(r"P(X\ge2)=1-6\cdot0{,}5^5=0{,}8125"),F(r"P(X=4\,|\,X\ge2)=\frac{0{,}15625}{0{,}8125}\approx0{,}1923"))))
p.ficha("tipo-4",dos(rec("Primero $p$",P("$p$ sale de otro apartado: una condicionada, la probabilidad total, una tabla o la normal."),flechas("Calculo $p$",r"$X\sim B(n;\,p)$","Lo que piden")),
  rec("Ejemplo: cajas de 10 piezas",P(r"Del árbol: $P(\text{defectuosa})=0{,}032$"),F(r"X\sim B(10;\,0{,}032)"),F(r"P(X=0)=0{,}968^{10}\approx0{,}7224"),F(r"P(X\ge1)\approx1-0{,}7224=0{,}2776"))))
p.guarda()
# ================= 8 Normal
p=Pag("probabilidad/normal.html")
p.ficha("tipo-2",dos(rec("El porcentaje dentro de la tabla",F(r"P(X\le k)=p\;\iff\;\frac{k-\mu}{\sigma}=z"),F(r"\sigma=\frac{k-\mu}{z}\qquad\mu=k-z\,\sigma"),P(r"Se busca $p$ dentro de la tabla y se lee $z$. Si $p&lt;0{,}5$, $z$ es negativo.","Con dos porcentajes y las dos incógnitas: un sistema.")),
  rec("Ejemplo",P(r"$\sigma=8$ y el 10 % pasa de 190. ¿Cuánto vale $\mu$?"),campana((-3.3,1.28),[(0,"μ"),(1.28,"190")],"Campana con el 90 por ciento coloreado a la izquierda de 190",textos=[(-.15,72,"90 %",""),(2.15,72,"10 %","r")]),F(r"P(X\le190)=0{,}90\iff\frac{190-\mu}{8}=1{,}28"),F(r"\mu=190-1{,}28\cdot8=179{,}76"))))
p.ficha("tipo-3",dos(rec("Percentiles",F(r"P(X\le k)=p\;\iff\;P(Z\le z)=p"),F(r"k=\mu+z\,\sigma"),P("«Más alto», «supera»: por debajo queda $1-p$.",r"Si lo que queda por debajo es menor que $0{,}5$, $z$ es negativo: busca el simétrico y cambia el signo.")),
  rec("Ejemplo",P(r"Notas $N(6;\,1{,}5)$. ¿Qué nota supera solo el 5 %?"),campana((1.645,3.3),[(0,"6"),(1.645,"k")],"Campana con el 5 por ciento coloreado a la derecha de k",textos=[(0,72,"95 %",""),(2.45,66,"5 %","r")]),F(r"P(X\le k)=0{,}95\iff z=1{,}645"),F(r"k=6+1{,}645\cdot1{,}5\approx8{,}47"))))
p.ficha("tipo-4",dos(rec("Media muestral",F(r"\bar X\sim N\Big(\mu;\;\frac{\sigma}{\sqrt n}\Big)"),P(r"Un individuo usa $\sigma$; la media de $n$ individuos usa $\sigma/\sqrt n$.","Se ve a fondo en Inferencia.")),
  rec("Ejemplo",P(r"$X\sim N(170;\,8)$ y muestras de 16:"),campana(None,[(0,"170"),(.25,"")],"Dos campanas con la misma media: la de la media muestral, más estrecha",otra=4,alto=170,textos=[(1.55,120,"X",""),(.62,40,"X̄","az")]),P(r"Un individuo: $P(X&gt;172)=P(Z&gt;0{,}25)=0{,}4013$"),P(r"La media: $\sigma/\sqrt n=2$, $\;P(\bar X&gt;172)=P(Z&gt;1)=0{,}1587$"))))
p.guarda()
