"""repaso.py [curso...] : página de repaso mezclado (curso/repaso/index.html) y su enlace en la página del curso (sin nada, todos los cursos)"""
import re,sys,json,os
os.chdir("/home/claude/cerezillamates.github.io"); V=open("../kit/sesion.v").read().strip()
for c in sys.argv[1:] or ["1eso","2eso","3eso","4eso-a","4eso","1bach-ccss"]:
    s=open(c+".html").read(); T=[]; base=None
    for m in re.finditer(r'<section class="c-tema" id="tema-(\d+)"[\s\S]*?</section>',s):
        n=re.search(r'class="c-pest"><a[^>]*><b>\d+</b>(.*?)</a>',m[0])[1]; d=re.search(r'href="'+c+r'/([\w-]+)/bateria\.html"',m[0])
        if not d: print("sin batería",c,n); continue
        d=d[1]; b=open(f"{c}/{d}/bateria.html").read(); F=re.findall(r'src="([^"?]+\.js)',b); est="info.js" in F
        F=[f for f in F if not f.startswith("../../assets") or f.endswith("desliza.js")]+(["contenido/ap21.js"] if est else []); assert all(os.path.exists(f"{c}/{d}/{f}") for f in F),(d,F)
        if not base and "assets/v2/figuras.js" in b and "window.TABLA" in b: base=(d,b)
        T.append([d,int(m[1]),n,F])
    cur=re.search(r"<h1>(.*?)(\s*<small|</h1>)",s)[1].strip(); tapa=re.search(r'c-cab" style="--tapa:(#\w+)',s)[1]
    d,b=base; b=re.sub(r"<title>.*?</title>",f"<title>Repaso mezclado · {cur} · Seño Mercedes Cerezo</title>",b).replace(f"{c}/{d}/bateria.html",c+"/repaso/")
    b=re.sub(r'<script src="(?!\.\./)[^\n]*\n',"",b); b=re.sub(r'<script src="\.\./\.\./assets/v2/(bateria-tema|bateria)\.js[^\n]*\n',"",b)
    assert f"/{d}" not in b,re.findall(f".*/{d}.*",b)
    b=b.replace("Cargando la batería…","Cargando el repaso…").replace("</body>","<script>window.REPASO = "+json.dumps({"curso":cur,"id":c,"vuelve":f"../../{c}.html","color":tapa,"v":V,"temas":T},ensure_ascii=False)+f';</script>\n<script src="../../assets/v2/repaso.js?v={V}"></script>\n</body>')
    os.makedirs(c+"/repaso",exist_ok=True); open(c+"/repaso/index.html","w").write(b)
    s=re.sub(r'\n  <a class="c-repaso"[^\n]*',"",s); s,n=re.subn(r'(\n  <a class="c-cerrar")',f'\n  <a class="c-repaso" href="{c}/repaso/index.html">Repaso mezclado</a>'+r'\1',s); assert n==1; open(c+".html","w").write(s)
    m=open("sitemap.xml").read(); l=f"  <url><loc>https://cerezillamates.github.io/{c}/repaso/</loc></url>\n"
    if l not in m: open("sitemap.xml","w").write(m.replace("</urlset>",l+"</urlset>"))
    print(c,cur,len(T),"temas",tapa)
