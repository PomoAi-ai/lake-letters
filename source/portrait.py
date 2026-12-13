# Sculpt in local portrait coordinates with a level eyeline.
from bisect import bisect_right
from math import hypot
from functools import lru_cache

@lru_cache(None)
def paint(h):
    return V(rgb(h)[:3])

def blend(a,b,f):
    return a.lerp(b,min(1.,max(0.,f)))

def smooth(a,b,x):
    f=min(1,max(0,(x-a)/(b-a)))
    return f*f*(3-2*f)

def paint_surface(name,h,emit=0,rough=.67):
    material=mat(name,h,rough)
    graph=material.node_tree
    node=graph.nodes.new('ShaderNodeVertexColor')
    node.layer_name='Pigment'
    node.location=(-340,150)
    bsdf=graph.nodes.get('Principled BSDF')
    graph.links.new(node.outputs[0],bsdf.inputs['Base Color'])
    if emit:
        graph.links.new(node.outputs[0],bsdf.inputs['Emission Color'])
        bsdf.inputs['Emission Strength'].default_value=emit
    bsdf.inputs['Specular IOR Level'].default_value=.19
    return material

def painted(ob,colors,opacity=None):
    import numpy as np
    a=ob.data.color_attributes.new(name='Pigment',type='FLOAT_COLOR',domain='POINT')
    assert len(a.data)==len(colors),ob.name
    data=np.ones((len(colors),4),dtype=np.float32)
    data[:,:3]=colors
    if opacity is not None:data[:,3]=opacity
    a.data.foreach_set('color',data.ravel())
    return ob


# Local coordinates of the double portrait. Each drawing unit is 0.526 mm
# before the common head scale. The sagittal drawing uses a separate depth
# for the crest of the nose and lips, so the cheek stays smooth in profile.
UNIT=.000526
DEPTH=1357.
HEIGHT=455.
def headpoint(x,h,v):
    v+=4.*smooth(661.,730.,v)*smooth(1456.,1584.,x)
    return V(((x-DEPTH)*UNIT,h*UNIT,(HEIGHT-v)*UNIT))

# Row, frontal half width, profile, point at the widest section, rear skull.
SECTIONS=[
    (107,4,1325,1320,1314),(111,42,1368,1320,1261),(125,88,1417,1321,1211),
    (165,148,1484,1324,1131),(210,183,1535,1329,1077),(264,207,1571,1336,1041),
    (315,220,1587,1344,1027),(362,225,1593,1345,1025),(395,224,1595,1348,1030),
    (433,221,1591,1356,1039),(462,217,1586,1363,1048),(488,213,1589,1367,1065),
    (515,211,1596,1372,1088),(536,208,1600,1377,1109),(554,203,1601,1380,1129),
    (573,196,1601,1387,1153),(588,189,1601,1393,1173),(598,183,1601,1399,1194),
    (607,178,1600,1405,1212),(620,171,1598,1416,1240),(635,161,1598,1429,1276),
    (646,152,1598,1438,1309),(656,142,1598,1445,1342),(669,128,1598,1456,1384),
    (679,115,1597,1467,1406),(691,98,1603,1483,1428),(702,81,1600,1496,1455),
    (712,65,1599.5,1519,1480),(721,45,1597.1,1547,1503),(725,33,1594,1558,1523),
    (728,16,1589,1567,1548),(729,4,1584,1577,1565)]
stations=[a[0] for a in SECTIONS]
@lru_cache(4096)
def section(v):
    j=max(0,min(len(stations)-2,bisect_right(stations,v)-1))
    a=SECTIONS[max(0,j-1)]
    b=SECTIONS[j]
    c=SECTIONS[j+1]
    d=SECTIONS[min(j+2,len(SECTIONS)-1)]
    s=c[0]-b[0]
    w=min(1.,max(0.,(v-b[0])/s))
    f=w*w*(3.-2.*w)
    return tuple((1-f)*b[i]+f*c[i]+s*w*(1-w)*((1-w)*(c[i]-a[i])/(c[0]-a[0])-w*(d[i]-b[i])/(d[0]-b[0])) for i in range(1,5))

def gauss(u,v,a,b,x,y):
    return exp(-((u-a)/x)**2-((v-b)/y)**2)

