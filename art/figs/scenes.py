"""
KBAT scenes: pictures that show what is going on in a long problem, so a
student can see the situation before they untangle the words.

  stall     a market stall: trays of goods, price tags on sticks, a promotion board
  tank      glass tanks, jugs, glasses and bottles with water, measured
  plan      floor plans, gardens and fields from above, with dimensions and fences
  map       roads, places, bus stops and traffic lights (optionally on a grid)
  card      printed cards: timetables, bills, price lists, tax tables, plans
  balances  two pan balances side by side

Top-down scenes (plan, map, card) are laid out in their own units and then
fitted to the sheet; stall and tank are dioramas seen across the table, with
every label on a little plaque turned to face the camera.
"""
import bpy, math
from mathutils import Matrix, Vector
import board as B
from board import BW, text, snake, stroke, bead, dashed, flat_poly, tile, ink, clay, film, round_rect_pts, pebble, cone_tip
from kinds import fmt, colour, W_PX
import kinds as K
import kids as KD
import solids as SO

R = math.radians
WHITE = '#FFFFFF'
CREAM = '#FFFDF6'
LINE = '#DCD3C2'


# ------------------------------------------------------------------ grouping and fitting
def objs_with(prefix):
    return [o for o in bpy.data.objects if o.name.startswith(prefix)]


def move(objs, M):
    bpy.context.view_layer.update()
    for o in objs:
        o.matrix_world = M @ o.matrix_world


def content():
    return [o for o in bpy.data.objects if o.name not in ('Sheet', 'Cam', 'Sun') and o.type in ('MESH', 'CURVE', 'FONT')]


def bbox(objs):
    bpy.context.view_layer.update()
    xs, ys = [], []
    for o in objs:
        for c in o.bound_box:
            v = o.matrix_world @ Vector(c)
            xs.append(v.x)
            ys.append(v.y)
    return min(xs), min(ys), max(xs), max(ys)


def fit(pad=0.55, min_h=None, max_h=None):
    """Centre everything on the sheet, shrink it to fit the width, and size the
    picture's height to the content (top-down scenes only)."""
    objs = content()
    x0, y0, x1, y1 = bbox(objs)
    w, h = x1 - x0, y1 - y0
    k = min(1.0, (BW - 2 * pad) / w)
    if max_h:
        k = min(k, (max_h - 2 * pad) / h)
    move(objs, Matrix.Scale(k, 4) @ Matrix.Translation((-(x0 + x1) / 2, -(y0 + y1) / 2, 0)))
    hh = h * k + 2 * pad
    if min_h:
        hh = max(hh, min_h)
    bpy.context.scene.render.resolution_y = int(round(W_PX * hh / BW / 2)) * 2
    return k


def tall_sheet(level, paper=B.PAPER):
    """A sheet tall enough for anything; fit() crops the picture afterwards."""
    return B.new_sheet(W_PX, W_PX * 2, samples=_samples[0], level=level, paper=paper)


_samples = [48]


def place_text(nm, dx, dy):
    move(objs_with(nm + '_'), Matrix.Translation((dx, dy, 0)))


# ------------------------------------------------------------------ cards (timetables, bills, notices)
def card(gid, x, y, c):
    """A printed card whose top-left corner is at (x, y). Returns (w, h).
    c: title, color, head (header row), rows, align ('l'/'r' per column),
       hl (row indices to highlight), foot, size, width (minimum)."""
    sz = c.get('size', 0.4)
    k = B.S.k
    rows = [list(r) for r in c.get('rows', [])]
    head = c.get('head')
    allrows = ([head] if head else []) + rows
    ncol = max([len(r) for r in allrows] or [1])
    align = c.get('align') or (['l'] + ['r'] * (ncol - 1))
    widths = [0.0] * ncol
    cells = []
    z = 0.17
    for ri, r in enumerate(allrows):
        is_head = head is not None and ri == 0
        for ci, s in enumerate(r):
            if s is None or s == '':
                continue
            nm = f'{gid}|c{ri}x{ci}'
            t = text(nm, str(s), 0, 0, size=sz * (0.86 if is_head else 1.0), anchor='e', upright=True,
                     col=B.INK2 if is_head else B.INK, z=z)
            widths[ci] = max(widths[ci], t['w'])
            cells.append((ri, ci, nm, t['w']))
    gapc = 0.55 * k * sz / 0.36
    padx = 0.42
    row_h = sz * k * 1.62
    body_w = sum(widths) + gapc * (ncol - 1)
    title = c.get('title')
    tsz = sz * 1.1
    tw = 0
    if title:
        t = text(f'{gid}|title', title, 0, 0, size=tsz, anchor='e', upright=True, col=WHITE, z=z + 0.02)
        tw = t['w']
    foot = c.get('foot')
    fw = 0
    if foot:
        t = text(f'{gid}|foot', foot, 0, 0, size=sz * 0.82, anchor='e', upright=True, col=B.INK2, z=z)
        fw = t['w']
    w = max(body_w, tw, fw, c.get('width', 0)) + 2 * padx
    # stretch the last gap so the right column lines up with the edge
    extra = w - 2 * padx - body_w
    band = (tsz * k * 1.9) if title else 0
    nrows = len(allrows)
    h = band + 0.28 + nrows * row_h + (sz * k * 1.5 if foot else 0) + 0.25
    col = colour(c.get('color', 1))
    tile(f'{gid}|slab', round_rect_pts(x, y - h, x + w, y, 0.32), 0.12, clay(c.get('paper', CREAM), sss=0.08, prints=0.15), bevel=0.04)
    if title:
        tile(f'{gid}|band', round_rect_pts(x + 0.08, y - band, x + w - 0.08, y - 0.08, 0.26), 0.04, clay(col, sss=0.12, prints=0.2), z0=0.12, bevel=0.015)
        place_text(f'{gid}|title', x + padx, y - band / 2 - 0.04)
    xs = []
    cx = x + padx
    for ci in range(ncol):
        xs.append(cx)
        cx += widths[ci] + gapc + (extra / (ncol - 1) if ncol > 1 else 0)
    y_row0 = y - band - 0.28
    hl = set(c.get('hl', []))
    for ri in range(nrows):
        yc = y_row0 - (ri + 0.5) * row_h
        if (ri - (1 if head else 0)) in hl and not (head and ri == 0):
            flat_poly(f'{gid}|hl{ri}', round_rect_pts(x + 0.14, yc - row_h / 2 + 0.03, x + w - 0.14, yc + row_h / 2 - 0.03, 0.12), z=0.125, mat=ink(B.SOFT.get(col, '#FFE9A8')))
        if ri < nrows - 1:
            stroke(f'{gid}|ln{ri}', [(x + 0.25, yc - row_h / 2), (x + w - 0.25, yc - row_h / 2)], 0.02 if not (head and ri == 0) else 0.035, ink(LINE), z=0.124)
    for ri, ci, nm, tw_ in cells:
        yc = y_row0 - (ri + 0.5) * row_h
        a = align[ci] if ci < len(align) else 'l'
        last = ci == ncol - 1
        if a == 'r':
            right = (x + w - padx) if last else (xs[ci] + widths[ci])
            px_ = right - tw_
        elif a == 'c':
            px_ = xs[ci] + (widths[ci] - tw_) / 2
        else:
            px_ = xs[ci]
        place_text(nm, px_, yc)
    if foot:
        place_text(f'{gid}|foot', x + padx, y_row0 - nrows * row_h - sz * k * 0.75)
    return w, h


def card_kind(sp, samples):
    _samples[0] = samples
    tall_sheet(sp.get('level', 'secondary'), paper=sp.get('paper', B.PAPER))
    cards = sp['cards']
    gap = 0.6
    if sp.get('stack') == 'col':
        y = 0
        for i, c in enumerate(cards):
            w, h = card(f'k{i}', 0, y, c)
            y -= h + gap
    else:
        x = 0
        for i, c in enumerate(cards):
            w, h = card(f'k{i}', x, 0, c)
            x += w + gap
    fit(pad=0.5)


