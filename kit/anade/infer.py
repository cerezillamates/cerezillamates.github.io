"""infer.py : fichas de Inferencia (2.º Bach) con su dibujo y un ejemplo con números. Se puede ejecutar varias veces."""
import sys; sys.path.insert(0,'/home/claude/kit/anade')

from probab_base import *
# ================= 1 Muestreo
p=Pag("inferencia/muestreo.html")
p.ficha("tipo-1",rec("Muestreos probabilísticos",'<table class="tabla dpb-t"><tbody>'+"".join('<tr><td>%s</td><td>%s</td><td>%s</td></tr>'%x for x in (("Aleatorio simple","todos con la misma probabilidad",puntos("simple")),("Sistemático",r"uno al azar y los demás cada $k=\tfrac Nn$",puntos("sistematico")),("Estratificado",r"estratos homogéneos; al azar en cada uno, en proporción",puntos("estratos")),("Por conglomerados","grupos enteros al azar; cada grupo, heterogéneo como la población",puntos("grupos"))))+"</tbody></table>")+
  rec("Ficha técnica",P(r"Población, tipo de muestreo, tamaño de la muestra, $n$, y parámetro que se estima: $\mu$ o $p$.")))
p.ficha("tipo-2",dos(rec("Afijación proporcional",F(r"\frac{n_1}{N_1}=\frac{n_2}{N_2}=\dots=\frac nN\iff n_i=n\cdot\frac{N_i}N"),P(r"Comprueba $n_1+n_2+\dots=n$; con decimales, redondea sin perder la suma.","Subgrupos dentro de un estrato: se reparte igual dentro del estrato.")),
  rec("Ejemplo",P("500 de ESO, 300 de Bachillerato y 200 de Ciclos. Muestra de 50:"),barra([[(.5,"500","s2","ESO"),(.3,"300","s1","Bach."),(.2,"200","s0","Ciclos")],[(.5,"25","s2",""),(.3,"15","s1",""),(.2,"10","s0","")]],"La población y la muestra repartidas en la misma proporción"),F(r"\frac{50}{1000}=0{,}05"),P(r"$0{,}05\cdot500=25$ de ESO"))))
p.ficha("tipo-3",dos(rec("Media y varianza de las medias muestrales",F(r"\mu=\frac{\sum x_i}N\qquad\sigma^2=\frac{\sum x_i^2}N-\mu^2"),F(r"\mu_{\bar X}=\mu\qquad\sigma^2_{\bar X}=\frac{\sigma^2}n\qquad\sigma_{\bar X}=\frac{\sigma}{\sqrt n}"),P("Con $N$ elementos hay $N^n$ muestras de tamaño $n$.")),
  rec(r"Ejemplo: $\{2,\,4,\,6\}$, muestras de 2",F(r"\mu=4\qquad\sigma^2=\frac{4+16+36}3-4^2=\frac83"),P(r"$3^2=9$ muestras, con reemplazamiento."),F(r"\mu_{\bar X}=4\qquad\sigma^2_{\bar X}=\frac{8/3}2=\frac43"),F(r"\sigma_{\bar X}=\sqrt{\tfrac43}\approx1{,}1547"))))
p.guarda()
# ================= 2 Distribuciones
p=Pag("inferencia/distribuciones.html")
p.ficha("tipo-1",dos(rec("Teorema central del límite",P(r"Si la población es normal (cualquier $n$) o si $n\ge30$:"),F(r"\bar X\sim N\Big(\mu;\;\frac{\sigma}{\sqrt n}\Big)"),F(r"Z=\frac{\bar X-\mu}{\sigma/\sqrt n}"),P("Misma media y campana más estrecha.")),
  rec("Ejemplo",P(r"$X\sim N(170;\,8)$ y muestras de 16:"),campana(None,[(0,"170")],"Dos campanas con la misma media: la de la media muestral, más estrecha y más alta",otra=4,alto=170,textos=[(1.6,122,"X",""),(.62,40,"X̄","az")]),F(r"\bar X\sim N\Big(170;\;\frac8{\sqrt{16}}\Big)=N(170;\,2)"))))
p.ficha("tipo-2",dos(rec("Despejar de la tipificación",F(r"P(\bar X\le k)=p\iff\frac{k-\mu}{\sigma/\sqrt n}=z"),P(r"Se busca $p$ dentro de la tabla y se lee $z$. De ahí se despeja $\mu$, $\sigma$ o $n$:"),F(r"\sqrt n=\frac{z\,\sigma}{k-\mu}")),
  rec("Ejemplo",P(r"$X\sim N(170;\,8)$ y $P(\bar X\le171)=0{,}9332$. ¿Cuánto vale $n$?"),campana((-3.3,1.5),[(0,"170"),(1.5,"171")],"Campana con 0,9332 coloreado a la izquierda de 171",textos=[(-.1,72,"0,9332","")]),F(r"\frac{171-170}{8/\sqrt n}=1{,}5\iff\sqrt n=12\iff n=144"))))
