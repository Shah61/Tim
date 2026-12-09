"""
Primary-school figures: clay relief pictures pressed onto paper. Icons are
built from squashed balls, rolled snakes and pressed tiles, side-on like a
sticker, so they read straight down the camera.
"""
import bpy, bmesh, math
import board as B
from board import BW, text, snake, stroke, bead, dashed, flat_poly, tile, ink, clay, film, ring, pebble, round_rect_pts, compass
from kinds import px, fmt, colour, arrow

R = math.radians
CREAM = '#FFF4E2'


def gloss(col):
    return clay(col, gloss=True, sss=0.1)


def metal(col):
    key = ('metal', col)
    if key in B._mats:
        return B._mats[key]
    m = bpy.data.materials.new('Metal' + col)
    m.use_nodes = True
    N, L = m.node_tree.nodes, m.node_tree.links
    p = N['Principled BSDF']
    p.inputs['Base Color'].default_value = B.C.srgb(col)
    p.inputs['Metallic'].default_value = 0.85
    p.inputs['Roughness'].default_value = 0.34
    tc = N.new('ShaderNodeTexCoord')
    nz = N.new('ShaderNodeTexNoise')
    nz.inputs['Scale'].default_value = 40
    L.new(tc.outputs['Object'], nz.inputs['Vector'])
    bmp = N.new('ShaderNodeBump')
    bmp.inputs['Strength'].default_value = 0.08
    L.new(nz.outputs['Fac'], bmp.inputs['Height'])
    L.new(bmp.outputs['Normal'], p.inputs['Normal'])
    B._mats[key] = m
    return m


def disc(name, x, y, r, h, mat, z0=0.0, bevel=None):
    n = 64
    return tile(name, [(x + r * math.cos(2 * math.pi * i / n), y + r * math.sin(2 * math.pi * i / n)) for i in range(n)], h, mat, z0=z0, bevel=bevel)


def star_pts(x, y, r, inner=0.48, n=5, rot=90):
    return [(x + (r if i % 2 == 0 else r * inner) * math.cos(R(rot + 180 * i / n)), y + (r if i % 2 == 0 else r * inner) * math.sin(R(rot + 180 * i / n))) for i in range(2 * n)]


def spike(name, x, y, z, r, h, mat, ang=None):
    """Small cone (durian spikes), sharing one mesh."""
    me = B._alive('cone')
    if me is None:
        me = bpy.data.meshes.new('spike')
        bm = bmesh.new()
        bmesh.ops.create_cone(bm, cap_ends=True, segments=10, radius1=1, radius2=0, depth=1)
        bmesh.ops.translate(bm, verts=bm.verts, vec=(0, 0, 0.5))
        bm.to_mesh(me)
        bm.free()
        for p in me.polygons:
            p.use_smooth = True
        me.materials.append(mat)
        B._shared['cone'] = me
    o = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(o)
    o.location = (x, y, z)
    o.scale = (r, r, h)
    if ang is not None:
        o.rotation_euler = ang
    return o


# ------------------------------------------------------------------ icons (centred on x, y; about s across)
def ic_apple(nm, x, y, s, col=None):
    red = clay(col or '#E5443A', sss=0.25)
    pebble(nm + 'a', x - 0.1 * s, y - 0.05 * s, 0.27 * s, 0.31 * s, 0.15 * s, red)
    pebble(nm + 'b', x + 0.1 * s, y - 0.05 * s, 0.27 * s, 0.31 * s, 0.15 * s, red)
    snake(nm + 'st', [(x, y + 0.18 * s), (x + 0.03 * s, y + 0.32 * s), (x + 0.08 * s, y + 0.42 * s)], 0.032 * s, clay('#7A4A2A'), z0=0.1 * s)
    pebble(nm + 'lf', x + 0.19 * s, y + 0.37 * s, 0.13 * s, 0.06 * s, 0.035 * s, clay('#59B04A'), rot=28, z0=0.08 * s)


def ic_durian(nm, x, y, s, col=None):
    body = clay(col or '#93AD3C', sss=0.15)
    rx, ry, rz = 0.36 * s, 0.4 * s, 0.2 * s
    pebble(nm + 'b', x, y - 0.04 * s, rx, ry, rz, body)
    sm = clay('#7E9A2E', sss=0.1)
    j = 0
    step = 0.13 * s
    for iy in range(-4, 5):
        for ix in range(-4, 5):
            px_ = ix * step + (step / 2 if iy % 2 else 0)
            py_ = iy * step * 0.88
            q = (px_ / rx) ** 2 + (py_ / ry) ** 2
            if q > 0.82:
                continue
            zt = rz * (1 - 0.15) + rz * math.sqrt(max(0, 1 - q)) - 0.02 * s
            spike(f'{nm}s{j}', x + px_, y - 0.04 * s + py_, zt, 0.05 * s, 0.09 * s, sm)
            j += 1
    snake(nm + 'st', [(x, y + 0.33 * s), (x + 0.02 * s, y + 0.46 * s)], 0.045 * s, clay('#7A5A2A'), z0=0.06 * s)


def ic_rambutan(nm, x, y, s, col=None):
    red = clay(col or '#E0373F', sss=0.25)
    pebble(nm + 'b', x, y, 0.3 * s, 0.3 * s, 0.17 * s, red)
    hair = clay('#F06A3A', sss=0.2)
    for i in range(14):
        a = 2 * math.pi * i / 14
        p0 = (x + 0.26 * s * math.cos(a), y + 0.26 * s * math.sin(a))
        p1 = (x + 0.4 * s * math.cos(a + 0.12), y + 0.4 * s * math.sin(a + 0.12))
        p2 = (x + 0.45 * s * math.cos(a + 0.3), y + 0.45 * s * math.sin(a + 0.3))
        B.rope(f'{nm}h{i}', [p0, p1, p2], 0.02 * s, hair, z0=0.03 * s)
    for i in range(7):
        a = 2 * math.pi * i / 7
        pebble(f'{nm}d{i}', x + 0.13 * s * math.cos(a), y + 0.13 * s * math.sin(a), 0.035 * s, 0.035 * s, 0.02 * s, hair, z0=0.27 * s)


def ic_star(nm, x, y, s, col=None):
    tile(nm, star_pts(x, y - 0.02 * s, 0.46 * s), 0.13 * s, clay(col or '#FFC83A', sss=0.2), bevel=0.05 * s)