# ------------------------------------------------------------------ plans: rooms, gardens, fields from above
FILL = {'floor': '#EFDDBC', 'tiles': '#F6F1E7', 'grass': '#86C46D', 'water': '#5FB6EA', 'path': '#D3CCBF',
        'wood': '#C98A4B', 'sand': '#EBD39A', 'carpet': '#6C9BE0', 'soil': '#A0714C', 'flowers': '#F28CA8',
        'concrete': '#DAD5CC', 'court': '#3FA27A', 'cupboard': '#B98252', 'bed': '#E07A5F', 'pond': '#5FB6EA',
        'veg': '#5DA94A', 'roof': '#E36B4E'}


def fill_mat(f):
    if f in ('water', 'pond'):
        return clay(FILL[f], gloss=True, sss=0.12, prints=0.05)
    return clay(FILL.get(f, f), sss=0.14, prints=0.28)


def circle_pts(cx, cy, r, a0=0, a1=360, n=96, centre=False):
    full = abs(a1 - a0) >= 360
    m = n if full else max(8, int(n * abs(a1 - a0) / 360))
    pts = [(cx + r * math.cos(R(a0 + (a1 - a0) * i / m)), cy + r * math.sin(R(a0 + (a1 - a0) * i / m))) for i in range(m if full else m + 1)]
    if centre and not full:
        pts.append((cx, cy))
    return pts


def area_pts(a, s):
    if 'rect' in a:
        x0, y0, x1, y1 = a['rect']
        pts = [(x0, y0), (x1, y0), (x1, y1), (x0, y1)]
    elif 'circle' in a:
        cx, cy, r = a['circle']
        pts = circle_pts(cx, cy, r, a.get('a0', 0), a.get('a1', 360), centre=a.get('sector', True))
    else:
        pts = [tuple(p) for p in a['pts']]
    return [(x * s, y * s) for x, y in pts]


def dim(nm, a, b, label, s, off=0.7, side=1, size=0.4, col=B.INK):
    """An architect's dimension line beside the edge a→b (metres), label outside."""
    ax, ay = a[0] * s, a[1] * s
    bx, by = b[0] * s, b[1] * s
    L = math.hypot(bx - ax, by - ay)
    nx, ny = -(by - ay) / L * side, (bx - ax) / L * side
    o = off
    p, q = (ax + nx * o, ay + ny * o), (bx + nx * o, by + ny * o)
    m = ink(B.INK2)
    stroke(nm + 'l', [p, q], 0.035, m, z=0.3)
    for i, (e, f) in enumerate(((a, p), (b, q))):
        stroke(f'{nm}e{i}', [(e[0] * s + nx * 0.15, e[1] * s + ny * 0.15), (f[0] + nx * 0.18, f[1] + ny * 0.18)], 0.022, m, z=0.3)
    dx, dy = (bx - ax) / L, (by - ay) / L
    for i, c in enumerate((p, q)):
        sg = 1 if i == 0 else -1
        B.ink_tri(f'{nm}t{i}', c[0], c[1], math.degrees(math.atan2(-dy * sg, -dx * sg)), 0.22, 0.3, m).location.z = 0.3
    mx, my = (p[0] + q[0]) / 2, (p[1] + q[1]) / 2
    text(nm + 'x', label, mx + nx * 0.12, my + ny * 0.12, size=size, anchor=B.compass(nx, ny), upright=True, pill=B.PAPER, z=0.32, col=col)


def pin(nm, x, y, label=None, color=0, size=0.42, side='n', z0=0.0):
    c = colour(color)
    bead(nm + 'h', x, y, 0.28, clay(c, gloss=True, sss=0.15), z0=z0 + 0.05)
    bead(nm + 'd', x, y, 0.1, clay(WHITE, sss=0.1), z0=z0 + 0.42)
    if label:
        dx, dy = {'n': (0, 0.42), 's': (0, -0.42), 'e': (0.42, 0), 'w': (-0.42, 0)}[side]
        text(nm + 'l', label, x + dx, y + dy, size=size, anchor=side, upright=True, pill=B.PAPER, z=0.5)


def fence(nm, pts, s, every=None, closed=False):
    P = [(x * s, y * s) for x, y in pts]
    if closed:
        P = P + [P[0]]
    wood = clay('#B07A45', sss=0.1)
    snake(nm + 'r', P, 0.06, wood, z0=0.12)
    total = sum(math.hypot(b[0] - a[0], b[1] - a[1]) for a, b in zip(P, P[1:]))
    step = every * s if every else max(0.55, total / 40)
    j = 0
    for a, b in zip(P, P[1:]):
        L = math.hypot(b[0] - a[0], b[1] - a[1])
        n = max(1, int(round(L / step)))
        for i in range(n + 1):
            if i == n and (a, b) != (P[-2], P[-1]):
                continue
            t = i / n
            bead(f'{nm}p{j}', a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, 0.12, wood, squash=1.4)
            j += 1


def plan(sp, samples):
    """Rooms, gardens and fields from above. Coordinates are metres."""
    _samples[0] = samples
    tall_sheet(sp.get('level', 'secondary'), paper=sp.get('paper', B.PAPER))
    allp = []
    for a in sp.get('areas', []):
        allp += area_pts(a, 1)
    xs = [p[0] for p in allp]
    ys = [p[1] for p in allp]
    W, H = max(xs) - min(xs), max(ys) - min(ys)
    room = sp.get('width', 10.5 if sp.get('note') else 12.5)
    s = sp.get('s') or min(room / W, 8.0 / H)
    zt = 0.0
    tops = []
    for i, a in enumerate(sp.get('areas', [])):
        P = area_pts(a, s)
        h = a.get('h', 0.07 + 0.035 * i)
        tile(f'a{i}', P, h, fill_mat(a.get('fill', 'floor')), bevel=min(0.05, h * 0.45))
        tops.append(h)
        zt = max(zt, h)
        if a.get('tile') and 'rect' in a:
            x0, y0, x1, y1 = a['rect']
            t = a['tile']
            gm = ink(a.get('grout', '#C9BFAE'))
            n = int(round((x1 - x0) / t))
            for k in range(1, n):
                xx = (x0 + k * t) * s
                if xx < x1 * s - 1e-6:
                    stroke(f'a{i}gx{k}', [(xx, y0 * s + 0.04), (xx, y1 * s - 0.04)], 0.03, gm, z=h + 0.003)
            n = int(round((y1 - y0) / t))
            for k in range(1, n):
                yy = (y0 + k * t) * s
                if yy < y1 * s - 1e-6:
                    stroke(f'a{i}gy{k}', [(x0 * s + 0.04, yy), (x1 * s - 0.04, yy)], 0.03, gm, z=h + 0.003)
        if a.get('label'):
            if 'at' in a:
                lx, ly = a['at'][0] * s, a['at'][1] * s
            else:
                lx, ly = sum(p[0] for p in P) / len(P), sum(p[1] for p in P) / len(P)
            light = a.get('fill', 'floor') in ('floor', 'tiles', 'sand', 'path', 'concrete')
            text(f'a{i}l', a['label'], lx, ly, size=a.get('size', 0.4), anchor='c', upright=True, z=h + 0.01,
                 pill=None if light else B.PAPER, col=B.INK)
    for i, wl in enumerate(sp.get('walls', [])):
        pts = [(x * s, y * s) for x, y in wl['pts']]
        snake(f'w{i}', pts + ([pts[0]] if wl.get('closed') else []), wl.get('r', 0.11), clay(wl.get('color', '#6E6259'), sss=0.08))
    for i, f in enumerate(sp.get('fences', [])):
        fence(f'f{i}', f['pts'], s, f.get('every'), f.get('closed', False))
    for i, g in enumerate(sp.get('gates', [])):
        a, b = g['a'], g['b']
        orange = clay('#F2A03F', sss=0.12)
        for k_, z_ in enumerate((0.1, 0.34)):
            snake(f'g{i}r{k_}', [(a[0] * s, a[1] * s), (b[0] * s, b[1] * s)], 0.075, orange, z0=z_)
        for j, p in enumerate((a, b)):
            bead(f'g{i}p{j}', p[0] * s, p[1] * s, 0.2, clay('#8A5A2E'), squash=2.2)
        if g.get('label'):
            mx, my = (a[0] + b[0]) / 2 * s, (a[1] + b[1]) / 2 * s
            gx, gy = g.get('off', (0, -0.55))
            text(f'g{i}l', g['label'], mx + gx, my + gy, size=0.36, anchor=g.get('pos', 's'), upright=True, pill=B.PAPER, z=0.4)
    for i, pth in enumerate(sp.get('paths', [])):
        pts = [(x * s, y * s) for x, y in pth['pts']]
        c = colour(pth.get('color', 0))
        m = clay(c, sss=0.15)
        if pth.get('dash'):
            dashed(f'p{i}', pts[:-1] + [K._back(pts[-2], pts[-1], 0.3)] if pth.get('arrow', True) else pts, 0.07, m, dash=0.3, gap=0.2)
        else:
            snake(f'p{i}', pts[:-1] + [K._back(pts[-2], pts[-1], 0.3)] if pth.get('arrow', True) else pts, 0.075, m, z0=zt)
        if pth.get('arrow', True):
            ang = math.degrees(math.atan2(pts[-1][1] - pts[-2][1], pts[-1][0] - pts[-2][0]))
            cone_tip(f'p{i}t', pts[-1][0], pts[-1][1], ang, 0.2, 0.45, m, z0=zt)
        if pth.get('label'):
            (lx, ly), anc = B.along(pts, pth.get('t', 0.5), pth.get('side', 1), 0.35)
            text(f'p{i}l', pth['label'], lx, ly, size=0.36, anchor=anc, upright=True, pill=B.PAPER, z=zt + 0.3, col=c if pth.get('tint') else B.INK)
    for i, d in enumerate(sp.get('dims', [])):
        dim(f'd{i}', d['a'], d['b'], d['label'], s, off=d.get('off', 0.75), side=d.get('side', 1), size=d.get('size', 0.4))
    for i, p in enumerate(sp.get('pins', [])):
        pin(f'pn{i}', p['at'][0] * s, p['at'][1] * s, p.get('label'), p.get('color', 0), side=p.get('pos', 'n'), z0=zt)
    for i, l in enumerate(sp.get('labels', [])):
        text(f'l{i}', l['s'], l['at'][0] * s, l['at'][1] * s, size=l.get('size', 0.38), anchor=l.get('pos', 'c'), upright=True,
             pill=B.PAPER if l.get('pill', True) else None, z=zt + 0.3, col=l.get('col', B.INK))
    if sp.get('north'):
        nx, ny = sp['north']
        snake('nN', [(nx * s, ny * s - 0.5), (nx * s, ny * s + 0.3)], 0.05, clay(B.INK))
        cone_tip('nNt', nx * s, ny * s + 0.6, 90, 0.16, 0.38, clay(B.INK))
        text('nNl', 'U' if sp.get('ms_north') else 'N', nx * s, ny * s + 0.8, size=0.38, anchor='n', upright=True)
    if sp.get('note'):
        x0, y0, x1, y1 = bbox(content())
        n = sp['note']
        if n.get('below'):
            card('note', x0, y0 - 0.5, n)
        else:
            nh = card('tmp', 0, 0, n)
            for o in objs_with('tmp|'):
                bpy.data.objects.remove(o)
            card('note', x1 + 0.6, (y0 + y1) / 2 + nh[1] / 2, n)
    fit(pad=0.45)


