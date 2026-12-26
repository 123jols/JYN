import sys
from rembg import remove,new_session
from PIL import Image
s=new_session('isnet-general-use')
for n in sys.argv[1:]:
    im=Image.open(f'assets/source/{n}.png').convert('RGB'); im.thumbnail((2200,2200))
    remove(im,session=s).save(f'pipeline/work/{n}.png'); print(n)
