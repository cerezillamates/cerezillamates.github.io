from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
    for W,H in((1366,768),(1920,1080),(390,844)):
        pg=b.new_page(viewport={"width":W,"height":H}); er=[]; pg.on("pageerror",lambda e:er.append(str(e)[:100])); pg.goto("http://localhost:8812/2bach-ccss/analisis/curvatura.html#tarjeta-curvatura"); pg.wait_for_timeout(1500)
        pg.evaluate("()=>{var s=[...document.querySelectorAll('.m-flujo details>summary')].filter(x=>x.getBoundingClientRect().width);s[s.length-1].click()}"); pg.wait_for_timeout(1800)
        r=pg.evaluate("()=>{var s=[...document.querySelectorAll('.m-flujo .lab svg.graf')].filter(x=>x.getBoundingClientRect().width)[0],b=s.getBoundingClientRect(),v=s.getAttribute('viewBox').split(' ').map(Number);var t=[...s.querySelectorAll('text.marca-eje')].map(t=>[t.textContent,t.getBoundingClientRect().left+t.getBoundingClientRect().width/2]);return [b.left,b.top,b.width,b.height,v,t]}")
        x2=[q for t,q in r[5] if t=='2'][0]; y=r[1]+r[3]/2
        c=pg.evaluate("()=>{var s=[...document.querySelectorAll('.m-flujo .lab svg.graf')].filter(x=>x.getBoundingClientRect().width)[0],c=s.querySelector('circle').getBoundingClientRect();return [c.left+c.width/2,c.top+c.height/2]}")
        pg.mouse.move(*c); pg.mouse.down(); pg.mouse.move((c[0]+x2)/2,y,steps=4); pg.mouse.move(x2,y,steps=4); pg.mouse.up(); pg.wait_for_timeout(400)
        print(W,r[2:5],pg.evaluate("()=>[...document.querySelectorAll('.m-flujo .lab .lectura')].filter(x=>x.getBoundingClientRect().width).map(x=>x.textContent.slice(0,70))[0]"),er); pg.close()
