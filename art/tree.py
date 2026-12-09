"""
Pokok Ilmu — the knowledge tree, as a clay growth sequence.

61 frames (0..60), so frame = round(percent * 0.6). It starts as Tim's own
two-leaf sprout pushing out of a little floating clay island, the trunk rises
and thickens, branches reach out, leaves pop on one by one with a little
overshoot, and golden fruit appears as understanding nears mastery.

blender -b --factory-startup -P art/tree.py -- --out art/build/tree
"""
import bpy, math, os, sys, random
from mathutils import Vector

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import clay as C
from clay import blob, rope, pivot, window, smooth, spring, ease_out, clamp

R = math.radians
N_FRAMES = 61


def build():
    M = {
        'grass': C.clay('Grass', '#62AA36', sss=0.12, var=0.12),
        'earth': C.clay('Earth', '#9A6238', sss=0.06, var=0.1),
        'earth2': C.clay('Earth2', '#7C4B2A', sss=0.06),
        'stone': C.clay('Stone', '#B9AFA2', sss=0.05),
        'bark': C.clay('Bark', '#8A5A35', sss=0.06, var=0.1),
        'sprout': C.clay('Sprout', '#5FA03A', sss=0.2),
        'leafS': C.clay('LeafS', '#A6D447', sss=0.35),
        'l1': C.clay('L1', '#23864F', sss=0.2, var=0.1),
        'l2': C.clay('L2', '#36A05A', sss=0.2, var=0.1),
        'l3': C.clay('L3', '#5DB850', sss=0.25, var=0.1),
        'l4': C.clay('L4', '#93CC45', sss=0.3, var=0.08),
        'fruit': C.clay('Fruit', '#FFAE1F', sss=0.25, spec=0.6, rough=0.35),
        'fruitStem': C.clay('FruitStem', '#5FA03A', sss=0.1),
        'blade': C.clay('Blade', '#5E9E3A', sss=0.2),
        'daisy': C.clay('Daisy', '#FFF8EE', sss=0.3, prints=0),
        'pollen': C.clay('Pollen', '#FFB938', sss=0.2),
    }
    S = {}
    # ---- a little floating island of clay: grass on top, earth below
    blob('islandTop', (0, 0, 0.12), (1.15, 0.95, 0.2), M['grass'], lumps=0.03)
    blob('islandMid', (0, 0, -0.02), (1.08, 0.9, 0.2), M['earth'], lumps=0.03)
    blob('islandBot', (0.05, 0.05, -0.32), (0.75, 0.62, 0.42), M['earth2'], lumps=0.04)
    blob('islandTip', (0.1, 0.05, -0.68), (0.3, 0.26, 0.28), M['earth2'], lumps=0.03)
    for i, (x, y, s) in enumerate([(0.62, -0.42, 0.11), (0.78, -0.2, 0.07), (-0.7, -0.35, 0.09)]):
        blob(f'stone{i}', (x, y, 0.27), (s, s * 0.8, s * 0.55), M['stone'], lumps=0.01)
    rnd = random.Random(3)
    for i in range(10):
        a = rnd.uniform(0, 2 * math.pi)
        r = rnd.uniform(0.45, 0.95)
        x, y = math.cos(a) * r, math.sin(a) * r * 0.8
        for k in range(4):
            aa = rnd.uniform(0, 2 * math.pi)
            h = rnd.uniform(0.08, 0.15)
            rope(f'bl{i}_{k}', [(x, y, 0.26), (x + math.cos(aa) * 0.02, y + math.sin(aa) * 0.02, 0.26 + h * 0.6), (x + math.cos(aa) * 0.05, y + math.sin(aa) * 0.05, 0.26 + h)], 0.012, M['blade'], lumps=0)
    for i, (x, y) in enumerate([(-0.55, -0.55), (0.45, -0.62), (-0.85, 0.05)]):
        for k in range(5):
            a = k * 72
            blob(f'daisy{i}_{k}', (x + math.cos(R(a)) * 0.04, y, 0.3 + math.sin(R(a)) * 0.04), (0.032, 0.012, 0.02), M['daisy'], rot=(0, -a, 0), lumps=0)
        blob(f'daisyC{i}', (x, y - 0.012, 0.3), (0.02, 0.014, 0.02), M['pollen'], lumps=0)

    base = Vector((0, 0.05, 0.26))
    # ---- the sprout it starts as (Tim's sprout)
    sp = S['sprout'] = pivot('sproutP', tuple(base))
    rope('sStem', [tuple(base), (0.01, 0.05, 0.4), (0.04, 0.04, 0.52)], 0.022, M['sprout'], sp, lumps=0.002)
    blob('sLeafL', (-0.04, 0.04, 0.56), (0.1, 0.03, 0.045), M['leafS'], sp, rot=(0, 28, 0), lumps=0.003)
    blob('sLeafR', (0.14, 0.04, 0.59), (0.11, 0.03, 0.05), M['leafS'], sp, rot=(0, -22, 0), lumps=0.003)

    # ---- trunk (grows from the soil), branches (reach out from the trunk)
    tr = S['trunk'] = pivot('trunkP', tuple(base))
    cu = rope('trunk', [tuple(base), (0.03, 0.05, 0.75), (-0.04, 0.05, 1.2), (0.0, 0.05, 1.55)], 0.11, M['bark'], tr, lumps=0.01)
    blob('roots', (0, 0.05, 0.29), (0.2, 0.17, 0.07), M['bark'], tr, lumps=0.01)
    B = [((0.02, 0.05, 0.95), (0.33, 0.08, 1.2), (0.6, 0.05, 1.45)),
         ((-0.02, 0.05, 1.05), (-0.36, 0.05, 1.3), (-0.62, 0.08, 1.52)),
         ((-0.02, 0.05, 1.25), (0.16, -0.05, 1.6), (0.3, -0.05, 1.85)),
         ((-0.02, 0.05, 1.3), (-0.17, 0.12, 1.65), (-0.32, 0.1, 1.9)),
         ((0.0, 0.05, 1.45), (0.02, 0.05, 1.75), (0.0, 0.05, 2.05))]
    S['branches'] = []
    for i, (a, b, c) in enumerate(B):
        bp = pivot(f'br{i}', a, tr)
        rope(f'branch{i}', [a, b, c], 0.05 - i * 0.004, M['bark'], bp, lumps=0.004)
        S['branches'].append(bp)

    # ---- canopy: round clay leaf-balls building a crown, front first so growth reads
    rnd = random.Random(11)
    crown = Vector((0, 0.05, 1.72))
    pts = []
    while len(pts) < 52:
        d = Vector((rnd.uniform(-1, 1), rnd.uniform(-1, 1), rnd.uniform(-0.7, 1)))
        if d.length > 1 or d.length < 0.35:
            continue
        p = crown + Vector((d.x * 0.82, d.y * 0.58, d.z * 0.6))
        if all((p - q).length > 0.15 for q in pts):
            pts.append(p)
    # growth order: from the branch tips outward, low to high, back before front
    pts.sort(key=lambda p: (p - crown).length * 0.6 + p.y * 0.4 - p.z * 0.25)
    S['leaves'] = []
    mats = [M['l1'], M['l2'], M['l3'], M['l4']]
    for i, p in enumerate(pts):
        lp = pivot(f'lf{i}', tuple(p))
        r = 0.16 + rnd.uniform(0, 0.08) + (0.05 if p.y > 0.1 else 0)
        top = (p.z - crown.z) / 0.6
        mat = M['l4'] if top > 0.55 and rnd.random() < 0.6 else (M['l3'] if top > 0.1 and rnd.random() < 0.5 else mats[i % 2])
        blob(f'leaf{i}', tuple(p), (r, r * 0.9, r * 0.92), mat, lp, lumps=0.015)
        S['leaves'].append(lp)

    # ---- golden fruit on the front of the crown
    fr = [(0.35, -0.5, 1.55), (-0.3, -0.52, 1.72), (0.05, -0.56, 1.98), (0.58, -0.34, 1.86), (-0.58, -0.34, 1.5), (-0.1, -0.55, 1.4), (0.3, -0.46, 2.18)]
    S['fruits'] = []
    for i, (x, y, z) in enumerate(fr):
        fp = pivot(f'fr{i}', (x, y, z + 0.08))
        blob(f'fruit{i}', (x, y, z), (0.095, 0.09, 0.1), M['fruit'], fp, lumps=0.004)
        rope(f'fstem{i}', [(x, y, z + 0.08), (x + 0.02, y, z + 0.13), (x + 0.05, y, z + 0.15)], 0.012, M['fruitStem'], fp, lumps=0)
        S['fruits'].append(fp)
    bpy.context.view_layer.update()
    S['base'] = {}
    return S


