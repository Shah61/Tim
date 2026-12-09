"""
Tim. figure board: maths figures in clay on paper (Blender 5.x, Cycles).

Every figure is a sheet of paper on a table, seen straight down through an
orthographic camera, so coordinates stay exact. What is printed (grid, tick
numbers, small labels) is flat ink on the paper; what matters (curves, axes,
points, bars, wedges, shapes) is rolled and pressed plasticine that sits on
the sheet and throws a soft shadow. Graph paper is Malaysian "kertas graf":
1 cm squares split into 2 mm.

Board units: the sheet is BW (16) units wide, centred on the origin, x right,
y up. Height follows the figure's aspect.
"""
import bpy, bmesh, math, os, re, sys
from mathutils import Vector, Matrix

HERE = os.path.dirname(os.path.abspath(__file__))
ART = os.path.dirname(HERE)
ROOT = os.path.dirname(ART)
sys.path.insert(0, ART)
import clay as C  # noqa: E402

BW = 16.0
R = math.radians

# ------------------------------------------------------------------ palette
PAPER = '#FBF8F1'
INK = '#1E2A25'
INK2 = '#5C6A63'
GRID = '#A3D3C6'       # kertas graf: soft teal, major (1 cm) lines
GRID_MINOR = '#DDEFEA'  # 2 mm lines
# categorical clay, fixed order (see dataviz check in art/figs/README)
SERIES = ['#F2603F', '#2F86E0', '#1D8A69', '#FFB938', '#B85FD0', '#E0559A']
SOFT = {'#F2603F': '#F9B3A1', '#2F86E0': '#A9CCF3', '#1D8A69': '#9FD3BF',
        '#FFB938': '#FFE0A0', '#B85FD0': '#E0BDEA', '#E0559A': '#F3B5D2'}
LIME = '#D2F46C'

# ------------------------------------------------------------------ fonts
FONT_FILES = {
    'kid': 'node_modules/@fontsource/andika/files/andika-latin-700-normal.woff2',
    'kid-i': 'node_modules/@fontsource/andika/files/andika-latin-700-italic.woff2',
    'kid-r': 'node_modules/@fontsource/andika/files/andika-latin-400-normal.woff2',
    'math': 'node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2',
    'ui': 'node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2',
    'ui-i': 'node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-italic.woff2',
    'greek': '/Applications/Blender.app/Contents/Resources/5.2/datafiles/fonts/Inter.woff2',
}
GREEK = set('αβγδθλμπσφωξΣΔΠΩℓ')
_fonts = {}


def font(key):
    if key not in _fonts or _fonts[key].name not in bpy.data.fonts:
        f = FONT_FILES[key]
        _fonts[key] = bpy.data.fonts.load(f if f.startswith('/') else os.path.join(ROOT, f), check_existing=True)
    return _fonts[key]


def kfor(level):
    """Type scale: figures show ~330 px wide on a phone, so labels run large."""
    return 1.5 if level == 'primary' else 1.28


class Style:
    """Per-figure type and stroke settings (primary sheets are chunkier)."""
    def __init__(self, level='secondary'):
        self.kid = level == 'primary'
        self.f = 'kid' if self.kid else 'math'
        self.fi = 'kid-i' if self.kid else 'ui-i'
        self.k = kfor(level)


S = Style()

# ------------------------------------------------------------------ scene
_mats = {}


def _reset_shared():
    _shared.clear()


def new_sheet(w_px, h_px, samples=48, level='secondary', paper=PAPER, grid=None, exposure=0.0, table=False):
    """Fresh scene: paper sheet, top-down orthographic camera, soft daylight."""
    global S
    _mats.clear()
    _fonts.clear()
    _shared.clear()
    S = Style(level)
    C.setup_render(w_px, h_px, samples=samples, transparent=False, view='Khronos PBR Neutral', look='None', exposure=exposure)
    sc = bpy.context.scene
    sc.cycles.use_adaptive_sampling = True
    sc.cycles.adaptive_threshold = 0.02
    sc.render.filter_size = 1.2
    bh = BW * h_px / w_px
    # light: a soft daylight sun from the top left, a sky fill, a touch of warm bounce
    C.world('#F0F3F8', strength=0.3)
    sun = C.sun('Sun', rot_deg=(52, 0, -135), power=4.9, color='#FFFBF5', angle=11)
    # camera: straight down (exact), or a perspective look across the table (solids)
    d = bpy.data.cameras.new('Cam')
    cam = bpy.data.objects.new('Cam', d)
    bpy.context.collection.objects.link(cam)
    sc.camera = cam
    d.clip_start, d.clip_end = 0.1, 200
    d.sensor_fit = 'HORIZONTAL'
    if table:
        d.type = 'PERSP'
        d.lens = table.get('lens', 50)
        d.sensor_width = 36
        cam.location = table['loc']
        C.aim(cam, table['target'])
        ext = 60
        sheet = flat_rect('Sheet', -ext, -ext, ext, ext, z=0, mat=paper_mat(paper, grid))
    else:
        d.type = 'ORTHO'
        d.ortho_scale = BW
        cam.location = (0, 0, 30)
        sheet = flat_rect('Sheet', -BW / 2 - 1, -bh / 2 - 1, BW / 2 + 1, bh / 2 + 1, z=0, mat=paper_mat(paper, grid))
    return dict(w=BW, h=bh, cam=cam, sun=sun, sheet=sheet)


