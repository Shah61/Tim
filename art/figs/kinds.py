"""
Figure kinds. Each takes a spec (a dict from the question bank) and builds
its scene on a fresh sheet. Coordinates in specs are maths coordinates.
"""
import bpy, math
import board as B
from board import BW, Frame, along, compass, pebble, round_rect_pts, text, snake, stroke, bead, dashed, cone_tip, flat_poly, tile, ink, clay, film, ring

W_PX = 900


def fmt(v):
    if abs(v - round(v)) < 1e-9:
        n = int(round(v))
        return f'{n:,}'.replace(',', ' ') if abs(n) >= 10000 else str(n)
    return ('%.2f' % v).rstrip('0').rstrip('.')


def colour(c, i=0):
    if c is None:
        return B.SERIES[i % len(B.SERIES)]
    if isinstance(c, int):
        return B.SERIES[c % len(B.SERIES)]
    return c


def px(h_units):
    return W_PX, int(round(W_PX * h_units / BW / 2)) * 2


# ------------------------------------------------------------------ geometry utils
def clip_half(poly, a, b, c, keep_ge=True):
    """Sutherland–Hodgman: keep the part of poly where a*x+b*y+c >= 0 (or <= 0)."""
    s = 1 if keep_ge else -1
    f = lambda p: s * (a * p[0] + b * p[1] + c)
    out = []
    for i in range(len(poly)):
        P, Q = poly[i], poly[(i + 1) % len(poly)]
        fp, fq = f(P), f(Q)
        if fp >= 0:
            out.append(P)
        if (fp >= 0) != (fq >= 0):
            t = fp / (fp - fq)
            out.append((P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t))
    return out


def sample(fn, a, b, y0, y1, n=360):
    """Sample y = fn(x) on [a, b]; split where it leaves [y0, y1] (clipped exactly
    at the edge) or jumps (asymptotes)."""
    env = {k: getattr(math, k) for k in ('sqrt', 'exp', 'log', 'pi', 'fabs', 'floor')}
    env.update(sin=lambda d: math.sin(math.radians(d)), cos=lambda d: math.cos(math.radians(d)),
               tan=lambda d: math.tan(math.radians(d)), abs=abs)
    f = eval('lambda x: ' + fn, env)
    segs, cur = [], []
    prev = None
    span = y1 - y0
    for i in range(n + 1):
        x = a + (b - a) * i / n
        try:
            y = f(x)
        except (ZeroDivisionError, ValueError, OverflowError):
            y = None
        if y is not None and prev is not None and prev[1] is not None and abs(y - prev[1]) > span * 1.5:
            y_break = True
        else:
            y_break = False
        inside = y is not None and y0 <= y <= y1
        if y_break:
            if len(cur) > 1:
                segs.append(cur)
            cur = []
        if inside:
            if not cur and prev is not None and prev[1] is not None and not y_break:
                # entering: clip to the edge
                py = prev[1]
                edge = y1 if py > y1 else y0
                if py != y:
                    t = (edge - py) / (y - py)
                    cur.append((prev[0] + (x - prev[0]) * t, edge))
            cur.append((x, y))
        else:
            if cur and y is not None and not y_break:
                py = cur[-1][1]
                edge = y1 if y > y1 else y0
                t = (edge - py) / (y - py) if y != py else 0
                cur.append((cur[-1][0] + (x - cur[-1][0]) * t, edge))
            if len(cur) > 1:
                segs.append(cur)
            cur = []
        prev = (x, y)
    if len(cur) > 1:
        segs.append(cur)
    return segs


def arrow(name, pts, r, col, tip=True):
    m = clay(col)
    o = snake(name, pts[:-1] + [_back(pts[-2], pts[-1], r * 3.2)], r, m)
    if tip:
        a = math.degrees(math.atan2(pts[-1][1] - pts[-2][1], pts[-1][0] - pts[-2][0]))
        cone_tip(name + '_tip', pts[-1][0], pts[-1][1], a, r * 2.6, r * 6, m)
    return o


def _back(p, q, d):
    L = math.hypot(q[0] - p[0], q[1] - p[1])
    return (q[0] - (q[0] - p[0]) / L * d, q[1] - (q[1] - p[1]) / L * d)


