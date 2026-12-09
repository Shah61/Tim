"""
Tim. clay toolkit for Blender 5.x (run headless: blender -b -P <script>).

Everything in Tim's world is plasticine: soft subsurface, a slightly lumpy
surface, fingerprints and tool marks, and the tiny frame-to-frame "boil" you
get when an animator re-touches clay between exposures. Motion is rendered on
ones (24 fps) so it stays smooth; the boil changes on twos, like real
stop-motion.

This module builds materials, primitives, lights and the render loop. Scenes
(character, home diorama, tree...) import it.
"""
import bpy, math, os, sys, random
from mathutils import Vector, Euler, Matrix

# ----------------------------------------------------------------- utils
def srgb(h, a=1.0):
    h = h.lstrip('#')
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    lin = [(x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4) for x in c]
    return (*lin, a)


def args():
    """Arguments after `--` on the blender command line, as a dict."""
    out = {}
    if '--' in sys.argv:
        a = sys.argv[sys.argv.index('--') + 1:]
        for i, k in enumerate(a):
            if k.startswith('--'):
                v = a[i + 1] if i + 1 < len(a) and not a[i + 1].startswith('--') else '1'
                out[k[2:]] = v
    return out


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    BOIL.clear()
    DISP.clear()


# ----------------------------------------------------------------- render setup
def setup_render(w, h, samples=48, transparent=True, fps=24, exposure=0.0, look='Punchy', view=None):
    reset()
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'
    prefs = bpy.context.preferences.addons['cycles'].preferences
    try:
        prefs.compute_device_type = 'METAL'
        prefs.refresh_devices()
        for d in prefs.devices:
            d.use = True
        sc.cycles.device = 'GPU'
    except Exception as e:  # CPU fallback
        print('GPU unavailable', e)
    sc.cycles.samples = samples
    sc.cycles.use_denoising = True
    try:
        sc.cycles.denoiser = 'OPENIMAGEDENOISE'
    except Exception:
        pass
    sc.cycles.max_bounces = 6
    sc.cycles.diffuse_bounces = 3
    sc.cycles.glossy_bounces = 3
    sc.cycles.transparent_max_bounces = 6
    sc.cycles.caustics_reflective = False
    sc.cycles.caustics_refractive = False
    sc.cycles.blur_glossy = 1.0
    sc.render.resolution_x, sc.render.resolution_y = w, h
    sc.render.resolution_percentage = 100
    sc.render.film_transparent = transparent
    sc.render.fps = fps
    sc.render.image_settings.file_format = 'PNG'
    sc.render.image_settings.color_mode = 'RGBA' if transparent else 'RGB'
    sc.render.image_settings.color_depth = '8'
    sc.render.use_persistent_data = True
    vs = sc.view_settings
    for vt in ((view,) if view else ()) + ('AgX', 'Filmic', 'Standard'):
        try:
            vs.view_transform = vt
            break
        except Exception:
            pass
    for lk in ('AgX - ' + look, look, 'AgX - Medium High Contrast', 'None'):
        try:
            vs.look = lk
            break
        except Exception:
            pass
    vs.exposure = exposure
    print('CM', vs.view_transform, vs.look)
    return sc


def world(color='#EFE6D8', strength=0.6, hdri=None, hdri_strength=0.5, rot=0.0):
    w = bpy.data.worlds.new('World')
    bpy.context.scene.world = w
    w.use_nodes = True
    N, L = w.node_tree.nodes, w.node_tree.links
    bg = N['Background']
    if hdri:
        base = bpy.utils.resource_path('LOCAL')
        path = os.path.join(base, 'datafiles', 'studiolights', 'world', hdri)
        env = N.new('ShaderNodeTexEnvironment')
        env.image = bpy.data.images.load(path)
        tc = N.new('ShaderNodeTexCoord')
        mp = N.new('ShaderNodeMapping')
        mp.inputs['Rotation'].default_value[2] = rot
        L.new(tc.outputs['Generated'], mp.inputs['Vector'])
        L.new(mp.outputs['Vector'], env.inputs['Vector'])
        # tint the HDRI toward the scene colour so reflections feel warm
        mix = N.new('ShaderNodeMix')
        mix.data_type = 'RGBA'
        mix.blend_type = 'MULTIPLY'
        mix.inputs['Factor'].default_value = 0.6
        L.new(env.outputs['Color'], mix.inputs['A'])
        mix.inputs['B'].default_value = srgb(color)
        L.new(mix.outputs['Result'], bg.inputs['Color'])
        bg.inputs['Strength'].default_value = hdri_strength
    else:
        bg.inputs['Color'].default_value = srgb(color)
        bg.inputs['Strength'].default_value = strength
    return w


