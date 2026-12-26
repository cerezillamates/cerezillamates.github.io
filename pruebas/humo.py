"""humo.py base página… : errores de consola y archivos que no llegan"""
import sys
from playwright.sync_api import sync_playwright
B=sys.argv[1]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
    for u in sys.argv[2:]:
        pg=b.new_page(viewport={"width":1366,"height":768}); er=[]
        pg.on("pageerror",lambda e:er.append(str(e)[:120])); pg.on("response",lambda r:er.append("%d %s"%(r.status,r.url)) if r.status>=400 else None)
        pg.goto(B+u); pg.wait_for_timeout(1000); print(u,"|",pg.title(),"|",er or "bien"); pg.close()
