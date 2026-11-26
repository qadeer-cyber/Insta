import json,re
TL=json.load(open('timeline.json'))
def bare(w): return re.sub(r'[^A-Za-z0-9\-]','',w).lower()
caps=[];groups=[]
for L in TL['lines']:
    ws=L['text'].split()
    emph={bare(e) for e in L['emph']}
    # weight: chars + pause bonus for trailing punctuation
    wt=[]
    for w in ws:
        c=len(bare(w))+1.2
        if w.endswith((',',';')): c+=1.6
        if w.endswith(('.','!','?')): c+=2.6
        wt.append(c)
    tot=sum(wt); span=L['end']-L['start']; t=L['start']; idx=[]
    for w,x in zip(ws,wt):
        d=span*x/tot
        caps.append({'w':w,'s':round(t,3),'e':round(t+d,3),'em':bare(w) in emph,'line':L['id']})
        idx.append(len(caps)-1); t+=d
    # chunk into caption groups (<=4 words, break on punctuation)
    cur=[]
    for i in idx:
        cur.append(i)
        w=caps[i]['w']
        if (len(cur)>=4) or (len(cur)>=2 and w.endswith((',','.',';','!','?'))) or i==idx[-1]:
            groups.append({'ids':cur,'s':caps[cur[0]]['s'],'e':caps[cur[-1]]['e'],
                           'txt':[{'w':caps[k]['w'],'s':caps[k]['s'],'e':caps[k]['e'],'em':caps[k]['em']} for k in cur]})
            cur=[]
json.dump({'groups':groups,'lines':TL['lines'],'total':52.19},open('captions.json','w'),indent=0)
print(len(groups),"caption groups |",len(caps),"words")
for g in groups[:4]: print(f"  {g['s']:5.2f}-{g['e']:5.2f}", " ".join(x['w'] for x in g['txt']))
