import re,json
from playwright.sync_api import sync_playwright
s=open('/home/claude/cerezillamates.github.io/2bach-ccss/probabilidad/pau/datos.js').read()
L=[x.replace('\\"','"').replace('\\\\','\\') for x in re.findall(r"data-arbol='(.*?)'",s)]
def cl(x):
    R=json.loads(x); return ('fr' if '/' in x else 'dec',len(R),max(len(r[2]) for r in R),'−x' in x)
v={}
for x in L: v.setdefault(cl(x),[]).append(x)
E=[y for k in sorted(v) for y in v[k][:2]]; largos=sorted(L,key=lambda x:-max(len(a) for r in json.loads(x) for a in [r[0]]+[h[0] for h in r[2]]))[:4]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"]); pg=b.new_page(viewport={"width":1800,"height":1200})
    pg.goto("http://localhost:8812/2bach-ccss/probabilidad/bayes.html"); pg.wait_for_timeout(1000)
    pg.evaluate("""E=>{document.body.className='';document.body.innerHTML='<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px;padding:12px;font:18px Caveat;background:#fff">'+E.map(x=>"<div class=\\"arbol\\" data-arbol='"+x+"'></div>").join('')+'</div>';}""",E+largos)
    pg.evaluate("()=>{var s=document.createElement('script');s.src='../../assets/v2/prob-pau.js?x='+Date.now();document.head.append(s)}"); pg.wait_for_timeout(1500)
    pg.screenshot(path="/tmp/arbolitos.png",full_page=True); print(len(E),pg.evaluate("document.querySelectorAll('.arbol svg').length"))
