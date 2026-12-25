/* node comprueba.js curso/tema : KaTeX, cuentas numéricas y cadenas de ecuaciones */
const fs=require("fs"),vm=require("vm"),R="/home/claude/cerezillamates.github.io/",d=R+process.argv[2];
const katex=require(R+"assets/katex/katex.min.js");
const w={}; w.window=w; w.console=console; vm.createContext(w);
const TAB=fs.readFileSync(d+"/index.html","utf8").match(/window\.TABLA=function[\s\S]*?;};/)[0]; vm.runInContext(TAB,w);
for(const f of ["calculos","figuras","algebra","bachi"]) vm.runInContext(fs.readFileSync(R+"assets/v2/"+f+".js","utf8"),w,f);
for(const f of [...(fs.existsSync(d+"/datos.js")?["datos.js"]:[]),...(fs.existsSync(d+"/tipos.js")?["tipos.js"]:[]),"preguntas.js"]) vm.runInContext(fs.readFileSync(d+"/"+f,"utf8"),w,f);
const T=w.TEMA; var V0=0; let nf=0,bad=0,avis=[];
function js(t){ t=t.replace(/\\operatorname\{(sen|tg|arctg|arcsen)\}/g,"\\$1").replace(/\\cos(?![a-z])/g,"\\cos").replace(/\{,\}/g,".").replace(/(\d),(\d)/g,"$1.$2").replace(/\\,|\\;|\\!|~/g,"").replace(/\\text\{[^{}]*\}(\^\d)?/g,"").replace(/\\(left|right|displaystyle|bigl|bigr)(?![a-z])/g,"").replace(/\\cdot|\\times/g,"*").replace(/\\pi/g,"(PI)").replace(/\\%/g,"/100").replace(/\^\\circ/g,"*DEG").replace(/\[/g,"(").replace(/\]/g,")");
 t=t.replace(/\\sqrt\((\d+)\)/g,"\\raiz$1_");
 function grupo(s,i){ if(s[i]!=="{") return [s[i],i+1]; let p=0,j=i; for(;j<s.length;j++){ if(s[j]==="{")p++; if(s[j]==="}"&&!--p) break; } return [s.slice(i+1,j),j+1]; }
 function conv(s){ let o="",i=0; while(i<s.length){ let m;
  if((m=/^\\(dfrac|frac|tfrac)/.exec(s.slice(i)))){ i+=m[0].length; while(s[i]===" ")i++; let a=grupo(s,i); while(s[a[1]]===" ")a[1]++; let b=grupo(s,a[1]); o+="(("+conv(a[0])+")/("+conv(b[0])+"))"; i=b[1]; }
  else if((m=/^\\dbinom/.exec(s.slice(i)))){ i+=m[0].length; let a=grupo(s,i),b=grupo(s,a[1]); o+="COMB("+a[0]+","+b[0]+")"; i=b[1]; }
  else if((m=/^\\raiz(\d+)_/.exec(s.slice(i)))){ i+=m[0].length; let a=grupo(s,i); o+="RT("+conv(a[0])+","+m[1]+")"; i=a[1]; }
  else if((m=/^\\sqrt/.exec(s.slice(i)))){ i+=m[0].length; let a=grupo(s,i); o+="RT("+conv(a[0])+",2)"; i=a[1]; }
  else if((m=/^\\(log|ln|sen|cos|tg)(_(\d|\{[^}]*\}))?\s*(\\dfrac|\\sqrt|\(|\d+(\.\d+)?(\^(\d+|\{[^}]*\}))?(\*DEG)?|x)/.exec(s.slice(i)))){ const F=m[1],b=m[3]?m[3].replace(/[{}]/g,""):F==="ln"?"E":"10"; let k=i+m[0].length-m[4].length,a; if(m[4]==="("){ let p=0,j=k; for(;j<s.length;j++){ if(s[j]==="(")p++; if(s[j]===")"&&!--p)break; } a=[s.slice(k+1,j),j+1]; } else if(m[4]==="\\dfrac"){ let q=grupo(s,k+6),r=grupo(s,q[1]); a=["\\dfrac{"+q[0]+"}{"+r[0]+"}",r[1]]; } else if(m[4]==="\\sqrt"){ let q=grupo(s,k+5); a=["\\sqrt{"+q[0]+"}",q[1]]; } else a=[m[4],k+m[4].length];
    o+=(F==="log"||F==="ln")?"LOG("+conv(a[0])+","+b+")":F.toUpperCase()+"("+conv(a[0])+")"; i=a[1]; }
  else if(s[i]==="^"){ let a=grupo(s,i+1); o+="**("+conv(a[0])+")"; i=a[1]; }
  else if(s[i]==="{"){ let a=grupo(s,i); o+="("+conv(a[0])+")"; i=a[1]; }
  else { o+=s[i++]; } } return o; }
 let r=conv(t).replace(/\s+/g,"").replace(/:/g,"/"); if(/\\|_|≈|°/.test(r)) return null; if(/(?<![A-Z])\b(?!PI\b|DEG\b|LOG|RT|COMB|SEN|COS|TG|E\b)[a-zA-Z]{2,}/.test(r)) r=r.replace(/([a-z])(?=[a-z])/g,"$1*");
 r=r.replace(/(\d|\)|[a-z])(?=\(|[a-z]|RT|LOG|PI|COMB|SEN|COS|TG)/g,(m,a,k)=>/[A-Z]$/.test(r.slice(0,k+1))?a:a+"*").replace(/\)(?=\d)/g,")*").replace(/-(\d+(\.\d+)?|[a-z]|\([^()]*\)|PI)\*\*/g,"-1*$1**"); r=r.replace(/^\+/,""); return r; }
