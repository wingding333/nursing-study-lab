import json,sys,re
bad=0;seen=set();qs=[]
for f in sys.argv[1:]: qs+=json.load(open(f))
def E(i,m):
    global bad; bad+=1; print(i,m)
tup=lambda o:isinstance(o,list) and len(o)==3 and isinstance(o[0],str) and o[1] in (0,1) and isinstance(o[2],str) and len(o[2])>3
n=lambda a,k:all(map(tup,a)) and sum(o[1] for o in a)==k
words=lambda s:{w for w in re.sub('[^a-z0-9 ]',' ',s.lower()).split() if len(w)>3}
for q in qs:
    i=q.get('id','?')
    if i in seen:E(i,'duplicate id')
    seen.add(i)
    for k in ('mk','tp','fmt','fx','stem','st','src'):
        if not q.get(k):E(i,'missing '+k)
    if re.search(r'<[a-z/]',json.dumps(q)):E(i,'HTML found')
    f=q.get('fmt')
    try:
        if f=='mc':
            if not(len(q['o'])==4 and n(q['o'],1)):E(i,'bad mc')
            else:
                c=max(len(o[0]) for o in q['o'] if o[1]);m=max(len(o[0]) for o in q['o'] if not o[1])
                if c>1.25*m and c>40:E(i,'correct option too long')
        elif f=='sata':
            if not(5<=len(q['o'])<=8 and all(map(tup,q['o'])) and sum(o[1] for o in q['o'])>=2):E(i,'bad sata')
        elif f=='mx':
            if not(len(q['cols'])>=2 and len(q['rows'])>=2 and all(isinstance(r[1],int) and 0<=r[1]<len(q['cols']) and len(r[2])>3 for r in q['rows'])):E(i,'bad mx')
        elif f=='cloze':
            if not all('{%d}'%k in q['s'] and n(b,1) for k,b in enumerate(q['b'])):E(i,'bad cloze')
        elif f=='bow':
            if not(n(q['c'],1) and n(q['a'],2) and n(q['m'],2)):E(i,'bad bow')
        else:E(i,'bad fmt')
    except Exception as e:E(i,'malformed '+str(e))
W=[(q.get('id'),words(q.get('stem','')+' '+q.get('fx',''))) for q in qs]
for a in range(len(W)):
    for b in range(a+1,len(W)):
        x,y=W[a][1],W[b][1]
        if len(x&y)/max(1,len(x|y))>0.5:E(W[a][0],'near-duplicate of '+str(W[b][0]))
print('items',len(qs),'problems',bad);sys.exit(1 if bad else 0)
