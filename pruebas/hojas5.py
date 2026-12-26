"""hojas5.py salida.jpg ancho alto columnas página#hoja[/d][@k][!n]… : igual que hojas4, abriendo el desplegable n (1…)"""
import sys,re
from playwright.sync_api import sync_playwright
from PIL import Image
out,W,H,C=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]); L=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
    for n,u in enumerate(sys.argv[5:]):
        m=re.match(r"([^#]+)#([^@!/]+)(/d)?(?:@(\d+))?(?:!(\d+))?$",u); pag,h,d,k,o=m.groups()
        pg=b.new_page(viewport={"width":W,"height":H},device_scale_factor=1 if W>800 else 1.5); pg.goto("http://localhost:8812/"+pag); pg.wait_for_timeout(900)
        pg.evaluate("h=>{location.hash=h}",h); pg.wait_for_timeout(800)
        if d: pg.evaluate("document.querySelector('.m-voltea')&&document.querySelector('.m-voltea').click()"); pg.wait_for_timeout(800)
        for _ in range(int(k or 1)-1): pg.keyboard.press("ArrowRight"); pg.wait_for_timeout(1000)
        if o: pg.evaluate("n=>{var s=[...document.querySelectorAll('.m-flujo details>summary')].filter(x=>x.getBoundingClientRect().width);s[n-1]&&s[n-1].click()}",int(o)); pg.wait_for_timeout(1200)
        f="/tmp/hj%d.png"%n; pg.screenshot(path=f); L.append(f); pg.close()
I=[Image.open(f).convert("RGB") for f in L]; w=I[0].width; hh=I[0].height; R=(len(I)+C-1)//C; c=Image.new("RGB",(w*C,hh*R),"white")
for i,m in enumerate(I): c.paste(m,((i%C)*w,(i//C)*hh))
if c.width>2700: c=c.resize((2700,round(c.height*2700/c.width)),Image.LANCZOS)
c.save(out,quality=86)