def grow(S, t):
    def scl(o, s):
        s = max(1e-4, s)
        o.scale = (s, s, s)

    # sprout: rises out of the soil, then gives way to the trunk
    sp_in = spring(window(t, 0.0, 0.12) * 0.9, 1.2, 4.5)
    sp_out = smooth(window(t, 0.22, 0.34))
    scl(S['sprout'], sp_in * (1 - sp_out))
    S['sprout'].rotation_euler = (0, R(6 * math.sin(t * 40)), 0)
    # trunk grows taller and thicker
    g = ease_out(window(t, 0.12, 0.5), 2.2)
    S['trunk'].scale = (max(1e-4, 0.35 + 0.65 * g), max(1e-4, 0.35 + 0.65 * g), max(1e-4, g))
    for i, b in enumerate(S['branches']):
        k = spring(window(t, 0.3 + i * 0.04, 0.5 + i * 0.04) * 0.95, 1.2, 4.5)
        scl(b, k)
    n = len(S['leaves'])
    for i, lp in enumerate(S['leaves']):
        a = 0.42 + 0.46 * i / n
        scl(lp, spring(window(t, a, a + 0.08) * 0.95, 1.4, 4.0))
    for i, fp in enumerate(S['fruits']):
        a = 0.8 + 0.025 * i
        scl(fp, spring(window(t, a, a + 0.07) * 0.95, 1.5, 4.0))


