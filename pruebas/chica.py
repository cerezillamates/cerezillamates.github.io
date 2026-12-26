"""chica.py ancho alto min página… : texto (no fórmula pequeña) que se queda pequeño en la pizarra, abriendo los desplegables"""
import sys,collections
from playwright.sync_api import sync_playwright
W,H,MIN=int(sys.argv[1]),int(sys.argv[2]),float(sys.argv[3])
JS="""(MIN)=>{var f=document.querySelector('.m-flujo'); if(!f) return []; f.querySelectorAll('details').forEach(d=>d.open=true); var o={},tw=document.createTreeWalker(f,NodeFilter.SHOW_TEXT),n;
 while(n=tw.nextNode()){ if(!n.data.trim()) continue; var p=n.parentNode; if(p.closest('svg,.katex-mathml,.m-salto,select,button,input,script,style')) continue; var k=p.closest('.katex'); var e=k||p; var r=e.getBoundingClientRect(); if(!r.width||!r.height) continue; var fs=parseFloat(getComputedStyle(e).fontSize); if(fs<MIN){ var q=e; while(q&&!q.className) q=q.parentNode; var c=(k?k.parentNode.parentNode:p); var z=c.closest('details,.lab,.recuadro,.cmapa,figure,table,.dos-col,.tpau,.tpau-enu'); var s=c.tagName+'.'+(typeof c.className==='string'?c.className:'')+' < '+(z?z.tagName+'.'+z.className:''); (o[s]=o[s]||[fs.toFixed(0),0,n.data.trim().slice(0,40)])[1]++; } }
 return Object.entries(o)}"""
T=collections.OrderedDict()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"]); N=0
    for t in sys.argv[4:]:
        pg=b.new_page(viewport={"width":W,"height":H}); pg.goto("http://localhost:8812/"+t); pg.wait_for_timeout(800)
        ids=pg.evaluate("[...document.querySelectorAll('#teoria>.tarjeta-tipo[id]')].map(x=>x.id)")
        for i in ids:
            pg.evaluate("h=>{location.hash=h}",i); pg.wait_for_timeout(260); N+=1
            for s,v in pg.evaluate(JS,MIN):
                T.setdefault(s,[v[0],0,v[2],t.split('/')[-1]+'#'+i]); T[s][1]+=v[1]
        pg.close()
for s,v in sorted(T.items(),key=lambda x:-x[1][1]): print(v[1],v[0]+'px',s[:110],'|',v[2],'|',v[3])
print("hojas",N)
