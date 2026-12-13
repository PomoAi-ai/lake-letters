# A metre-scale circuit along the water. All offsets in these functions are
# measured from the route, positive towards dry land. Blender uses Z up.
WATER=-.48
AX,CY=304.,208.
ROAD_STEPS=4096
# Home on the lake, bearing, length, signed turning radius (metres).
BOAT_FLEET=[[4.7,152,-12,8.7,41],
            [-137,228,153,7.8,-31],
            [169,222,37,9.6,46],
            [83,336,213,6.8,39],
            [-182,127,23,5.9,31],
            [-65,289,-122,7.2,35]]

def track(t,d=0):
    f=.5-.5*cos(t)
    r=1.-cos(t*4)
    c=f*(10.9*sin(3*t+.13)+4.8*sin(7*t-.2))+1.52*r*sin(5*t)
    x=(AX+d+c)*sin(t)
    y=CY-(CY+d+c)*cos(t)+3.82*r+f*(4.2*sin(9*t)+2.17*sin(14*t))
    h=(.55+.43*sin(3*t)+.21*sin(9*t+.27)+.15*cos(7*t))*(1.-exp(-36*f))
    return V((x,y,h))

def waypoints():
    return [[x,z,-y] for x,y,z in (track(t) for t in angles(ROAD_STEPS))]

def walk_w(t):return 1.723+.127*cos(t*4.)+.056*sin(9*t)
# Local rock shelves taper into the banks while leaving the whole ride unchanged.
# Angle on the circuit, half-span in radians, reach into the water (metres).
HEADLANDS=((.805,.185,21.),(1.914,.199,28.),(2.323,.10,8.8),
           (3.93,.205,31.),(4.991,.151,17.8),(5.541,.12,9.2))
def shelf(t):
    for a,half,reach in HEADLANDS:
        v=(t-a)/half
        if abs(v)<1.:
            lobe=(1-v*v)**2
            return reach*lobe*(.98+.083*sin(10*v+.85)+.041*sin(13*v-.3)+.025*cos(36*v)+.021*sin(63*v))
    return 0.

def strip_width(t):return 1.68+.332*sin(13*t)+.278*sin(7*t)
def verge(t):return -walk_w(t)-strip_width(t)-shelf(t)
def walk_dir(t):
    v=track(t+.00027)-track(t-.00027)
    return atan2(v.y,v.x)

def shore(t,f):
    extra=shelf(t)
    d=(1.-f)*strip_width(t)+extra*(1.-smooth(.146,.688,f))
    q=track(t,-walk_w(t)-d)
    # Keep the banks steep near the waterline, then ease to a grassy terrace.
    bluff=smooth(1.,7.,extra)
    h=q.z
    q.z=(WATER-.015)*(1-f)+h*f+.069*sin(pi*f)
    q.z+=bluff*(.68*(h+.62)*smooth(.06,.33,f)*(1.-smooth(.33,.839,f))+.13*sin(52*t+13*f)*sin(pi*f))
    return q

def inland(t,d):
    p=track(t,d)
    verge=max(0.,d-walk_w(t))
    k=max(0.,d-7.)
    terrace=max(smooth(.35,.19,abs((t-a+pi)%tau-pi)) for a in (3.07,1.7,4.45))
    shoulder=1.-exp(-.13*verge)
    p.z+=shoulder*(.25+.172*sin(15*t+.4)+.128*cos(.222*d+35*t))
    hills=.229+.144*sin(8*t+.0027*d)+.067*cos(5*t-.017*d)+.026*sin(28*t+.011*d)
    slope=hills*(1.-terrace)+(.319+.011*sin(24*t))*terrace
    p.z+=(min(k,106.)+max(0.,k-106.)*.18)*slope
    return p

def outer(t,f):
    return inland(t,walk_w(t)+f*106.)

def band(n,rows,ma,smooth=True):
    k=len(rows[0])
    vs=sum(rows,[])
    fs=[]
    for j in range(len(rows)-1):
        for i in range(k):
            a,b=j*k+i,j*k+(i+1)%k
            fs.append((a,a+k,b+k,b))
    return geom(n,vs,fs,ma,smooth=smooth)