p.ficha("tipo-3",dos(rec("Proporción muestral",P(r"Si la proporción en la población es $p$ y $n\ge30$:"),F(r"\hat P\sim N\Big(p;\;\sqrt{\frac{p\,q}n}\Big)"),F(r"Z=\frac{\hat P-p}{\sqrt{pq/n}}")),
  rec("Ejemplo",P(r"$p=0{,}2$ y $n=400$. ¿Probabilidad de que en la muestra pase del 23&nbsp;%?"),campana((1.5,3.3),[(0,"0,2"),(1.5,"0,23")],"Campana con la cola a la derecha de 0,23 coloreada"),F(r"\hat P\sim N\Big(0{,}2;\;\sqrt{\tfrac{0{,}2\cdot0{,}8}{400}}\Big)=N(0{,}2;\,0{,}02)"),F(r"P(\hat P&gt;0{,}23)=P(Z&gt;1{,}5)=1-0{,}9332=0{,}0668"))))
p.guarda()
Z=dict(marcas=[(-1.6,"−z"),(1.6,"z")])
def critico(): return rec(r"El valor de $z_{\alpha/2}$",campana((-1.6,1.6),[(-1.6,"−z"),(0,"0"),(1.6,"z")],"Campana con la confianza en el centro y alfa medios en cada cola",textos=[(0,74,"1 − α",""),(2.35,72,"α/2","r"),(-2.35,72,"α/2","r")]),
   P(r"95 %: $P(Z\le z_{\alpha/2})=1-0{,}025=0{,}975$",r"$z_{\alpha/2}=1{,}96$ (fila 1,9; columna 0,06)",r"90 %: 0,95 está entre 0,9495 y 0,9505: $z_{\alpha/2}=1{,}645$"))
# ================= 3 I. C. para la media
p=Pag("inferencia/ic-media.html")
p.ficha("tipo-1",dos(rec("Intervalo de confianza",P(r"$X$ normal, con cualquier $n$: $\;\bar X\sim N\big(\mu;\,\sigma/\sqrt n\big)$",r"$X$ no normal y $n\ge30$, por el Teorema Central del Límite: $\;\bar X\approx N\big(\mu;\,\sigma/\sqrt n\big)$"),F(r"E=z_{\alpha/2}\,\frac{\sigma}{\sqrt n}"),F(r"\big(\bar x-E,\;\bar x+E\big)"),P(r"Con una confianza del 95 %, $\mu\in(\dots,\,\dots)$",r"De cada 100 muestras, unos 95 intervalos contienen a $\mu$.")),critico()))
p.ficha("tipo-2",dos(rec("Tamaño mínimo",F(r"z_{\alpha/2}\,\frac{\sigma}{\sqrt n}\le E\iff n\ge\Big(\frac{z_{\alpha/2}\,\sigma}E\Big)^2"),P(r"Dan la amplitud: $E=\dfrac A2$.","Se redondea siempre hacia arriba.",r"$z_{\alpha/2}$ se justifica igual: $\,P(Z\le z_{\alpha/2})=1-\alpha/2$")),
  rec("Ejemplo",P(r"$\sigma=15$, error máximo de 3 y confianza del 95 %:"),F(r"n\ge\Big(\frac{1{,}96\cdot15}3\Big)^2=9{,}8^2=96{,}04"),P("Hacen falta 97 personas."))))
p.ficha("tipo-3",dos(rec("Del intervalo $(a,\\,b)$ a los datos",F(r"\bar x=\frac{a+b}2\qquad E=\frac{b-a}2"),P(r"De $E=z_{\alpha/2}\dfrac{\sigma}{\sqrt n}$ se despeja $\sigma$, $n$ o $z_{\alpha/2}$."),P(r"Con $z_{\alpha/2}=2{,}05$: $\;1-\alpha/2=0{,}9798$",r"$\alpha=0{,}0404$: confianza del 95,96 %")),
  rec("Ejemplo",P(r"$(47,\,53)$ con $n=36$ y confianza del 95 %:"),intervalo(47,53,[(50,True)],"Intervalo de 47 a 53 con la media, 50, en el centro"),F(r"\bar x=50\qquad E=3"),F(r"3=1{,}96\cdot\frac{\sigma}6\iff\sigma=\frac{18}{1{,}96}\approx9{,}18"))))
