"""
Tim's kampung — the home screen diorama.

A tabletop stop-motion set: Tim on a grassy knoll flying a wau, his rumah
kampung on stilts, sawah terraces and misty bukit behind, clay clouds and a sun
hung on wires in front of a painted sky.

  --mode loop    48-frame seamless ambient loop (kite flutters, clouds bob,
                 a butterfly visits the bunga raya, Tim breathes and blinks)
  --mode scroll  24 frames: the camera cranes down to grass level while Tim
                 looks down at you (scrubbed by the home screen's scroll)

blender -b --factory-startup -P art/home.py -- --mode loop --out art/build/home/loop
"""
import bpy, math, os, sys, random
from mathutils import Vector

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import clay as C
import tim as T
from clay import blob, rope, box, cylinder, pivot, srgb, window, smooth, loop_sin, lerp, ease_out

R = math.radians
TIM_AT = Vector((1.35, 0.0, 0.16))
KITE = (2.45, 4.2, 3.3)


def sky_backdrop():
    """A painted paper sky on a curved sweep, like the backdrop of a stop-motion set."""
    m = bpy.data.materials.new('Sky')
    m.use_nodes = True
    nt = m.node_tree
    N, L = nt.nodes, nt.links
    for n in list(N):
        N.remove(n)
    out = N.new('ShaderNodeOutputMaterial')
    em = N.new('ShaderNodeEmission')
    tc = N.new('ShaderNodeTexCoord')
    sep = N.new('ShaderNodeSeparateXYZ')
    L.new(tc.outputs['Object'], sep.inputs['Vector'])
    ramp = N.new('ShaderNodeValToRGB')
    mr = N.new('ShaderNodeMapRange')
    mr.inputs['From Min'].default_value = -10.0
    mr.inputs['From Max'].default_value = 8.0
    L.new(sep.outputs['Z'], mr.inputs['Value'])
    L.new(mr.outputs['Result'], ramp.inputs['Fac'])
    cr = ramp.color_ramp
    cr.elements[0].position = 0.0
    cr.elements[0].color = srgb('#FFD9A8')
    cr.elements[1].position = 0.5
    cr.elements[1].color = srgb('#A8D8EE')
    e = cr.elements.new(1.0)
    e.color = srgb('#6FB6E0')
    # paper grain + soft brush strokes
    nz = N.new('ShaderNodeTexNoise')
    nz.inputs['Scale'].default_value = 0.35
    nz.inputs['Detail'].default_value = 6
    L.new(tc.outputs['Object'], nz.inputs['Vector'])
    mix = N.new('ShaderNodeMix')
    mix.data_type = 'RGBA'
    mix.blend_type = 'OVERLAY'
    mix.inputs['Factor'].default_value = 0.12
    L.new(ramp.outputs['Color'], mix.inputs['A'])
    L.new(nz.outputs['Color'], mix.inputs['B'])
    L.new(mix.outputs['Result'], em.inputs['Color'])
    em.inputs['Strength'].default_value = 1.0
    L.new(em.outputs['Emission'], out.inputs['Surface'])
    bpy.ops.mesh.primitive_plane_add(size=1, location=(0, 42, 18))
    o = bpy.context.active_object
    o.name = 'Sky'
    o.scale = (160, 80, 1)
    o.rotation_euler = (R(90), 0, 0)
    bpy.ops.object.transform_apply(scale=True, rotation=True)
    o.data.materials.append(m)
    return o


def cloud(name, loc, s=1.0, wire=True, mat=None):
    p = pivot(name, loc)
    puffs = [(0, 0, 0, 0.95), (-0.95, 0.05, -0.18, 0.7), (0.95, 0.0, -0.15, 0.75), (-0.4, 0.1, 0.42, 0.68), (0.45, 0.05, 0.36, 0.62), (1.6, 0.1, -0.32, 0.45), (-1.55, 0.1, -0.36, 0.42)]
    for i, (x, y, z, r) in enumerate(puffs):
        blob(f'{name}_p{i}', (loc[0] + x * s, loc[1] + y * s, loc[2] + z * s), (r * s, r * s * 0.8, r * s * 0.82), mat, p, lumps=0.05 * s)
    if wire:
        rope(f'{name}_wire', [(loc[0] + 0.1 * s, loc[1], loc[2] + 0.5 * s), (loc[0] + 0.1 * s, loc[1], loc[2] + 30)], 0.012, MAT['wire'], p, lumps=0, caps=False)
    return p