def grain(ma,one,two,freq,dist,strength=.23,scale=(1,1,1)):
    tree=ma.node_tree
    nodes=tree.nodes
    link=tree.links.new
    b=nodes.get('Principled BSDF')
    pos=nodes.new('ShaderNodeNewGeometry')
    pos.location=(-970,0)
    mul=nodes.new('ShaderNodeVectorMath')
    mul.operation='MULTIPLY'
    mul.inputs[1].default_value=scale
    mul.location=(-755,0)
    link(pos.outputs['Position'],mul.inputs[0])
    nt=nodes.new('ShaderNodeTexNoise')
    nt.location=(-540,0)
    nt.inputs['Scale'].default_value=freq
    nt.inputs['Detail'].default_value=3.5
    nt.inputs['Roughness'].default_value=.62
    link(mul.outputs[0],nt.inputs['Vector'])
    ramp=nodes.new('ShaderNodeValToRGB')
    ramp.location=(-283,185)
    for e,h,f in zip(ramp.color_ramp.elements,(one,two),(.27,.74)):
        e.color=rgb(h)
        e.position=f
    link(nt.outputs['Fac'],ramp.inputs['Fac'])
    link(ramp.outputs[0],b.inputs['Base Color'])
    bump=nodes.new('ShaderNodeBump')
    bump.location=(-265,-164)
    bump.inputs['Strength'].default_value=strength
    bump.inputs['Distance'].default_value=dist
    link(nt.outputs['Fac'],bump.inputs['Height'])
    link(bump.outputs['Normal'],b.inputs['Normal'])
    return ma

class GardenMesh:
    """Batch small plant parts by material. Local sections remain editable mesh islands."""
    def __init__(self):self.data={}
    def add(self,m,vs,fs):
        data,faces=self.data.setdefault(m,([],[]))
        n=len(data)
        data.extend(vs)
        faces.extend(tuple(i+n for i in f) for f in fs)
    def oval(self,m,p,a,b,c,k=7,bands=4):
        p=V(p)
        vs=[p-c]
        for j in range(1,bands):
            q=j*pi/bands
            vs.extend(p-c*cos(q)+sin(q)*(a*cos(t)+b*sin(t)) for t in angles(k))
        top=len(vs)
        vs.append(p+c)
        fs=[]
        for i in range(k):
            u,v=i+1,1+(i+1)%k
            fs.extend([(0,v,u),(top,u+k*(bands-2),v+k*(bands-2))])
            for j in range(bands-2):
                h=k*j
                fs.append((u+h,v+h,v+h+k,u+h+k))
        self.add(m,vs,fs)
    def glob(self,m,p,r,k=7,bands=4):
        self.oval(m,p,X*r[0],Y*r[1],Z*r[2],k,bands)
    def branch(self,m,a,b,r,rb=None,k=6):
        a,b=V(a),V(b)
        d=(b-a).normalized()
        u=d.cross(X if abs(d.x)<.86 else Y).normalized()
        v=d.cross(u)
        ring=[u*cos(t)+v*sin(t) for t in angles(k)]
        vs=[a+r*e for e in ring]+[b+(r if rb is None else rb)*e for e in ring]
        fs=[(i,(i+1)%k,(i+1)%k+k,i+k) for i in range(k)]+[tuple(reversed(range(k))),tuple(range(k,k*2))]
        self.add(m,vs,fs)
    def block(self,m,p,dims):
        x,y,z=(v*.5 for v in dims)
        self.add(m,[V(p)+V((a*x,b*y,c*z)) for c in (-1,1) for a,b in ((-1,-1),(1,-1),(1,1),(-1,1))],
                 [(3,2,1,0),(4,5,6,7)]+[(i,(i+1)%4,4+(i+1)%4,4+i) for i in range(4)])
    def finish(self,label,smooth=True,parent=None):
        return [geom(label+' | '+ma.name,vs,faces,ma,parent,smooth=smooth) for ma,(vs,faces) in self.data.items()]
    def tinted(self,label,material,parent=None,smooth=True):
        # A whole tree or villa can fade as a single draw, including its different pigments.
        batch=GardenMesh()
        colors=[]
        for ma,(vertices,faces) in self.data.items():
            colors.extend([ma.diffuse_color[:3]]*len(vertices))
            batch.add(material,vertices,faces)
        ob,=batch.finish(label,smooth,parent)
        return painted(ob,colors)