# ------------------------------------------------------------------ materials
def _nodes(m):
    m.use_nodes = True
    return m.node_tree.nodes, m.node_tree.links


def paper_mat(col=PAPER, grid=None):
    """Warm paper with a faint fibre. grid = dict(origin=(bx,by), cell=units, sub=5)
    prints kertas-graf lines (major every cell, minor every cell/sub)."""
    m = bpy.data.materials.new('Paper')
    N, L = _nodes(m)
    p = N['Principled BSDF']
    p.inputs['Roughness'].default_value = 0.85
    p.inputs['Specular IOR Level'].default_value = 0.2
    tc = N.new('ShaderNodeTexCoord')
    nz = N.new('ShaderNodeTexNoise')
    nz.inputs['Scale'].default_value = 60
    nz.inputs['Detail'].default_value = 6
    L.new(tc.outputs['Object'], nz.inputs['Vector'])
    base = N.new('ShaderNodeMix')
    base.data_type = 'RGBA'
    L.new(nz.outputs['Fac'], base.inputs['Factor'])
    c0 = C.srgb(col)
    base.inputs['A'].default_value = tuple(x * 0.975 for x in c0[:3]) + (1,)
    base.inputs['B'].default_value = tuple(min(1, x * 1.01) for x in c0[:3]) + (1,)
    out = base.outputs['Result']
    if grid:
        ox, oy = grid['origin']
        cell = grid['cell']
        sub = grid.get('sub', 5)
        sep = N.new('ShaderNodeSeparateXYZ')
        L.new(tc.outputs['Object'], sep.inputs['Vector'])

        def lines(step, half):
            # 1 on a line, 0 between (antialiased by the pixel filter)
            outs = []
            for axis, o in (('X', ox), ('Y', oy)):
                a = N.new('ShaderNodeMath'); a.operation = 'SUBTRACT'
                L.new(sep.outputs[axis], a.inputs[0]); a.inputs[1].default_value = o
                b = N.new('ShaderNodeMath'); b.operation = 'DIVIDE'
                L.new(a.outputs[0], b.inputs[0]); b.inputs[1].default_value = step
                f = N.new('ShaderNodeMath'); f.operation = 'FRACT'
                L.new(b.outputs[0], f.inputs[0])
                g = N.new('ShaderNodeMath'); g.operation = 'PINGPONG'   # distance to nearest line, 0..0.5
                L.new(f.outputs[0], g.inputs[0]); g.inputs[1].default_value = 0.5
                h = N.new('ShaderNodeMath'); h.operation = 'MULTIPLY'
                L.new(g.outputs[0], h.inputs[0]); h.inputs[1].default_value = step
                r = N.new('ShaderNodeMapRange')
                r.interpolation_type = 'SMOOTHSTEP'
                r.inputs['From Min'].default_value = half * 0.55
                r.inputs['From Max'].default_value = half * 1.45
                r.inputs['To Min'].default_value = 1
                r.inputs['To Max'].default_value = 0
                L.new(h.outputs[0], r.inputs['Value'])
                outs.append(r.outputs['Result'])
            mx = N.new('ShaderNodeMath'); mx.operation = 'MAXIMUM'
            L.new(outs[0], mx.inputs[0]); L.new(outs[1], mx.inputs[1])
            return mx.outputs[0]

        if grid.get('dots'):
            # dot paper: a dot at every lattice point
            ds = []
            for axis, o in (('X', ox), ('Y', oy)):
                a = N.new('ShaderNodeMath'); a.operation = 'SUBTRACT'
                L.new(sep.outputs[axis], a.inputs[0]); a.inputs[1].default_value = o
                b = N.new('ShaderNodeMath'); b.operation = 'DIVIDE'
                L.new(a.outputs[0], b.inputs[0]); b.inputs[1].default_value = cell
                f = N.new('ShaderNodeMath'); f.operation = 'FRACT'
                L.new(b.outputs[0], f.inputs[0])
                g = N.new('ShaderNodeMath'); g.operation = 'PINGPONG'
                L.new(f.outputs[0], g.inputs[0]); g.inputs[1].default_value = 0.5
                h = N.new('ShaderNodeMath'); h.operation = 'MULTIPLY'
                L.new(g.outputs[0], h.inputs[0]); h.inputs[1].default_value = cell
                ds.append(h.outputs[0])
            cmb = N.new('ShaderNodeCombineXYZ')
            L.new(ds[0], cmb.inputs['X']); L.new(ds[1], cmb.inputs['Y'])
            ln_ = N.new('ShaderNodeVectorMath'); ln_.operation = 'LENGTH'
            L.new(cmb.outputs[0], ln_.inputs[0])
            r = N.new('ShaderNodeMapRange')
            r.interpolation_type = 'SMOOTHSTEP'
            r.inputs['From Min'].default_value = 0.035
            r.inputs['From Max'].default_value = 0.06
            r.inputs['To Min'].default_value = 1
            r.inputs['To Max'].default_value = 0
            L.new(ln_.outputs['Value'], r.inputs['Value'])
            mx = N.new('ShaderNodeMix'); mx.data_type = 'RGBA'
            L.new(r.outputs['Result'], mx.inputs['Factor'])
            L.new(out, mx.inputs['A'])
            mx.inputs['B'].default_value = C.srgb(grid.get('color', '#9DB8B0'))
            out = mx.outputs['Result']
        for step, half, colr, k in (() if grid.get('dots') else ((cell / sub, 0.0095, GRID_MINOR, 1.0), (cell, 0.017, GRID, 1.0))):
            if step < 0.18:
                continue
            ln = lines(step, half)
            mx = N.new('ShaderNodeMix'); mx.data_type = 'RGBA'
            L.new(ln, mx.inputs['Factor'])
            L.new(out, mx.inputs['A'])
            mx.inputs['B'].default_value = C.srgb(grid.get('color' if step == cell else 'minor', colr))
            out = mx.outputs['Result']
    L.new(out, p.inputs['Base Color'])
    bmp = N.new('ShaderNodeBump')
    bmp.inputs['Strength'].default_value = 0.05
    L.new(nz.outputs['Fac'], bmp.inputs['Height'])
    L.new(bmp.outputs['Normal'], p.inputs['Normal'])
    return m


