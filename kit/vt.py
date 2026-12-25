"""vt.py V : pone ?v=V, en las páginas de cada tema, a los archivos del tema que han cambiado respecto a origin/main (datos.js, contenido/apN.js…)"""
import subprocess,re,glob,os,sys
os.chdir("/home/claude/cerezillamates.github.io"); V=sys.argv[1]; n=0
F=subprocess.run("git diff --name-only origin/main; git ls-files -o --exclude-standard",shell=True,capture_output=True,text=True).stdout.split()
for f in F:
    if not re.match(r"[^/]+/[^/]+/.+\.(js|css)$",f) or f.startswith("assets/"): continue
    d="/".join(f.split("/")[:2]); r=f[len(d)+1:]
    for h in glob.glob(d+"/*.html"):
        s=open(h).read(); t=re.sub(r'((?:src|href)="'+re.escape(r)+r'\?v=)[^"]*',lambda m:m[1]+V,s)
        if t!=s: open(h,"w").write(t); n+=1; print(h,r)
print("cambios",n)
