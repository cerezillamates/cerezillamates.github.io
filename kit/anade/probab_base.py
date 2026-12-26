"""probab_base.py : lo común de probab.py e infer.py (recuadros, dos columnas, flechas, árboles y escribir la ficha en su página)"""
import sys,re; sys.path.insert(0,'/home/claude/kit/anade'); from dibprob import *; import json
R="/home/claude/cerezillamates.github.io/2bach-ccss/"
def rec(tit,*c): return '<div class="recuadro def"><span class="tit">%s</span>%s</div>'%(tit,"".join(c))
def dos(*c): return '<div class="dos-col">%s</div>'%"".join("<div>%s</div>"%x if not x.startswith('<div class="recuadro') or x.count('<div class="recuadro')>1 else x for x in c)
def P(*c): return "".join("<p>%s</p>"%x for x in c)
def F(x): return '<div class="formula">$$ %s $$</div>'%x
def flechas(*c,fin=None): return '<div class="cmapa cm-sin-raiz"><div class="cm-fila">%s</div>%s</div>'%('<span class="cm-fl" aria-hidden="true">→</span>'.join('<div class="cm-n">%s</div>'%x for x in c),'<div class="cm-fin"><div class="cm-n">%s</div></div>'%fin if fin else "")
def arbol(R): return "<div class=\"arbol\" data-arbol='%s'></div>"%json.dumps(R,ensure_ascii=False).replace("'","&#39;")
class Pag:
    def __init__(s,f): s.f=R+f; s.t=open(s.f).read()
    def ficha(s,tipo,html):
        i=s.t.index('id="%s"'%tipo); a=s.t.index('</h3>',i)+5
        # hasta los ejercicios (o el rótulo que los precede)
        b=min(x for x in (s.t.find('<div class="ppau"',a),s.t.find('<h4 class="tpau-h4"',a)) if x>0)
        s.t=s.t[:a]+"\n  "+html+"\n  "+s.t[b:]
    def guarda(s): open(s.f,"w").write(s.t); print(s.f.replace(R,""))