# ------------------------------------------------------------------ maps: roads, places, stops
def building(nm, x, y, kind, s=1.0):
    wall = clay('#FFF1DC', sss=0.12)
    roofs = {'house': '#E36B4E', 'school': '#2F86E0', 'shop': '#1D8A69', 'station': '#6C63D9', 'hospital': '#F2F2F2',
             'office': '#8C96A0', 'mosque': '#FFFFFF', 'temple': '#E0559A', 'rnr': '#FFB938', 'factory': '#9A8C7A'}
    if kind == 'tree':
        g = clay('#5DA94A', sss=0.2)
        for i, (dx, dy, r) in enumerate(((-0.18, -0.05, 0.3), (0.2, 0.02, 0.28), (0.0, 0.22, 0.3))):
            bead(f'{nm}{i}', x + dx * s, y + dy * s, r * s, g, squash=0.9)
        return
    if kind == 'town':
        for i, (dx, dy) in enumerate(((-0.45, -0.1), (0.45, -0.2), (0.0, 0.35))):
            building(f'{nm}{i}', x + dx * s, y + dy * s, 'house', 0.62 * s)
        return
    wd, dp = {'house': (0.9, 0.75), 'school': (1.7, 0.9), 'shop': (1.2, 0.8), 'station': (1.9, 0.75), 'hospital': (1.3, 1.0),
              'office': (1.0, 1.0), 'mosque': (1.1, 1.1), 'temple': (1.0, 1.0), 'rnr': (1.5, 0.9), 'factory': (1.6, 1.0)}.get(kind, (1.0, 0.8))
    wd, dp = wd * s, dp * s
    SO.boxm(nm + 'w', x, y, 0, wd, dp, 0.35 * s, wall, 0.04)
    rc = clay(roofs.get(kind, '#E36B4E'), sss=0.12)
    # gable roof: a ridge along x
    ov = 0.08 * s
    base = [(x - wd / 2 - ov, y - dp / 2 - ov), (x + wd / 2 + ov, y - dp / 2 - ov), (x + wd / 2 + ov, y + dp / 2 + ov), (x - wd / 2 - ov, y + dp / 2 + ov)]
    me = bpy.data.meshes.new(nm + 'r')
    import bmesh
    bm = bmesh.new()
    z0 = 0.35 * s
    zr = z0 + 0.3 * s
    v = [bm.verts.new((px_, py_, z0)) for px_, py_ in base]
    r0 = bm.verts.new((x - wd / 2 - ov, y, zr))
    r1 = bm.verts.new((x + wd / 2 + ov, y, zr))
    bm.faces.new([v[0], v[1], r1, r0])
    bm.faces.new([v[2], v[3], r0, r1])
    bm.faces.new([v[1], v[2], r1])
    bm.faces.new([v[3], v[0], r0])
    bm.faces.new([v[3], v[2], v[1], v[0]])
    bm.normal_update()
    bm.to_mesh(me)
    bm.free()
    o = B._link(nm + 'r', me, rc)
    SO._bevel(o, 0.03, 2)
    if kind == 'mosque':
        bead(nm + 'dm', x, y, 0.32 * s, clay('#1D8A69', gloss=True), squash=1.0, z0=zr - 0.1 * s)
    if kind == 'hospital':
        tile(nm + 'cx', [(x - 0.07 * s, y - 0.22 * s), (x + 0.07 * s, y - 0.22 * s), (x + 0.07 * s, y + 0.22 * s), (x - 0.07 * s, y + 0.22 * s)], 0.03, clay('#E23B4E'), z0=zr - 0.02)
        tile(nm + 'cy', [(x - 0.22 * s, y - 0.07 * s), (x + 0.22 * s, y - 0.07 * s), (x + 0.22 * s, y + 0.07 * s), (x - 0.22 * s, y + 0.07 * s)], 0.03, clay('#E23B4E'), z0=zr - 0.02)
    if kind == 'school':
        bead(nm + 'fl', x + wd / 2 - 0.2 * s, y + dp / 2 + 0.15 * s, 0.1 * s, clay('#F2603F'), z0=0.4 * s)


def bus(nm, x, y, s=1.0, ang=0, z0=0.0):
    before = set(o.name for o in bpy.data.objects)
    body = clay('#FFB938', sss=0.12)
    SO.boxm(nm + 'b', 0, 0, z0, 1.6 * s, 0.7 * s, 0.55 * s, body, 0.08)
    SO.boxm(nm + 'w', 0.05 * s, 0, z0 + 0.3 * s, 1.35 * s, 0.72 * s, 0.16 * s, clay('#2B3A34', gloss=True), 0.03)
    SO.boxm(nm + 'r', 0, 0, z0 + 0.55 * s, 1.5 * s, 0.6 * s, 0.05 * s, clay('#FFFFFF', sss=0.1), 0.02)
    new = [o for o in bpy.data.objects if o.name not in before]
    move(new, Matrix.Translation((x, y, 0)) @ Matrix.Rotation(R(ang), 4, 'Z'))


def lights(nm, x, y, s=1.0, on='r'):
    tile(nm + 'b', round_rect_pts(x - 0.28 * s, y - 0.75 * s, x + 0.28 * s, y + 0.75 * s, 0.2 * s), 0.18, clay('#2B3A34', sss=0.06), bevel=0.06)
    for i, (c, k) in enumerate((('#F2603F', 'r'), ('#FFB938', 'a'), ('#3CC07A', 'g'))):
        col = c if k == on or on == 'all' else KD._tint(c, 0.55)
        bead(f'{nm}{k}', x, y + (0.45 - 0.45 * i) * s, 0.17 * s, clay(col, gloss=True, sss=0.2), z0=0.14)


