hand_skin=paint_surface('Apricot porcelain · hands','FFD1AF',.053,.64)
nail_glaze=paint_surface('Rose opal · nails','F7B9A4',.021,.33)

def fabric_patch(name,fn,nu,nv,material,reverse=False):
    verts=[fn(i/nu,j/nv) for j in range(nv+1) for i in range(nu+1)]
    faces=[]
    for j in range(nv):
        for i in range(nu):
            k=j*(nu+1)+i
            face=(k,k+1,k+nu+2,k+nu+1)
            faces.append(face[::-1] if reverse else face)
    return geom(name,verts,faces,material)

def nail_plate(rows,center,width,start,end):
    # The distal phalanx has regular quad rings. Its subdivision limit is a bicubic spline.
    def weights(x):
        t=x-int(x)
        return ((1-t)**3/6,(4-6*t*t+3*t**3)/6,(1+3*t+3*t*t-3*t**3)/6,t**3/6)
    def surface(a,b):
        points=rows[int(a)-1:int(a)+3]
        columns=[sum((p*w for p,w in zip(col,weights(a))),O) for col in zip(*points)]
        return sum((columns[(int(b)+j-1)%len(columns)]*w for j,w in enumerate(weights(b))),O)
    colors=[]
    def nail(u,v):
        q=2*v-1
        a=start+(end-start)*(.11*q*q+u*(1-.18*q*q))
        b=center+width*q*(.86+.14*sin(pi*u))
        p=surface(a,b)
        normal=(surface(a,b+.008)-p).cross(surface(a+.008,b)-p).normalized()
        blush=blend(paint('EB937F'),paint('FFC2AE'),.45+.52*(1-q*q))
        colors.append(blend(blush,paint('FFE5CC'),smooth(.76,.94,u+.065*q*q)))
        relief=.00011+.0003*sin(.85*pi*u)*(1-q*q)+.00013*smooth(.76,.96,u)
        return p+normal*relief
    thick(painted(fabric_patch('Natural nail',nail,15,12,nail_glaze,True),colors),.00048)

def arm_and_hand(s):
    shoulder,elbow,wrist=arm(s)
    g=grip(s)
    def grip_shape(p):
        d=p-g
        return g+sweep(s)@V((d.x*1.048,d.y*.976,d.z*1.089))
    verts=[]
    faces=[]
    colors=[]
    def vert(p,warmth=0):
        colors.append(blend(paint('FFD1AF'),paint('E47162'),warmth))
        verts.append(p)
        return len(verts)-1
    def join(a,b,skip=()):
        for j in range(len(a)):
            if j not in skip:
                k=(j+1)%len(a)
                faces.append((a[j],a[k],b[k],b[j]))
    # The palm perimeter matches the common webs of four eight-sided knuckles.
    bd=[(i,0) for i in range(8)]+[(8,0),(8,1)]+[(i,2) for i in range(8,0,-1)]+[(0,2),(0,1)]
    def loop(p,u,v,warmth=0):
        return [vert(p+cos(t)*u+sin(t)*v,warmth) for t in [atan2(k-1,(i-4)/4) for i,k in bd]]
    points=[(shoulder,.042),(shoulder.lerp(elbow,.47),.037),(shoulder.lerp(elbow,.76),.0315),
            (shoulder.lerp(elbow,.91),.0283),(elbow,.0278),(elbow.lerp(wrist,.12),.0284),
            (elbow.lerp(wrist,.28),.0296),(elbow.lerp(wrist,.51),.0262),
            (elbow.lerp(wrist,.74),.0211),(elbow.lerp(wrist,.91),.0188),(wrist,.0194)]
    last=None
    for i,(p,r) in enumerate(points):
        tangent=(points[min(i+1,len(points)-1)][0]-points[max(i-1,0)][0]).normalized()
        n=tangent.cross(Y).normalized()
        border=loop(p,r*n.cross(tangent),r*n*1.03,.13*exp(-((i-4)/1.19)**2))
        if last:join(last,border)
        else: faces.append(border[::-1])
        last=border
    knuckle_start=len(verts)
    a=loop(g+V((-.039,0,.021)),Y*.035,Z*.022,.048)
    b=loop(g+V((-.015,0,.029)),Y*.042,Z*.018,.075)
    join(last,a)
    edges=[18,19] if s==1 else [8,9]
    join(a,b,edges)
    i,j,k=edges[0],edges[1],(edges[1]+1)%20
    prev=[a[i],a[j],a[k],b[k],b[j],b[i]]
    # Roll the thumb web from the palm edge to the underside, then bend toward the fingertips.
    thumb=[(-.031,.048,.021,.013,.09,0),(-.032,.047,.005,.013,.99,0),
           (-.029,.042,-.011,.012,1.59,.36),(-.018,.033,-.023,.011,1.58,.79),
           (-.013,.030,-.025,.010,1.57,1.13),(-.009,.028,-.026,.009,1.57,1.3),
           (-.006,.027,-.026,.007,1.57,1.44),(-.003,.026,-.026,.0038,1.57,1.54)]
    rings=[]
    for x,y,z,r,roll,bend in thumb:
        u=X*cos(bend)+Z*sin(bend)
        v=(Z*cos(bend)-X*sin(bend))*cos(roll)-s*Y*sin(roll)
        cur=[vert(g+V((x,-s*y,z))+r*(u*cos(t)+v*sin(t)),.17) for t in (pi+s*(i-1)*pi/3 for i in range(6))]
        join(prev,cur)
        rings.append([verts[j] for j in cur])
        prev=cur
    faces.append(prev)
    nail_plate([[grip_shape(p) for p in row] for row in rings],1-.20*s,.58,2.9,5.95)
    grid={}
    for i in range(9):
        for k in range(3):
            if k==1 and i%2:continue
            y=(i-4)*.0099
            ridge=.0033*(i%2)*max(k-1,0)
            grid[i,k]=vert(g+V((.006-.005*(i/4-1)**2,y,.029-.002*(y/.042)**2+(k-1)*.0108+ridge)),.10+.12*(i%2))
    join(b,[grid[p] for p in bd])
    for f in range(4):
        j=2*f
        prev=[grid[(j+x,z)] for x,z in [(0,0),(1,0),(2,0),(2,1),(2,2),(1,2),(0,2),(0,1)]]
        digit=(3-f) if s==-1 else f
        # Broad knuckles, slimmer phalanges and a flatter pad on the leather.
        length=(.93,1,.959,.785)[digit]
        gauge=(.982,1,.945,.842)[digit]
        rings=[]
        for angle,r in [(.48,.0101),(.75,.009),(.94,.0093),(1.06,.0102),(1.16,.0099),
                        (1.26,.0093),(1.48,.0085),(1.74,.0082),(1.89,.0086),(1.99,.0089),
                        (2.10,.0083),(2.23,.0076),(2.38,.0075),(2.53,.0077),(2.65,.0075),
                        (2.755,.007),(2.831,.0058),(2.89,.0031)]:
            t=angle*length
            w=X*sin(t)+Z*cos(t)
            r*=gauge
            y=(f-1.5)*(.0198-.0012*t)-s*.00155*t
            p=g+V((0,y,0))+w*(.01735+.922*max(r,.0068*gauge)+.00054*cos(2.25*angle))
            joint=exp(-((angle-1.10)/.20)**2)+.6*exp(-((angle-1.96)/.14)**2)
            warm=.045+.18*joint+.20*smooth(2.2,2.85,angle)
            cur=[]
            for q in angles(8):
                side,depth=cos(q-3*pi/4),sin(q-3*pi/4)
                contour=w*(depth*r+.0006*joint*max(0,depth))+Y*(side*r*1.02)
                cur.append(vert(p+contour,warm))
            join(prev,cur)
            rings.append([verts[k] for k in cur])
            prev=cur
        faces.append(prev)
        nail_plate([[grip_shape(p) for p in row] for row in rings],5,.82,10.7,15.89)
    verts[knuckle_start:]=[grip_shape(p) for p in verts[knuckle_start:]]
    name='Right · palm and digits' if s<0 else 'Left · palm and digits'
    painted(geom(name,verts,faces,hand_skin,sub=2),colors)

