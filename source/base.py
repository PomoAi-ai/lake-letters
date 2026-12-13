"""湖光来信 | Build with Blender in background mode from factory startup."""
import bpy
import random, sys
from math import pi, tau, sin, cos, atan2, sqrt, exp, radians as rad
from mathutils import Vector as V, Matrix as M
from pathlib import Path


BASE=Path(__file__).resolve().parents[1]
RW, XF, XR = .33, .55, -.724
CRANK = V((-.037,0,.262))
THIGH,SHIN=.41,.427
SADDLE_DROP=.037
HIP = V((-.253,0,.944-SADDLE_DROP))
# Fit the existing dress pattern to an upright touring position. The hands
# and feet use the handlebar and crank, independent of the bodice transform.
FIT=M.Translation(HIP)@M.Rotation(-.096,4,'Y')@M.Diagonal((1.,1.,.927,1.))@M.Translation(V((.226,0,-.977)))
SH = FIT@V((-.047,0,1.389))
HEAD = FIT@V((.03,0,1.599))
BUST=M.Translation(SH)@M.Rotation(-.148,4,'Z')@M.Translation(-SH)
YAW = 0.  # Neutral portrait axis follows the bicycle, +X.
X,Y,Z = V((1,0,0)),V((0,1,0)),V((0,0,1))
O=V((0,0,0))
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
sc.name='01 | 湖光来信 · 环湖骑行'
sc.unit_settings.system='METRIC'
sc.render.engine='CYCLES'
sc.render.threads_mode='FIXED'
sc.render.threads=2
sc.render.resolution_percentage=100
sc.render.resolution_x=2560
sc.render.resolution_y=1600
sc.render.film_transparent=False
sc.render.image_settings.file_format='PNG'
sc.render.image_settings.color_mode='RGB'
sc.render.image_settings.color_depth='8'
sc.render.filepath='//lake.png'
sc.frame_start=sc.frame_end=1
sc.cycles.samples=64
sc.cycles.use_denoising=True
sc.cycles.denoiser='OPENIMAGEDENOISE'
sc.cycles.denoising_prefilter='ACCURATE'
sc.cycles.denoising_input_passes='RGB_ALBEDO_NORMAL'
sc.cycles.max_bounces=6
sc.cycles.diffuse_bounces=3
sc.cycles.glossy_bounces=3
sc.cycles.sample_clamp_indirect=4
sc.view_settings.view_transform='Khronos PBR Neutral'
sc.view_settings.look='None'
sc.view_settings.exposure=-.45
sc.view_settings.gamma=1
bpy.context.preferences.filepaths.save_version=0
bpy.context.preferences.filepaths.file_preview_type='NONE'
G={}
P={}
def obj(name,data,loc=O,parent=None):
    ob=bpy.data.objects.new(name,data)
    col.objects.link(ob)
    ob.location=loc
    ob.parent=parent if parent is not None else root
    return ob

def group(name):
    global col,root
    if name not in G:
        col=G[name]=bpy.data.collections.new(name)
        sc.collection.children.link(col)
        root=None
        root=P[name]=obj(name,None)
        root.empty_display_type='PLAIN_AXES'
        root.empty_display_size=.01
    col,root=G[name],P[name]
    return root

def anchor(name,pos=O,rot=(0,0,0),parent=None):
    ob=obj(name,None,pos,parent)
    ob.rotation_euler=rot
    ob.empty_display_size=.012
    return ob

def rgb(h):
    a=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    return tuple((c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4) for c in a)+(1.,)

def mat(n,h,r=.5,m=0,e=0,coat=0):
    a=bpy.data.materials.new(n)
    a.diffuse_color=rgb(h)
    b=a.node_tree.nodes.get('Principled BSDF')
    b.inputs['Base Color'].default_value=rgb(h)
    b.inputs['Roughness'].default_value=r
    b.inputs['Metallic'].default_value=m
    b.inputs['Coat Weight'].default_value=coat
    if e:
        b.inputs['Emission Color'].default_value=rgb(h)
        b.inputs['Emission Strength'].default_value=e
    return a

def geom(n,verts,faces,ma,parent=None,smooth=True,loc=O,sub=0):
    d=bpy.data.meshes.new(n)
    d.from_pydata(verts,[],faces)
    d.update()
    if d.validate(verbose=False):
        raise ValueError('Invalid faces '+n)
    if smooth: d.polygons.foreach_set("use_smooth",[True]*len(faces))
    d.materials.append(ma)
    a=obj(n,d,loc,parent)
    if sub:
        mod=a.modifiers.new('Silk · sculpt','SUBSURF')
        mod.levels=mod.render_levels=sub
    return a