# ------------------------------------------------------------------ plot: graphs on kertas graf
def plot(sp, samples):
    k = B.kfor(sp.get('level'))
    x0, x1, xs = sp['x']
    y0, y1, ys = sp['y']
    nx, ny = (x1 - x0) / xs, (y1 - y0) / ys
    xl = sp.get('xlabel', 'x')
    yl = sp.get('ylabel', 'y')
    long_x = len(xl) > 2
    long_y = len(yl) > 2
    ylw = max(len(fmt(v)) for v in (y0, y1, ys)) * 0.27 * k
    ml = 0.75 + ylw
    mr = 0.75 if long_x else 0.75 + 0.27 * k * max(1, len(xl))
    mb = 0.75 + 0.3 * k + (0.6 * k if long_x else 0)
    mt = 0.75 + (0.6 * k if long_y else 0)
    cell = sp.get('cell') or (BW - ml - mr) / nx
    h = ny * cell + mb + mt
    maxh = BW * sp.get('maxAspect', 1.0)
    if h > maxh:
        cell = (maxh - mb - mt) / ny
        h = maxh
    h = max(h, BW * 0.45)
    cx = (ml - mr) / 2
    cy = (mb - mt) / 2
    F = Frame((x0, x1), (y0, y1), cell, (cx, cy), xs, ys)
    sub = 5 if cell >= 0.8 else (2 if cell >= 0.42 else 1)
    gx, gy = F(x0, y0)
    w, hp = px(h)
    B.new_sheet(w, hp, samples=samples, level=sp.get('level', 'secondary'),
                grid=None if sp.get('grid') is False else dict(origin=(gx, gy), cell=cell, sub=sub))
    INK = B.INK
    axm = clay(INK, sss=0.08, var=0.03, prints=0.25)
    ar = 0.045 * k
    # ---- shaded regions first (films under everything)
    for i, rg in enumerate(sp.get('regions', [])):
        poly = [(F.x0, F.y0), (F.x1, F.y0), (F.x1, F.y1), (F.x0, F.y1)]
        if 'poly' in rg:
            poly = [tuple(p) for p in rg['poly']]
        for a, b, c, op in rg.get('half', []):
            poly = clip_half(poly, a, b, c, keep_ge=op in ('>=', '>'))
        if len(poly) >= 3:
            flat_poly(f'region{i}', [F(*p) for p in poly], z=0.0015 + i * 0.0003, mat=film(B.SOFT.get(colour(rg.get('color'), i), colour(rg.get('color'), i)), rg.get('alpha', 0.55)))
    # ---- bars (histograms) sit on the x axis
    for i, b in enumerate(sp.get('bars', [])):
        c = colour(b.get('color', sp.get('barColor', 1)))
        p0 = F(b['x0'], max(y0, 0))
        p1 = F(b['x1'], b['h'])
        g = 0.035
        tile(f'bar{i}', [(p0[0] + g, p0[1]), (p1[0] - g, p0[1]), (p1[0] - g, p1[1]), (p0[0] + g, p1[1])], 0.09, clay(c), bevel=0.04)
    # ---- axes
    ya = 0 if y0 <= 0 <= y1 else y0
    xa = 0 if x0 <= 0 <= x1 else x0
    over = 0.5
    ax0 = F(x0, ya)
    ax1 = F(x1, ya)
    if sp.get('axes', True):
        snake('xaxis', [(ax0[0] - (0.25 if x0 < xa else 0), ax0[1]), (ax1[0] + over - 0.25, ax1[1])], ar, axm)
        cone_tip('xtip', ax1[0] + over, ax1[1], 0, ar * 2.7, 0.36, axm)
        ay0 = F(xa, y0)
        ay1 = F(xa, y1)
        snake('yaxis', [(ay0[0], ay0[1] - (0.25 if y0 < ya else 0)), (ay1[0], ay1[1] + over - 0.25)], ar, axm)
        cone_tip('ytip', ay1[0], ay1[1] + over, 90, ar * 2.7, 0.36, axm)
        # titles
        if long_x:
            text('xt', xl, (F.box[0] + F.box[2]) / 2, F.box[1] - 1.0, size=0.42, anchor='s', col=B.INK2, upright=True)
        else:
            text('xt', xl, ax1[0] + over + 0.16, ax1[1], size=0.5, anchor='e')
        if long_y:
            text('yt', yl, ay1[0] - 0.1, ay1[1] + over + 0.22, size=0.42, anchor='ne', col=B.INK2, upright=True)
        else:
            text('yt', yl, ay1[0] + 0.2, ay1[1] + over + 0.02, size=0.5, anchor='e')
        # ticks + numbers
        tick = stroke
        tm = ink(INK)
        for i, cat in enumerate(sp.get('xcats', [])):
            k_ = sp.get('catw', 1)
            p = F((i + 0.5) * k_, ya)
            text(f'cat{i}', cat, p[0], p[1] - 0.24, size=0.4, anchor='s', pill=B.PAPER, pill_pad=(0.06, 0.04), upright=True)
        dense = lambda c: 5 if c < 0.3 else (2 if c < 0.62 * k / 1.28 else 1)
        lxs = sp.get('xl', xs * dense(cell))
        lys = sp.get('yl', ys * dense(cell))
        both0 = x0 <= 0 <= x1 and y0 <= 0 <= y1
        n = 0
        v = x0
        while v <= x1 + 1e-9 and sp.get('xticks', True):
            if abs(v - xa) > 1e-9 or not both0:
                p = F(v, ya)
                tick(f'xtick{n}', [(p[0], p[1] - 0.1), (p[0], p[1] + 0.1)], 0.028, tm)
                if abs((v - x0) / lxs - round((v - x0) / lxs)) < 1e-6 and not (abs(v - xa) < 1e-9 and both0):
                    if not (abs(v - xa) < 1e-9 and x0 == xa and y0 == ya and sp.get('zero', True) is False):
                        text(f'xn{n}', fmt(v), p[0], p[1] - 0.2, size=0.4, anchor='s', pill=B.PAPER, pill_pad=(0.06, 0.04))
            v += xs
            n += 1
        n = 0
        v = y0
        while v <= y1 + 1e-9:
            if abs(v - ya) > 1e-9:
                p = F(xa, v)
                tick(f'ytick{n}', [(p[0] - 0.1, p[1]), (p[0] + 0.1, p[1])], 0.028, tm)
                if abs((v - y0) / lys - round((v - y0) / lys)) < 1e-6:
                    text(f'yn{n}', fmt(v), p[0] - 0.2, p[1], size=0.4, anchor='w', pill=B.PAPER, pill_pad=(0.06, 0.04))
            v += ys
            n += 1
        if both0:
            o = F(0, 0)
            text('origin', 'O' if sp.get('O', sp.get('level') != 'primary') else '0', o[0] - 0.16, o[1] - 0.16, size=0.4, anchor='sw', pill=B.PAPER, pill_pad=(0.05, 0.03), upright=not sp.get('O', sp.get('level') != 'primary'))
        elif xa == x0 and ya == y0:
            o = F(x0, y0)
            text('origin', fmt(x0) if x0 == y0 else '', o[0] - 0.16, o[1] - 0.2, size=0.4, anchor='sw', pill=B.PAPER, pill_pad=(0.05, 0.03))
    # ---- guide lines (printed dashes: reading values off a graph)
    for i, g in enumerate(sp.get('guides', [])):
        pts = [F(*p) for p in g['pts']]
        dashed(f'guide{i}', pts, 0.03, ink(B.INK2), dash=0.2, gap=0.14, printed=True)
    # ---- shapes (clay tiles: transformations, polygons on the plane)
    for i, s in enumerate(sp.get('shapes', [])):
        c = colour(s.get('color'), i)
        pts = [F(*p) for p in s['pts']]
        if s.get('ghost'):
            flat_poly(f'ghost{i}', pts, z=0.002, mat=film(c, 0.22))
            dashed(f'ghostline{i}', pts + [pts[0]], 0.035, clay(c), dash=0.24, gap=0.16)
        else:
            tile(f'shape{i}', pts, 0.075, clay(c), bevel=0.035)
        for j, lab in enumerate(s.get('labels', [])):
            if not lab:
                continue
            p = pts[j]
            cxs = sum(q[0] for q in pts) / len(pts)
            cys = sum(q[1] for q in pts) / len(pts)
            dx, dy = p[0] - cxs, p[1] - cys
            L = math.hypot(dx, dy) or 1
            text(f's{i}l{j}', lab, p[0] + dx / L * 0.34, p[1] + dy / L * 0.34, size=0.42, anchor='c', pill=B.PAPER, pill_pad=(0.05, 0.03))
        if s.get('name'):
            cxs = sum(q[0] for q in pts) / len(pts)
            cys = sum(q[1] for q in pts) / len(pts)
            text(f's{i}n', s['name'], cxs, cys, size=0.5, anchor='c', col=B.INK)
    # ---- straight lines and segments (clay)
    for i, ln in enumerate(sp.get('lines', [])):
        c = colour(ln.get('color'), i)
        r = ln.get('r', 0.07) * k
        if 'pts' in ln:
            pts = [F(*p) for p in ln['pts']]
        else:   # an infinite line a*x + b*y + c = 0 clipped to the frame
            a, b, cc = ln['abc']
            box = [(F.x0, F.y0), (F.x1, F.y0), (F.x1, F.y1), (F.x0, F.y1)]
            hits = []
            for j in range(4):
                P, Q = box[j], box[(j + 1) % 4]
                fp = a * P[0] + b * P[1] + cc
                fq = a * Q[0] + b * Q[1] + cc
                if fp == 0:
                    hits.append(P)
                if fp * fq < 0:
                    t = fp / (fp - fq)
                    hits.append((P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t))
            if len(hits) < 2:
                continue
            pts = [F(*hits[0]), F(*hits[1])]
        if ln.get('dash'):
            dashed(f'line{i}', pts, r * 0.8, clay(c), dash=0.3, gap=0.2)
        elif ln.get('arrow'):
            arrow(f'line{i}', pts, r, c)
        else:
            snake(f'line{i}', pts, r, clay(c))
        if ln.get('label'):
            if 'at' in ln:
                at, pos = F(*ln['at']), ln.get('pos', 'ne')
            else:
                at, pos = along(pts, ln.get('t', 0.82), ln.get('side', 1), 0.3)
            text(f'line{i}l', ln['label'], at[0], at[1], size=0.44, anchor=pos, pill=B.PAPER)
    # ---- curves
    multi = len(sp.get('curves', [])) > 1
    for i, cv in enumerate(sp.get('curves', [])):
        c = colour(cv.get('color'), i)
        a, b = cv.get('range', (x0, x1))
        r = cv.get('r', 0.095) * k
        segs = sample(cv['fn'], a, b, y0, y1)
        for j, seg in enumerate(segs):
            pts = [F(*p) for p in seg]
            if cv.get('dash'):
                dashed(f'curve{i}_{j}', pts, r * 0.8, clay(c), dash=0.3, gap=0.2)
            else:
                snake(f'curve{i}_{j}', pts, r, clay(c))
        if cv.get('label'):
            if 'at' in cv:
                at, pos = F(*cv['at']), cv.get('pos', 'e')
            else:
                longest = max(segs, key=len)
                at, pos = along([F(*p) for p in longest], cv.get('t', 0.8), cv.get('side', 1), 0.34)
            t = text(f'curve{i}l', cv['label'], at[0], at[1], size=0.46, anchor=pos, pill=B.PAPER)
            if multi and cv.get('key', 'at' not in cv):   # a label pinned to the curve's end needs no key
                yy = (t['y0'] + t['y1']) / 2
                snake(f'curve{i}key', [(t['x0'] - 0.62, yy), (t['x0'] - 0.18, yy)], r * 0.9, clay(c))
    # ---- arrows (vectors, translations)
    for i, ar_ in enumerate(sp.get('arrows', [])):
        pts = [F(*p) for p in ar_['pts']]
        arrow(f'arrow{i}', pts, ar_.get('r', 0.05) * k, colour(ar_.get('color', '#1E2A25')))
    # ---- points
    for i, pt in enumerate(sp.get('points', [])):
        p = F(*pt['at'])
        c = colour(pt.get('color', B.INK))
        r = pt.get('r', 0.15) * k
        if pt.get('open'):
            ring(f'pt{i}', p[0], p[1], r * 0.75, r * 0.5, clay(c))
        else:
            bead(f'pt{i}', p[0], p[1], r, clay(c, sss=0.1))
        if pt.get('label'):
            pos = pt.get('pos', 'ne')
            d = {'n': (0, 1), 's': (0, -1), 'e': (1, 0), 'w': (-1, 0), 'ne': (0.7, 0.7), 'nw': (-0.7, 0.7), 'se': (0.7, -0.7), 'sw': (-0.7, -0.7), 'c': (0, 0)}[pos]
            off = r + 0.12
            text(f'pt{i}l', pt['label'], p[0] + d[0] * off, p[1] + d[1] * off, size=0.44, anchor=pos, pill=B.PAPER, pill_pad=(0.06, 0.04))
    # ---- free text
    for i, t in enumerate(sp.get('texts', [])):
        p = F(*t['at'])
        text(f'txt{i}', t['s'], p[0], p[1], size=t.get('size', 0.44), anchor=t.get('pos', 'c'), pill=None if t.get('bare') else B.PAPER, col=t.get('ink', B.INK))
    return F




