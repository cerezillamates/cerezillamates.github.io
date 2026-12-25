import glob
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
    for d in sorted(glob.glob("2eso/*/bateria.html")+glob.glob("4eso*/*/bateria.html")+glob.glob("1bach-ccss/*/bateria.html")):
        c=b.new_context(viewport={"width":390,"height":800}); pg=c.new_page(); er=[]; pg.on("pageerror",lambda e:er.append(str(e)[:120])); pg.on("dialog",lambda x:x.accept())
        malas=[]; ancho=[]
        try:
            pg.goto("http://localhost:8812/"+d); pg.wait_for_timeout(300); pg.fill("#nom","Prueba Uno"); pg.click("#empezar")
            for i in range(20):
                pg.wait_for_selector(".bt-q"); pg.wait_for_timeout(30)
                if pg.evaluate("document.documentElement.scrollWidth>innerWidth+1"): ancho.append(i+1)
                s=pg.evaluate("i=>{var p=TEMA.test[i];return p.opciones?null:String(p.sol).replace('.',',')}",i)
                if s is not None: pg.fill("#r",s); pg.click("#comp")
                else: pg.evaluate("i=>document.querySelector('.bt-op[data-k=\"'+TEMA.test[i].ok+'\"]').click()",i)
                if not pg.query_selector("#fb.bien"): malas.append(i+1)
                pg.click("#sig")
            pg.wait_for_selector("#cod",timeout=4000)
            t=pg.inner_text("body"); print(d,"nota 10" if "10" in t else "NOTA?","malas",malas,"anchas",ancho,er,flush=True)
        except Exception as e: print(d,"FALLO",str(e)[:150],er,flush=True)
        c.close()
