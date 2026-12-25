import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
    for c in sys.argv[1:]:
        pg=b.new_page(); pg.goto(f"http://localhost:8812/{c}/repaso/index.html"); pg.wait_for_timeout(300)
        T=pg.evaluate("REPASO.temas.map(t=>t[0])"); pg.close()
        for t in T:
            pg=b.new_page(); er=[]; pg.on("pageerror",lambda e:er.append(str(e)[:120]))
            pg.goto(f"http://localhost:8812/{c}/repaso/index.html"); pg.wait_for_timeout(200)
            pg.evaluate("t=>document.querySelectorAll('.rp input').forEach(c=>c.checked=c.value==t)",t); pg.click("#ya"); pg.wait_for_timeout(900)
            print(c,t,pg.evaluate("[(TEMA.test||[]).length, (TEMA.test||[]).map(x=>x.url).filter((v,i,a)=>a.indexOf(v)==i).slice(0,3)]"),er); pg.close()
