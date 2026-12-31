import numpy as np, os, json, functools
# Pasta de trabalho com os dados do MakeHuman (ver tools/LEIA.md)
TRAB=os.environ.get('TRAB',os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','trabalho'))+'/'
R=TRAB+'ext/mh/makehuman/data/'
A=TRAB+'ext/makehuman-core/data/'
def load_obj(p):
    V=[];VT=[];F=[];FT=[];G=[];g=None
    for l in open(p):
        q=l.split()
        if not q: continue
        if q[0]=='v': V.append([float(x) for x in q[1:4]])
        elif q[0]=='vt': VT.append([float(x) for x in q[1:3]])
        elif q[0]=='g': g=q[1] if len(q)>1 else None
        elif q[0]=='f':
            a=[x.split('/') for x in q[1:]]
            F.append([int(x[0])-1 for x in a]);FT.append([int(x[1])-1 if len(x)>1 and x[1] else 0 for x in a]);G.append(g)
    return np.array(V),np.array(VT),F,FT,G
BV,BT,BF,BFT,BG=load_obj(R+'3dobjs/base.obj')
NV=len(BV)
@functools.lru_cache(None)
def target(n):
    d=np.zeros((NV,3))
    for l in open(R+'targets/'+n+'.target'):
        if l[0]=='#' or not l.strip(): continue
        q=l.split(); d[int(q[0])]=[float(x) for x in q[1:4]]
    return d
def macro(g,A_,race={'caucasian':1},muscle=0.,weight=0.,height=0.,prop=0.):
    """g: male/female, A_: dict idade->peso"""
    d=np.zeros((NV,3))
    for a,w in A_.items():
        if not w: continue
        for r,rw in race.items(): d+=w*rw*target(f'macrodetails/{r}-{g}-{a}')
        def mw(x,lo,hi): return {('max' if x>0 else 'min')+hi:abs(x),'average'+hi:1-abs(x)}
        for m,a1 in mw(muscle,0,'muscle').items():
            for ww,a2 in mw(weight,0,'weight').items():
                if a1*a2: d+=w*a1*a2*target(f'macrodetails/universal-{g}-{a}-{m}-{ww}')
        if height: d+=w*abs(height)*target(f'macrodetails/height/{g}-{a}-averagemuscle-averageweight-{"max" if height>0 else "min"}height')
        if prop: d+=w*abs(prop)*target(f'macrodetails/proportions/{g}-{a}-averagemuscle-averageweight-{"ideal" if prop>0 else "un"}{"proportions" if prop>0 else "commonproportions"}')
    return BV+d
JG={}
for f,g in zip(BF,BG):
    if g.startswith('joint'): JG.setdefault(g[6:],set()).update(f)
JG={k:sorted(v) for k,v in JG.items()}
def joint(P,n): return P[JG[n]].mean(0)
def normals(P,F):
    N=np.zeros_like(P)
    F=np.asarray(F)
    if F.shape[1]==4: n=np.cross(P[F[:,2]]-P[F[:,0]],P[F[:,3]]-P[F[:,1]])
    else: n=np.cross(P[F[:,1]]-P[F[:,0]],P[F[:,2]]-P[F[:,0]])
    for k in range(F.shape[1]): np.add.at(N,F[:,k],n)
    return N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-9)
def load_mhclo(p):
    sc={};out=[];on=False;obj=None;dele=[]
    for l in open(p):
        q=l.split('#')[0].split()
        if not q: continue
        if q[0]=='obj_file': obj=q[1]
        elif q[0] in('x_scale','y_scale','z_scale'): sc[q[0][0]]=(int(q[1]),int(q[2]),float(q[3]))
        elif q[0]=='verts': on=True
        elif q[0]=='delete_verts': on=False
        elif q[0] in('material','weights_file','max_pole','z_depth','name','tag','uuid','basemesh'): 
            continue
        elif on and q[0].lstrip('-').isdigit():
            if len(q)==1: out.append((int(q[0]),0,0,1,0,0,0,0,0))
            else: out.append(tuple([int(x) for x in q[:3]]+[float(x) for x in q[3:9]]))
    return obj,sc,np.array(out)
def fit(P,clo):
    obj,sc,o=clo
    i=o[:,:3].astype(int); w=o[:,3:6]
    s=np.array([abs(P[sc[a][0]][k]-P[sc[a][1]][k])/sc[a][2] if a in sc else 1 for k,a in enumerate('xyz')])
    return (P[i]*w[:,:,None]).sum(1)+o[:,6:9]*s
