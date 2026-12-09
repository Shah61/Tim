"""Render the four student tab motions into a single lossless WebP contact sheet."""
import math
from pathlib import Path
from PIL import Image, ImageDraw

SIZE, SCALE, FRAMES = 72, 3, 18
INK='#283759'
BLUE='#395295'
COPPER='#ae5139'
PAPER='#f9f4e4'
GOLD='#c5a16b'

class Plate:
    def __init__(self):
        self.image=Image.new('RGBA',(SIZE*SCALE,SIZE*SCALE))
        self.d=ImageDraw.Draw(self.image)
    def coords(self,points):
        return [(round(x*SCALE),round(y*SCALE)) for x,y in points]
    def line(self,points,color=INK,width=3):
        self.d.line(self.coords(points),fill=color,width=round(width*SCALE),joint='curve')
    def polygon(self,points,color,outline=True):
        self.d.polygon(self.coords(points),fill=color)
        if outline: self.line(points+[points[0]],INK,2.4)
    def circle(self,x,y,r,color):
        self.d.ellipse(((x-r)*SCALE,(y-r)*SCALE,(x+r)*SCALE,(y+r)*SCALE),fill=color)
    def rect(self,x,y,r,b,fill,outline=INK,radius=3):
        self.d.rounded_rectangle((x*SCALE,y*SCALE,r*SCALE,b*SCALE),radius=radius*SCALE,fill=fill,outline=outline,width=2*SCALE)

def agenda(p,t):
    # A day's leaf opens along the sewn spine; printed ruling follows the page.
    p.polygon([(10,26),(29,19),(36,22),(60,16),(63,49),(38,57),(12,58)],BLUE)
    p.polygon([(13,23),(25,19),(34,21),(37,53),(28,51),(14,54)],PAPER)
    p.polygon([(34,21),(57,15),(60,47),(37,53)],PAPER)
    for i in range(3):
        p.line([(39,29+i*6),(54,25+i*6)],'#898d92',1.6)
    angle=math.pi*t
    edge=34+20*math.cos(angle)
    lift=9*math.sin(angle)
    p.polygon([(34,21),(edge,17-lift),(edge+3,48-lift),(37,53)],'#eee5cf')
    p.line([(34,21),(37,53)],INK,2)
    p.polygon([(47,18),(52,16.6),(53,29),(49.7,27),(47.8,30)],COPPER,False)

def compass(p,t):
    # The student compass pivots about its steel point to construct a real arc.
    pivot=(23,54)
    radius=31
    a=-.70+1.4*t
    def arc_point(theta):
        return (pivot[0]+radius*math.cos(theta),pivot[1]+.38*radius*math.sin(theta))
    p.line([arc_point(-.71+(.10+1.35*t)*i/35) for i in range(36)],COPPER,2.8)
    end=arc_point(a)
    joint=((pivot[0]+end[0])/2-6,19+2*math.sin(a))
    x,y=joint
    p.line([(x,y-10),(x,y-2)],INK,4)
    p.polygon([(x-3,y),(x+1,y+1),(pivot[0]+1,pivot[1]-4),(pivot[0],pivot[1])],GOLD)
    p.polygon([(x,y+2),(x+4,y),(end[0]+1,end[1]-5),(end[0],end[1])],BLUE)
    p.circle(x,y,5.2,INK)
    p.circle(x,y,2.1,PAPER)

def progress(p,t):
    # An ink plot on graph paper records one ascending measurement at a time.
    p.rect(10,13,62,57,PAPER)
    for y in (25,35,45):
        p.line([(15,y),(58,y)],'#c7c5b6',1)
    for x in (23,35,47):
        p.line([(x,17),(x,52)],'#d4d0c2',1)
    pts=[(16,47),(28,36),(37,40),(54,23)]
    segments=t*(len(pts)-1)
    for i,(a,b) in enumerate(zip(pts,pts[1:])):
        if segments<i: break
        f=min(1,segments-i)
        end=(a[0]+f*(b[0]-a[0]),a[1]+f*(b[1]-a[1]))
        p.line([a,end],BLUE,4)
    p.circle(*end,3.7,COPPER)

def identity(p,t):
    # A student ID slips into its holder and brings the portrait into register.
    offset=(1-t)*8
    p.line([(28,7),(36,19),(44,7)],BLUE,3.3)
    p.rect(10,22-offset,62,55-offset,PAPER)
    p.rect(14,28-offset,34,49-offset,BLUE,BLUE,2)
    p.circle(24,34-offset,4.2,PAPER)
    p.d.pieslice((17*SCALE,(39-offset)*SCALE,31*SCALE,(52-offset)*SCALE),180,360,fill=PAPER)
    for i,size in enumerate((15,10,13)):
        p.line([(39,31+i*6-offset),(39+size,31+i*6-offset)],INK,2)
    p.rect(31,17,41,24,GOLD,INK,2)
    p.line([(11,54),(61,54)],COPPER,4)

out=Path('public/launch')
out.mkdir(parents=True,exist_ok=True)
atlas=Image.new('RGBA',(FRAMES*SIZE,4*SIZE))
for row,draw in enumerate((agenda,compass,progress,identity)):
    for frame in range(FRAMES):
        p=Plate()
        t=frame/(FRAMES-1)
        draw(p,t*t*(3-2*t))
        atlas.paste(p.image.resize((SIZE,SIZE),Image.Resampling.LANCZOS),(frame*SIZE,row*SIZE))
atlas=atlas.quantize(colors=96,method=Image.Quantize.FASTOCTREE).convert('RGBA')
atlas.save(out/'navigation.webp',lossless=True,method=6)