const amb="const PI=Math.PI,E=Math.E,DEG=Math.PI/180,RT=(a,n)=>a<0&&n%2?-Math.pow(-a,1/n):Math.pow(a,1/n),LOG=(a,b)=>Math.log(a)/Math.log(b),SEN=Math.sin,COS=Math.cos,TG=Math.tan,F=n=>n<2?1:n*F(n-1),COMB=(a,b)=>F(a)/F(b)/F(a-b);";
function ev(e,v){ try{ const k=Object.keys(v); return new Function(...k,amb+"return "+e)(...k.map(x=>v[x])); }catch(x){ return undefined; } }
const cerca=(a,b,ap)=>Math.abs(a-b)<=(ap?Math.max(.0065*Math.max(Math.abs(a),Math.abs(b)),.0061):1e-7*Math.max(1,Math.abs(a)));
function raices(f){ const r=[]; let a=-60.0137,h=.0173,fa=f(a); for(let x=a+h;x<60;x+=h){ const fb=f(x); if(isFinite(fa)&&isFinite(fb)&&fa*fb<=0){ let l=x-h,u=x; for(let i=0;i<50;i++){ const m=(l+u)/2; f(l)*f(m)<=0?u=m:l=m; } if(Math.abs(f((l+u)/2))<1e-4) r.push((l+u)/2); } else if(isFinite(fa)&&isFinite(fb)){ } fa=fb; } return r; }
function formula(t,don){ nf++; try{ katex.renderToString(t.replace(/(\d),(\d)/g,"$1{,}$2"),{throwOnError:true,strict:false}); }catch(e){ bad++; console.log("KATEX",don,t,e.message.slice(0,80)); }
 let ecs=[]; if(/\\pm|\\overrightarrow|\\vec|\\bar|\\int|\\lim|\\infty|\\begin|\\sigma|\\cup|\\in\b|P\(|\\neq|\\le|\\ge|<|>|'/.test(t)&&!/^P\(/.test(t)) return ecs;
 t.split(/\\qquad|\\quad|\\Rightarrow|\\Leftrightarrow/).forEach(u=>{ const S=u.split(/(=|\\approx)/); if(S.length<3) return; const P=[],op=[]; S.forEach((x,i)=>i%2?op.push(x):P.push(js(x)));
  for(let i=0;i<op.length;i++){ const a=P[i],b=P[i+1]; if(a==null||b==null||a===""||b==="") continue; const L=[...new Set((a+b).replace(/[A-Z]{1,4}/g,"").match(/[a-z]/g)||[])];
   if(!L.length){ const x=ev(a,{}),y=ev(b,{}); if(x===undefined||y===undefined||typeof x!=="number"||typeof y!=="number") continue; if(!cerca(x,y,op[i]!=="=")&&!(op[i]==="="&&i&&op[i-1]!=="="&&cerca(x,y,1))) { avis.push(["CUENTA",don,u.trim(),x,y]); } cuenta++; }
   else if(/^[a-z]$/.test(a)&&!/[a-z]/.test(b.replace(/[A-Z]+/g,""))&&P.length===2) ecs.push({t:u,v:a,f:null,r:[ev(b,{})]});
   else { let id=true; for(const s of [.37,1.71,2.93]){ const v={}; L.forEach((l,k)=>v[l]=s+k*.61); const x=ev(a,v),y=ev(b,v); if(x===undefined||y===undefined){ id=null; break; } if(!cerca(x,y,op[i]!=="=")&&!(isNaN(x)||isNaN(y))) id=false; }
     if(id===null) continue; if(id) ident++; if(!id&&L.length&&P.length===2&&process.argv.includes('-i')) console.log('NOID',don,u.trim()); if(!id){ if(P.length>2&&!/^[a-z]$/.test(P[0]||"")&&i>0) avis.push(["IDENT",don,u.trim()]); else if(L.length===1&&P.length===2) ecs.push({t:u,v:L[0],r:raices(z=>{ const x=ev(a,{[L[0]]:z}),y=ev(b,{[L[0]]:z}); return x-y; })}); } } } });
 return ecs; }
let cuenta=0,neq=0,ident=0; const V=process.argv.includes('-v');
function texto(h,don){ if(!h) return; let s=h.replace(/\$\$([\s\S]+?)\$\$/g,(_,t)=>"\u0001"+t+"\u0001"); let ant=null; const re=/\u0001([^\u0001]+)\u0001|\$([^$]+)\$/g; let m,fin=0;
 while((m=re.exec(s))){ const e=formula(m[1]||m[2],don); if(m[1]){ const sep=s.slice(fin,m.index).replace(/<[^>]*>/g,"").trim(); if(sep) ant=null; if(e.length===1){ const c=e[0]; if(ant&&ant.v===c.v){ neq++; const A=ant.r.filter(x=>x!==undefined),B=c.r.filter(x=>x!==undefined); const ok=B.every(b=>A.some(a=>Math.abs(a-b)<.006))&&(B.length===A.length); if(!ok) avis.push(["ECUAC",don,ant.t.trim()+"  →  "+c.t.trim(),A.map(x=>+x.toFixed(3)).join("|"),B.map(x=>+(+x).toFixed(3)).join("|")]); } ant=c; } else ant=null; fin=re.lastIndex; } }
 if(/\$/.test(s.replace(re,""))) console.log("DÓLAR SUELTO",don,s.replace(re,"").slice(0,200)); if(/undefined|NaN/.test(h)) console.log("UNDEFINED",don,h.slice(0,200)); if(/\d\.\d/.test(s.replace(/<table[\s\S]*?<\/table>/g,"").replace(/<[^>]*>/g,"").replace(/\u0001[^\u0001]*\u0001/g,""))) avis.push(["PUNTO",don,s.slice(0,100)]); }
function g(x,don){ if(typeof x==="string"&&x.slice(0,4)!=="<svg") texto(x,don); if(Array.isArray(x)) x.forEach(y=>g(y,don)); }
function saltos(don,partes){ let prev=null; partes.forEach(h=>{ const re=/\$\$([\s\S]+?)\$\$|\\;([^$]+)\$/g; let m; while((m=re.exec(h))){ const t=m[1]||m[2]; if(/\\qquad|\\pm|<|>|\\le|\\ge|[A-Z]\(|\\text|\\lim|\\int/.test(t)){ prev=null; continue; } const S=t.split(/=|\\approx/).map(js); if(S.some(x=>x==null)){ prev=null; continue; } const f=S[0],g=S[S.length-1]; const v=(e,s)=>{ const o={}; (e.replace(/[A-Z]{1,4}/g,"").match(/[a-z]/g)||[]).forEach(l=>o[l]=s+(l.charCodeAt(0)%7)*.31); return ev(e,o); };
 if(prev&&(/\\(sqrt|dfrac|log)|[a-z^]/.test(t))&&S.length!==2){ const a=v(prev,.77),b=v(f,.77); if(typeof a==="number"&&typeof b==="number"&&isFinite(a)&&isFinite(b)&&!cerca(a,b,1)) console.log("SALTO",don,t); else if(typeof a==="number") nsal++; } prev=S.length===2&&/^[a-z]$/.test(S[0])?null:g; } }); }
let nsal=0;
if(V){ T.apartados.forEach((A,a)=>{ A.ejercicios.forEach((e,i)=>saltos((a+1)+"e"+(i+1),[e.en,...e.p])); A.clase.forEach((e,i)=>saltos((a+1)+"c"+(i+1),[e[0],...e[1]])); }); T.control.forEach((e,i)=>saltos("b"+(i+1),e[1])); console.log("expresiones seguidas bien",nsal); }
T.apartados.forEach((A,a)=>{ const k=a+1; if(A.fichas.length&&(A.clase.length!==8)) console.log("OJO clase",k,A.clase.length); A.fichas.forEach((f,i)=>{texto(f.h,k+"f"+(i+1)); g(f.g,k+"f");}); A.ejercicios.forEach((e,i)=>{ texto(e.en,k+"e"+(i+1)+" en"); e.p.forEach((p,j)=>texto(p,k+"e"+(i+1)+"."+(j+1))); g(e.g,k+"e"); }); A.clase.forEach((e,i)=>{ texto(e[0],k+"c"+(i+1)+" en"); e[1].forEach((p,j)=>texto(p,k+"c"+(i+1)+"."+(j+1))); g(e[2],k+"c"); });
 const u=[].concat(...(A.detras||[])).sort((x,y)=>x-y).join(); if(A.detras&&u!==A.ejercicios.map((_,i)=>i+1).join()) console.log("OJO detras",k,u,A.ejercicios.length); });
T.control.forEach((e,i)=>{ texto(e[0],"b"+(i+1)+" en"); e[1].forEach(p=>texto(p,"b"+(i+1))); g(e[2],"b"); const q=T.preguntas[i]; if(!Array.isArray(q[1])){ const s=e[1].join(" ").replace(/\{,\}/g,",").replace(/\\,/g,"").replace(/&nbsp;| (?=\d{3}\b)/g,""); const v=String(q[1]).replace(".",","); if(!s.includes(v)) avis.push(["RESP",i+1,v,s.slice(-120)]); } else if(new Set(q[1]).size!==q[1].length) console.log("OPCIONES REPETIDAS",i+1); });
if(T.control.length!==20) console.log("OJO batería",T.control.length);
avis.forEach(a=>console.log(a.join(" | "))); console.log(process.argv[2],"fórmulas",nf,"malas",bad,"cuentas",cuenta,"identidades",ident,"pasos de ecuación",neq,"avisos",avis.length);