def ic_fish(nm, x, y, s, col=None):
    c = clay(col or '#FF9A3C', sss=0.25)
    pebble(nm + 'b', x + 0.06 * s, y, 0.32 * s, 0.2 * s, 0.12 * s, c)
    tile(nm + 't', [(x - 0.22 * s, y), (x - 0.46 * s, y + 0.18 * s), (x - 0.42 * s, y), (x - 0.46 * s, y - 0.18 * s)], 0.08 * s, c, bevel=0.03 * s)
    bead(nm + 'e', x + 0.22 * s, y + 0.05 * s, 0.055 * s, clay('#FFFFFF'), z0=0.14 * s)
    bead(nm + 'p', x + 0.235 * s, y + 0.055 * s, 0.03 * s, clay('#1E2A25'), z0=0.2 * s)
    snake(nm + 'g', [(x + 0.08 * s, y + 0.12 * s), (x + 0.11 * s, y), (x + 0.08 * s, y - 0.12 * s)], 0.02 * s, clay('#E07A22'), z0=0.17 * s)


def ic_flower(nm, x, y, s, col=None):
    red = clay(col or '#E23B4E', sss=0.3)
    for i in range(5):
        a = R(90 + 72 * i)
        pebble(f'{nm}p{i}', x + 0.2 * s * math.cos(a), y + 0.2 * s * math.sin(a), 0.21 * s, 0.15 * s, 0.06 * s, red, rot=math.degrees(a))
    bead(nm + 'c', x, y, 0.08 * s, clay('#B8202F'), z0=0.06 * s)
    snake(nm + 'st', [(x, y), (x + 0.15 * s, y + 0.2 * s), (x + 0.24 * s, y + 0.34 * s)], 0.022 * s, clay('#C8243A'), z0=0.1 * s)
    for i in range(3):
        bead(f'{nm}y{i}', x + (0.22 + 0.04 * i) * s, y + (0.32 + 0.03 * (i % 2)) * s, 0.03 * s, clay('#FFD23A'), z0=0.12 * s)


def ic_book(nm, x, y, s, col=None):
    c = col or '#2F86E0'
    tile(nm + 'pg', round_rect_pts(x - 0.27 * s, y - 0.4 * s, x + 0.34 * s, y + 0.36 * s, 0.03 * s), 0.1 * s, clay(CREAM), bevel=0.02 * s)
    tile(nm + 'cv', round_rect_pts(x - 0.34 * s, y - 0.42 * s, x + 0.3 * s, y + 0.42 * s, 0.05 * s), 0.07 * s, clay(c), z0=0.1 * s, bevel=0.025 * s)
    tile(nm + 'sp', round_rect_pts(x - 0.34 * s, y - 0.42 * s, x - 0.24 * s, y + 0.42 * s, 0.04 * s), 0.08 * s, clay(c, var=0.12), z0=0.1 * s, bevel=0.025 * s)
    tile(nm + 'lb', round_rect_pts(x - 0.14 * s, y + 0.08 * s, x + 0.2 * s, y + 0.24 * s, 0.03 * s), 0.02 * s, clay('#FFFFFF'), z0=0.17 * s, bevel=0.01 * s)


def ic_ball(nm, x, y, s, col=None):
    pebble(nm + 'b', x, y, 0.38 * s, 0.38 * s, 0.2 * s, clay(col or '#2F86E0', sss=0.2))
    snake(nm + 's', [(x - 0.36 * s * math.cos(t), y + 0.36 * s * math.sin(t) * 0.35 + 0.05 * s) for t in [R(160 - 140 * i / 10) for i in range(11)]], 0.05 * s, clay('#FFFFFF'), z0=0.12 * s)
    snake(nm + 't', [(x + 0.1 * s + 0.22 * s * math.cos(t), y - 0.12 * s + 0.22 * s * math.sin(t)) for t in [R(100 + 120 * i / 10) for i in range(11)]], 0.04 * s, clay('#FFC83A'), z0=0.13 * s)


def ic_kuih(nm, x, y, s, col=None):
    cols = ['#E8457A', '#FBE3C8', '#E8457A', '#FBE3C8', '#E8457A', '#7A3E2A'] if not col else [col, CREAM] * 3
    w = 0.13 * s
    x0 = x - 3 * w
    for i, c in enumerate(cols):
        tile(f'{nm}{i}', round_rect_pts(x0 + i * w, y - 0.32 * s, x0 + (i + 1) * w + 0.004, y + 0.32 * s, 0.03 * s), 0.16 * s, clay(c, sss=0.3), bevel=0.02 * s)


def ic_pencil(nm, x, y, s, col=None, length=None):
    L = length if length is not None else 0.95 * s
    hw = 0.085 * s
    x0, x1 = x - L / 2, x + L / 2
    tip = 0.2 * s
    tile(nm + 'e', round_rect_pts(x0, y - hw, x0 + 0.12 * s, y + hw, 0.04 * s), 0.12 * s, clay('#F59AB0'), bevel=0.03 * s)
    tile(nm + 'm', [(x0 + 0.11 * s, y - hw - 0.01 * s), (x0 + 0.17 * s, y - hw - 0.01 * s), (x0 + 0.17 * s, y + hw + 0.01 * s), (x0 + 0.11 * s, y + hw + 0.01 * s)], 0.13 * s, metal('#C9CDD3'), bevel=0.02 * s)
    tile(nm + 'b', [(x0 + 0.17 * s, y - hw), (x1 - tip, y - hw), (x1 - tip, y + hw), (x0 + 0.17 * s, y + hw)], 0.12 * s, clay(col or '#FFC83A'), bevel=0.03 * s)
    tile(nm + 't', [(x1 - tip, y - hw), (x1 - 0.05 * s, y - 0.025 * s), (x1 - 0.05 * s, y + 0.025 * s), (x1 - tip, y + hw)], 0.1 * s, clay('#EBC08F'), bevel=0.025 * s)
    tile(nm + 'g', [(x1 - 0.06 * s, y - 0.028 * s), (x1, y), (x1 - 0.06 * s, y + 0.028 * s)], 0.06 * s, clay('#33363A'), bevel=0.01 * s)


def ic_marble(nm, x, y, s, col=None):
    bead(nm, x, y, 0.3 * s, gloss(col or '#2F86E0'), squash=0.95)
    snake(nm + 'sw', [(x - 0.15 * s, y - 0.1 * s), (x, y + 0.04 * s), (x + 0.14 * s, y + 0.12 * s)], 0.035 * s, gloss('#FFFFFF'), z0=0.38 * s)


