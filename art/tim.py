"""
Tim — the clay kancil (mouse-deer) who lives inside Tim.

Build:   blender -b --factory-startup -P art/tim.py -- --clip idle --out art/build/tim/idle
Still:   ... -- --clip idle --still 0 --out /tmp/x
Options: --res 360x440  --samples 48  --frames 0:48

The model is a set of clay pieces hung on pivots (root → body → head → ears,
eyes, brows, sprout...). Each clip is a pose(frame) function written with the
usual animation principles: anticipation, squash and stretch, follow-through on
the ears and sprout, overlapping action, and a hold before the settle.
"""
import bpy, math, os, sys
from mathutils import Vector

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import clay as C
from clay import srgb, blob, rope, pivot, window, smooth, ease_out, ease_in, spring, lerp, clamp, loop_sin

R = math.radians

PAL = {
    'body': '#AE6630', 'bodyDark': '#7E461F', 'hoof': '#6B3F24', 'cream': '#F6E6CF',
    'inner': '#EFB3A0', 'nose': '#2A1A13', 'eye': '#17100C', 'white': '#FFFFFF',
    'cheek': '#F08A72', 'mouth': '#4A2016', 'tongue': '#E5676A',
    'stem': '#5FA03A', 'leaf': '#A6D447', 'leaf2': '#8CC43C',
    'petal': '#F2603F', 'petal2': '#FF8A5C', 'pollen': '#FFB938', 'sweat': '#9FD9F2',
}