def shell(n,rows,ma,parent=None,closed=False,caps=False,flip=False,sub=0,loc=O,smooth=True):
    k=len(rows[0])
    verts=[v for row in rows for v in row]
    faces=[]
    for j in range(len(rows) if closed else len(rows)-1):
        a=j*k
        b=(a+k)%len(verts)
        for i in range(k):
            h=(i+1)%k
            faces.append((a+i,a+h,b+h,b+i))
    if caps=='fan':
        tail=len(verts)-k
        for start,direction in ((0,-1),(tail,1)):
            center=len(verts)
            verts.append(sum(rows[0 if start==0 else -1],V((0,0,0)))/k)
            for i in range(k):
                faces.append((center,start+i,start+(i+direction)%k))
    elif caps:
        faces.extend([tuple(reversed(range(k))),tuple(range(len(verts)-k,len(verts)))])
    if flip: faces=[tuple(reversed(f)) for f in faces]
    return geom(n,verts,faces,ma,parent,smooth,loc,sub)

def patch(n,fn,nu,nv,ma,parent,rev=False):
    vv=[fn(j/nu,i/nv) for i in range(nv+1) for j in range(nu+1)]
    ff=[]
    for i in range(nv):
        for j in range(nu):
            a=i*(nu+1)+j
            f=(a,a+1,a+nu+2,a+nu+1)
            ff.append(f[::-1] if rev else f)
    return geom(n,vv,ff,ma,parent)

def ball(n,c,scale,ma,parent=None,res=20,rot=None):
    a,b,h=scale if hasattr(scale,'__len__') else (scale,)*3
    d=res//2
    vs=[(0,0,-h)]
    for j in range(1,d):
        q=pi*j/d
        vs.extend((a*sin(q)*cos(t),b*sin(q)*sin(t),-h*cos(q)) for t in angles(res))
    last=len(vs)
    vs.append((0,0,h))
    fs=[]
    for i in range(res):
        u,v=1+i,1+(i+1)%res
        fs.extend([(0,v,u),(last,u+(d-2)*res,v+(d-2)*res)])
        for j in range(d-2):
            f=j*res
            fs.append((u+f,v+f,v+f+res,u+f+res))
    ob=geom(n,vs,fs,ma,parent,True,c)
    if rot is not None:
        if isinstance(rot,M):
            ob.rotation_euler=rot.to_euler()
        else: ob.rotation_euler=rot
    return ob

def angles(k):
    return (tau*i/k for i in range(k))

def box(n,c,dims,ma,bevel=0,parent=None,rot=(0,0,0)):
    x,y,z=[v/2 for v in dims]
    rows=[[(a*x,b*y,zc) for a,b in [(1,1),(-1,1),(-1,-1),(1,-1)]] for zc in [-z,z]]
    a=shell(n,rows,ma,parent,caps=True,loc=c,smooth=False)
    a.rotation_euler=rot
    if bevel:
        b=a.modifiers.new('Roundover','BEVEL')
        b.width=min(bevel,min(dims)*.46)
        b.segments=3
        b.harden_normals=True
        a.modifiers.new('Weighted highlights','WEIGHTED_NORMAL')
    return a

def interp(knots,steps=4):
    if steps==1:return [tuple(p) for p in knots]
    out=[]
    for i in range(len(knots)-1):
        for j in range(steps):
            t=j/steps
            out.append(tuple(b+.5*t*((c-a)+t*((2*a-5*b+4*c-d)+t*(3*(b-c)+d-a))) for a,b,c,d in zip(knots[max(i-1,0)],knots[i],knots[i+1],knots[min(i+2,len(knots)-1)])))
    return out+[tuple(knots[-1])]

def tube(n,points,r,ma,parent=None,sides=12,steps=1,ref=None,ratio=1,loop=False,sub=0):
    radii=[r]*len(points) if isinstance(r,(int,float)) else r
    path=interp([(*p,a) for p,a in zip(points,radii,strict=True)],steps)
    v=[V(p[:3]) for p in path]
    rows=[]
    for i,(p,(_,_,_,w)) in enumerate(zip(v,path)):
        tangent=(v[(i+1)%len(v)]-v[i-1] if loop else v[min(i+1,len(v)-1)]-v[max(0,i-1)]).normalized()
        if i==0:
            u=V(ref) if ref is not None else (Y.copy() if abs(tangent.y)<.9 else X.copy())
        u=(u-tangent.dot(u)*tangent).normalized()
        b=tangent.cross(u)
        assert u.length>.9 and w>0,(n,i,w)
        rows.append([p-v[0]+w*(cos(t)*u+ratio*sin(t)*b) for t in angles(sides)])
    ob=shell(n,rows,ma,parent,closed=loop,caps=not loop,sub=sub,loc=v[0])
    if not loop:
        for p in ob.data.polygons[-2:]: p.use_smooth=False
    return ob

