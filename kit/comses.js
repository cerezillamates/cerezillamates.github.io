/* node comses.js curso/tema... : revisa sesion.js. En lo mal resuelto solo puede fallar la línea que se dice */
const fs=require("fs"),vm=require("vm"),R="/home/claude/cerezillamates.github.io/";
console.warn=()=>{}; const katex=require(R+"assets/katex/katex.min.js"); let nf=0,bad=0,avis=[]; var vv=0;
function js(t){ try{ return jsx(t); }catch(e){ return null; } }
function jsx(t){ t=t.replace(/\\operatorname\{(sen|tg|arctg|arcsen)\}/g,"\\$1").replace(/\\cos(?![a-z])/g,"\\cos").replace(/\{,\}/g,".").replace(/(\d),(\d)/g,"$1.$2").replace(/\\,|\\;|\\!|~/g,"").replace(/\\text\{[^{}]*\}(\^\d)?/g,"").replace(/\\(left|right|displaystyle|bigl|bigr)(?![a-z])/g,"").replace(/\\cdot|\\times/g,"*").replace(/\\pi/g,"(PI)").replace(/\\%/g,"/100").replace(/\^\\circ/g,"*DEG").replace(/\[/g,"(").replace(/\]/g,")");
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

let tot=0;
for(const t of process.argv.slice(2).filter(x=>x[0]!=="-")){ const w={}; w.window=w; vm.createContext(w); vm.runInContext(fs.readFileSync(R+t+"/sesion.js","utf8"),w);
 w.SESION.forEach((A,a)=>{ (A.e||[]).forEach((q,i)=>{ texto(q[0],t+" "+(a+1)+"e"+(i+1)+"?"); texto(q[1],t+" "+(a+1)+"e"+(i+1));
    /* «Calcula $…$»: el valor del enunciado y el último de la respuesta tienen que coincidir */
    vale(q[0],[q[1]],t+" "+(a+1)+"e"+(i+1)); });
  (A.m||[]).forEach((m,i)=>{ const d=t+" "+(a+1)+"m"+(i+1); texto(m[0],d+" en"); m[3].forEach((l,j)=>texto(l,d+" bien"+(j+1))); texto(m[4],d+" nota"); vale(m[0],m[3],d+" bien");
    const n=avis.length; m[1].forEach((l,j)=>texto(l,d+" mal"+(j+1)+(j===m[2]-1?"*":""))); avis=avis.filter((x,k)=>k<n||!/\*$/.test(x[1])); tot++; }); }); }
function vale(en,R2,don){ const m=/^(?:Calcula|Halla|Simplifica|Opera|Suma|Resta|Multiplica|Divide|Reduce|Desarrolla|Escribe como|Saca|Quita|Factoriza|Deriva)[^$]*\$([^$]+)\$\.?$/.exec(en.trim());
 const F=[].concat(...R2.map(r=>[...r.matchAll(/\$([^$]+)\$/g)].map(z=>z[1])));
 const q=/^(?:Resuelve|Halla \$x\$ en)[^$]*\$([^$]+=[^$]+)\$\.?$/.exec(en.trim());
 if(q&&!/begin/.test(q[1])){ const [A,B]=q[1].split("=").map(js); if(A==null||B==null) return; const v=(A+B).replace(/[A-Z]{1,4}/g,"").match(/[a-z]/); if(!v) return; let hay=0; const sol=[];
  F.forEach(u=>u.split(/\\q?quad|\\text\{[^}]*\}/).forEach(t=>{ const k=new RegExp("^\\s*"+v[0]+"(?:_\\d)?\\s*=\\s*(.+)$").exec(t.trim()); if(!k) return; k[1].split("=").pop().split("\\pm").forEach((z,i,Z)=>{ let y=ev(js(z)||"NaN",{}); if(typeof y!=="number"||isNaN(y)) return; if(Z.length===2&&i===0&&!Z[0].trim()) return; sol.push(y); if(Z.length===2) sol.push(-y); }); }));
  sol.forEach(y=>{ hay=1; const l=ev(A,{[v[0]]:y}),r=ev(B,{[v[0]]:y}); if(typeof l!=="number"||!cerca(l,r)) avis.push(["NO ES SOLUCIÓN",don,en,y,l,r]); }); if(!hay) console.log("sin solución clara",don,en,"→",R2.join(" ; ")); vv++; return; }
 if(!m) return; const x=js(m[1]); if(x==null) return; const L=[...new Set(x.replace(/[A-Z]{1,4}/g,"").match(/[a-z]/g)||[])];
 if(!F.length){ console.log("SIN FÓRMULA",don,en,"→",R2.join(" ; ")); return; }
 F.forEach(u=>{ const p=u.split(/=|\\approx/); const z=js(p[p.length-1]); if(z==null) return; let mal=0,a1,b1; for(const s0 of [.37,1.71,2.93]){ const o={}; L.forEach((l,k)=>o[l]=s0+k*.61); a1=ev(x,o); b1=ev(z,o); if(typeof a1!=="number"||typeof b1!=="number") return; if(!cerca(a1,b1,/approx/.test(u))) mal=1; } if(mal) avis.push(["NO VALE",don,en,u,a1,b1]); }); vv++; }
avis.forEach(a=>console.log(a.join(" | "))); console.log("errores revisados",tot,"fórmulas",nf,"malas",bad,"cuentas",cuenta,"valores",vv,"avisos",avis.length);