# Projection stations traced in the profile. Monotone in each span, with
# horizontal tangents where the snub tip, upper lip and chin turn around.
MERIDIAN=[
    (414,1593),(442,1590),(458,1590),(474,1593),(489,1599.5),
    (500,1609),(511,1623),(521,1642),(527,1654.7),(530,1658.9),
    (532,1659.1),(535,1658.2),(543,1654.6),(558,1648.3),(572,1643.1),(579,1642.5),
    (585,1643.1),(588,1642.2),(594,1637.7),(599,1631.),(606,1624.9),
    (611,1622.1),(617,1618.2),(630,1614.),(641,1612.5),(646,1614.4),(652,1618.1),
    (656,1618.6),(665,1614.4),(683,1605.9),(695,1601.8),(710,1599.9),
    (720,1597.6),(725,1594.),(729,1584.)]
heights=[pair[0] for pair in MERIDIAN]
@lru_cache(4096)
def profile_depth(v):
    j=min(len(heights)-2,max(0,bisect_right(heights,v)-1))
    def slope(index):
        a,b=MERIDIAN[index]
        x,y=MERIDIAN[index+1]
        return (y-b)/(x-a)
    def tangent(i):
        if not i or i==len(heights)-1:return slope(max(i-1,0))
        l,r=slope(i-1),slope(i)
        return 2*l*r/(l+r) if l*r>0 else 0.
    a,b=MERIDIAN[j]
    c,d=MERIDIAN[j+1]
    t=min(1.,max(0.,(v-a)/(c-a)))
    return b+(d-b)*t*t*(3-2*t)+(c-a)*t*(1-t)*((1-t)*tangent(j)-t*tangent(j+1))

def relief(u,v):
    # Blend the small nasal plane into the philtrum and muzzle. The
    # commissures stay just behind the lips, also at three-quarter angles.
    crest=(profile_depth(v)-section(v)[1])*smooth(414,448,v)
    lip=smooth(540,587,v)
    taper=(1.-lip)*(.77*exp(-(u/46.8)**2)+.23*exp(-(u/25.4)**2))
    taper+=lip*exp(-(u/(49.+14.*smooth(631,676,v)))**2)
    # Carry the nasal wings into the maxilla. The sagittal meridian is
    # unchanged, but a broader underlying plane supports the small tip.
    wing=smooth(463.,524.,v)*smooth(597.,539.,v)
    taper+=wing*(.79*exp(-(u/78.)**2)+.21*exp(-(u/41.)**2)-taper)
    socket=-12.4*gauss(u,v,106,461,71,42)*smooth(0,54,u)
    roll=3.7*gauss(u,v,136,532,78,63)+2.7*gauss(u,v,121,365,95,33)
    mouth=-36.4*gauss(u,v,66,605,61,38)*smooth(3.,68,u)
    return socket+roll+crest*taper+mouth

def depth_at(u,v):
    w,front,side,_=section(v)
    c=sqrt(max(0.,1.-(u/w)**2))
    # Rotate the tear ducts towards the nose without bulging the eyes.
    power=1.043-.36*exp(-((v-459.)/77.)**2)
    q=((1.-c+.003)**power-.003**power)/(1.003**power-.003**power)
    # A fuller zygomatic arch and the underside of the mandible.
    # Do not extend the sagittal crest or move the outer silhouette in profile.
    roundness=smooth(433,553,v)*smooth(729,669,v)
    bowl=(1.-c)*(1.-.62*c*c)
    q+=(bowl-q)*roundness
    fullness=gauss(abs(u),v,132,565,71,68)*smooth(0.,96.,abs(u))
    cheek=front-(front-side)*q+(relief(abs(u),v)+6.7*fullness)*smooth(0,.33,c)
    # One continuous corneal section through the whole lid opening. Keep
    # the iris upright on the temporal plane while the cheek curves below it.
    radius=hypot((abs(u)-105.)/59.,(v-460.)/(54. if v<460. else 49.))
    patch=(1.-smooth(.41,1.91,radius))*smooth(0.,61.,abs(u))*smooth(.0,.36,c)
    orbit=1551.8-.00289*u*u+.017*(v-464.)-7.1*smooth(125.,176.,abs(u))
    return cheek+(orbit-cheek)*patch

