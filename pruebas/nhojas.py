"""nhojas.py puerto ancho alto página… : cuántas hojas ocupa el anverso de cada tarjeta de 2.º Bach, y si algo se sale"""
import sys,json
from playwright.sync_api import sync_playwright
P,W,H=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); R={}
JS="""()=>{var f=document.querySelector('.m-flujo'),H=f.clientHeight,b=f.getBoundingClientRect(),d=0; f.querySelectorAll('svg.graf,table,.katex-display,p,h4,.cm-n,.cm-op').forEach(x=>{if(x.closest('details:not([open]),.dorso,.m-ancha'))return;var r=x.getBoundingClientRect();if(r.width&&r.right>b.right+3)d++});return [Math.round(f.scrollHeight/H),d,parseFloat(getComputedStyle(f.querySelector('.frente')||f.querySelector('.tarjeta-tipo')).fontSize).toFixed(1)]}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
    for t in sys.argv[4:]:
        pg=b.new_page(viewport={"width":W,"height":H}); pg.goto("http://localhost:%s/%s"%(P,t)); pg.wait_for_timeout(700)
        for i in pg.evaluate("[...document.querySelectorAll('#teoria>.tarjeta-tipo[id]')].map(x=>x.id)"):
            pg.evaluate("h=>{location.hash=h}",i); pg.wait_for_timeout(330); R[t+"#"+i]=pg.evaluate("()=>{var f=[...document.querySelectorAll('#teoria>.tarjeta-tipo')].find(x=>!x.classList.contains('oculta-pant'));return f?1:0}") and pg.evaluate(JS)
        pg.close()
json.dump(R,open("/tmp/nh_%s_%d.json"%(P,W),"w")); print(P,W,len(R))