# ------------------------------------------------------------------ bar chart (clay bars on kertas graf)
def bar(sp, samples):
    cats = sp['cats']
    n = len(cats)
    series = sp.get('series') or [{'values': sp['values'], 'color': sp.get('color', 1)}]
    m = len(series)
    mx, st = sp['max'], sp['step']
    ny = mx / st
    k = B.kfor(sp.get('level'))
    ylw = len(fmt(mx)) * 0.27 * k
    ml, mr = 0.75 + ylw, 1.0
    mb = 0.75 + 0.3 * k + (0.6 * k if len(sp.get('xlabel', '')) > 2 else 0)
    mt = 0.75 + (0.6 * k if len(sp.get('ylabel', '')) > 2 else 0) + (0.7 if m > 1 else 0)
    cell = (BW * sp.get('aspect', 0.62) - mb - mt) / ny
    kc = max(1.0, (BW - ml - mr) / (n * cell))
    bars = []
    bw = kc * 0.64 / m
    for si, se in enumerate(series):
        for i, v in enumerate(se['values']):
            x0 = i * kc + kc * 0.18 + si * bw
            c = se.get('color', si if m > 1 else 1)
            bars.append({'x0': x0, 'x1': x0 + bw, 'h': v, 'color': c})
    p = dict(kind='plot', level=sp.get('level'), x=[0, n * kc, 1], y=[0, mx, st], xlabel=sp.get('xlabel', ''),
             ylabel=sp.get('ylabel', ''), bars=bars, xticks=False, xcats=cats, catw=kc, maxAspect=0.95, cell=cell,
             yl=sp.get('yl', st), O=False)
    F = plot(p, samples)
    if sp.get('showValues'):
        for i, b in enumerate(bars):
            q = F((b['x0'] + b['x1']) / 2, b['h'])
            text(f'bv{i}', fmt(b['h']), q[0], q[1] + 0.16, size=0.38, anchor='n', pill=B.PAPER, pill_pad=(0.05, 0.03))
    if m > 1:
        y = F.box[3] + 0.95
        widths = [0.6 + 0.26 * len(se['name']) * B.S.k + 0.6 for se in series]
        x = F.box[2] - sum(widths)
        for si, se in enumerate(series):
            c = colour(se.get('color', si))
            tile(f'leg{si}', round_rect_pts(x, y - 0.2, x + 0.42, y + 0.2, 0.06), 0.07, clay(c), bevel=0.03)
            t = text(f'legt{si}', se['name'], x + 0.58, y, size=0.4, anchor='e', upright=True)
            x = t['x1'] + 0.6
    return F


# ------------------------------------------------------------------ number line
def numline(sp, samples):
    a, b, st = sp['from'], sp['to'], sp['step']
    n = round((b - a) / st)
    unit = min(sp.get('unit', 1.7), (BW - 2.4) / n)
    jumps = sp.get('jumps', [])
    rays = sp.get('rays', [])
    hh = 3.3 + (1.0 + 0.5 * max([abs(j['to'] - j['from']) / st for j in jumps] + [0]) * unit * 0.35 if jumps else 0) + (0.9 if rays else 0) + (0.9 if sp.get('points') else 0)
    hh = max(hh, BW * 0.3)
    w, hp = px(hh)
    B.new_sheet(w, hp, samples=samples, level=sp.get('level', 'secondary'))
    k = B.S.k
    base = -hh / 2 + 1.35
    X = lambda v: -n * unit / 2 + (v - a) / st * unit
    lm = clay(B.INK, sss=0.08, var=0.03, prints=0.25)
    r = 0.05 * k
    ends = sp.get('arrows', True)
    e0, e1 = X(a) - (0.55 if ends else 0.1), X(b) + (0.55 if ends else 0.1)
    snake('line', [(e0 + (0.25 if ends else 0), base), (e1 - (0.25 if ends else 0), base)], r, lm)
    if ends:
        cone_tip('tipR', e1, base, 0, r * 2.7, 0.36, lm)
        cone_tip('tipL', e0, base, 180, r * 2.7, 0.36, lm)
    tm = ink(B.INK)
    labels = {round(float(kk), 6): v for kk, v in sp.get('labels', {}).items()}
    hide = set(round(float(v), 6) for v in sp.get('hide', []))
    ls = sp.get('every', 1)
    minor = sp.get('minor', 0)
    for i in range(n + 1):
        v = a + i * st
        x = X(v)
        major = i % ls == 0
        stroke(f'tick{i}', [(x, base - (0.2 if major else 0.13)), (x, base + (0.2 if major else 0.13))], 0.032 if major else 0.024, tm)
        key = round(v, 6)
        if key in hide:
            continue
        lab = labels.get(key, fmt(v) if major else None)
        if lab:
            text(f'n{i}', lab, x, base - 0.34, size=0.44, anchor='s')
        if minor and i < n:
            for j in range(1, minor):
                xm = x + unit * j / minor
                stroke(f'm{i}_{j}', [(xm, base - 0.1), (xm, base + 0.1)], 0.02, tm)
    # rays and segments (inequalities): drawn just above the line
    for i, ry in enumerate(rays):
        c = colour(ry.get('color', 0))
        y = base + 0.55 + i * 0.5
        x0 = X(ry['from'])
        if 'to' in ry:
            x1 = X(ry['to'])
            snake(f'ray{i}', [(x0, y), (x1, y)], 0.075 * k, clay(c))
            for nm, xx, op in (('a', x0, ry.get('open')), ('b', x1, ry.get('open_to'))):
                if op:
                    ring(f'ray{i}{nm}', xx, y, 0.14 * k, 0.07 * k, clay(c), z0=0.04)
                    flat_poly(f'ray{i}{nm}h', [(xx + 0.1 * k * math.cos(t), y + 0.1 * k * math.sin(t)) for t in [j * math.pi / 12 for j in range(24)]], z=0.16, mat=B.paper_plain())
                else:
                    bead(f'ray{i}{nm}', xx, y, 0.17 * k, clay(c, sss=0.1))
            stroke(f'ray{i}da', [(x0, base), (x0, y)], 0.022, ink(B.INK2))
            stroke(f'ray{i}db', [(x1, base), (x1, y)], 0.022, ink(B.INK2))
        else:
            d = ry.get('dir', 1)
            xe = e1 if d > 0 else e0
            arrow(f'ray{i}', [(x0, y), (xe, y)], 0.075 * k, c)
            if ry.get('open'):
                ring(f'ray{i}o', x0, y, 0.14 * k, 0.07 * k, clay(c), z0=0.04)
                flat_poly(f'ray{i}oh', [(x0 + 0.1 * k * math.cos(t), y + 0.1 * k * math.sin(t)) for t in [j * math.pi / 12 for j in range(24)]], z=0.16, mat=B.paper_plain())
            else:
                bead(f'ray{i}o', x0, y, 0.17 * k, clay(c, sss=0.1))
            stroke(f'ray{i}d', [(x0, base), (x0, y)], 0.022, ink(B.INK2))
    # jumps (hops along the line)
    top = base
    for i, j in enumerate(jumps):
        c = colour(j.get('color', 1))
        x0, x1 = X(j['from']), X(j['to'])
        hgt = 0.45 + abs(x1 - x0) * 0.22
        pts = [(x0 + (x1 - x0) * t, base + 0.18 + hgt * math.sin(math.pi * t)) for t in [q / 40 for q in range(41)]]
        arrow(f'jump{i}', pts, 0.05 * k, c)
        top = max(top, base + 0.18 + hgt)
        if j.get('label'):
            text(f'jl{i}', j['label'], (x0 + x1) / 2, base + 0.3 + hgt, size=0.5, anchor='n', pill=B.PAPER, pill_pad=(0.06, 0.04))
    for i, pt in enumerate(sp.get('points', [])):
        x = X(pt['at'])
        c = colour(pt.get('color', 0))
        if pt.get('open'):
            ring(f'p{i}', x, base, 0.14 * k, 0.07 * k, clay(c), z0=0.04)
        else:
            bead(f'p{i}', x, base, 0.17 * k, clay(c, sss=0.1), z0=0.02)
        if pt.get('label'):
            text(f'pl{i}', pt['label'], x, base + 0.42, size=0.46, anchor='n', pill=B.PAPER, pill_pad=(0.06, 0.04))
    for i, u in enumerate(sp.get('boxes', [])):   # a "?" card pointing at a spot
        x = X(u['at'])
        y = base + 0.95
        tile(f'box{i}', round_rect_pts(x - 0.36, y - 0.34, x + 0.36, y + 0.34, 0.1), 0.1, clay(B.LIME if 'color' not in u else colour(u['color'])), bevel=0.04)
        text(f'boxt{i}', u.get('s', '?'), x, y, size=0.5, anchor='c', z=0.105)
        stroke(f'boxl{i}', [(x, base + 0.24), (x, y - 0.36)], 0.025, ink(B.INK2))
    return X


