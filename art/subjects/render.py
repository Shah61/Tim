"""Render one or more exhibits with Blender 5 and encode with FFmpeg.
blender -b -P art/subjects/render.py -- --work /tmp/tim-exhibits --only mt,bm
"""
import argparse
from pathlib import Path
import subprocess
import sys
import bpy
sys.dont_write_bytecode=True
sys.path.insert(0,str(Path(__file__).resolve().parent))
import exhibits
from studio import lighting

parser=argparse.ArgumentParser()
parser.add_argument('--work',type=Path,required=True)
parser.add_argument('--only',default='')
parser.add_argument('--proof',action='store_true')
args=parser.parse_args(sys.argv[sys.argv.index('--')+1:])
builders={'mt':'maths','bm':'bahasa','bi':'english','sj':'history','gg':'geography',
    'km':'chemistry','bio':'biology','pi':'islamic','rbt':'technology','sn':'science',
    'fz':'physics','pm':'moral','ask':'computing','amt':'additional'}
out=Path(__file__).resolve().parents[2]/'public'/'subjects'
out.mkdir(exist_ok=True)
count=40
for code in args.only.split(',') if args.only else builders:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene=bpy.context.scene
    lighting(scene)
    pose=getattr(exhibits,builders[code])(exhibits.Materials())
    folder=args.work/code
    folder.mkdir(parents=True,exist_ok=True)
    for f in ([0,19,39] if args.proof else range(count)):
        pose(f/(count-1))
        scene.render.filepath=str(folder/f'{f:03}.png')
        bpy.ops.render.render(write_still=True)
    if args.proof: continue
    subprocess.run(['ffmpeg','-nostdin','-loglevel','error','-y','-framerate','24','-i',str(folder/'%03d.png'),
        '-frames:v',str(count),'-an','-c:v','libx264','-pix_fmt','yuv420p','-crf','21','-preset','slow',
        '-movflags','+faststart',str(out/(code+'.mp4'))],check=True)
    subprocess.run(['cwebp','-quiet','-q','81',str(folder/'000.png'),'-o',str(out/(code+'.webp'))],check=True)
    print('Completed subject:',code,flush=True)
