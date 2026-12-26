import sys
from playwright.sync_api import sync_playwright
u=sys.argv[1]; prof=int(sys.argv[2]) if len(sys.argv)>2 else 4
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
    pg=b.new_page(viewport={"width":1366,"height":768}); pg.goto("http://localhost:8812/"+u); pg.wait_for_timeout(1500)
    print(pg.evaluate("""P=>{var o=[];function v(x,h){ if(h>P||x.matches('.katex,.m')) return; var r=x.getBoundingClientRect(),c=getComputedStyle(x); if(!r.width) return; var t=[...x.childNodes].filter(n=>n.nodeType===3).map(n=>n.data.trim()).join(' ').slice(0,60); o.push('  '.repeat(h)+x.tagName+(x.className&&x.className.baseVal===undefined?'.'+x.className:'')+' '+Math.round(r.width)+'x'+Math.round(r.height)+' fs'+parseFloat(c.fontSize).toFixed(0)+' | '+t); [...x.children].forEach(y=>v(y,h+1)); } v(document.querySelector('.m-flujo'),0); return o.join('\\n')}""",prof))