def area(name, loc, target=(0, 0, 0.5), power=300, size=1.5, color='#FFFFFF', size_y=None, shadow=True):
    d = bpy.data.lights.new(name, 'AREA')
    d.energy = power
    if not shadow:
        for attr in ('use_shadow',):
            try:
                setattr(d, attr, False)
            except Exception:
                pass
        try:
            d.cycles.cast_shadow = False
        except Exception:
            pass
    d.color = srgb(color)[:3]
    if size_y:
        d.shape = 'RECTANGLE'
        d.size, d.size_y = size, size_y
    else:
        d.shape = 'DISK'
        d.size = size
    o = bpy.data.objects.new(name, d)
    bpy.context.collection.objects.link(o)
    o.location = loc
    aim(o, target)
    return o


def sun(name, rot_deg=(50, 0, 30), power=3.0, color='#FFF3DF', angle=8):
    d = bpy.data.lights.new(name, 'SUN')
    d.energy = power
    d.color = srgb(color)[:3]
    d.angle = math.radians(angle)
    o = bpy.data.objects.new(name, d)
    bpy.context.collection.objects.link(o)
    o.rotation_euler = [math.radians(a) for a in rot_deg]
    return o


def aim(o, target):
    v = Vector(target) - o.location
    o.rotation_euler = v.to_track_quat('-Z', 'Y').to_euler()


def camera(loc, target, lens=70, dof=None, fstop=4.0, shift=(0, 0)):
    d = bpy.data.cameras.new('Cam')
    d.lens = lens
    d.sensor_width = 36
    d.shift_x, d.shift_y = shift
    o = bpy.data.objects.new('Cam', d)
    bpy.context.collection.objects.link(o)
    o.location = loc
    aim(o, target)
    if dof:
        d.dof.use_dof = True
        d.dof.focus_distance = dof
        d.dof.aperture_fstop = fstop
    bpy.context.scene.camera = o
    return o


def shadow_catcher(size=8, z=0.0):
    bpy.ops.mesh.primitive_plane_add(size=size, location=(0, 0, z))
    o = bpy.context.active_object
    o.name = 'ShadowCatcher'
    o.is_shadow_catcher = True
    return o


# ----------------------------------------------------------------- clay material
BOIL = []   # value nodes driving the 4D noise "W" of every clay material
DISP = {}   # the shared displacement texture + its moving empty


def _n(nt, kind, **props):
    n = nt.nodes.new(kind)
    for k, v in props.items():
        setattr(n, k, v)
    return n