def on_skin(u,v,h=0):
    return headpoint(depth_at(u,v)+h,u,v)

def flesh(u,v,x):
    # Continuous colour on the entire head, including behind the ears and
    # underneath the chin. No seam at the last sample of the facial plane.
    front=smooth(1374,1512,x)
    bangs=1-smooth(318,422,v)
    temple=smooth(139,235,u)*(1-smooth(370,561,v))
    rear=1-smooth(1314,1521,x)
    jaw=smooth(637,755,v)*(1-smooth(1475,1600,x))
    c=blend(paint('FFD3B3'),paint('FEAA89'),.81*bangs+.39*temple+.77*rear+.66*jaw)
    c=blend(c,paint('FA997B'),.44*front*(1-smooth(346,373,v+23*cos(u/78))))
    c=blend(c,paint('FF916C'),front*.55*gauss(u,v,130,518,66,34))
    c=blend(c,paint('FFB694'),front*.54*gauss(u,v,8,540,28,26))
    c=blend(c,paint('EC8B67'),front*.71*gauss(u,v,126,417,77,31))
    c=blend(c,paint('FFA184'),front*.2*gauss(u,v,3,548,8,14))
    return blend(c,paint('FFF1DB'),front*.16*gauss(u,v,45,640,131,79))

def sculpt_face(po):
    face=paint_surface('Silk skin · apricot cel','FFD1B3',.22,.68)
    rows,colors=[],[]
    # The face and cranial shell form one continuously sampled surface.
    # Tighter rings around the nose keep the silhouette smooth at grazing angles.
    for v in [*range(107,330,3),*range(330,426,2),*range(426,590),*range(590,704),*range(704,730)]:
        w,front,side,back=section(v)
        row=[]
        for i in range(432):
            # concentrate edge loops over the eyes and nasal plane
            a=pi/2+pi*(i-332)/100
            if i<332:
                a=pi*i/332-pi/2
                a-=.092*sin(2*a)
            u=w*sin(a)
            x=depth_at(u,v) if i<332 else side+(side-back)*cos(a)
            row.append(headpoint(x,u,v))
            colors.append(flesh(abs(u),v,x))
        rows.append(row)
    colors.extend((colors[0],colors[-1]))
    ob=painted(shell('Malar plane · philtrum · jaw',rows,face,po,caps='fan',flip=True),colors)
    # Closing the smile brings the mandible up and slightly forward. Fade
    # out above the lip and at the ears. The skull and sockets stay still.
    rest=data_array(ob.data.vertices,'co',3,np.float32)
    def ease(q):
        q=np.clip(q,0,1)
        return q*q*(3-2*q)
    hinge=ease((HEIGHT-rest[:,2]/UNIT-612.)/81.)*ease((rest[:,0]/UNIT+16.)/182.)
    rest[:,2]+=hinge*(12.5*UNIT)
    rest[:,0]+=hinge*(3.16*UNIT)
    posed(ob,'jaw',rest)

def animate(ob,tag):
    ob['rig']=tag
    return ob

def posed(ob,tag,end):
    import numpy as np
    assert len(ob.data.vertices)==len(end),ob.name
    ob.shape_key_add(name='Basis',from_mix=False)
    key=ob.shape_key_add(name='Blink' if tag in ('iris','lid','lower','crease') else 'Soft smile',from_mix=False)
    key.value=0.
    key.data.foreach_set('co',np.asarray(end,dtype=np.float32).reshape(-1))
    return animate(ob,tag)

def panel(label,ma,po,n,m,vertex,reverse=False,rig=None,edge=None):
    pos,shape,colors,ff=[],[],[],[]
    for j in range(m+1):
        for i in range(n+1):
            p,q,c=vertex(i/n,j/m)
            pos.append(p)
            if q is not None:shape.append(q)
            if c is not None:colors.append(c)
            if i<n and j<m:
                a=j*(n+1)+i
                f=(a,a+1,a+n+2,a+n+1)
                ff.append(f[::-1] if reverse else f)
    ob=geom(label,pos,ff,ma,po)
    if colors:
        transition=[edge(i/n,j/m) for j in range(m+1) for i in range(n+1)] if edge else None
        painted(ob,colors,transition)
    if rig:posed(ob,rig,shape)
    return ob