def trouser_mesh(pose):
    # The two openings share one curved inner seam. Outer loops rise into the seat.
    vs=[]
    fs=[]
    def add(v):
        vs.append(v)
        return len(vs)-1
    def bridge(a,b):
        for j in range(len(a)):
            i=(j+1)%len(a)
            fs.append((a[j],a[i],b[i],b[j]))
    seam=[add(HIP+V((.103*cos(t),0,-.025-.064*sin(t)))) for t in (pi*i/8 for i in range(9))]
    sides={}
    for s in (-1,1):
        h,k,a=pose[s]
        outer=[add(HIP+V((.118*cos(t),s*.161*sin(t),.009-.025*abs(cos(t))))) for t in (pi*i/16 for i in range(1,16))]
        sides[s]=outer
        # +X at start, then toward -Y. Clockwise around the downward axis.
        prev=[seam[0]]+(outer if s<0 else seam[1:-1])+[seam[-1]]+(seam[1:-1][::-1] if s<0 else outer[::-1])
        thigh=(k-h).normalized()
        calf=(a-k).normalized()
        # At a deep bend the inner arc must shorten before the two tubes fold into each other.
        crease0=k-.093*thigh-.051*thigh.cross(Y).normalized()
        crease1=k+.093*calf-.046*calf.cross(Y).normalized()
        compression=smooth(.35,-.2,thigh.dot(calf))
        # Span the tucked hip in one pass, with the thigh rings offset to clear the shared seam.
        for p,tan,r,w,fold in [
          (h.lerp(k,.30),thigh,.087,.086,None),(h.lerp(k,.48),thigh,.075,.078,None),
          (h.lerp(k,.64),thigh,.063,.067,None),(k-.093*thigh,thigh,.054,.057,None),
          (k-.044*thigh,thigh.lerp(calf,.105),.051,.054,.24),
          (k-.016*thigh,thigh.lerp(calf,.31),.050,.055,.42),
          (k+(calf-thigh)*.003,thigh+calf,.049,.054,.52),
          (k+.018*calf,thigh.lerp(calf,.69),.047,.052,.63),
          (k+.049*calf,thigh.lerp(calf,.925),.047,.049,.81),
          (k+.093*calf,calf,.048,.052,None),(k+.142*calf,calf,.051,.054,None),
          (k+.198*calf,calf,.047,.051,None),(k+.26*calf,calf,.038,.041,None),
          (k+.312*calf,calf,.031,.033,None),(a-.028*calf,calf,.028,.029,None),
          (a,calf,.029,.03,None)]:
            # The shin opens out at the boot. Keep a single smooth inner
            # contour as the knee bends from top to bottom dead centre.
            taper=.879+.102*smooth(.21,.068,(a-p).length)
            r*=taper
            w*=taper
            u=tan.cross(Y).normalized()
            v=tan.normalized().cross(u)
            inner=-w*u
            if fold is not None:
                inner=inner.lerp(crease0.lerp(crease1,fold)-p,compression)
            cur=[]
            for t in angles(24):
                c,q=cos(t+s*pi/3),sin(t+s*pi/3)
                cur.append(add(p+v*r*q+(u*w if c>0 else inner)*abs(c)))
            bridge(prev,cur)
            prev=cur
        fs.append(prev)
    prev=[seam[0]]+sides[1]+[seam[-1]]+sides[-1][::-1]
    for z,x,r,w in [(1.01,-.23,.121,.154),(1.053,-.205,.099,.12),(1.09,-.174,.075,.09)]:
        cur=[add(FIT@V((x+r*cos(t),w*sin(t),z))) for t in angles(32)]
        bridge(prev,cur)
        prev=cur
    fs.append(prev)
    return vs,fs

