"""
Small clay pieces for the UI.

  --what sprout : a pinch of soil, and Tim's two-leaf sprout springs out of it
                  (the week card: one sprout per practice day). 18 frames, 120×120.
  --what burst  : a celebration burst of clay confetti in the app's colours:
                  flattened discs, rolled noodles and little balls fly out,
                  tumble, fall and shrink away. 30 frames, 360×360.

blender -b --factory-startup -P art/bits.py -- --what burst --out art/build/burst
"""
import bpy, math, os, sys, random
from mathutils import Vector

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import clay as C
from clay import blob, rope, pivot, window, smooth, spring, ease_out, ease_in, clamp

R = math.radians


def lights(scale=1.0):
    C.world('#EADCC8', hdri='interior.exr', hdri_strength=0.32)
    C.area('Key', (-2.4 * scale, -2.6 * scale, 3.6 * scale), (0, 0, 0.3 * scale), power=900 * scale * scale, size=2.0 * scale, color='#FFE9CF')
    C.area('Fill', (3.0 * scale, -2.4 * scale, 1.2 * scale), (0, 0, 0.3 * scale), power=180 * scale * scale, size=3.0 * scale, color='#DCE6FF', shadow=False)
    C.area('Rim', (1.6 * scale, 2.8 * scale, 2.8 * scale), (0, 0, 0.4 * scale), power=600 * scale * scale, size=1.4 * scale, color='#FFDDB2', shadow=False)


# ------------------------------------------------------------------ sprout
def sprout(out, samples):
    C.setup_render(120, 120, samples=samples, transparent=True, view='Khronos PBR Neutral', look='None', exposure=-1.0)
    lights(0.4)
    C.shadow_catcher(size=2)
    soil = C.clay('Soil', '#8A5634', sss=0.06, var=0.1)
    crumb = C.clay('Crumb', '#6E4226', sss=0.05)
    stem = C.clay('Stem', '#5FA03A', sss=0.2)
    leaf = C.clay('Leaf', '#A6D447', sss=0.35)
    blob('mound', (0, 0, 0.0), (0.15, 0.13, 0.055), soil, lumps=0.008)
    for i, (x, y) in enumerate([(-0.13, -0.07), (0.14, -0.04), (0.05, -0.12)]):
        blob(f'crumb{i}', (x, y, 0.015), (0.025, 0.022, 0.018), crumb, lumps=0.002)
    sp = pivot('sprout', (0, 0, 0.05))
    rope('stem', [(0, 0, 0.04), (0.005, 0, 0.12), (0.02, 0, 0.2)], 0.016, stem, sp, lumps=0.002)
    lL = pivot('leafL', (0.02, 0, 0.2), sp)
    lR = pivot('leafR', (0.02, 0, 0.2), sp)
    blob('leafLm', (-0.045, 0, 0.225), (0.065, 0.018, 0.03), leaf, lL, rot=(0, 30, 0), lumps=0.002)
    blob('leafRm', (0.09, 0, 0.24), (0.07, 0.018, 0.032), leaf, lR, rot=(0, -24, 0), lumps=0.002)
    bpy.context.view_layer.update()
    cam = C.camera((0.18, -1.12, 0.4), (0.01, 0, 0.13), lens=50)
    cam.data.sensor_fit = 'VERTICAL'
    cam.data.sensor_height = 24

    def pose(f):
        # the stem pushes up (with a little overshoot), then the leaves unfold
        s = max(1e-4, spring(window(f, 0, 9) * 0.9, 1.3, 4.5))
        sp.scale = (0.6 + 0.4 * s, 0.6 + 0.4 * s, s)
        sp.rotation_euler = (0, R(-8 * (1 - s)), 0)
        k = max(1e-4, spring(window(f, 6, 16) * 0.9, 1.5, 4.0))
        lL.scale = lR.scale = (k, k, k)
        lL.rotation_euler = (0, R(-40 * (1 - k)), 0)
        lR.rotation_euler = (0, R(40 * (1 - k)), 0)

    C.render_frames(pose, list(range(18)), out)


