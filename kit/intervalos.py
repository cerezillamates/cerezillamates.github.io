"""intervalos.py [--hazlo] archivo… : en las fórmulas, (0{,}2) escrito como decimal cuando es un intervalo o un punto pasa a (0,2), que se ve «(0, 2)».
   Los decimales de verdad — f(0{,}5), el valor que se prueba en [1{,}9] — se quedan como están."""
import re,sys,html,collections
sys.path.insert(0,"/home/claude/kit"); from tarjeta import P as Pag
PAR=re.compile(r'([\[(])(-?\d+)\{,\}(-?\d+)([)\]])'); RAR=re.compile(r'(?<=[^\d\s])\{,\}|\{,\}(?=[^\d\s])')
DUDAS=collections.Counter(); PUNTOS=collections.Counter()
def es_par(t,m):
    a,x,y,b=m.groups(); pre=t[max(0,m.start()-16):m.start()]
    if y.startswith("-") or a+b in("[)","(]"): return True
    if a=="[": return not re.search(r'\\overset\{\s*$',pre)
    if t.strip()==m.group(): return True
    if re.search(r'(\\in|\\to|\\Rightarrow|\\iff|\\cup|\\notin|\\text\{[^{}]*\}|\\;|\\quad|\\ |\\,|&)\s*$',pre): return True
    if re.search(r'(?:^|[^A-Za-z\\])[PQAVM]\s*$',pre) and not re.search(r'^\s*(=|>|<|\})',t[m.end():]): PUNTOS[t[max(0,m.start()-12):m.end()+8]]+=1; return True
    if pre=="" : return True
    if re.search(r"[A-Za-z'}\d)\]=+\-<>*.]\s*$|\\cdot\s*$|\\approx\s*$",pre): return False
    if re.search(r'[,;:(\[{]\s*$',pre): return True
    DUDAS[t[max(0,m.start()-20):m.end()+12]]+=1; return False
def arregla(t):
    n=[0]
    def f(m):
        if es_par(t,m): n[0]+=1; return m[1]+m[2]+","+m[3]+m[4]
        return m.group()
    return PAR.sub(f,t),n[0]
if __name__=="__main__":
    A=sys.argv[1:]; H="--hazlo" in A; A=[a for a in A if a!="--hazlo"]; tot=0; V=collections.Counter(); NO=collections.Counter(); raros=collections.Counter()
    def uno(t):
        r,n=arregla(t)
        for m in PAR.finditer(t):
            (V if es_par(t,m) else NO)[t[max(0,m.start()-12):m.end()+4] if len(t)>14 else t]+=1
        for m in RAR.finditer(t): raros[t[max(0,m.start()-14):m.end()+10]]+=1
        return r,n
    for f in A:
        k=0
        if f.endswith(".html"):
            p=Pag(f)
            def g(m):
                global tot
                o=m.group()[1:-1]; r,n=uno(html.unescape(re.sub(r'¦\d+$','',o))); nonloc[0]+=n
                return m.group()[0]+(html.escape(r,quote=False).replace("'","&#x27;").replace('"',"&quot;") if n else o)+m.group()[-1]
            nonloc=[0]; p.t=re.sub(r'⟦.*?⟧|⟪.*?⟫',g,p.t,flags=re.S); k=nonloc[0]
            if H and k: p.guarda()
        else:
            s=open(f).read(); nonloc=[0]; dob='\\\\' in s
            def g(m):
                c=m.group(2); c2=c.replace('\\\\','\\') if dob else c; r,n=uno(c2); nonloc[0]+=n
                return m.group(1)+((r.replace('\\','\\\\') if dob else r) if n else c)+m.group(3)
            t=re.sub(r'(\$+)([^$]+)(\$+)',g,s); k=nonloc[0]
            if H and k: open(f,"w").write(t)
        if k: print(f,k)
        tot+=k
    print("pares",tot)
    print("--- NO cambia:"); [print("   ",n,x) for x,n in NO.most_common(60) if "overset" not in x and not re.search(r"^[^(\[]*[a-zA-Z']\(|'\)?\(",x)]
    print("--- puntos:",PUNTOS.most_common(40)); print("--- dudas:",DUDAS.most_common(40)); print("--- raros:",raros.most_common(60))
    print("--- cambia (muestra):",[x for x,n in V.most_common() if len(x)>10][:60])