def paper_plain():
    key = ('paper',)
    if key not in _mats:
        _mats[key] = paper_mat(PAPER)
    return _mats[key]


def ink(col=INK, name=None):
    key = ('ink', col)
    if key in _mats:
        return _mats[key]
    m = bpy.data.materials.new(name or 'Ink' + col)
    N, L = _nodes(m)
    p = N['Principled BSDF']
    p.inputs['Base Color'].default_value = C.srgb(col)
    p.inputs['Roughness'].default_value = 0.7
    p.inputs['Specular IOR Level'].default_value = 0.25
    _mats[key] = m
    return m


def film(col, alpha=0.38, name=None):
    """A tinted see-through film (shaded regions, Venn sets): the grid shows through."""
    key = ('film', col, alpha)
    if key in _mats:
        return _mats[key]
    m = bpy.data.materials.new(name or 'Film' + col)
    N, L = _nodes(m)
    p = N['Principled BSDF']
    p.inputs['Base Color'].default_value = C.srgb(col)
    p.inputs['Roughness'].default_value = 0.6
    p.inputs['Alpha'].default_value = alpha
    try:
        m.surface_render_method = 'BLENDED'
    except Exception:
        pass
    _mats[key] = m
    return m


def clay(col, **kw):
    """Plasticine sized for the board (fingerprints scaled to small pieces)."""
    if isinstance(col, int):
        col = SERIES[col % len(SERIES)]
    key = ('clay', col, tuple(sorted(kw.items())))
    if key in _mats:
        return _mats[key]
    args = dict(sss=0.22, var=0.05, prints=0.35, scale=0.32, bump=0.22, rough=0.42, sheen=0.3)
    args.update(kw)
    m = C.clay('Clay' + col, col, **args)
    _mats[key] = m
    return m