def build(at=(0, 0, 0), face=10.0):
    M = {
        'body': C.clay('TimBody', PAL['body'], sss=0.25),
        'dark': C.clay('TimDark', PAL['bodyDark'], sss=0.2),
        'hoof': C.clay('TimHoof', PAL['hoof'], rough=0.5, sss=0.1),
        'cream': C.clay('TimCream', PAL['cream'], sss=0.3, var=0.04),
        'inner': C.clay('TimInner', PAL['inner'], sss=0.3),
        'nose': C.clay('TimNose', PAL['nose'], gloss=True, prints=0),
        'eye': C.clay('TimEye', PAL['eye'], gloss=True, prints=0, var=0.0),
        'white': C.clay('TimCatch', PAL['white'], gloss=True, prints=0, var=0.0, emit='#FFFFFF', emit_strength=0.6),
        'cheek': C.clay('TimCheek', PAL['cheek'], sss=0.3, prints=0.1),
        'mouth': C.clay('TimMouth', PAL['mouth'], rough=0.45, prints=0),
        'tongue': C.clay('TimTongue', PAL['tongue'], rough=0.4, prints=0),
        'stem': C.clay('TimStem', PAL['stem'], sss=0.2),
        'leaf': C.clay('TimLeaf', PAL['leaf'], sss=0.35),
        'leaf2': C.clay('TimLeaf2', PAL['leaf2'], sss=0.35),
        'petal': C.clay('TimPetal', PAL['petal'], sss=0.35),
        'petal2': C.clay('TimPetal2', PAL['petal2'], sss=0.35),
        'pollen': C.clay('TimPollen', PAL['pollen'], sss=0.2),
        'sweat': C.clay('TimSweat', PAL['sweat'], gloss=True, prints=0),
    }
    P = {}
    root = P['root'] = pivot('root', (0, 0, 0))
    body = P['body'] = pivot('bodyP', (0, 0.03, 0.12), root)

    # ---- body, chest, tail
    blob('body', (0, 0.05, 0.33), (0.235, 0.275, 0.235), M['body'], body, rot=(-12, 0, 2), lumps=0.018)
    blob('chest', (0, -0.165, 0.36), (0.125, 0.07, 0.15), M['cream'], body, rot=(-14, 0, 0), lumps=0.008)
    tail = P['tail'] = pivot('tailP', (0, 0.3, 0.38), body)
    blob('tail', (0, 0.335, 0.41), (0.045, 0.06, 0.05), M['body'], tail, rot=(-40, 0, 0), lumps=0.004)
    blob('tailtip', (0, 0.355, 0.435), (0.03, 0.035, 0.03), M['cream'], tail, lumps=0.003)

    # ---- legs: slim kancil legs ending in dark little hooves
    for side, sx in (('L', -1), ('R', 1)):
        # the shoulder sits high inside the body so a raised leg can reach his cheek
        fl = P['leg_f' + side] = pivot('legF' + side, (sx * 0.11, -0.1, 0.36), body)
        rope('legF' + side, [(sx * 0.11, -0.1, 0.36), (sx * 0.104, -0.112, 0.2), (sx * 0.1, -0.12, 0.05)], 0.038, M['body'], fl, lumps=0.004)
        blob('hoofF' + side, (sx * 0.1, -0.128, 0.032), (0.044, 0.05, 0.034), M['hoof'], fl, lumps=0.003)
        bl = P['leg_b' + side] = pivot('legB' + side, (sx * 0.14, 0.14, 0.25), body)
        blob('thigh' + side, (sx * 0.15, 0.13, 0.25), (0.095, 0.13, 0.12), M['body'], bl, rot=(-20, 0, 0), lumps=0.006)
        rope('legB' + side, [(sx * 0.155, 0.15, 0.2), (sx * 0.157, 0.14, 0.11), (sx * 0.155, 0.12, 0.05)], 0.036, M['body'], bl, lumps=0.004)
        blob('hoofB' + side, (sx * 0.155, 0.115, 0.032), (0.042, 0.048, 0.033), M['hoof'], bl, lumps=0.003)

    # ---- head
    head = P['head'] = pivot('headP', (0, -0.05, 0.5), body)
    blob('head', (0, -0.06, 0.745), (0.3, 0.27, 0.27), M['body'], head, rot=(0, 3, -2), lumps=0.02)
    blob('muzzle', (0, -0.27, 0.66), (0.15, 0.12, 0.105), M['cream'], head, lumps=0.006)
    blob('nose', (0, -0.385, 0.69), (0.05, 0.03, 0.034), M['nose'], head, lumps=0.002)
    blob('noseShine', (-0.012, -0.408, 0.703), (0.012, 0.006, 0.008), M['white'], head, lumps=0)
    # mouth: a rolled clay smile, and an open mouth for talking / cheering
    sm = P['smile'] = pivot('smileP', (0, -0.376, 0.62), head)
    rope('smile', [(-0.05, -0.368, 0.628), (0, -0.384, 0.604), (0.05, -0.368, 0.628)], 0.0095, M['mouth'], sm, lumps=0.0015)
    om = P['open'] = pivot('openP', (0, -0.372, 0.615), head)
    blob('mouthOpen', (0, -0.366, 0.612), (0.052, 0.022, 0.042), M['mouth'], om, lumps=0.002)
    blob('tongue', (0, -0.378, 0.594), (0.032, 0.014, 0.017), M['tongue'], om, lumps=0.001)
    # cheeks
    for side, sx in (('L', -1), ('R', 1)):
        blob('cheek' + side, (sx * 0.205, -0.245, 0.68), (0.05, 0.014, 0.034), M['cheek'], head, rot=(0, 0, sx * -38), lumps=0.002)

    # eyes: big glossy beads with a catchlight; ^ ^ arcs swap in when he's overjoyed
    for side, sx in (('L', -1), ('R', 1)):
        e = P['eye' + side] = pivot('eye' + side, (sx * 0.125, -0.29, 0.8), head)
        blob('eyeBead' + side, (sx * 0.125, -0.282, 0.8), (0.066, 0.042, 0.078), M['eye'], e, rot=(0, 0, sx * -16), lumps=0.0015)
        blob('eyeCatch' + side, (sx * 0.125 - 0.024, -0.322, 0.832), (0.019, 0.008, 0.022), M['white'], e, rot=(0, 0, sx * -16), lumps=0)
        blob('eyeCatch2' + side, (sx * 0.125 + 0.02, -0.322, 0.772), (0.008, 0.004, 0.008), M['white'], e, lumps=0)
        h = P['happy' + side] = pivot('happy' + side, (sx * 0.125, -0.3, 0.8), head)
        rope('happyEye' + side, [(sx * 0.125 - 0.05, -0.282, 0.79), (sx * 0.125, -0.304, 0.83), (sx * 0.125 + 0.05, -0.282, 0.79)], 0.013, M['eye'], h, lumps=0.001)
        b = P['brow' + side] = pivot('brow' + side, (sx * 0.125, -0.25, 0.905), head)
        rope('brow' + side, [(sx * 0.09, -0.252, 0.9), (sx * 0.125, -0.26, 0.912), (sx * 0.16, -0.248, 0.902)], 0.011, M['dark'], b, lumps=0.001)

    # ears: big soft leaves, cupped forward, pinned at the base so they flop
    for side, sx in (('L', -1), ('R', 1)):
        ear = P['ear' + side] = pivot('ear' + side, (sx * 0.17, -0.02, 0.93), head)
        blob('ear' + side, (sx * 0.24, -0.02, 1.06), (0.08, 0.034, 0.155), M['body'], ear, rot=(8, sx * 32, 0), lumps=0.006)
        blob('earIn' + side, (sx * 0.238, -0.046, 1.055), (0.05, 0.018, 0.11), M['inner'], ear, rot=(8, sx * 32, 0), lumps=0.003)

    # the sprout — Tim's signature: a stem with two leaves, and a bloom for big wins
    sp = P['sprout'] = pivot('sproutP', (0, -0.05, 0.99), head)
    rope('stem', [(0, -0.05, 0.99), (0.008, -0.05, 1.08), (0.03, -0.045, 1.16)], 0.017, M['stem'], sp, lumps=0.002)
    lv = P['leaves'] = pivot('leavesP', (0.03, -0.045, 1.16), sp)
    blob('leafL', (-0.035, -0.045, 1.19), (0.075, 0.022, 0.034), M['leaf'], lv, rot=(0, 28, 0), lumps=0.003)
    blob('leafR', (0.1, -0.045, 1.215), (0.082, 0.022, 0.037), M['leaf2'], lv, rot=(0, -22, 0), lumps=0.003)
    rope('veinL', [(-0.09, -0.068, 1.215), (-0.035, -0.068, 1.19), (0.02, -0.065, 1.165)], 0.0035, M['stem'], lv, lumps=0)
    rope('veinR', [(0.04, -0.068, 1.18), (0.1, -0.068, 1.215), (0.165, -0.066, 1.25)], 0.0035, M['stem'], lv, lumps=0)
    bl = P['bloom'] = pivot('bloomP', (0.03, -0.06, 1.2), sp)
    for i in range(5):
        a = i * 72 + 90
        cx, cz = 0.03 + math.cos(R(a)) * 0.055, 1.2 + math.sin(R(a)) * 0.055
        blob(f'petal{i}', (cx, -0.075, cz), (0.05, 0.016, 0.034), M['petal' if i % 2 else 'petal2'], bl, rot=(0, -a, 0), lumps=0.002)
    blob('pollen', (0.03, -0.095, 1.2), (0.024, 0.02, 0.024), M['pollen'], bl, lumps=0.001)
    rope('stamen', [(0.03, -0.09, 1.2), (0.045, -0.12, 1.235), (0.05, -0.13, 1.26)], 0.005, M['pollen'], bl, lumps=0)

    # a nervous sweat drop for "oops"
    sw = P['sweat'] = pivot('sweatP', (0.27, -0.16, 0.93), head)
    blob('sweat', (0.27, -0.16, 0.93), (0.022, 0.018, 0.034), M['sweat'], sw, lumps=0)

    root.location = at
    root.rotation_euler = (0, 0, R(face))
    bpy.context.view_layer.update()
    base = {k: (v.location.copy(), v.rotation_euler.copy(), v.scale.copy()) for k, v in P.items()}
    return P, base