def ring(n,cen,rad1,rad2,ma,parent=None,axis=Y,seg=64,k=10):
    a=V(axis).normalized()
    u=(X if abs(a.x)<.85 else Y).copy()
    u=(u-a*a.dot(u)).normalized()
    b=a.cross(u)
    return tube(n,[V(cen)+rad1*(cos(t)*u+sin(t)*b) for t in angles(seg)],rad2,ma,parent,k,loop=True,ref=a)

def loft(n,spec,ma,parent=None,k=32,sub=1,pleat=None):
    # Sections contain height, x/y center, fore-aft and lateral radius.
    rows=[]
    for j,(z,x,y,a,b) in enumerate(spec):
        def fn(t):
            f=1 if not pleat else 1+pleat(j,t)
            return (x+a*cos(t)*f,y+b*sin(t)*f,z)
        rows.append([fn(t) for t in angles(k)])
    return shell(n,rows,ma,parent,caps=True,sub=sub)

def axes(d,up):
    a=V(d).normalized()
    b=V(up).cross(a).normalized()
    return M((a,b,a.cross(b))).transposed()

def thick(ob,size):
    s=ob.modifiers.new('Edge thickness','SOLIDIFY')
    s.thickness=size
    s.offset=-1
    return ob

skin=mat('Apricot porcelain','FFD1AF',.64,e=.057)
cream=mat('Ivory cotton','FFF1E0',.75)
white=mat('Lace • vanilla','FFF9E9',.65)
cocoa=mat('Espresso ribbon','3C2430',.45)
satin=mat('Plum satin','59323A',.39)
tights=mat('Cocoa knit','47333E',.72)
orange=mat('Tangerine twill','F56820',.56)
gold=mat('Brass piping','FFBC4E',.29,.63)
brass=mat('Brass hardware','EBA94C',.25,.83)
leather=mat('Conker leather','91482D',.5)
sole=mat('Walnut stacked sole','69382B',.64)
ochre=mat('Saddle honey','BE6C34',.46)
teal=mat('Lagoon enamel','148482',.27,.37,coat=.32)
mint=mat('Seafoam inlay','7AE2CD',.32,.35)
rubber=mat('Graphite tires','242330',.66)
rim=mat('Chrome','BECBD1',.24,.8)
steel=mat('Brushed gunmetal','425062',.38,.64)
sidewall=mat('Cream tires','F5D39B',.68)
hair=mat('Mandarin copper','E6581B',.57,coat=.032)
copper=mat('Copper red','CE3D14',.42,.02)
ginger=mat('Apricot tresses','FF7A25',.38,.02)
streak=mat('Amber filaments','FFAA46',.41)
brown=mat('Auburn shadows','9C2D19',.48)
sunny=mat('Marigold','FFB414',.51)
honey=mat('Saffron','FF7807',.5)
pine=mat('Pollen','8E471C',.65)
leaf=mat('Sage leaf','658F36',.7)
dusk=mat('Tea shadow','2D1722',.51)
ink=mat('Lash lacquer','311215',.69)
whiteeye=mat('Eyes • pearls','FFF7EE',.32,e=.11)
star=mat('Eyes • highlight','FFFBE7',.15,e=1.4)
blush=mat('Rose','ED8B79',.62)
clay=mat('Bisque','E0CFC0',.7)
BODY='01 | Claude · Riding suit'
HAIR='02 | Claude · Wind curls'
FACE='03 | Claude · Smile'
BIKE='04 | Velo · Frame'
WHEELS='05 | Velo · Running gear'
BASKET='06 | Velo · Reading basket'
LAKE='07 | Lake · Shore walk'
GARDEN='08 | Lake · Summer flowers'
VILLAGE='09 | Lake · Bell tower'
BOATS='10 | Lake · Sailboats'
BACK='11 | Horizon · Alps'
STAGE='12 | Light and cameras'
RIDER=(BODY,HAIR,FACE,BIKE,WHEELS,BASKET)

def grip(s):return V((.228,.277*s,.951))
def sweep(s):
    return M.Rotation(.678*s,3,'Z')@M.Rotation(-.136*s,3,'X')
