"""Blender 5 studio primitives for Tim.'s miniature teaching instruments."""
import math
import bpy
from mathutils import Vector

pi = math.pi
tau = math.tau

def colour(hexcode):
    rgb = [int(hexcode[i:i+2],16)/255 for i in (0,2,4)]
    return tuple(c/12.92 if c<.04045 else ((c+.055)/1.055)**2.4 for c in rgb)+(1,)

def mat(name, hexcode, metal=0, rough=.36):
    m=bpy.data.materials.new(name)
    m.diffuse_color=colour(hexcode)
    m.use_nodes=True
    shader=m.node_tree.nodes['Principled BSDF']
    shader.inputs['Base Color'].default_value=m.diffuse_color
    shader.inputs['Metallic'].default_value=metal
    shader.inputs['Roughness'].default_value=rough
    return m

def rig(name,loc=(0,0,0),parent=None):
    o=bpy.data.objects.new(name,None)
    bpy.context.collection.objects.link(o)
    o.parent=parent
    o.location=loc
    return o

def finish(o,name,m,parent=None,bevel=0,smooth=False):
    o.name=name
    o.parent=parent
    o.data.materials.append(m)
    if smooth:
        for f in o.data.polygons: f.use_smooth=True
    if bevel:
        mod=o.modifiers.new('Machined edges','BEVEL')
        mod.width=bevel
        mod.segments=3
        o.modifiers.new('Face normals','WEIGHTED_NORMAL')
    return o

def box(name,loc,dims,m,bevel=.045,parent=None):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc)
    o=bpy.context.object
    for v in o.data.vertices:
        for i in range(3): v.co[i]*=dims[i]
    return finish(o,name,m,parent,bevel)

def ball(name,loc,r,m,parent=None,scale=(1,1,1)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=40,ring_count=24,radius=r,location=loc)
    o=bpy.context.object
    o.scale=scale
    return finish(o,name,m,parent,smooth=True)

def rod(name,a,b,r,m,parent=None,ends=.01):
    direction=Vector(b)-Vector(a)
    bpy.ops.mesh.primitive_cylinder_add(vertices=40,radius=r,depth=direction.length,location=(Vector(a)+Vector(b))*.5)
    o=bpy.context.object
    o.rotation_euler=direction.to_track_quat('Z','Y').to_euler()
    return finish(o,name,m,parent,ends,True)

def wire(name,pts,r,m,parent=None,closed=False):
    c=bpy.data.curves.new(name,'CURVE'); c.dimensions='3D'
    c.bevel_depth=r; c.bevel_resolution=3; c.use_fill_caps=True
    spline=c.splines.new('POLY'); spline.points.add(len(pts)-1)
    for p,xyz in zip(spline.points,pts): p.co=(*xyz,1)
    spline.use_cyclic_u=closed
    o=bpy.data.objects.new(name,c); bpy.context.collection.objects.link(o)
    o.parent=parent; c.materials.append(m)
    return o

def extrude(name,outline,thickness,m,parent=None,bevel=.025):
    n=len(outline)
    verts=[(x,y,z) for z in (0,thickness) for x,y in outline]
    faces=[tuple(reversed(range(n))),tuple(range(n,2*n))]
    faces += [(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)]
    mesh=bpy.data.meshes.new(name); mesh.from_pydata(verts,[],faces); mesh.update()
    o=bpy.data.objects.new(name,mesh); bpy.context.collection.objects.link(o)
    return finish(o,name,m,parent,bevel)

def text3(name,txt,loc,size,m,parent=None,face=False):
    c=bpy.data.curves.new(name,'FONT'); c.body=txt; c.size=size
    c.align_x='CENTER'; c.align_y='CENTER'; c.extrude=.003; c.bevel_depth=.001
    o=bpy.data.objects.new(name,c); bpy.context.collection.objects.link(o)
    o.parent=parent; o.location=loc
    if face: o.rotation_euler.x=pi/2
    c.materials.append(m)
    return o

def ease(t): 
    t=max(0,min(1,t))
    return t*t*(3-2*t)

def interval(t,a,b): return ease((t-a)/(b-a))

def lighting(scene):
    scene.render.engine='CYCLES'
    scene.cycles.samples=8
    scene.cycles.use_denoising=True
    scene.cycles.max_bounces=3
    prefs=bpy.context.preferences.addons['cycles'].preferences
    try:
        prefs.compute_device_type='METAL'
        prefs.refresh_devices()
        if any(d.type=='METAL' for d in prefs.devices):
            for d in prefs.devices: d.use=d.type=='METAL'
            scene.cycles.device='GPU'
    except TypeError:
        pass
    scene.render.resolution_x,scene.render.resolution_y=480,400
    scene.render.resolution_percentage=100
    scene.render.image_settings.color_mode='RGB'
    scene.render.use_persistent_data=True
    scene.view_settings.view_transform='AgX'
    world=bpy.data.worlds.new('Softbox reflections')
    world.use_nodes=True
    world.node_tree.nodes['Background'].inputs[0].default_value=(.62,.73,.9,1)
    world.node_tree.nodes['Background'].inputs[1].default_value=.26
    scene.world=world
    def softbox(name,loc,power,size,rgb):
        data=bpy.data.lights.new(name,'AREA'); data.energy=power; data.shape='DISK'; data.size=size; data.color=rgb
        o=bpy.data.objects.new(name,data); scene.collection.objects.link(o); o.location=loc
        o.rotation_euler=(Vector((0,0,.65))-o.location).to_track_quat('-Z','Y').to_euler()
    softbox('Silk key',(-3,-4,6),410,4,(1,.89,.75))
    softbox('Cool fill',(4,-1,4),180,4,(.70,.84,1))
    softbox('Edge light',(1,4,5),490,3,(1,.88,.71))
    bpy.ops.mesh.primitive_plane_add(size=200)
    bpy.context.object.data.materials.append(mat('Cyclorama','273746',0,.76))

def camera(target=(0,0,.9),scale=5,eye=(2,-8,4.5)):
    bpy.ops.object.camera_add(location=Vector(target)+Vector(eye))
    o=bpy.context.object; bpy.context.scene.camera=o
    o.data.type='ORTHO'; o.data.ortho_scale=scale
    o.rotation_euler=(-Vector(eye)).to_track_quat('-Z','Y').to_euler()
    return o