def trousers():
    vs,fs=trouser_mesh({s:leg(s) for s in (-1,1)})
    geom('Cycling tights · seat to ankles',vs,fs,tights,sub=2)['rig']='legs'

def boot(s):
    global root
    h,k,a=leg(s)
    root=anchor("Instep alignment",pedal(s),(0,pitch(s),0))
    root['rig']=pedal_rig(s)
    origin=.012*Z-.086*X
    dr=M.Rotation(-pitch(s),3,'Y')@(k-a)
    dr/=dr.z
    def foot(t,b=.0):
        c,q=cos(t),sin(t)
        x=.047+.119*c
        radius=.052*(1+.14*c-.12*exp(-((c+.34)/.34)**2))
        rise=.010*max(0,(c-.48)/.52)**2+.012*max(0,(-.1-c)/.9)+.007*exp(-((c+.55)/.24)**2)
        return V((x+b*c,radius*q-.004*s*max(0,c)+b*q,rise))
    rows=[[origin+foot(t,extra)+Z*z for t in angles(48)] for extra,z in [(-.002,0),(.001,.0015),(.0027,.006),(.0027,.014),(.001,.019),(-.002,.02)]]
    shell('Stacked sole',rows,sole,caps=True,sub=1)
    tube('Welt',[origin+foot(t,.001)+Z*.017 for t in angles(48)],.0022,ochre,sides=8,loop=True)
    heel=[foot(1.735+(tau-3.47)*i/30,-.0012) for i in range(31)]
    rows=[[origin+V((p.x,p.y,base+p.z*f)) for p in heel] for base,f in [(-.007,0),(-.006,0),(.003,1),(.005,1)]]
    shell('Cuban heel',rows,sole,caps=True,sub=1)
    def upper(t,z,extra=0):
        f=foot(t)
        d=max(0,min(1,(z-.027)/.082))
        d=d*d*(3-2*d)
        cuff=V((.05*cos(t),.043*sin(t),0))+(dr-Z)*max(0,z-.08)
        p=V((.043+(f.x-.043)*(1-.11*d),f.y*(1-.075*d),f.z*(1-d)))
        return origin+Z*z+p.lerp(cuff,d)+V((cos(t),sin(t),0))*extra
    levels=[(.018,-.003),(.021,0),(.026,0),(.037,.0005),(.048,.0008),(.058,.0002),(.067,0),(.077,0),
            (.09,.0005),(.101,0),(.112,.0008),(.126,-.001),(.139,.0005),(.153,.003),(.162,.005),(.171,.006),
            (.175,.006),(.175,-.001),(.169,-.002),(.145,-.003)]
    shell('Ivory boot · shaped ankle',[[upper(t,z,o) for t in angles(48)] for z,o in levels],cream,caps=True,sub=1)
    for z,o in [(.17,.0065),(.158,.0052),(.031,.001)]:
        tube('Boot piping',[upper(t,z,o) for t in angles(48)],.00145,sidewall,sides=7,loop=True)
    for q in (-1,1):
        tube('Sewn quarters',[upper(q*t,z,o) for z,t,o in [(.024,1.56,.001),(.051,1.49,.002),(.076,1.34,.002),
            (.093,.87,.002),(.111,.78,.002),(.145,.74,.003),(.159,.73,.005)]],.00142,sidewall,sides=7,steps=3)
        tube('Eye stay',[upper(q*.64,z,o+.001) for z,o in levels[6:16]],.0012,ochre,sides=7,steps=3)
    tube('Cap toe seam',[upper(t,.047+.021*max(0,cos(t))**1.7,.0018) for t in (-1.52+3.04*i/40 for i in range(41))],.00125,sidewall,sides=6)
    # Pressed heel counters and the same sun motif as the brooch, wrapped onto the curved leather.
    def stamp(t,z):
        return upper(s*t,z,.0018+max(0,z-.135)*.17)
    counter=interp([(.79,.136),(1.18,.128),(1.36,.107),(1.64,.085),
                    (1.91,.068),(2.31,.060),(2.77,.062),(pi,.063)],6)
    for q in (-1,1):
        tube('Heel counter seam',[stamp(t*q,z) for t,z in counter],.00132,sidewall,sides=7)
        for j in range(1,len(counter)-2,3):
            tube('Saddle stitch',[stamp(t*q,z+.0035) for t,z in counter[j:j+3]],.00058,ochre,sides=6)
    def inlay(t,r):
        return stamp(1.99+cos(t)*r/.047,.114+sin(t)*r)
    tube('Embossed sun',[inlay(t,.013+.0038*cos(10*t)) for t in angles(80)],.00116,sidewall,loop=True,sides=7)
    tube('Sunburst center',[inlay(t,.0051) for t in angles(24)],.00117,gold,loop=True,sides=6)
    for i in angles(10):
        tube('Pressed petal',[inlay(i,r) for r in (.006,.010,.015)],[.00045,.00075,.0004],ochre,sides=6)
    zvals=[.066,.078,.091,.107,.123,.141,.156]
    for j,z in enumerate(zvals):
        for u in (-1,1):
            o=.0027+max(0,z-.133)*.18
            eye=upper(.47*u,z,o)
            normal=(upper(.47*u+.005,z)-upper(.47*u-.005,z)).cross(upper(.47*u,z+.0001)-upper(.47*u,z-.0001))
            ring('Boot eyelet',eye,.00345,.00125,brass,axis=normal,seg=14,k=6)
            if j:
                lace=[]
                for i in range(11):
                    f=i/10
                    h0=zvals[j-1]*(1-f)+z*f
                    lace.append(upper(.47*u*(2*f-1),h0,.004+max(0,h0-.133)*.18+(.0028 if u==1 else 0)))
                tube('Crossed lace',lace,.00172,leather,sides=7)
    center=upper(0,.156,.008)
    for q in (-1,1):
        path=[center,center+V((.011,q*.017,.016)),center+V((.013,q*.031,.009)),center+V((.011,q*.019,-.002)),
              center,center+V((.014,q*.018,-.017)),center+V((.008,q*.026,-.034-.006*q))]
        tube('Lace bow',path,.00165,ochre,sides=8,steps=4)
        tube('Aglet',[path[-1],path[-1]-.006*Z],.00183,brass,sides=7)
    ball('Boot knot',center,.0043,leather,res=12)
    root=P[BODY]