def map_kind(sp, samples):
    _samples[0] = samples
    level = sp.get('level', 'secondary')
    g = sp.get('grid')
    if g:
        # coordinate map: real kertas graf under exact coordinates
        xr, yr = g['x'], g['y']
        cell = g.get('cell', min((BW - 2.2) / (xr[1] - xr[0]), 7.6 / (yr[1] - yr[0])))
        F = B.Frame(xr, yr, cell, centre=(0.2, 0.15))
        hh = (yr[1] - yr[0]) * cell + 1.8
        B.new_sheet(W_PX, int(round(W_PX * hh / BW / 2)) * 2, samples=samples, level=level,
                    grid=dict(origin=F(0, 0), cell=cell, sub=g.get('sub', 1)))
        ax = clay(B.INK, sss=0.08)
        x0, y0 = F(xr[0], yr[0])
        x1, y1 = F(xr[1], yr[1])
        snake('ax', [(x0, y0), (x1 + 0.25, y0)], 0.05, ax)
        cone_tip('axt', x1 + 0.55, y0, 0, 0.12, 0.32, ax)
        snake('ay', [(x0, y0), (x0, y1 + 0.25)], 0.05, ax)
        cone_tip('ayt', x0, y1 + 0.55, 90, 0.12, 0.32, ax)
        for v in range(int(xr[0]), int(xr[1]) + 1):
            text(f'tx{v}', fmt(v), F(v, 0)[0], y0 - 0.18, size=0.34, anchor='s', upright=True)
        for v in range(int(yr[0]) + 1, int(yr[1]) + 1):
            text(f'ty{v}', fmt(v), x0 - 0.18, F(0, v)[1], size=0.34, anchor='w', upright=True)
        P = lambda p: F(p[0], p[1])
        bs = cell * 0.62
    else:
        tall_sheet(level, paper=sp.get('paper', B.PAPER))
        s = sp.get('s', 1.0)
        P = lambda p: (p[0] * s, p[1] * s)
        bs = sp.get('icon', 1.0)
    places = sp.get('places', {})
    road = clay('#B9B2A6', sss=0.06, prints=0.1)
    for i, rd in enumerate(sp.get('roads', [])):
        pts = [P(places[rd['from']]['at'])] + [P(v) for v in rd.get('via', [])] + [P(places[rd['to']]['at'])]
        style = rd.get('style', 'road')
        if style == 'rail':
            snake(f'r{i}', pts, 0.08, clay('#6E6259'))
            dashed(f'r{i}s', pts, 0.16, ink('#6E6259'), dash=0.08, gap=0.22, printed=True)
        elif style == 'walk':
            dashed(f'r{i}', pts, 0.07, clay(colour(rd.get('color', 0))), dash=0.28, gap=0.2)
        else:
            wide = 0.3 if style == 'highway' else 0.22
            snake(f'r{i}', pts, wide, clay('#8F887E' if style == 'highway' else '#B9B2A6', sss=0.06, prints=0.1))
            dashed(f'r{i}c', pts, 0.035, ink(WHITE if style == 'highway' else '#F6F1E6'), dash=0.25, gap=0.2, printed=True)
            for o in objs_with(f'r{i}c'):
                o.location.z += wide * 1.62
        if rd.get('closed'):
            (cx_, cy_), _ = B.along(pts, rd.get('ct', 0.5), 1, 0)
            red = clay('#E5443A', gloss=True, sss=0.1)
            for a_ in (45, -45):
                c_, s_ = math.cos(R(a_)) * 0.42, math.sin(R(a_)) * 0.42
                snake(f'r{i}x{a_}', [(cx_ - c_, cy_ - s_), (cx_ + c_, cy_ + s_)], 0.08, red)
                for o in objs_with(f'r{i}x{a_}'):
                    o.location.z += 0.5
        if rd.get('label'):
            (lx, ly), anc = B.along(pts, rd.get('t', 0.5), rd.get('side', 1), rd.get('off', 0.42))
            text(f'r{i}l', rd['label'], lx, ly, size=rd.get('size', 0.36), anchor=anc, upright=True, pill=rd.get('pill', WHITE), z=0.6)
    for i, rv in enumerate(sp.get('rivers', [])):
        pts = [P(v) for v in rv['pts']]
        B.rope(f'rv{i}', pts, 0.32, clay('#5FB6EA', gloss=True, sss=0.1), flat=0.25)
    for k, pl in places.items():
        x, y = P(pl['at'])
        kind = pl.get('icon', 'pin')
        zr = 0.42 if pl.get('on_road', kind in ('pin', 'stop', 'dot', 'bus')) else 0.0
        if kind == 'pin':
            pin(f'pl{k}', x, y, None, pl.get('color', 0), z0=zr)
        elif kind == 'stop':
            tile(f'pl{k}s', round_rect_pts(x - 0.36, y - 0.36, x + 0.36, y + 0.36, 0.14), 0.12, clay('#2F86E0', sss=0.12), z0=zr, bevel=0.04)
            text(f'pl{k}st', 'BAS', x, y, size=0.16, anchor='c', upright=True, col=WHITE, z=zr + 0.13)
        elif kind == 'bus':
            bus(f'pl{k}', x, y, pl.get('s', 1.0), pl.get('angle', 0), z0=zr)
        elif kind == 'lights':
            lights(f'pl{k}', x, y, pl.get('s', 0.8), pl.get('on', 'r'))
        elif kind == 'dot':
            bead(f'pl{k}d', x, y, 0.2, clay(colour(pl.get('color', 1)), gloss=True), z0=zr)
        else:
            building(f'pl{k}', x, y, kind, pl.get('s', bs))
        if pl.get('label'):
            side = pl.get('pos', 's')
            d = pl.get('d', 0.75 if kind not in ('pin', 'dot', 'stop') else 0.45)
            dx, dy = {'n': (0, d), 's': (0, -d), 'e': (d, 0), 'w': (-d, 0), 'ne': (d * 0.7, d * 0.7), 'nw': (-d * 0.7, d * 0.7),
                      'se': (d * 0.7, -d * 0.7), 'sw': (-d * 0.7, -d * 0.7)}[side]
            text(f'pl{k}l', pl['label'], x + dx, y + dy, size=pl.get('size', 0.38), anchor=side, upright=True, pill=B.PAPER, z=0.9)
    for i, l in enumerate(sp.get('labels', [])):
        x, y = P(l['at'])
        text(f'l{i}', l['s'], x, y, size=l.get('size', 0.36), anchor=l.get('pos', 'c'), upright=True,
             pill=l.get('pill', B.PAPER), z=0.9, col=l.get('col', B.INK))
    for i, a in enumerate(sp.get('arrows', [])):
        pts = [P(v) for v in a['pts']]
        KD.arrow(f'ar{i}', pts, 0.06, colour(a.get('color', 0)))
    if sp.get('note'):
        x0, y0, x1, y1 = bbox(content())
        n = sp['note']
        if n.get('below'):
            card('note', x0, y0 - 0.45, n)
        else:
            w_, h_ = card('tmp', 0, 0, n)
            for o in objs_with('tmp|'):
                bpy.data.objects.remove(o)
            card('note', x1 + 0.55, (y0 + y1) / 2 + h_ / 2, n)
    if not g:
        fit(pad=0.45)


# ------------------------------------------------------------------ dioramas: things standing on the table
_lit = {}


def lit(col, k=0.32, **kw):
    """Clay that glows a little: tags and signs stand upright, away from the top light."""
    key = (col, k, tuple(sorted(kw.items())))
    if key in _lit:
        try:
            _lit[key].name  # still alive? each figure starts from a fresh file
            return _lit[key]
        except ReferenceError:
            del _lit[key]
    m = clay(col, **kw).copy()
    m.name = f'Lit{col}{k}'
    p = m.node_tree.nodes.get('Principled BSDF')
    if p:
        for nm_ in ('Emission Color', 'Emission'):
            if nm_ in p.inputs:
                p.inputs[nm_].default_value = B.C.srgb(col)
                break
        if 'Emission Strength' in p.inputs:
            p.inputs['Emission Strength'].default_value = k
    _lit[key] = m
    return m