def nose_wings(po):
    ma=paint_surface('Ink · cinnamon','A93E1E',.19)
    def stroke(f,t):
        v=531.7+18.44*f
        w=(.483+1.12*sin(f*pi)**1.4)*sin(pi*(.014+.971*f))**.73
        return on_skin(-2.28+(2*t-1)*w+2.6*f,v,.57),None,blend(paint('EEA47E'),paint('AF553A'),smooth(.7,.91,t)*.66)
    panel('Nose · brush',ma,po,28,6,stroke)
    def gloss(f,t):
        v=521.+12.5*f
        return on_skin(4.2+3.7*f+(t-.5)*6.4*sin(pi*(.01+.98*f))**.64,v,.72),None,paint('FFE4C8')
    panel('Nose · white',ma,po,18,4,gloss)

EYE_X=109.6
EYE_RAD=54.3
def eye_rim(w):
    k=max(.0001,1.-w*w)
    line=471.2+4.1*w
    return line-44.1*k**.884*(1.+.169*w),line+26.18*k**.57-1.1*w*k,line+18.1*k**.842

def eye_pos(s,w,t,closed=False):
    u=s*(EYE_X+EYE_RAD*w)
    top,bottom,meeting=eye_rim(w)
    k=max(0,1-w*w)
    v=meeting+.21*(t-.5) if closed else top+(bottom-top)*t
    lift=1.36+k*(2.89 if closed else 4.67+.74*(1.-(2*t-1)**2))
    return on_skin(u,v,lift)

def blade_rows(path,widths,ref,sides):
    axis=ref
    rows=[]
    for j,(p,r) in enumerate(zip(path,widths,strict=True)):
        d=(path[min(len(path)-1,j+1)]-path[max(0,j-1)]).normalized()
        axis=(axis-d*d.dot(axis)).normalized()
        b=d.cross(axis)
        rows.append([p+r*UNIT*(axis*cos(t)+b*sin(t)) for t in angles(sides)])
    return rows

def microfibres(label,curves,ma,parent,rig,ref,sides):
    vv,shape,ff,colors=[],[],[],[]
    for path,rest,widths,hue in curves:
        start=len(vv)
        for j,row in enumerate(blade_rows(path,widths,ref,sides)):
            a=start+j*sides
            vv.extend(row)
            color=blend(hue,paint('A75C3B'),.17*(j/(len(path)-1))**3)
            colors.extend([color]*sides)
            if j:
                for k in range(sides):
                    z=(k+1)%sides
                    ff.append((a+k-sides,a+z-sides,a+z,a+k))
        ff.append(tuple(reversed(range(start,start+sides))))
        ff.append(tuple(range(len(vv)-sides,len(vv))))
        if rest:
            for row in blade_rows(rest,widths,ref,sides):shape.extend(row)
    ob=painted(geom(label,vv,ff,ma,parent),colors)
    if shape:posed(ob,rig,shape)
    else:animate(ob,rig)

def brows(s,po,ma):
    def shape(f,q):
        k=max(.0001,sin(pi*(.006+.988*f)))
        u=s*(43.5+133.5*f)
        v=376.7-17.3*sin(pi*f)**.821+12.33*f+(q-.5)*10.37*k**.876*(1.346-.818*f)
        pigment=blend(paint('77210B'),paint('CE571A'),(.762+.184*sin(f*8.4+q*23.))*sin(q*pi)**.78)
        return on_skin(u,v,5.9),None,pigment
    animate(panel('Cinnamon brow',ma,po,96,8,shape,s<0),'brow')