cotton_shade=paint_surface('Pearl lawn · gathers','FFFEFC',.065,.71)
lace_shade=paint_surface('Pearl lawn · openwork','FFFDFC',.053,.72)
binding=mat('Pearl lawn · cord','FFFDF9',.63,e=.03)
twill_shade=paint_surface('Sunset faille','EC6115',.028,.58)
satin_shade=paint_surface('Cacao velvet · ribbon','472320',.023,.57)
amber_thread=mat('Lemon gilt · braid','FFD26D',.44,.32)
stays=mat('Cacao velvet · stays','46251F',.56)
enamel=paint_surface('Cloisonne · sunray','FFC335',.045,.39)

def fabric(name,rows,material,**options):
    points=[[p for p,_ in row] for row in rows]
    colors=[c for row in rows for _,c in row]
    return painted(shell(name,points,material,sub=1,**options),colors)

def bodice_point(spec,t,relief=0):
    z,x,rx,ry,tilt=spec
    r=(.845*rx+relief)*cos(t)
    return V((x+r,(.854*ry+relief)*sin(t),z-tilt*r))

def waistcoat():
    # Cross-sections lean forward with the spine, including the lower seam over the high thigh.
    belt=[
        (1.066,-.185,.125,.147,.251),(1.070,-.183,.124,.146,.251),
        (1.091,-.174,.112,.133,.264),(1.112,-.164,.103,.124,.280),
        (1.139,-.151,.098,.118,.300),(1.163,-.140,.100,.121,.316),
        (1.187,-.128,.107,.128,.327),(1.207,-.120,.115,.136,.330),
        (1.212,-.118,.118,.139,.330)]
    def corset(t,j,r=0):return bodice_point(belt[j],t,r)
    shell('Espresso waistcoat',[[corset(t,j) for t in angles(80)] for j in range(len(belt))],stays,caps=True,sub=1)
    for j in (1,7):
        tube('Rolled satin facing',[corset(t,j,.0006) for t in angles(80)],.0031,satin,sides=8,loop=True)
        tube('Vest piping',[corset(t,j,.0031) for t in angles(80)],.00096,amber_thread,sides=7,loop=True)
    for t in (-2.55,-1.68,-.986,.78,1.68,2.55):
        path=[corset(t+.09*sin(t)*sin(pi*j/8),j,.0007) for j in range(1,8)]
        tube('Princess seam',path,.00187,satin,sides=8,steps=3)
    for t in (-.437,-.391):
        tube('Waist opening',[corset(t,j,.0007) for j in range(1,8)],.00144,satin,sides=7,steps=4)
    for s in (-1,1):
        for j in (2,4,6):
            t=-.414+s*(.369+.008*(j-4))
            p=corset(t,j,.0013)
            vertical=corset(t,j+1)-corset(t,j-1)
            n=(corset(t+.04,j)-corset(t-.04,j)).cross(vertical).normalized()
            ball('Gilt shank button',p,(.0115,.0115,.0047),gold,rot=axes(vertical,n))
            ring('Engraved button rim',p+n*.0034,.0089,.00105,brass,axis=n,seg=24,k=6)
            ball('Button boss',p+n*.0042,(.0063,.0063,.0019),amber_thread,res=24,rot=axes(vertical,n))
            ring('Sunken centre',p+n*.0053,.006,.00038,ochre,axis=n,seg=24,k=6)
            x,y=vertical.normalized(),n.cross(vertical).normalized()
            for theta in angles(8):
                r=x*cos(theta)+y*sin(theta)
                tube('Cast ray',[p+n*.00611+r*.0015,p+n*.00591+r*.0037,p+n*.00551+r*.0052],
                     [.00022,.00044,.00025],brass,sides=6)
            ball('Sun button',p+n*.006,.00165,gold,res=10)