def scored(col, unit=1.0, name=None):
    """Clay with pressed grooves every `unit` (base-ten blocks, unit cubes)."""
    key = ('scored', col, unit)
    if key in _mats:
        return _mats[key]
    m = clay(col).copy()
    m.name = name or 'Scored' + col
    N, L = m.node_tree.nodes, m.node_tree.links
    p = N['Principled BSDF']
    tc = N.new('ShaderNodeTexCoord')
    sep = N.new('ShaderNodeSeparateXYZ')
    L.new(tc.outputs['Object'], sep.inputs['Vector'])
    outs = []
    for axis in ('X', 'Y', 'Z'):
        b = N.new('ShaderNodeMath'); b.operation = 'DIVIDE'
        L.new(sep.outputs[axis], b.inputs[0]); b.inputs[1].default_value = unit
        f = N.new('ShaderNodeMath'); f.operation = 'FRACT'
        L.new(b.outputs[0], f.inputs[0])
        g = N.new('ShaderNodeMath'); g.operation = 'PINGPONG'
        L.new(f.outputs[0], g.inputs[0]); g.inputs[1].default_value = 0.5
        r = N.new('ShaderNodeMapRange')
        r.inputs['From Min'].default_value = 0.0
        r.inputs['From Max'].default_value = 0.045
        r.inputs['To Min'].default_value = 1
        r.inputs['To Max'].default_value = 0
        L.new(g.outputs[0], r.inputs['Value'])
        outs.append(r.outputs['Result'])
    m1 = N.new('ShaderNodeMath'); m1.operation = 'MAXIMUM'
    L.new(outs[0], m1.inputs[0]); L.new(outs[1], m1.inputs[1])
    m2 = N.new('ShaderNodeMath'); m2.operation = 'MAXIMUM'
    L.new(m1.outputs[0], m2.inputs[0]); L.new(outs[2], m2.inputs[1])
    # darken the base colour in the grooves
    base_link = p.inputs['Base Color'].links[0]
    src = base_link.from_socket
    mx = N.new('ShaderNodeMix'); mx.data_type = 'RGBA'
    L.new(m2.outputs[0], mx.inputs['Factor'])
    L.new(src, mx.inputs['A'])
    mx.inputs['B'].default_value = tuple(c * 0.55 for c in C.srgb(col)[:3]) + (1,)
    L.new(mx.outputs['Result'], p.inputs['Base Color'])
    _mats[key] = m
    return m


# ------------------------------------------------------------------ mesh helpers
def _link(name, me, mat=None):
    o = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(o)
    if mat:
        o.data.materials.append(mat)
    return o


def flat_poly(name, pts, z=0.002, mat=None, shadow=False):
    """A flat filled polygon (simple, may be concave) at height z."""
    me = bpy.data.meshes.new(name)
    bm = bmesh.new()
    vs = [bm.verts.new((x, y, z)) for x, y in pts]
    bm.faces.new(vs)
    bm.to_mesh(me)
    bm.free()
    o = _link(name, me, mat)
    if not shadow:
        o.visible_shadow = False
    return o


def flat_rect(name, x0, y0, x1, y1, z=0.0, mat=None):
    return flat_poly(name, [(x0, y0), (x1, y0), (x1, y1), (x0, y1)], z, mat, shadow=True)


def round_rect_pts(x0, y0, x1, y1, r, n=6):
    r = min(r, (x1 - x0) / 2, (y1 - y0) / 2)
    pts = []
    for cx, cy, a0 in ((x1 - r, y0 + r, -90), (x1 - r, y1 - r, 0), (x0 + r, y1 - r, 90), (x0 + r, y0 + r, 180)):
        for i in range(n + 1):
            a = R(a0 + 90 * i / n)
            pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))
    return pts


def tile(name, pts, h, mat, z0=0.0, bevel=None, smooth=True):
    """A pressed clay tile: the polygon extruded to height h, edges rounded."""
    me = bpy.data.meshes.new(name)
    bm = bmesh.new()
    vs = [bm.verts.new((x, y, z0)) for x, y in pts]
    f = bm.faces.new(vs)
    bmesh.ops.reverse_faces(bm, faces=[f])
    ex = bmesh.ops.extrude_face_region(bm, geom=[f])
    top = [v for v in ex['geom'] if isinstance(v, bmesh.types.BMVert)]
    bmesh.ops.translate(bm, verts=top, vec=(0, 0, h))
    bm.normal_update()
    bm.to_mesh(me)
    bm.free()
    o = _link(name, me, mat)
    for p in o.data.polygons:
        p.use_smooth = smooth
    b = o.modifiers.new('Bevel', 'BEVEL')
    b.width = bevel if bevel is not None else min(h * 0.45, 0.06)
    b.segments = 4
    b.limit_method = 'ANGLE'
    b.angle_limit = R(40)
    b.harden_normals = False
    return o