def grass_tuft(name, at, h=0.35, n=5, seed=1, mat=None, parent=None):
    rnd = random.Random(seed)
    p = pivot(name, at, parent)
    for i in range(n):
        a = rnd.uniform(0, 2 * math.pi)
        lean = rnd.uniform(0.1, 0.35)
        hh = h * rnd.uniform(0.6, 1.1)
        bx, by = at[0] + math.cos(a) * 0.04, at[1] + math.sin(a) * 0.04
        tx, ty = bx + math.cos(a) * lean * hh, by + math.sin(a) * lean * hh
        rope(f'{name}_{i}', [(bx, by, at[2] - 0.05), ((bx + tx) / 2, (by + ty) / 2, at[2] + hh * 0.55), (tx, ty, at[2] + hh)], 0.014, mat or MAT['grassBlade'], p, lumps=0.001)
    return p


def bunga_raya(name, at, s=1.0, face=(70, 0, 0), parent=None):
    p = pivot(name, at, parent)
    for i in range(5):
        a = i * 72
        cx, cz = math.cos(R(a)) * 0.13 * s, math.sin(R(a)) * 0.13 * s
        blob(f'{name}_pt{i}', (at[0] + cx, at[1], at[2] + cz), (0.12 * s, 0.03 * s, 0.075 * s), MAT['hib' if i % 2 else 'hib2'], p, rot=(0, -a, 0), lumps=0.004)
    blob(f'{name}_c', (at[0], at[1] - 0.03 * s, at[2]), (0.05 * s, 0.05 * s, 0.05 * s), MAT['hibC'], p, lumps=0.002)
    rope(f'{name}_st', [(at[0], at[1] - 0.03 * s, at[2]), (at[0] + 0.05 * s, at[1] - 0.15 * s, at[2] + 0.08 * s), (at[0] + 0.08 * s, at[1] - 0.24 * s, at[2] + 0.16 * s)], 0.012 * s, MAT['pollen'], p, lumps=0)
    p.rotation_euler = [R(x) for x in face]
    return p