# ------------------------------------------------------------------ pie chart (a clay disc cut in wedges)
PIE = ['#F58A70', '#6FA9EA', '#4FB08E', '#FFCB66', '#C98BDB', '#EA86B5']


def pie(sp, samples):
    parts = sp['parts']
    tot = float(sum(p['v'] for p in parts))
    hh = BW * sp.get('aspect', 0.62)
    w, hp = px(hh)
    B.new_sheet(w, hp, samples=samples, level=sp.get('level', 'secondary'))
    Rr = sp.get('r', min(3.5, hh / 2 - 1.1))
    cx, cy = sp.get('cx', 0), 0
    a = float(sp.get('start', 90.0))   # where the first wedge starts (degrees, anticlockwise from east)
    for i, p in enumerate(parts):
        span = 360 * p['v'] / tot
        a0, a1 = a - span, a
        a = a0
        mid = math.radians((a0 + a1) / 2)
        push = 0.07 + (0.35 if p.get('out') else 0)
        ox, oy = cx + math.cos(mid) * push, cy + math.sin(mid) * push
        steps = max(4, int(span / 3))
        pts = [(ox, oy)] + [(ox + Rr * math.cos(math.radians(a1 - span * t / steps)), oy + Rr * math.sin(math.radians(a1 - span * t / steps))) for t in range(steps + 1)]
        col = p.get('color')
        col = PIE[i % len(PIE)] if col is None else (PIE[col % len(PIE)] if isinstance(col, int) else col)
        th = 0.28
        tile(f'w{i}', pts, th, clay(col, prints=0.25), bevel=0.07)
        inside = span >= sp.get('inside', 42)
        lab = p.get('text')
        if lab is None:
            bits = []
            if p.get('label'):
                bits.append(p['label'])
            show = sp.get('show', 'pct')
            if show == 'pct':
                bits.append(fmt(100 * p['v'] / tot) + '%')
            elif show == 'deg':
                bits.append(fmt(span) + '°')
            elif show == 'value':
                bits.append(fmt(p['v']))
            lab = '\n'.join(bits)
        if not lab:
            continue
        lines = lab.split('\n')
        if inside:
            rr = Rr * (0.6 if span < 120 else 0.5)
            x, y = ox + rr * math.cos(mid), oy + rr * math.sin(mid)
            for j, ln in enumerate(lines):
                text(f'wl{i}_{j}', ln, x, y + (len(lines) - 1) * 0.3 - j * 0.6, size=0.42 if j < len(lines) - 1 else 0.4, anchor='c', z=th + 0.003, upright=j < len(lines) - 1)
        else:
            x, y = ox + (Rr + 0.3) * math.cos(mid), oy + (Rr + 0.3) * math.sin(mid)
            anc = compass(math.cos(mid), math.sin(mid))
            up = math.sin(mid) > 0.25   # above the pie the block grows upwards, away from it
            for j, ln in enumerate(lines):
                yy = y + (len(lines) - 1 - j) * 0.6 if up else y - j * 0.6
                text(f'wl{i}_{j}', ln, x, yy, size=0.4, anchor=anc, pill=B.PAPER, pill_pad=(0.06, 0.04), upright=j < len(lines) - 1)
    if sp.get('angle'):   # mark one wedge's angle at the centre (find-the-angle questions)
        i = sp['angle']['part']
        a = float(sp.get('start', 90.0))
        for j, p in enumerate(parts):
            span = 360 * p['v'] / tot
            if j == i:
                a0, a1 = a - span, a
                rr = 0.75
                pts = [(cx + rr * math.cos(math.radians(a1 - span * t / 30)), cy + rr * math.sin(math.radians(a1 - span * t / 30))) for t in range(31)]
                stroke('angarc', pts, 0.04, ink(B.INK), z=0.29)
                mid = math.radians((a0 + a1) / 2)
                text('angl', sp['angle']['s'], cx + 1.15 * math.cos(mid), cy + 1.15 * math.sin(mid), size=0.44, anchor='c', z=0.29)
            a -= span


# ------------------------------------------------------------------ Venn diagram (sets on a tray, regions tinted by shader)
VENN = {
    1: dict(c=[(0, 0)], r=[2.5], at={'A': (0, 0), '': (4.6, -2.6)}),
    2: dict(c=[(-1.35, 0), (1.35, 0)], r=[2.35, 2.35], at={'A': (-2.35, 0), 'AB': (0, 0), 'B': (2.35, 0), '': (5.0, -2.75)}),
    3: dict(c=[(-1.2, 0.72), (1.2, 0.72), (0, -1.08)], r=[2.1, 2.1, 2.1],
            at={'A': (-2.05, 1.35), 'B': (2.05, 1.35), 'C': (0, -2.15), 'AB': (0, 1.62), 'AC': (-1.2, -0.45), 'BC': (1.2, -0.45), 'ABC': (0, 0.3), '': (5.1, -2.8)}),
    'subset': dict(c=[(0, 0), (0.7, -0.25)], r=[2.9, 1.35], at={'A': (-1.55, 0.6), 'AB': (0.7, -0.25), 'B': (0.7, -0.25), '': (5.0, -2.75)}),
    'disjoint': dict(c=[(-2.4, 0), (2.4, 0)], r=[1.9, 1.9], at={'A': (-2.4, 0), 'B': (2.4, 0), '': (0, -2.6)}),
}


