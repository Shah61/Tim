"""Original day/night teaching globe. Blender 5, Cycles.
blender -b -P art/globe/render.py -- --output art/build/earth
Specify --draft to render six evenly spaced lighting proofs.
"""
import argparse
import math
import sys
from pathlib import Path
import bpy
from mathutils import Vector

args = argparse.ArgumentParser()
args.add_argument('--output', type=Path, required=True)
args.add_argument('--draft', action='store_true')
args.add_argument('--save-scene', type=Path, help='Save the editable animated .blend without rendering frames.')
args.add_argument('--start', type=int, default=0)
args.add_argument('--end', type=int, default=191)
config = args.parse_args(sys.argv[sys.argv.index('--') + 1:])
config.output.mkdir(exist_ok=True, parents=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.engine = 'CYCLES'
scene.cycles.samples = 5 if config.draft else 16
scene.cycles.use_denoising = True
scene.cycles.max_bounces = 4
device = bpy.context.preferences.addons['cycles'].preferences
try:
    device.compute_device_type = 'METAL'
    device.refresh_devices()
    if any(d.type == 'METAL' for d in device.devices):
        for d in device.devices:
            d.use = d.type == 'METAL'
        scene.cycles.device = 'GPU'
except TypeError:
    pass
scene.render.resolution_x,scene.render.resolution_y = 768,736
scene.render.resolution_percentage = 65 if config.draft else 100
scene.render.image_settings.color_mode = 'RGB'
scene.render.use_persistent_data = True
scene.view_settings.view_transform = 'AgX'
scene.world = bpy.data.worlds.new('Night studio')
scene.world.use_nodes = True
scene.world.node_tree.nodes['Background'].inputs[0].default_value = (.48,.59,.8,1)
scene.world.node_tree.nodes['Background'].inputs[1].default_value = .13

def rgba(code):
    c = [int(code[i:i+2],16)/255 for i in (0,2,4)]
    return tuple(v/12.92 if v<.04045 else ((v+.055)/1.055)**2.4 for v in c)+(1,)

def material(name, code, roughness, metallic=0):
    m = bpy.data.materials.new(name)
    m.diffuse_color = rgba(code)
    m.use_nodes = True
    p = m.node_tree.nodes['Principled BSDF']
    p.inputs['Base Color'].default_value = rgba(code)
    p.inputs['Roughness'].default_value = roughness
    p.inputs['Metallic'].default_value = metallic
    return m

brass = material('Brushed champagne brass','D6B884',.29,.74)
bronze = material('Oxidised brass','8F6849',.33,.66)
enamel = material('Midnight enamel','152C43',.3,.25)
stage = material('Indigo museum plinth','1C2C48',.68)
paper = material('Engraved division','EDDEB8',.42,.26)
pin = material('Kuala Lumpur vermilion enamel','FF4D27',.28)
pin_shader=pin.node_tree.nodes['Principled BSDF']
pin_shader.inputs['Emission Color'].default_value=rgba('FF642B')
pin_shader.inputs['Emission Strength'].default_value=.75

def mesh(name, vertices, faces, mat):
    m=bpy.data.meshes.new(name)
    m.from_pydata(vertices, [], faces)
    m.update()
    o=bpy.data.objects.new(name,m)
    scene.collection.objects.link(o)
    o.data.materials.append(mat)
    return o

def lathe(name,profile,mat):
    n=120
    verts=[(r*math.cos(j*math.tau/n),r*math.sin(j*math.tau/n),z) for r,z in profile for j in range(n)]
    faces=[(i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j) for i in range(len(profile)-1) for j in range(n)]
    o=mesh(name,verts,faces,mat)
    for f in o.data.polygons:
        f.use_smooth=True
    return o

def sphere(name,radius,mat,location=(0,0,0)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=128,ring_count=80,radius=radius,location=location)
    o=bpy.context.object
    o.name=name
    o.data.materials.append(mat)
    for face in o.data.polygons:
        face.use_smooth=True
    return o

def polyline(name,points,mat,radius):
    c=bpy.data.curves.new(name,'CURVE')
    c.dimensions='3D'
    c.bevel_depth=radius
    c.bevel_resolution=3
    spline=c.splines.new('POLY')
    spline.points.add(len(points)-1)
    for p,v in zip(spline.points,points):
        p.co=(*v,1)
    o=bpy.data.objects.new(name,c)
    scene.collection.objects.link(o)
    o.data.materials.append(mat)
    return o

# Two turned feet, a knurled brass collar, then a short shaft and meridian.
lathe('Lacquered foot',[(0,.015),(.81,.015),(.87,.045),(.87,.105),(.82,.139),(.77,.149),(0,.149)],enamel)
lathe('Brass footing',[(.867,.061),(.88,.067),(.88,.081),(.867,.086)],brass)
lathe('Stepped bearing',[(0,.15),(.55,.15),(.54,.174),(.46,.186),(.41,.201),(.28,.206),(.24,.222),(.17,.244),(.145,.35),(.13,.395),(0,.396)],bronze)
lathe('Enamel collar',[(.174,.234),(.174,.259),(.15,.271)],enamel)
center=Vector((0,0,1.64))
tilt=math.radians(23.4)
axis=bpy.data.objects.new("Polar axis",None)
scene.collection.objects.link(axis)
axis.location=center
axis.rotation_euler.y=tilt
rotor=bpy.data.objects.new("Eastward rotation",None)
scene.collection.objects.link(rotor)
rotor.parent=axis
# A slim, solid meridian in the XZ plane, with an engraved angular scale.
v=[]
for j in range(181):
    a=math.tau*j/180
    for radius,y in ((1.236,-.038),(1.275,-.038),(1.275,.038),(1.236,.038)):
        v.append((radius*math.sin(a),y,radius*math.cos(a)))
ring=mesh('Latitude meridian',v,[(4*j+k,4*j+(k+1)%4,4*(j+1)+(k+1)%4,4*(j+1)+k) for j in range(180) for k in range(4)],brass)
ring.parent=axis
bev=ring.modifiers.new('Rounded metal edges','BEVEL')
bev.width=.008
bev.segments=3
for deg in range(0,360,5):
    a=math.radians(deg)
    mark=polyline('Latitude index',[(r*math.sin(a),-.043,r*math.cos(a)) for r in (1.240,1.272 if deg%15==0 else 1.253)],enamel,.003)
    mark.parent=axis
for sign in (-1,1):
    bearing=lathe('Axle socket',[(0,1.135),(.063,1.135),(.064,1.187),(.045,1.195),(.045,1.281),(.053,1.292),(.049,1.306),(0,1.310)],brass)
    bearing.parent=axis
    bearing.rotation_euler.x=0 if sign==1 else math.pi
    cap=sphere('Pole jewel',.04,enamel)
    cap.parent=axis
    cap.location.z=sign*1.309
# Geographic texture with explicit lon/lat coordinates. UV seam lies in the Pacific.
land=material('Geographic enamel','FFFFFF',.52,.06)
nodes=land.node_tree.nodes
tex=nodes.new('ShaderNodeTexImage')
tex.image=bpy.data.images.load(str(Path(__file__).with_name('world.png')))
land.node_tree.links.new(tex.outputs['Color'],nodes['Principled BSDF'].inputs['Base Color'])
earth=sphere('Earth',1.15,land)
earth.parent=rotor
uv=earth.data.uv_layers.active.data
for face in earth.data.polygons:
    coords=[earth.data.vertices[earth.data.loops[i].vertex_index].co.normalized() for i in face.loop_indices]
    us=[math.atan2(p.y,p.x)/math.tau+.5 for p in coords]
    if max(us)-min(us)>.5:
        us=[u+1 if u<.5 else u for u in us]
    for i,u,p in zip(face.loop_indices,us,coords):
        uv[i].uv=(u,math.asin(max(-1,min(1,p.z)))/math.pi+.5)

latitude,longitude=map(math.radians,(3.139,101.687))
normal=Vector((math.cos(latitude)*math.cos(longitude),math.cos(latitude)*math.sin(longitude),math.sin(latitude)))
# A lacquer pin with an ivory bezel locates Kuala Lumpur.
bezel=sphere('Malaysia marker bezel',.049,paper)
bezel.parent=rotor
bezel.location=normal*1.147
marker=sphere('Kuala Lumpur',.038,pin)
marker.parent=rotor
marker.location=normal*1.171

bpy.ops.mesh.primitive_plane_add(size=200)
bpy.context.object.data.materials.append(stage)

def area(name,pos,energy,size,color):
    light=bpy.data.lights.new(name,'AREA')
    light.shape='DISK'
    light.energy,light.size,light.color=energy,size,rgba(color)[:3]
    o=bpy.data.objects.new(name,light)
    scene.collection.objects.link(o)
    o.location=pos
    o.rotation_euler=(center-o.location).to_track_quat('-Z','Y').to_euler()

# Equinox geometry: the Sun is perpendicular to the tilted spin axis.
# Define its direction in the coordinates of the stationary polar bearing.
sunlon=math.radians(-160)
direction=axis.rotation_euler.to_matrix() @ Vector((math.cos(sunlon),math.sin(sunlon),0))
sun=bpy.data.lights.new('Sunlight','SUN')
sun.energy=4.6
sun.angle=math.radians(1.7)
sun.color=rgba('FFF0CC')[:3]
source=bpy.data.objects.new('Sunlight',sun)
scene.collection.objects.link(source)
source.rotation_euler=(-direction).to_track_quat('-Z','Y').to_euler()
area('Edge reflection', (2.3,3.8,4.6),48,2.8,'9EB9E0')
area('Broad camera fill', (-2,-6,4),48,5,'CFDFF7')
bpy.ops.object.camera_add(location=(.6,-8.3,3.55))
cam=bpy.context.object
cam.rotation_euler=(Vector((0,0,1.47))-cam.location).to_track_quat('-Z','Y').to_euler()
cam.data.type='ORTHO'
cam.data.ortho_scale=3.57
scene.camera=cam
scene.frame_start,scene.frame_end=1,192
scene.render.fps=20
# The duplicate end pose is just beyond the playback range, so the loop has no hold.
start_angle=sunlon+math.pi/4-longitude
for frame,angle in ((1,start_angle),(193,start_angle+math.tau)):
    rotor.rotation_euler.z=angle
    rotor.keyframe_insert(data_path='rotation_euler',index=2,frame=frame)
action=rotor.animation_data.action
spin_curve=action.layers[0].strips[0].channelbags[0].fcurves[0]
for key in spin_curve.keyframe_points:
    key.interpolation='LINEAR'
spin_curve.update()
scene.frame_set(49)
assert abs(rotor.rotation_euler.z-start_angle-math.pi/2)<.00001
scene.frame_set(1)
if config.save_scene:
    tex.image.pack()
    for screen in bpy.data.screens:
        for area in screen.areas:
            if area.type=='VIEW_3D':
                space=area.spaces.active
                space.region_3d.view_perspective='CAMERA'
                space.shading.color_type='TEXTURE'
                space.overlay.show_overlays=False
    scene.render.filepath='//frames/'
    bpy.ops.wm.save_as_mainfile(filepath=str(config.save_scene.resolve()),compress=True)
    sys.exit(0)
frames = range(config.start,config.end+1,32 if config.draft else 1)
for f in frames:
    scene.frame_set(f+1)
    scene.render.filepath=str(config.output/f'{f:04}.png')
    bpy.ops.render.render(write_still=True)
