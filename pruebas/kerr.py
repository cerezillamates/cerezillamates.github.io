import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"]); T=0
    for u in sys.argv[1:]:
        pg=b.new_page(viewport={"width":1366,"height":768}); er=[]; pg.on("pageerror",lambda e:er.append(str(e)[:100])); pg.goto("http://localhost:8812/"+u); pg.wait_for_timeout(1200)
        r=pg.evaluate("()=>{var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n,d=0,e='';while(n=w.nextNode()){if(/\\$[^$]+\\$/.test(n.data)&&!n.parentNode.closest('script,style,textarea,.katex')){d++;e=e||n.data.trim().slice(0,50)}}return [document.querySelectorAll('.katex-error').length,d,e]}")
        if r[0] or r[1] or er: print(u,r,er); T+=1
        pg.close()
    print("con fallos",T,"de",len(sys.argv)-1)