def blouse():
    # The changing phase lets the folds gather at both seams and turn below the sleeves.
    pattern=[
        (1.142,-.148,.073,.092,.30),(1.177,-.136,.083,.105,.31),
        (1.204,-.119,.101,.118,.31),(1.218,-.114,.111,.132,.318),
        (1.225,-.110,.123,.141,.31),(1.235,-.106,.127,.143,.308),
        (1.247,-.102,.123,.142,.299),(1.257,-.096,.123,.146,.29),
        (1.272,-.089,.134,.153,.284),(1.299,-.073,.142,.161,.277),
        (1.326,-.061,.149,.167,.268),(1.349,-.055,.141,.171,.258),
        (1.371,-.051,.121,.177,.24),(1.389,-.047,.104,.180,.225),
        (1.409,-.041,.093,.158,.215),(1.422,-.034,.081,.132,.21),
        (1.433,-.023,.065,.088,.205),(1.437,-.021,.052,.067,.19)]
    def cloth(t,j,r=0):
        f=j/17
        pressure=exp(-((f-.314)/.154)**2)+.76*exp(-((f-.862)/.12)**2)
        gather=.0035+.006*pressure
        t0=t+.058*sin(5*t-.3)+.071*sin(4*pi*f+3*t)+.12*f
        pleat=gather*(.65*cos(14*t0)+.38*sin(23*t0+.6)-.26*cos(28*t0))
        pleat*=.07+.93*(1-exp(-(sin(t)/.24)**2))
        p=bodice_point(pattern[j],t,pleat+r)
        p.z+=.005*sin(4*t+f*5)*pressure
        shade=.11*pressure+.52*smooth(-.0009,-.0097,pleat)+.27*smooth(.295,.17,f)
        return p,blend(paint('FFFEFD'),paint('BDABB1'),shade)
    fabric('Gathered ivory blouse',[[cloth(t,j) for t in angles(128)] for j in range(len(pattern))],cotton_shade,caps=True)
    for s in (-1,1):
        tube('French placket',[cloth(s*.108,j,.0018)[0] for j in range(2,15)],.00142,binding,sides=8,steps=3)
        tube('Placket shadow',[cloth(s*.130,j,.001)[0] for j in range(3,14)],.00061,sidewall,sides=6,steps=3)
    for j in (5,8,10,12):
        center=cloth(0,j,.0025)[0]
        ring('Pearl bezel',center,.00636,.00065,amber_thread,axis=X,seg=25,k=7)
        ball('Pearl button',center,(.004,.0064,.0064),binding,res=24)
        ball('Pearl seed',center+.004*X,.00165,brass,res=10)

def eyelet_band(label,count,surface,trim=binding):
    # Perforated cotton: each cutout shares its rectangular perimeter with its neighbours.
    verts=[]
    faces=[]
    edge={}
    border=[(i,0) for i in range(3)]+[(3,i) for i in range(3)]
    border+=[(3-i,3) for i in range(3)]+[(0,3-i) for i in range(3)]
    for i in range(count):
        outer=[]
        inner=[]
        for j,(xx,yy) in enumerate(border):
            key=((3*i+xx)%(3*count),yy)
            if key not in edge:
                edge[key]=len(verts)
                verts.append(surface(tau*key[0]/(3*count),yy/3))
            outer.append(edge[key])
            a=j*pi/6-3*pi/4
            inner.append(len(verts))
            verts.append(surface(tau*(i+.5+.286*cos(a))/count,.5+.344*sin(a)))
        for j in range(12):
            faces.append((outer[j-1],outer[j],inner[j],inner[j-1]))
    thick(geom(label,verts,faces,trim),.00065)
    for f in (.0,1.):
        tube('Rolled eyelet edge',[surface(t,f) for t in angles(4*count)],.00058,trim,sides=7,loop=True)

def neck_and_collar():
    loft('Neck',[(1.396,-.037,0,.059,.058),(1.439,-.014,0,.045,.045),
        (1.49,.017,0,.039,.041),(1.528,.038,0,.044,.045),(1.567,.057,0,.057,.058)],skin,sub=2)
    def band(t,f,r=0):
        c=cos(t)
        z=1.434-.016*c-.012*exp(9*(c-1))+.022*(f-.5)-.006*exp(6*(cos(t+.77)-1))
        return V((-.019+.009*f+(.084-.009*f+r)*c,(.107-.026*f+r)*sin(t),z))
    rows=[[band(t,f) for t in angles(160)] for f in (0,.045,.24,.56,.94,1)]
    thick(shell('Embroidered collar stand',rows,binding,sub=1),.0022)
    for f,r,m in ((.02,.00143,binding),(.103,.00045,sidewall),(.884,.00042,sidewall),(.98,.00131,binding)):
        tube('Ivory piping',[band(t,f,.0007) for t in angles(172)],r,m,sides=7,loop=True)
    for i in range(22):
        t=tau*(i+.5)/22
        def stitch(x,y):
            return band(t+x/.092,.50+y/.022,.00086)
        for j in angles(6):
            # Alternating gold and ivory lazy-daisy stitches.
            petal=[]
            for a in angles(12):
                l=.0047+.00355*cos(a)
                w=.00149*sin(a)
                petal.append(stitch(l*cos(j)-w*sin(j),l*sin(j)+w*cos(j)))
            tube('Daisy stitch',petal,.00046,binding if i%2 else amber_thread,sides=6,loop=True)
        ball('French knot',stitch(0,0),.00142,binding if i%2 else brass,res=10)
    for s in (-1,1):
        tube('Lattice embroidery',[band(t,.5+s*.27*sin(22*t),.00067) for t in angles(352)],
             .0004,white,sides=6,loop=True)
    def frill(t,f):
        a=13*t+.54*sin(4*t)+.39*sin(3*t+.95)+.65*f
        strength=.0037+.009*f
        depth=strength*(cos(a)-.22*cos(2*a))
        root=band(t,.98,-.0069)
        rim=.009*f**1.3+depth
        p=root+V((.013*f+rim*cos(t),rim*sin(t),.031*f+.0028*sin(a-.56)*f*f))
        shadow=.69*smooth(.27,-.89,cos(a))+.23*(1-f)
        return p,blend(paint('FFFDF9'),paint('D7B6A7'),shadow)
    rows=[[frill(t,f) for t in angles(224)] for f in (0,.18,.39,.65,.83,.96,1)]
    thick(fabric('Gathered batiste collar',rows,lace_shade),.00124)
    tube('Fine rolled batiste',[frill(t,.994)[0] for t in angles(390)],.00074,binding,sides=6,loop=True)
    def ruche(t,f):
        wave=23*t+.75*sin(6*t)+.54*f
        rim=.006*f+.0035*f*cos(wave)
        return band(t,.83,-.0012)+V((rim*cos(t),rim*sin(t),f*(.011+.0013*sin(wave-.41))))
    rows=[[ruche(t,f) for t in angles(276)] for f in (0,.24,.63,.93,1)]
    thick(shell('Folded cambric ruche',rows,binding,sub=1),.00106)
    def tuck(t,f):
        wave=cos(31*t+.91*sin(4*t))
        inset=.008*f+.004*f*wave
        return band(t,.035,-.0023)+V((inset*cos(t),inset*sin(t),-f*(.013-.003*wave)))
    flounce=[[tuck(t,f) for t in angles(248)] for f in (0,.42,.86,1)]
    thick(shell('Collar flounce',flounce,binding,flip=True,sub=1),.00094)
    tube('Rolled frill',[tuck(t,.98) for t in angles(248)],.00071,binding,sides=6,loop=True)