def ic_car(nm, x, y, s, col=None):
    c = clay(col or '#F2603F', sss=0.2)
    tile(nm + 'b', round_rect_pts(x - 0.45 * s, y - 0.16 * s, x + 0.45 * s, y + 0.1 * s, 0.08 * s), 0.12 * s, c, bevel=0.04 * s)
    tile(nm + 'c', round_rect_pts(x - 0.24 * s, y + 0.04 * s, x + 0.2 * s, y + 0.32 * s, 0.09 * s), 0.11 * s, c, bevel=0.04 * s)
    tile(nm + 'w1', round_rect_pts(x - 0.18 * s, y + 0.1 * s, x - 0.04 * s, y + 0.26 * s, 0.03 * s), 0.02 * s, clay('#BFE3F7'), z0=0.11 * s, bevel=0.01 * s)
    tile(nm + 'w2', round_rect_pts(x + 0.0 * s, y + 0.1 * s, x + 0.14 * s, y + 0.26 * s, 0.03 * s), 0.02 * s, clay('#BFE3F7'), z0=0.11 * s, bevel=0.01 * s)
    for i, wx in enumerate((-0.26, 0.26)):
        bead(f'{nm}wh{i}', x + wx * s, y - 0.17 * s, 0.12 * s, clay('#2A2D31'), z0=0.04 * s)
        bead(f'{nm}hb{i}', x + wx * s, y - 0.17 * s, 0.05 * s, metal('#C9CDD3'), z0=0.17 * s)


def ic_egg(nm, x, y, s, col=None):
    pebble(nm, x, y, 0.27 * s, 0.36 * s, 0.17 * s, clay(col or '#FFF1DC', sss=0.3))


def ic_sweet(nm, x, y, s, col=None):
    c = clay(col or '#E0559A', sss=0.25)
    pebble(nm + 'b', x, y, 0.24 * s, 0.2 * s, 0.13 * s, c)
    tile(nm + 'l', [(x - 0.2 * s, y), (x - 0.46 * s, y + 0.18 * s), (x - 0.42 * s, y - 0.18 * s)], 0.06 * s, c, bevel=0.025 * s)
    tile(nm + 'r', [(x + 0.2 * s, y), (x + 0.42 * s, y + 0.18 * s), (x + 0.46 * s, y - 0.18 * s)], 0.06 * s, c, bevel=0.025 * s)
    snake(nm + 's', [(x - 0.12 * s, y + 0.12 * s), (x + 0.12 * s, y - 0.12 * s)], 0.03 * s, clay('#FFFFFF'), z0=0.18 * s)


def ic_cookie(nm, x, y, s, col=None):
    disc(nm, x, y, 0.4 * s, 0.1 * s, clay(col or '#D9A35E', sss=0.15), bevel=0.04 * s)
    for i, (a, rr) in enumerate([(20, 0.2), (130, 0.22), (250, 0.18), (320, 0.26), (80, 0.05), (190, 0.3)]):
        pebble(f'{nm}c{i}', x + rr * s * math.cos(R(a)), y + rr * s * math.sin(R(a)), 0.05 * s, 0.045 * s, 0.03 * s, clay('#5A3420'), z0=0.09 * s)


def ic_balloon(nm, x, y, s, col=None):
    c = clay(col or '#2F86E0', sss=0.2)
    pebble(nm + 'b', x, y + 0.1 * s, 0.28 * s, 0.34 * s, 0.17 * s, c)
    tile(nm + 'k', [(x - 0.05 * s, y - 0.27 * s), (x + 0.05 * s, y - 0.27 * s), (x, y - 0.2 * s)], 0.05 * s, c, bevel=0.015 * s)
    snake(nm + 's', [(x, y - 0.27 * s), (x + 0.06 * s, y - 0.36 * s), (x - 0.03 * s, y - 0.45 * s), (x + 0.02 * s, y - 0.52 * s)], 0.012 * s, clay('#5C6A63'))


def ic_cube(nm, x, y, s, col=None):
    tile(nm, round_rect_pts(x - 0.36 * s, y - 0.36 * s, x + 0.36 * s, y + 0.36 * s, 0.06 * s), 0.3 * s, clay(col or '#2F86E0', sss=0.15), bevel=0.05 * s)


def ic_dot(nm, x, y, s, col=None):
    bead(nm, x, y, 0.3 * s, clay(col or '#F2603F', sss=0.15), squash=0.75)


ICONS = dict(apple=ic_apple, durian=ic_durian, rambutan=ic_rambutan, star=ic_star, fish=ic_fish, flower=ic_flower,
             book=ic_book, ball=ic_ball, kuih=ic_kuih, pencil=ic_pencil, marble=ic_marble, car=ic_car, egg=ic_egg,
             sweet=ic_sweet, cookie=ic_cookie, balloon=ic_balloon, cube=ic_cube, dot=ic_dot)


def icon(kind, nm, x, y, s, col=None):
    ICONS[kind](nm, x, y, s, col)


# ------------------------------------------------------------------ pictograph
def picto(sp, samples):
    rows = sp['rows']
    maxn = max(r['n'] for r in rows)
    labw = sp.get('labw', 3.4)
    s = min(0.92, (BW - labw - 1.4) / maxn / 1.08)
    step = s * 1.08
    rowh = max(0.95, s * 1.22)
    hh = max(BW * 0.4, len(rows) * rowh + 2.2 + (0.6 if sp.get('title') else 0))
    w, hp = px(hh)
    B.new_sheet(w, hp, samples=samples, level='primary')
    x_lab = -BW / 2 + 0.6
    x_div = x_lab + labw
    y0 = hh / 2 - 0.8 - (0.6 if sp.get('title') else 0)
    if sp.get('title'):
        text('title', sp['title'], 0, hh / 2 - 0.55, size=0.46, anchor='c', upright=True)
    lc = ink('#B9C4BE')
    for i, r in enumerate(rows):
        yc = y0 - (i + 0.5) * rowh
        text(f'lab{i}', r['label'], x_lab + 0.1, yc, size=0.44, anchor='e', upright=True)
        for j in range(r['n']):
            icon(r.get('icon', sp['icon']), f'r{i}_{j}', x_div + 0.35 + s / 2 + j * step, yc, s, r.get('color', sp.get('color')))
        stroke(f'rl{i}', [(x_lab - 0.2, yc - rowh / 2), (BW / 2 - 0.4, yc - rowh / 2)], 0.025, lc)
    stroke('top', [(x_lab - 0.2, y0), (BW / 2 - 0.4, y0)], 0.025, lc)
    stroke('div', [(x_div, y0), (x_div, y0 - len(rows) * rowh)], 0.03, lc)
    if sp.get('key'):
        yk = y0 - len(rows) * rowh - 0.62
        icon(sp['icon'], 'key', x_lab + s / 2, yk, s * 0.85, sp.get('color'))
        text('keyt', sp['key'], x_lab + s + 0.25, yk, size=0.44, anchor='e', upright=True)


