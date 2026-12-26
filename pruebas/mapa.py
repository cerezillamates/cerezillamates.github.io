"""mapa.py salida ancho alto col tema… : la portada de cada tema (la lista de apartados y fichas)"""
import sys
from playwright.sync_api import sync_playwright
from PIL import Image
out,W,H,C=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]); L=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"]); pg=b.new_page(viewport={"width":W,"height":H})
    for t in sys.argv[5:]:
        pg.goto("about:blank"); pg.goto("http://localhost:8812/%s/index.html"%t); pg.wait_for_timeout(900)
        r=pg.evaluate("()=>{var f=document.querySelector('.m-flujo');if(!f)return null;var R=f.getBoundingClientRect().right;return [Math.round(f.scrollHeight/f.clientHeight),[...f.querySelectorAll('a,li')].filter(x=>x.scrollWidth>x.clientWidth+2||x.getBoundingClientRect().right>R+2).length]}"); 
        if not r or r[0]>1 or r[1]: print(t,r)
        f="/tmp/mp%d.png"%len(L); pg.screenshot(path=f); L.append(f)
I=[Image.open(f).convert("RGB") for f in L]; w,h=I[0].size; R=(len(I)+C-1)//C; c=Image.new("RGB",(w*C,h*R),"white")
for i,m in enumerate(I): c.paste(m,((i%C)*w,(i//C)*h))
if c.width>2700: c=c.resize((2700,round(c.height*2700/c.width)),Image.LANCZOS)
c.save(out,quality=88)