def sunflower_pin(pin,u,n):
    v=n.cross(u)
    ring('Filigree setting',pin,.0181,.00163,brass,axis=n,seg=40,k=8)
    for layer,count in enumerate((11,13)):
        for i,t in enumerate(angles(count)):
            t+=.11+.012*cos(i*2.61)+.29*layer
            a=u*cos(t)+v*sin(t)
            b=n.cross(a)
            def petal(f,k):
                radius=(.007+.021*f)*(1-.128*layer+.047*sin(4.71*i))
                width=.00564*(.069+sin(.269+2.86*f)**.68)*(1-.12*layer)
                q=cos(k)
                spine=.0048*sin(2.58*f)+.0039*layer+.001*(i%2)+.001*sqrt(f)
                relief=width*(.22*sin(k)+.14*cos(2*k)+.066*cos(4*k))
                p=pin+a*radius+b*(width*q+.0013*f*sin(2.1*i))+n*(spine+relief)
                light=.82*smooth(0,.78,f)+.091*cos(2*k)+.083*layer
                tone=blend(paint('C84708'),paint('FFD32B'),light)
                return p,blend(tone,paint('FFF4A1'),.57*smooth(.73,.995,abs(q))*f**.6)
            rows=[[petal(f,k) for k in angles(16)] for f in (0,.13,.25,.41,.64,.79,.91,.984,1)]
            fabric('Enamel sunflower petal',rows,enamel,caps=True)
    ball('Amber cabochon',pin+n*.009,(.0104,.0104,.0053),pine,res=28,rot=axes(u,n))
    ring('Sun bezel',pin+n*.0092,.0104,.00084,amber_thread,axis=n,seg=30,k=8)
    for t in angles(22):
        ball('Gold milgrain',pin+n*.0119+.0088*(cos(t)*u+sin(t)*v),.00115,gold,res=10)
    for j in range(55):
        t=j*2.399963
        d=.0078*sqrt(j/55)
        p=pin+n*(.009+.00528*sqrt(1-(d/.0104)**2))+d*(cos(t)*u+sin(t)*v)
        ball('Amber seed',p,.00086,(honey,pine,ochre,amber_thread)[j%4],res=8)

def cravat():
    center=V((.085,-.0016,1.377))
    n=V((1,-.056,.231)).normalized()
    u=Z.cross(n).normalized()
    v=n.cross(u)
    tube('Hidden bow keeper',[center-n*.038,center],.012,cocoa,sides=16)
    for s in (-1,1):
        def bow(t,q):
            f=.5-.5*cos(t)
            crease=cos(5.67*q+.29*f+.37*s)
            width=.007+.031*f**.75
            reach=f*(.097+.0054*q-.009*q*q)+.0026*sin(t)
            rise=f*(.011+.0036*s)+width*q+.0056*q*sin(t)
            depth=.018*sin(t)*(1-.415*crease)-.0061*f*f-.002*crease*f
            p=center+s*reach*u+rise*v+depth*n
            glint=.05+.69*(.5-.5*crease)**2*(.8+.2*sin(t))
            return p,blend(paint('311919'),paint('81503A'),glint)
        rows=[[bow(t,j/10-1) for t in angles(56)] for j in range(21)]
        thick(fabric('Turned satin loop',rows,satin_shade,flip=s<0),.00158)
        for edge in (-1,1):
            tube('Rolled selvedge',[bow(t,edge)[0] for t in angles(112)],.00088,stays,sides=8,loop=True)
            tube('Hand sewn facing',[bow(t,.927*edge)[0]+n*(.00034+.00068*cos(47*t)) for t in angles(282)],
                 .000215,ochre,sides=6,loop=True)
        def tail(f,q):
            notch=.021*(1-abs(q))*f**10
            x=.084+.029*sin(pi*f)-.047*f*f+.0046*sin(3.9*q+1.12*f)+.003*cos(5.61*q-1.34*f)
            y=s*(.014+.052*f+.012*sin(pi*f)+q*(.013+.013*f))
            z=1.373-(.133+.009*s)*f+notch+.006*s*q*f
            shine=.13+.49*(.5+.5*cos(6.32*q-.83*f))**2
            return V((x,y,z)),blend(paint('361C1B'),paint('6B3F2D'),shine)
        colors=[]
        def turn(i,j):
            p,tone=tail(i,2*j-1)
            colors.append(tone)
            return p
        ribbon=fabric_patch('Velvet swallowtail',turn,30,22,satin_shade,s<0)
        thick(painted(ribbon,colors),.00161)
        for q in (-.92,.92):
            tube('Hand sewn hem',[tail(i/232,q)[0]+X*(.00021+.00043*cos(i*pi*.25)) for i in range(233)],
                 .000224,ochre,sides=6)
    ball('Silk knot',center,(.023,.026,.018),stays,res=26,rot=axes(u,n))
    sunflower_pin(center+.016*n,u,n)