_shared = {}


def _alive(key):
    me = _shared.get(key)
    try:
        if me is not None and me.name in bpy.data.meshes:
            return me
    except ReferenceError:
        pass
    return None


def unit_sphere():
    me = _alive('sphere')
    if me is None:
        me = bpy.data.meshes.new('UnitSphere')
        bm = bmesh.new()
        bmesh.ops.create_uvsphere(bm, u_segments=32, v_segments=16, radius=1)
        bm.to_mesh(me)
        bm.free()
        for p in me.polygons:
            p.use_smooth = True
        me.materials.append(None)
        _shared['sphere'] = me
    return me


def instance(name, me, mat, loc, scale, rot=(0, 0, 0)):
    """An object sharing a mesh, with its own material."""
    o = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(o)
    o.location = loc
    o.scale = scale
    o.rotation_euler = rot
    if o.material_slots:
        o.material_slots[0].link = 'OBJECT'
        o.material_slots[0].material = mat
    return o


def bead(name, x, y, r, mat, squash=0.8, z0=0.0):
    return instance(name, unit_sphere(), mat, (x, y, z0 + r * squash), (r, r, r * squash))


def ring(name, x, y, r, w, mat, h=None, z0=0.0, a0=0, a1=360, n=None):
    """A flat clay ring (or arc band) — open circles, angle arcs."""
    n = n or max(12, int(abs(a1 - a0) / 6))
    outer = [(x + (r + w / 2) * math.cos(R(a0 + (a1 - a0) * i / n)), y + (r + w / 2) * math.sin(R(a0 + (a1 - a0) * i / n))) for i in range(n + 1)]
    inner = [(x + (r - w / 2) * math.cos(R(a0 + (a1 - a0) * i / n)), y + (r - w / 2) * math.sin(R(a0 + (a1 - a0) * i / n))) for i in range(n + 1)]
    if abs(a1 - a0) >= 360:
        # full ring: build as a tube rope instead (cleaner)
        pts = [(x + r * math.cos(R(i * 360 / 48)), y + r * math.sin(R(i * 360 / 48))) for i in range(48)]
        return rope(name, pts, w / 2, mat, closed=True, z0=z0)
    return tile(name, outer + inner[::-1], h or w * 0.6, mat, z0=z0)


def rope(name, pts, r, mat, closed=False, z0=0.0, flat=0.82, taper=None):
    """A rolled clay snake along exact points (poly spline, no smoothing drift)."""
    cu = bpy.data.curves.new(name, 'CURVE')
    cu.dimensions = '3D'
    cu.bevel_depth = r
    cu.bevel_resolution = 5
    cu.use_fill_caps = True
    cu.twist_mode = 'Z_UP'
    sp = cu.splines.new('POLY')
    sp.points.add(len(pts) - 1)
    for i, (p, q) in enumerate(zip(sp.points, pts)):
        p.co = (q[0], q[1], z0 + r * flat, 1)
        if taper:
            p.radius = taper(i / max(1, len(pts) - 1))
    sp.use_cyclic_u = closed
    o = _link(name, cu, mat)
    o.scale = (1, 1, 1)
    # flatten a touch so it sits on the paper like a pressed snake
    o.data.bevel_mode = 'ROUND'
    o.scale.z = flat
    return o


def round_ends(name, pts, r, mat, z0=0.0, flat=0.82):
    """Soft caps on a rope's two ends (a rope's own caps are flat)."""
    for i, p in enumerate((pts[0], pts[-1])):
        bead(f'{name}_cap{i}', p[0], p[1], r, mat, squash=flat, z0=z0)


def snake(name, pts, r, mat, z0=0.0, closed=False):
    o = rope(name, pts, r, mat, closed=closed, z0=z0)
    if not closed:
        round_ends(name, pts, r, mat, z0=z0)
    return o


