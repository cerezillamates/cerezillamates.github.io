"""tarjeta.py : para retocar las páginas de 2.º de Bachillerato, que llevan las fórmulas ya compuestas.
   from tarjeta import P
   p = P("2bach-ccss/analisis/graficas.html")
   p.cambia('texto con ⟦x_v=\\dfrac{-b}{2a}⟧', 'texto nuevo con ⟦y=3⟧')   # ⟦…⟧ fórmula en línea, ⟪…⟫ fórmula centrada
   p.guarda()
   Al leer, cada fórmula queda como ⟦tex⟧; al guardar, vuelve su HTML (las nuevas se componen con el KaTeX de la web)."""
import re,html,json,subprocess,os
R="/home/claude/cerezillamates.github.io/"
AB=re.compile(r'<span class="katex(-display)?">')
def _fin(s,i):
    n=0
    for x in re.finditer(r'<span\b|</span>',s[i:]):
        n+=1 if x.group()!='</span>' else -1
        if n==0: return i+x.end()
    raise ValueError("span sin cerrar")
class P:
    def __init__(self,ruta):
        self.ruta=R+ruta; s=open(self.ruta).read(); self.orig=s; self.d={}; out=[]; i=0
        while True:
            m=AB.search(s,i)
            if not m: out.append(s[i:]); break
            e=_fin(s,m.start()); k=s[m.start():e]; t=re.search(r'<annotation encoding="application/x-tex">(.*?)</annotation>',k,re.S)
            out.append(s[i:m.start()])
            if not t: out.append(k)
            else:
                disp=bool(m.group(1)); c=t.group(1); L=self.d.setdefault((c,disp),[]); 
                if k not in L: L.append(k)
                n=L.index(k); marca='' if n==0 else '¦%d'%n
                out.append(('⟪%s%s⟫' if disp else '⟦%s%s⟧')%(c,marca))
            i=e
        self.t=''.join(out); assert self._abre(self.t)==s, "no se recompone igual"
    def _abre(self,t):
        nuevas=[]
        def quita(m):
            disp=m.group()[0]=='⟪'; c=m.group()[1:-1]; q=re.match(r'(.*)¦(\d+)$',c,re.S); n=0
            if q: c,n=q.group(1),int(q.group(2))
            if (c,disp) in self.d: return self.d[(c,disp)][n]
            nuevas.append((c,disp)); return '\x00%d\x00'%(len(nuevas)-1)
        r=re.sub(r'⟦.*?⟧|⟪.*?⟫',quita,t,flags=re.S)
        if nuevas:
            js='const k=require("%sassets/katex/katex.min.js");let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{console.log(JSON.stringify(JSON.parse(s).map(([t,d])=>k.renderToString(t,{displayMode:d,throwOnError:true,strict:false}))))})'%R
            o=subprocess.run(["node","-e",js],input=json.dumps([(html.unescape(c),d) for c,d in nuevas]),capture_output=True,text=True)
            if o.returncode: raise SystemExit(o.stderr[:600])
            H=json.loads(o.stdout); r=re.sub('\x00(\\d+)\x00',lambda m:H[int(m.group(1))],r)
        return r
    def cambia(self,a,b,veces=1):
        n=self.t.count(a); assert n==veces,"está %d veces: %s"%(n,a[:90]); self.t=self.t.replace(a,b); return self
    def ve(self,t,a=200,d=600):
        i=self.t.find(t); print(self.t[max(0,i-a):i+d] if i>=0 else "no está: "+t)
    def guarda(self):
        s=self._abre(self.t)
        if s!=self.orig: open(self.ruta,"w").write(s); print("guardada",self.ruta.replace(R,""))
        else: print("sin cambios",self.ruta.replace(R,""))