def face_cam(prefix, at, tilt):
    """Stand a group built flat (around the origin, facing up) at `at`, turned
    up `tilt` degrees from lying flat (90 = upright), so a camera at elevation
    e sees it square on when tilt = 90 - e."""
    move(objs_with(prefix), Matrix.Translation(at) @ Matrix.Rotation(R(tilt), 4, 'X'))


def plaque(gid, lines, w=None, color=CREAM, border=None, title_col=None, pad=0.22, minw=0):
    """A tag or board built flat at the origin: lines = [(text, size, colour)].
    Returns (w, h). Build with face_cam afterwards."""
    made = []
    for i, (s, sz, col) in enumerate(lines):
        t = text(f'{gid}|t{i}', s, 0, 0, size=sz, anchor='c', upright=True, col=col or B.INK, z=0.12)
        made.append((t['w'], t['h'], sz))
    gaps = 0.12
    tw = max(m[0] for m in made)
    th = sum(m[1] for m in made) + gaps * (len(made) - 1)
    W = max(w or 0, tw + 2 * pad, minw)
    H = th + 2 * pad
    y = H / 2 - pad
    for i, (mw, mh, sz) in enumerate(made):
        place_text(f'{gid}|t{i}', 0, y - mh / 2)
        y -= mh + gaps
    tile(f'{gid}|bg', round_rect_pts(-W / 2, -H / 2, W / 2, H / 2, min(0.22, H / 4)), 0.08, lit(color, sss=0.08, prints=0.12), bevel=0.03)
    if border:
        snake(f'{gid}|bd', round_rect_pts(-W / 2 + 0.06, -H / 2 + 0.06, W / 2 - 0.06, H / 2 - 0.06, min(0.18, H / 4)), 0.035, clay(colour(border)), closed=True, z0=0.05)
    return W, H


def stick(nm, x, y, z1, col='#B07A45'):
    cu = bpy.data.curves.new(nm, 'CURVE')
    cu.dimensions = '3D'
    cu.bevel_depth = 0.035
    cu.bevel_resolution = 3
    sp_ = cu.splines.new('POLY')
    sp_.points.add(1)
    sp_.points[0].co = (x, y, 0, 1)
    sp_.points[1].co = (x, y, z1, 1)
    B._link(nm, cu, clay(col))


# goods: each builds a 3D clay thing standing at (x, y) about s across
def g_ball3(nm, x, y, s, col, z=0.0):
    r = s / 2
    o = bead(nm, x, y, r, clay(col, gloss=True, sss=0.2), squash=1.0, z0=z)
    return r * 2


def g_ball(nm, x, y, s, z=0.0, col='#F2603F'):
    r = s * 0.42
    bead(nm, x, y, r, clay(col, gloss=True, sss=0.2), squash=1.0, z0=z)
    tile(nm + 'b', SO.circle_pts(x, y, r * 1.01, 40), 0.03, clay('#FFFFFF', sss=0.1), z0=z + r * 0.95)
    return r * 2


def g_apple(nm, x, y, s, z=0.0, col='#E5443A'):
    r = s * 0.45
    bead(nm, x, y, r, clay(col, sss=0.25), squash=0.92, z0=z)
    bead(nm + 'st', x + 0.02, y, 0.05 * s / 0.5, clay('#7A4A2A'), squash=2.0, z0=z + r * 1.7)
    return r * 1.85


def g_orange(nm, x, y, s, z=0.0):
    return g_apple(nm, x, y, s, z, col='#FF9F2E')


def g_box(nm, x, y, s, col='#E0559A', z=0.0, h=None, ribbon='#FFE070'):
    h = h or s * 0.8
    SO.boxm(nm, x, y, z, s, s * 0.8, h, clay(col, sss=0.12), 0.04)
    if ribbon:
        SO.boxm(nm + 'r1', x, y, z, s * 0.16, s * 0.82, h + 0.02, clay(ribbon, sss=0.12), 0.01)
        SO.boxm(nm + 'r2', x, y, z, s * 1.02, s * 0.16, h + 0.02, clay(ribbon, sss=0.12), 0.01)
    return h


def g_book(nm, x, y, s, col='#2F86E0', z=0.0):
    SO.boxm(nm, x, y, z, s * 1.1, s * 1.4, s * 0.2, clay(col, sss=0.12), 0.03)
    SO.boxm(nm + 'p', x + 0.04, y, z + 0.03, s * 1.0, s * 1.33, s * 0.15, clay('#FFF8EA', sss=0.1), 0.01)
    return s * 0.2


def g_cup(nm, x, y, s, z=0.0, drink='#B5703B', col='#F4F0E8'):
    r = s * 0.32
    h = s * 0.85
    SO.prism_from(nm, SO.circle_pts(x, y, r, 40), h, clay(col, gloss=True, sss=0.2), 0.02).location.z = z
    tile(nm + 'd', SO.circle_pts(x, y, r * 0.86, 40), 0.02, clay(drink, gloss=True, sss=0.1), z0=z + h - 0.05)
    return h


def g_bottle(nm, x, y, s, z=0.0, col='#FFD24A', cap='#F2603F', label=None):
    r = s * 0.27
    h = s * 1.3
    SO.prism_from(nm, SO.circle_pts(x, y, r, 40), h * 0.72, film(col, 0.75), 0.04).location.z = z
    SO.prism_from(nm + 'n', SO.circle_pts(x, y, r * 0.45, 24), h * 0.2, film(col, 0.75), 0.02).location.z = z + h * 0.72
    SO.prism_from(nm + 'c', SO.circle_pts(x, y, r * 0.5, 24), h * 0.1, clay(cap, sss=0.12), 0.02).location.z = z + h * 0.9
    SO.prism_from(nm + 'l', SO.circle_pts(x, y, r * 1.02, 40), h * 0.28, clay(label or '#FFFFFF', sss=0.1), 0.01).location.z = z + h * 0.2
    return h


def g_packet(nm, x, y, s, z=0.0):
    """Nasi lemak in banana leaf: a pyramid parcel."""
    a = s * 0.42
    SO.prism_from(nm, [(x - a, y - a), (x + a, y - a), (x + a, y + a), (x - a, y + a)], 0, clay('#3F8F3A', sss=0.12), 0.05, apex=(x, y, s * 0.65)).location.z = z
    return s * 0.65


def g_kuih(nm, x, y, s, z=0.0):
    """Kuih lapis: a little stack of layers."""
    cols = ['#F25C7A', '#FFF1DC', '#F25C7A', '#FFF1DC', '#F25C7A']
    t = s * 0.1
    for i, c in enumerate(cols):
        SO.boxm(f'{nm}{i}', x, y, z + i * t, s * 0.7, s * 0.5, t, clay(c, sss=0.25), 0.02)
    return t * len(cols)


def g_egg(nm, x, y, s, z=0.0):
    bead(nm, x, y, s * 0.3, clay('#F3E2C7', sss=0.25), squash=1.35, z0=z)
    return s * 0.8


def g_bun(nm, x, y, s, z=0.0):
    bead(nm, x, y, s * 0.45, clay('#E2A55B', sss=0.25), squash=0.6, z0=z)
    return s * 0.55


def g_helmet(nm, x, y, s, z=0.0):
    r = s * 0.48
    o = bead(nm, x, y, r, clay('#2F86E0', gloss=True, sss=0.15), squash=0.85, z0=z - r * 0.55)
    SO.boxm(nm + 'v', x, y - r * 0.85, z + r * 0.05, r * 1.2, r * 0.25, r * 0.12, clay('#2B3A34', gloss=True), 0.02)
    return r * 0.4


def g_lamp(nm, x, y, s, z=0.0):
    SO.boxm(nm, x, y, z, s * 0.45, s * 0.7, s * 0.4, clay('#2B3A34', sss=0.08), 0.06)
    bead(nm + 'l', x, y - s * 0.36, s * 0.16, clay('#FFE070', gloss=True, sss=0.3), squash=1.0, z0=z + s * 0.04)
    return s * 0.4


def g_bell(nm, x, y, s, z=0.0):
    bead(nm, x, y, s * 0.32, metal('#E0B53A'), squash=0.9, z0=z)
    bead(nm + 'k', x, y, s * 0.07, metal('#C9CDD3'), squash=1.0, z0=z + s * 0.55)
    return s * 0.6