# ===================================================================== posing
class Pose:
    """Collects offsets for each pivot, then writes them in one go."""

    def __init__(self, P, base):
        self.P, self.base = P, base
        self.d = {k: {'loc': Vector((0, 0, 0)), 'rot': Vector((0, 0, 0)), 'scl': Vector((1, 1, 1))} for k in P}

    def loc(self, k, x=0, y=0, z=0):
        self.d[k]['loc'] += Vector((x, y, z))

    def rot(self, k, x=0, y=0, z=0):  # degrees
        self.d[k]['rot'] += Vector((R(x), R(y), R(z)))

    def scl(self, k, x=1, y=1, z=1):
        s = self.d[k]['scl']
        self.d[k]['scl'] = Vector((s.x * x, s.y * y, s.z * z))

    def apply(self):
        for k, o in self.P.items():
            l, r, s = self.base[k]
            o.location = l + self.d[k]['loc']
            o.rotation_euler = (r.x + self.d[k]['rot'].x, r.y + self.d[k]['rot'].y, r.z + self.d[k]['rot'].z)
            o.scale = (s.x * self.d[k]['scl'].x, s.y * self.d[k]['scl'].y, s.z * self.d[k]['scl'].z)


def hidden(p, k):
    p.scl(k, 0.0001, 0.0001, 0.0001)


def squash(p, amt):
    """amt > 0 squashes (wider, shorter), < 0 stretches. Volume stays about the same."""
    sz = 1 - amt
    sx = 1 / math.sqrt(max(0.2, sz))
    p.scl('body', sx, sx, sz)