def lashes(s,po,ma,upper):
    # A calligraphic fan of curved individual blades, with a thinner parallel
    # fringe. Each tip follows the lid through the entire blink.
    rng=random.Random(683+int(upper)*221+s)
    groups=([(.925,39,1.6,5.54),(.87,36,14,4.86),(.804,27,18,4.11),
             (.69,22,23,3.46),(.586,15.5,21,2.44),(.463,11.2,21.4,2.3),
             (.32,10.2,20.6,1.79),(.132,7,16.4,1.47),(-.033,2.5,11.8,1.19),(-.226,2,8,.87)] if upper else
            [(.787,7.9,-5.4,1.42),(.62,6.8,-5.9,1.59),(.41,5.8,-6.7,1.52),
             (.196,3.76,-5.4,1.43),(-.011,2.35,-4.76,1.04),(-.233,.65,-3.5,.76)])
    curves=[]
    for j,(w,fan,height,width) in enumerate(groups):
        k=1-w*w
        def blade(f,q):
            def point(closed):
                start=eye_pos(s,w,0 if upper else 1,closed)
                v=HEIGHT-start.z/UNIT
                dx=start.x/UNIT+DEPTH-depth_at(start.y/UNIT,v)
                end=(-height if not closed else (-height*.41+16. if upper else -height))
                edge=width*(q-.5)*2.*(.993-.989*f)**1.15
                dy=fan*f+(edge*.91 if upper and j>2 else 0.)
                u=s*(EYE_X+w*EYE_RAD+dy)
                y=v+end*f+4.76*f*(1-f)*(4 if upper else -2)
                if upper:y-=2.92+5.76*k
                y+=edge*(1. if not upper or j<=2 else .41)
                return on_skin(u,y,dx+2.6+f*(9.6 if upper else 3.1)+1.74*sin(pi*f))
            c=blend(paint('2A0B0C'),paint('7D240C') if upper else paint('B34927'),.1+.66*f)
            return point(False),point(True),c
        panel('Lash stroke',ma,po,33,5,blade,s<0,'lid' if upper else 'lower')
    # Pairs and triplets fan out from small shared stems. Leave the tear
    # duct and inner half clean. The lower lashes are short, broken accents.
    bundles=19 if upper else 10
    for j in range(bundles*(3 if upper else 2)):
        family=j//(3 if upper else 2)
        branch=j%(3 if upper else 2)
        f=(family+.345+.174*branch+rng.uniform(-.082,.082))/bundles
        w=-.49+1.453*f**.749 if upper else -.31+1.19*f**.881
        x=(4.+9.76*f)*rng.uniform(.54,.98) if upper else (2.7+4.58*f)*rng.uniform(.52,1.)
        k=1-w*w
        phi=.889*f+.124*branch-.018+rng.uniform(-.051,.064)
        if upper:phi+=f**3*.658
        r0=rng.uniform(.279,.502) if upper else rng.uniform(.223,.413)
        paths=[]
        for closed in (False,True):
            root=eye_pos(s,w,0 if upper else 1,closed)
            offset=(2.16+2.86*k) if upper else -.054
            path=[]
            for a in range(17):
                t=a/16
                q=(.087*t+.94*t*t-.426*t*phi) if upper else -.842*t*t
                if closed and upper:q=.4*q-.53*t
                path.append(root+UNIT*V((1.86+x*(.66*t+.13*sin(pi*t)),phi*x*s*(.714*t+.286*t*t),offset+x*q)))
            paths.append(path)
        pigment=blend(paint('39110C' if upper else 'AE3715'),paint('8C2C14'),rng.random()*.61)
        curves.append((paths[0],paths[1],[.045+r0*(1.-i/16)**.68 for i in range(17)],pigment))
    microfibres('Fanned silk',curves,ma,po,'lid' if upper else 'lower',Y,7)

def catchlight(x,y,ox,oy,rx,ry):
    return smooth(1.13,.84,hypot((x-ox)/rx,(y-oy)/ry))

