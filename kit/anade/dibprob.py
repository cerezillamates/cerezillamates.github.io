"""dibprob.py : dibujos de Probabilidad e Inferencia (2.º Bach): conjuntos, campanas, barras, tablas. Cada uno devuelve el <figure> entero."""
import math
def fig(vb,cuerpo,alt,pie="",cls=""):
    return '<figure class="dpb hoja-graf%s"><svg viewBox="0 0 %d %d" role="img" aria-label="%s">%s</svg>%s</figure>'%((" "+cls if cls else ""),vb[0],vb[1],alt.replace('"',"'"),cuerpo,"<figcaption>%s</figcaption>"%pie if pie else "")
def t(x,y,s,anc="middle",cls=""): return '<text x="%g" y="%g" text-anchor="%s"%s>%s</text>'%(x,y,anc,' class="%s"'%cls if cls else "",s)
# ---- conjuntos
T,Bt="150,48.8","150,151.2"
REG={"A-B":"M%s A62,62 0 1 0 %s A62,62 0 0 1 %s Z"%(T,Bt,T),"B-A":"M%s A62,62 0 1 1 %s A62,62 0 0 0 %s Z"%(T,Bt,T),
     "AB":"M%s A62,62 0 0 1 %s A62,62 0 0 1 %s Z"%(T,Bt,T),"U":"M%s A62,62 0 1 0 %s A62,62 0 1 0 %s Z"%(T,Bt,T)}
RECT="M6,6 H294 V194 H6 Z"
def venn(claro=(),oscuro=(),nums=None,alt="",pie="",A="A",B="B"):
    """regiones: A-B, B-A, AB, U, fuera, noAB, A, B ; nums = (solo A, los dos, solo B, fuera)"""
    def r(n,c):
        if n=="fuera": return '<path class="%s" fill-rule="evenodd" d="%s %s"/>'%(c,RECT,REG["U"])
        if n=="noAB": return '<path class="%s" fill-rule="evenodd" d="%s %s"/>'%(c,RECT,REG["AB"])
        if n in("A","B"): return '<circle class="%s" cx="%d" cy="100" r="62"/>'%(c,115 if n=="A" else 185)
        return '<path class="%s" d="%s"/>'%(c,REG[n])
    s="".join(r(n,"s1") for n in claro)+"".join(r(n,"s2") for n in oscuro)
    s+='<path class="l f" d="%s"/><circle class="l" cx="115" cy="100" r="62"/><circle class="l" cx="185" cy="100" r="62"/>'%RECT+t(62,42,A,cls="g")+t(238,42,B,cls="g")
    if nums:
        for x,y,n in zip((86,150,214,270),(107,107,107,182),nums):
            if n: s+=t(x,y,n)
    return fig((300,200),s,alt,pie,"cj")
def separados(alt,pie=""):
    return fig((300,150),'<path class="l f" d="M6,6 H294 V144 H6 Z"/><circle class="s1" cx="90" cy="78" r="48"/><circle class="s1" cx="210" cy="78" r="48"/><circle class="l" cx="90" cy="78" r="48"/><circle class="l" cx="210" cy="78" r="48"/>'+t(90,85,"A",cls="g")+t(210,85,"B",cls="g"),alt,pie,"cj")
def cuadro(a,b,alt,pie="",la="A",lb="B"):
    """cuadrado 1x1: A a lo ancho (a), B a lo alto (b), igual dentro y fuera de A"""
    x0,y0,W,H=30,24,250,120; xa=x0+W*a; yb=y0+H*(1-b)
    s='<rect class="s1" x="%g" y="%g" width="%g" height="%g"/><rect class="s2" x="%g" y="%g" width="%g" height="%g"/>'%(xa,yb,W*(1-a),H*b,x0,yb,W*a,H*b)
    s+='<rect class="l" x="%d" y="%d" width="%d" height="%d"/><line class="l" x1="%g" y1="%d" x2="%g" y2="%d"/><line class="l" x1="%d" y1="%g" x2="%d" y2="%g"/>'%(x0,y0,W,H,xa,y0,xa,y0+H,x0,yb,x0+W,yb)
    s+=t(x0+W*a/2,17,la,cls="g")+'<g class="ra">'+t(xa+W*(1-a)/2,17,la,cls="g")+'<line class="l m" x1="%g" y1="1" x2="%g" y2="1"/></g>'%(xa+W*(1-a)/2-7,xa+W*(1-a)/2+7)+t(14,yb+H*b/2+6,lb,cls="g")
    return fig((290,150),s,alt,pie,"cj")
# ---- barra partida en trozos: [(ancho 0..1, texto dentro, clase)], con otro piso opcional
def barra(pisos,alt,pie="",alto=34):
    s="";y=26
    for P in pisos:
        x=10.0
        for w,tx,c,arr in P:
            W=280*w; s+='<rect class="%s l1" x="%g" y="%d" width="%g" height="%d"/>'%(c,x,y,W,alto)
            if tx: s+=t(x+W/2,y+alto/2+6,tx)
            if arr: s+=t(x+W/2,y-7,arr,cls="r")
            x+=W
        y+=alto+30
    return fig((300,y-18),s,alt,pie)
