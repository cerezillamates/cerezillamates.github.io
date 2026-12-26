"""cortes2.py puerto ancho página… : 2.º Bach, hojas y renglones cortados"""
import sys,json
from playwright.sync_api import sync_playwright
P,W=sys.argv[1],int(sys.argv[2])
JS="""()=>{var f=document.querySelector('.m-flujo'); if(!f) return null;var H=f.clientHeight, y0=f.getBoundingClientRect().top-f.scrollTop, out=[], n=Math.round(f.scrollHeight/H);
 if(n>1){var tw=document.createTreeWalker(f,NodeFilter.SHOW_TEXT),nd,r=document.createRange(); while(nd=tw.nextNode()){ if(!nd.data.trim()||nd.parentNode.closest('.katex-mathml,svg,.m-salto')) continue; r.selectNodeContents(nd); for(const q of r.getClientRects()){ if(q.height<4||q.width<2) continue; var t=q.top-y0,b=q.bottom-y0,m=q.height*.22; if(Math.floor((t+m)/H)!==Math.floor((b-m)/H)){ out.push(nd.data.trim().slice(0,40)); break; } } }}
 return [n,out.length,out.slice(0,2),f.querySelectorAll('.m-renglones').length]}"""
R={}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
    for t in sys.argv[3:]:
        pg=b.new_page(viewport={"width":W,"height":844 if W<800 else 768}); er=[]; pg.on("pageerror",lambda e:er.append(str(e)[:80])); pg.goto("http://localhost:%s/%s"%(P,t)); pg.wait_for_timeout(900)
        ids=pg.evaluate("[...document.querySelectorAll('#teoria>.tarjeta-tipo[id]')].map(x=>x.id)")
        for i in ids:
            pg.evaluate("h=>{location.hash=h}",i); pg.wait_for_timeout(170); R[t+"#"+i]=pg.evaluate(JS)
            if pg.evaluate("()=>{var b=document.querySelector('.m-voltea');if(b){b.click();return 1}return 0}"):
                pg.wait_for_timeout(420); R[t+"#"+i+"/d"]=pg.evaluate(JS); pg.evaluate("document.querySelector('.m-voltea')&&document.querySelector('.m-voltea').click()"); pg.wait_for_timeout(120)
        if er: print("ERROR",t,er[:2])
        pg.close()
json.dump(R,open("/tmp/c2_%s_%d.json"%(P,W),"w")); print(P,W,"hojas",len(R),"cortes",sum(1 for v in R.values() if v and v[1]))
