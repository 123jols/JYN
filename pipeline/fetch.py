import json,urllib.request
from concurrent.futures import ThreadPoolExecutor
pick=[('mtn',8,'spire'),('mtn',22,'ridge'),('mtn',19,'dolomites'),('mtn',14,'snowpeak'),('cloud',2,'clouds_a'),('cloud',18,'clouds_b'),('cloud',19,'clouds_c'),('cloud',40,'valley')]
def g(p):
    d=json.load(open(f'pipeline/work/find_{p[0]}.json'))[p[1]]
    try:
        b=urllib.request.urlopen(urllib.request.Request(d['url'],headers={'User-Agent':'Mozilla/5.0 Chrome/130'}),timeout=50).read(); open(f'assets/licensed/{p[2]}.jpg','wb').write(b)
    except Exception as e: return p[2],str(e)
    return dict(file=p[2]+'.jpg',title=d['title'],creator=d['by'],license=d['lic'],source=d['src'],bytes=len(b),size=(d['w'],d['h']))
import os;os.makedirs('assets/licensed',exist_ok=True)
with ThreadPoolExecutor(8) as ex: r=list(ex.map(g,pick))
json.dump(r,open('assets/licensed/credits.json','w'),indent=1); [print(x) for x in r]