def sunburst(x,y,q,w):
    # The GLBs and the Blender portrait carry the painted iris even without
    # the web player's moving highlights, pupil tracking and view correction.
    d=hypot(x,y)
    paper=blend(paint('FFFAF2'),paint('FACAB2'),.87*w**4)
    paper=blend(paper,paint('BC999C'),1-smooth(.11,.237,q-.062*w))
    if d>1.034:return paper
    a=atan2(y,x)
    ray=sin(29*a+1.8*d+2.18*sin(12*a))+.732*cos(48*a-3.4*d)+.46*sin(67*a+2*d)
    iris=blend(paint('3C150A'),paint('86361C'),smooth(-.76,-.24,y))
    iris=blend(iris,paint('CE5406'),smooth(-.079,.037,y+.041*cos(9*a+2.4*d)))
    iris=blend(iris,paint('FF960C'),smooth(.082,.589,y))
    iris*=1.+.182*ray*smooth(.27,.669,d)
    gold=hypot((x+.012)*.92,(y-.525)*1.36)+.027*ray
    iris=blend(iris,paint('FFBD03'),.89*smooth(.53,.473,gold))
    iris=blend(iris,paint('FFE938'),.925*gauss(x,y,.004,.584,.33,.251))
    iris=blend(iris,paint('FFCA1E'),.55*smooth(.079,.022,abs(d-.568-.052*ray)))
    rim=blend(paint('3E1308'),paint('A1410F'),smooth(-.31,.6,y))
    iris=blend(iris,rim,smooth(.817,.973,d))
    pupil=hypot(x-.007,(y-.011)*.936)
    iris=blend(iris,paint('FF861E'),smooth(.309,.284,pupil))
    iris=blend(iris,blend(paint('350F05'),paint('A03C05'),smooth(-.041,.32,y)),smooth(.279,.244,pupil))
    iris*=.565+.435*smooth(.042,.27,q)
    iris=blend(iris,paint('FFD6AE'),.39*catchlight(x,y,-.379,-.492,.424,.201))
    iris=blend(iris,paint('FFF7DA'),.5*smooth(.074,.025,abs(hypot(x*1.063,y-.061)-.778))*smooth(.26,.53,y))
    gleam=(catchlight(x,y,.089,-.529,.17,.166)+catchlight(x,y,-.248,-.409,.11,.108)+
           catchlight(x,y,.538,-.202,.044,.065)+catchlight(x,y,-.034,-.042,.027,.042)+
           catchlight(x,y,.73,.34,.127,.039)+catchlight(x,y,-.727,.336,.12,.035))
    for px,py,r in ((.014,.552,.2),(-.334,-.469,.116),(.495,.414,.124)):
        gleam+=smooth(1.15,.887,sqrt(abs(x-px)/r)+sqrt(abs(y-py)/r))
    iris=blend(iris,paint('FFFDF5'),gleam)
    return blend(iris,paper,smooth(.982,1.007,d))

def eyelids(s,po,lens,edges,fibres):
    def globe(t,q):
        w=2*t-1
        p=eye_pos(s,w,q)
        v=HEIGHT-p.z/UNIT
        x=(p.y/UNIT-s*100.65+6.44)/30.67
        y=(v-465.7)/34.17
        return p,eye_pos(s,w,q,True),sunburst(x,y,q,w)
    panel('Amber cornea',lens,po,178,89,globe,s>0,'iris')
    for up in (True,False):
        def line(t,q):
            w=2*t-1
            k=max(0.,1.-w*w)
            def point(closed):
                p=eye_pos(s,w,0 if up else 1,closed)
                u=p.y/UNIT
                v=HEIGHT-p.z/UNIT
                a=p.x/UNIT+DEPTH-depth_at(u,v)
                span=(1.38+11.05*k**.705*(1.+.88*w)+10.74*t**5) if up else (.25+1.47*k+.66*t)
                if closed:span*=.58 if up else .67
                v+=(-1. if up else 1.)*(q*span-.672)
                return on_skin(u,v,a+1.43+.91*sin(pi*q))
            if up:
                c=blend(paint('230706'),paint('8D3817'),.19*t**4+.57*(1.-t)**3+.29*q+.16*sin(q*11.+t*12.)**2)
            else:
                c=blend(paint('8B250F'),paint('F59162'),q*.56+.14-.4*(1.-smooth(.0,.3,t)))
            return point(False),point(True),c
        panel('Ink lash line',edges,po,174,8,line,s<0 if up else s>0,'lid' if up else 'lower')
        lashes(s,po,fibres,up)
    def canthus(f,q):
        w=.639+.607*f
        def point(closed):
            a=eye_pos(s,min(.999,w),0,closed)
            b=eye_pos(s,min(.999,w),1,closed)
            x=s*(EYE_X+EYE_RAD*w)
            z=HEIGHT-a.z/UNIT
            top=z-(10.7 if not closed else 5.3)+min(.0,1-w)*13.
            bot=HEIGHT-b.z/UNIT
            height=top+(bot-top)*(.061+.876*smooth(.009,.886,f))
            v=height+(.5-q)*(.28+15.81*sin(pi*(.161+.838*f))**1.35)*(1.-.92*f**4)
            return on_skin(x,v,3.+14.2*(1-f)**1.67)
        return point(False),point(True),blend(paint('260707'),paint('8F2309'),q*.315+f*.497)
    panel('Outer lash point',edges,po,62,9,canthus,s<0,'lid')
    def fold(f,q):
        w=-.884+1.712*f
        k=sin(pi*(.002+.996*f))**.71
        x=s*(EYE_X+w*EYE_RAD)
        v,_,closed=eye_rim(w)
        amount=(9.55+9.96*k)+(q-.5)*2.43*k
        c=blend(paint('A23212'),paint('FFBF94'),.155+.483*(1.-k)+q*.085)
        return on_skin(x,v-amount,1.6),on_skin(x,closed-amount*1.7,1.7),c
    panel('Thin lid fold',edges,po,76,5,fold,s<0,'crease')
    brows(s,po,fibres)