p.ficha("tipo-4",dos(rec("Qué le pasa al error",F(r"E=z_{\alpha/2}\,\frac{\sigma}{\sqrt n}"),P(r"$n\uparrow\;\Rightarrow\;E\downarrow$",r"$1-\alpha\uparrow\;\Rightarrow\;z_{\alpha/2}\uparrow\;\Rightarrow\;E\uparrow$",r"Amplitud: $A=2E$",r"Menos error con la misma confianza:&nbsp;más&nbsp;$n$.")),
  rec(r"¿Se puede admitir que $\mu=50$?",intervalo(48,53,[(50,True),(55,False)],"Intervalo de 48 a 53: 50 está dentro y 55 está fuera"),P(r"$50\in(48,\,53)$: se puede admitir, con esa confianza.",r"$55\notin(48,\,53)$: no se puede admitir."))))
p.guarda()
# ================= 4 I. C. para la proporción
p=Pag("inferencia/ic-proporcion.html")
p.ficha("tipo-1",dos(rec("Intervalo de confianza",P(r"$\hat p=\dfrac{\text{casos}}n$, $\;\hat q=1-\hat p$",r"$n\ge30$, por el Teorema Central del Límite: $\;\hat P\approx N\big(p;\,\sqrt{pq/n}\big)$"),F(r"E=z_{\alpha/2}\sqrt{\frac{\hat p\,\hat q}n}\qquad\big(\hat p-E,\;\hat p+E\big)"),P(r"Con una confianza del 95 %, $p\in(\dots,\,\dots)$")),
  rec("Ejemplo",P(r"120 de 400 votan sí. Confianza del 95 %:"),F(r"\hat p=\frac{120}{400}=0{,}3\qquad\hat q=0{,}7"),P(r"$P(Z\le z_{\alpha/2})=0{,}975$: $\;z_{\alpha/2}=1{,}96$"),F(r"E=1{,}96\sqrt{\frac{0{,}3\cdot0{,}7}{400}}\approx0{,}0449"),F(r"p\in(0{,}2551;\;0{,}3449)"))))
p.ficha("tipo-2",dos(rec("Tamaño mínimo",F(r"n\ge\frac{z_{\alpha/2}^2\;\hat p\,\hat q}{E^2}"),P(r"Sin estimación previa: $\hat p=\hat q=0{,}5$, el caso más desfavorable.","Se redondea siempre hacia arriba.",r"$z_{\alpha/2}$ se justifica igual: $\,P(Z\le z_{\alpha/2})=1-\alpha/2$")),
  rec("Ejemplo",P(r"Error máximo del 3 %, confianza del 95 % y sin estimación previa:"),F(r"n\ge\frac{1{,}96^2\cdot0{,}5\cdot0{,}5}{0{,}03^2}\approx1067{,}1"),P("Hacen falta 1068 personas."))))
p.ficha("tipo-3",dos(rec("Del intervalo $(a;\\,b)$ a los datos",F(r"\hat p=\frac{a+b}2\qquad E=\frac{b-a}2"),P(r"De $E=z_{\alpha/2}\sqrt{\dfrac{\hat p\,\hat q}n}$ se despeja $n$ o $z_{\alpha/2}$.",r"Casos en la muestra: $\hat p\cdot n$",r"Con $z_{\alpha/2}=2{,}05$: $\;1-\alpha/2=0{,}9798$, confianza del 95,96 %")),
  rec("Ejemplo",P(r"$(0{,}26;\;0{,}34)$ con una confianza del 95 %:"),intervalo(.26,.34,[(.3,True)],"Intervalo de 0,26 a 0,34 con la proporción, 0,3, en el centro"),F(r"\hat p=0{,}3\qquad E=0{,}04"),F(r"n=\frac{1{,}96^2\cdot0{,}3\cdot0{,}7}{0{,}04^2}\approx504"),P(r"Casos: $0{,}3\cdot504\approx151$"))))
p.ficha("tipo-4",dos(rec("Qué le pasa al error",F(r"E=z_{\alpha/2}\sqrt{\frac{\hat p\,\hat q}n}"),P(r"$n\uparrow\;\Rightarrow\;E\downarrow$",r"$1-\alpha\uparrow\;\Rightarrow\;z_{\alpha/2}\uparrow\;\Rightarrow\;E\uparrow$",r"Amplitud: $A=2E$",r"Menos error con la misma confianza:&nbsp;más&nbsp;$n$.")),
  rec(r"¿Se puede admitir que $p=0{,}64$?",intervalo(.6,.7,[(.64,True),(.75,False)],"Intervalo de 0,60 a 0,70: 0,64 está dentro y 0,75 está fuera"),P(r"$0{,}64\in(0{,}60;\,0{,}70)$: se puede admitir, con esa confianza.",r"$0{,}75\notin(0{,}60;\,0{,}70)$: no se puede admitir."))))
p.guarda()
