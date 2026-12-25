import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"]); pg=b.new_page(viewport={"width":1366,"height":900}); er=[]; pg.on("pageerror",lambda e:er.append(str(e)[:200]))
    pg.goto("http://localhost:8812/2bach-ccss/analisis/selectividad.html"); pg.wait_for_timeout(2500); print(er, pg.evaluate("[typeof PAU, PAU.ex.length]"))
    for n in sys.argv[1:]:
        h=pg.evaluate("""n=>{var e=PAU.ex.find(x=>String(x.n)==n);var t=(e.b+'<hr>'+e.sol).replace(/<svg[\\s\\S]*?<\\/svg>/g,'');var d=document.createElement('div');d.id='zz';d.style='position:fixed;inset:0;background:#fff;z-index:99999;overflow:auto;padding:10px;font-size:15px';d.innerHTML=t.replace(/\\$\\$([\\s\\S]*?)\\$\\$/g,(m,x)=>katex.renderToString(x.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&'),{displayMode:true,throwOnError:false})).replace(/\\$([^$]*)\\$/g,(m,x)=>katex.renderToString(x.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&'),{throwOnError:false}));document.body.appendChild(d);return d.querySelectorAll('.katex-error').length}""",n)
        print(n,"fórmulas malas",h); pg.wait_for_timeout(200); pg.screenshot(path=f"/tmp/pau_{n}.png"); pg.evaluate("document.getElementById('zz').remove()")
