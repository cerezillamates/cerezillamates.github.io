"""sale.py ancho alto curso/tema#hoja… : qué se sale por la derecha en cada hoja"""
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"]); pg=b.new_page(viewport={"width":int(sys.argv[1]),"height":int(sys.argv[2])})
    for u in sys.argv[3:]:
        t,h=u.split('#'); pg.goto("about:blank"); pg.goto("http://localhost:8812/%s/index.html#%s"%(t,h)); pg.wait_for_timeout(1500)
        print(u,pg.evaluate("""()=>{var f=document.querySelector('.tc-rollo .m-flujo'),b=f.getBoundingClientRect(),o=[Math.round(f.scrollHeight/f.clientHeight),f.style.getPropertyValue('--letra')];f.querySelectorAll('svg,table,.katex-html,p,li').forEach(x=>{if(x.closest('.m-ancha'))return;var r=x.getBoundingClientRect();if(r.width&&r.right>b.right+3)o.push(x.tagName+'.'+(x.className.baseVal||x.className||'')+' '+Math.round(r.right-b.right)+' '+x.textContent.slice(0,40))});return o}"""))
