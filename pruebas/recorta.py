"""recorta.py ancho alto página… : fórmulas de 2.º Bach a las que su caja les come el final (la última letra sobresale)"""
import sys
from playwright.sync_api import sync_playwright
W,H=int(sys.argv[1]),int(sys.argv[2])
JS="""()=>{var f=document.querySelector('.m-flujo'),o=[]; f.querySelectorAll('.katex-html').forEach(function(k){ if(k.closest('details:not([open])')) return; var r=k.getBoundingClientRect(); if(!r.width) return; var B=[...k.querySelectorAll(':scope>.base')], u=B.length?B[B.length-1].getBoundingClientRect():r; var x=k.parentNode; while(x&&x!==f){ var c=getComputedStyle(x); if(/auto|scroll|hidden|clip/.test(c.overflowX)){ var q=x.getBoundingClientRect(); if(u.right>q.right-2.5&&u.right<q.right+60){ var m=k.parentNode.querySelector('annotation'); o.push([x.tagName+'.'+x.className,Math.round((u.right-q.right)*10)/10,(m?m.textContent:k.textContent).slice(-34)]); } break; } x=x.parentNode; } }); return o}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"]); N=0; import collections; C=collections.Counter()
    for t in sys.argv[3:]:
        pg=b.new_page(viewport={"width":W,"height":H}); pg.goto("http://localhost:8812/"+t); pg.wait_for_timeout(800)
        for i in pg.evaluate("[...document.querySelectorAll('#teoria>.tarjeta-tipo[id]')].map(x=>x.id)"):
            pg.evaluate("h=>{location.hash=h}",i); pg.wait_for_timeout(350); r=pg.evaluate(JS); N+=len(r)
            for x in r: C[x[0]]+=1
            if r: print(t.replace('2bach-ccss/','')+"#"+i,r[:3],flush=True)
        pg.close()
    print(N,C.most_common(8))