def clay(name, hexcol, rough=0.5, sss=0.14, bump=0.3, spec=0.42, var=0.08,
         prints=0.5, scale=1.0, gloss=False, sheen=0.22, emit=None, emit_strength=0.0):
    """Plasticine. `scale` sizes the surface detail (fingerprints) to the object."""
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    N, L = nt.nodes, nt.links
    p = N['Principled BSDF']
    tc = _n(nt, 'ShaderNodeTexCoord')
    boil = _n(nt, 'ShaderNodeValue')
    boil.outputs[0].default_value = 0.0
    BOIL.append(boil)

    def noise(sc, detail=3, rough_=0.55, dist=0.0):
        nz = _n(nt, 'ShaderNodeTexNoise', noise_dimensions='4D')
        nz.inputs['Scale'].default_value = sc / scale
        nz.inputs['Detail'].default_value = detail
        nz.inputs['Roughness'].default_value = rough_
        nz.inputs['Distortion'].default_value = dist
        L.new(tc.outputs['Object'], nz.inputs['Vector'])
        L.new(boil.outputs[0], nz.inputs['W'])
        return nz

    # ---- colour: hand-mixed plasticine is never perfectly even
    base = srgb(hexcol)
    big = noise(2.2, 2)
    mix = _n(nt, 'ShaderNodeMix', data_type='RGBA')
    L.new(big.outputs['Fac'], mix.inputs['Factor'])
    mix.inputs['A'].default_value = tuple(max(0, c * (1 - var)) for c in base[:3]) + (1,)
    mix.inputs['B'].default_value = tuple(min(1, c * (1 + var)) for c in base[:3]) + (1,)
    L.new(mix.outputs['Result'], p.inputs['Base Color'])

    # ---- surface: soft lumps + thumb dents + fingerprints, boiling on twos
    fine = noise(15, 2, 0.5)
    vor = _n(nt, 'ShaderNodeTexVoronoi', voronoi_dimensions='4D', feature='SMOOTH_F1')
    vor.inputs['Scale'].default_value = 5.5 / scale
    vor.inputs['Smoothness'].default_value = 1.0
    L.new(tc.outputs['Object'], vor.inputs['Vector'])
    L.new(boil.outputs[0], vor.inputs['W'])
    h = _n(nt, 'ShaderNodeMath', operation='MULTIPLY_ADD')
    L.new(fine.outputs['Fac'], h.inputs[0])
    h.inputs[1].default_value = 0.22
    vm = _n(nt, 'ShaderNodeMath', operation='MULTIPLY')
    L.new(vor.outputs['Distance'], vm.inputs[0])
    vm.inputs[1].default_value = 1.0
    L.new(vm.outputs[0], h.inputs[2])
    height = h
    if prints > 0:
        # fingerprints: distorted rings, only in patches
        warp = noise(9, 2)
        wave = _n(nt, 'ShaderNodeTexWave', wave_type='RINGS')
        wave.inputs['Scale'].default_value = 18 / scale
        wave.inputs['Distortion'].default_value = 7.0
        wave.inputs['Detail'].default_value = 1.5
        vadd = _n(nt, 'ShaderNodeVectorMath', operation='ADD')
        L.new(tc.outputs['Object'], vadd.inputs[0])
        L.new(warp.outputs['Color'], vadd.inputs[1])
        L.new(vadd.outputs['Vector'], wave.inputs['Vector'])
        mask = noise(3.0, 1)
        mr = _n(nt, 'ShaderNodeMapRange')
        mr.inputs['From Min'].default_value = 0.47
        mr.inputs['From Max'].default_value = 0.6
        L.new(mask.outputs['Fac'], mr.inputs['Value'])
        pm = _n(nt, 'ShaderNodeMath', operation='MULTIPLY')
        L.new(wave.outputs['Fac'], pm.inputs[0])
        L.new(mr.outputs['Result'], pm.inputs[1])
        pa = _n(nt, 'ShaderNodeMath', operation='MULTIPLY_ADD')
        L.new(pm.outputs[0], pa.inputs[0])
        pa.inputs[1].default_value = prints
        L.new(height.outputs[0], pa.inputs[2])
        height = pa
    bmp = _n(nt, 'ShaderNodeBump')
    bmp.inputs['Strength'].default_value = bump
    bmp.inputs['Distance'].default_value = 0.02 * scale
    L.new(height.outputs[0], bmp.inputs['Height'])
    L.new(bmp.outputs['Normal'], p.inputs['Normal'])

    # ---- roughness wobbles a little: fingers leave a faint sheen
    rr = _n(nt, 'ShaderNodeMapRange')
    rr.inputs['To Min'].default_value = rough - 0.08
    rr.inputs['To Max'].default_value = rough + 0.08
    L.new(fine.outputs['Fac'], rr.inputs['Value'])
    L.new(rr.outputs['Result'], p.inputs['Roughness'])

    p.inputs['Subsurface Weight'].default_value = sss
    p.inputs['Subsurface Radius'].default_value = (1.0, 0.5, 0.3)
    p.inputs['Subsurface Scale'].default_value = 0.025 * scale
    p.inputs['Specular IOR Level'].default_value = spec
    p.inputs['Sheen Weight'].default_value = sheen
    p.inputs['Sheen Roughness'].default_value = 0.6
    if gloss:
        L.remove(rr.outputs['Result'].links[0])
        p.inputs['Roughness'].default_value = 0.16
        p.inputs['Coat Weight'].default_value = 0.7
        p.inputs['Coat Roughness'].default_value = 0.08
        p.inputs['Specular IOR Level'].default_value = 0.6
        bmp.inputs['Strength'].default_value = bump * 0.35
    if emit:
        p.inputs['Emission Color'].default_value = srgb(emit)
        p.inputs['Emission Strength'].default_value = emit_strength
    return m