def metal(c):
    return KD.metal(c)


def g_shirt(nm, x, y, s, z=0.0, col='#2F86E0'):
    """A folded shirt."""
    SO.boxm(nm, x, y, z, s * 0.95, s * 0.75, s * 0.16, clay(col, sss=0.15), 0.05)
    SO.boxm(nm + 'c', x, y + s * 0.3, z + s * 0.14, s * 0.32, s * 0.12, s * 0.05, clay(KD._tint(col, 0.5), sss=0.15), 0.02)
    return s * 0.16


def g_pizza(nm, x, y, s, z=0.0):
    r = s / 2
    KD.disc(nm, x, y, r, 0.1, clay('#E2A55B', sss=0.2), z0=z, bevel=0.04)
    KD.disc(nm + 's', x, y, r * 0.86, 0.03, clay('#E2563A', sss=0.2), z0=z + 0.09, bevel=0.01)
    import random
    rnd = random.Random(len(nm) + int(r * 100))
    k = 0
    for i in range(int(6 + r * 10)):
        a = rnd.random() * 2 * math.pi
        d = math.sqrt(rnd.random()) * r * 0.72
        bead(f'{nm}p{k}', x + d * math.cos(a), y + d * math.sin(a), 0.07 + r * 0.03, clay('#B8322A' if i % 3 else '#FFE9A8', sss=0.2), squash=0.5, z0=z + 0.11)
        k += 1
    return 0.14


def g_card(nm, x, y, s, z=0.0, col='#FFFDF6', mark=None, rot=0):
    o = SO.boxm(nm, 0, 0, z, s * 0.62, s * 0.9, 0.03, clay(col, sss=0.08), 0.01)
    o.location.x, o.location.y = x, y
    o.rotation_euler.z = R(rot)
    return 0.03


def g_crayons(nm, x, y, s, z=0.0):
    SO.boxm(nm, x, y, z, s, s * 0.55, s * 0.5, clay('#FFB938', sss=0.12), 0.03)
    cols = ['#F2603F', '#2F86E0', '#1D8A69', '#B85FD0', '#E0559A', '#FFE070', '#6E6259', '#5FB6EA']
    for i, c in enumerate(cols):
        cx = x - s * 0.42 + i * s * 0.12
        SO.prism_from(f'{nm}c{i}', SO.circle_pts(cx, y, s * 0.05, 12), 0, clay(c), 0.0, apex=(cx, y, z + s * 0.68)).location.z = 0
        SO.prism_from(f'{nm}b{i}', SO.circle_pts(cx, y, s * 0.05, 12), s * 0.08, clay(c), 0.0).location.z = z + s * 0.5
    return s * 0.68


def g_pencil(nm, x, y, s, z=0.0, col='#FFB938'):
    SO.boxm(nm, x, y, z, s * 0.14, s, s * 0.14, clay(col, sss=0.12), 0.03)
    return s * 0.14


def g_jar(nm, x, y, s, z=0.0, col='#F28CA8'):
    r = s * 0.36
    SO.prism_from(nm, SO.circle_pts(x, y, r, 40), s * 0.8, film('#DDEFF7', 0.35), 0.04).location.z = z
    bead(nm + 'f', x, y, r * 0.9, clay(col, sss=0.2), squash=0.6, z0=z + 0.02)
    SO.prism_from(nm + 'l', SO.circle_pts(x, y, r * 1.05, 40), s * 0.1, clay('#F2603F', sss=0.12), 0.02).location.z = z + s * 0.8
    return s * 0.9


def ic_basket(nm, x, y, s, col=None):
    """A woven basket of six mangoes, for the dial scale's pan."""
    w, d = 2.5 * s, 1.0 * s
    tile(nm, round_rect_pts(x - w / 2, y - d / 2, x + w / 2, y + d / 2, 0.25 * s), 0.3 * s, clay('#C08A52', sss=0.1, prints=0.4), bevel=0.06)
    snake(nm + 'r', round_rect_pts(x - w / 2 + 0.05, y - d / 2 + 0.05, x + w / 2 - 0.05, y + d / 2 - 0.05, 0.22 * s), 0.07 * s, clay('#8A5A2E'), closed=True, z0=0.3 * s)
    for i in range(6):
        r_, c_ = divmod(i, 3)
        mx = x + (c_ - 1) * 0.72 * s + (0.12 * s if r_ else 0)
        my = y + (0.5 - r_) * 0.36 * s
        bead(f'{nm}m{i}', mx, my, 0.34 * s, clay('#F2B33D' if i % 2 else '#F5A623', sss=0.25), squash=0.8, z0=0.22 * s)
        bead(f'{nm}b{i}', mx + 0.12 * s, my + 0.08 * s, 0.13 * s, clay('#E5743A', sss=0.25), squash=0.5, z0=0.47 * s)


KD.ICONS['basket'] = ic_basket


GOODS = dict(apple=g_apple, orange=g_orange, box=g_box, book=g_book, cup=g_cup, bottle=g_bottle, packet=g_packet,
             kuih=g_kuih, egg=g_egg, bun=g_bun, helmet=g_helmet, lamp=g_lamp, bell=g_bell, shirt=g_shirt,
             pizza=g_pizza, card=g_card, crayons=g_crayons, pencil=g_pencil, jar=g_jar, ball=g_ball)


def tray(nm, x, y, w, d, col='#C98A4B'):
    m = clay(col, sss=0.1, prints=0.3)
    t = 0.12
    SO.boxm(nm + 'f', x, y, 0, w, d, 0.1, m, 0.03)
    SO.boxm(nm + 'a', x, y - d / 2 + t / 2, 0, w, t, 0.32, m, 0.04)
    SO.boxm(nm + 'b', x, y + d / 2 - t / 2, 0, w, t, 0.32, m, 0.04)
    SO.boxm(nm + 'c', x - w / 2 + t / 2, y, 0, t, d, 0.32, m, 0.04)
    SO.boxm(nm + 'd', x + w / 2 - t / 2, y, 0, t, d, 0.32, m, 0.04)
    return 0.1


