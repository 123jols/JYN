import json,urllib.request,urllib.parse,sys,os,io
from concurrent.futures import ThreadPoolExecutor
from PIL import Image,ImageDraw
UA={'User-Agent':'Mozilla/5.0 Chrome/130'}
qs=sys.argv[2:]; items=[]
def q(s):
    u='https://api.openverse.org/v1/images/?'+urllib.parse.urlencode(dict(q=s,license='cc0,pdm',page_size=20,size='large'))
    try: return json.load(urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=25))['results']
    except Exception as e: print(s,e); return []
with ThreadPoolExecutor(3) as ex:
    for r in ex.map(q,qs): items+=r
def t(r):
    try: im=Image.open(io.BytesIO(urllib.request.urlopen(urllib.request.Request(r['thumbnail'],headers=UA),timeout=25).read())).convert('RGB'); im.thumbnail((230,170)); return im
    except Exception: return None
with ThreadPoolExecutor(8) as ex: th=list(ex.map(t,items))
o=Image.new('RGB',(8*232,-(-len(items)//8)*175)); d=ImageDraw.Draw(o)
for i,im in enumerate(th):
    if im: o.paste(im,(i%8*232,i//8*175))
    d.text((i%8*232+3,i//8*175+3),str(i),fill=(255,0,0))
o.save(f'pipeline/work/find_{sys.argv[1]}.jpg'); json.dump([dict(i=i,url=r['url'],title=r['title'],lic=r['license'],src=r['foreign_landing_url'],w=r['width'],h=r['height'],by=r.get('creator')) for i,r in enumerate(items)],open(f'pipeline/work/find_{sys.argv[1]}.json','w'),indent=0)
