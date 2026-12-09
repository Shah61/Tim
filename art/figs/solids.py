"""
3D figures on the table: clay solids, unit-cube stacks and base-ten blocks,
seen at an angle through a perspective camera.
"""
import bpy, bmesh, math
from mathutils import Matrix, Vector
import board as B
from board import BW, text, snake, stroke, bead, tile, ink, clay, film, round_rect_pts, scored
from kinds import px, colour

R = math.radians


def frame_cam(width, depth, top, elev=34, aspect=0.6, lens=50, cx=0.0, cy=0.0, pad=1.4):
    """A table camera whose view fits a scene `width` wide and `top` tall."""
    hfov = 2 * math.atan(18 / lens)
    vfov = 2 * math.atan(18 * aspect / lens)
    d = max((width * pad / 2) / math.tan(hfov / 2), ((top * math.cos(R(elev)) + depth * math.sin(R(elev))) * pad / 2) / math.tan(vfov / 2)) + depth / 2
    tz = top * 0.42
    loc = (cx, cy - d * math.cos(R(elev)), tz + d * math.sin(R(elev)))
    return dict(loc=loc, target=(cx, cy, tz), lens=lens)


def _obj_from_bm(name, bm, mat, smooth=False):
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    o = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(o)
    o.data.materials.append(mat)
    for p in o.data.polygons:
        p.use_smooth = smooth
    return o


def _bevel(o, w=0.06, seg=4):
    b = o.modifiers.new('Bevel', 'BEVEL')
    b.width = w
    b.segments = seg
    b.limit_method = 'ANGLE'
    b.angle_limit = R(35)
    o.modifiers.new('WN', 'WEIGHTED_NORMAL') if False else None
    for p in o.data.polygons:
        p.use_smooth = True
    return o


def boxm(name, x, y, z, sx, sy, sz, mat, bev=0.06):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1)
    bmesh.ops.scale(bm, vec=(sx, sy, sz), verts=bm.verts)
    bmesh.ops.translate(bm, vec=(x, y, z + sz / 2), verts=bm.verts)
    return _bevel(_obj_from_bm(name, bm, mat), bev)


def prism_from(name, base, h, mat, bev=0.06, apex=None):
    """Extrude a base polygon up by h (prism), or join it to an apex point (pyramid/cone)."""
    bm = bmesh.new()
    vb = [bm.verts.new((x, y, 0)) for x, y in base]
    f = bm.faces.new(vb)
    if apex is None:
        ex = bmesh.ops.extrude_face_region(bm, geom=[f])
        top = [v for v in ex['geom'] if isinstance(v, bmesh.types.BMVert)]
        bmesh.ops.translate(bm, verts=top, vec=(0, 0, h))
    else:
        a = bm.verts.new(apex)
        for i in range(len(vb)):
            bm.faces.new([vb[i], vb[(i + 1) % len(vb)], a])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return _bevel(_obj_from_bm(name, bm, mat), bev)


def circle_pts(x, y, r, n=64):
    return [(x + r * math.cos(2 * math.pi * i / n), y + r * math.sin(2 * math.pi * i / n)) for i in range(n)]


def stand_text(name, s, x, y, z, size=0.45, anchor='c', col=None):
    t = text(name, s, x, 0, size=size, anchor=anchor, z=0.0, col=col or B.INK, upright=True)
    bpy.context.view_layer.update()
    M = Matrix.Translation((0, y, z)) @ Matrix.Rotation(R(90), 4, 'X')
    for o in [o for o in bpy.data.objects if o.name.startswith(name + '_')]:
        o.matrix_world = M @ o.matrix_world
    return t


