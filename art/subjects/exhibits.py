"""Fourteen original subject exhibits. Each builder returns its timing function."""
from studio import *

class Materials:
    def __init__(self):
        self.ink=mat('Midnight lacquer','1F3851',.28,.26)
        self.brass=mat('Brushed brass','CEAA67',.74,.27)
        self.rim=mat('Polished bronze','906C39',.76,.22)
        self.paper=mat('Warm porcelain','F2E4C6',.06,.34)
        self.wood=mat('Oiled walnut','905B38',.08,.39)
        self.red=mat('Vermilion enamel','C45137',.22,.26)
        self.green=mat('Jade glaze','457B65',.2,.30)
        self.light=mat('Celadon','A9C9A4',.12,.34)
        self.blue=mat('Blue enamel','487FA2',.25,.25)
        self.steel=mat('Nickel','B5C6CD',.82,.19)

def plinth(m,w=3.5,d=1.7):
    box('Bevelled foot',(0,0,.10),(w,d,.18),m.ink,.08)
    box('Brass reveal',(0,0,.21),(w-.09,d-.09,.05),m.brass,.025)

def maths(m):
    camera((0,0,1.03),4.8,(1.3,-8,3.4))
    plinth(m,3.85,1.0)
    for x in (-1.78,1.78):
        box('Stile',(x,0,1.12),(.19,.34,1.8),m.wood)
        ball('Brass finial',(x,0,2.04),.115,m.brass)
    beads=[]
    for row,z in enumerate((.81,1.52)):
        rod('Counting spindle',(-1.73,0,z),(1.73,0,z),.045,m.brass)
        for i in range(5):
            x=-1.46+i*.31
            moving=row==1 and i>=3
            finish = m.brass if moving else (m.red if row else m.green)
            o=ball('Turned counting bead',(x,0,z),.25,finish,scale=(.59,1,1))
            if moving: beads.append((o,x,i))
    def animate(t):
        for o,x,i in beads:
            o.location.x=x+(1-interval(t,.06+.12*(i-3),.71+.12*(i-3)))*1.55
    return animate

def bahasa(m):
    camera((0,0,.70),4.65,(1.8,-8,3.9))
    plinth(m,3.94,1.35)
    for y in (-.39,.39): rod('Type rail',(-1.85,y,.30),(1.85,y,.30),.035,m.brass)
    parts=[]
    for word,w,final,side,material in [('ber',1.28,-.84,-1,m.wood),('main',1.65,.66,1,m.ink)]:
        block=rig(word)
        box('Letterpress body',(0,0,.77),(w,.88,.90),material,.065,block)
        box('Letter face',(0,-.456,.77),(w-.10,.035,.74),m.brass,.025,block)
        text3('Raised type',word,(0,-.485,.77),.56,m.ink,block,True)
        for x in (-w/2+.12,w/2-.12): ball('Register pin',(x,0,1.21),.045,m.brass,block)
        parts.append((block,final,side))
    def animate(t):
        for o,x,side in parts:
            o.location.x=x+side*.45*(1-interval(t,.04,.79))
            o.rotation_euler.z=side*.08*(1-interval(t,.02,.7))
    return animate

