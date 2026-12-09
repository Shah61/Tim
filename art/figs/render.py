"""
Render maths figures.

  blender -b --factory-startup -P art/figs/render.py -- --specs art/build/figs.json --out art/build/figs [--only id,id] [--samples 48]

figs.json is a list of {id, spec}; each spec has a `kind` (see kinds.py).
Writes <out>/<id>.png. Skips figures whose PNG is newer than the spec unless --force.
"""
import bpy, json, os, sys, time, hashlib

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import board as B  # noqa: E402
import kinds as K  # noqa: E402
import kids as KD  # noqa: E402
import solids as SO  # noqa: E402
import scenes as SC  # noqa: E402
import clay as C  # noqa: E402

KINDS = dict(plot=K.plot, bar=K.bar, numline=K.numline, pie=K.pie, venn=K.venn, geo=K.geo, network=K.network,
             tree=K.tree, dotplot=K.dotplot, boxplot=K.boxplot, stemleaf=K.stemleaf,
             picto=KD.picto, count=KD.count, money=KD.money, clock=KD.clock, digital=KD.digital, frac=KD.frac,
             ruler=KD.ruler, dial=KD.dial, beaker=KD.beaker, balance=KD.balance, pattern=KD.pattern,
             solid=SO.solid, cubes=SO.cubes, blocks=SO.blocks, **SC.KINDS)

a = C.args()
specs = json.load(open(a.get('specs', 'art/build/figs.json')))
out = a.get('out', 'art/build/figs')
only = set(a['only'].split(',')) if a.get('only') else None
samples = int(a.get('samples', 48))
force = 'force' in a
os.makedirs(out, exist_ok=True)
stamp_file = os.path.join(out, '.stamps.json')
stamps = json.load(open(stamp_file)) if os.path.exists(stamp_file) else {}

t0 = time.time()
done = 0
for item in specs:
    fid, sp = item['id'], item['spec']
    if only and fid not in only:
        continue
    h = hashlib.sha1(json.dumps(sp, sort_keys=True).encode()).hexdigest()[:12]
    path = os.path.join(out, fid + '.png')
    if not force and not only and stamps.get(fid) == h and os.path.exists(path):
        continue
    t = time.time()
    try:
        KINDS[sp['kind']](sp, samples)
    except Exception:
        import traceback
        traceback.print_exc()
        print(f'FIGFAIL {fid}', flush=True)
        continue
    B.render(path)
    stamps[fid] = h
    json.dump(stamps, open(stamp_file, 'w'))
    done += 1
    print(f'FIG {fid} {time.time() - t:.1f}s', flush=True)
print(f'FIGS DONE {done} in {time.time() - t0:.0f}s', flush=True)