def shape3d(nm, sh, x, y):
    """Build one solid standing at (x, y); returns (width, depth, height)."""
    t = sh['type']
    m = clay(colour(sh.get('color'), 1), sss=0.2, prints=0.3)
    if t in ('cube', 'cuboid'):
        l, w, h = sh.get('dims', (2, 2, 2) if t == 'cube' else (3, 1.6, 1.4))
        boxm(nm, x, y, 0, l, w, h, m, 0.07)
        return l, w, h
    if t == 'cylinder':
        r, h = sh.get('dims', (1, 2.2))
        prism_from(nm, circle_pts(x, y, r), h, m, 0.07)
        return 2 * r, 2 * r, h
    if t == 'cone':
        r, h = sh.get('dims', (1.1, 2.4))
        prism_from(nm, circle_pts(x, y, r), h, m, 0.04, apex=(x, y, h))
        return 2 * r, 2 * r, h
    if t == 'sphere':
        r = sh.get('dims', (1.1,))[0]
        bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=24, radius=r, location=(x, y, r))
        o = bpy.context.active_object
        o.name = nm
        o.data.materials.append(m)
        for p in o.data.polygons:
            p.use_smooth = True
        return 2 * r, 2 * r, 2 * r
    if t == 'hemisphere':
        r = sh.get('dims', (1.2,))[0]
        bm = bmesh.new()
        bmesh.ops.create_uvsphere(bm, u_segments=48, v_segments=24, radius=r)
        bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.z < -1e-6], context='VERTS')
        edge = [e for e in bm.edges if e.is_boundary]
        bmesh.ops.holes_fill(bm, edges=edge)
        bmesh.ops.translate(bm, vec=(x, y, 0), verts=bm.verts)
        o = _obj_from_bm(nm, bm, m, smooth=True)
        return 2 * r, 2 * r, r
    if t in ('pyramid', 'tripyramid'):
        a, h = sh.get('dims', (2.2, 2.2))
        if t == 'pyramid':
            base = [(x - a / 2, y - a / 2), (x + a / 2, y - a / 2), (x + a / 2, y + a / 2), (x - a / 2, y + a / 2)]
        else:
            base = [(x + a / 1.7 * math.cos(R(-90 + 120 * i + 30)), y + a / 1.7 * math.sin(R(-90 + 120 * i + 30))) for i in range(3)]
        prism_from(nm, base, h, m, 0.04, apex=(x, y, h))
        return a, a, h
    if t == 'prism':
        l, a, h = sh.get('dims', (3, 1.8, 1.6))
        # triangular prism lying along x: triangle in the y-z plane
        bm = bmesh.new()
        tri = [(-a / 2, 0), (a / 2, 0), (0, h)]
        v0 = [bm.verts.new((x - l / 2, y + p[0], p[1])) for p in tri]
        v1 = [bm.verts.new((x + l / 2, y + p[0], p[1])) for p in tri]
        bm.faces.new(v0[::-1])
        bm.faces.new(v1)
        for i in range(3):
            j = (i + 1) % 3
            bm.faces.new([v0[i], v0[j], v1[j], v1[i]])
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        _bevel(_obj_from_bm(nm, bm, m), 0.05)
        return l, a, h
    raise ValueError(t)


def solid(sp, samples):
    shapes = sp['shapes'] if 'shapes' in sp else [sp]
    n = len(shapes)
    gap = 1.3
    sizes = []
    # measure first (build at origin, then move)
    aspect = sp.get('aspect', 0.62 if len(shapes) < 3 else 0.46)
    w, hp = px(BW * aspect)
    widths = []
    for sh in shapes:
        d = sh.get('dims')
        t = sh['type']
        if t in ('cube', 'cuboid'):
            l, wd, h = d or ((2, 2, 2) if t == 'cube' else (3, 1.6, 1.4))
            widths.append((l, wd, h))
        elif t in ('cylinder', 'cone'):
            r, h = d or ((1, 2.2) if t == 'cylinder' else (1.1, 2.4))
            widths.append((2 * r, 2 * r, h))
        elif t in ('sphere', 'hemisphere'):
            r = (d or ((1.1,) if t == 'sphere' else (1.2,)))[0]
            widths.append((2 * r, 2 * r, 2 * r if t == 'sphere' else r))
        elif t in ('pyramid', 'tripyramid'):
            a, h = d or (2.2, 2.2)
            widths.append((a, a, h))
        else:
            l, a, h = d or (3, 1.8, 1.6)
            widths.append((l, a, h))
    total = sum(x[0] for x in widths) + gap * (n - 1)
    depth = max(x[1] for x in widths)
    top = max(x[2] for x in widths)
    lab = any(sh.get('label') for sh in shapes)
    dims = any(sh.get('dimlabels') for sh in shapes)
    cam = frame_cam(total + (2.6 if dims else 0), depth + (1.6 if lab or dims else 0), top + (0.8 if lab else 0), elev=sp.get('elev', 34 if dims else 22), aspect=aspect, cy=-0.6 if lab or dims else 0, pad=1.4 if dims else 1.16)
    if dims or sp.get('swing'):
        # swing round to the right so the side face shows (textbook view)
        sw = sp.get('swing', 0.42)
        L, T = Vector(cam['loc']), Vector(cam['target'])
        v = L - T
        v.rotate(Matrix.Rotation(R(sw * 60), 3, 'Z'))
        cam['loc'] = tuple(T + v)
    B.new_sheet(w, hp, samples=samples, level=sp.get('level', 'primary'), table=cam)
    x = -total / 2
    for i, (sh, (wd, dp, h)) in enumerate(zip(shapes, widths)):
        cx = x + wd / 2
        shape3d(f's{i}', sh, cx, 0)
        if sh.get('label'):
            stand_text(f'l{i}', sh['label'], cx, -dp / 2 - 1.05, 0.0, size=0.85, anchor='n')
        dl = sh.get('dimlabels')
        if dl:
            # [length (front edge), width (right side, on the table), height (standing by the front-right edge)]
            if dl[0]:
                snake(f'dl{i}a', [(cx - wd / 2, -dp / 2 - 0.25), (cx + wd / 2, -dp / 2 - 0.25)], 0.025, clay(B.INK2))
                text(f'dt{i}a', dl[0], cx, -dp / 2 - 0.45, size=0.62, anchor='s', upright=True)
            if len(dl) > 2 and dl[2]:
                snake(f'dl{i}c', [(cx - wd / 2 - 0.12, -dp / 2 - 0.12, ), (cx - wd / 2 - 0.12, -dp / 2 - 0.1)], 0.0001, clay(B.INK2))
            if len(dl) > 1 and dl[1]:
                text(f'dt{i}b', dl[1], cx + wd / 2 + 0.35, 0.0, size=0.62, anchor='e', upright=True)
                snake(f'dl{i}b', [(cx + wd / 2 + 0.2, -dp / 2), (cx + wd / 2 + 0.2, dp / 2)], 0.025, clay(B.INK2))
            if len(dl) > 2 and dl[2]:
                stand_text(f'dt{i}c', dl[2], cx - wd / 2 - 0.2, -dp / 2, h / 2 - 0.25, size=0.5, anchor='w')
        x += wd + gap