def build():
    global MAT
    MAT = {
        'grass': C.clay('Grass', '#7DBF3F', sss=0.12, var=0.12),
        'grass2': C.clay('Grass2', '#5DA735', sss=0.12, var=0.12),
        'grassBlade': C.clay('Blade', '#5E9E3A', sss=0.2),
        'path': C.clay('Path', '#E8C98F', sss=0.1),
        'hill1': C.clay('Hill1', '#2E9468', sss=0.1, var=0.08),
        'hill2': C.clay('Hill2', '#5AAE8A', sss=0.1, var=0.06),
        'hill3': C.clay('Hill3', '#A7CFBE', sss=0.1, var=0.04),
        'paddy': C.clay('Paddy', '#B4DA45', sss=0.15),
        'paddyEdge': C.clay('PaddyEdge', '#8DB646', sss=0.1),
        'water': C.clay('Water', '#9ECFD8', gloss=True, prints=0),
        'wood': C.clay('Wood', '#A2643A', sss=0.08),
        'woodDark': C.clay('WoodDark', '#6E3E22', sss=0.05),
        'wall': C.clay('Wall', '#E9CFA4', sss=0.1),
        'roof': C.clay('Roof', '#8A4B2C', sss=0.08),
        'roofLight': C.clay('RoofLight', '#B0663A', sss=0.08),
        'window': C.clay('Window', '#3C2418', rough=0.6, prints=0),
        'trunk': C.clay('Trunk', '#9C7A55', sss=0.06),
        'frond': C.clay('Frond', '#4E9A45', sss=0.25),
        'coconut': C.clay('Coconut', '#6B4A2A', sss=0.05),
        'bush': C.clay('Bush', '#2F8A45', sss=0.15, var=0.12),
        'hib': C.clay('Hib', '#F2603F', sss=0.3),
        'hib2': C.clay('Hib2', '#FF7A55', sss=0.3),
        'hibC': C.clay('HibC', '#B8323A', sss=0.2),
        'pollen': C.clay('Pollen', '#FFB938', sss=0.2),
        'cloud': C.clay('Cloud', '#FFFDF7', sss=0.35, var=0.03, prints=0.25),
        'sun': C.clay('Sun', '#FFB02A', sss=0.2, emit='#FF9A10', emit_strength=1.6),
        'wire': C.clay('Wire', '#8E8A84', rough=0.4, prints=0),
        'kite': C.clay('Kite', '#F2603F', sss=0.2),
        'kite2': C.clay('Kite2', '#FFB938', sss=0.2),
        'kite3': C.clay('Kite3', '#1D8A69', sss=0.2),
        'string': C.clay('String', '#F7F1E6', rough=0.6, prints=0),
        'wing': C.clay('Wing', '#6D5CE8', sss=0.3),
        'wing2': C.clay('Wing2', '#FFB938', sss=0.3),
        'stone': C.clay('Stone', '#B9AFA2', sss=0.05),
    }
    S = {}
    # ---------------------------------------------------------- ground
    bpy.ops.mesh.primitive_plane_add(size=200, location=(0, 0, 0))
    g = bpy.context.active_object
    g.name = 'Ground'
    g.data.materials.append(MAT['grass2'])
    blob('knoll', (TIM_AT.x + 0.2, 0.3, -0.62), (2.6, 2.0, 0.8), MAT['grass'], lumps=0.05)
    blob('knoll2', (-1.9, 1.6, -0.95), (2.4, 1.6, 0.98), MAT['grass'], lumps=0.05)
    blob('bank', (5.5, 5.5, -1.2), (3.6, 2.8, 1.5), MAT['grass2'], lumps=0.06)
    # stepping stones from Tim's knoll back toward the house
    for i, (x, y) in enumerate([(2.0, 1.3), (2.6, 2.5), (3.3, 3.8), (3.9, 5.0)]):
        blob(f'stone{i}', (x, y, 0.05), (0.2, 0.15, 0.07), MAT['stone'], lumps=0.012)

    # ---------------------------------------------------------- rumah kampung on stilts
    hx, hy = 4.9, 7.6
    house = pivot('house', (hx, hy, 0))
    for i, (sx, sy) in enumerate([(-0.9, -0.55), (0.9, -0.55), (-0.9, 0.55), (0.9, 0.55), (0, -0.55)]):
        cylinder(f'stilt{i}', (hx + sx, hy + sy, 0.38), 0.07, 0.76, MAT['woodDark'], house, lumps=0.004)
    box('floor', (hx, hy, 0.8), (2.15, 1.45, 0.12), MAT['wood'], house, lumps=0.006)
    box('walls', (hx, hy, 1.35), (1.95, 1.25, 1.0), MAT['wall'], house, lumps=0.008)
    for i, x in enumerate((-0.5, 0.45)):
        box(f'win{i}', (hx + x, hy - 0.63, 1.38), (0.42, 0.06, 0.5), MAT['window'], house, lumps=0.003)
        box(f'shut{i}a', (hx + x - 0.27, hy - 0.66, 1.38), (0.12, 0.05, 0.52), MAT['wood'], house, lumps=0.003)
        box(f'shut{i}b', (hx + x + 0.27, hy - 0.66, 1.38), (0.12, 0.05, 0.52), MAT['wood'], house, lumps=0.003)
    # high, steep attap roof with crossed gable tips (the kampung silhouette)
    for side in (-1, 1):
        box(f'roof{side}', (hx, hy + side * 0.42, 2.3), (2.45, 1.05, 0.12), MAT['roof'], house, rot=(side * -48, 0, 0), lumps=0.012)
    rope('ridge', [(hx - 1.3, hy, 2.72), (hx, hy, 2.74), (hx + 1.3, hy, 2.72)], 0.07, MAT['roofLight'], house, lumps=0.004)
    for side in (-1, 1):
        rope(f'gable{side}a', [(hx + side * 1.26, hy - 0.2, 2.65), (hx + side * 1.32, hy + 0.12, 2.95)], 0.035, MAT['woodDark'], house, lumps=0)
        rope(f'gable{side}b', [(hx + side * 1.26, hy + 0.2, 2.65), (hx + side * 1.32, hy - 0.12, 2.95)], 0.035, MAT['woodDark'], house, lumps=0)
    for i in range(4):
        box(f'step{i}', (hx + 0.2, hy - 0.95 - i * 0.18, 0.7 - i * 0.18), (0.55, 0.2, 0.06), MAT['wood'], house, lumps=0.003)

    # ---------------------------------------------------------- coconut palm behind the house
    px, py = 6.3, 10.2
    rope('palmTrunk', [(px, py, 0), (px + 0.25, py, 1.6), (px + 0.85, py + 0.1, 3.1), (px + 1.6, py + 0.2, 4.2)], 0.13, MAT['trunk'], lumps=0.01)
    top = Vector((px + 1.6, py + 0.2, 4.2))
    for i in range(8):
        a = i * 45 + 10
        d = Vector((math.cos(R(a)), math.sin(R(a)) * 0.6, 0))
        mid = top + d * 0.9 + Vector((0, 0, 0.35))
        tip = top + d * 1.8 + Vector((0, 0, -0.35))
        rope(f'frond{i}', [tuple(top), tuple(mid), tuple(tip)], 0.11, MAT['frond'], lumps=0.01)
    for i in range(3):
        blob(f'coco{i}', (top.x + (i - 1) * 0.16, top.y - 0.12, top.z - 0.18), (0.13, 0.13, 0.13), MAT['coconut'], lumps=0.006)

    # ---------------------------------------------------------- bunga raya bush, right
    bx, by = -1.75, 1.9
    bush = pivot('bush', (bx, by, 0))
    for i, (x, y, z, r) in enumerate([(0, 0, 0.45, 0.62), (-0.5, -0.2, 0.32, 0.45), (0.55, 0.1, 0.34, 0.5), (0.1, -0.25, 0.85, 0.42), (-0.35, 0.1, 0.78, 0.36), (0.6, -0.15, 0.72, 0.34), (-0.8, 0.05, 0.18, 0.3)]):
        blob(f'bush{i}', (bx + x, by + y, z), (r, r * 0.9, r * 0.85), MAT['bush'], bush, lumps=0.04)
    S['flowers'] = [bunga_raya('hibA', (bx - 0.3, by - 0.7, 0.62), 1.25, (-8, 0, 14), bush),
                    bunga_raya('hibB', (bx + 0.35, by - 0.62, 1.02), 1.05, (-14, 0, -10), bush),
                    bunga_raya('hibC', (bx + 0.75, by - 0.5, 0.42), 0.9, (-4, 0, -24), bush)]

    # ---------------------------------------------------------- sawah terraces + bukit
    for i in range(4):
        y = 10 + i * 2.3
        z = -0.15 + i * 0.35
        blob(f'paddy{i}', (1.5 + i * 0.4, y, z), (7.5 - i * 0.6, 1.6, 0.42), MAT['paddy'], lumps=0.03)
        blob(f'paddyE{i}', (1.5 + i * 0.4, y - 1.35, z + 0.1), (7.3 - i * 0.6, 0.35, 0.36), MAT['paddyEdge'], lumps=0.02)
    blob('hillA', (-6, 21, -1.5), (9, 4.5, 5.2), MAT['hill1'], lumps=0.12)
    blob('hillB', (7, 23, -1.8), (10, 5, 6.0), MAT['hill1'], lumps=0.12)
    blob('hillC', (-1, 30, -1.5), (13, 5, 8.2), MAT['hill2'], lumps=0.15)
    blob('hillD', (12, 33, -1), (9, 5, 7.0), MAT['hill3'], lumps=0.15)
    blob('hillE', (-13, 32, -1), (10, 5, 6.5), MAT['hill3'], lumps=0.15)
    # a few palms on the far ridge
    for i, (x, y, z) in enumerate([(5.2, 20.2, 3.2), (6.4, 20.8, 3.6)]):
        rope(f'fpalm{i}', [(x, y, z), (x + 0.15, y, z + 1.0), (x + 0.4, y, z + 1.8)], 0.07, MAT['trunk'], lumps=0)
        for k in range(6):
            a = k * 60
            d = Vector((math.cos(R(a)), math.sin(R(a)) * 0.5, 0))
            t0 = Vector((x + 0.4, y, z + 1.8))
            rope(f'fpf{i}{k}', [tuple(t0), tuple(t0 + d * 0.5 + Vector((0, 0, 0.18))), tuple(t0 + d * 0.95 + Vector((0, 0, -0.2)))], 0.07, MAT['frond'], lumps=0)

    # ---------------------------------------------------------- foreground grass
    rnd = random.Random(5)
    spots = [(TIM_AT.x + rnd.uniform(-1.4, 1.4), rnd.uniform(-1.2, 0.9)) for _ in range(14)] + \
            [(-1.75 + rnd.uniform(-1.4, 1.4), 1.9 + rnd.uniform(-1.2, 0.5)) for _ in range(10)] + \
            [(rnd.uniform(-3.5, 4.5), rnd.uniform(-1.6, -0.9)) for _ in range(10)]
    for i, (x, y) in enumerate(spots):
        if abs(x - TIM_AT.x) < 0.45 and abs(y - TIM_AT.y) < 0.4:
            continue
        grass_tuft(f'tuft{i}', (x, y, 0.0), h=rnd.uniform(0.14, 0.24), n=6, seed=i)

    # little daisies scattered in the grass
    MAT['daisy'] = C.clay('Daisy', '#FFF8EE', sss=0.3, prints=0)
    for i in range(16):
        x, y = rnd.uniform(-3.2, 4.4), rnd.uniform(-1.4, 2.6)
        if abs(x - TIM_AT.x) < 0.5 and abs(y) < 0.5:
            continue
        for k in range(5):
            a = k * 72
            blob(f'daisy{i}_{k}', (x + math.cos(R(a)) * 0.045, y, 0.06 + math.sin(R(a)) * 0.045), (0.035, 0.012, 0.022), MAT['daisy'], rot=(0, -a, 0), lumps=0)
        blob(f'daisyC{i}', (x, y - 0.012, 0.06), (0.022, 0.015, 0.022), MAT['pollen'], lumps=0)

    # ---------------------------------------------------------- sky: backdrop, sun, clouds on wires
    sky_backdrop()
    S['sun'] = pivot('sunP', (13.5, 30, 12.5))
    blob('sun', (13.5, 30, 12.5), (1.6, 0.3, 1.6), MAT['sun'], S['sun'], lumps=0.03)
    rope('sunWire', [(13.5, 30, 14.0), (13.5, 30, 40)], 0.025, MAT['wire'], S['sun'], lumps=0, caps=False)
    S['clouds'] = [cloud('cloudA', (2.2, 18, 9.2), 1.0, mat=MAT['cloud']),
                   cloud('cloudB', (11.5, 26, 7.6), 1.2, mat=MAT['cloud'])]

    # ---------------------------------------------------------- the wau (kite) Tim is flying
    kp = S['kite'] = pivot('kiteP', KITE)
    k0 = Vector(KITE)
    def kv(x, z):
        return (k0.x + x, k0.y, k0.z + z)
    blob('kiteBody', kv(0, 0.1), (0.2, 0.05, 0.38), MAT['kite'], kp, lumps=0.006)
    blob('kiteWingL', kv(-0.38, 0.22), (0.38, 0.04, 0.16), MAT['kite2'], kp, rot=(0, 14, 0), lumps=0.006)
    blob('kiteWingR', kv(0.38, 0.22), (0.38, 0.04, 0.16), MAT['kite2'], kp, rot=(0, -14, 0), lumps=0.006)
    # the crescent tail of a wau bulan
    rope('kiteMoon', [kv(-0.42, -0.42), kv(-0.18, -0.28), kv(0, -0.25), kv(0.18, -0.28), kv(0.42, -0.42)], 0.06, MAT['kite3'], kp, lumps=0.004)
    blob('kiteDot', kv(0, 0.2), (0.08, 0.06, 0.08), MAT['kite3'], kp, lumps=0.002)
    S['kiteTail'] = [pivot(f'tail{i}', kv(0, -0.45 - i * 0.28), kp) for i in range(4)]
    for i, tp in enumerate(S['kiteTail']):
        blob(f'bow{i}', kv(0, -0.45 - i * 0.28), (0.09, 0.03, 0.05), MAT['kite' if i % 2 else 'kite2'], tp, lumps=0.003)

    # ---------------------------------------------------------- a butterfly for the bunga raya
    FX, FY, FZ = -1.2, 0.7, 1.35
    bf = S['fly'] = pivot('flyP', (FX, FY, FZ))
    S['wingL'] = pivot('wingLP', (FX, FY, FZ), bf)
    S['wingR'] = pivot('wingRP', (FX, FY, FZ), bf)
    blob('flyBody', (FX, FY, FZ), (0.035, 0.035, 0.12), MAT['woodDark'], bf, rot=(70, 0, 0), lumps=0)
    blob('wL', (FX - 0.13, FY, FZ + 0.03), (0.14, 0.015, 0.1), MAT['wing'], S['wingL'], lumps=0.002)
    blob('wR', (FX + 0.13, FY, FZ + 0.03), (0.14, 0.015, 0.1), MAT['wing2'], S['wingR'], lumps=0.002)

    # ---------------------------------------------------------- Tim
    P, base = T.build(at=tuple(TIM_AT), face=-8)
    S['tim'] = (P, base)
    bpy.context.view_layer.update()
    S['base'] = {o.name: o.location.copy() for o in [*S['clouds'], *S['kiteTail'], S['fly']]}
    # kite string: rebuilt every frame from his hoof to the kite
    cu = bpy.data.curves.new('kiteString', 'CURVE')
    cu.dimensions = '3D'
    cu.bevel_depth = 0.008
    cu.bevel_resolution = 2
    sp = cu.splines.new('BEZIER')
    sp.bezier_points.add(2)
    so = bpy.data.objects.new('kiteString', cu)
    bpy.context.collection.objects.link(so)
    so.data.materials.append(MAT['string'])
    S['string'] = so
    S['hoof'] = bpy.data.objects['hoofFR']
    return S