# ------------------------------------------------------------------ counting groups and arrays
def count(sp, samples):
    groups = sp.get('groups') or [dict(n=sp['n'], icon=sp.get('icon', 'apple'), cols=sp.get('cols'))]
    s = sp.get('s', 0.9)
    layout = []
    for g in groups:
        n = g['n']
        cols = g.get('cols') or (n if n <= 5 else (5 if n <= 10 else 5))
        rws = (n + cols - 1) // cols
        layout.append((g, cols, rws))
    gap = sp.get('gap', 1.0)
    step = s * 1.1
    widths = [cols * step for g, cols, rws in layout]
    total = sum(widths) + gap * (len(layout) - 1) + sum(0.8 for g in groups[:-1] if sp.get('ops'))
    if total > BW - 1.0:
        k = (BW - 1.0) / total
        s *= k
        step *= k
        widths = [w_ * k for w_ in widths]
        gap *= k
    hmax = max(rws for g, cols, rws in layout) * step
    hh = max(BW * 0.36, hmax + 1.6 + (0.6 if any(g.get('label') for g in groups) else 0))
    w, hp = px(hh)
    B.new_sheet(w, hp, samples=samples, level='primary')
    opw = 0.8 if sp.get('ops') else 0
    total = sum(widths) + (gap + opw) * (len(layout) - 1)
    x = -total / 2
    yt = hmax / 2 + (0.3 if any(g.get('label') for g in groups) else 0)
    for gi, ((g, cols, rws), wd) in enumerate(zip(layout, widths)):
        cross = g.get('cross', 0)
        for j in range(g['n']):
            r_, c_ = divmod(j, cols)
            cx = x + (c_ + 0.5) * step
            cy = yt - (r_ + 0.5) * step
            icon(g.get('icon', 'apple'), f'g{gi}_{j}', cx, cy, s, g.get('color'))
            if j >= g['n'] - cross:
                m = clay('#1E2A25', sss=0.05)
                d = s * 0.42
                snake(f'x{gi}_{j}a', [(cx - d, cy - d), (cx + d, cy + d)], 0.04 * s, m, z0=0.22 * s)
                snake(f'x{gi}_{j}b', [(cx - d, cy + d), (cx + d, cy - d)], 0.04 * s, m, z0=0.22 * s)
        if g.get('ring'):
            hx, hy = wd / 2 + 0.15, rws * step / 2 + 0.15
            cx, cy = x + wd / 2, yt - rws * step / 2
            pts = [(cx + hx * math.copysign(abs(math.cos(t)) ** 0.6, math.cos(t)), cy + hy * math.copysign(abs(math.sin(t)) ** 0.6, math.sin(t))) for t in [2 * math.pi * i / 72 for i in range(72)]]
            snake(f'ring{gi}', pts, 0.05, clay(B.SERIES[gi % 3 + 1]), closed=True)
        if g.get('label'):
            text(f'gl{gi}', g['label'], x + wd / 2, yt - rws * step - 0.3, size=0.46, anchor='s', upright=True)
        x += wd
        if gi < len(layout) - 1:
            if sp.get('ops'):
                text(f'op{gi}', sp['ops'][gi], x + (gap + opw) / 2, 0, size=0.7, anchor='c', upright=True)
            x += gap + opw


# ------------------------------------------------------------------ money (stylised Malaysian notes and coins)
NOTE = {1: '#3D78C9', 5: '#3F9A5B', 10: '#D9463E', 20: '#F08A2C', 50: '#2E9C9A', 100: '#8A5BB8'}
COIN = {5: (0.5, '#C9CDD3'), 10: (0.57, '#C9CDD3'), 20: (0.64, '#D9B65A'), 50: (0.71, '#C9CDD3')}


def _tint(hexcol, k):
    h = hexcol.lstrip('#')
    c = [int(h[i:i + 2], 16) for i in (0, 2, 4)]
    return '#%02X%02X%02X' % tuple(int(v + (255 - v) * k) for v in c)


def note(nm, x, y, val, w=3.1):
    """A stylised ringgit note: the note's colour, a pale window with a hibiscus,
    the value large. (Not a copy of any real design.)"""
    h = w * 0.5
    c = NOTE[val]
    tile(nm, round_rect_pts(x - w / 2, y - h / 2, x + w / 2, y + h / 2, 0.12), 0.07, clay(c, sss=0.12, prints=0.2), bevel=0.03)
    pw = w * 0.34
    tile(nm + 'p', round_rect_pts(x - w / 2 + 0.14, y - h / 2 + 0.14, x - w / 2 + 0.14 + pw, y + h / 2 - 0.14, 0.12), 0.03, clay(_tint(c, 0.62), sss=0.1, prints=0.1), z0=0.07, bevel=0.012)
    ic_flower(nm + 'f', x - w / 2 + 0.14 + pw / 2, y, pw * 0.92, '#E23B4E' if val not in (10, 20) else '#FFFFFF')
    for i in range(3):
        yy = y - h / 2 + 0.3 + i * 0.16
        stroke(f'{nm}g{i}', [(x - 0.05, yy), (x + w / 2 - 0.25, yy)], 0.03, ink(_tint(c, 0.4)), z=0.074)
    text(nm + 't', f'RM{val}', x + w * 0.19, y + 0.12, size=0.62 * w / 3.1, anchor='c', z=0.075, col='#FFFFFF', upright=True, fixed=True)
    text(nm + 'c', str(val), x + w / 2 - 0.2, y + h / 2 - 0.18, size=0.3 * w / 3.1, anchor='sw', z=0.075, col='#FFFFFF', upright=True, fixed=True)


def coin(nm, x, y, val):
    r, c = COIN[val]
    m = metal(c)
    disc(nm, x, y, r, 0.1, m, bevel=0.035)
    pts = [(x + (r - 0.07) * math.cos(2 * math.pi * i / 48), y + (r - 0.07) * math.sin(2 * math.pi * i / 48)) for i in range(48)]
    snake(nm + 'rim', pts, 0.022, m, closed=True, z0=0.08)
    text(nm + 't', str(val), x, y + 0.07 * r / 0.5, size=0.46 * r / 0.5, anchor='c', z=0.105, col='#3A3F45', upright=True, fixed=True)
    text(nm + 's', 'sen', x, y - 0.22 * r / 0.5, size=0.24 * r / 0.5, anchor='c', z=0.105, col='#3A3F45', upright=True, fixed=True)