def dashed(name, pts, r, mat, dash=0.32, gap=0.22, printed=False):
    """A dashed line along a polyline: little clay pellets, or printed ink dashes."""
    segs = []
    acc = 0.0
    on = True
    cur = [pts[0]]
    for a, b in zip(pts, pts[1:]):
        ax, ay = a
        bx, by = b
        L = math.hypot(bx - ax, by - ay)
        t = 0.0
        while t < L - 1e-9:
            lim = (dash if on else gap) - acc
            step = min(lim, L - t)
            t += step
            acc += step
            p = (ax + (bx - ax) * t / L, ay + (by - ay) * t / L)
            if on:
                cur.append(p)
            if acc >= (dash if on else gap) - 1e-9:
                if on and len(cur) > 1:
                    segs.append(cur)
                on = not on
                acc = 0.0
                cur = [p]
    if on and len(cur) > 1:
        segs.append(cur)
    out = []
    for i, s in enumerate(segs):
        if printed:
            out.append(stroke(f'{name}{i}', s, r, mat))
        else:
            out.append(snake(f'{name}{i}', s, r, mat))
    return out


def stroke(name, pts, w, mat, z=0.003, closed=False):
    """A printed ink line of width w (flat ribbon with round joins)."""
    me = bpy.data.meshes.new(name)
    bm = bmesh.new()
    P = [Vector((x, y)) for x, y in pts]
    if closed:
        P = P + [P[0]]
    for a, b in zip(P, P[1:]):
        d = b - a
        if d.length < 1e-9:
            continue
        n = Vector((-d.y, d.x)).normalized() * (w / 2)
        q = [a + n, b + n, b - n, a - n]
        bm.faces.new([bm.verts.new((v.x, v.y, z)) for v in q])
    for c in P:
        k = 12
        vs = [bm.verts.new((c.x + w / 2 * math.cos(2 * math.pi * i / k), c.y + w / 2 * math.sin(2 * math.pi * i / k), z)) for i in range(k)]
        bm.faces.new(vs)
    bm.to_mesh(me)
    bm.free()
    o = _link(name, me, mat)
    o.visible_shadow = False
    return o


def cone_tip(name, x, y, ang, r, length, mat, z0=0.0):
    """A clay arrowhead lying on the sheet, pointing along `ang` (degrees)."""
    bpy.ops.mesh.primitive_cone_add(vertices=24, radius1=r, radius2=0, depth=length, location=(0, 0, 0))
    o = bpy.context.active_object
    o.name = name
    for p in o.data.polygons:
        p.use_smooth = True
    o.data.materials.append(mat)
    o.rotation_euler = (0, R(90), 0)  # point along +x
    bpy.ops.object.transform_apply(location=False, rotation=True, scale=False)
    o.scale = (1, 1, 0.8)
    o.rotation_euler = (0, 0, R(ang))
    o.location = (x - math.cos(R(ang)) * length / 2, y - math.sin(R(ang)) * length / 2, z0 + r * 0.8)
    m = o.modifiers.new('Bevel', 'BEVEL')
    m.width = r * 0.18
    m.segments = 3
    return o


def ink_tri(name, x, y, ang, w, length, mat):
    a = R(ang)
    d = Vector((math.cos(a), math.sin(a)))
    n = Vector((-d.y, d.x))
    tip = Vector((x, y))
    base = tip - d * length
    return flat_poly(name, [tip[:], (base + n * w / 2)[:], (base - n * w / 2)[:]], z=0.003, mat=mat)


# ------------------------------------------------------------------ text
def _runs(s, italic=True):
    """Split a label into runs: 'i' italic (single latin letters, i.e. variables),
    'g' greek (another font), 'u' upright. `\\` forces the next character upright."""
    out = []
    # units after a number stay upright: 5 m, 3 h, 20 m/s, 4 m²
    units = set()
    for mt in re.finditer(r'(?<=\d )([mgshl])[²³]?(?:/([smh]))?(?![A-Za-z])', s):
        units.update(mt.start(g) for g in (1, 2) if mt.group(g))
    i = 0
    while i < len(s):
        ch = s[i]
        if i in units:
            out.append((ch, 'u'))
            i += 1
            continue
        if ch == '\\' and i + 1 < len(s):
            out.append((s[i + 1], 'u'))
            i += 2
            continue
        prev = s[i - 1] if i else ' '
        nxt = s[i + 1] if i + 1 < len(s) else ' '
        if ch in GREEK:
            out.append((ch, 'g'))
        elif italic and ch.isascii() and ch.isalpha() and not (prev.isascii() and prev.isalpha()) and not (nxt.isascii() and nxt.isalpha()):
            out.append((ch, 'i'))
        else:
            out.append((ch, 'u'))
        i += 1
    runs = []
    for ch, it in out:
        if runs and runs[-1][1] == it:
            runs[-1][0] += ch
        else:
            runs.append([ch, it])
    return runs


