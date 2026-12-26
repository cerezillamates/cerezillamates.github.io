"""fuera.py ancho alto páginas… : fórmulas de línea que se salen de la hoja por la derecha (ficha y dorso)"""
import sys
from playwright.sync_api import sync_playwright
W,H=int(sys.argv[1]),int(sys.argv[2])
JS="""()=>{var f=document.querySelector('.m-flujo')||document.body,R=f.getBoundingClientRect().right,o=[];f.querySelectorAll('.katex-html').forEach(k=>{if(k.closest('.katex-display,details:not([open]),.m-ancha,table'))return;var B=k.querySelectorAll('.base');B.forEach(b=>{var r=b.getBoundingClientRect();if(r.width&&r.right>R+3)o.push((k.parentNode.querySelector('annotation')||k).textContent.slice(0,40)+' '+Math.round(r.right-R))})});return o}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"]); N=0
    for t in sys.argv[3:]:
        pg=b.new_page(viewport={"width":W,"height":H}); pg.goto("http://localhost:8812/"+t); pg.wait_for_timeout(800)
        for i in pg.evaluate("[...document.querySelectorAll('#teoria>.tarjeta-tipo[id]')].map(x=>x.id)"):
            pg.evaluate("h=>{location.hash=h}",i); pg.wait_for_timeout(330)
            for cara in (0,1):
                if cara:
                    if not pg.evaluate("()=>{var v=document.querySelector('.m-voltea');if(!v||!v.getBoundingClientRect().width)return 0;v.click();return 1}"): break
                    pg.wait_for_timeout(500)
                r=pg.evaluate(JS); N+=len(r)
                if r: print(t.replace('2bach-ccss/','')+"#"+i,'dorso' if cara else '',r[:3],flush=True)
        pg.close()
    print('fuera',N)