def money(sp, samples):
    items = sp['items']
    notes = [int(i[2:]) for i in items if i.startswith('RM')]
    coins = [int(i[:-1]) for i in items if i.endswith('s')]
    nw = 3.4
    per_row = 4
    note_rows = (len(notes) + per_row - 1) // per_row
    coin_rows = 1 if coins else 0
    hh = max(BW * 0.34, note_rows * 2.0 + coin_rows * 1.8 + 0.9)
    w, hp = px(hh)
    B.new_sheet(w, hp, samples=samples, level='primary')
    y = hh / 2 - 0.5
    for r in range(note_rows):
        row = notes[r * per_row:(r + 1) * per_row]
        tot = len(row) * nw + (len(row) - 1) * 0.35
        for j, v in enumerate(row):
            note(f'n{r}_{j}', -tot / 2 + nw / 2 + j * (nw + 0.35), y - 0.9, v, nw)
        y -= 2.0
    if coins:
        widths = [COIN[v][0] * 2 for v in coins]
        tot = sum(widths) + 0.3 * (len(coins) - 1)
        x = -tot / 2
        for j, v in enumerate(coins):
            coin(f'c{j}', x + COIN[v][0], y - 0.85, v)
            x += COIN[v][0] * 2 + 0.3


# ------------------------------------------------------------------ clocks
def clock_face(nm, cx, cy, r, h, m, rim=None, label=None, ticks=True):
    face = clay('#FFF8EC', sss=0.2, prints=0.15)
    disc(nm + 'f', cx, cy, r, 0.12, face, bevel=0.05)
    pts = [(cx + r * math.cos(2 * math.pi * i / 96), cy + r * math.sin(2 * math.pi * i / 96)) for i in range(96)]
    snake(nm + 'rim', pts, 0.16, clay(rim or B.SERIES[0], sss=0.2), closed=True)
    tm = ink(B.INK)
    for i in range(60):
        a = R(90 - 6 * i)
        big = i % 5 == 0
        r0 = r - (0.32 if big else 0.2)
        stroke(f'{nm}t{i}', [(cx + r0 * math.cos(a), cy + r0 * math.sin(a)), (cx + (r - 0.12) * math.cos(a), cy + (r - 0.12) * math.sin(a))], 0.05 if big else 0.025, tm, z=0.125)
    for i in range(1, 13):
        a = R(90 - 30 * i)
        text(f'{nm}n{i}', str(i), cx + (r - 0.72) * math.cos(a), cy + (r - 0.72) * math.sin(a), size=0.48 * r / 2.6, anchor='c', z=0.125, upright=True)
    ha = R(90 - 30 * ((h % 12) + m / 60))
    ma = R(90 - 6 * m)
    hm = clay(B.INK, sss=0.08)
    snake(nm + 'hh', [(cx - 0.2 * math.cos(ha), cy - 0.2 * math.sin(ha)), (cx + r * 0.5 * math.cos(ha), cy + r * 0.5 * math.sin(ha))], 0.1, hm, z0=0.12)
    snake(nm + 'mh', [(cx - 0.25 * math.cos(ma), cy - 0.25 * math.sin(ma)), (cx + r * 0.76 * math.cos(ma), cy + r * 0.76 * math.sin(ma))], 0.065, clay(B.SERIES[1], sss=0.15), z0=0.2)
    bead(nm + 'c', cx, cy, 0.13, clay(B.SERIES[3]), z0=0.24)
    if label:
        text(nm + 'l', label, cx, cy - r - 0.35, size=0.46, anchor='s', upright=True)


def clock(sp, samples):
    clocks = sp.get('clocks') or [dict(h=sp['h'], m=sp['m'], label=sp.get('label'))]
    n = len(clocks)
    r = min(2.9, (BW - 1.5) / n / 2 - 0.4)
    lab = any(c.get('label') for c in clocks)
    hh = 2 * r + 1.3 + (0.7 if lab else 0)
    w, hp = px(hh)
    B.new_sheet(w, hp, samples=samples, level='primary')
    span = BW / n
    for i, c in enumerate(clocks):
        clock_face(f'c{i}', -BW / 2 + span * (i + 0.5), (0.35 if lab else 0), r, c['h'], c['m'], rim=B.SERIES[[0, 1, 2][i % 3]], label=c.get('label'))
        if i < n - 1 and sp.get('arrow'):
            x0 = -BW / 2 + span * (i + 0.5) + r + 0.3
            arrow(f'ca{i}', [(x0, 0.35), (x0 + span - 2 * r - 0.6, 0.35)], 0.06, B.INK2)


SEG = {'0': 'abcdef', '1': 'bc', '2': 'abged', '3': 'abgcd', '4': 'fgbc', '5': 'afgcd', '6': 'afgedc', '7': 'abc', '8': 'abcdefg', '9': 'abcdfg', '-': 'g'}


def digital(sp, samples):
    times = sp['times'] if 'times' in sp else [sp['t']]
    hh = BW * 0.36
    w, hp = px(hh)
    B.new_sheet(w, hp, samples=samples, level=sp.get('level', 'primary'))
    n = len(times)
    span = BW / n
    for ti, t in enumerate(times):
        cx = -BW / 2 + span * (ti + 0.5)
        dw, dh = 0.8, 1.5
        chars = list(t)
        tw = sum(0.42 if ch == ':' else dw + 0.32 for ch in chars)
        bw = tw + 1.0
        tile(f'case{ti}', round_rect_pts(cx - bw / 2, -1.35, cx + bw / 2, 1.35, 0.35), 0.22, clay('#2B3A34', sss=0.08), bevel=0.08)
        tile(f'scr{ti}', round_rect_pts(cx - bw / 2 + 0.28, -1.07, cx + bw / 2 - 0.28, 1.07, 0.18), 0.03, clay('#18231F', sss=0.02), z0=0.22, bevel=0.02)
        lit = B.C.clay('Lit', '#B8F25A', sss=0.3, emit='#9FE84A', emit_strength=1.2)
        x = cx - tw / 2
        z0 = 0.25
        for j, ch in enumerate(chars):
            if ch == ':':
                for k_, yy in enumerate((0.35, -0.35)):
                    bead(f'col{ti}_{j}{k_}', x + 0.21, yy, 0.09, lit, z0=z0)
                x += 0.42
                continue
            segs = {'a': [(0.08, 1), (0.92, 1)], 'b': [(1, 0.92), (1, 0.08)], 'c': [(1, -0.08), (1, -0.92)], 'd': [(0.08, -1), (0.92, -1)],
                    'e': [(0, -0.08), (0, -0.92)], 'f': [(0, 0.92), (0, 0.08)], 'g': [(0.08, 0), (0.92, 0)]}
            for sname in SEG.get(ch, ''):
                p0, p1 = segs[sname]
                snake(f'seg{ti}_{j}{sname}', [(x + p0[0] * dw, p0[1] * dh / 2), (x + p1[0] * dw, p1[1] * dh / 2)], 0.075, lit, z0=z0)
            x += dw + 0.32
        if sp.get('labels'):
            text(f'dl{ti}', sp['labels'][ti], cx, -1.6, size=0.44, anchor='s', upright=True)