pool=grain(mat('Aegean glaze','159EC7',.2,.13,e=.105,coat=.23),'1067B6','48E1D3',2.4,.035,.27,(.92,4.1,1))
trail=grain(mat('Sun-washed sandy path','EDBB87',.83),'CE9060','FFD9A0',5.4,.013,.19)
turf=grain(mat('Summer turf','94B852',.77),'548B3B','B7D554',4,.036)
bank=grain(mat('Shallows','83CFA7',.62),'52BAA9','D3E5AC',8,.012)
wall=mat('Limestone','DFBC91',.83)
shale=mat('Mica','B6A28B',.86)
rock=mat('Pale river rock','F3D7AA',.82)
moss=mat('Moss','9DAB60',.79)
base_blue=mat('Midnight lacquer','153F51',.38,.34)
base_green=mat('Petrol lacquer','17656A',.35,.3)
snow=mat('Alpine snow','F4FBFF',.73,e=.18)
bark=mat('Olive bark','654539',.86)
trunk=mat('Plane tree','926449',.79)
tree_mats=[mat('Laurel','1E4F54',.74),mat('Cypress','23685A',.69),mat('Eucalyptus','458955',.77),mat('Elm','72A330',.74),mat('Linden','A8C638',.73),mat('Willow','DBDE55',.7)]
roof=mat('Terracotta','CA623F',.75)
tile=mat('Tile highlight','F28A55',.7)
skyglass=mat('Lake windows','284D61',.32,.23)
sail=mat('Canvas','FFFAE5',.61)
persimmon=mat('Poppy','FF5723',.6)
lemon=mat('Buttercup','FFDC36',.62)
corn=mat('Cornflower','8B83DE',.66)
sun_leaf=mat('Lemon leaf','F2EB76',.7,e=.05)
poppy_edge=mat('Poppy edge','FF922A',.68,e=.07)
quay=mat('Sunlit chalk','F8E5BC',.81)
pier_shade=mat('Arcade shade','526373',.74)
villa_paint=paint_surface('Painted stucco','FFFFFF',rough=.72)
def landscape():
    group(LAKE)
    ts=list(angles(ROAD_STEPS))
    band('Lakebed ledge',[[shore(t,f) for t in ts] for f in (-.11,.0,.095,.22)],bank)
    band('Green shore',[[shore(t,f) for t in ts] for f in (.22,.258,.295,.33,.368,.405,.45,.506,.553,.59,.623,.66,.73,.82,1.)],turf)
    band('Promenade',[[track(t,d*walk_w(t)) for t in ts] for d in (-1,-.84,0,.84,1)],trail)
    outer_offsets=(0.,1.,3.,5.,6.,8.,13.,20.,32.,50.,77.,105.,143.,186.,221.,270.,316.,380.,466.,535.,613.,720.,859.,1040.,1270.,1600.)
    band('Meadow',[[inland(t,walk_w(t)+offset) for t in ts] for offset in outer_offsets],turf)
    # Preserve a closed rim in world order for the browser's dynamic water.
    water_edge=[track(t,verge(t)+.16) for t in ts]
    vs=[(0,CY,WATER)]+[(p.x,p.y,WATER) for p in water_edge]
    fs=[(0,i+1,(i+1)%len(ts)+1) for i in range(len(ts))]
    geom('Turquoise lake',vs,fs,pool)
    roadside(ts)