def _text_obj(name, body, size, mat, key, z=0.004, extrude=0.0, shear=0.0):
    cu = bpy.data.curves.new(name, 'FONT')
    cu.body = body
    cu.font = font(key)
    cu.size = size
    cu.align_x = 'LEFT'
    cu.align_y = 'BOTTOM_BASELINE'
    cu.extrude = extrude
    cu.shear = shear
    if extrude:
        cu.bevel_depth = extrude * 0.35
        cu.bevel_resolution = 2
    o = _link(name, cu, mat)
    o.location = (0, 0, z)
    if not extrude:
        o.visible_shadow = False
    return o


FRAC = re.compile(r'\{([^{}]*)\}/\{([^{}]*)\}')


def minus(s):
    return re.sub(r'(?<![A-Za-z])-|-(?=[\d(])', '\u2212', str(s))


def text(name, s, x, y, size=0.5, col=INK, anchor='c', italic_vars=True, extrude=0.0, mat=None,
         pill=None, pill_pad=(0.12, 0.08), upright=False, z=0.004, font_key=None, rot=0.0, fixed=False):
    """Typeset `s` at (x, y). anchor: c, n, s, e, w, ne, nw, se, sw (the side of the
    point the text goes on). Single letters come out italic like printed maths;
    {a}/{b} is set as a stacked fraction. pill=hex puts a rounded patch behind."""
    s = minus(s)
    if not s.strip():
        return dict(objs=[], w=0, h=0, x0=x, y0=y, x1=x, y1=y)
    if not fixed:
        size *= S.k
    mat = mat or ink(col)
    cap = size * 0.70
    objs = []
    extra = []
    lo, hi = 0.0, cap
    cnt = [0]

    def line(body, sz, x0, base):
        runs = _runs(body, italic_vars and not upright)
        cx = x0
        made = []
        for b_, it in runs:
            if b_.strip() == '':
                cx += sz * 0.26 * len(b_)
                continue
            key = font_key or S.f
            shear = 0.0
            if it == 'g':
                key = 'greek'
                shear = 0.0 if upright else 0.12
            elif it == 'i':
                if S.kid:
                    key = 'kid-i'
                else:
                    shear = 0.18
            cnt[0] += 1
            o = _text_obj(f'{name}_{cnt[0]}', b_, sz, mat, key, z=z, extrude=extrude, shear=shear)
            o.location.x, o.location.y = cx, base
            bpy.context.view_layer.update()
            bb = [o.matrix_world @ Vector(c) for c in o.bound_box]
            cx = max(v.x for v in bb) + sz * (0.05 if shear else 0.03)
            tail = len(b_) - len(b_.rstrip(' '))
            cx += sz * 0.26 * tail
            made.append(o)
        return made, cx

    cx = 0.0
    pos = 0
    for m in list(FRAC.finditer(s)) + [None]:
        seg = s[pos:m.start()] if m else s[pos:]
        if seg:
            made, cx = line(seg, size, cx, 0.0)
            objs += made
        if not m:
            break
        pos = m.end()
        fs = size * 0.82
        fcap = fs * 0.70
        axis = cap * 0.5
        gap = size * 0.13
        nm, nx = line(m.group(1), fs, 0, 0)
        dm, dx = line(m.group(2), fs, 0, 0)
        wn = nx - fs * 0.03
        wd = dx - fs * 0.03
        fw = max(wn, wd) + size * 0.16
        x0 = cx + size * 0.06
        for o in nm:
            o.location.x += x0 + (fw - wn) / 2
            o.location.y = axis + gap
        for o in dm:
            o.location.x += x0 + (fw - wd) / 2
            o.location.y = axis - gap - fcap
        objs += nm + dm
        extra.append((x0, x0 + fw, axis))
        hi = max(hi, axis + gap + fcap)
        lo = min(lo, axis - gap - fcap)
        cx = x0 + fw + size * 0.08
    bpy.context.view_layer.update()
    allbb = [o.matrix_world @ Vector(c) for o in objs for c in o.bound_box]
    minx = min([v.x for v in allbb] + [e[0] for e in extra])
    maxx = max([v.x for v in allbb] + [e[1] for e in extra])
    w = maxx - minx
    ax = {'c': 0.5, 'n': 0.5, 's': 0.5, 'e': 0.0, 'w': 1.0, 'ne': 0.0, 'nw': 1.0, 'se': 0.0, 'sw': 1.0}[anchor]
    ay = {'c': 0.5, 'n': 0.0, 's': 1.0, 'e': 0.5, 'w': 0.5, 'ne': 0.0, 'nw': 0.0, 'se': 1.0, 'sw': 1.0}[anchor]
    ox = x - minx - w * ax
    oy = y - lo - (hi - lo) * ay
    for o in objs:
        o.location.x += ox
        o.location.y += oy
    for i, (e0, e1, ay_) in enumerate(extra):
        stroke(f'{name}_bar{i}', [(e0 + ox, ay_ + oy), (e1 + ox, ay_ + oy)], size * 0.075, mat, z=z)
    x0, x1 = x - w * ax, x - w * ax + w
    y0, y1 = oy + lo, oy + hi
    if pill:
        px_, py_ = pill_pad
        bottom = y0 - (size * 0.16 if lo == 0 else 0) - py_
        flat_poly(name + '_pill', round_rect_pts(x0 - px_, bottom, x1 + px_, y1 + py_, min(0.3, (y1 - bottom + 2 * py_) / 2.2)), z=z - 0.0015, mat=paper_plain() if pill == PAPER else ink(pill))
    if rot:
        bpy.context.view_layer.update()
        # turn the whole label about its anchor point
        M = Matrix.Translation((x, y, 0)) @ Matrix.Rotation(R(rot), 4, 'Z') @ Matrix.Translation((-x, -y, 0))
        for o in [o for o in bpy.data.objects if o.name.startswith(name + '_')]:
            o.matrix_world = M @ o.matrix_world
    return dict(objs=objs, w=w, h=y1 - y0, x0=x0, y0=y0, x1=x1, y1=y1)


