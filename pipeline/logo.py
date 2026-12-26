"""Trace the original JYN logo to an exact SVG path plus transparent PNGs."""
import vtracer, numpy as np, re
from PIL import Image
src=Image.open('assets/source/logo.png').convert('L')
a=255-np.asarray(src).astype(float); a=np.clip((a-20)/(226-20),0,1)
ys,xs=np.where(a>.5); x0,x1,y0,y1=xs.min(),xs.max()+1,ys.min(),ys.max()+1
print(x0,y0,x1,y1)
a=a[y0-2:y1+2,x0-2:x1+2]
for n,c in(('ink',(16,17,18)),('ivory',(237,232,219))):
    o=np.zeros(a.shape+(4,),np.uint8);o[...,:3]=c;o[...,3]=(a*255).astype(np.uint8)
    Image.fromarray(o).save(f'public/brand/jyn-{n}.png')
big=Image.fromarray(((1-a)*255).astype(np.uint8)).resize((a.shape[1]*4,a.shape[0]*4),3).point(lambda v:0 if v<128 else 255).convert('RGBA')
big.save('pipeline/_l.png')
vtracer.convert_file('pipeline/_l.png','pipeline/_l.svg',vtracer.Config(clustering='binary',mode='spline',filter_speckle=40,corner_threshold=50,length_threshold=8.0,splice_threshold=60,path_precision=1))
s=open('pipeline/_l.svg').read()
P=re.findall(r'<path d="([^"]+)"[^>]*transform="translate\(([^)]+)\)"',s);print(len(P),s[:900])
W,H=big.size
g=''.join(f'<path transform="translate({t})" d="{d}"/>' for d,t in P)
open('public/brand/jyn-logo.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" fill="#ede8db"><title>JYN</title>{g}</svg>')