def leaf(m,parent,origin,size,material,flow=None):
    """A folded botanical blade with a midrib and six pairs of lateral veins."""
    g=rig('Leaf',origin,parent)
    vs=[]; faces=[]
    def point(u,v):
        width=.32*math.sin(pi*u)**.82
        return (v*width*size,(u-.02)*size,(.17*math.sin(pi*u)+.16*abs(v)*math.sin(pi*u))*size)
    for i in range(25):
        for v in (-1,-.5,0,.5,1): vs.append(point(i/24,v))
    for i in range(24):
        for j in range(4):
            k=5*i+j; faces.append((k,k+1,k+6,k+5))
    mesh=bpy.data.meshes.new('Leaf tissue'); mesh.from_pydata(vs,[],faces); mesh.update()
    blade=bpy.data.objects.new('Blade',mesh); bpy.context.collection.objects.link(blade)
    finish(blade,'Folded blade',material,g,smooth=True)
    thick=blade.modifiers.new('Leaf edge','SOLIDIFY'); thick.thickness=.012
    def raised(u,v):
        x,y,z=point(u,v); return (x,y,z+.012)
    midline=[raised(i/25,0) for i in range(26)]
    wire('Midrib',midline,.012*size,m.brass,g)
    if flow is not None:
        flow.append((wire('Water through midrib',[(x,y,z+.016) for x,y,z in midline],.016*size,m.water,g),0,.77))
    for i in range(1,7):
        for sign in (-1,1):
            branch=[raised(i*.116+.13*j/8,sign*.86*j/8) for j in range(9)]
            wire('Vein',branch,.005*size,m.light,g)
            if flow is not None:
                delay=.77*i*.116
                flow.append((wire('Water into vein',[(x,y,z+.012) for x,y,z in branch],.009*size,m.water,g),delay,delay+.28))
    return g

def english(m):
    camera((0,0,.40),4.5,(.6,-6,7.6))
    for sign in (-1,1):
        box('Cloth binding',(sign*.86,0,.14),(1.73,2.40,.17),m.green,.065)
        box('Page block',(sign*.84,0,.245),(1.65,2.28,.14),m.paper,.055)
        for i in range(3):
            box('Page edge',(sign*.84,-1.143,.21+i*.030),(1.5,.006,.007),m.wood,.001)
    rod('Spine',(0,-1.15,.26),(0,1.15,.26),.047,m.brass)
    text3('Singular','leaf',(-.83,-.68,.324),.29,m.ink)
    text3('Plural','leaves',(.84,-.68,.324),.29,m.ink)
    leaf(m,None,(-.85,-.30,.32),1.13,m.green)
    leaves=[leaf(m,None,(.81,-.26,.34),1.05,m.green),leaf(m,None,(.88,-.26,.35),1.04,m.light)]
    def animate(t):
        p=interval(t,.04,.84)
        for o,sign in zip(leaves,(-1,1)):
            o.rotation_euler.z=sign*(.025+.42*p)
            o.rotation_euler.x=.58*(1-p)
    return animate

def history(m):
    camera((0,0,.70),4.5,(.65,-6,6.5))
    page=rig('Document'); page.rotation_euler.z=-.09
    box('Archive backing',(0,0,.08),(3.45,2.45,.14),m.wood,.055,page)
    box('Cream document',(0,0,.17),(3.24,2.25,.045),m.paper,.025,page)
    for i in range(3):
        box('Ruled line',(-.07,.76-.13*i,.198),(2.56-.28*i,.016,.005),m.brass,.001,page)
    printmark=rig('Date impression',(0,-.28,.20),page)
    text3('Independence date','31 OGOS 1957',(0,0,.006),.33,m.red,printmark)
    wire('Stamp border',[(-1.14,-.24,.002),(1.14,-.24,.002),(1.14,.24,.002),(-1.14,.24,.002)],.015,m.red,printmark,True)
    stamp=rig('Date stamp',(0,-.28,.26),page)
    box('Stamp block',(0,0,.095),(2.41,.63,.19),m.wood,.06,stamp)
    box('Stamp plate',(0,0,.20),(2.30,.56,.04),m.brass,.02,stamp)
    rod('Handle ferrule',(0,0,.20),(0,0,.39),.17,m.brass,stamp)
    ball('Turned handle',(0,0,.55),.36,m.ink,stamp,(1,.85,.91))
    def animate(t):
        press=interval(t,.02,.38)
        lift=interval(t,.44,.88)
        stamp.location=(.50*lift,-.28+1.04*lift,.19+.68*(1-press)+.63*lift)
        stamp.rotation_euler.y=-.14*(1-press)+.14*lift
        printmark.scale=(1,1,1) if t>=.37 else (0,0,0)
    return animate