def venn(sp, samples):
    names = [s_['name'] for s_ in sp['sets']]
    n = len(names)
    lay = VENN[sp.get('layout', n)]
    hh = BW * 0.6
    w, hp = px(hh)
    B.new_sheet(w, hp, samples=samples, level=sp.get('level', 'secondary'))
    ux0, uy0, ux1, uy1 = -6.4, -3.55, 6.4, 3.55
    # universal set: a pressed clay tray outline
    snake('U', round_rect_pts(ux0, uy0, ux1, uy1, 0.35), 0.05, clay(B.INK, sss=0.08), closed=True)
    text('Ulab', sp.get('U', 'ξ'), ux0 + 0.3, uy1 - 0.3, size=0.6, anchor='se')
    # shading: one plane, a shader decides which regions are tinted
    shade = sp.get('shade', [])
    if shade:
        m = bpy.data.materials.new('VennShade')
        m.use_nodes = True
        N, L = m.node_tree.nodes, m.node_tree.links
        P = N['Principled BSDF']
        P.inputs['Base Color'].default_value = B.C.srgb(sp.get('shadeColor', '#FFC46B'))
        P.inputs['Roughness'].default_value = 0.6
        tc = N.new('ShaderNodeTexCoord')
        ins = []
        for (cx_, cy_), rr in zip(lay['c'], lay['r']):
            d = N.new('ShaderNodeVectorMath'); d.operation = 'DISTANCE'
            L.new(tc.outputs['Object'], d.inputs[0]); d.inputs[1].default_value = (cx_, cy_, 0)
            mr = N.new('ShaderNodeMapRange')
            mr.inputs['From Min'].default_value = rr - 0.015
            mr.inputs['From Max'].default_value = rr + 0.015
            mr.inputs['To Min'].default_value = 1
            mr.inputs['To Max'].default_value = 0
            L.new(d.outputs['Value'], mr.inputs['Value'])
            inv = N.new('ShaderNodeMath'); inv.operation = 'SUBTRACT'
            inv.inputs[0].default_value = 1
            L.new(mr.outputs['Result'], inv.inputs[1])
            ins.append((mr.outputs['Result'], inv.outputs[0]))
        total = None
        letters = 'ABC'
        for reg in shade:
            prod = None
            for i in range(len(lay['c'])):
                sock = ins[i][0] if letters[i] in reg else ins[i][1]
                if prod is None:
                    prod = sock
                else:
                    mm = N.new('ShaderNodeMath'); mm.operation = 'MULTIPLY'
                    L.new(prod, mm.inputs[0]); L.new(sock, mm.inputs[1])
                    prod = mm.outputs[0]
            if total is None:
                total = prod
            else:
                ad = N.new('ShaderNodeMath'); ad.operation = 'ADD'; ad.use_clamp = True
                L.new(total, ad.inputs[0]); L.new(prod, ad.inputs[1])
                total = ad.outputs[0]
        al = N.new('ShaderNodeMath'); al.operation = 'MULTIPLY'
        L.new(total, al.inputs[0]); al.inputs[1].default_value = 0.75
        L.new(al.outputs[0], P.inputs['Alpha'])
        try:
            m.surface_render_method = 'BLENDED'
        except Exception:
            pass
        flat_poly('shade', round_rect_pts(ux0 + 0.06, uy0 + 0.06, ux1 - 0.06, uy1 - 0.06, 0.3), z=0.002, mat=m)
    for i, ((cx_, cy_), rr) in enumerate(zip(lay['c'], lay['r'])):
        c = colour(sp['sets'][i].get('color', i))
        pts = [(cx_ + rr * math.cos(2 * math.pi * t / 96), cy_ + rr * math.sin(2 * math.pi * t / 96)) for t in range(96)]
        snake(f'set{i}', pts, 0.065, clay(c), closed=True)
        ang = {0: 135, 1: 45, 2: -90}.get(i, 135) if n == 3 else ({0: 140, 1: 40}.get(i) if lay is not VENN.get('subset') else {0: 140, 1: 70}.get(i))
        if sp.get('layout') == 'disjoint':
            ang = 120 if i == 0 else 60
        lx, ly = cx_ + (rr + 0.3) * math.cos(math.radians(ang)), cy_ + (rr + 0.3) * math.sin(math.radians(ang))
        text(f'setn{i}', names[i], lx, ly, size=0.55, anchor=compass(math.cos(math.radians(ang)), math.sin(math.radians(ang))), upright=True)
    # contents: numbers or element lists
    for reg, items in sp.get('items', {}).items():
        at = lay['at'].get(reg)
        if at is None:
            continue
        items = items if isinstance(items, list) else [items]
        cols = min(3, len(items))
        rows = (len(items) + cols - 1) // cols
        for j, it in enumerate(items):
            r_, c_ = divmod(j, cols)
            x = at[0] + (c_ - (cols - 1) / 2) * 0.62
            y = at[1] - (r_ - (rows - 1) / 2) * 0.62
            text(f'it_{reg}_{j}', it, x, y, size=0.46, anchor='c')


# ------------------------------------------------------------------ geometry (shapes, angles, circles)
def _fit(pts, margin=1.3, maxa=0.95, mina=0.45, grid=None):
    xs = [p[0] for p in pts]
    ys = [p[1] for p in pts]
    x0, x1, y0, y1 = min(xs), max(xs), min(ys), max(ys)
    bw, bh = max(x1 - x0, 1e-3), max(y1 - y0, 1e-3)
    mx_ = margin * 1.45   # side labels ("6 cm") need more room across than up
    s = min((BW - 2 * mx_) / bw, (BW * maxa - 2 * margin) / bh)
    hh = min(BW * maxa, max(BW * mina, bh * s + 2 * margin))
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    return s, hh, (lambda x, y: ((x - cx) * s, (y - cy) * s))


