"""Key and night-grade the CC0 landscape photos into transparent depth layers."""
import cv2,numpy as np,sys
from scipy.ndimage import gaussian_filter,label
from PIL import Image
L=lambda n,w:(lambda i:cv2.resize(i,(w,int(w*i.shape[0]/i.shape[1])),interpolation=cv2.INTER_AREA))(cv2.imread(f'assets/licensed/{n}.jpg')).astype(np.float32)/255
ss=lambda x,a,b:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def save(n,im,a,q=82):
    o=np.dstack([np.clip(im,0,1)[...,::-1],np.clip(a,0,1)]); Image.fromarray((o*255).astype(np.uint8)).save(f'public/scene/{n}.webp',quality=q,alpha_quality=85,method=5)
def skykey(mask):
    lab,_=label(mask); ids=np.unique(lab[0]); ids=ids[ids>0]; sky=np.isin(lab,ids).astype(np.uint8)
    land=1-sky; land=cv2.morphologyEx(land,cv2.MORPH_OPEN,np.ones((3,3)));l,_=label(land);land=(l==np.argmax(np.bincount(l.ravel())[1:])+1).astype(np.uint8)
    from scipy.ndimage import binary_fill_holes
    return np.clip(gaussian_filter(cv2.erode(binary_fill_holes(land).astype(np.uint8),np.ones((3,3))).astype(np.float32),.9),0,1)
def night(im,lo=(.050,.040,.028),hi=(.80,.80,.70),g=1.5,k=1.25):
    v=im.mean(-1); v=np.clip((v-np.percentile(v,2))/(np.percentile(v,99)-np.percentile(v,2)),0,1)
    v=np.clip(v+(v-gaussian_filter(v,30))*.55+(v-gaussian_filter(v,2))*.6,0,1)**g; v=v[...,None]
    mid=np.array((.42,.40,.23)); c=np.where(v<.5,np.array(lo)+(mid-np.array(lo))*v*2,mid+(np.array(hi)-mid)*(v-.5)*2); return c*k*.8
def vfade(h,a,b): return 1-ss(np.arange(h)/h,a,b)[:,None]
def edge(w,l,r): x=np.arange(w)/w; return (ss(x,0,l) if l else np.ones(w))[None]*(1-ss(x,1-r,1) if r else np.ones(w))[None]
def ridge():
    im=L('ridge',2048); s=(im[...,0]-im[...,2]>.10)&(im[...,0]>.55); a=skykey(s); h=a.shape[0]; t=int(h*.22);b=int(h*.72)
    save('ridge',night(im,g=1.25)[t:b]*.62,(a*1)[t:b]*vfade(b-t,.45,1))
def spire():
    im=L('spire',2000); v=gaussian_filter(im.mean(-1),1); s=(v>.50)&(np.abs(im[...,2]-im[...,0])<.14); a=skykey(s); save('spire',night(im,g=1.05),a*vfade(a.shape[0],.5,.98)*edge(a.shape[1],.18,0))
def crags():
    """the lower crag group from the same summit photo, mirrored, as the opposite massif"""
    im=L('spire',3200); v=gaussian_filter(im.mean(-1),1); k=(v>.50)&(np.abs(im[...,2]-im[...,0])<.14); a=skykey(k); h,w=a.shape
    c=np.s_[int(h*.38):h,0:int(w*.5)]; n,a=night(im,g=1.0)[c][:,::-1],a[c][:,::-1]; save('crags',n,a*vfade(a.shape[0],.45,.97)*edge(a.shape[1],.10,.42))
def mist():
    r=np.random.default_rng(5); H,W=520,1800; o=sum(gaussian_filter(r.normal(0,1,(H,W)),(s*.42,s),mode='wrap')*s*q for s,q in((90,1),(45,.55),(22,.3),(11,.16),(5,.07)))
    o=(o-o.min())/(o.max()-o.min()); a=ss(o,.34,.86); y=np.arange(H)/H; a*=(np.sin(np.pi*np.clip(y,0,1))**1.4)[:,None]*edge(W,.15,.15); save('mist',np.ones((H,W,3))*np.array((.80,.78,.68)),a*.9,60)
def dolo():
    im=L('dolomites',2400); Image.fromarray((np.clip(night(im,g=1.2)*.9,0,1)[...,::-1]*255).astype(np.uint8)).save('public/scene/dolomites.webp',quality=80,method=5)
def cloud(src,box,name,lo,hi,feather=.12):
    im=L(src,2400); h,w=im.shape[:2]; im=im[int(box[1]*h):int(box[3]*h),int(box[0]*w):int(box[2]*w)]
    r=im[...,2]/(im[...,0]+1e-3); a=ss(gaussian_filter(r,1),lo,hi); H,W=a.shape; y,x=np.mgrid[:H,:W]; d=np.minimum.reduce([x/W,1-x/W,y/H,1-y/H]); a*=ss(d,0,feather)
    v=np.clip(im.mean(-1),0,1); v=(v-v[a>.5].min())/(1-v[a>.5].min()+1e-3); v=np.clip(v,0,1)[...,None]; c=np.array((.30,.27,.18))*(1-v)+np.array((.93,.92,.86))*v; save(name,c,a)
def stars():
    r=np.random.default_rng(11); o=np.zeros((1000,2000),np.float32)
    for _ in range(620): o[r.integers(1000),r.integers(2000)]=r.pareto(2.2)*.35+.12
    s=np.clip(o,0,1.6); im=gaussian_filter(s,.75)*4+gaussian_filter(np.where(s>1,s,0),2.4)*5; save('stars',np.ones((1000,2000,3))*np.array((.95,.93,.88)),np.clip(im,0,1),70)
J=dict(ridge=ridge,spire=spire,crags=crags,mist=mist,dolo=dolo,stars=stars,ca=lambda:cloud('clouds_a',(.48,0,.90,.42),'cloud-a',.42,.85),cb=lambda:cloud('clouds_a',(.36,.50,.75,1),'cloud-b',.42,.85))
for k in sys.argv[1:] or J: J[k]()