def pose_tim(S, f, look_up=0.0):
    P, base = S['tim']
    p = T.Pose(P, base)
    T.neutral_face(p)
    T.breathe(p, f)
    T.blink(p, f, 34)
    tug = loop_sin(f, 24, 0.15)
    # holding the kite string up in his right front hoof
    p.rot('body', x=-6, y=3)
    p.rot('leg_fR', y=-118 + 4 * tug, x=-30)
    p.rot('head', x=-10 - 18 * look_up, y=-12 + 6 * look_up, z=-4)
    T.look(p, x=0.01, z=0.018 + 0.01 * look_up)
    p.loc('browL', z=0.008); p.loc('browR', z=0.012)
    T.ears(p, ang_out=-4, fwd=-6)
    p.rot('earR', y=-3 * tug)
    p.apply()


def pose_world(S, f):
    # kite: bobs and sways on the wind, tail ripples
    k = S['kite']
    kb = Vector(KITE)
    k.location = (kb.x + 0.12 * loop_sin(f, 48), kb.y, kb.z + 0.09 * loop_sin(f, 24, 0.1))
    k.rotation_euler = (R(6 * loop_sin(f, 24, 0.3)), R(10 * loop_sin(f, 48, 0.05)), R(4 * loop_sin(f, 24)))
    B = S['base']
    for i, tp in enumerate(S['kiteTail']):
        tp.rotation_euler = (0, R(18 * loop_sin(f, 24, -0.12 * (i + 1))), 0)
        tp.location = B[tp.name] + Vector((0.05 * loop_sin(f, 24, -0.12 * (i + 1)) * (i + 1) * 0.6, 0, 0))
    # clouds bob on their wires
    for i, c in enumerate(S['clouds']):
        c.location = B[c.name] + Vector((0.04 * loop_sin(f, 48, i * 0.3), 0, 0.05 * loop_sin(f, 48, i * 0.27 + 0.1)))
        c.rotation_euler = (0, R(1.2 * loop_sin(f, 48, i * 0.2)), 0)
    # butterfly loops around the bunga raya
    a = 2 * math.pi * f / 48
    fly = S['fly']
    fly.location = B[fly.name] + Vector((0.55 * math.cos(a) - 0.2, 0.3 * math.sin(a), 0.22 * math.sin(2 * a) + 0.05))
    fly.rotation_euler = (0, 0, a + R(90))
    flap = 55 * abs(math.sin(2 * math.pi * f / 6))
    S['wingL'].rotation_euler = (0, R(flap), 0)
    S['wingR'].rotation_euler = (0, R(-flap), 0)
    for i, fl in enumerate(S['flowers']):
        fl.rotation_euler = (fl.rotation_euler.x, R(2.5 * loop_sin(f, 48, i * 0.33)), fl.rotation_euler.z)
    # string
    bpy.context.view_layer.update()
    h = S['hoof'].matrix_world.translation
    kpos = S['kite'].matrix_world @ Vector((0, 0, -0.05))
    pts = S['string'].data.splines[0].bezier_points
    mid = (h + kpos) / 2 + Vector((0, 0, -0.35))
    for bp, v in zip(pts, (h, mid, kpos)):
        bp.co = v
        bp.handle_left_type = bp.handle_right_type = 'AUTO'