def geography(m):
    camera((0,0,.86),4.7,(3.8,-6,4.6))
    plinth(m,3.5,2.75)
    layers=[]
    for i in range(8):
        r=1.54-i*.155
        def shore(a): return r*(1+.10*math.sin(3*a+.5)+.075*math.sin(5*a-.7))
        xy=[(shore(a)*math.cos(a),.76*shore(a)*math.sin(a)) for a in [j*tau/96 for j in range(96)]]
        o=extrude('Contour slice',xy,.12,mat('Elevation '+str(i),['365956','47716A','5F8B77','7B9A78','A3AE83','BEBD91','D4C6A2','EBDBBA'][i]),bevel=.025)
        o.location.x=i*.035
        layers.append(o)
    def animate(t):
        for i,o in enumerate(layers):
            p=interval(t,.02+i*.027,.63+i*.042)
            o.location.z=.25+i*.121+i*.105*(1-p)
            o.rotation_euler.z=.15*(1-p)
    return animate

def chemistry(m):
    camera((0,0,.96),4.5,(1.7,-8,3.5)); plinth(m,2.9,1.65)
    stand=rig('Molecule',(0,0,1.05))
    ball('Oxygen',(0,0,0),.46,m.red,stand)
    rod('Specimen stem',(0,0,.23),(0,0,.99),.056,m.brass)
    atoms=[]
    for sign in (-1,1):
        a=math.radians(52.25)
        direction=Vector((sign*math.sin(a),0,math.cos(a)))
        bond=rod('Covalent bond',direction*.27,direction*1.10,.073,m.steel,stand)
        h=ball('Hydrogen',direction*1.13,.30,m.paper,stand)
        atoms.append((h,bond,direction))
    def animate(t):
        p=interval(t,.04,.74)
        stand.rotation_euler.z=-.37+.72*ease(t)
        for h,b,d in atoms:
            h.location=d*(1.13+.55*(1-p))
            b.scale.z=.12+.88*p
    return animate

def biology(m):
    camera((0,0,.70),4.35,(1,-6,6))
    plinth(m,2.7,2.55)
    specimen=rig('Herbarium sheet',(0,-1.12,.30))
    flow=[]
    m.water=mat('Water path','80E9EC',.20,.22)
    blade=leaf(m,specimen,(0,0,0),2.58,m.green,flow)
    rod('Petiole',(0,-.16,.02),(0,.30,.1),.035,m.green,specimen)
    def animate(t):
        p=interval(t,.02,.93)
        blade.rotation_euler.y=.96*(1-p)-.16*p
        specimen.rotation_euler.z=.06+.28*p
        for channel,start,end in flow: channel.data.bevel_factor_end=interval(t,start,end)
    return animate

def science(m):
    camera((0,0,.88),4.8,(.3,-7,3.5))
    glass=mat('Flint glass','CBDBDC',0,.07)
    bsdf=glass.node_tree.nodes['Principled BSDF']
    bsdf.inputs['Transmission Weight'].default_value=.9
    bsdf.inputs['IOR'].default_value=1.52
    # Triangular prism extruded perpendicular to the ray diagram.
    prism=extrude('Optical prism',[(-.84,0),(.84,0),(0,1.56)],1.22,glass,bevel=.018)
    prism.rotation_euler.x=pi/2
    prism.location=(0,.61,.33)
    plinth(m,2.05,1.62)
    for x in (-.71,.71): box('Prism shoe',(x,0,.28),(.22,1.28,.11),m.brass)
    entry=(-.41,-.05,1.14); exitpt=(.54,-.05,.90)
    ray=wire('Incident light',[(-1.96,-.05,1.14),entry,exitpt],.035,m.paper)
    colours=['C74532','EB8440','EBC54F','73AC74','589AA6','6165A6','935497']
    spectrum=[]
    for i,c in enumerate(colours):
        col=mat('Spectral colour '+str(i),c,.10,.27)
        shader=col.node_tree.nodes['Principled BSDF']
        shader.inputs['Emission Color'].default_value=colour(c)
        shader.inputs['Emission Strength'].default_value=.48
        spectrum.append(wire('Dispersed light',[exitpt,(2.10,-.05,.71-i*.10)],.028,col))
    def animate(t):
        ray.data.bevel_factor_end=.08+.92*interval(t,0,.45)
        for i,o in enumerate(spectrum): o.data.bevel_factor_end=interval(t,.35+i*.012,.84+i*.014)
    return animate

