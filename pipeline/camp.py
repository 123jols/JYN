"""Foreground: pine silhouettes, a ridge tent and restrained firelight (Blender)."""
import bpy,sys,math,os,random
from mathutils import Vector
out,W,H,SPP=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]); random.seed(8)
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene
bpy.ops.import_scene.gltf(filepath=os.path.expanduser('~/.jyn-cache/tree/fir.gltf'))
T=[o for o in sc.objects if o.type=='MESH']; print(len(T),[(o.name,tuple(round(x,2) for x in o.dimensions),len(o.data.polygons)) for o in T][:8])
for o in T: o.hide_render=True; o.location=(0,0,0)
def tree(x,y,h):
    s=random.choice(T); o=bpy.data.objects.new('t',s.data); k=h/max(s.dimensions.z,.01); o.scale=(k*.8,k*.8,k); o.rotation_euler=(0,0,random.random()*6.28); o.location=(x,y,g(x,y)); sc.collection.objects.link(o)
def g(x,y): return -.35+.035*abs(x)+.18*math.sin(x*.55+1)+.10*math.sin(x*1.3+y)
def mat(n,c,r=.9,tr=0):
    m=bpy.data.materials.new(n);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=(*c,1);b.inputs['Roughness'].default_value=r;b.inputs['Transmission Weight'].default_value=tr;return m
N=90; vs=[];fs=[]
for j in range(30):
    for i in range(N): x=-13+26*i/(N-1);y=-2+j*.35; vs.append((x,y,g(x,y)+random.uniform(-.02,.02)))
for j in range(29):
    for i in range(N-1): a=j*N+i; fs.append((a,a+1,a+N+1,a+N))
m=bpy.data.meshes.new('gr');m.from_pydata(vs,[],fs);o=bpy.data.objects.new('gr',m);sc.collection.objects.link(o);m.materials.append(mat('gr',(.03,.035,.03)))
for side in(-1,1):
    for i in range(22):
        d=random.random()**.8; x=side*(12.6-d*7.6); tree(x,random.uniform(.8,6),random.uniform(3.0,7.6)*(1-.52*d))
for x,h in((-3.6,1.0),(-4.4,1.5),(3.9,1.2),(4.7,1.6)): tree(x,5,h)
# ridge tent
tx,ty=-3.3,1.6; z=g(tx,ty)-.02; L2,w,h=.62,.5,.72
V=[(-L2,-w,0),(-L2,w,0),(-L2,0,h),(L2,-w,0),(L2,w,0),(L2,0,h),(L2+.02,-.1,0)]
m=bpy.data.meshes.new('tent');m.from_pydata(V,[],[(0,3,5,2),(1,2,5,4),(0,2,1),(4,5,6)]);o=bpy.data.objects.new('tent',m);sc.collection.objects.link(o);o.location=(tx,ty,z);o.rotation_euler=(0,0,math.radians(-38))
c=mat('cv',(.36,.33,.25),.85); b=c.node_tree.nodes['Principled BSDF'];  m.materials.append(c); so=o.modifiers.new('s','SOLIDIFY'); so.thickness=.008
def pt(loc,e,col,r):
    L=bpy.data.lights.new('p','POINT');L.energy=e;L.color=col;L.shadow_soft_size=r;o=bpy.data.objects.new('p',L);o.location=loc;sc.collection.objects.link(o)
fx,fy=-2.1,1.1; fz=g(fx,fy); pt((tx+.1,ty,z+.25),5,(1,.6,.28),.06); pt((fx,fy,fz+.22),24,(1,.42,.12),.09)
lm=mat('log',(.05,.03,.02))
for k in range(5):
    bpy.ops.mesh.primitive_cylinder_add(radius=.028,depth=.42,location=(fx,fy,fz+.05),rotation=(1.25,0,k*1.257)); bpy.context.object.data.materials.append(lm)
S=bpy.data.lights.new('m','SUN');S.energy=.55;S.color=(.45,.8,.95);S.angle=.1;o=bpy.data.objects.new('m',S);o.rotation_euler=(math.radians(-52),math.radians(18),0);sc.collection.objects.link(o)
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(.01,.035,.045,1);w.node_tree.nodes['Background'].inputs[1].default_value=.5
cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);sc.collection.objects.link(co);sc.camera=co;cam.lens=35;co.location=(0,-10.5,.95);co.rotation_euler=(math.radians(91.5),0,0);cam.shift_y=-.035
bpy.context.view_layer.update()
print('fire',__import__('bpy_extras.object_utils',fromlist=['x']).world_to_camera_view(sc,co,Vector((fx,fy,fz+.1)))[:])
sc.render.engine='CYCLES';pr=bpy.context.preferences.addons['cycles'].preferences;pr.compute_device_type='OPTIX';pr.get_devices();[setattr(x,'use',True) for x in pr.devices];sc.cycles.device='GPU'
sc.cycles.samples=SPP;sc.cycles.use_denoising=True;sc.cycles.transparent_max_bounces=16;sc.render.film_transparent=True;sc.render.resolution_x,sc.render.resolution_y=W,H
sc.render.image_settings.file_format='PNG';sc.render.image_settings.color_mode='RGBA';sc.view_settings.view_transform='AgX';sc.render.filepath=out;bpy.ops.render.render(write_still=True)