def sailboat(x,y,yaw,scale,accent,number):
    group(BOATS)
    boat=anchor('Daysailer',(x,y,WATER),(0,0,rad(yaw)))
    boat.scale=(scale,)*3
    boat['rig']='sail'+str(number)
    rows=[]
    for z,r in [(-.05,.6),(.005,.81),(.054,.96),(.095,1),(.105,.99),(.105,.92),(.073,.9)]:
        rows.append([(.52*r*cos(t),.17*r*sin(t)*(1-.37*cos(t)),z+.047*cos(t)**4) for t in angles(36)])
    shell('Carvel hull',rows,cream,boat,caps=True,sub=1)
    for z,r,m in [(.100,1,ochre),(.059,.954,accent),(.039,.924,accent)]:
        tube('Boot stripe',[(.52*r*cos(t),.17*r*sin(t)*(1-.37*cos(t)),z+.047*cos(t)**4) for t in angles(48)],.007,m,boat,8,loop=True,ref=Z)
    box('Cabin',(-.026,0,.128),(.29,.182,.11),wall,.028,boat)
    box('Cabin roof',(-.026,0,.181),(.31,.196,.021),sail,.009,boat)
    for s in (-1,1):
        for i in range(3):
            ball('Porthole',(-.101+.079*i,s*.092,.144),(.023,.006,.016),skyglass,boat,12)
    tube('Mast',[(.065,0,.084),(.065,0,1.242)],[.013,.008],bark,boat,12)
    ball('Mast cap',(.065,0,1.243),.016,brass,boat,12)
    tube('Boom',[(.06,0,.253),(-.417,0,.266)],.009,trunk,boat)
    for s in (-1,1):
        p=V((.465*s,0,.139))
        tube('Stay',[p,(.065,0,1.125)],.002,sidewall,boat,6)
        def linen(u,f):
            v=1-.988*f
            if s<0:
                return (.045-.451*u*v,-.096*sin(pi*u)*v,.269+.837*f+.022*u*v)
            return (.082+.363*u*v,.065*sin(pi*u)*v,.201+.802*f+.009*u*v)
        thick(patch('Belly of the sail',linen,14,14,sail,boat,s<0),.004)
        for v in (.12,.145,.74):
            tube('Sail seam',[linen(j/18,v) for j in range(19)],.003,accent if v<.6 else sidewall,boat,6)
    thick(geom('Swallowtail pennant',[(.065,0,1.236),(-.043,.01,1.247),(-.156,0,1.219),
          (-.071,0,1.202),(-.139,0,1.153),(-.003,.012,1.161),(.065,0,1.159)],[(0,1,5,6),(1,2,3),(1,3,5),(3,4,5)],accent,boat),.004)

def harbour():
    for number,((x,y,a,s,radius),tint) in enumerate(zip(BOAT_FLEET,(persimmon,teal,orange,brass,teal,persimmon),strict=True)):
        sailboat(x,y,a,s,tint,number)
    group(BOATS)
    docks()

def backdrop():
    group(BACK)
    tree=sc.world.node_tree
    link=tree.links.new
    nd=tree.nodes
    bg=nd.get('Background')
    separate=nd.new('ShaderNodeSeparateXYZ')
    sky=nd.new('ShaderNodeTexCoord')
    separate.location=(-670,250)
    sky.location=(-890,250)
    link(sky.outputs['Normal'],separate.inputs[0])
    mult=nd.new('ShaderNodeMath')
    mult.operation='MULTIPLY'
    mult.inputs[1].default_value=8.25
    mult.location=(-470,250)
    absolute=nd.new('ShaderNodeMath')
    absolute.operation='ABSOLUTE'
    link(separate.outputs['Z'],absolute.inputs[0])
    link(absolute.outputs[0],mult.inputs[0])
    ramp=nd.new('ShaderNodeValToRGB')
    ramp.location=(-264,300)
    ramp.color_ramp.elements[0].color=rgb('D1F3FF')
    ramp.color_ramp.elements[1].color=rgb('368FE0')
    ramp.color_ramp.elements.new(.53).color=rgb('6EC5FF')
    link(mult.outputs[0],ramp.inputs['Fac'])
    lp=nd.new('ShaderNodeLightPath')
    lp.location=(-303,-100)
    mix=nd.new('ShaderNodeMixShader')
    mix.location=(416,90)
    camera_sky=nd.new('ShaderNodeBackground')
    camera_sky.inputs[1].default_value=1.65
    camera_sky.location=(110,290)
    link(ramp.outputs[0],camera_sky.inputs[0])
    link(lp.outputs['Is Camera Ray'],mix.inputs[0])
    link(bg.outputs[0],mix.inputs[1])
    link(camera_sky.outputs[0],mix.inputs[2])
    out=nd.get('World Output')
    out.location=(610,120)
    link(mix.outputs[0],out.inputs[0])
    # A camera-only painted horizon wraps around the three-dimensional lake.
    alps=bpy.data.materials.new('Snow line · alpine panorama')
    nodes=alps.node_tree.nodes
    texture=nodes.new('ShaderNodeTexImage')
    texture.image=bpy.data.images.load(str(SOURCE.parent/'assets'/'alps.webp'))
    texture.image.pack()
    texture.image.filepath_raw='//../assets/alps.webp'
    texture.extension='EXTEND'
    texture.location=(-640,420)
    glow=nodes.new('ShaderNodeEmission')
    glow.location=(-180,370)
    glow.inputs['Strength'].default_value=1.43
    alps.node_tree.links.new(texture.outputs['Color'],glow.inputs[0])
    alps.node_tree.links.new(glow.outputs[0],nodes['Material Output'].inputs[0])
    verts,uv,faces=[],[],[]
    count=512
    lens=bpy.data.objects['A · Lakeside'].location
    for j in range(count+1):
        u=8*j/count
        yaw=(u-4.52)*pi/4-.208
        for k in range(3):
            height=(-.5,-.065,.35)[k]
            verts.append(lens+V((sin(yaw),cos(yaw),height))*2520)
            uv.append((1-abs(u%2-1),(0,0,1)[k]))
        if j<count:
            for k in range(2):
                start=j*3+k
                faces.append((start,start+3,start+4,start+1))
    horizon=geom('Painted Alps',verts,faces,alps)
    layer=horizon.data.uv_layers.new(name='Panorama')
    for loop in horizon.data.loops:layer.uv[loop.index].vector=uv[loop.vertex_index]
    horizon.visible_shadow=horizon.visible_diffuse=horizon.visible_glossy=False
    horizon.visible_transmission=horizon.visible_volume_scatter=False
    horizon.display_type='WIRE'

