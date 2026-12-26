"""nhe.py puerto ancho alto tema… : hojas que ocupa cada ficha de ESO, 4.º y 1.º Bach (y si algo se sale por la derecha)"""
import sys,json
from playwright.sync_api import sync_playwright
P,W,H=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); R={}
JS="""()=>{var f=document.querySelector('.tc-rollo .m-flujo');if(!f)return null;var b=f.getBoundingClientRect(),d=0;f.querySelectorAll('svg,table,.katex-html,p,li').forEach(x=>{if(x.closest('.m-ancha'))return;var r=x.getBoundingClientRect();if(r.width&&r.right>b.right+3)d++});return [Math.round(f.scrollHeight/f.clientHeight),d,f.style.getPropertyValue('--letra')||'1']}"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
    for t in sys.argv[4:]:
        pg=b.new_page(viewport={"width":W,"height":H}); er=[]; pg.on("pageerror",lambda e:er.append(str(e)[:100])); pg.goto("http://localhost:%s/%s/index.html"%(P,t)); pg.wait_for_timeout(700)
        if not pg.evaluate("!!window.TEMA&&!!TEMA.apartados"): pg.close(); continue
        L=pg.evaluate("""()=>TEMA.apartados.flatMap((A,a)=>{var r=[],S=(window.SESION||[])[a]||{};if(S.e)r.push((a+1)+'-empezar-1');A.fichas.forEach((f,i)=>{r.push((a+1)+'-ficha-'+(i+1));if(!A.detras||(A.detras[i]||[]).length)r.push((a+1)+'-detras-'+(i+1))});if(S.m)r.push((a+1)+'-error-1');for(var i=0;i*4<(A.clase||[]).length;i++)r.push((a+1)+'-clase-'+(i+1));return r})""")
        for h in L:
            pg.evaluate("h=>{location.hash=h}",h); pg.wait_for_timeout(110); R[t+"#"+h]=pg.evaluate(JS)
        if er: print("ERROR",t,er[:2],flush=True)
        pg.close()
json.dump(R,open("/tmp/nhe_%s_%d_%s.json"%(P,W,sys.argv[4].split("/")[0]),"w")); print(P,W,len(R))