def geo(sp, samples):
    P = {k: tuple(v) for k, v in sp.get('P', {}).items()}

    def pt(v):
        return P[v] if isinstance(v, str) else tuple(v)

    def verts(v):
        return [pt(c) for c in v] if isinstance(v, str) else [pt(c) for c in v]

    ext = list(P.values()) + [tuple(e) for e in sp.get('extent', [])]
    for c in sp.get('circles', []) + sp.get('arcs', []) + sp.get('sectors', []):
        cc = pt(c['c'])
        ext += [(cc[0] - c['r'], cc[1] - c['r']), (cc[0] + c['r'], cc[1] + c['r'])]
    s, hh, T = _fit(ext, sp.get('margin', 1.3), sp.get('maxAspect', 0.9))
    if sp.get('scale'):
        s = sp['scale']
    grid = None
    if sp.get('grid'):
        g0 = T(0, 0)
        grid = dict(origin=g0, cell=s * sp.get('gstep', 1), sub=sp.get('sub', 1 if s < 1.2 else 2), dots=sp['grid'] == 'dots')
    w, hp = px(hh)
    B.new_sheet(w, hp, samples=samples, level=sp.get('level', 'secondary'), grid=grid)
    k = B.S.k
    allc = [T(*p) for p in P.values()] or [(0, 0)]
    gcx = sum(p[0] for p in allc) / len(allc)
    gcy = sum(p[1] for p in allc) / len(allc)
    edge = clay(sp.get('ink', '#26332D'), sss=0.08, var=0.03)
    # regions / faces
    for i, pg in enumerate(sp.get('polys', [])):
        pts = [T(*p) for p in verts(pg['v'])]
        c = colour(pg.get('color'), i)
        if pg.get('tile'):
            tile(f'poly{i}', pts, 0.09 * k, clay(c), bevel=0.045)
        else:
            if pg.get('fill', True):
                flat_poly(f'polyf{i}', pts, z=0.0018 + i * 0.0002, mat=film(B.SOFT.get(c, c), pg.get('alpha', 0.6)))
            if pg.get('outline', True):
                if pg.get('dash'):
                    dashed(f'polyo{i}', pts + [pts[0]], 0.05 * k, clay(c if pg.get('colorEdge') else sp.get('ink', '#26332D')), dash=0.26, gap=0.18)
                else:
                    snake(f'polyo{i}', pts, 0.055 * k, clay(c) if pg.get('colorEdge') else edge, closed=True)
    for i, sc_ in enumerate(sp.get('sectors', [])):
        c = colour(sc_.get('color'), i + 2)
        cc = T(*pt(sc_['c']))
        rr = sc_['r'] * s
        a0, a1 = sc_['a0'], sc_['a1']
        n = max(8, int(abs(a1 - a0) / 4))
        arc = [(cc[0] + rr * math.cos(math.radians(a0 + (a1 - a0) * t / n)), cc[1] + rr * math.sin(math.radians(a0 + (a1 - a0) * t / n))) for t in range(n + 1)]
        if sc_.get('tile'):
            tile(f'sec{i}', [cc] + arc, 0.09 * k, clay(c), bevel=0.04)
        else:
            flat_poly(f'secf{i}', [cc] + arc, z=0.0019, mat=film(B.SOFT.get(c, c), 0.65))
            snake(f'seco{i}', [cc] + arc, 0.055 * k, edge, closed=True)
    for i, ci in enumerate(sp.get('circles', [])):
        cc = T(*pt(ci['c']))
        rr = ci['r'] * s
        pts = [(cc[0] + rr * math.cos(2 * math.pi * t / 120), cc[1] + rr * math.sin(2 * math.pi * t / 120)) for t in range(120)]
        c = colour(ci.get('color'), i + 1)
        if ci.get('fill'):
            flat_poly(f'circf{i}', pts, z=0.0017, mat=film(B.SOFT.get(c, c), 0.55))
        if ci.get('dash'):
            dashed(f'circ{i}', pts + [pts[0]], 0.045 * k, clay(c), dash=0.26, gap=0.18)
        else:
            snake(f'circ{i}', pts, 0.06 * k, clay(c) if ci.get('colorEdge', True) else edge, closed=True)
    for i, ar in enumerate(sp.get('arcs', [])):
        cc = T(*pt(ar['c']))
        rr = ar['r'] * s
        a0, a1 = ar['a0'], ar['a1']
        n = max(8, int(abs(a1 - a0) / 3))
        pts = [(cc[0] + rr * math.cos(math.radians(a0 + (a1 - a0) * t / n)), cc[1] + rr * math.sin(math.radians(a0 + (a1 - a0) * t / n))) for t in range(n + 1)]
        c = colour(ar.get('color'), i)
        if ar.get('dash'):
            dashed(f'arc{i}', pts, 0.045 * k, clay(c), dash=0.26, gap=0.18)
        else:
            snake(f'arc{i}', pts, 0.07 * k, clay(c))
    # segments
    for i, sg in enumerate(sp.get('segs', [])):
        pts = [T(*p) for p in verts(sg['v'])]
        c = sg.get('color')
        m = clay(colour(c)) if c is not None else edge
        r = sg.get('r', 0.055) * k
        if sg.get('dash'):
            dashed(f'seg{i}', pts, r * 0.8, m, dash=0.24, gap=0.17)
        elif sg.get('arrow'):
            arrow(f'seg{i}', pts, r, colour(c if c is not None else B.INK))
        else:
            snake(f'seg{i}', pts, r, m)
    # equal-length ticks and parallel arrows
    for i, mk in enumerate(sp.get('marks', [])):
        a_, b_ = [T(*p) for p in verts(mk['v'])]
        mx_, my_ = (a_[0] + b_[0]) / 2, (a_[1] + b_[1]) / 2
        L = math.hypot(b_[0] - a_[0], b_[1] - a_[1])
        ux, uy = (b_[0] - a_[0]) / L, (b_[1] - a_[1]) / L
        nmk = mk.get('n', 1)
        for j in range(nmk):
            o = (j - (nmk - 1) / 2) * 0.13
            cxm, cym = mx_ + ux * o, my_ + uy * o
            stroke(f'mk{i}_{j}', [(cxm - uy * 0.2, cym + ux * 0.2), (cxm + uy * 0.2, cym - ux * 0.2)], 0.04, ink(B.INK), z=0.2)
    for i, pa in enumerate(sp.get('par', [])):
        a_, b_ = [T(*p) for p in verts(pa['v'])]
        mx_, my_ = (a_[0] + b_[0]) / 2, (a_[1] + b_[1]) / 2
        L = math.hypot(b_[0] - a_[0], b_[1] - a_[1])
        ux, uy = (b_[0] - a_[0]) / L, (b_[1] - a_[1]) / L
        for j in range(pa.get('n', 1)):
            o = j * 0.2
            tx, ty = mx_ + ux * (o + 0.12), my_ + uy * (o + 0.12)
            stroke(f'pa{i}_{j}', [(tx - ux * 0.22 - uy * 0.16, ty - uy * 0.22 + ux * 0.16), (tx, ty), (tx - ux * 0.22 + uy * 0.16, ty - uy * 0.22 - ux * 0.16)], 0.045, ink(B.INK), z=0.2)
    # angles
    for i, an in enumerate(sp.get('angles', [])):
        A_, V, C_ = [T(*p) for p in verts(an['v'])]
        a1 = math.degrees(math.atan2(A_[1] - V[1], A_[0] - V[0]))
        a2 = math.degrees(math.atan2(C_[1] - V[1], C_[0] - V[0]))
        d = (a2 - a1) % 360
        if (d > 180) != bool(an.get('reflex')):
            a1, a2 = a2, a1
            d = 360 - d
        rr = an.get('r', 0.62) * k
        c = colour(an.get('color', 3))
        mid = math.radians(a1 + d / 2)
        if an.get('right'):
            q = 0.36 * k
            u1 = (math.cos(math.radians(a1)), math.sin(math.radians(a1)))
            u2 = (math.cos(math.radians(a2)), math.sin(math.radians(a2)))
            sq = [(V[0] + u1[0] * q, V[1] + u1[1] * q), (V[0] + (u1[0] + u2[0]) * q, V[1] + (u1[1] + u2[1]) * q), (V[0] + u2[0] * q, V[1] + u2[1] * q)]
            stroke(f'ang{i}', sq, 0.035, ink(B.INK), z=0.003)
            flat_poly(f'angf{i}', [V] + sq, z=0.0021, mat=film(B.SOFT.get(c, c), 0.75))
        else:
            n = max(6, int(d / 4))
            arc = [(V[0] + rr * math.cos(math.radians(a1 + d * t / n)), V[1] + rr * math.sin(math.radians(a1 + d * t / n))) for t in range(n + 1)]
            flat_poly(f'angf{i}', [V] + arc, z=0.0021, mat=film(B.SOFT.get(c, c), 0.8))
            stroke(f'ang{i}', arc, 0.035, ink(B.INK), z=0.003)
        if an.get('label'):
            lr = rr + (0.36 if d > 35 else 0.55) * k
            text(f'angl{i}', an['label'], V[0] + lr * math.cos(mid), V[1] + lr * math.sin(mid), size=0.44, anchor='c', pill=B.PAPER if sp.get('grid') else None, pill_pad=(0.04, 0.03))
    # side labels
    for i, sg in enumerate(sp.get('segs', []) + [dict(v=e['v'], label=e['label'], side=e.get('side')) for e in sp.get('sides', [])]):
        if not sg.get('label'):
            continue
        a_, b_ = [T(*p) for p in verts(sg['v'])[:2]]
        mx_, my_ = (a_[0] + b_[0]) / 2, (a_[1] + b_[1]) / 2
        L = math.hypot(b_[0] - a_[0], b_[1] - a_[1]) or 1
        nx, ny = -(b_[1] - a_[1]) / L, (b_[0] - a_[0]) / L
        side = sg.get('side')
        if side is None:
            side = 1 if (nx * (mx_ - gcx) + ny * (my_ - gcy)) >= 0 else -1
        nx, ny = nx * side, ny * side
        text(f'sl{i}', sg['label'], mx_ + nx * 0.3, my_ + ny * 0.3, size=0.44, anchor=compass(nx, ny), pill=B.PAPER if sp.get('grid') else None, pill_pad=(0.05, 0.03))
    # points and names
    for nm in sp.get('dots', []):
        p = T(*pt(nm))
        bead(f'dot{nm}', p[0], p[1], 0.11 * k, clay(B.INK, sss=0.08))
    names = sp.get('names', True)
    hide = set(sp.get('hide', []))
    pos = sp.get('namepos', {})
    if names:
        for nm, p0 in P.items():
            if nm in hide or (isinstance(names, list) and nm not in names) or nm.startswith('_'):
                continue
            p = T(*p0)
            if nm in pos:
                anc = pos[nm]
            else:
                dx, dy = p[0] - gcx, p[1] - gcy
                anc = compass(dx, dy) if math.hypot(dx, dy) > 1e-6 else 'ne'
            d = {'n': (0, 1), 's': (0, -1), 'e': (1, 0), 'w': (-1, 0), 'ne': (0.7, 0.7), 'nw': (-0.7, 0.7), 'se': (0.7, -0.7), 'sw': (-0.7, -0.7), 'c': (0, 0)}[anc]
            text(f'name{nm}', nm.replace("'", '′'), p[0] + d[0] * 0.2, p[1] + d[1] * 0.2, size=0.5, anchor=anc, pill=B.PAPER if sp.get('grid') else None, pill_pad=(0.04, 0.03))
    for i, t in enumerate(sp.get('texts', [])):
        p = T(*pt(t['at']))
        text(f'gt{i}', t['s'], p[0], p[1], size=t.get('size', 0.44), anchor=t.get('pos', 'c'), pill=B.PAPER if sp.get('grid') else None, upright=t.get('upright', False))
    return T


