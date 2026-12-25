import sys,json
from playwright.sync_api import sync_playwright
c=sys.argv[1]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
    for nom,w,h in (("a",1366,768),("m",390,800)):
        x=b.new_context(viewport={"width":w,"height":h}); pg=x.new_page(); er=[]; pg.on("pageerror",lambda e:er.append(str(e)[:200])); pg.on("requestfailed",lambda r:er.append(r.url)); pg.on("response",lambda r:r.status>=400 and er.append(f"{r.status} {r.url}"))
        pg.goto(f"http://localhost:8812/{c}.html"); pg.wait_for_timeout(400); pg.screenshot(path=f"/tmp/r0_{nom}.png")
        pg.goto(f"http://localhost:8812/{c}/repaso/index.html"); pg.wait_for_timeout(500); pg.click("#ya"); assert pg.is_visible("#av"); pg.click("#todos"); pg.wait_for_timeout(100); pg.screenshot(path=f"/tmp/r1_{nom}.png")
        pg.click("#ya"); pg.wait_for_selector("#nom",timeout=15000); pg.wait_for_timeout(300); pg.screenshot(path=f"/tmp/r2_{nom}.png")
        pg.fill("#nom","Prueba Uno"); pg.click("#empezar"); S=[]
        for i in range(10):
            pg.wait_for_selector(".bt-q"); pg.wait_for_timeout(40); S.append(pg.inner_text(".bt-sec"))
            if i==3: pg.click("#nolase"); pg.wait_for_timeout(50)
            if i==1: pg.screenshot(path=f"/tmp/r3_{nom}.png")
            s=pg.evaluate("i=>{var p=TEMA.test[i];return p.opciones?null:String(p.sol).replace('.',',')}",i)
            if s is not None: pg.fill("#r",s); pg.click("#comp")
            else: pg.evaluate("i=>document.querySelector('.bt-op[data-k=\"'+TEMA.test[i].ok+'\"]').click()",i)
            assert pg.query_selector("#fb.bien"),i
            pg.click("#sig")
        pg.wait_for_selector("#cod"); pg.wait_for_timeout(300); pg.screenshot(path=f"/tmp/r4_{nom}.png"); print(S); print(pg.inner_text("h1.m-tit"),er)
        pg.click('.bt-t small a'); pg.wait_for_timeout(300); print(pg.inner_text(".bt-cont")); pg.go_back(); pg.wait_for_timeout(300)
        # veces que se repite: tres repasos seguidos
        V=[]
        for k in range(3):
            pg.goto("about:blank"); pg.goto(f"http://localhost:8812/{c}/repaso/index.html"); pg.wait_for_timeout(300); pg.click("#ya"); pg.wait_for_selector("#nom",timeout=15000); V+=pg.evaluate("TEMA.test.map(t=>t.id)")
        print("preguntas distintas en tres repasos:",len(set(V)),"de",len(V))