def pebble(name, x, y, rx, ry, rz, mat, rot=0.0, z0=0.0, sink=0.15):
    """A squashed ball of clay lying on the sheet (icons are built from these)."""
    return instance(name, unit_sphere(), mat, (x, y, z0 + rz * (1 - sink)), (rx, ry, rz), (0, 0, R(rot)))


def compass(nx, ny):
    """The anchor that puts text on the side a normal (nx, ny) points to."""
    a = math.degrees(math.atan2(ny, nx)) % 360
    return ['e', 'ne', 'n', 'nw', 'w', 'sw', 's', 'se'][int(((a + 22.5) % 360) // 45)]


def along(pts, t=0.85, side=1, off=0.32):
    """A point a fraction t along a polyline, pushed off it sideways (side=1: left of
    the direction of travel), and the anchor for text there."""
    seg = [math.hypot(b[0] - a[0], b[1] - a[1]) for a, b in zip(pts, pts[1:])]
    goal = sum(seg) * t
    for (a, b), L in zip(zip(pts, pts[1:]), seg):
        if goal <= L or (a, b) == (pts[-2], pts[-1]):
            u = goal / L if L else 0
            x, y = a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u
            nx, ny = -(b[1] - a[1]) / L * side, (b[0] - a[0]) / L * side
            return (x + nx * off, y + ny * off), compass(nx, ny)
        goal -= L
    return pts[-1], 'ne'


# ------------------------------------------------------------------ coordinate frames
class Frame:
    """Maps maths coordinates to the board. One grid cell (`cell` board units)
    is one `xs` step across and one `ys` step up, so the paper stays square
    while each axis keeps its own scale."""
    def __init__(self, xr, yr, cell, centre=(0, 0), xs=1, ys=1):
        self.x0, self.x1 = xr
        self.y0, self.y1 = yr
        self.xs, self.ys, self.cell = xs, ys, cell
        self.sx = cell / xs
        self.sy = cell / ys
        self.ox = centre[0] - (self.x0 + self.x1) / 2 * self.sx
        self.oy = centre[1] - (self.y0 + self.y1) / 2 * self.sy

    def __call__(self, x, y):
        return (self.ox + x * self.sx, self.oy + y * self.sy)

    def inv(self, bx, by):
        return ((bx - self.ox) / self.sx, (by - self.oy) / self.sy)

    @property
    def box(self):
        a = self(self.x0, self.y0)
        b = self(self.x1, self.y1)
        return (a[0], a[1], b[0], b[1])


def render(path):
    sc = bpy.context.scene
    os.makedirs(os.path.dirname(path) or '.', exist_ok=True)
    sc.render.filepath = path
    bpy.ops.render.render(write_still=True)