def roadside(ts):
    edge=paint_surface('Glacial limestone','E3BF8A',rough=.81)
    chips=GardenMesh()
    rng=random.Random(79812)
    # Small hewn stones follow the actual tangent. Irregular lower corners
    # disappear into the verge. Bevelled tops pick out the sunlight.
    for i,t in enumerate(ts):
        t2=ts[(i+1)%len(ts)]
        if i%8==0 and abs(t-3.07)<.22:continue
        p=track(t,-walk_w(t)-.076)
        q=track(t2,-walk_w(t2)-.076)
        h=rng.uniform(.056,.105)
        tangent=(q-p).normalized()
        inside=Z.cross(tangent).normalized()
        p+=tangent*.004
        q-=tangent*.004
        a,b=rng.uniform(.064,.095),rng.uniform(.078,.111)
        pts=[]
        for z,k,l in [(-.08,1.,0.),(h-.017,1.,0.),(h,.775,.012)]:
            for point,direction,width in ((p,1,-a),(q,-1,-a),(q,-1,b),(p,1,b)):
                pts.append(point+tangent*l*direction+inside*k*width+Z*(z+rng.uniform(-.006,.006)))
        faces=[(3,2,1,0),(8,9,10,11)]
        for j in (0,4):
            for v in range(4):
                x=j+v
                y=j+(v+1)%4
                faces.append((x,y,y+4,x+4))
        chips.add(rng.choice([wall,wall,rock,rock,shale]),pts,faces)
        if i%4==0:
            p=shore(t,rng.uniform(.01,.21))
            if abs(p.x)>1.3 or p.y>10:
                r=rng.uniform(.06,.22)
                chips.glob(rng.choice([rock,shale,moss]),p,(r*1.6,r,.85*r),7,4)
    chips.tinted('Carved kerb',edge,smooth=False)

def docks():
    for j,angle in enumerate((.424,1.327,2.472,3.47,4.16,5.885)):
        pt=track(angle,-walk_w(angle)-.03)
        dock=anchor('Landing',pt,(0,0,walk_dir(angle)))
        level=WATER-pt.z
        for s in (-1,1):
            box('Deck joist',(.796*s,5.14,-.13),(.161,10.32,.243),bark,.015,dock)
            for i in range(6):
                y=.21+1.976*i
                tube('Mooring post',[(s*1.04,y,level-1.),(s*1.04,y,.73)],.118,bark,dock,14)
                tube('Pier cap',[(s*1.04,y,.67),(s*1.04,y,.762)],.133,cream,dock,16)
                ring('Hawser',(s*1.04,y,.525),.119,.022,sidewall,dock,Z,24,7)
                if i<5:
                    tube('Hemp rope',[(s*1.04,y+f*1.976,.525-.21*sin(f*pi)) for f in (0.,.27,.5,.73,1.)],
                         .026,sidewall,dock,6,steps=3)
        for i in range(51):
            box('Teak decking',(0,.092+.202*i,.018),(1.872,.195,.077),trunk if i%3 else ochre,.013,dock)
        for k in range(4):
            pos=pt+M.Rotation(walk_dir(angle),3,'Z')@V((-2.6-k*1.373,12.4+k*.926,level))
            ball('Buoy',pos+Z*.121,(.236,.236,.316),persimmon,res=16)
            ring('Buoy collar',pos+Z*.19,.23,.037,sail,axis=Z,seg=20,k=6)