def soft_smile(po):
    cavity=paint_surface('Inner smile','B93725',.182)
    line=paint_surface('Peach stroke','711A0D',.125)
    def locate(w,t,closed):
        k=max(.0001,1.-w*w)
        u=(56.79 if closed else 53.56)*w
        v=599.07-.52*w+2.61*w*w
        if closed:
            v+=10.1*k+(.43+.69*k)*t-2.85*w**6
        else:
            v+=-9.17*k**.825+t*(.73+25.13*k+24.66*k**.719)-2.46*w**6
        return on_skin(u,v,1.71+.35*k+.93*sin(pi*t)-.34*t)
    def aperture(f,q):
        w=2.*f-1.
        arc=q+.047*w*w
        color=blend(paint('721C0C'),paint('DB4228'),.263+.71*gauss(w,q,0,.42,.91,.63))
        tongue=(q-.312-.404*w*w)
        color=blend(color,paint('FF8070'),smooth(-.018,.018,tongue))
        color=blend(color,paint('FFA182'),.528*gauss(w,q,.11,.836,.57,.34))
        tooth=smooth(.226,.186,arc)*(1.-smooth(.794,.902,abs(w)))
        color=blend(color,blend(paint('F7C2AC'),paint('FFFDF8'),.454+.631*q+.21*(1.-w*w)),tooth)
        return locate(w,q,False),locate(w,q,True),color
    panel('Smile · opening',cavity,po,138,55,aperture,True,'smile')
    for upper in (True,False):
        def contour(f,q):
            w=2*f-1
            c=blend(paint('622116'),paint('C14823'),.55*(1.-w*w)+(0 if upper else .36))
            thickness=(1.524 if upper else 1.065)+1.945*w**8
            def point(shut):
                a=locate(w,0. if upper else 1.,shut)
                return a+X*UNIT*.47+Z*(UNIT*thickness*(q-.5))
            return point(False),point(True),c
        panel('Smile · ink',line,po,119,4,contour,False,'bowLip' if upper else 'lipGlow')

