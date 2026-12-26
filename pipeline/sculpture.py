"""Two opposing marble faces with gold veins and orbital rings (Blender Cycles, CC0 bust from Poly Haven)."""
import bpy,sys,math,os
from mathutils import Vector
args=sys.argv[1:]; out=args[0]; W,H,SPP=int(args[1]),int(args[2]),int(args[3])
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene
bpy.ops.import_scene.gltf(filepath=os.path.expanduser('~/.jyn-cache/bust/marble.gltf'))
src=[o for o in sc.objects if o.type=='MESH'][0]; print('dims',src.dimensions[:],src.bound_box[0][:],src.bound_box[6][:])
nor=os.path.expanduser('~/.jyn-cache/bust/textures/marble_bust_01_nor_gl_2k.jpg')
def marble(name,c1,c2,vein,gold,rough):
    m=bpy.data.materials.new(name); m.use_nodes=True; n=m.node_tree.nodes; l=m.node_tree.links; b=n['Principled BSDF']
    tc=n.new('ShaderNodeTexCoord'); 
    def noise(s,d=8,r=.6,dist=0):
        x=n.new('ShaderNodeTexNoise'); x.inputs['Scale'].default_value=s;x.inputs['Detail'].default_value=d;x.inputs['Roughness'].default_value=r;x.inputs['Distortion'].default_value=dist; l.new(tc.outputs['Object'],x.inputs['Vector']); return x
    def ramp(f,stops):
        r=n.new('ShaderNodeValToRGB'); e=r.color_ramp.elements
        while len(e)<len(stops): e.new(.5)
        for q,(p,c) in zip(e,stops): q.position=p;q.color=c if len(c)==4 else (*c,1)
        l.new(f,r.inputs[0]); return r
    base=ramp(noise(9,10,.65,1.2).outputs[0],[(.3,c1),(.7,c2)])
    def veins(scale,width,warp):
        w=noise(scale*.8,6,.6); mx=n.new('ShaderNodeMix'); mx.data_type='RGBA'; mx.blend_type='LINEAR_LIGHT'; mx.inputs[0].default_value=warp
        l.new(tc.outputs['Object'],mx.inputs[6]); l.new(w.outputs[1],mx.inputs[7])
        v=n.new('ShaderNodeTexVoronoi'); v.feature='DISTANCE_TO_EDGE'; v.inputs['Scale'].default_value=scale; l.new(mx.outputs[2],v.inputs['Vector'])
        return ramp(v.outputs[0],[(0,(1,1,1)),(width,(0,0,0))])
    fine=veins(11,.022,.12); big=veins(6.5,.022,.11)
    mv=n.new('ShaderNodeMix'); mv.data_type='RGBA'; l.new(fine.outputs[0],mv.inputs[0]); l.new(base.outputs[0],mv.inputs[6]); mv.inputs[7].default_value=(*vein,1)
    l.new(mv.outputs[2],b.inputs['Base Color']); b.inputs['Roughness'].default_value=rough
    b.inputs['Subsurface Weight'].default_value=.12; b.inputs['Subsurface Radius'].default_value=(.02,.015,.01); b.inputs['Coat Weight'].default_value=.25; b.inputs['Coat Roughness'].default_value=.2
    im=n.new('ShaderNodeTexImage'); im.image=bpy.data.images.load(nor); im.image.colorspace_settings.name='Non-Color'
    nm=n.new('ShaderNodeNormalMap'); nm.inputs[0].default_value=1.1; l.new(im.outputs[0],nm.inputs[1])
    bp=n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.35; bp.inputs['Distance'].default_value=.004; bp.invert=True; l.new(big.outputs[0],bp.inputs['Height']); l.new(nm.outputs[0],bp.inputs['Normal']); l.new(bp.outputs[0],b.inputs['Normal'])
    g=n.new('ShaderNodeBsdfPrincipled'); g.inputs['Base Color'].default_value=(*gold,1); g.inputs['Metallic'].default_value=1; g.inputs['Roughness'].default_value=.28; l.new(nm.outputs[0],g.inputs['Normal'])
    ms=n.new('ShaderNodeMixShader'); l.new(big.outputs[0],ms.inputs[0]); l.new(b.outputs[0],ms.inputs[1]); l.new(g.outputs[0],ms.inputs[2]); l.new(ms.outputs[0],n['Material Output'].inputs[0]); return m
G=(.83,.58,.24)
green=marble('green',(.004,.022,.015),(.018,.07,.047),(.20,.28,.2),G,.24)
ivory=marble('ivory',(.62,.52,.39),(.82,.75,.63),(.42,.31,.19),G,.32)
d=src.dimensions; s=1/d.z; ang=float(args[4]) if len(args)>4 else 90
sub=src.modifiers.new('s','SUBSURF'); sub.levels=sub.render_levels=1
bpy.ops.object.select_all(action='DESELECT'); src.select_set(True); bpy.context.view_layer.objects.active=src
bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
b2=src.copy(); b2.data=src.data.copy(); sc.collection.objects.link(b2)
gap=float(args[5]) if len(args)>5 else .36
for o,sg,mt in((src,-1,green),(b2,1,ivory)):
    o.data.materials.clear(); o.data.materials.append(mt); o.scale=(s,s,s)
    o.rotation_mode='XYZ'; o.rotation_euler=(0,0,math.radians(ang*-sg)); o.location=(sg*gap,0,0)
gm=bpy.data.materials.new('gold'); gm.use_nodes=True; p=gm.node_tree.nodes['Principled BSDF']; p.inputs['Base Color'].default_value=(.8,.56,.25,1);p.inputs['Metallic'].default_value=1;p.inputs['Roughness'].default_value=.25
cam=bpy.data.cameras.new('c'); co=bpy.data.objects.new('c',cam); sc.collection.objects.link(co); sc.camera=co; cam.lens=85
co.location=(0,-4.2,float(args[6]) if len(args)>6 else .6); co.rotation_euler=(math.radians(90),0,0)
def area(loc,size,e,col,tgt=(0,0,.65)):
    L=bpy.data.lights.new('a','AREA'); L.size=size;L.energy=e;L.color=col; o=bpy.data.objects.new('a',L); o.location=loc; o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); sc.collection.objects.link(o)
area((0,-1.2,3),1.1,75,(.80,.93,1)); area((-2.6,.9,1.4),.8,85,(.55,.85,.95)); area((2.6,.9,1.4),.8,60,(.7,.9,1)); area((0,-3.2,.1),1.4,9,(1,.75,.5)); area((-1.8,-2.4,1.3),.9,30,(.85,.95,1),(-.35,0,.7))
w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.03,.06,.07,1)
sc.render.engine='CYCLES'; pr=bpy.context.preferences.addons['cycles'].preferences
try:
    pr.compute_device_type='OPTIX'; pr.get_devices(); [setattr(x,'use',True) for x in pr.devices]; sc.cycles.device='GPU'
except Exception as e: print(e)
sc.cycles.samples=SPP; sc.cycles.use_denoising=True; sc.render.film_transparent=True
sc.render.resolution_x,sc.render.resolution_y=W,H; sc.render.image_settings.file_format='PNG'; sc.render.image_settings.color_mode='RGBA'
sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'; sc.view_settings.exposure=.35
sc.render.filepath=out; bpy.ops.render.render(write_still=True)