def breathe(p, f, period=48, amt=1.0):
    b = loop_sin(f, period)
    p.scl('body', 1 - 0.008 * b * amt, 1 - 0.008 * b * amt, 1 + 0.016 * b * amt)
    p.rot('head', x=2.0 * loop_sin(f, period, -0.12) * amt)
    # follow-through: ears and sprout trail the head
    for s in 'LR':
        p.rot('ear' + s, y=(3.0 if s == 'L' else -3.0) * loop_sin(f, period, -0.25) * amt)
    p.rot('sprout', y=4.0 * loop_sin(f, period, -0.3) * amt, x=1.5 * loop_sin(f, period / 2, -0.1) * amt)
    p.rot('leaves', y=6.0 * loop_sin(f, period, -0.42) * amt)


def blink(p, f, at, both=True):
    """A real blink: fast close, one held frame, slower open."""
    seq = {0: 0.55, 1: 0.12, 2: 0.08, 3: 0.35, 4: 0.75, 5: 0.95}
    k = f - at
    if k in seq:
        for s in ('LR' if both else 'R'):
            p.scl('eye' + s, 1, 1, seq[k])


def neutral_face(p):
    hidden(p, 'happyL'); hidden(p, 'happyR'); hidden(p, 'open'); hidden(p, 'bloom'); hidden(p, 'sweat')


def look(p, x=0.0, z=0.0):
    for s in 'LR':
        p.loc('eye' + s, x=x, z=z)


def ears(p, ang_out=0.0, fwd=0.0, droop=0.0):
    p.rot('earL', y=ang_out + droop, x=fwd)
    p.rot('earR', y=-ang_out - droop, x=fwd)


# ---------------------------------------------------------------- clips
def clip_idle(p, f):
    neutral_face(p)
    breathe(p, f)
    blink(p, f, 30)
    # a single ear flick, like he heard something
    k = window(f, 12, 22)
    if 0 < k < 1:
        p.rot('earR', y=-14 * math.sin(math.pi * k) * (1 - k) * 2.2)
    p.rot('head', z=1.8 * loop_sin(f, 48, 0.1))


def clip_listen(p, f):
    neutral_face(p)
    breathe(p, f, amt=0.6)
    p.rot('head', y=-9, x=-3)
    ears(p, ang_out=-8, fwd=-12)  # perked forward
    for s in 'LR':
        p.scl('eye' + s, 1.07, 1.07, 1.07)
    p.loc('browL', z=0.012); p.loc('browR', z=0.016)
    # two small nods
    for a in (8, 30):
        k = window(f, a, a + 10)
        p.rot('head', x=7 * math.sin(math.pi * k))
    blink(p, f, 20)
    look(p, x=0.006, z=0.004)


def clip_think(p, f):
    neutral_face(p)
    breathe(p, f, amt=0.5)
    p.rot('head', y=11, x=-6, z=-6)
    p.rot('body', y=3 * loop_sin(f, 48))
    look(p, x=0.016, z=0.02)
    p.loc('browL', z=0.004); p.rot('browL', y=-8)
    p.loc('browR', z=0.022); p.rot('browR', y=-14)
    p.scl('smile', 0.55, 1, 0.55)
    p.loc('smile', x=0.012)
    ears(p, ang_out=4, droop=4)
    # the sprout spins like a propeller while the idea is cooking
    p.rot('leaves', z=360 * (f / 48))
    p.rot('sprout', y=3 * loop_sin(f, 24))
    # front hoof taps: tap... tap... tap
    for a in (6, 16, 26):
        k = window(f, a, a + 8)
        p.rot('leg_fL', x=-22 * math.sin(math.pi * k))
    blink(p, f, 38)


def clip_talk(p, f):
    neutral_face(p)
    breathe(p, f, amt=0.7)
    # syllables: open amounts on an uneven rhythm so it reads like speech
    beats = [(0, 0.9), (5, 0.45), (9, 1.0), (15, 0.6), (20, 0.85), (26, 0.0), (30, 0.7), (35, 1.0), (40, 0.5), (45, 0.0)]
    o = 0.0
    for i, (a, amt) in enumerate(beats):
        b = beats[i + 1][0] if i + 1 < len(beats) else 48
        if a <= f < b:
            k = (f - a) / (b - a)
            o = amt * math.sin(math.pi * clamp(k * 1.3))
    if o > 0.08:
        hidden(p, 'smile')
        p.scl('open', 1, 1, max(0.15, o))
        p.d['open']['scl'] = Vector((1, 1, max(0.15, o)))
    p.rot('head', x=-3 * o, y=2.5 * loop_sin(f, 48))
    p.loc('browL', z=0.01 * o); p.loc('browR', z=0.01 * o)
    ears(p, ang_out=-3 * o)
    blink(p, f, 28)