def stall(sp, samples):
    items = sp['items']
    n = len(items)
    elev = sp.get('elev', 34)
    tilt = 90 - elev - 6
    tw0 = sp.get('tray', 3.1)
    tws = [it.get('tw', tw0) for it in items]
    gap = sp.get('gap', 0.55)
    depth = 2.5
    total = sum(tws) + (n - 1) * gap
    sign = sp.get('sign')
    aspect = sp.get('aspect', 0.66 if sign else 0.56)
    W = max(total, 9.5)
    top = 2.4 + (1.6 if sign else 0)
    cam = SO.frame_cam(W + 0.6, depth + (2.4 if sign else 0.4), top, elev=elev, aspect=aspect, lens=48, cy=0.9 if sign else 0.2, pad=1.08)
    B.new_sheet(W_PX, int(round(W_PX * aspect / 2)) * 2, samples=samples, level=sp.get('level', 'primary'), paper='#EADBC4', table=cam)
    cloth = clay(colour(sp.get('cloth', '#1D8A69')), sss=0.1, prints=0.2)
    tile('cloth', round_rect_pts(-W / 2 - 0.5, -depth / 2 - 0.55, W / 2 + 0.5, depth / 2 + 0.45, 0.25), 0.06, cloth, bevel=0.03)
    x = -total / 2
    for i, it in enumerate(items):
        tw = tws[i]
        cx = x + tw / 2
        base = 0.06
        if it.get('tray', True):
            tray(f't{i}', cx, -0.15, tw - 0.1, depth - 0.5, it.get('trayc', '#C98A4B'))
            base = 0.16
        kind = it['obj']
        fn = GOODS[kind]
        k = it.get('n', 1)
        s = it.get('s', 0.82)
        cols = max(1, it.get('cols', min(k, max(1, int((tw - 0.5) / (s * 1.1))))))
        rows = (k + cols - 1) // cols
        extra = {kk: v for kk, v in it.items() if kk in ('col', 'drink', 'cap', 'ribbon', 'label', 'mark', 'rot')}
        if k <= 0:
            pass
        elif kind == 'card':
            for j in range(k):
                g_card(f'g{i}_{j}', cx - 0.5 + j * 0.12, -0.25 + j * 0.03, s * 1.4, z=base + j * 0.031, col=it.get('col', CREAM), rot=-12 + j * 6)
        elif it.get('stack'):
            zc = base
            for j in range(k):
                zc += fn(f'g{i}_{j}', cx + (j % 2) * 0.04, -0.15, s, z=zc, **extra) + 0.01
        else:
            for j in range(k):
                r_, c_ = divmod(j, cols)
                nc = min(cols, k - r_ * cols)
                gx = cx + (c_ - (nc - 1) / 2) * s * 1.12
                gy = -0.15 + ((rows - 1) / 2 - r_) * s * 1.05 * (0.85 if rows > 2 else 1)
                fn(f'g{i}_{j}', gx, gy, s, z=base, **extra)
        if it.get('tag') or it.get('name'):
            lines = []
            if it.get('name'):
                lines.append((it['name'], 0.32, B.INK2))
            if it.get('tag'):
                lines.append((it['tag'], 0.5, B.INK))
            if it.get('sub'):
                lines.append((it['sub'], 0.28, B.INK2))
            w_, h_ = plaque(f'tg{i}', lines, color=it.get('tagc', '#FFF6C9'), border=it.get('border', 0), minw=1.5)
            zt = sp.get('tagz', 1.15)
            yc = depth / 2 - 0.5
            stick(f'tg{i}st', cx, yc - h_ / 2 * math.cos(R(tilt)) + 0.12, zt + 0.1)
            face_cam(f'tg{i}|', (cx, yc, zt + h_ / 2 * math.sin(R(tilt))), tilt)
        x += tw + gap
    if sign:
        lines = [(sign['title'], 0.48, WHITE)] + [(l, sign.get('size', 0.36), B.INK) for l in sign.get('lines', [])]
        # board: a coloured title strip above cream lines
        gid = 'sg'
        made = []
        for i, (s_, sz, col) in enumerate(lines):
            t = text(f'{gid}|t{i}', s_, 0, 0, size=sz, anchor='c', upright=True, col=col, z=0.12)
            made.append((t['w'], t['h']))
        Wb = max(m[0] for m in made) + 0.9
        Wb = max(Wb, sign.get('width', 0))
        th = made[0][1] + 0.4
        body = sum(m[1] for m in made[1:]) + 0.2 * (len(made) - 1) + 0.45
        Hb = th + body
        tile(f'{gid}|bg', round_rect_pts(-Wb / 2, -Hb / 2, Wb / 2, Hb / 2, 0.25), 0.08, lit(CREAM, sss=0.08, prints=0.12), bevel=0.03)
        tile(f'{gid}|bn', round_rect_pts(-Wb / 2 + 0.08, Hb / 2 - th, Wb / 2 - 0.08, Hb / 2 - 0.08, 0.2), 0.03, lit(colour(sign.get('color', 0)), 0.22, sss=0.12), z0=0.08, bevel=0.01)
        place_text(f'{gid}|t0', 0, Hb / 2 - th / 2 - 0.04)
        y = Hb / 2 - th - 0.22
        for i in range(1, len(made)):
            place_text(f'{gid}|t{i}', 0, y - made[i][1] / 2)
            y -= made[i][1] + 0.2
        for o in objs_with(f'{gid}|t'):
            o.location.z = 0.13
        zs = sp.get('signz', 2.5)
        for xx in (-Wb / 2 + 0.5, Wb / 2 - 0.5):
            stick(f'sgst{xx}', xx, depth / 2 + 1.25, zs, col='#8A5A2E')
        face_cam(f'{gid}|', (sign.get('x', 0), depth / 2 + 1.2, zs + Hb / 2 * math.sin(R(tilt)) - 0.2), tilt)


# ------------------------------------------------------------------ tanks, jugs, glasses
def glass_mat():
    return film('#DCEFF8', 0.22)


def water_mat(col='#4FA3E8'):
    return film(col, 0.62)


def edge_ropes(nm, x0, y0, z0, x1, y1, z1, r=0.045, col='#5C7F92'):
    m = clay(col, sss=0.1)
    P = [(x0, y0), (x1, y0), (x1, y1), (x0, y1)]
    k = 0
    for z in (z0, z1):
        for a, b in zip(P, P[1:] + P[:1]):
            _rope3(f'{nm}{k}', [(a[0], a[1], z), (b[0], b[1], z)], r, m)
            k += 1
    for p in P:
        _rope3(f'{nm}{k}', [(p[0], p[1], z0), (p[0], p[1], z1)], r, m)
        k += 1


def _rope3(nm, pts, r, m, closed=False):
    cu = bpy.data.curves.new(nm, 'CURVE')
    cu.dimensions = '3D'
    cu.bevel_depth = r
    cu.bevel_resolution = 3
    cu.use_fill_caps = True
    sp_ = cu.splines.new('POLY')
    sp_.points.add(len(pts) - 1)
    for p, q in zip(sp_.points, pts):
        p.co = (q[0], q[1], q[2], 1)
    sp_.use_cyclic_u = closed
    return B._link(nm, cu, m)


def tag3(gid, s, at, tilt, size=0.38, color='#FFFFFF', border=None):
    w, h = plaque(gid, [(s, size, B.INK)], color=color, border=border, pad=0.14)
    x, y, z = at
    face_cam(gid + '|', (x, y, max(z, h / 2 * math.sin(R(tilt)) + 0.04)), tilt)
    return w, h


def tank_kind(sp, samples):
    items = sp['items']
    elev = sp.get('elev', 26)
    tilt = 90 - elev - 4
    gap = sp.get('gap', 1.4)
    sizes = []
    for it in items:
        t = it['type']
        if t == 'cuboid':
            l, w, h = it['size']
            sizes.append((l, w, h))
        elif t in ('cylinder', 'jug', 'glass', 'bottle', 'pail'):
            r, h = it['size']
            sizes.append((2 * r + (0.5 if t == 'jug' else 0), 2 * r, h))
    n = len(items)
    rep = [it.get('n', 1) for it in items]
    widths = [sz[0] * k + 0.35 * (k - 1) for sz, k in zip(sizes, rep)]
    total = sum(widths) + gap * (n - 1)
    depth = max(sz[1] for sz in sizes)
    top = max(sz[2] for sz in sizes)
    aspect = sp.get('aspect', 0.62)
    cam = SO.frame_cam(total + 2.4, depth + 1.4, top + 0.9, elev=elev, aspect=aspect, lens=45, cy=-0.3, pad=1.12)
    sw = sp.get('swing', 0.22)
    if sw:
        L_, T_ = Vector(cam['loc']), Vector(cam['target'])
        v = L_ - T_
        v.rotate(Matrix.Rotation(R(sw * 60), 3, 'Z'))
        cam['loc'] = tuple(T_ + v)
    B.new_sheet(W_PX, int(round(W_PX * aspect / 2)) * 2, samples=samples, level=sp.get('level', 'primary'), paper='#EFE6D6', table=cam)
    x = -total / 2
    for i, (it, (wd, dp, h), k, ww) in enumerate(zip(items, sizes, rep, widths)):
        for j in range(k):
            cx = x + wd / 2 + j * (wd + 0.35)
            tank_item(f'i{i}_{j}', it, cx, wd, dp, h, tilt)
        if it.get('name'):
            fwd = 1.75 if it.get('labels', {}).get('l') or it.get('labels', {}).get('d') else 0.95
            tag3(f'nm{i}', it['name'], (x + ww / 2, -depth / 2 - fwd, 0.35), tilt, size=0.42, color='#FFF6C9', border=it.get('border', 3))
        x += ww + gap
    for i, p in enumerate(sp.get('pipes', [])):
        pts = [tuple(v) for v in p['pts']]
        _rope3(f'pp{i}', pts, 0.1, clay('#8C96A0', sss=0.08))
        if p.get('label'):
            tag3(f'ppl{i}', p['label'], tuple(p['at']), tilt, size=0.36, color='#FFFFFF', border=1)
    for i, l in enumerate(sp.get('labels', [])):
        tag3(f'lb{i}', l['s'], tuple(l['at']), tilt, size=l.get('size', 0.38), color=l.get('color', '#FFFFFF'), border=l.get('border'))


