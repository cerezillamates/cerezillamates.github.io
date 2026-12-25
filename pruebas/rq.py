"""rq.py salida.jpg [movil] curso tema... : 10 preguntas del repaso de cada tema, sin contestar y contestadas"""
import sys
from io import BytesIO
from PIL import Image
from playwright.sync_api import sync_playwright
A=sys.argv[2:]; mov=A[0]=="movil"; A=A[1:] if mov else A; c=A[0]; W,H=(390,800) if mov else (1366,768); L=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
    for t in A[1:]:
        pg=b.new_page(viewport={"width":W,"height":H}); pg.on("pageerror",lambda e:print("ERR",t,str(e)[:120]))
        pg.goto(f"http://localhost:8812/{c}/repaso/index.html"); pg.wait_for_timeout(200)
        pg.evaluate("t=>document.querySelectorAll('.rp input').forEach(c=>c.checked=c.value==t)",t); pg.click("#ya"); pg.wait_for_selector("#nom"); pg.fill("#nom","Prueba Uno"); pg.click("#empezar")
        for i in range(10):
            pg.wait_for_selector(".bt-q"); pg.wait_for_timeout(120)
            if i%2==0: L.append(Image.open(BytesIO(pg.screenshot())).convert("RGB"))
            s=pg.evaluate("i=>{var p=TEMA.test[i];return p.opciones?null:String(p.sol).replace('.',',')}",i)
            if s is not None: pg.fill("#r",s); pg.click("#comp")
            else: pg.evaluate("i=>document.querySelector('.bt-op[data-k=\"'+TEMA.test[i].ok+'\"]').click()",i)
            assert pg.query_selector("#fb.bien"),(t,i)
            pg.wait_for_timeout(120)
            if i%2: L.append(Image.open(BytesIO(pg.screenshot())).convert("RGB"))
            o=pg.evaluate("[...document.querySelectorAll('.m-papel *')].filter(e=>{var r=e.getBoundingClientRect();return r.width&&r.right>innerWidth+1&&!e.closest('.katex')}).length")
            if o: print("ancho",t,i,o)
            pg.click("#sig")
        pg.close()
n=5 if not mov else 10; w,h=(W//2,H//2) if not mov else (W*2//3,H*2//3); o=Image.new("RGB",(n*(w+6),((len(L)+n-1)//n)*(h+6)),"white")
for i,x in enumerate(L): o.paste(x.resize((w,h),Image.LANCZOS),(i%n*(w+6),i//n*(h+6)))
o.save(sys.argv[1])