def main():
    a = C.args()
    mode = a.get('mode', 'loop')
    res = tuple(int(x) for x in a.get('res', '780x700').split('x'))
    C.setup_render(res[0], res[1], samples=int(a.get('samples', 40)), transparent=False, view=a.get('view', 'Khronos PBR Neutral'), exposure=float(a.get('exposure', 0.0)), look='None')
    C.world('#F2E2C8', hdri='sunrise.exr', hdri_strength=0.22)
    C.sun('Sun', rot_deg=(50, 6, -40), power=5.2, color='#FFDDB0', angle=5)
    C.area('Fill', (-6, -10, 6), (0, 4, 1), power=420, size=6, color='#CFE0FF', shadow=False)
    S = build()

    # rest: a low camera, so the upper left is open sky for the hero's title and
    # Tim stands bottom right with the wau above him
    cam0 = Vector(tuple(float(v) for v in a.get('cam0', '-0.3,-4.75,0.6').split(',')))
    tgt0 = Vector(tuple(float(v) for v in a.get('tgt0', '0.45,0,1.4').split(',')))
    # scroll: the camera rises a little and tilts up the kite string to the wau
    cam1 = Vector(tuple(float(v) for v in a.get('cam1', '1.4,-0.5,2.2').split(',')))
    tgt1 = Vector(tuple(float(v) for v in a.get('tgt1', '2.45,4.2,3.3').split(',')))
    cam = C.camera(cam0, tgt0, lens=30, dof=(cam0 - (TIM_AT + Vector((0, 0, 0.7)))).length, fstop=1.4)
    cam.data.sensor_fit = 'VERTICAL'
    cam.data.sensor_height = 24

    def set_cam(t):
        e = smooth(t)
        loc = cam0.lerp(cam1, e)
        tg = tgt0.lerp(tgt1, e)
        cam.location = loc
        C.aim(cam, tg)
        # focus drifts from Tim to the kite as we look up
        foc = (TIM_AT + Vector((0, 0, 0.7))).lerp(Vector(KITE), smooth(min(1.0, max(0.0, (t - 0.25) / 0.75))))
        cam.data.dof.focus_distance = (loc - foc).length

    if mode == 'scroll':
        n = int(a.get('n', 24))
        frames = list(range(n))

        def pose(i):
            t = i / (n - 1)
            set_cam(t)
            pose_tim(S, 0, look_up=-0.35 * smooth(t))
            pose_world(S, 0)
    else:
        n = 48
        frames = list(range(n))

        def pose(f):
            set_cam(0)
            pose_tim(S, f)
            pose_world(S, f)

    if 'still' in a:
        frames = [int(x) for x in a['still'].split(',')]
    C.render_frames(pose, frames, a.get('out', '/tmp/home'))


if __name__ == '__main__':
    main()