def tank_item(nm, it, cx, wd, dp, h, tilt):
    t = it['type']
    fill = it.get('fill', 0)
    wc = it.get('liquid', '#4FA3E8')
    lab = it.get('labels', {})
    if t == 'cuboid':
        x0, x1, y0, y1 = cx - wd / 2, cx + wd / 2, -dp / 2, dp / 2
        SO.boxm(nm + 'g', cx, 0, 0, wd, dp, h, glass_mat(), 0.02)
        SO.boxm(nm + 'b', cx, 0, 0, wd + 0.1, dp + 0.1, 0.06, clay('#5C7F92', sss=0.1), 0.02)
        edge_ropes(nm + 'e', x0, y0, 0.03, x1, y1, h)
        if fill > 0:
            SO.boxm(nm + 'w', cx, 0, 0.05, wd - 0.1, dp - 0.1, fill * h - 0.05, water_mat(wc), 0.01)
        if lab.get('l'):
            _rope3(nm + 'dl', [(x0, y0 - 0.35, 0.02), (x1, y0 - 0.35, 0.02)], 0.022, clay(B.INK2))
            tag3(nm + 'tl', lab['l'], (cx, y0 - 0.55, 0.02), tilt - 10, size=0.36)
        if lab.get('w'):
            _rope3(nm + 'dw', [(x1 + 0.3, y0, 0.02), (x1 + 0.3, y1, 0.02)], 0.022, clay(B.INK2))
            tag3(nm + 'tw', lab['w'], (x1 + 0.75, y1 * 0.55, 0.02), tilt - 10, size=0.36)
        if lab.get('h'):
            _rope3(nm + 'dh', [(x0 - 0.3, y0, 0), (x0 - 0.3, y0, h)], 0.022, clay(B.INK2))
            tag3(nm + 'th', lab['h'], (x0 - 0.95, y0, h / 2 - 0.2), tilt, size=0.36)
        if lab.get('water') and fill > 0:
            _rope3(nm + 'dv', [(x1 - 0.4, y0 - 0.06, 0.06), (x1 - 0.4, y0 - 0.06, fill * h)], 0.025, clay('#1F5FA8'))
            tag3(nm + 'tv', lab['water'], (x1 - 1.1, y0 - 0.12, fill * h / 2), tilt, size=0.34, color='#E3F1FC', border=1)
        if lab.get('top'):
            tag3(nm + 'tt', lab['top'], (cx, y1, h + 0.55), tilt, size=0.36, color='#FFF6C9', border=1)
    elif t in ('cylinder', 'glass', 'bottle', 'jug', 'pail'):
        r = wd / 2 if t != 'jug' else (wd - 0.5) / 2
        gm = glass_mat()
        if t == 'pail':
            # a tapered bucket
            _tapered(nm + 'g', cx, r * 0.78, r, h, clay(it.get('col', '#2F86E0'), sss=0.12))
            if fill > 0:
                KD.disc(nm + 'w', cx, 0, r * (0.78 + 0.22 * fill) - 0.06, 0.03, clay(wc, gloss=True, sss=0.1), z0=fill * h - 0.03)
        else:
            SO.prism_from(nm + 'g', SO.circle_pts(cx, 0, r, 48), h, gm, 0.02)
            m = clay('#5C7F92' if t == 'cylinder' else '#9CC3D6', sss=0.1)
            rr = 0.045 if t == 'cylinder' else 0.03
            _rope3(nm + 'r0', [(px_, py_, 0.03) for px_, py_ in SO.circle_pts(cx, 0, r, 48)], rr, m, closed=True)
            _rope3(nm + 'r1', [(px_, py_, h) for px_, py_ in SO.circle_pts(cx, 0, r, 48)], rr, m, closed=True)
            if fill > 0:
                SO.prism_from(nm + 'w', SO.circle_pts(cx, 0, r - 0.05, 48), fill * h - 0.04, water_mat(wc), 0.01).location.z = 0.03
            if t == 'bottle':
                SO.prism_from(nm + 'n', SO.circle_pts(cx, 0, r * 0.45, 24), h * 0.25, gm, 0.01).location.z = h
                SO.prism_from(nm + 'c', SO.circle_pts(cx, 0, r * 0.5, 24), h * 0.1, clay('#2F86E0'), 0.01).location.z = h * 1.25
            if t == 'jug':
                _rope3(nm + 'hd', [(cx + r, 0, h * 0.8), (cx + r + 0.4, 0, h * 0.75), (cx + r + 0.42, 0, h * 0.35), (cx + r, 0, h * 0.3)], 0.08, m)
            if t == 'cylinder':
                SO.prism_from(nm + 'b', SO.circle_pts(cx, 0, r + 0.06, 48), 0.06, clay('#5C7F92', sss=0.1), 0.02)
        if lab.get('r'):
            _rope3(nm + 'dr', [(cx, 0, h + 0.03), (cx + r, 0, h + 0.03)], 0.025, clay(B.INK))
            bead(nm + 'dro', cx, 0, 0.06, clay(B.INK), z0=h)
            tag3(nm + 'tr', lab['r'], (cx + r / 2, 0, h + 0.5), tilt, size=0.36, color='#FFFFFF', border=1)
        if lab.get('d'):
            _rope3(nm + 'dd', [(cx - r, -r - 0.3, 0.02), (cx + r, -r - 0.3, 0.02)], 0.022, clay(B.INK2))
            tag3(nm + 'td', lab['d'], (cx, -r - 0.5, 0.02), tilt - 10, size=0.36)
        if lab.get('h'):
            _rope3(nm + 'dh', [(cx - r - 0.3, 0, 0), (cx - r - 0.3, 0, h)], 0.022, clay(B.INK2))
            tag3(nm + 'th', lab['h'], (cx - r - 0.95, 0, h / 2 - 0.2), tilt, size=0.36)
        if lab.get('water') and fill > 0:
            _rope3(nm + 'dv', [(cx + r + 0.25, 0, 0), (cx + r + 0.25, 0, fill * h)], 0.022, clay('#2F86E0'))
            tag3(nm + 'tv', lab['water'], (cx + r + 0.85, 0, fill * h / 2 - 0.2), tilt, size=0.34, color='#E3F1FC')
        if lab.get('top'):
            tag3(nm + 'tt', lab['top'], (cx, r, h + (0.55 if t != 'bottle' else h * 0.5 + 0.4)), tilt, size=0.36, color='#FFF6C9', border=1)


def _tapered(nm, cx, r0, r1, h, m):
    import bmesh
    bm = bmesh.new()
    n = 48
    lo = [bm.verts.new((cx + r0 * math.cos(2 * math.pi * i / n), r0 * math.sin(2 * math.pi * i / n), 0)) for i in range(n)]
    hi = [bm.verts.new((cx + r1 * math.cos(2 * math.pi * i / n), r1 * math.sin(2 * math.pi * i / n), h)) for i in range(n)]
    bm.faces.new(lo[::-1])
    for i in range(n):
        bm.faces.new([lo[i], lo[(i + 1) % n], hi[(i + 1) % n], hi[i]])
    me = bpy.data.meshes.new(nm)
    bm.to_mesh(me)
    bm.free()
    o = B._link(nm, me, m)
    sol = o.modifiers.new('Solid', 'SOLIDIFY')
    sol.thickness = 0.06
    for p in o.data.polygons:
        p.use_smooth = True
    return o


# ------------------------------------------------------------------ two balances
def balances(sp, samples):
    hh = BW * 0.44
    B.new_sheet(W_PX, int(round(W_PX * hh / BW / 2)) * 2, samples=samples, level='primary')
    real = B.new_sheet
    B.new_sheet = lambda *a, **k: None
    try:
        for i, one in enumerate(sp['pairs']):
            before = set(o.name for o in bpy.data.objects)
            KD.balance(dict(one, labels=None), samples)
            new = [o for o in bpy.data.objects if o.name not in before]
            k = 0.6
            dx = (-BW / 4 - 0.1) if i == 0 else (BW / 4 + 0.1)
            move(new, Matrix.Translation((dx, 0.55, 0)) @ Matrix.Scale(k, 4))
            if one.get('caption'):
                text(f'cap{i}', one['caption'], dx, -hh / 2 + 0.55, size=0.42, anchor='c', upright=True, pill=B.PAPER, z=0.3)
    finally:
        B.new_sheet = real


KINDS = dict(card=card_kind, plan=plan, map=map_kind, stall=stall, tank=tank_kind, balances=balances)