def boil_texture():
    """Two lumpy textures: a fixed one (the shape the hands left) and a boiling one
    whose empty jumps every two frames, re-touching every surface a hair."""
    if DISP:
        return DISP
    for key, sc in (('static', 0.28), ('boil', 0.16)):
        tex = bpy.data.textures.new('ClayLumps_' + key, 'CLOUDS')
        tex.noise_scale = sc
        tex.noise_depth = 2
        e = bpy.data.objects.new('LumpEmpty_' + key, None)
        bpy.context.collection.objects.link(e)
        e.location = (3.1, -1.7, 2.3) if key == 'static' else (0, 0, 0)
        DISP[key] = (tex, e)
    DISP['empty'] = DISP['boil'][1]
    return DISP


# ----------------------------------------------------------------- primitives
def pivot(name, loc, parent=None):
    e = bpy.data.objects.new(name, None)
    bpy.context.collection.objects.link(e)
    e.location = loc
    e.empty_display_size = 0.05
    if parent:
        bpy.context.view_layer.update()
        e.parent = parent
        e.matrix_parent_inverse = parent.matrix_world.inverted()
    return e


def parent_keep(o, parent):
    bpy.context.view_layer.update()
    o.parent = parent
    o.matrix_parent_inverse = parent.matrix_world.inverted()


def _finish(o, mat, parent, subd, lumps):
    for poly in o.data.polygons:
        poly.use_smooth = True
    if subd:
        m = o.modifiers.new('Subd', 'SUBSURF')
        m.levels = m.render_levels = subd
    if lumps:
        D = boil_texture()
        for key, k in (('static', 1.0), ('boil', 0.3)):
            tex, e = D[key]
            d = o.modifiers.new('Lumps_' + key, 'DISPLACE')
            d.texture = tex
            d.texture_coords = 'OBJECT'
            d.texture_coords_object = e
            d.strength = lumps * k
            d.mid_level = 0.5
    if mat:
        o.data.materials.append(mat)
    if parent:
        parent_keep(o, parent)
    return o