def main():
    a = C.args()
    res = tuple(int(x) for x in a.get('res', '400x420').split('x'))
    C.setup_render(res[0], res[1], samples=int(a.get('samples', 32)), transparent=True, view='Khronos PBR Neutral', look='None', exposure=-1.0)
    C.world('#EADCC8', hdri='interior.exr', hdri_strength=0.32)
    C.area('Key', (-2.6, -2.8, 4.6), (0, 0, 1.0), power=1150, size=2.2, color='#FFE9CF')
    C.area('Fill', (3.4, -2.8, 1.6), (0, 0, 1.0), power=160, size=3.2, color='#DCE6FF', shadow=False)
    C.area('Rim', (1.8, 3.0, 3.2), (0, 0, 1.2), power=900, size=1.4, color='#FFDDB2', shadow=False)
    S = build()
    lens = 50
    tgt = Vector((0, 0, 0.74))
    dist = 8.6
    el, az = R(12), R(10)
    loc = tgt + Vector((math.sin(az) * math.cos(el), -math.cos(az) * math.cos(el), math.sin(el))) * dist
    cam = C.camera(loc, tgt, lens=lens)
    cam.data.sensor_fit = 'VERTICAL'
    cam.data.sensor_height = 24
    frames = list(range(N_FRAMES))
    if 'still' in a:
        frames = [int(x) for x in a['still'].split(',')]

    def pose(f):
        grow(S, f / (N_FRAMES - 1))

    C.render_frames(pose, frames, a.get('out', '/tmp/tree'))


if __name__ == '__main__':
    main()