# ------------------------------------------------------------------ fraction pictures
def frac_shape(nm, it, cx, cy, size, col):
    on = clay(colour(col if col is not None else 0), sss=0.2)
    off = clay(CREAM, sss=0.25)
    shp = it.get('shape', 'circle')
    sh = it.get('shaded', 0)
    shaded = set(range(sh)) if isinstance(sh, int) else set(sh)
    g = 0.05
    th = 0.16
    if shp == 'circle':
        n = it['n']
        r = size / 2
        for i in range(n):
            a1 = 90 - 360 * i / n
            a0 = a1 - 360 / n
            mid = R((a0 + a1) / 2)
            ox, oy = cx + math.cos(mid) * g, cy + math.sin(mid) * g
            st = max(3, int(360 / n / 4))
            pts = [(ox, oy)] + [(ox + r * math.cos(R(a1 - (a1 - a0) * t / st)), oy + r * math.sin(R(a1 - (a1 - a0) * t / st))) for t in range(st + 1)]
            if n == 1:
                pts = [(cx + r * math.cos(2 * math.pi * t / 64), cy + r * math.sin(2 * math.pi * t / 64)) for t in range(64)]
            tile(f'{nm}{i}', pts, th, on if i in shaded else off, bevel=0.05)
    elif shp in ('rect', 'bar', 'square', 'grid'):
        rows = it.get('rows', 1)
        cols = it.get('cols', it.get('n', 1))
        if shp == 'bar':
            W_, H_ = size * 1.5, size * 0.42
        elif shp == 'square' or shp == 'grid':
            W_ = H_ = size
        else:
            W_, H_ = size * 1.15, size * 0.8
        cw, ch = W_ / cols, H_ / rows
        gg = 0.035 if rows * cols > 30 else g
        for r_ in range(rows):
            for c_ in range(cols):
                i = r_ * cols + c_
                x0 = cx - W_ / 2 + c_ * cw + gg / 2
                y1 = cy + H_ / 2 - r_ * ch - gg / 2
                tile(f'{nm}{i}', round_rect_pts(x0, y1 - ch + gg, x0 + cw - gg, y1, min(0.06, cw * 0.15)), th * (0.7 if rows * cols > 30 else 1), on if i in shaded else off, bevel=min(0.04, cw * 0.12))
    elif shp == 'tri':
        n = it['n']
        r = size * 0.62
        A = (cx, cy + r)
        Bp = (cx - r * 0.866, cy - r * 0.5)
        Cp = (cx + r * 0.866, cy - r * 0.5)
        if n == 2:
            M = ((Bp[0] + Cp[0]) / 2, (Bp[1] + Cp[1]) / 2)
            parts = [[A, Bp, M], [A, M, Cp]]
        elif n == 3:
            O = (cx, cy)
            parts = [[A, Bp, O], [Bp, Cp, O], [Cp, A, O]]
        else:
            ab = ((A[0] + Bp[0]) / 2, (A[1] + Bp[1]) / 2)
            bc = ((Bp[0] + Cp[0]) / 2, (Bp[1] + Cp[1]) / 2)
            ca = ((Cp[0] + A[0]) / 2, (Cp[1] + A[1]) / 2)
            parts = [[A, ab, ca], [ab, Bp, bc], [ca, bc, Cp], [ab, bc, ca]]
        for i, pp in enumerate(parts):
            mx_ = sum(p[0] for p in pp) / 3
            my_ = sum(p[1] for p in pp) / 3
            shr = [(p[0] + (mx_ - p[0]) * 0.06, p[1] + (my_ - p[1]) * 0.06) for p in pp]
            tile(f'{nm}{i}', shr, th, on if i in shaded else off, bevel=0.04)


def frac(sp, samples):
    items = sp['items'] if 'items' in sp else [sp]
    n = len(items)
    size = min(sp.get('size', 3.0), (BW - 1.2) / n - 0.9)
    lab = any(it.get('label') for it in items)
    tall = any('/' in str(it.get('label', '')) for it in items)
    hh = max(BW * 0.34, size * (0.9 if all(it.get('shape') == 'bar' for it in items) else 1.0) + 1.3 + ((1.5 if tall else 0.7) if lab else 0))
    w, hp = px(hh)
    B.new_sheet(w, hp, samples=samples, level=sp.get('level', 'primary'))
    span = BW / n
    for i, it in enumerate(items):
        cx = -BW / 2 + span * (i + 0.5)
        cy = (0.7 if tall else 0.3) if lab else 0
        frac_shape(f'f{i}', it, cx, cy, size, it.get('color', sp.get('color', 1)))
        if it.get('label'):
            text(f'fl{i}', it['label'], cx, cy - size / 2 - 0.45, size=0.5, anchor='s', upright=True)