def puff_sleeve(s):
    sh,el,_=arm(s)
    d=(el-sh).normalized()
    u=d.cross(Y).normalized()
    v=d.cross(u)
    def gather(t,dist,r,flute):
        f=(dist+.055)/.192
        a=t+.042*sin(4*t+.5*s)+.118*sin(3.7*f+s*t)+.077*sin(4*f-.57*s)-.14*f
        h=cos(8*a-.3)-.32*cos(16*a-.6)+.31*sin(13*a+.48+f)
        pleat=exp(-((dist-.106)/.029)**2)
        h+=.42*cos(17*t+3*f)*pleat
        bulge=.0062*sin(3*t+.55)*sin(pi*f)+.0048*sin(t*2)*cos(f*pi*3)
        rho=r+flute*h+bulge*smooth(.134,.106,dist)
        shade=.64*smooth(-.0006,-.012,flute*h)+.21*smooth(.098,.132,dist)
        return sh+d*(.91*dist)+.775*rho*(u*cos(t)+v*sin(t)),blend(paint('FFFFFD'),paint('BE9F9A'),shade)
    puff=[(-.058,.036,.0013),(-.048,.055,.0025),(-.03,.074,.004),(.004,.088,.0044),
          (.033,.091,.0049),(.065,.095,.0053),(.086,.094,.0068),(.098,.092,.0087),
          (.109,.083,.0094),(.117,.067,.008),(.124,.056,.003),(.137,.052,.001)]
    fabric('Gathered puff sleeve',[[gather(t,*row) for t in angles(144)] for row in puff],cotton_shade,caps=True)
    for h in (.124,.135):
        tube('Ruched sleeve band',[gather(t,h,.056,.0016)[0] for t in angles(96)],.0031,binding,sides=8,loop=True)
    tube('Cuff braid',[gather(t,.1295,.058,.0015)[0] for t in angles(96)],.00129,amber_thread,sides=7,loop=True)
    for layer,m in enumerate((cotton_shade,lace_shade)):
        def frill(t,f):
            a=11*t+.66*sin(3*t)+.8*f+.36*layer
            a-=.35*sin(a)
            ripple=.0115*f*(.91*cos(a)-.23*cos(2*a))
            length=.135+(.036+.011*layer)*f+.0045*sin(a-.9)*f*f
            r=.054+.03*f-.012*layer*f+.005*sin(pi*f)+ripple
            shade=.47*(1-f)+.55*smooth(-.001,-.009,ripple)
            return sh+d*(.91*length)+.775*r*(u*cos(t)+v*sin(t)),blend(paint('FFFDFC'),paint('CDAFA2'),shade)
        thick(fabric('Lettuce cuff',[[frill(t,f) for t in angles(176)] for f in (0,.21,.48,.77,.91,1)],m),.00121)
        if layer==0:
            eyelet_band('Cuff eyelets',88,lambda t,f:frill(t,.972+.124*f)[0])
            tube('Hemstitch',[frill(t,.919)[0] for t in angles(308)],.00053,binding,loop=True,sides=6)
        else:
            tube('Cuff piping',[frill(t,.99)[0] for t in angles(220)],.00093,binding,loop=True,sides=6)

def jacket():
    global root
    group(BODY)
    root=anchor('Fitted seams')
    root.matrix_basis=BUST@FIT
    blouse()
    root=anchor('Collar bow')
    root.matrix_basis=M.Translation(V((-.011,0,1.378)))@M.Diagonal((.941,.858,.89,1))@M.Translation(V((0,0,-1.378)))
    cravat()
    group(BODY)
    root=anchor('Vest and embroidered stand')
    root.matrix_basis=FIT
    waistcoat()
    root=anchor('Lace collar')
    root.matrix_basis=M.Diagonal((.894,.86,1,1))
    neck_and_collar()
    group(BODY)
    for s in (-1,1):puff_sleeve(s)

def embroidered_hem(canopy):
    # Work in the dress pattern so the silk follows the pleats, including
    # the moving fold above the raised knee. Leave broad areas of plain satin.
    silk=mat('Saffron · floss','FFB847',.57,.18)
    def surface(t,f,lift=.00094):
        u=canopy(t+.001,f)[0]-canopy(t-.001,f)[0]
        v=canopy(t,f+.001)[0]-canopy(t,f-.001)[0]
        return canopy(t,f)[0]+lift*v.cross(u).normalized()
    for s in (-1,1):
        def pos(x,y,h=.00094):
            return surface(s*(1.86+x/.263),.807-y/.268,h)
        for k in [-1,1]:
            # A narrow taper, with detached leaf-shaped stitches.
            stem=[(k*x,y) for x,y in [(.01,.001),(.022,-.004),(.041,-.003),
                  (.061,.002),(.083,.006),(.108,.003),(.129,-.003)]]
            tube('Chain stitch',[pos(x,y) for x,y in stem],
                 [.00048,.00054,.00056,.00049,.00042,.00036,.00014],silk,sides=8,steps=6)
            for x,y,h,a in [(.027,-.004,.016,.87),(.039,-.003,.011,-.74),
                            (.058,.001,.019,1.12),(.069,.004,.015,-.72),
                            (.092,.005,.014,.519),(.106,.003,.012,-.995)]:
                path=[]
                for u in angles(18):
                    along=h*(1.-cos(u))*.5
                    out=h*.182*sin(u)*(.93+.283*cos(u))
                    path.append(pos(k*(x+along*cos(a)-out*sin(a)),y+along*sin(a)+out*cos(a)))
                tube('Leaf stitch',path,.000496,silk,sides=7,loop=True)
            for x,y in [(.053,.014),(.102,-.005),(.082,.016),(.134,-.005)]:
                ball('Gold knot',pos(k*x,y),.00148,amber_thread,res=12)
        for a in angles(12):
            path=[]
            for g in angles(20):
                h=.0107+.00723*cos(g)
                q=.00291*sin(g)
                path.append(pos(h*cos(a)+q*sin(a),h*sin(a)-q*cos(a),.00113))
            tube('Daisy · couched gold',path,.00065,amber_thread,sides=7,loop=True)
        ball('Daisy · pearl heart',pos(0,0),.00337,binding,res=18)
        for a in angles(12):
            ball('Daisy · pollen',pos(.00398*cos(a),.00398*sin(a)),.00093,silk,res=10)