def clip_wave(p, f):
    neutral_face(p)
    breathe(p, f, amt=0.5)
    up = spring(window(f, 3, 15) * 0.9, 1.4, 5.0) if f < 34 else 1 - smooth(window(f, 34, 44))
    up = max(0.0, up)
    # rear back a little so the front hoof can come up beside his face, then wave it
    wave = 0.0
    if 12 <= f < 36:
        wave = math.sin(2 * math.pi * (f - 12) / 8) * (1 - window(f, 30, 36))
    p.rot('body', x=-11 * up, y=4 * up)
    p.loc('root', y=0.03 * up)
    p.rot('leg_fR', y=-140 * up + 24 * wave * up, x=-22 * up)
    p.rot('leg_fL', x=-12 * up)
    p.rot('head', x=9 * up, y=-9 * up)
    ears(p, ang_out=-10 * up, fwd=-8 * up)
    p.rot('earR', y=-7 * wave)
    # smile opens with the hello
    if 6 <= f < 38:
        hidden(p, 'smile')
        p.d['open']['scl'] = Vector((1, 1, 0.75 + 0.2 * abs(wave)))
    p.loc('browL', z=0.014 * up); p.loc('browR', z=0.014 * up)
    p.rot('sprout', y=-8 * wave * up)
    p.rot('leaves', y=-12 * wave * up)
    blink(p, f, 40)


def clip_cheer(p, f):
    neutral_face(p)
    # anticipation: crouch down, head dips, ears pull back
    crouch = smooth(window(f, 0, 7)) * (1 - window(f, 7, 9))
    # flight
    rise = ease_out(window(f, 8, 17), 2.4) if f < 17 else 1 - ease_in(window(f, 17, 25), 2.2)
    air = 8 <= f < 25
    land = window(f, 25, 40)
    land_sq = (math.exp(-5 * land) * math.cos(2.6 * math.pi * land)) if f >= 25 else 0
    height = 0.3 * rise if air else 0
    p.loc('root', z=height)
    if f < 8:
        squash(p, 0.16 * crouch)
        p.rot('head', x=8 * crouch)
        ears(p, ang_out=-6 * crouch, droop=10 * crouch)
    elif air:
        v = 1 - abs(rise - 0.5) * 2  # stretch most on the way up/down
        squash(p, -0.12 * (1 - rise * 0.6))
        # spin once in the air
        p.rot('root', z=360 * smooth(window(f, 9, 24)))
        ears(p, ang_out=-12, droop=-24 * (1 - rise))  # ears trail behind the motion
        for s in 'LR':
            p.rot('leg_f' + s, x=-28 * rise)
            p.rot('leg_b' + s, x=26 * rise)
    else:
        squash(p, 0.2 * land_sq)
        ears(p, droop=-18 * land_sq)
        p.rot('head', x=-5 * land_sq)
    # joy face from launch to settle
    if 8 <= f < 38:
        hidden(p, 'eyeL'); hidden(p, 'eyeR'); hidden(p, 'smile')
        p.d['happyL']['scl'] = Vector((1, 1, 1)); p.d['happyR']['scl'] = Vector((1, 1, 1))
        p.d['open']['scl'] = Vector((1.1, 1, 1.0))
        p.loc('browL', z=0.018); p.loc('browR', z=0.018)
    # the sprout blooms into a bunga raya, then folds back
    if 11 <= f < 44:
        bk = spring(window(f, 11, 23) * 0.95, 1.3, 4.2) * (1 - smooth(window(f, 36, 44)))
        if bk > 0.01:
            p.d['bloom']['scl'] = Vector((bk, bk, bk))
            p.rot('bloom', y=40 * (1 - window(f, 11, 30)))
            p.scl('leaves', 1 - 0.3 * bk, 1, 1 - 0.3 * bk)
    p.rot('sprout', y=10 * land_sq, x=-14 * (rise if air else 0))
    if f >= 40:
        breathe(p, f, amt=0.4)