# ------------------------------------------------------------------ measuring: ruler, weighing scale, measuring cylinder, balance
def ruler(sp, samples):
    cm = sp.get('cm', 15)
    u = (BW - 1.6) / (cm + 0.6)
    hh = BW * 0.36
    w, hp = px(hh)
    B.new_sheet(w, hp, samples=samples, level=sp.get('level', 'primary'))
    x0 = -BW / 2 + 0.8 + 0.3 * u
    X = lambda v: x0 + v * u
    ry0, ry1 = -hh / 2 + 0.6, -hh / 2 + 2.35
    tile('ruler', round_rect_pts(X(0) - 0.3 * u, ry0, X(cm) + 0.3 * u, ry1, 0.1), 0.12, clay('#F4D49A', sss=0.12, prints=0.2), bevel=0.04)
    tm = ink(B.INK)
    for i in range(cm * 10 + 1):
        v = i / 10
        L_ = 0.5 if i % 10 == 0 else (0.34 if i % 5 == 0 else 0.22)
        if not sp.get('mm', True) and i % 10:
            continue
        stroke(f't{i}', [(X(v), ry1 - 0.04), (X(v), ry1 - 0.04 - L_)], 0.03 if i % 10 == 0 else 0.018, tm, z=0.124)
        if i % 10 == 0:
            text(f'n{i}', str(i // 10), X(v), ry1 - 0.62, size=0.4, anchor='s', z=0.124, upright=True)
    text('unit', sp.get('unit', 'cm'), X(cm) - 0.05, ry0 + 0.32, size=0.32, anchor='w', z=0.124, col=B.INK2, upright=True)
    a, b = sp.get('from', 0), sp['to']
    yo = ry1 + 0.75
    obj = sp.get('obj', 'pencil')
    if obj == 'pencil':
        ic_pencil('obj', (X(a) + X(b)) / 2, yo, 2.2, sp.get('color'), length=X(b) - X(a))
    elif obj == 'ribbon':
        snake('obj', [(X(a), yo), (X(b), yo)], 0.14, clay(colour(sp.get('color', 5))))
    else:
        tile('obj', round_rect_pts(X(a), yo - 0.18, X(b), yo + 0.18, 0.12), 0.18, clay(colour(sp.get('color', 2))), bevel=0.06)
    for i, v in enumerate((a, b)):
        dashed(f'g{i}', [(X(v), yo - 0.25), (X(v), ry1 + 0.02)], 0.022, ink(B.INK2), dash=0.12, gap=0.08, printed=True)


def dial(sp, samples):
    mx, st = sp['max'], sp['step']
    minor = sp.get('minor', 5)
    hh = BW * 0.62
    w, hp = px(hh)
    B.new_sheet(w, hp, samples=samples, level=sp.get('level', 'primary'))
    cy = -0.3
    r = 3.0
    body = clay(sp.get('color', B.SERIES[0]), sss=0.15)
    tile('body', round_rect_pts(-3.8, cy - 3.75, 3.8, cy + 3.5, 0.9), 0.2, body, bevel=0.08)
    tile('plate', round_rect_pts(-3.2, cy + 3.45, 3.2, cy + 3.95, 0.2), 0.16, metal('#C9CDD3'), bevel=0.05)
    if sp.get('item'):
        icon(sp['item'], 'item', 0, cy + 4.0 + 0.0, 1.0, None)
    disc('face', 0, cy, r, 0.12, clay('#FFFDF6', sss=0.2, prints=0.1), z0=0.2, bevel=0.05)
    z = 0.325
    span = 330.0
    ang = lambda v: R(90 - span * v / mx)
    tm = ink(B.INK)
    nt = round(mx / st * minor)
    for i in range(nt + 1):
        v = mx * i / nt
        a = ang(v)
        big = i % minor == 0
        mid = minor % 2 == 0 and i % (minor // 2) == 0
        r0 = r - (0.5 if big else (0.38 if mid else 0.28))
        stroke(f't{i}', [(r0 * math.cos(a), cy + r0 * math.sin(a)), ((r - 0.14) * math.cos(a), cy + (r - 0.14) * math.sin(a))], 0.05 if big else 0.025, tm, z=z)
        if big:
            text(f'n{i}', fmt(v), (r - 0.9) * math.cos(a), cy + (r - 0.9) * math.sin(a), size=0.44, anchor='c', z=z, upright=True)
    text('u', sp.get('unit', 'kg'), 0, cy - 1.3, size=0.5, anchor='c', z=z, col=B.INK2, upright=True)
    a = ang(sp['value'])
    snake('needle', [(-0.4 * math.cos(a), cy - 0.4 * math.sin(a)), ((r - 0.3) * math.cos(a), cy + (r - 0.3) * math.sin(a))], 0.06, clay('#D93A2E', sss=0.1), z0=z)
    bead('hub', 0, cy, 0.18, metal('#9AA0A8'), z0=z + 0.05)


def beaker(sp, samples):
    mx, st = sp['max'], sp['step']
    minor = sp.get('minor', 1)
    hh = BW * 0.66
    w, hp = px(hh)
    B.new_sheet(w, hp, samples=samples, level=sp.get('level', 'primary'))
    x0, x1 = -1.6, 1.6
    yb, yt = -hh / 2 + 0.7, hh / 2 - 0.9
    ytop_scale = yt - 0.6
    Y = lambda v: yb + 0.25 + (ytop_scale - yb - 0.25) * v / mx
    flat_poly('glass', round_rect_pts(x0, yb, x1, yt, 0.25), z=0.0015, mat=film('#D7ECF7', 0.5))
    lv = Y(sp['value'])
    liq = sp.get('liquid', '#4FA3E8')
    flat_poly('liq', round_rect_pts(x0 + 0.06, yb + 0.06, x1 - 0.06, lv, 0.2)[:], z=0.002, mat=film(liq, 0.72))
    snake('surface', [(x0 + 0.12, lv), (x1 - 0.12, lv)], 0.05, clay(liq, sss=0.3))
    gm = clay('#BFDDEE', sss=0.35, rough=0.2)
    pts = [(x0 - 0.15, yt + 0.25), (x0, yt)] + [(x0 + 0.25 - 0.25 * math.cos(t), yb + 0.25 - 0.25 * math.sin(t)) for t in [R(90 * i / 8) for i in range(9)]] + \
          [(x1 - 0.25 + 0.25 * math.sin(t), yb + 0.25 - 0.25 * math.cos(t)) for t in [R(90 * i / 8) for i in range(9)]] + [(x1, yt)]
    snake('glassline', pts, 0.08, gm)
    tm = ink(B.INK)
    nt = round(mx / st * minor)
    for i in range(nt + 1):
        v = mx * i / nt
        big = i % minor == 0
        y = Y(v)
        stroke(f't{i}', [(x1 - (0.7 if big else 0.4), y), (x1 - 0.1, y)], 0.035 if big else 0.022, tm, z=0.004)
        if big and v > 0:
            text(f'n{i}', fmt(v), x1 + 0.3, y, size=0.42, anchor='e', upright=True)
    text('u', sp.get('unit', 'ml'), x1 + 0.3, Y(mx) + 0.7, size=0.44, anchor='e', col=B.INK2, upright=True)


def balance(sp, samples):
    hh = BW * 0.55
    w, hp = px(hh)
    B.new_sheet(w, hp, samples=samples, level='primary')
    tilt = sp.get('tilt', 0)
    a = R(-8 * tilt)
    wood = clay('#C98A4B', sss=0.1)
    yb = -hh / 2 + 0.6
    tile('base', [(-1.6, yb), (1.6, yb), (0.35, yb + 0.6), (-0.35, yb + 0.6)], 0.16, wood, bevel=0.05)
    snake('post', [(0, yb + 0.5), (0, 1.2)], 0.13, wood)
    L_ = 4.6
    pl = (-L_ * math.cos(a), 1.2 - L_ * math.sin(a))
    pr = (L_ * math.cos(a), 1.2 + L_ * math.sin(a))
    snake('beam', [pl, pr], 0.11, clay('#8A5A2E', sss=0.1), z0=0.05)
    bead('pivot', 0, 1.2, 0.2, metal('#C9CDD3'), z0=0.12)
    for side, p in (('l', pl), ('r', pr)):
        py_ = p[1] - 2.3
        for dx in (-1.1, 1.1):
            snake(f'str{side}{dx}', [p, (p[0] + dx, py_)], 0.02, clay('#5C6A63'))
        pan = [(p[0] - 1.45, py_), (p[0] + 1.45, py_)] + [(p[0] + 1.3 * math.cos(t), py_ - 0.55 * math.sin(t)) for t in [R(180 * i / 16) for i in range(17)]][::-1]
        pan = [(p[0] + 1.45 * math.cos(t), py_ - 0.55 * math.sin(t)) for t in [R(180 * i / 20) for i in range(21)]]
        tile(f'pan{side}', pan, 0.12, metal('#C9CDD3'), bevel=0.04)
        objs = sp.get('left' if side == 'l' else 'right', [])
        flat = [o_ for o_ in objs for _ in range(o_.get('n', 1))]
        n = len(flat)
        s = 0.75 if n <= 3 else 0.6
        for j, o_ in enumerate(flat):
            row, col_ = divmod(j, 3)
            cols = min(3, n - row * 3)
            x = p[0] + (col_ - (cols - 1) / 2) * s * 1.05
            icon(o_['icon'], f'o{side}{j}', x, py_ + s / 2 + 0.02 + row * s * 0.9, s, o_.get('color'))
        if sp.get('labels'):
            text(f'lab{side}', sp['labels'][0 if side == 'l' else 1], p[0], py_ - 0.85, size=0.44, anchor='s', upright=True)


# ------------------------------------------------------------------ growing patterns
def pattern(sp, samples):
    terms = sp['terms']
    typ = sp.get('type', 'dots')
    n = len(terms)
    hh = BW * sp.get('aspect', 0.42)
    w, hp = px(hh)
    B.new_sheet(w, hp, samples=samples, level=sp.get('level', 'primary'))
    span = BW / n
    for i, t in enumerate(terms):
        cx = -BW / 2 + span * (i + 0.5)
        cy = 0.35
        if t == '?':
            tile(f'q{i}', round_rect_pts(cx - 0.7, cy - 0.7, cx + 0.7, cy + 0.7, 0.2), 0.14, clay(B.LIME), bevel=0.05)
            text(f'qt{i}', '?', cx, cy, size=0.9, anchor='c', z=0.145, upright=True, fixed=True)
        elif typ == 'dots':
            shape = sp.get('shape', 'square')
            pts = []
            if shape == 'square':
                pts = [(c_, r_) for r_ in range(t) for c_ in range(t)]
            elif shape == 'tri':
                pts = [(c_ - r_ / 2, -r_ * 0.87) for r_ in range(t) for c_ in range(r_ + 1)]
            elif shape == 'rect':
                pts = [(c_, r_) for r_ in range(t) for c_ in range(t + 1)]
            elif shape == 'line':
                pts = [(c_, 0) for c_ in range(t)]
            elif shape == 'L':
                pts = [(0, r_) for r_ in range(t)] + [(c_, 0) for c_ in range(1, t)]
            xs_ = [p[0] for p in pts]
            ys_ = [p[1] for p in pts]
            sz = min(0.5, (span - 0.6) / max(1, max(xs_) - min(xs_) + 1), (hh - 2.2) / max(1, max(ys_) - min(ys_) + 1))
            ox = cx - (max(xs_) + min(xs_)) / 2 * sz
            oy = cy - (max(ys_) + min(ys_)) / 2 * sz
            for j, (a, b) in enumerate(pts):
                bead(f'd{i}_{j}', ox + a * sz, oy + b * sz, sz * 0.36, clay(colour(sp.get('color', 0)), sss=0.15), squash=0.75)
        elif typ == 'squares':
            # matchstick squares: in a row, or an n × n block when shape is 'square' (1, 4, 9, …)
            r_ = int(round(math.sqrt(t))) if sp.get('shape') == 'square' and int(round(math.sqrt(t))) ** 2 == t else 1
            c_ = t // r_
            L_ = min(1.15, (span - 0.7) / c_, (hh - 2.0) / r_)
            x0 = cx - c_ * L_ / 2
            y0 = cy - r_ * L_ / 2
            th = min(0.055, L_ * 0.07)
            hd = min(0.07, L_ * 0.09)
            gp = min(0.06, L_ * 0.08)
            m = clay('#E9C48B', sss=0.1)
            head = clay('#D93A2E', sss=0.15)
            k = 0
            for rr in range(r_):
                for j in range(c_ + 1):
                    xx = x0 + j * L_
                    snake(f'v{i}_{k}', [(xx, y0 + rr * L_ + gp), (xx, y0 + (rr + 1) * L_ - gp)], th, m)
                    bead(f'vh{i}_{k}', xx, y0 + (rr + 1) * L_ - gp, hd, head)
                    k += 1
            for rr in range(r_ + 1):
                for j in range(c_):
                    yy = y0 + rr * L_
                    snake(f'h{i}_{k}', [(x0 + j * L_ + gp, yy), (x0 + (j + 1) * L_ - gp, yy)], th, m)
                    bead(f'hh{i}_{k}', x0 + (j + 1) * L_ - gp, yy, hd, head)
                    k += 1
        lab = (sp.get('labels') or [None] * n)[i]
        if lab:
            text(f'l{i}', lab, cx, -hh / 2 + 0.55, size=0.44, anchor='c', upright=True)
