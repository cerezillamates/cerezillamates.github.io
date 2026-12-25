import sys
from playwright.sync_api import sync_playwright
out=sys.argv[1]; from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"]); L=[]
    for i,u in enumerate(sys.argv[2:]):
        pg=b.new_page(viewport={"width":390,"height":844},device_scale_factor=1.5); er=[]
        pg.on("pageerror",lambda e:er.append(str(e))); pg.goto("http://localhost:8812/"+u); pg.wait_for_timeout(900)
        d=pg.evaluate("document.documentElement.scrollWidth"); f="/tmp/mm%d.png"%i; pg.screenshot(path=f); L.append(f); print(u,"ancho",d,er); pg.close()
    I=[Image.open(f).convert("RGB") for f in L]; W=sum(i.width for i in I); H=max(i.height for i in I); c=Image.new("RGB",(W,H),"white"); x=0
    for i in I: c.paste(i,(x,0)); x+=i.width
    c.save(out,quality=88)
