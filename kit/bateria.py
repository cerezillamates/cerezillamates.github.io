"""bateria.py : lee baterias/<curso>-<tema>.txt y escribe <curso>/<tema>/preguntas.js y bateria.html (temas de contenido/apN.js, sin datos.js)
   # curso | página | tema | número | apartado ;; apartado…
   n | tipo | enunciado || línea ;; línea || respuesta || pista     (respuesta: número y unidad, u opciones separadas por // con la buena la primera)
   En los pasos, una línea es una fórmula si no lleva $ ni empieza por ~; cada ~ empieza un paso; las fórmulas que siguen van en el mismo."""
import re,json,glob,os,sys
os.chdir("/home/claude/cerezillamates.github.io"); V=open("../kit/sesion.v").read().strip(); js=lambda x: json.dumps(x,ensure_ascii=False)
def pasos(t):
    P=[]
    for l in [x.strip() for x in t.split(";;")]:
        if l.startswith("~"): P.append(l[1:].strip())
        else:
            f="$$"+l+"$$"
            if P: P[-1]+=f
            else: P.append(f)
    return P
for p in sorted(glob.glob("../kit/baterias/*.txt")):
    c,t=os.path.basename(p)[:-4].split("-",1); d=c+"/"+t; L=[l.strip() for l in open(p) if l.strip() and not l.startswith("//")]
    C=[x.strip() for x in L[0][1:].split("|")]; A=[x.strip() for x in C[4].split(";;")]; Q=[]; ant=0
    for l in L[1:]:
        a,tipo,r=l.split("|",2); r=[x.strip() for x in r.split("||")]; assert len(r)==4,(p,len(r),l[:90]); a=int(a); assert a>=ant; ant=a
        en,pa,re_,pi=r
        if "//" in re_: R=[x.strip() for x in re_.split("//")]; assert len(R)==3,l; u=""
        else:
            m=re.match(r"^(-?[\d ]+(?:,\d+)?)\s*(.*)$",re_); assert m,l; R=float(m[1].replace(" ","").replace(",",".")); R=int(R) if R==int(R) else R; u=m[2]
        Q.append("B(%d, %s, %s, %s, %s, %s, %s);"%(a,js(en),js(pasos(pa)),js(tipo.strip()),js(R),js(u),js(pi)))
    if len(Q)!=20: print("OJO",d,len(Q))
    s='/* Batería de 20 para el examen. Las fichas de este tema están en contenido/apN.js: aquí solo hacen falta los nombres de los apartados */\n(function(){\nvar B = K.bat, A = function(t){ return {t: t, d: "", f: [], e: [], o: [], c: []}; };\nK.tema(%s, %s, %s, "", [%s]);\nTEMA.num = %s;\n'%(js(C[0]),js(C[1]),js(C[2]),", ".join("A(%s)"%js(x) for x in A),C[3])+"\n".join(Q)+"\n})();\n"
    open(d+"/preguntas.js","w").write(s)
    b=open("2eso/enteros/bateria.html").read(); b=re.sub(r"<title>.*?</title>",f"<title>Batería para el examen · {C[2]} · {C[0]}</title>",b).replace("2eso/enteros",d)
    b=re.sub(r'<script src="datos\.js[^\n]*\n',"",b); b=re.sub(r'(preguntas\.js\?v=)\w+',r'\g<1>'+V,b); assert "Números enteros" not in b,re.findall(r".*Números enteros.*",b); open(d+"/bateria.html","w").write(b)
    print(d,len(Q))
