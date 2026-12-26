"""huerfano.py ancho alto páginas… : signos (. , ; : ) ») que se quedan solos al principio de un renglón, detrás de una fórmula"""
import sys
from playwright.sync_api import sync_playwright
W,H=int(sys.argv[1]),int(sys.argv[2])
JS="""()=>{var f=document.querySelector('.m-flujo')||document.body,o=[],T=0;f.querySelectorAll('.katex').forEach(k=>{if(k.closest('.katex-display,details:not([open])'))return;var r=k.getBoundingClientRect();if(!r.width)return;var e=k;while(!e.nextSibling&&e.parentNode!==f&&/^(SPAN)$/.test(e.parentNode.tagName))e=e.parentNode;var s=e.nextSibling;if(!s||s.nodeType!==3)return;var m=/^[)\\].,;:!?»”…%]/.exec(s.data);if(!m)return;T++;var g=document.createRange();g.setStart(s,0);g.setEnd(s,1);var c=g.getBoundingClientRect(),B=k.querySelectorAll('.base'),b=(B[B.length-1]||k).getBoundingClientRect();if(c.left<b.left&&c.top>b.top+4)o.push((k.querySelector('annotation')||k).textContent.slice(-18)+' '+s.data.slice(0,6))});return [T,o]}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"]); N=T=0
    for t in sys.argv[3:]:
        pg=b.new_page(viewport={"width":W,"height":H}); pg.goto("http://localhost:8812/"+t); pg.wait_for_timeout(800)
        for i in pg.evaluate("[...document.querySelectorAll('#teoria>.tarjeta-tipo[id]')].map(x=>x.id)"):
            pg.evaluate("h=>{location.hash=h}",i); pg.wait_for_timeout(330)
            for cara in (0,1):
                if cara:
                    if not pg.evaluate("()=>{var v=document.querySelector('.m-voltea');if(!v||!v.getBoundingClientRect().width)return 0;v.click();return 1}"): break
                    pg.wait_for_timeout(500)
                r=pg.evaluate(JS); N+=len(r[1]); T+=r[0]
                if r[1]: print(t.replace('2bach-ccss/','')+"#"+i,'dorso' if cara else '',r[1][:4],flush=True)
        pg.close()
    print('solos',N,'de',T)