def blob(name, loc, scale, mat, parent=None, rot=(0, 0, 0), segs=40, subd=1, lumps=0.012):
    """A ball of clay squeezed into an ellipsoid."""
    bpy.ops.mesh.primitive_uv_sphere_add(segments=segs, ring_count=max(8, segs // 2), radius=1, location=loc)
    o = bpy.context.active_object
    o.name = name
    o.scale = scale
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    o.rotation_euler = [math.radians(a) for a in rot]
    return _finish(o, mat, parent, subd, lumps)


def rope(name, pts, radius, mat, parent=None, taper=None, res=12, lumps=0.006, caps=True):
    """A rolled clay sausage along points (bezier, auto handles)."""
    cu = bpy.data.curves.new(name, 'CURVE')
    cu.dimensions = '3D'
    cu.bevel_depth = radius
    cu.bevel_resolution = 6
    cu.resolution_u = res
    cu.use_fill_caps = caps
    sp = cu.splines.new('BEZIER')
    sp.bezier_points.add(len(pts) - 1)
    for bp, p in zip(sp.bezier_points, pts):
        bp.co = p
        bp.handle_left_type = bp.handle_right_type = 'AUTO'
        if taper is not None:
            bp.radius = taper.pop(0) if isinstance(taper, list) else 1
    o = bpy.data.objects.new(name, cu)
    bpy.context.collection.objects.link(o)
    o.data.materials.append(mat)
    # convert to mesh so it can take the same lumps as everything else
    for x in bpy.context.selected_objects:
        x.select_set(False)
    bpy.context.view_layer.objects.active = o
    o.select_set(True)
    bpy.ops.object.convert(target='MESH')
    o = bpy.context.active_object
    o.select_set(False)
    return _finish(o, None, parent, 0, lumps)


def box(name, loc, size, mat, parent=None, rot=(0, 0, 0), bevel=0.04, lumps=0.006):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc)
    o = bpy.context.active_object
    o.name = name
    o.scale = size
    o.rotation_euler = [math.radians(a) for a in rot]
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    b = o.modifiers.new('Bevel', 'BEVEL')
    b.width = bevel
    b.segments = 4
    b.limit_method = 'NONE'
    s = o.modifiers.new('Subd', 'SUBSURF')
    s.levels = s.render_levels = 2
    return _finish(o, mat, parent, 0, lumps)


def cylinder(name, loc, radius, depth, mat, parent=None, rot=(0, 0, 0), verts=32, bevel=0.02, lumps=0.006):
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=radius, depth=depth, location=loc)
    o = bpy.context.active_object
    o.name = name
    o.rotation_euler = [math.radians(a) for a in rot]
    b = o.modifiers.new('Bevel', 'BEVEL')
    b.width = bevel
    b.segments = 3
    s = o.modifiers.new('Subd', 'SUBSURF')
    s.levels = s.render_levels = 1
    return _finish(o, mat, parent, 0, lumps)


# ----------------------------------------------------------------- the stop-motion loop
def set_boil(frame, jitter_objs=(), amount=0.0025, seed=7):
    """Re-touch the clay: changes on twos (every 2nd frame), like real stop-motion."""
    step = frame // 2
    for b in BOIL:
        b.outputs[0].default_value = step * 0.618
    if DISP:
        rnd = random.Random(step * 31 + seed)
        DISP['empty'].location = (rnd.uniform(-9, 9), rnd.uniform(-9, 9), rnd.uniform(-9, 9))
    rnd = random.Random(step * 17 + seed)
    for o, base in jitter_objs:
        o.location = base + Vector((rnd.uniform(-1, 1), rnd.uniform(-1, 1), rnd.uniform(-1, 1))) * amount


def render_frames(pose, frames, out_dir, prefix='', on_frame=None):
    """Pose and render each frame. `pose(f)` sets every transform for frame f."""
    os.makedirs(out_dir, exist_ok=True)
    sc = bpy.context.scene
    for i, f in enumerate(frames):
        sc.frame_set(f)
        set_boil(f)
        pose(f)
        if on_frame:
            on_frame(f)
        sc.render.filepath = os.path.join(out_dir, f'{prefix}{i:04d}.png')
        bpy.ops.render.render(write_still=True)
        print(f'FRAME {i + 1}/{len(frames)}', flush=True)


# ----------------------------------------------------------------- animation helpers
def clamp(x, a=0.0, b=1.0):
    return max(a, min(b, x))


def lerp(a, b, t):
    return a + (b - a) * t


def smooth(t):
    t = clamp(t)
    return t * t * (3 - 2 * t)


def ease_out(t, p=3):
    t = clamp(t)
    return 1 - (1 - t) ** p


def ease_in(t, p=3):
    t = clamp(t)
    return t ** p


def spring(t, freq=2.2, decay=4.5):
    """0 → 1 with a natural overshoot and settle (t in seconds-ish units, 0..1+)."""
    if t <= 0:
        return 0.0
    return 1 - math.exp(-decay * t) * math.cos(freq * 2 * math.pi * t)


def window(f, a, b):
    """0..1 progress of frame f through [a, b]."""
    return clamp((f - a) / max(1e-6, (b - a)))


def loop_sin(f, period, phase=0.0):
    return math.sin(2 * math.pi * (f / period + phase))
