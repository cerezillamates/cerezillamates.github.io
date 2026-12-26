import sys
from playwright.sync_api import sync_playwright
u,sel=sys.argv[1],sys.argv[2]; W=int(sys.argv[3]) if len(sys.argv)>3 else 1366
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
    pg=b.new_page(viewport={"width":W,"height":768 if W>800 else 844}); pg.goto("http://localhost:8812/"+u); pg.wait_for_timeout(1500)
    print(pg.evaluate("""s=>[...document.querySelectorAll('.m-flujo '+s)].slice(0,6).map(function(x){var o=[],y=x;for(var i=0;i<6&&y&&!y.matches('.m-flujo');i++){var c=getComputedStyle(y),r=y.getBoundingClientRect();o.push(y.tagName+'.'+(y.getAttribute('class')||'')+' '+Math.round(r.width)+'x'+Math.round(r.height)+' disp:'+c.display+' max:'+c.maxWidth+' mh:'+c.maxHeight+' w:'+(y.style.width||'')+' fs:'+c.fontSize+' tr:'+c.transform.slice(0,30)+' zoom:'+(c.zoom||'')+' vb:'+(y.getAttribute('viewBox')||''));y=y.parentNode}return o.join('\\n   ')}).join('\\n\\n')""",sel))
