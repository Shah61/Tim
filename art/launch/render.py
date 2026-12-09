"""Render Tim.'s exercise-book signature with Pillow and FFmpeg. Run from repo root."""
import bisect
import math
import subprocess
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter

W, H, S, FPS = 432, 768, 2, 30
PAPER = (244, 240, 225)
INK = (33, 55, 102)
OUT = Path('public/launch')
OUT.mkdir(exist_ok=True, parents=True)

# Hand-lettered t, crossbar, i, m. Cubics are sampled by arc length to control pen speed.
strokes = [
    [(105,396), (121,389,147,356,154,331), (160,314,149,322,141,342),
     (133,363,113,409,126,410), (135,412,148,396,156,387)],
    [(113,367), (126,365,148,362,169,360)],
    [(169,371), (162,388,149,410,160,410), (168,411,184,391,193,375)],
    [(177,351), (177,350,178,349,179,348)],
    [(184,391), (194,374,200,367,201,374), (202,381,190,401,189,408),
     (201,385,220,363,224,374), (227,382,213,403,213,409),
     (225,386,246,362,250,373), (254,381,232,408,245,410),
     (252,412,265,401,277,392)],
]
def sample(stroke):
    x,y=stroke[0]
    pts=[(x,y)]
    for a,b,c,d,e,f in stroke[1:]:
        for j in range(1,61):
            t=j/60
            u=1-t
            pts.append((u**3*x+3*u*u*t*a+3*u*t*t*c+t**3*e,
                        u**3*y+3*u*u*t*b+3*u*t*t*d+t**3*f))
        x,y=e,f
    lengths=[0.]
    for a,b in zip(pts,pts[1:]):
        lengths.append(lengths[-1]+math.dist(a,b))
    return pts,lengths
paths=list(map(sample,strokes))
def smooth(t):
    t=min(1,max(0,t))
    return t*t*(3-2*t)
def point(path,fraction):
    pts,lengths=path
    distance=max(0,min(1,fraction))*lengths[-1]
    i=min(len(pts)-1,max(1,bisect.bisect_left(lengths,distance)))
    f=(distance-lengths[i-1])/(lengths[i]-lengths[i-1] or 1)
    return tuple(a+(b-a)*f for a,b in zip(pts[i-1],pts[i]))

def draw_ink(draw,path,fraction):
    if fraction<=0: return
    pts,lengths=path
    end=lengths[-1]*min(1,fraction)
    for i,(a,b) in enumerate(zip(pts,pts[1:])):
        if lengths[i]>end: break
        dx,dy=b[0]-a[0],b[1]-a[1]
        # A fine upward hairline and a broad shaded downstroke.
        pressure=max(0,dy/(math.hypot(dx,dy) or 1))
        r=.85+2.5*pressure
        x,y=b
        draw.ellipse(((x-r)*S,(y-r*.86)*S,(x+r)*S,(y+r*.86)*S),fill=INK)
def shape(draw, vertices, fill):
    draw.polygon([(round(x*S),round(y*S)) for x,y in vertices],fill)
def nib_sprite():
    # Model the nib in axial coordinates, then paint its curved steel and lacquer surfaces.
    w,h=184,232
    sprite=Image.new('RGBA',(w*S,h*S))
    d=ImageDraw.Draw(sprite)
    tip=(19,214)
    def xy(u,v):
        return (tip[0]+.56*u+.828*v,tip[1]-.828*u+.56*v)
    def strip(a,b,wa,wb,metal):
        for j in range(100):
            q=2*j/100-1
            n=q+.021
            if metal:
                lum=.52+.30*math.cos(2.9*q)+.47*math.exp(-((q+.55)/.13)**2)-.27*math.exp(-((q-.22)/.15)**2)
                base=(217,179,112)
            else:
                lum=.43+.4*math.exp(-((q+.38)/.22)**2)+.7*math.exp(-((q+.68)/.046)**2)
                base=(62,79,96)
            color=tuple(min(255,max(0,round(c*lum))) for c in base)
            shape(d,[xy(a,wa*q),xy(b,wb*q),xy(b,wb*n),xy(a,wa*n)],color)
    for a,b,wa,wb,metal in [(0,19,0,8,1),(19,39,8,14,1),(39,49,14,12,1),
          (49,56,12,13,0),(56,59,14,14,1),(59,86,14,18,0),(86,89,18,18,1),
          (89,95,18,18,0),(95,97,18,18,1),(97,186,18,15,0),(186,194,15,13,0),(194,198,13,12,1),(198,208,12,1,0)]:
        strip(a,b,wa,wb,metal)
    def line(coords,color,width=1):
        d.line([(round(x*S),round(y*S)) for x,y in (xy(u,v) for u,v in coords)],color,width=width)
    line([(0,0),(27,0)],(50,42,39),2)
    x,y=xy(27,0)
    d.ellipse(((x-1.4)*S,(y-1.4)*S,(x+1.4)*S,(y+1.4)*S),(63,56,48))
    line([(188,-6),(161,-11),(138,-11),(135,-8)],(187,159,114),3)
    for sign in (-1,1):
        line([(30,sign*7),(38,sign*10),(45,sign*7),(41,sign*3)],(119,91,55),1)
    return sprite,tip