# ------------------------------------------------------------------ confetti burst
COLOURS = ['#D2F46C', '#1D8A69', '#FFB938', '#F2603F', '#2F86E0', '#E0559A', '#FFF3DF', '#A6D447']


def burst(out, samples):
    C.setup_render(360, 360, samples=samples, transparent=True, view='Khronos PBR Neutral', look='None', exposure=-1.0)
    lights(1.0)
    mats = [C.clay(f'C{i}', c, sss=0.2, var=0.05, prints=0.4) for i, c in enumerate(COLOURS)]
    rnd = random.Random(5)
    bits = []
    for i in range(34):
        m = mats[i % len(mats)]
        kind = i % 3
        p = pivot(f'b{i}', (0, 0, 0))
        if kind == 0:   # flattened disc
            s = rnd.uniform(0.07, 0.1)
            blob(f'd{i}', (0, 0, 0), (s, s * 0.35, s * 0.9), m, p, lumps=0.004)
        elif kind == 1:  # rolled noodle
            L = rnd.uniform(0.09, 0.14)
            rope(f'n{i}', [(-L, 0, 0), (0, 0, L * 0.35), (L, 0, 0)], 0.022, m, p, lumps=0.002)
        else:            # little ball
            s = rnd.uniform(0.045, 0.065)
            blob(f'o{i}', (0, 0, 0), (s, s, s), m, p, lumps=0.003)
        # a random direction on the sphere, a wide spread of speeds: fills out, never a ring
        d = Vector((rnd.gauss(0, 1.2), rnd.gauss(0, 0.6), rnd.gauss(0, 0.9))).normalized()
        v = 1.0 + 3.2 * rnd.random() ** 0.7
        p.scale = (1.4, 1.4, 1.4)
        bits.append(dict(
            p=p,
            v=d * v + Vector((0, 0, 1.6)),
            spin=Vector((rnd.uniform(-1, 1), rnd.uniform(-1, 1), rnd.uniform(-1, 1))) * rnd.uniform(6, 14),
            rot0=Vector((rnd.uniform(0, 6), rnd.uniform(0, 6), rnd.uniform(0, 6))),
            delay=rnd.uniform(0, 2),
            life=rnd.uniform(22, 29),
        ))
    bpy.context.view_layer.update()
    cam = C.camera((0, -7.0, -0.1), (0, 0, -0.1), lens=50)
    cam.data.sensor_fit = 'VERTICAL'
    cam.data.sensor_height = 24
    # light gravity: the pieces hang at the top of their arc and shrink away
    # before they can fall out of the frame (tuned so the burst stays inside it)
    g = Vector((0, 0, -3.0))

    def pose(f):
        for b in bits:
            t = max(0.0, (f - b['delay']) / 24.0)
            drag = math.exp(-2.2 * t)
            # ballistic flight with air drag, the pieces tumbling as they go
            pos = b['v'] * ((1 - drag) / 2.2) + g * (t * t * 0.5)
            b['p'].location = pos
            r = b['rot0'] + b['spin'] * t
            b['p'].rotation_euler = (r.x, r.y, r.z)
            # pop in fast, shrink away at the end of their life
            grow = spring(clamp(t * 24 / 3.0) * 0.8, 1.2, 5.0)
            fade = 1 - ease_in(window(f, b['life'] - 7, b['life']), 2)
            s = max(1e-4, grow * fade * 1.45)
            b['p'].scale = (s, s, s)

    C.render_frames(pose, list(range(30)), out)


if __name__ == '__main__':
    a = C.args()
    what = a.get('what', 'burst')
    out = a.get('out', f'art/build/{what}')
    if what == 'sprout':
        sprout(out, int(a.get('samples', 32)))
    else:
        burst(out, int(a.get('samples', 28)))