def pedal(s):return CRANK+V((.073*s,.139*s,-.15*s))
def pitch(s):return rad(10 if s<0 else 4)
def leg(s):
    hip=HIP+Y*(s*.081)
    ankle=pedal(s)+M.Rotation(pitch(s),3,'Y')@V((-.086,.002*s,.092))
    diff=ankle-hip
    d=diff.length
    along=(d*d+THIGH**2-SHIN**2)/(2*d)
    fwd=V((-diff.z,0,diff.x)).normalized()
    knee=hip+along*diff/d+sqrt(THIGH**2-along**2)*fwd
    return hip,knee,ankle
def arm(s):
    return BUST@(SH+Y*(.131*s)),V((.031+.018*s,.176*s,1.125-.001*s)),grip(s)+sweep(s)@V((-.052,0,.022))
def head_root():
    h=anchor('Rider · eyes on the road',HEAD,(0,rad(.38),YAW))
    h.scale=(.774,)*3
    return h


def light(n,p,target,energy,colr,size=1,kind='AREA'):
    d=bpy.data.lights.new(n,kind)
    d.energy=energy
    d.color=rgb(colr)[:3]
    if kind=='SUN': d.angle=rad(size)
    else:
        d.shape='DISK'
        d.size=size
    a=obj(n,d,p)
    a.rotation_euler=(V(target)-V(p)).to_track_quat('-Z','Y').to_euler()
    return a

def camera(n,pos,focus,width,ortho=False,fstop=None):
    d=bpy.data.cameras.new(n)
    a=obj(n,d,pos)
    dist=V(focus)-V(pos)
    a.rotation_euler=dist.to_track_quat('-Z','Y').to_euler()
    d.sensor_fit='HORIZONTAL'
    d.clip_start=.008
    d.clip_end=4200
    d.display_size=.16
    if ortho:
        d.type='ORTHO'
        d.ortho_scale=width
    else:
        d.lens=36*dist.length/width
        if fstop:
            d.dof.use_dof=True
            d.dof.focus_distance=dist.length
            d.dof.aperture_fstop=fstop
            d.dof.aperture_blades=8
    return a
def portrait_cameras():
    # Width is the vertical extent of the browser portrait at a 16:10 aspect ratio.
    camera('L · Left profile',(.409,2.943,1.534),(-.070,0,1.534),.544,False,11.)
    camera('M · Right profile',(-.076,-2.943,1.52),(-.076,0,1.52),.582,False,11.)
    camera('N · Front portrait',(3.10,0,1.517),(-.035,0,1.517),.632,False,11.)

def set_lights():
    group(STAGE)
    w=sc.world=bpy.data.worlds.new('Silk blue sky')
    bg=w.node_tree.nodes['Background']
    bg.inputs['Color'].default_value=rgb('D9EDFF')
    bg.inputs['Strength'].default_value=.66
    light('Afternoon sun',(5,-3,7),O,2.45,'FFF1D4',7,'SUN')
    light('Warm edge',(-2.0,2.3,3.9),(0,0,1.2),435,'FFDAA1',2.2)
    light('Silk fill',(1,-3.1,3.4),(0,0,1.25),160,'FFFAF3',3.3)
    light('Sky bounce',(-2.8,-1.2,1.9),(0,0,1.1),70,'CCE7FF',3)
    sc.camera=camera('A · Lakeside',(.932,-4.766,.994),(-.048,0,.862),3.014,False,8.2)
    camera('B · Smile',(1.853,-.809,1.538),(-.01,-.002,1.509),.74,False,3.6)
    camera('J · Big fish',(-.322,-2.734,1.236),(-.814,-.014,.967),1.524,False,6.3)
    camera('K · Picnic',(.657,-2.461,1.456),(-.336,0,1.211),1.882,False,7.1)
    camera('C · Lake circuit',(179,-474,678),(0,208,.27),740.,True)
    camera('D · Postcard',(.65,-5.6,1.28),(-.02,0,.98),3.62,False,2.0)
    camera('E · Reading basket',(1.48,-1.87,1.39),(.49,-.03,.91),.94,False,6.5)
    camera('F · Returning',(-2.8,-4.4,1.88),(-.045,0,.98),3.7,False,5.6)
    camera('H · Alpine breeze',(2.19,-3.53,1.41),(.114,.02,.961),2.74,False,1.8)
    camera('I · Detour',(3.48,-6.58,2.03),(.25,.042,.90),4.45,False,2.45)
    camera('G · Across the lake',(33.2,289.,9.5),(26.,452.,18.),109.4)
    portrait_cameras()