def jewel_drop(s,po):
    # Round warm ear rim and a single hanging amber drop in a fine gold cage.
    p=V((-.0031,s*.1038,-.0430))
    ear=paint_surface('Ear · apricot','F9B68C',.145)
    rows,cols=[],[]
    for j in range(41):
        a=pi*(.004+.992*j/40)
        row=[]
        for t in angles(60):
            dx=cos(t)*sin(a)
            dy=sin(t)*sin(a)
            z=cos(a)
            curve=.318*exp(-((dy-.246)/.417)**2-((z-.096)/.64)**2)*max(0.,dx)
            bowl=exp(-((dx+.039)/.51)**2-((z-.059)/.512)**2)*max(0.,dy)
            row.append(p+V(((.027+.005*z)*dx-.012*z-curve*.028,
                            s*(.023*dy+.01*z+.004*dx-.007*bowl-.0137*max(0.,-z)**1.48),z*.035-.002*dx)))
            cols.append(blend(paint('FFCAA4'),paint('BB3F23'),curve*2.68+.094+.619*bowl))
        rows.append(row)
    painted(shell('Ear shell',rows,ear,po,caps=True,flip=s>0),cols)
    ridge=paint_surface('Ear · warm fold','E29265',.133)
    points=[(.011,.006,-.014),(.011,.014,-.004),(.012,.019,.011),(.011,.015,.019),(.011,.01,.018)]
    path=[p+V((x,y*s,z)) for x,y,z in points]
    tube('Auricle',path,[.0016,.0023,.0024,.0021,.00051],skin,po,11,steps=6)
    microfibres('Ear crease',[(path,None,[.37,.69,.78,.44,.094],paint('A53818'))],ridge,po,'head',X,9)
    # A helix that turns in at the top, a much softer antihelix and
    # one shadow stroke inside the bowl, all visible in true profile.
    for title,radius,nodes,material in [
        ('Helix',.00317,[(16,18,7),(12,23,16),(4,25,24),(-13,24,25),
                   (-23,20,15),(-21,16,2),(-11,11,-13),(-5,10,-21)],skin),
        ('Scapha',.00131,[(14,20,8),(8,22,14),(-1,23,19),(-13,23,17),
                   (-18,21,11),(-16,19,3),(-12,16,-7)],ridge),
        ('Antihelix',.00221,[(-12,17,-6),(-10,20,2),(-5,22,11),
                   (-1,22,13),(7,23,10),(8,22,4)],skin),
        ('Crus',.00194,[(-7,21,7),(-9,23,14),(-12,23,19)],skin),
        ('Tragus',.0031,[(16,19,5),(11,20,-2),(14,17,-9)],skin)]:
        pts=[p+.001*V((x,y*s,z)) for x,y,z in nodes]
        thickness=[radius*(.086+.94*sin(pi*k/(len(nodes)-1))**.631) for k in range(len(nodes))]
        if material==ridge:
            pts=[V(h) for h in interp(pts,7)]
            microfibres(title,[(pts,None,[.088+1.697*sin(pi*k/(len(pts)-1))**.61 for k in range(len(pts))],paint('B04C26'))],material,po,'head',Y,9)
        else:
            tube(title,pts,thickness,material,po,13,steps=8)
    pin=p+V((.0035,-s*.0094,-.0352))
    n=V((.818,.586*s,0.)).normalized()
    across=Z.cross(n).normalized()
    ball('Stud · gilt',pin,.00417,brass,po,32)
    ball('Stud · gold',pin+.002*n,.00354,gold,po,28)
    ball('Stud · gleam',pin+.0051*n+Z*.0014,.00122,star,po,16)
    down=V((.017,.012*s,-.999)).normalized()
    joint=pin+.0086*down
    ring('Fine gold jump ring',joint,.00355,.00086,brass,po,axis=n,seg=32,k=9)
    tip=pin+.0105*down
    animate(tube('Drop stem',[pin+.002*down,joint,tip+.003*down],.00126,brass,po,12),'drop')
    rows=[]
    for j,(h,r) in enumerate([(0,.0009),(.009,.0039),(.017,.0075),(.025,.0116),(.029,.0115),(.034,.0076),(.037,.00054)]):
        rows.append([tip+.582*h*down+.667*r*(cos(t+j*.148)*across+.79*sin(t+j*.148)*n) for t in angles(24)])
    gem=mat('Sun drop '+str(s),'FFAF08',.16,.39,e=.075,coat=.81)
    animate(shell('Topaz drop',rows,gem,po,caps=True,flip=True,smooth=False),'drop')
    outline=[tip+down*(.582*d)+across*(.688*r) for d,r in
             [(0,0),(.011,.0054),(.025,.0114),(.032,.00967),(.037,0),(.032,-.00967),(.025,-.0114),(.011,-.0054),(0,0)]]
    animate(tube('Gold bezel',outline,.00081,brass,po,8,steps=6),'drop')
    animate(ball('Pearl spark',tip+down*.0156+n*.0053+across*.0021,(.00176,.00185,.00231),star,po,20),'drop')

def build_face():
    group(FACE)
    po=head_root()
    sculpt_face(po)
    nose_wings(po)
    lens=paint_surface('Amber iris · sunburst','EC8914',.365,.54)
    edges=paint_surface('Lid ink · umber','501F19',.198)
    fibres=paint_surface('Micro hair · sable','431708',.12)
    for sign in (-1,1):
        eyelids(sign,po,lens,edges,fibres)
        jewel_drop(sign,po)
    soft_smile(po)