def physics(m):
    camera((0,0,1.0),4.7,(2.4,-7,3.2)); plinth(m,3.32,1.53)
    for y in (-.51,.51):
        for x in (-1.42,1.42): rod('Frame post',(x,y,.23),(x,y,1.97),.059,m.brass)
        rod('Crossbar',(-1.42,y,1.97),(1.42,y,1.97),.063,m.brass)
    arms=[]
    for i in range(5):
        a=rig('Suspended bob',((i-2)*.44,0,1.965))
        for y in (-.51,.51): wire('Tension wire',[(0,y,0),(0,0,-1.12)],.012,m.steel,a)
        ball('Steel ball',(0,0,-1.16),.22,m.steel,a)
        arms.append(a)
    def animate(t):
        # Release, transfer at contact, return. The two outer bobs never swing together.
        q=math.cos(t*math.pi*2)
        arms[0].rotation_euler.y=max(0,q)*.76
        arms[-1].rotation_euler.y=min(0,q)*.76
    return animate

def disk_pan(m,root):
    levels=[(.02,.0),(.17,.015),(.38,.085),(.48,.128),(.50,.15),(.47,.155),(.37,.11),(.15,.045),(.02,.038)]
    pts=[(r*math.cos(j*tau/48),r*math.sin(j*tau/48),z) for r,z in levels for j in range(48)]
    faces=[(48*i+j,48*i+(j+1)%48,48*(i+1)+(j+1)%48,48*(i+1)+j) for i in range(len(levels)-1) for j in range(48)]
    mesh=bpy.data.meshes.new('Spun pan');mesh.from_pydata(pts,[],faces);mesh.update()
    o=bpy.data.objects.new('Brass pan',mesh);bpy.context.collection.objects.link(o)
    finish(o,'Brass pan',m.brass,root,smooth=True)

def moral(m):
    camera((0,0,1.10),4.65,(1.1,-8,3.1)); plinth(m,2.2,1.32)
    rod('Scale column',(0,0,.23),(0,0,1.96),.10,m.brass)
    rod('Pedestal collar',(0,0,.23),(0,0,.38),.26,m.rim)
    beam=rig('Balance beam',(0,0,1.97))
    rod('Beam',(-1.28,0,0),(1.28,0,0),.066,m.brass,beam)
    ball('Pivot jewel',(0,-.09,1.97),.14,m.ink)
    pans=[]; weights=[]
    for sign in (-1,1):
        p=rig('Hanging pan')
        for a in (0,2*pi/3,4*pi/3):
            wire('Chain',[(0,0,.84),(.46*math.cos(a),.46*math.sin(a),.14)],.013,m.brass,p)
        disk_pan(m,p)
        w=ball('Equal weight',(0,0,.24),.18,m.green,p)
        pans.append(p); weights.append(w)
    def animate(t):
        a=.23*(1-interval(t,.22,.84))+.025*math.sin(t*pi*5)*(1-t)
        beam.rotation_euler.y=-a
        for p,sign in zip(pans,(-1,1)):
            p.location=(sign*1.28*math.cos(a),0,1.97+sign*1.28*math.sin(a)-.84)
        weights[1].location.z=.245+.52*(1-interval(t,.01,.51))
    return animate

