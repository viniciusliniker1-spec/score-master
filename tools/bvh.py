import numpy as np, sys
def ler(p):
    L=open(p).read().split('\n');nomes=[];pai=[];off=[];can=[];pilha=[];i=0;fim=False
    while True:
        l=L[i].split();i+=1
        if not l: continue
        if l[0] in('ROOT','JOINT'): nomes.append(l[1]);pai.append(pilha[-1] if pilha else -1);off.append(None);can.append(None);atual=len(nomes)-1;fim=False
        elif l[0]=='End': nomes.append(nomes[atual]+'_fim');pai.append(pilha[-1]);off.append(None);can.append([]);atual=len(nomes)-1
        elif l[0]=='{': pilha.append(atual)
        elif l[0]=='}': pilha.pop()
        elif l[0]=='OFFSET': off[atual]=[float(x) for x in l[1:4]]
        elif l[0]=='CHANNELS': can[atual]=l[2:]
        elif l[0]=='Frames:': n=int(l[1])
        elif l[0]=='Frame': dt=float(l[2]);break
    D=np.array([[float(x) for x in l.split()] for l in L[i:i+n] if l.strip()])
    return dict(nomes=nomes,pai=pai,off=np.array(off),can=can,D=D,dt=dt)
def rot(ax,a):
    c,s=np.cos(a),np.sin(a);z=np.zeros_like(c);o=np.ones_like(c)
    M={'X':[[o,z,z],[z,c,-s],[z,s,c]],'Y':[[c,z,s],[z,o,z],[-s,z,c]],'Z':[[c,-s,z],[s,c,z],[z,z,o]]}[ax]
    return np.stack([np.stack(r,-1) for r in M],-2)
def fk(b,passo=1):
    D=b['D'][::passo];n=len(D);G=[];P=[];k=0
    for j,nm in enumerate(b['nomes']):
        R=np.tile(np.eye(3),(n,1,1));t=np.tile(b['off'][j],(n,1))
        for c in b['can'][j]:
            v=D[:,k];k+=1
            if c.endswith('position'): t=t.copy();t[:,'XYZ'.index(c[0])]=v if b['pai'][j]<0 else t[:,'XYZ'.index(c[0])]+v
            else: R=R@rot(c[0],np.radians(v))
        p=b['pai'][j]
        if p<0: G.append(R);P.append(t)
        else: G.append(G[p]@R);P.append(P[p]+np.einsum('nij,nj->ni',G[p],t))
    return np.stack(G,1),np.stack(P,1)