# ---- campanas
def campana(sombra=None,marcas=(),alt="",pie="",otra=None,textos=(),alto=116,sig=1.0):
    """sombra=(z1,z2) o None; marcas=[(z,texto)]; otra=k: segunda campana k veces más estrecha (y más alta)"""
    X=lambda z:150+z*42; base=alto-22; top=14; pico=(base-top)/(otra or 1)
    Y=lambda z,k=1:base-pico*k*math.exp(-(z*k)**2/2)
    def curva(k=1,a=-3.3,b=3.3,n=160): return " L".join("%.1f,%.1f"%(X(a+(b-a)*i/n),Y(a+(b-a)*i/n,k)) for i in range(n+1))
    s=""
    if sombra:
        a,b=max(-3.3,sombra[0]),min(3.3,sombra[1]); s+='<path class="s1" d="M%.1f,%d L%s L%.1f,%d Z"/>'%(X(a),base,curva(1,a,b,80),X(b),base)
    s+='<path class="l" d="M%s"/>'%curva()
    if otra: s+='<path class="l az" d="M%s"/>'%curva(otra)
    s+='<line class="l e" x1="6" y1="%d" x2="294" y2="%d"/>'%(base,base)
    for z,x in marcas: s+='<line class="l e" x1="%.1f" y1="%d" x2="%.1f" y2="%d"/>'%(X(z),base,X(z),base+5)+t(X(z),base+20,x)
    for z,y,x,c in textos: s+=t(X(z),y,x,cls=c)
    return fig((300,alto),s,alt,pie)
# ---- tabla de las sumas de dos dados
def sumas(marca,alt,pie=""):
    s="";c=26;x0=34;y0=30
    for i in range(1,7):
        s+=t(x0+c*(i-.5),20,str(i),cls="g")+t(16,y0+c*(i-.5)+6,str(i),cls="g")
        for j in range(1,7):
            on=i+j==marca; s+='<rect class="%s l1" x="%g" y="%g" width="%d" height="%d"/>'%("s2" if on else "s0",x0+c*(j-1),y0+c*(i-1),c,c)+t(x0+c*(j-.5),y0+c*(i-.5)+6,str(i+j),cls="b" if on else "")
    return fig((200,192),s,alt,pie,"baja")
# ---- valores de X en fila: los que cumplen la condición y el que se pide
def valores(n,cond,pide,alt,pie=""):
    s="";c=300/(n+1.0)
    for k in range(n+1):
        cl="s2" if k in pide else "s1" if k in cond else "s0"; s+='<rect class="%s l1" x="%g" y="6" width="%g" height="34"/>'%(cl,k*c+1,c-2)+t(k*c+c/2,29,str(k),cls="b" if k in pide else "")
    return fig((300,46),s,alt,pie)
# ---- recta con un intervalo y puntos dentro o fuera
def intervalo(a,b,puntos,alt,pie="",lo=None,hi=None):
    f=lambda v:("%g"%v).replace(".",",")
    lo=lo if lo is not None else a-(b-a)*.5; hi=hi if hi is not None else b+(b-a)*.6; X=lambda v:10+280*(v-lo)/(hi-lo)
    s='<line class="l e" x1="6" y1="40" x2="294" y2="40"/><line class="in" x1="%.1f" y1="40" x2="%.1f" y2="40"/>'%(X(a),X(b))
    for v in(a,b): s+='<circle class="h" cx="%.1f" cy="40" r="5"/>'%X(v)+t(X(v),66,f(v))
    for v,ok in puntos: s+='<circle class="%s" cx="%.1f" cy="40" r="5"/>'%("ok" if ok else "no",X(v))+t(X(v),24,f(v),cls="v" if ok else "r")
    return fig((300,74),s,alt,pie)
# ---- puntos: muestreos
def puntos(modo):
    s="";e=set()
    if modo=="simple": e={2,7,9,16,19,22}
    if modo=="sistematico": e=set(range(1,24,4))
    if modo=="estratos": e={1,5,14,7,20,22}
    if modo=="grupos": e=set(range(6,12))
    for k in range(24):
        if modo=="estratos": col=k%12; x=10+col*17+(10 if col>=6 else 0)+(10 if col>=10 else 0); y=11+17*(k//12); g=0 if col<6 else 1 if col<10 else 2
        elif modo=="grupos": q=k//6; x=10+(k%3)*15+q*56; y=11+17*((k%6)//3); g=0
        else: x=10+(k%12)*18; y=11+17*(k//12); g=0
        s+='<circle class="%s" cx="%g" cy="%g" r="6"/>'%("d1" if k in e else "d0"+(" g%d"%g if modo=="estratos" else ""),x,y)
    return '<svg class="dpb-p" viewBox="0 0 226 40" role="img" aria-label="">%s</svg>'%s