def skirt():
    global root
    group(BODY)
    root=anchor('Pleated layers and trims',FIT@V((-.185,0,1.066)))
    root['rig']='skirt'

    def canopy(t,f):
        # The back is cut shorter over the pillion. Let the pleats open
        # towards the sides and carry the bias of the high right knee.
        c,q=cos(t),sin(t)
        front=max(0.,c)
        back=max(0.,-c)
        lift=exp(6.4*(cos(t+.431)-1))
        turn=t-(.13+.07*sin(2*t+.41))*(f-.5)
        a=7*turn-.36+.294*sin(3*t-.71)+.13*sin(4*t+.26)
        fold=(.883*cos(a)-.127*cos(2*a-.18))*(1+.138*sin(3*t+.42))
        waist=sin(pi*f**.72)
        gather=sin(17*t-.42-2*f)+.42*cos(23*t+1.31+4*f)
        flare=.016*fold*f**1.38+.009*gather*waist
        x=(-.083*f+(.103+.154*f+.085*f*c+.013*f*front)*c)+flare*(c-.28*abs(q))*(1-.61*back)
        y=(.122+.159*f+flare)*q
        drop=.157-.018*front**1.42-.09*back**1.64-.135*lift
        drop-=.018*exp(10*(cos(t-.54)-1))+.028*exp(7.3*(cos(t+1.05)-1))
        drop+=(.026*fold+.004*sin(12*turn-.27))*(1-.58*lift-.45*back)
        drop+=.022*exp(37*(cos(t+.021)-1))+.014*exp(16*(cos(t+.623)-1))-.018*exp(39*(cos(t+1.23)-1))
        loft=.032-.019*front+.0048*gather+.009*fold
        z=(1-f)*(.0004-.0143*c)-drop*f+loft*waist
        # Broad painted planes and narrow creases, without a uniform stripe per pleat.
        pinch=.53*smooth(.34,.013,f)+.46*smooth(-.13,-1.,gather)*waist
        tone=blend(paint('F9691B'),paint('9F250F'),.69*smooth(-.05,-.959,fold)+pinch)
        tone=blend(tone,paint('FFA238'),.284*smooth(.36,.72,fold)*smooth(.02,.65,f))
        return V((x,y,z)),tone

    levels=(0,.028,.062,.104,.164,.241,.33,.424,.517,.611,.699,.779,.844,.894,.927,.954,.979,1)
    rows=[[canopy(t,f) for t in angles(304)] for f in levels]
    thick(fabric('Sunset skirt',rows,twill_shade,flip=True),.0024)
    for f,w in ((.914,.00116),(.957,.00254)):
        def braid(t):
            p=canopy(t,f)[0]
            tangent=canopy(t+.001,f)[0]-canopy(t-.001,f)[0]
            rise=canopy(t,f+.001)[0]-canopy(t,f-.001)[0]
            return p+.00055*rise.cross(tangent).normalized()
        tube('Twin gold braid',[braid(t) for t in angles(432)],w,amber_thread,sides=8,loop=True)

    embroidered_hem(canopy)

    # The lining, short upper flounce and deeper lace skirt all trace the
    # finished edge. Radial clearance keeps the lace behind the turned facing.
    def edge(t):
        p=canopy(t,1)[0]
        knee=exp(5.45*(cos(t+.42)-1))
        return p,V((cos(t),sin(t),0)),1-.497*knee

    def facing(t,g):
        p,v,drop=edge(t)
        p-=v*(.00047+.0016*sin(pi*g))+Z*(.0188*g*drop)
        return p,blend(paint('5F3028'),paint('2B121A'),.63*(1-g)+.12*cos(8*t))
    rows=[[facing(t,g) for t in angles(304)] for g in (0,.026,.2,.49,.81,.974,1)]
    thick(fabric('Turned velvet facing',rows,satin_shade,flip=True),.0019)

    for layer,title in enumerate(('Starched upper flounce','Swiss embroidery')):
        def ruffle(t,g):
            p,v,drop=edge(t)
            angle=33*t+1.68*sin(5*t+.84)+.53*sin(9*t)-.965*g+.74*layer
            angle-=.42*sin(angle)
            fullness=(.86*cos(angle)-.21*cos(2*angle))*(1+.1*sin(11*t))
            spread=-.0047-.006*layer-.0036*sin(pi*g)+(.014-.006*layer+.014*fullness)*g**1.4
            depth=.009+(.036+.019*layer)*g+g*(.0066*cos(angle-.58)+.0028*sin(7*t))
            p+=v*spread-Z*(depth*drop)
            shade=.82*smooth(.96,-.04,g)+.63*smooth(.31,-.91,fullness)+.18*layer
            return p,blend(paint('FFFCF2'),paint('D19271'),shade)
        rows=[[ruffle(t,f) for t in angles(544)] for f in (0,.081,.207,.38,.552,.69,.796,.893,.96,1)]
        thick(fabric(title,rows,lace_shade,flip=True),.00125)
        if layer:
            eyelet_band('Broderie anglaise',198,lambda t,f:ruffle(t,.992+.09*f+.044*abs(sin(99*t))*f)[0])
        else:
            tube('Turned petticoat hem',[ruffle(t,.983)[0] for t in angles(680)],.00098,binding,sides=6,loop=True)
    root=P[BODY]
