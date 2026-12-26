"""Build every garment image from the owner's product photos + original artwork.
Blank tees come from the photos (print removed), art is composited at full resolution."""
import cv2, numpy as np, os
from scipy.ndimage import binary_fill_holes, gaussian_filter, label
S='assets/source/'; OUT='public/products/'; os.makedirs(OUT,exist_ok=True)
rd=lambda n:cv2.imread(S+n+'.png').astype(np.float32)/255
rng=np.random.default_rng(4); Z=2
A,B,C,P=rd('photo-adventure-backs'),rd('photo-logo-fronts'),rd('photo-mixed-a'),rd('photo-pisces-b')
def up(im): return cv2.resize(im,None,fx=Z,fy=Z,interpolation=cv2.INTER_LANCZOS4)
def poly(shape,pts,soft=1.2):
    m=np.zeros(shape[:2],np.uint8); cv2.fillPoly(m,[np.int32(np.array(pts)*Z*16)],255,cv2.LINE_AA,4)
    return cv2.GaussianBlur(m,(0,0),soft).astype(np.float32)/255
def fill(im,mask,s=45):
    """replace masked pixels by smooth surrounding fabric + matching grain"""
    h,w=mask.shape; k=8; sz=(w//k,h//k)
    lo=cv2.resize(cv2.GaussianBlur(im,(0,0),k),sz,interpolation=cv2.INTER_AREA); lm=(cv2.resize(mask,sz)>0).astype(np.uint8)
    lo=cv2.inpaint((np.clip(lo,0,1)*255).astype(np.uint8),cv2.dilate(lm,np.ones((3,3))),5,cv2.INPAINT_NS).astype(np.float32)/255
    n=cv2.resize(cv2.GaussianBlur(lo,(0,0),7),(w,h),interpolation=cv2.INTER_CUBIC)
    g=gaussian_filter(rng.normal(0,1,im.shape[:2]),.8)[...,None]*.007
    m=cv2.GaussianBlur(cv2.dilate(mask,np.ones((25,25))),(0,0),14)[...,None]; return im*(1-m)+(n+g)*m
def grain(im,amp=.012):
    h,w=im.shape[:2]; y,x=np.mgrid[:h,:w]
    k=np.sin(x*1.9)*.5+np.sin(y*1.45)*.35+gaussian_filter(rng.normal(0,1.6,(h,w)),.7)
    return im*(1+amp*k[...,None])
def box(shape,x0,y0,x1,y1,g=0):
    m=np.zeros(shape[:2],np.float32); m[int((y0-g)*Z):int((y1+g)*Z),int((x0-g)*Z):int((x1+g)*Z)]=1; return m
def white(photo,xr,yr,art):
    im=up(photo[yr[0]:yr[1],xr[0]:xr[1]]); l=im.min(-1); beige=((im[...,2]-im[...,0])>.07)&((im[...,2]-im[...,1])<.13)&(im[...,1]>.5)
    k=((l>.42)&~beige).astype(np.uint8); k=cv2.morphologyEx(k,cv2.MORPH_OPEN,np.ones((5,5)))
    lab,n=label(k); k=lab==np.argmax(np.bincount(lab.ravel())[1:])+1; k=binary_fill_holes(k)
    k=cv2.morphologyEx(k.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((9,9)))
    a=np.clip(cv2.GaussianBlur(cv2.erode(k,np.ones((3,3))).astype(np.float32),(0,0),1.3),0,1)
    x0,y0,x1,y1=art; m=box(im.shape,x0-xr[0],y0-yr[0],x1-xr[0],y1-yr[0],6)
    b=(beige&(k>0)).astype(np.uint8); b=cv2.dilate(b,np.ones((9,9)))
    im=cv2.inpaint((np.clip(im,0,1)*255).astype(np.uint8),b,9,cv2.INPAINT_TELEA).astype(np.float32)/255
    return im,a,m
# --- blanks -------------------------------------------------------------
wb_photo,wb_a,m=white(A,(70,850),(120,1060),(318,345,650,822)); wb=fill(wb_photo,m); wb0=(70,120)
wf_photo,wf_a,m=white(C,(55,860),(85,1050),(436,338,492,372)); wf=fill(wf_photo,m,14); wf0=(55,85)
neutral=lambda im:(lambda g:np.stack([g*.985,g*.995,g],-1))(np.clip(im.mean(-1)*1.03,0,1))
BB=[(986,134),(1000,144),(1030,150),(1065,152),(1100,150),(1130,145),(1148,134),(1165,143),(1200,157),(1250,176),(1300,192),(1318,201),(1335,222),(1351,250),(1375,322),(1400,400),(1444,557),(1400,575),(1340,607),(1331,608),(1323,592),(1324,680),(1329,800),(1332,940),(1333,1039),(1290,1038),(1200,1042),(1150,1038),(1080,1031),(1067,1031)]
kb=up(A[110:1060,680:1448]); o=(680,110); kb=fill(kb,box(kb.shape,922-o[0],322-o[1],1224-o[0],778-o[1],6))
half=[(x-o[0],y-o[1]) for x,y in BB]; cx=1067-o[0]
right=[p for p in half if p[0]>=cx]; pts=right+[(2*cx-x,y) for x,y in right[::-1]]
kb_a=poly(kb.shape,pts); mir=np.empty_like(kb); W=kb.shape[1]; c2=int(cx*Z)
ix=np.clip(2*c2-np.arange(W),0,W-1); mir=kb[:,ix]; t=np.clip((np.arange(W)-(880-o[0])*Z)/90,0,1)[None,:,None]
kb=np.where(np.arange(W)[None,:,None]<c2,mir*(1-t)+kb*t,kb)
FB=[(962,88),(972,108),(990,117),(1020,123),(1050,125),(1080,123),(1108,117),(1125,108),(1133,88),(1145,92),(1200,112),(1250,133),(1265,137),(1290,152),(1310,172),(1320,195),(1345,265),(1375,350),(1421,499),(1375,522),(1316,557),(1291,541),(1291,560),(1295,640),(1297,750),(1300,900),(1299,1002),(1270,1001),(1220,1001),(1160,1010),(1100,1001),(1030,994),(1000,998),(965,1012),(900,1010),(816,1003),(813,850),(815,700),(816,600),(819,570),(801,554),(775,534),(693,496),(715,400),(755,250),(772,190),(782,172),(800,150),(820,141),(880,117),(930,97)]
fo=(670,70); kf=up(B[70:1040,670:1448]); kf_a=poly(kf.shape,[(x-fo[0],y-fo[1]) for x,y in FB])
kf=fill(kf,box(kf.shape,1024-fo[0],328-fo[1],1082-fo[0],362-fo[1],2),14)
bg=((kf[...,2]-kf[...,0])>.05)&(kf.max(-1)>.2); bg=cv2.dilate(bg.astype(np.uint8),np.ones((13,13)))
kf=cv2.inpaint((np.clip(kf,0,1)*255).astype(np.uint8),bg,9,cv2.INPAINT_TELEA).astype(np.float32)/255
def black(im):
    g=np.clip(im.mean(-1),0,1); g=.042+np.clip(g,0,.3)**.8*.62
    return np.stack([g*1.03,g,g*.98],-1)
def dye(im,bgr,wash=0.,con=1.5):
    g=np.clip(im.mean(-1),0,1); mid=np.median(g[g>.7]); g=np.clip(g/mid,0,1.12)**con
    o=g[...,None]*np.array(bgr,np.float32)[None,None]/255
    if wash:
        n=gaussian_filter(rng.normal(0,1,g.shape),22); n/=n.std(); f=gaussian_filter(rng.normal(0,1,g.shape),2.2); f/=f.std()
        o=o*(1+wash*(n*.8+f*.5)[...,None])
    return o
# --- artwork ------------------------------------------------------------
adv,gem=rd('adventure-awaits-print'),rd('gemini-print')
def trim(rgb,al):
    ys,xs=np.where(al>.15); s=np.s_[ys.min():ys.max()+1,xs.min():xs.max()+1]; return rgb[s],al[s]
adv_ink=trim(adv,np.clip((.97-adv.min(-1))/.4,0,1))
adv_neg=(np.ones_like(adv_ink[0])*np.array([.86,.92,.94]),np.clip((.93-adv_ink[0].mean(-1))/.7,0,1))
al=np.clip((.985-gem.min(-1))/.07,0,1); gem_ink=trim(gem,al)
# Gemini for dark cloth: marble/gold/red untouched, the black line work and tagline flip to ivory
H,Wg=gem.shape[:2]; yy,xx=np.mgrid[:H,:Wg]
sculpt=((xx-555)/485.)**2+((yy-835)/500.)**2<1; sat=gem.max(-1)-gem.min(-1)
line=(~sculpt)&(sat<.12); tag=(xx>803)&(yy>1350)&(yy<1476)
g2=gem.copy(); al2=al.copy(); lum=gem.mean(-1)
g2[line]=(.86,.92,.94); al2[line]=np.clip((.93-lum[line])/.75,0,1)
gem_dark=trim(g2,al2)
def pisces_black():
    k=4032/2212; r=P[int(455*k):int(1100*k),int(392*k):int(970*k)]; v=r.max(-1)
    a=np.clip((v-.22)/.42,0,1); a[a<.06]=0; return trim(np.clip(r*1.12,0,1),a)
def pisces_white():
    k=4032/2212; r=P[int(398*k):int(1040*k),int(1288*k):int(1822*k)]
    f=np.stack([gaussian_filter(cv2.dilate(r[...,c],np.ones((71,71))),40) for c in range(3)],-1)
    q=np.clip(r/f*1.06,0,1); a=np.clip((.93-q.min(-1))/.3,0,1); a[a<.12]=0
    h,w=a.shape; y,x=np.mgrid[:h,:w]; a*=np.clip(np.minimum.reduce([x,w-x,y,h-y])/14.,0,1); a[int(h*.22):int(h*.8),:int(w*.045)]=0; return trim(q,a)
logo=1-cv2.imread(S+'logo.png',0).astype(np.float32)/255; logo=logo[408:795,217:1038]; logo=np.clip(logo/.88,0,1)
def place(base,art,cx,top,w,mode='over',op=.96):
    """cx,top,w in crop coordinates (1x)"""
    rgb,a=art; W=int(w*Z); h=int(W*a.shape[0]/a.shape[1]); x=int(cx*Z-W/2); y=int(top*Z)
    rgb=cv2.resize(rgb.astype(np.float32),(W,h),interpolation=cv2.INTER_AREA); a=cv2.resize(a.astype(np.float32),(W,h),interpolation=cv2.INTER_AREA)[...,None]*op
    o=base.copy(); r=o[y:y+h,x:x+W]
    sh=gaussian_filter(r.mean(-1),6); sh=np.clip(sh/np.median(sh),.55,1.25)[...,None]
    tex=1+gaussian_filter(rng.normal(0,1,(h,W)),.7)[...,None]*.02
    if mode=='multiply': r[:]=r*(1-a)+r*rgb*a*1.02
    else: r[:]=r*(1-a)+rgb*(sh**.7)*tex*a
    return o
mono=lambda c:(np.ones(logo.shape+(3,),np.float32)*np.array(c,np.float32),logo)
INK,IVO=mono((.09,.085,.08)),mono((.86,.92,.94))
import sys
ONLY=sys.argv[1:]
def save(n,im,a,q=88):
    if ONLY and not any(n.startswith(o) for o in ONLY): return
    im=np.clip(im,0,1); ys,xs=np.where(a>.02); p=8; s=np.s_[max(0,ys.min()-p):ys.max()+p,max(0,xs.min()-p):xs.max()+p]
    # one shared canvas keeps every product aligned in grids
    im,a=im[s],a[s]; h,w=a.shape; f=1500/h; im=cv2.resize(im,(int(w*f),1500),interpolation=cv2.INTER_AREA); a=cv2.resize(a,(int(w*f),1500),interpolation=cv2.INTER_AREA)
    CW=1480; o=np.zeros((1600,CW,4),np.uint8); x=(CW-im.shape[1])//2
    if x<0: im=im[:,-x:-x+CW];a=a[:,-x:-x+CW];x=0
    o[50:1550,x:x+im.shape[1],:3]=im*255; o[50:1550,x:x+im.shape[1],3]=a*255
    import PIL.Image as I; I.fromarray(o[...,[2,1,0,3]]).save(f'{OUT}{n}.webp',quality=q,alpha_quality=92,method=5); print(n,flush=True)
WBx,WFx=484-wb0[0],462-wf0[0]; KBx,KFx=1067-o[0],1053-fo[0]
AT,GT,PT=346-120,318-120,330-120
if __name__=='__main__':
    B1=lambda c:grain(place(c,adv_ink,WBx,AT,330,'multiply'))
    w,f=neutral(wb),neutral(wf); kbb,kff=black(kb),black(kf)
    logo_y=338-85
    fr=lambda im,l:grain(place(im,l,WFx,logo_y,52))
    ivory,stone=(214,228,234),(186,200,206); char,forest=(66,63,61),(52,62,42)
    save('tee-white-front',fr(f,INK),wf_a); save('tee-white-back',grain(w),wb_a)
    save('tee-black-front',grain(place(kff,IVO,KFx,328-70,52)),kf_a); save('tee-black-back',grain(kbb),kb_a)
    save('adventure-white-back',B1(w),wb_a)
    # black/flame edition: the print is the owner's photo itself
    ph=up(A[110:1060,680:1448]); mk=cv2.GaussianBlur(box(ph.shape,926-o[0],324-o[1],1222-o[0],776-o[1]),(0,0),6)[...,None]
    bl=cv2.GaussianBlur(ph,(0,0),1.6); sp=np.clip(ph+(ph-bl)*.7,0,1); v=np.clip((sp.max(-1)-.14)/.2,0,1)[...,None]*mk
    save('adventure-black-back',grain(kbb*(1-v)+np.maximum(sp,kbb)*v,.008),kb_a)
    save('pisces-black-back',grain(place(kbb,pisces_black(),KBx,PT+8,318)),kb_a)
    if not ONLY or any('pisces-white-back'.startswith(o) for o in ONLY):
        p1=cv2.resize(P,(2212,1659),interpolation=cv2.INTER_AREA); im,_,_=white(p1,(980,2085),(140,1659),(1290,400,1820,1040))
        al=cv2.imread('pipeline/work/photo-pisces-b.png',-1)[...,3]; al=cv2.resize(al,(2212,1659))[140:1659,980:2085]
        lim=int((225-140)*Z); im[lim:]=up(p1[140:1659,980:2085])[lim:]
        a=cv2.resize(al,(im.shape[1],im.shape[0]),interpolation=cv2.INTER_CUBIC).astype(np.float32)/255; a=np.clip((a-.5)*2.2,0,1)
        y,x=np.mgrid[:a.shape[0],:a.shape[1]]; X=x/Z+980; Y=y/Z+140
        raw=up(p1[140:1659,980:2085]); a*=~((raw.max(-1)<.42)&(X<1240)); hg=((raw[...,2]-raw[...,0])>.10)&((raw[...,2]-raw[...,1])<.1)&(Y<215)&(X>1430)&(X<1680); a*=~cv2.dilate(hg.astype(np.uint8),np.ones((7,7))).astype(bool); a*=~((Y<150)|((Y<172)&(X>1455)&(X<1655)))
        from scipy.ndimage import label as lb
        L,_n=lb(a>.3); a*=(L==np.argmax(np.bincount(L.ravel())[1:])+1); a=cv2.GaussianBlur(a.astype(np.float32),(0,0),1.5)
        md=np.median(im[a>.9],0); im=im/md*.93; g=im.mean(-1,keepdims=True); st=np.clip((im.max(-1)-im.min(-1)-.10)/.1,0,1)[...,None]; im=np.clip(g*np.array([.985,.995,1.0])*(1-st)+im*st,0,1); save('pisces-white-back',im,a)
    save('gemini-white-back',grain(place(w,gem_ink,WBx,GT,352,'multiply',1)),wb_a)
    save('gemini-black-back',grain(place(kbb,gem_dark,KBx,GT+16,356)),kb_a)
    for n,c,ws in(('ivory',ivory,0),('charcoal',char,.07),('forest',forest,.03)):
        b,fx=dye(w,c,ws,1.5 if n=='ivory' else 2.6),dye(f,c,ws,1.5 if n=='ivory' else 2.6)
        save(f'tee-{n}-front',fr(fx,INK if n=='ivory' else IVO),wf_a); save(f'tee-{n}-back',grain(b),wb_a)
        if n!='ivory': save(f'adventure-{n}-back',grain(place(b,adv_neg,WBx,AT,330)),wb_a)
        else: save('gemini-ivory-back',grain(place(b,gem_ink,WBx,GT,352,'multiply',1)),wb_a)