def clip_oops(p, f):
    neutral_face(p)
    # recoil
    rec = spring(window(f, 0, 10) * 0.8, 1.6, 6) if f < 10 else 1
    droop = smooth(window(f, 5, 14)) * (1 - 0.55 * smooth(window(f, 30, 40)))
    p.rot('head', x=-7 * (rec if f < 6 else 0) + 7 * droop, y=8 * droop, z=4 * droop)
    squash(p, 0.06 * droop)
    ears(p, droop=34 * droop, ang_out=0)
    for s in 'LR':
        p.scl('eye' + s, 1 + 0.15 * (1 - droop) * (f < 8), 1, 1 + 0.15 * (1 - droop) * (f < 8))
    look(p, x=-0.012 * droop, z=-0.006 * droop)
    # worried brows (inner ends up) and a wobbly frown
    p.rot('browL', y=-16 * droop); p.rot('browR', y=16 * droop)
    p.loc('browL', z=0.01 * droop); p.loc('browR', z=0.01 * droop)
    p.d['smile']['scl'] = Vector((0.8, 1, 1 - 1.7 * droop))  # flips into a frown
    p.rot('sprout', y=22 * droop, x=6 * droop)
    p.rot('leaves', y=18 * droop)
    # sweat drop slides down the side of his head
    if 9 <= f < 34:
        k = window(f, 9, 34)
        p.d['sweat']['scl'] = Vector((1, 1, 1)) * (1 - smooth(window(f, 28, 34)))
        p.loc('sweat', z=-0.12 * ease_in(k, 1.6), y=-0.02 * k, x=0.01 * k)
    blink(p, f, 18)
    breathe(p, f, amt=0.3)


CLIPS = {
    'idle': (clip_idle, 48),
    'listen': (clip_listen, 48),
    'think': (clip_think, 48),
    'talk': (clip_talk, 48),
    'wave': (clip_wave, 48),
    'cheer': (clip_cheer, 44),
    'oops': (clip_oops, 40),
}


# ===================================================================== scene
def stage(res=(360, 440), samples=48, transparent=True):
    C.setup_render(res[0], res[1], samples=samples, transparent=transparent, view='Khronos PBR Neutral', look='None', exposure=-1.0)
    C.world('#EADCC8', hdri='interior.exr', hdri_strength=0.32)
    # tabletop stop-motion lighting: a warm key from the side, cool fill, warm rim, table bounce
    C.area('Key', (-2.3, -2.2, 4.0), (0, 0, 0.55), power=1100, size=1.8, color='#FFE9CF')
    C.area('Fill', (3.2, -2.6, 1.2), (0, 0, 0.55), power=110, size=3.0, color='#DCE6FF', shadow=False)
    C.area('Rim', (1.6, 2.4, 2.4), (0, 0, 0.75), power=650, size=1.1, color='#FFDDB2', shadow=False)
    C.area('Bounce', (0, -2.0, -0.6), (0, 0, 0.5), power=60, size=3.0, color='#FFD9A8', shadow=False)
    C.shadow_catcher(8)
    # one fixed camera for every clip, so frames line up in the app
    lens, ppu = 50.0, 232.0  # standing Tim ≈ 290 px tall
    vis_h = res[1] / ppu
    dist = vis_h / (2 * math.tan(math.atan(12 / lens)))
    az, el = R(18), R(7)
    tgt = Vector((0, 0, (res[1] / 2 - 40) / ppu))  # feet ~40 px above the bottom edge
    loc = tgt + Vector((math.sin(az) * math.cos(el), -math.cos(az) * math.cos(el), math.sin(el))) * dist
    cam = C.camera(loc, tgt, lens=lens, dof=(loc - Vector((0, -0.25, 0.75))).length, fstop=0.55)
    cam.data.sensor_fit = 'VERTICAL'
    cam.data.sensor_height = 24
    return cam


def main():
    a = C.args()
    clip = a.get('clip', 'idle')
    res = tuple(int(x) for x in a.get('res', '360x440').split('x'))
    stage(res, int(a.get('samples', 48)))
    P, base = build()
    fn, n = CLIPS[clip]
    if 'frames' in a:
        s, e = (int(x) for x in a['frames'].split(':'))
        frames = list(range(s, e))
    elif 'still' in a:
        frames = [int(x) for x in a['still'].split(',')]
    else:
        frames = list(range(n))

    def pose(f):
        p = Pose(P, base)
        fn(p, f)
        p.apply()

    C.render_frames(pose, frames, a.get('out', '/tmp/tim'), prefix=a.get('prefix', ''))


if __name__ == '__main__':
    main()
