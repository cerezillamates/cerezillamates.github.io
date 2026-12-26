"""bat6.py curso/tema… : contesta una batería entera (nota 10) y guarda cada pregunta en /tmp/bq<n>.png"""
import sys
from playwright.sync_api import sync_playwright
from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
    for d in sys.argv[1:]:
        c=b.new_context(viewport={"width":1366,"height":768}); pg=c.new_page(); er=[]; L=[]; pg.on("pageerror",lambda e:er.append(str(e)[:120])); pg.on("dialog",lambda x:x.accept()); malas=[]
        pg.goto("http://localhost:8812/"+d+"/bateria.html"); pg.wait_for_timeout(300); pg.fill("#nom","Prueba Uno"); pg.click("#empezar")
        for i in range(20):
            pg.wait_for_selector(".bt-q"); pg.wait_for_timeout(60)
            s=pg.evaluate("i=>{var p=TEMA.test[i];return p.opciones?null:String(p.sol).replace('.',',')}",i)
            if s is not None: pg.fill("#r",s); pg.click("#comp")
            else: pg.evaluate("i=>document.querySelector('.bt-op[data-k=\"'+TEMA.test[i].ok+'\"]').click()",i)
            if not pg.query_selector("#fb.bien"): malas.append(i+1)
            f="/tmp/bq%d.png"%i; pg.wait_for_timeout(100); pg.screenshot(path=f); L.append(f); pg.click("#sig")
        pg.wait_for_selector("#cod",timeout=4000); t=pg.inner_text("body"); print(d,"nota 10" if "10" in t else "NOTA?","malas",malas,er); c.close()
        I=[Image.open(f).convert("RGB").resize((683,384)) for f in L]; q=Image.new("RGB",(683*4,384*5)); [q.paste(m,((i%4)*683,(i//4)*384)) for i,m in enumerate(I)]; q.save("/tmp/bq.jpg",quality=88)
