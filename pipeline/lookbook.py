"""Compose the lookbook frames from the real garments, the scenery and the owner's photos."""
import cv2,numpy as np,sys
from PIL import Image
from scipy.ndimage import gaussian_filter
R=lambda p:np.asarray(Image.open(p).convert('RGBA')).astype(np.float32)/255
def rs(im,w): return np.asarray(Image.fromarray((np.clip(im,0,1)*255).astype(np.uint8)).resize((int(w),int(w*im.shape[0]/im.shape[1])),3)).astype(np.float32)/255
def bg(W,H,top,bot): t=np.linspace(0,1,H)[:,None,None]; return np.ones((H,W,3),np.float32)*(np.array(top)*(1-t)+np.array(bot)*t)/255
def put(c,l,cx,cy,w,rot=0,op=1,light=None,shadow=0,blur=0):
    l=rs(l,w)
    if rot: h,W=l.shape[:2];d=int(max(h,W)*.15);l=cv2.copyMakeBorder(l,d,d,d,d,0);h,W=l.shape[:2];l=np.clip(cv2.warpAffine(l,cv2.getRotationMatrix2D((W/2,h/2),rot,1),(W,h),flags=cv2.INTER_CUBIC),0,1)
    if blur: l=cv2.GaussianBlur(l,(0,0),blur)
    h,W=l.shape[:2]; H0,W0=c.shape[:2]; x=int(cx*W0-W/2); y=int(cy*H0-h/2)
    def lay(rgb,a,dx=0,dy=0):
        X,Y=x+dx,y+dy; x0,y0,x1,y1=max(X,0),max(Y,0),min(X+W,W0),min(Y+h,H0)
        if x1<=x0 or y1<=y0: return
        s=np.s_[y0-Y:y1-Y,x0-X:x1-X]; A=a[s][...,None]; c[y0:y1,x0:x1]=c[y0:y1,x0:x1]*(1-A)+rgb[s]*A
    a=l[...,3]*op
    if shadow: lay(np.zeros((h,W,3)),gaussian_filter(a,w*.03)*shadow,int(w*.02),int(w*.06))
    rgb=l[...,:3]/1.0
    if light is not None:
        yy,xx=np.mgrid[:h,:W]; g=np.clip(1.08-.55*(xx/W*light[0]+yy/h*light[1]),.2,1.15)[...,None]; rgb=np.clip(rgb*g*np.array(light[2]),0,1)
    lay(rgb,a)
def out(n,c,seed=0):
    H,W=c.shape[:2]; r=np.random.default_rng(seed); y,x=np.mgrid[:H,:W]; v=1-.30*(((x/W-.5)**2+(y/H-.5)**2)*2)[...,None]
    c=c*v+gaussian_filter(r.normal(0,1,(H,W)),.6)[...,None]*.022; Image.fromarray((np.clip(c,0,1)*255).astype(np.uint8)).save(f'public/lookbook/{n}.webp',quality=84,method=5); print(n)
g=lambda n:R(f'public/products/{n}.webp'); s=lambda n:R(f'public/scene/{n}.webp'); COOL=(.86,.97,1.0); WARM=(1,.93,.84)
def crop(n,x,y,w,h):
    im=g(n);H,W=im.shape[:2];return im[int(y*H):int((y+h)*H),int(x*W):int((x+w)*W)]
def ridge():
    d=s('dolomites');W,H=2200,1050;c=rs(d,2600)[:H,200:200+W,:3].copy()*.85; put(c,s('mist'),.5,.72,2600,op=.55); put(c,g('adventure-forest-back'),.70,.50,780,-4,light=(.5,.5,COOL),shadow=.5); put(c,s('mist'),.4,.98,2800,op=.6); out('look-pass',c)
def camp():
    W,H=1400,1750;c=bg(W,H,(22,72,86),(6,12,14)); put(c,s('stars'),.5,.25,2000,op=.9); put(c,s('ridge'),.5,.66,2300,op=.75); put(c,s('mist'),.5,.74,2200,op=.5); put(c,s('camp'),.78,.83,3000); put(c,g('adventure-black-back'),.5,.36,1020,3,light=(.45,.55,(.95,.98,1)),shadow=.6); out('look-camp',c,1)
def twins():
    W,H=1400,1750;c=bg(W,H,(24,59,80),(8,10,12)); put(c,s('stars'),.5,.3,1900,op=1); put(c,s('sculpture'),.5,.34,1560); put(c,g('gemini-black-back'),.5,.70,1020,-2,light=(.4,.35,COOL),shadow=.8); out('look-twins',c,2)
def ivory():
    W,H=1800,1200;c=bg(W,H,(205,198,182),(158,150,134)); put(c,g('gemini-ivory-back'),.33,.55,1000,-7,shadow=.35,light=(.35,.45,WARM)); put(c,g('gemini-white-back'),.71,.62,1000,6,shadow=.35,light=(.35,.45,WARM)); out('look-ivory',c,3)
def macro(n,src,x,y,w,h,rot,light,seed):
    im=rs(crop(src,x,y,w,h),1700); H=im.shape[0]; c=np.ones((H,1700,3),np.float32)*im[...,:3]; yy,xx=np.mgrid[:H,:1700]; l=np.clip(1.15-.75*(xx/1700*light[0]+yy/H*light[1]),.2,1.2)[...,None]; c=c*l*np.array(light[2]); out(n,c,seed)
def photo(n,src,box,g1=1.0,tint=(1,1,1)):
    im=np.asarray(Image.open(f'assets/source/{src}.png').convert('RGB')).astype(np.float32)/255;H,W=im.shape[:2];im=im[int(box[1]*H):int(box[3]*H),int(box[0]*W):int(box[2]*W)]; im=rs(im,min(1800,im.shape[1]))**g1*np.array(tint); out(n,im,9)
J=dict(ridge=ridge,camp=camp,twins=twins,ivory=ivory,m1=lambda:macro('look-macro-gemini','gemini-white-back',.30,.24,.36,.30,0,(.5,.4,WARM),5),m2=lambda:macro('look-macro-fire','adventure-charcoal-back',.31,.30,.36,.30,0,(.3,.6,COOL),6),
 p1=lambda:photo('look-hang-pisces','photo-pisces-b',(.02,.0,.98,1),1.08,(.95,.99,1)),p2=lambda:photo('look-hang-black','photo-pisces-a',(.03,.06,.50,.86),1.05,(.95,.99,1)))
for k in sys.argv[1:] or J: J[k]()
