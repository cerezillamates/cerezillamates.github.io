import json,sys
W=sys.argv[1]; a=json.load(open('/tmp/nh_8813_%s.json'%W)); b=json.load(open('/tmp/nh_8812_%s.json'%W)); n=0
for k in a:
    if a[k]!=b.get(k): n+=1; print(k.replace('2bach-ccss/',''),a[k],'->',b.get(k))
print('distintas',n,'de',len(a), 'hojas antes',sum(v[0] for v in a.values()),'ahora',sum(v[0] for v in b.values()))