pen,tip=nib_sprite()
pen.resize((184,232),Image.Resampling.LANCZOS).save(OUT/"nib.webp",quality=90)
shadow=Image.new('RGBA',pen.size,(67,54,32,0))
shadow.putalpha(pen.getchannel('A').filter(ImageFilter.GaussianBlur(4*S)).point(lambda a:a*65//255))
paper=Image.new('RGB',(W*S,H*S),PAPER)
p=ImageDraw.Draw(paper)
for y in range(16,H,31):
    p.line((0,y*S,W*S,y*S),fill=(202,208,201),width=1)
for x in [43,46]:
    p.line((x*S,0,x*S,H*S),fill=(215,165,150),width=1)
timings=[(.05,.47),(.50,.62),(.69,.91),(.95,1.01),(1.06,1.64)]
def frame(t):
    sheet=paper.copy().convert('RGBA')
    d=ImageDraw.Draw(sheet)
    pos=point(paths[0],0)
    for idx,(path,(start,stop)) in enumerate(zip(paths,timings)):
        f=max(0,min(1,(t-start)/(stop-start)))
        draw_ink(d,path,f)
        if start<=t<=stop: pos=point(path,f)
        elif t>stop: pos=point(path,1)
        elif idx>0 and timings[idx-1][1]<t<start:
            prev=point(paths[idx-1],1)
            move=smooth((t-timings[idx-1][1])/(start-timings[idx-1][1]))
            dest=point(path,0)
            pos=(prev[0]+(dest[0]-prev[0])*move,prev[1]+(dest[1]-prev[1])*move-4*math.sin(math.pi*move))
    # The vermilion full stop lands as the nib clears the signature.
    if t>=1.67:
        r=5.1*smooth((t-1.67)/.12)
        d.ellipse(((286-r)*S,(404-r)*S,(286+r)*S,(404+r)*S),fill=(193,74,45))
    leave=smooth((t-1.64)/.37)
    pos=(pos[0]+185*leave,pos[1]-245*leave)
    x,y=round((pos[0]-tip[0])*S),round((pos[1]-tip[1])*S)
    sheet.alpha_composite(shadow,(x+5*S,y+5*S))
    sheet.alpha_composite(pen,(x,y))
    # Ease out of a macro crop to reveal the word, while keeping the tip in frame.
    zoom=1+.27*(1-smooth(t/1.79))
    cx=213-38*(1-smooth(t/1.5))
    cy=376
    box=(cx-W/(2*zoom),cy-H/(2*zoom),cx+W/(2*zoom),cy+H/(2*zoom))
    # Fill the final overscan with paper by keeping the crop inside the source.
    l=max(0,min(W-W/zoom,box[0])); top=max(0,min(H-H/zoom,box[1]))
    return sheet.convert('RGB').resize((W,H),Image.Resampling.LANCZOS,
        box=(l*S,top*S,(l+W/zoom)*S,(top+H/zoom)*S))
proc=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24',
    '-s',f'{W}x{H}','-r',str(FPS),'-i','-','-an','-c:v','libx264','-preset','slow',
    '-crf','19','-pix_fmt','yuv420p','-movflags','+faststart',str(OUT/'signature.mp4')],stdin=subprocess.PIPE)
for k in range(69):
    im=frame(k/FPS)
    proc.stdin.write(im.tobytes())
proc.stdin.close()
if proc.wait(): raise SystemExit('Could not encode signature')
