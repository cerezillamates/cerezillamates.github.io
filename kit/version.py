"""version.py V archivo... : pone ?v=V a esos archivos (de assets/v2 o del propio tema) en las páginas de ESO y Bachillerato (y en las plantillas del kit)"""
import sys,re,subprocess,os
os.chdir("/home/claude/cerezillamates.github.io"); V=sys.argv[1]; A="|".join(re.escape(x) for x in sys.argv[2:]); n=0
for f in subprocess.run("git ls-files -zco --exclude-standard '*.html'",shell=True,capture_output=True,text=True).stdout.split("\0"):
    if not re.match(r"([1-4]eso|[12]bach-ccss|index\.html)",f): continue
    x=open(f).read(); y=re.sub(r'((?:src|href)="[^"]*?(?<![\w-])(?:'+A+r')\?v=)\w+',lambda m:m[1]+V,x)
    if x!=y: open(f,"w").write(y); n+=1
print("páginas",n)