def cubes(sp, samples):
    """Unit cubes stacked on a grid of heights: grid[row][col] (row 0 at the back)."""
    g = sp['grid']
    u = sp.get('u', 1.0)
    rows, cols = len(g), max(len(r) for r in g)
    top = max(max(r) for r in g) * u
    aspect = sp.get('aspect', 0.62)
    w, hp = px(BW * aspect)
    cam = frame_cam(cols * u * 1.25 + 1, rows * u + 1, top, elev=sp.get('elev', 32), aspect=aspect, lens=60)
    cam['loc'] = (cam['loc'][0] + sp.get('swing', 0.35) * cam['loc'][2], cam['loc'][1], cam['loc'][2])
    B.new_sheet(w, hp, samples=samples, level=sp.get('level', 'primary'), table=cam)
    cl = [colour(sp.get('color', 1))]
    if sp.get('layers'):
        cl = [colour(c) for c in sp['layers']]
    gp = 0.025 * u
    for r_, row in enumerate(g):
        for c_, hgt in enumerate(row):
            for k in range(hgt):
                m = clay(cl[k % len(cl)], sss=0.18, prints=0.25)
                x = (c_ - (cols - 1) / 2) * u
                y = ((rows - 1) / 2 - r_) * u
                boxm(f'c{r_}_{c_}_{k}', x, y, k * u + gp / 2, u - gp, u - gp, u - gp, m, 0.06 * u)
    for i, t in enumerate(sp.get('texts', [])):
        text(f't{i}', t['s'], t['at'][0], t['at'][1], size=0.55, anchor=t.get('pos', 'c'), upright=True)


def blocks(sp, samples):
    """Base-ten blocks: thousands cubes, hundreds flats, tens rods, ones."""
    u = 0.3
    th, hu, te, on = sp.get('th', 0), sp.get('h', 0), sp.get('t', 0), sp.get('o', 0)
    parts = []
    gap = 0.7
    widths = []
    if th:
        widths.append(th * 10 * u + (th - 1) * 0.35)
    if hu:
        widths.append(10 * u + (hu - 1) * 0.55)
    if te:
        widths.append(te * u + (te - 1) * 0.16)
    if on:
        oc = min(on, 5)
        widths.append(oc * u + (oc - 1) * 0.12)
    total = sum(widths) + gap * (len(widths) - 1)
    top = 10 * u if th else (hu * u + 0.3)
    aspect = sp.get('aspect', 0.52)
    w, hp = px(BW * aspect)
    cam = frame_cam(total, 10 * u, top, elev=sp.get('elev', 38), aspect=aspect, lens=50)
    B.new_sheet(w, hp, samples=samples, level='primary', table=cam)
    col = {'th': '#2F86E0', 'h': '#1D8A69', 't': '#FFB938', 'o': '#F2603F'}
    x = -total / 2
    for i in range(th):
        boxm(f'th{i}', x + 5 * u, 0, 0, 10 * u, 10 * u, 10 * u, scored(col['th'], u), 0.03)
        x += 10 * u + 0.35
    if th:
        x += gap - 0.35
    if hu:
        for i in range(hu):
            # flats fanned like cards, each a little further right and higher
            boxm(f'h{i}', x + 5 * u + i * 0.55, 0, i * u, 10 * u, 10 * u, u * 0.98, scored(col['h'], u), 0.03)
        x += 10 * u + (hu - 1) * 0.55 + gap
    if te:
        for i in range(te):
            boxm(f't{i}', x + u / 2 + i * (u + 0.16), 0, 0, u, 10 * u, u, scored(col['t'], u), 0.03)
        x += te * u + (te - 1) * 0.16 + gap
    for i in range(on):
        r_, c_ = divmod(i, 5)
        boxm(f'o{i}', x + u / 2 + c_ * (u + 0.12), 1.2 - r_ * (u + 0.12), 0, u, u, u, scored(col['o'], u), 0.03)
