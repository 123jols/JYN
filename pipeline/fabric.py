"""Fabric close-ups from the owner's full-resolution photos; dyed colours reuse the white crop."""
import numpy as np
from PIL import Image
k=4032/2212
def crop(n,b): return np.asarray(Image.open(f'assets/source/{n}.png').convert('RGB').crop([int(v*k) for v in b])).astype(np.float32)/255
def save(n,im): Image.fromarray((np.clip(im,0,1)*255).astype(np.uint8)).resize((1600,900),3).save(f'public/products/fabric-{n}.webp',quality=86)
w=crop('photo-pisces-a',(1240,262,1760,554)); g=w.mean(-1); g=g/np.percentile(g,85); ink=np.clip((.62-g)/.3,0,1)[...,None]
save('white',(np.clip(g,0,1.05)**1.1)[...,None]*np.array((.955,.95,.935)))
for n,c,p in(('ivory',(234,228,214),1.2),('charcoal',(61,63,66),1.7),('forest',(42,62,52),1.7)):
    base=(np.clip(g,.62 if n!='ivory' else 0,1.05)**p)[...,None]*np.array(c)/255
    save(n,base if n=='ivory' else base*(1-ink)+np.array((.93,.91,.86))*ink)
b=crop('photo-pisces-b',(500,212,955,467)); save('black',np.clip(b.mean(-1)*1.5+.01,0,1)[...,None]*np.array((.98,.99,1.02)))