def islamic(m):
    camera((0,0,.88),4.35,(3,-6,3.6))
    stand=rig('Rehal hinge')
    boards=[]; covers=[]
    for sign in (-1,1):
        board=rig('Carved timber leaf',parent=stand)
        # Notched feet and a scalloped saddle are cut into the polygon itself.
        outline=[(-1.23,-.69),(.98,-.69),(1.22,-.57),(1.28,-.34),(1.21,0),(1.28,.34),(1.22,.57),(.98,.69),(-1.23,.69),(-1.23,.31),(-.99,.20),(-.94,0),(-.99,-.20),(-1.23,-.31)]
        extrude('Rehal board',outline,.088,m.wood,board)
        for y in (-.53,.53):
            wire('Inlay',[(-1.11,y,.092),(1.10,y,.092)],.010,m.brass,board)
            for x in (-.70,-.36,.38,.72):
                wire('Carved lozenge',[(x-.10,y,.095),(x,y+.07,.095),(x+.10,y,.095),(x,y-.07,.095)],.009,m.rim,board,True)
        board.rotation_euler.z=0 if sign==1 else pi
        cover=rig('Book leaf',parent=board)
        box('Cloth cover',(.61,0,.126),(1.17,1.59,.059),m.green,.035,cover)
        box('Ivory leaves',(.60,0,.19),(1.12,1.54,.076),m.paper,.025,cover)
        # Two ruled border lines recall a manuscript spread, without invented scripture.
        for inset in (.0,.025):
            x0,x1=.095+inset,1.11-inset
            y=.70-inset
            wire('Page border',[(x0,-y,.231),(x1,-y,.231),(x1,y,.231),(x0,y,.231)],.005,m.brass,cover,True)
        for edge in (-1,1):
            for k in range(5):
                x=.36+k*.12; y=.56*edge
                wire('Margin ornament',[(x-.035,y,.233),(x,y+.034,.233),(x+.035,y,.233),(x,y-.034,.233)],.0045,m.green,cover,True)
        for j in range(5):
            box('Gilt edge',(.61,-.769,.163+j*.011),(1.02,.005,.003),m.brass,.001,cover)
        boards.append(board); covers.append(cover)
    def animate(t):
        p=interval(t,.02,.80)
        ang=.91-.47*p
        stand.location.z=1.23*math.sin(ang)+.055
        for b,c in zip(boards,covers):
            b.rotation_euler.y=-ang
            c.location.z=.20*(1-p)
    return animate

def gear(m,teeth,radius,material):
    g=rig('Spur gear')
    rings=[]; profile=[]
    for tooth in range(teeth):
        for fraction,scale in [(-.50,.88),(-.31,.88),(-.17,1.08),(.17,1.08),(.31,.88)]:
            a=(tooth+fraction)*tau/teeth
            profile.append((a,radius*scale))
    for z in (0,.16):
        for inner in (False,True):
            rings.extend([((radius*.65 if inner else r)*math.cos(a),(radius*.65 if inner else r)*math.sin(a),z) for a,r in profile])
    n=len(profile); faces=[]
    for i in range(n):
        j=(i+1)%n
        faces.extend([(i,j,2*n+j,2*n+i),(n+j,n+i,3*n+i,3*n+j),
                      (2*n+i,2*n+j,3*n+j,3*n+i),(j,i,n+i,n+j)])
    mesh=bpy.data.meshes.new('Cut gear');mesh.from_pydata(rings,[],faces);mesh.update()
    o=bpy.data.objects.new('Toothed rim',mesh);bpy.context.collection.objects.link(o)
    finish(o,'Toothed rim',material,g,.012)
    for k in range(3):
        o=box('Spoke',(0,0,.078),(radius*1.49,radius*.10,.105),material,.025,g)
        o.rotation_euler.z=k*pi/3
    rod('Hub',(0,0,-.02),(0,0,.20),radius*.20,m.brass,g)
    return g

