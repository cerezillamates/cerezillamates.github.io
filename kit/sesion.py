"""sesion.py : lee sesiones/<curso>-<tema>.txt y escribe <curso>/<tema>/sesion.js; pone el archivo en index.html y cambia los enlaces del curso.
   ## título (uno por apartado) · ? pregunta || respuesta · ! enunciado || línea ;; línea || cuál falla || bien ;; bien || por qué
   Las líneas de un error son fórmulas si no llevan $ ni empiezan por ~ (texto)."""
import sys,re,json,glob,os
os.chdir("/home/claude/cerezillamates.github.io"); V=open("../kit/sesion.v").read().strip()
def linea(x): x=x.strip(); return x[1:].strip() if x.startswith("~") else x if "$" in x else "$"+x+"$"
UNI=re.compile(r"(?<=[\d$]) (?=(?:°C|€|%|[cdmkh]?m²|[cdm]?m³|[cdmkh]m|[kmcd]?[gL]|km/h|ha|min|[hms])(?![\w°]))")
def une(x): return UNI.sub("\u00a0",x)   # el número no se separa de su unidad
def lee(p):
    A=[]
    for n,l in enumerate(open(p),1):
        l=une(l.strip())
        if not l or l.startswith("//"): continue
        if l.startswith("##"): A.append({"t":l[2:].strip(),"e":[],"m":[]}); continue
        P=[x.strip() for x in l[1:].split("||")]
        if l[0]=="?": assert len(P)==2,(p,n,l); A[-1]["e"].append(P)
        elif l[0]=="!":
            assert len(P)==5,(p,n,len(P),l); m=[linea(x) for x in P[1].split(";;")]; k=int(P[2]); b=[linea(x) for x in P[3].split(";;")]; assert 1<=k<=len(m),(p,n); A[-1]["m"].append([P[0],m,k,b,P[4]])
        else: raise SystemExit((p,n,l))
    return A
js=lambda x: json.dumps(x,ensure_ascii=False)
def prima(x): return "$".join(re.sub(r"([fgyX])('+)",r"\1\\kern.14em{}\2",y) if i%2 else y for i,y in enumerate(x.split("$"))) if isinstance(x,str) else [prima(y) for y in x] if isinstance(x,list) else x   # f' separada de la f, como en las fichas
for p in sorted(glob.glob("../kit/sesiones/*.txt")):
    c,t=os.path.basename(p)[:-4].split("-",1) if not os.path.basename(p).startswith(("4eso-a-","1bach-ccss-")) else (("4eso-a",os.path.basename(p)[7:-4]) if "4eso-a-" in p else ("1bach-ccss",os.path.basename(p)[11:-4]))
    d=c+"/"+t; A=lee(p); A=[{**a,"e":prima(a["e"]),"m":prima(a["m"])} for a in A] if c=="1bach-ccss" else A; h=open(d+"/index.html").read()
    for i,a in enumerate(A,1):
        if len(a["e"])!=4 or not 2<=len(a["m"])<=3: print("OJO",d,i,len(a["e"]),len(a["m"]))
    s="/* Para empezar (e: pregunta, respuesta) y ¿dónde está el error? (m: enunciado, lo que escribe un alumno, qué línea falla, lo correcto, por qué) */\nwindow.SESION = [\n"+",\n".join("/* %d. %s */\n{e: [\n %s],\nm: [\n %s]}"%(i,a["t"],",\n ".join(js(x) for x in a["e"]),",\n ".join(js(x) for x in a["m"])) for i,a in enumerate(A,1))+"\n];\n"
    igual=os.path.exists(d+"/sesion.js") and open(d+"/sesion.js").read()==s and "sesion.js?v=" in h
    open(d+"/sesion.js","w").write(s)
    if not igual: h=re.sub(r'<script src="sesion\.js[^\n]*\n',"",h); h,n=re.subn(r'(<script src="\.\./\.\./assets/v2/pizarra-clase\.js)',lambda m:'<script src="sesion.js?v='+V+'"></script>\n'+m[1],h,count=1); assert n==1,d
    if not igual: h=re.sub(r'(v2/tema-clase\.(?:js|css)\?v=)\w+',r'\g<1>'+V,h); open(d+"/index.html","w").write(h)
    q=open(c+".html").read(); q2=re.sub(r'(href="'+re.escape(d)+r'/(?:index\.html)?#(\d+))-ficha-1"',lambda m:m[1]+"-empezar-1\"" if int(m[2])<=len(A) else m[0],q)
    if q2!=q: open(c+".html","w").write(q2)
    print(d,len(A),"apartados")