# ------------------------------------------------------------------ network (graph theory)
def network(sp, samples):
    N_ = {k: tuple(v) for k, v in sp['nodes'].items()}
    s, hh, T = _fit(list(N_.values()), sp.get('margin', 1.55), sp.get('maxAspect', 0.75))
    w, hp = px(hh)
    B.new_sheet(w, hp, samples=samples, level=sp.get('level', 'secondary'))
    k = B.S.k
    P = {kk: T(*v) for kk, v in N_.items()}
    gcx = sum(p[0] for p in P.values()) / len(P)
    gcy = sum(p[1] for p in P.values()) / len(P)
    em = clay('#3D4C45', sss=0.08)
    hl = set(tuple(sorted(e)) for e in sp.get('hl', []))
    seen = {}
    rn = 0.34 * k
    for i, e in enumerate(sp.get('edges', [])):
        a, b = e[0], e[1]
        wgt = e[2] if len(e) > 2 else None
        key = tuple(sorted((a, b)))
        nth = seen.get(key, 0)
        seen[key] = nth + 1
        mat = clay(B.SERIES[0]) if key in hl else em
        r = (0.075 if key in hl else 0.05) * k
        if a == b:
            p = P[a]
            dx, dy = p[0] - gcx, p[1] - gcy
            L = math.hypot(dx, dy) or 1
            ux, uy = dx / L, dy / L
            c = (p[0] + ux * 0.62, p[1] + uy * 0.62)
            pts = [(c[0] + 0.42 * math.cos(2 * math.pi * t / 48), c[1] + 0.42 * math.sin(2 * math.pi * t / 48)) for t in range(48)]
            snake(f'loop{i}', pts, r, mat, closed=True)
            mid = (c[0] + ux * 0.42, c[1] + uy * 0.42)
            nrm = (ux, uy)
        else:
            p, q = P[a], P[b]
            L = math.hypot(q[0] - p[0], q[1] - p[1])
            nx, ny = -(q[1] - p[1]) / L, (q[0] - p[0]) / L
            bend = [0, 1.0, -1.0, 1.8][nth] * (1 if a < b else -1)
            if bend:
                cpt = ((p[0] + q[0]) / 2 + nx * bend, (p[1] + q[1]) / 2 + ny * bend)
                pts = [((1 - t) ** 2 * p[0] + 2 * (1 - t) * t * cpt[0] + t * t * q[0], (1 - t) ** 2 * p[1] + 2 * (1 - t) * t * cpt[1] + t * t * q[1]) for t in [j / 30 for j in range(31)]]
            else:
                pts = [p, q]
            snake(f'edge{i}', pts, r, mat)
            mid = pts[len(pts) // 2] if bend else ((p[0] + q[0]) / 2, (p[1] + q[1]) / 2)
            sgn = 1 if (nx * (mid[0] - gcx) + ny * (mid[1] - gcy)) >= 0 else -1
            nrm = (nx * sgn, ny * sgn) if not bend else (nx * (1 if bend > 0 else -1), ny * (1 if bend > 0 else -1))
            if sp.get('directed'):
                t0 = 0.58
                j = int(t0 * (len(pts) - 1)) if bend else None
                if bend:
                    tp, tq = pts[j], pts[j + 1]
                else:
                    tp = (p[0] + (q[0] - p[0]) * t0, p[1] + (q[1] - p[1]) * t0)
                    tq = (p[0] + (q[0] - p[0]) * (t0 + 0.01), p[1] + (q[1] - p[1]) * (t0 + 0.01))
                ang = math.degrees(math.atan2(tq[1] - tp[1], tq[0] - tp[0]))
                cone_tip(f'dir{i}', tp[0] + math.cos(math.radians(ang)) * 0.2, tp[1] + math.sin(math.radians(ang)) * 0.2, ang, r * 3.0, 0.38, mat)
        if wgt is not None:
            text(f'w{i}', str(wgt), mid[0] + nrm[0] * 0.3, mid[1] + nrm[1] * 0.3, size=0.42, anchor=compass(*nrm), pill=B.PAPER, pill_pad=(0.06, 0.04))
    for kk, p in P.items():
        bead(f'node{kk}', p[0], p[1], rn, clay(sp.get('nodeColor', '#FFF1D6'), sss=0.25), squash=0.62)
        text(f'nl{kk}', kk, p[0], p[1], size=0.55, anchor='c', z=rn * 0.62 * 2 + 0.004, upright=True, fixed=True)


# ------------------------------------------------------------------ probability tree diagram
def tree(sp, samples):
    br = sp['branches']
    depth = 1
    leaves = []

    def walk(nodes, d):
        nonlocal depth
        depth = max(depth, d)
        for nd in nodes:
            if nd.get('children'):
                walk(nd['children'], d + 1)
            else:
                leaves.append(nd)
    walk(br, 1)
    nl = len(leaves)
    hh = max(BW * 0.5, min(BW * 0.85, nl * 1.15 + 1.4))
    w, hp = px(hh)
    B.new_sheet(w, hp, samples=samples, level=sp.get('level', 'secondary'))
    k = B.S.k
    out_w = 3.3 if sp.get('outcomes') else 0
    colw = (BW - 2.0 - out_w) / depth
    x0 = -BW / 2 + 0.9
    gap = (hh - 1.4) / max(1, nl)
    ys = iter([hh / 2 - 0.7 - gap * (i + 0.5) for i in range(nl)])
    em = clay('#3D4C45', sss=0.08)
    lab_r = 0.36

    def place(nodes, d):
        out = []
        for nd in nodes:
            if nd.get('children'):
                kids = place(nd['children'], d + 1)
                y = sum(kd[1] for kd in kids) / len(kids)
            else:
                kids = []
                y = next(ys)
            out.append((nd, y, kids, d))
        return out

    laid = place(br, 1)

    def draw(items, px_, py_, name):
        for i, (nd, y, kids, d) in enumerate(items):
            x = x0 + d * colw
            a = (px_ + (lab_r if px_ > x0 else 0.12), py_)
            b = (x - lab_r - 0.05, y)
            snake(f'{name}{i}', [a, b], 0.045 * k, em)
            # outcome label on a cream clay disc
            bead(f'{name}{i}d', x, y, lab_r, clay(nd.get('color', '#FFF1D6'), sss=0.25), squash=0.5)
            text(f'{name}{i}t', nd['l'], x, y, size=0.5, anchor='c', z=lab_r + 0.01, upright=len(nd['l']) > 1, fixed=True)
            if nd.get('p'):
                mx_, my_ = (a[0] + b[0]) / 2, (a[1] + b[1]) / 2
                L = math.hypot(b[0] - a[0], b[1] - a[1])
                nx, ny = -(b[1] - a[1]) / L, (b[0] - a[0]) / L
                if ny < 0 or (abs(ny) < 1e-6 and False):
                    nx, ny = -nx, -ny
                if y < py_:
                    nx, ny = -nx, -ny
                text(f'{name}{i}p', nd['p'], mx_ + nx * 0.22, my_ + ny * 0.22, size=0.4, anchor=compass(nx, ny), pill=B.PAPER, pill_pad=(0.04, 0.02))
            if kids:
                draw(kids, x, y, f'{name}{i}_')
            elif nd.get('out'):
                text(f'{name}{i}o', nd['out'], BW / 2 - out_w + 0.1, y, size=0.42, anchor='e', upright=True)

    root_y = sum(it[1] for it in laid) / len(laid)
    pebble('rootdot', x0, root_y, 0.13, 0.13, 0.08, em)
    draw(laid, x0, root_y, 'b')
    if sp.get('outcomes'):
        text('outh', sp['outcomes'], BW / 2 - out_w + 0.1, hh / 2 - 0.5, size=0.38, anchor='e', col=B.INK2, upright=True)


# ------------------------------------------------------------------ dot plot and box plot
def _axis_line(sp, hh_extra=0.0):
    a, b, st = sp['from'], sp['to'], sp['step']
    n = round((b - a) / st)
    unit = min(1.5, (BW - 2.4) / n)
    X = lambda v: -n * unit / 2 + (v - a) / st * unit
    return a, b, st, n, unit, X


def dotplot(sp, samples):
    a, b, st, n, unit, X = _axis_line(sp)
    data = {round(float(kk), 6): v for kk, v in sp['data'].items()}
    top = max(data.values())
    hh = max(BW * 0.36, 2.4 + top * 0.52 + (0.6 if sp.get('xlabel') else 0))
    w, hp = px(hh)
    B.new_sheet(w, hp, samples=samples, level=sp.get('level', 'secondary'))
    k = B.S.k
    base = -hh / 2 + 1.25 + (0.5 if sp.get('xlabel') else 0)
    lm = clay(B.INK, sss=0.08)
    snake('axis', [(X(a) - 0.4, base), (X(b) + 0.4, base)], 0.045 * k, lm)
    for i in range(n + 1):
        v = a + i * st
        stroke(f't{i}', [(X(v), base - 0.17), (X(v), base + 0.17)], 0.03, ink(B.INK))
        if i % sp.get('every', 1) == 0:
            text(f'n{i}', fmt(v), X(v), base - 0.3, size=0.42, anchor='s')
    c = clay(colour(sp.get('color', 1)), sss=0.15)
    for v, cnt in data.items():
        for j in range(cnt):
            bead(f'd{v}_{j}', X(v), base + 0.45 + j * 0.5, 0.2 * k, c, squash=0.75)
    if sp.get('xlabel'):
        text('xl', sp['xlabel'], 0, base - 0.95, size=0.42, anchor='s', col=B.INK2, upright=True)


def boxplot(sp, samples):
    a, b, st, n, unit, X = _axis_line(sp)
    hh = BW * 0.34
    w, hp = px(hh)
    B.new_sheet(w, hp, samples=samples, level=sp.get('level', 'secondary'))
    k = B.S.k
    base = -hh / 2 + 1.25
    lm = clay(B.INK, sss=0.08)
    snake('axis', [(X(a) - 0.4, base), (X(b) + 0.4, base)], 0.045 * k, lm)
    for i in range(n + 1):
        v = a + i * st
        stroke(f't{i}', [(X(v), base - 0.17), (X(v), base + 0.17)], 0.03, ink(B.INK))
        if i % sp.get('every', 1) == 0:
            text(f'n{i}', fmt(v), X(v), base - 0.3, size=0.42, anchor='s')
    mn, q1, md, q3, mx = sp['q']
    yc = base + 1.6
    hb = 0.62
    c = colour(sp.get('color', 1))
    flat_poly('boxf', [(X(q1), yc - hb), (X(q3), yc - hb), (X(q3), yc + hb), (X(q1), yc + hb)], z=0.002, mat=film(B.SOFT.get(c, c), 0.85))
    bm = clay(c)
    snake('box', [(X(q1), yc - hb), (X(q3), yc - hb), (X(q3), yc + hb), (X(q1), yc + hb)], 0.06 * k, bm, closed=True)
    snake('med', [(X(md), yc - hb), (X(md), yc + hb)], 0.07 * k, clay(B.INK))
    snake('wl', [(X(mn), yc), (X(q1), yc)], 0.05 * k, bm)
    snake('wr', [(X(q3), yc), (X(mx), yc)], 0.05 * k, bm)
    snake('cl', [(X(mn), yc - 0.32), (X(mn), yc + 0.32)], 0.05 * k, bm)
    snake('cr', [(X(mx), yc - 0.32), (X(mx), yc + 0.32)], 0.05 * k, bm)
    for i, v in enumerate(sp.get('guides', [])):
        dashed(f'g{i}', [(X(v), yc - hb), (X(v), base + 0.2)], 0.025, ink(B.INK2), dash=0.16, gap=0.12, printed=True)


# ------------------------------------------------------------------ stem-and-leaf (clay letter tiles)
def stemleaf(sp, samples):
    rows = sp['rows']
    maxl = max(len(r[1]) for r in rows)
    rowh = 0.82
    hh = max(BW * 0.4, len(rows) * rowh + 2.6)
    w, hp = px(hh)
    B.new_sheet(w, hp, samples=samples, level=sp.get('level', 'secondary'))
    k = B.S.k
    ts = 0.62
    xs = -BW / 2 + 3.0
    x_div = xs + 0.75
    y_top = hh / 2 - 1.35
    head = sp.get('head', ['Stem', 'Leaf'])
    text('h0', head[0], x_div - 0.3, y_top + 0.7, size=0.36, anchor='w', col=B.INK2, upright=True)
    text('h1', head[1], x_div + 0.3, y_top + 0.7, size=0.36, anchor='e', col=B.INK2, upright=True)
    leaf_c = clay('#FFF1D6', sss=0.25)
    stem_c = clay(B.SERIES[1], sss=0.2)
    for i, (stem, leaves) in enumerate(rows):
        y = y_top - i * rowh
        tile(f's{i}', round_rect_pts(xs - ts / 2, y - ts / 2, xs + ts / 2, y + ts / 2, 0.1), 0.12, stem_c, bevel=0.045)
        text(f'st{i}', str(stem), xs, y, size=0.52, anchor='c', z=0.125, col='#FFFFFF', upright=True, fixed=True)
        for j, lf in enumerate(leaves):
            x = x_div + 0.6 + j * 0.72
            tile(f'l{i}_{j}', round_rect_pts(x - ts / 2, y - ts / 2, x + ts / 2, y + ts / 2, 0.1), 0.12, leaf_c, bevel=0.045)
            text(f'lt{i}_{j}', str(lf), x, y, size=0.52, anchor='c', z=0.125, upright=True, fixed=True)
    yb = y_top - (len(rows) - 1) * rowh - 0.5
    snake('div', [(x_div, y_top + 0.42), (x_div, yb)], 0.05 * k, clay(B.INK, sss=0.08))
    if sp.get('key'):
        text('key', sp['key'], -BW / 2 + 1.0, -hh / 2 + 0.55, size=0.4, anchor='ne', col=B.INK2, upright=True)