def technology(m):
    camera((0,0,.42),4.45,(1.3,-4.5,6)); plinth(m,3.65,2.15)
    big,small=gear(m,16,1,m.brass),gear(m,10,.625,m.green)
    for g,x,r in [(big,-.65,1),(small,.975,.625)]:
        g.location=(x,0,.42)
        rod('Fixed pin',(x,0,.24),(x,0,.67),r*.10,m.steel)
        box('Timing mark',(r*.78,0,.167),(.11,.045,.012),m.paper,.002,g)
    def animate(t):
        a=1.25*ease(t)
        big.rotation_euler.z=a
        small.rotation_euler.z=pi/10-a*16/10
    return animate

def computing(m):
    camera((0,0,.77),4.65,(1.15,-8,2.95))
    plinth(m,3.85,1.52)
    drums=[]
    for i,worth in enumerate((8,4,2,1)):
        x=(i-1.5)*.83
        drum=rig('Binary register',(x,0,.94))
        box('Digit drum',(0,0,0),(.73,.65,.65),m.ink,.055,drum)
        text3('Zero','0',(0,-.332,0),.52,m.paper,drum,True)
        text3('One','1',(0,0,.332),.52,m.brass,drum)
        box('Place value plate',(x,-.47,.34),(.69,.46,.12),m.brass,.03)
        text3('Place value',str(worth),(x,-.47,.408),.22,m.ink)
        drums.append(drum)
    rod('Register axle',(-1.70,0,.94),(1.70,0,.94),.065,m.steel)
    for x in (-1.70,1.70):box('Bearing',(x,0,.62),(.14,.36,.79),m.wood)
    def animate(t):
        drums[1].rotation_euler.x=pi/2*interval(t,.02,.61)
        drums[3].rotation_euler.x=pi/2*interval(t,.26,.86)
    return animate

def additional(m):
    camera((0,0,.42),4.5,(.63,-4.5,7.8)); plinth(m,3.65,2.85)
    box('Graphing surface',(0,0,.27),(3.50,2.72,.08),m.paper,.04)
    for i in range(-6,7):
        x=i*.247
        wire('Grid column',[(x,-1.17,.318),(x,1.17,.318)],.004,m.brass)
    for j in range(-5,6):
        y=j*.22
        wire('Grid row',[(-1.57,y,.318),(1.57,y,.318)],.004,m.brass)
    wire('Vertical axis',[(0,-1.08,.33),(0,1.21,.33)],.012,m.ink)
    wire('Horizontal axis',[(-1.56,-.8,.33),(1.56,-.8,.33)],.012,m.ink)
    def coord(u):return (1.38*u,-.80+1.82*u*u,.353)
    curve=wire('Parabola',[coord(-1+2*i/160) for i in range(161)],.027,m.blue)
    text3('Function','y = x²',(-.96,-1.10,.327),.21,m.ink)
    stylus=rig('Plotter stylus')
    rod('Knurled ferrule',(0,0,.08),(.12,.15,.52),.063,m.brass,stylus)
    rod('Pen barrel',(.12,.15,.52),(.24,.30,.95),.071,m.ink,stylus)
    rod('Writing tip',(0,0,0),(0,0,.10),.020,m.steel,stylus)
    def animate(t):
        p=interval(t,.025,.88)
        # POLY bevel factors use spline length; sample the same arc length for the nib.
        coords=[Vector(coord(-1+2*i/160)) for i in range(161)]
        distances=[(b-a).length for a,b in zip(coords,coords[1:])]
        left=p*sum(distances)
        for a,b,length in zip(coords,coords[1:],distances):
            if left<=length: break
            left-=length
        stylus.location=a.lerp(b,min(1,left/length)) if p<1 else coords[-1]
        stylus.location.z+=interval(t,.89,1)*.12
        curve.data.bevel_factor_mapping_end='SPLINE'
        curve.data.bevel_factor_end=p
    return animate
