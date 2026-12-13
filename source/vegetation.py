# Local sprigs for the moving camera, painted masses for the mountain slopes.
garden_paint=paint_surface('Summer garden','FFFFFF',rough=.74)
wood_paint=paint_surface('Plane bark','FFFFFF',rough=.91)
flower_paint=paint_surface('Meadow bloom','FFFFFF',rough=.59)
forest_paint=paint_surface('Painted woodland','FFFFFF',rough=.86)
canopy_tones=[paint(c) for c in ('214F4A','306D47','649235','91AB30','BACD45','E5E269')]
garden_tones=dict(zip(tree_mats,canopy_tones))
garden_tones.update({leaf:paint('719433'),sun_leaf:paint('FFEE82')})
blossoms={cream:paint('F8EBDA'),white:paint('FFFAF5'),lemon:paint('FBCD46'),corn:paint('968DCD'),
          persimmon:paint('F04F22'),poppy_edge:paint('FA762A'),honey:paint('D68621'),
          sunny:paint('F5BA43'),pine:paint('954923'),cocoa:paint('693632'),ink:paint('462C32')}

class PlantMesh(GardenMesh):
    """Keep vertex pigments in the same order as the batches for the wind shader."""
    def __init__(self):
        super().__init__()
        self.colours={}
    def add(self,m,vs,fs,tones=None):
        if m in blossoms:
            tones=[blossoms[m]]*len(vs)
            m=flower_paint
        elif m==bark:
            tones=[paint('604133')]*len(vs)
            m=wood_paint
        elif m not in (wood_paint,flower_paint,forest_paint):
            if tones is None:
                tone=garden_tones[m] if m in garden_tones else m.diffuse_color[:3]
                tones=[tone]*len(vs)
            m=garden_paint
        super().add(m,vs,fs)
        self.colours.setdefault(m,[]).extend(tones)
    def plants(self,label,origin=O):
        # Build small leaves and flower centres in metres around each bed's own origin.
        objects=self.finish(label)
        for ob in objects:
            ob.location=origin
            painted(ob,self.colours[ob.data.materials[0]])
        return objects

def leafy_blade(mesh,m,p,d,side,detail=False):
    # Roll the margins down from a pale central vein and turn the tip towards the ground.
    n=d.cross(side).normalized()*side.length
    tone=garden_tones[m]
    rows=((.106,.512),(.319,1.04),(.389,.589),(.555,.962),(.623,.441),(.747,.571),(.873,.217)) if detail else ((.233,.94),(.578,.82))
    vs,tones,fs=[p],[tone*.57],[(0,1,2),(0,2,3)]
    for j,(s,w) in enumerate(rows):
        centre=p+d*s+n*(.3*sin(s*pi)-.28*s*s)
        vs.extend((centre-w*side,centre+n*(.24*w),centre+w*.919*side+n*(.24*s-.15)))
        shade=.62+.37*s
        tones.extend((tone*shade,tone*(shade+.21),tone*(shade+.046)))
        if j:
            k=3*j+1
            fs.extend(((k-3,k,k+1,k-2),(k-2,k+1,k+2,k-1)))
    tip=len(vs)
    vs.append(p+d-.35*n)
    tones.append(tone*.96)
    fs.extend(((tip-3,tip,tip-2),(tip-2,tip,tip-1)))
    mesh.add(m,vs,fs,tones)

def limb(mesh,path,sides,steps):
    # Continuous taper through the bends. Long ridges follow the grain around each fork.
    points=interp([(*p,r) for p,r in path],steps)
    axis=Y if abs((path[-1][0]-path[0][0]).normalized().y)<.83 else X
    vs,fs,tones=[],[],[]
    phase=path[0][0].x*13+path[0][0].y*7
    for j,(x,y,z,r) in enumerate(points):
        tangent=(V(points[min(j+1,len(points)-1)][:3])-V(points[max(0,j-1)][:3])).normalized()
        axis=(axis-tangent*axis.dot(tangent)).normalized()
        cross=tangent.cross(axis)
        for i,t in enumerate(angles(sides)):
            u=t+phase+.07*sin(z*4.3+phase)
            furrow=sin(7*u+.45*sin(z*9+u))*.57+.43*sin(3*u+.94)
            radial=(axis*cos(t)+cross*sin(t))*(1+.082*furrow+.045*sin(5*u-z))
            vs.append(V((x,y,z))+r*radial)
            shade=.46+.26*furrow+.143*sin(2*u-z*4.9)+.083*sin(9*u+z*10)
            tones.append(blend(paint('493834'),paint('A18560'),shade))
            if j:
                a=j*sides+i
                b=j*sides+(i+1)%sides
                fs.append((a-sides,b-sides,b,a))
    fs.extend((tuple(reversed(range(sides))),tuple(range(len(vs)-sides,len(vs)))))
    mesh.add(wood_paint,vs,fs,tones)
    return points

def mark_screened(objects,foot,span):
    # Ground-plane centre and physical radius in Three's Y-up world, in metres.
    for ob in objects:
        ob['screened']=(foot.x,-foot.y,span)

def hillside_woods():
    # Grow neighbouring crowns into a continuous silhouette. Shade the folds together
    # and pick out little groups of backlit leaves along the bright ridges.
    rng=random.Random(7550)
    zones=((2.85,3.30),(1.60,1.80),(4.35,4.55))
    cols,rows=1216,91
    spacing=1.584
    heights=[[0.]*cols for _ in range(rows)]
    for band in range(26):
        depth=11.+band*5.28
        count=round((258.+depth)*tau/5.03)
        for j in range(count):
            centre=(j+rng.random())/count*cols
            t=centre*tau/cols
            d=depth+rng.uniform(-2.76,2.76)
            fold=sin(11*t+.043*d)+.61*sin(22*t-.118*d)+.49*cos(38*t+.067*d)
            if rng.random()>.76+.179*fold:continue
            r=rng.uniform(3.85,8.16)
            spread=r*cols/((258+d)*tau)
            v=(d-8.)/spacing
            h=(6.12+.024*d)*rng.uniform(.62,1.30)+1.53*fold
            for y in range(max(0,int(v-r/spacing)),min(rows,int(v+r/spacing)+1)):
                q=((y-v)*spacing/r)**2
                for x in range(int(centre-spread),int(centre+spread)+1):
                    dist=q+((x-centre)/spread)**2
                    if dist<1:
                        level=h*(1-.49*dist-.51*dist**3)
                        heights[y][x%cols]=max(heights[y][x%cols],level)
    foliage=PlantMesh()
    def brush(p,r,base,light):
        # Torn elliptical edges split the sunlit banks into short, irregular strokes.
        phase=rng.uniform(0,tau)
        vs=[p-Z*.89*r,p+Z*r*.711]
        tones=[base*.74,light]
        fs=[]
        for i,t in enumerate(angles(7)):
            grain=.251*sin(3*t+phase)+.177*sin(4*t+phase*.54)
            v=V((cos(t+phase),.812*sin(t+phase),.17+grain))
            vs.append(p+r*(1+grain)*v)
            tones.append(base.lerp(light,.51+grain))
            a,b=i+2,(i+1)%7+2
            fs.extend(((1,a,b),(0,b,a)))
        foliage.add(forest_paint,vs,fs,tones)
    def spire(p,h):
        # A fine dark silhouette behind the deciduous canopy.
        foot=p-.12*h*Z
        lean=V((rng.uniform(-.053,.075),rng.uniform(-.057,.064),1))*h
        width=rng.uniform(.074,.123)*h
        for i in range(5):
            origin=foot+lean*(.161*i)
            tip=origin+lean*(.59-.039*i)
            points=[tip]
            colours=[paint('447E61')]
            for t in angles(7):
                w=width*(1-.122*i)*rng.uniform(.73,1.12)
                points.append(origin+w*V((cos(t+i),sin(t+i),.24*cos(t*3))))
                colours.append(paint('164B48')*rng.uniform(.63,1.21))
            foliage.add(forest_paint,points,[(0,k+1,(k+1)%7+1) for k in range(7)],colours)
    shade=paint('256458')
    meadow_green=paint('6BA53D')
    deep_green=paint('438751')
    lemon_green=paint('C9D353')
    jade=paint('75BE84')
    verts,faces,tones=[],[],[]
    starts=[]
    for x in range(cols):
        t=x*tau/cols
        ridge=123.+11.4*sin(9*t+1.18*sin(13*t))+6.2*cos(37*t)+3.1*sin(73*t)
        gap=min(max(a-t,t-b) for a,b in zones)
        first=61 if gap<.006 else 0
        starts.append((first,len(verts)-first))
        for y in range(first,rows):
            d=8.+spacing*y
            # Leave space for village buildings and their gardens, including the
            # full height of the upper terrace. Taper gently at the sides.
            edge=.039+.019*sin(d*.148+7*t)+.011*sin(d*.212+17*t)
            border=max(smooth(.006,.101+edge,gap),smooth(105.,132.+9*cos(27*t),d))
            start=12.+3.2*sin(24*t)+1.56*cos(67*t)
            fade=smooth(start,start+15.,d)*smooth(min(149.,ridge+16.),ridge-12.,d)*border
            h=heights[y][x]*fade
            ground=inland(t,d)
            p=ground+Z*(h+rng.uniform(-.71,.641)*fade-1.56*(1-smooth(0,2,h)))
            verts.append(p)
            gold=.5+.25*sin(39*t+d*.061)+.25*sin(17*t-.14*d)
            peak=jade.lerp(lemon_green,gold)
            leaf_tone=deep_green.lerp(meadow_green,gold)
            open_sky=h-(heights[y][x-1]+heights[y][(x+1)%cols])*.5
            sun=.066*h+.103*open_sky+rng.uniform(-.119,.192)
            tint=blend(shade,leaf_tone,1.83*sun)
            tint=blend(tint,peak,1.45*sun-.63)
            tones.append(tint)
            if h>.98 and rng.random()<.443-.334*smooth(43.,107.,d):
                drift=V((.514*sin(1.93*x+3.47*y),.484*cos(1.82*y-2.71*x),0))
                brush(p+drift,rng.uniform(.581,1.65),tint,tint.lerp(peak,rng.uniform(.42,.87)))
            if h>2.4 and rng.random()<.009:
                spire(ground,h+rng.uniform(2.4,6.4))
    for x,(first,a) in enumerate(starts):
        next_row,b=starts[(x+1)%cols]
        for j in range(max(first,next_row),rows-1):
            faces.append((a+j,a+j+1,b+j+1,b+j))
    # Small sunlit copses feather the edge between woodland and stone terraces.
    for a,b in zones:
        for edge,side in ((a,-1),(b,1)):
            for j in range(29):
                depth=11.+3.34*j+rng.uniform(-.91,.91)
                t=edge+side*rng.uniform(.008,.05)
                for k in range(11):
                    radius=rng.uniform(.92,2.25)
                    d=depth+rng.uniform(-2.03,2.03)
                    s=t+side*rng.uniform(.003,.017)
                    p=inland(s,d)+Z*(radius*rng.uniform(.037,.49))
                    brush(p,radius,deep_green,meadow_green.lerp(lemon_green,rng.random()*.686))
    foliage.add(forest_paint,verts,faces,tones)

    # Drape the upland canopy over the actual spans of the Meadow mesh. Sampling
    # inland() between those knots would lift whole woods off the steeper hills.
    spans=(105.,143.,186.,221.,270.,316.,380.,466.,535.,613.,720.,859.,1040.,1270.,1600.)
    verts,faces,tones=[],[],[]
    pine_green=paint('1C594D')
    hill_green=paint('47895C')
    gorse=paint('A9C044')

    def treetops(crown,d,tint,light):
        # Several different treetops spring from the same patch of canopy.
        # Bury the shared root in the ridge so the outer tips never float.
        r=rng.uniform(1.05,2.16)*(1.+.00091*d)
        start=rng.uniform(0,tau)
        vs,fs,colours=[crown-2*r*Z],[],[tint*.58]
        for k in range(rng.choice((2,2,3,4))):
            t=start+k*2.39
            along=V((cos(t),sin(t),0))
            side=V((-along.y,along.x,0))
            p=crown+r*along*(.71 if k else 0.)
            top=p+r*Z*rng.uniform(.68,1.85)
            i=len(vs)
            vs.extend((top,p+r*along,p+r*(.72*side+.37*Z),p-r*along,p-r*(.81*side+.18*Z)))
            colours.extend((light,tint*.8,tint.lerp(light,.39),tint,tint*.72))
            for n in range(4):
                a,b=i+n+1,i+(n+1)%4+1
                fs.extend(((i,a,b),(0,b,a)))
        foliage.add(forest_paint,vs,fs,colours)

    # Low woods above the last houses avoid a level cut at the village terrace.
    for a,b in zones:
        for i in range(round((b-a)*tau*62)):
            t=rng.uniform(a,b)
            d=109.5+rng.uniform(0.,9.)+3.*cos(53*t)
            p=inland(t,d)
            treetops(p+Z*rng.uniform(.35,2.37),d,deep_green,meadow_green.lerp(lemon_green,rng.uniform(.09,.71)))

    cols=640
    for t in angles(cols):
        ground=inland(t,walk_w(t)+spans[0])
        for a,b in zip(spans,spans[1:]):
            end=inland(t,walk_w(t)+b)
            steps=round((b-a)/(2.4+.021*a+.022*max(0.,a-350.)))
            for j in range(steps):
                d=a+(b-a)*j/steps
                p=ground.lerp(end,j/steps)
                # Break the arc of the shore. Broad stands cross the ridges,
                # with ribbons of scrub along the edges of the sunny clearings.
                x,y=p.x,p.y-CY
                u=x+29*sin(.022*y+.009*x)+10*cos(.043*y-.021*x)
                v=y+23*cos(.016*x-.008*y)+13*sin(.039*x+.017*y)
                stand=.49*sin(.011*u+.021*v)+.34*cos(.022*u-.013*v)+.28*sin(.037*u-.027*v)
                stand-=.152*smooth(128.,209.,d)
                fringe=.19*sin(.077*u+.061*v)+.16*cos(.133*v-.084*u)+rng.uniform(-.105,.105)
                cover=smooth(-.49,.18,stand+fringe)
                hedge=smooth(.34,.04,abs(.52+stand+.64*fringe))
                fade=smooth(105.,131.+8*sin(13*t),d)*smooth(1410.+115*sin(15*t),1090.,d)
                h=fade*(cover*(8.85+.0037*d+2.6*stand+rng.uniform(-2.2,2.3))+hedge*4.1)
                crown=p+Z*(h-(2.+.003*d)*(1.-smooth(0.,3.,h)))
                verts.append(crown)
                warm=.46+.27*sin(.027*u+.019*v)+.21*cos(.044*v-.015*u)
                sun=.057*h+fringe*.78+rng.uniform(-.17,.15)
                tint=blend(pine_green,hill_green.lerp(meadow_green,warm),sun+.27)
                tint=blend(tint,jade.lerp(gorse,warm),sun-.39+.46*hedge)
                tones.append(tint)
                if h>1.6 and rng.random()<.09+.12*hedge:
                    treetops(crown,d,tint,tint.lerp(jade.lerp(lemon_green,warm),.62))
                if h>6. and rng.random()<.009:
                    spire(p,h+rng.uniform(3.,7.3))
            ground=end
    rows=len(verts)//cols
    for x in range(cols):
        a,b=x*rows,((x+1)%cols)*rows
        for j in range(rows-1):
            faces.append((a+j,a+j+1,b+j+1,b+j))
    foliage.add(forest_paint,verts,faces,tones)
    foliage.plants('Hillside woods')

def plane_base(t,h,origin,mesh):
    # Measure from the edge of the path, allowing for the wider headlands.
    # The foot of each tree grows into the soil behind the kerb. Leave the
    # projecting branches in their original position over the verge.
    edge=track(t,-walk_w(t))
    across=V((-sin(t),cos(t),0))
    clearance=.296+.093*h
    lo,hi=.26,1.
    for _ in range(12):
        f=(lo+hi)*.5
        if (shore(t,f)-edge).dot(across)<clearance:hi=f
        else:lo=f
    base=shore(t,f)-origin
    d=shore(t,f-.022)-shore(t,f+.022)
    grade=across*(d.z/d.dot(across))
    # Low clumps of sedge along the edge of the paving.
    rng=random.Random(round(t*29543))
    for i in range(27):
        point=shore(t+rng.uniform(-.003,.003),rng.uniform(.813,.884))-origin-Z*.046
        for j in range(7):
            a=i+2.4*j
            v=V((cos(a),sin(a),0))
            tip=Z*rng.uniform(.085,.269)+v*rng.uniform(.031,.125)
            leafy_blade(mesh,tree_mats[rng.randint(1,5)],point,tip,Z.cross(v)*rng.uniform(.006,.014))
    return base,grade

def grove():
    group(GARDEN)
    rng=random.Random(9385)
    detail_rng=random.Random(3458)
    B=PlantMesh()
    def tuft(p,r,col):
        # Mottled, shaded cores behind the open leaf sprays. Coarser on the far hillside.
        phase,count=rng.uniform(0,tau),10
        tone=canopy_tones[col]
        cores,tones=[p-.38*r*Z],[tone*.43]
        for j,angle in enumerate((.57,1.46,2.43)):
            for t in angles(count):
                grain=.098*sin(4*t+phase)+.124*sin(3*t-2*angle+phase)
                w=r*(.84+grain)
                cores.append(p+V((cos(t)*w*sin(angle),sin(t)*w*sin(angle),
                                  -r*.538*cos(angle)+w*.15*cos(3*t+angle+.67))))
                tones.append(tone*(.54+.208*j+grain))
        top=len(cores)
        cores.append(p+.47*r*Z)
        tones.append(tone*1.16)
        fs=[]
        for j in range(count):
            a,b=j+1,(j+1)%count+1
            fs.extend([(0,b,a),(a,b,b+count,a+count),(a+count,b+count,b+count*2,a+count*2),(a+count*2,b+count*2,top)])
        B.add(tree_mats[col],cores,fs,tones)
    def spray(p,tip,col,amount,detail=False):
        # Alternate the leaves down both sides of the twig. The outer pair gets more sunlight.
        d=tip-p
        out=d.normalized()
        width=Z.cross(out).normalized()
        vertical=out.cross(width)
        length=d.length
        B.branch(bark,p,tip,.024*length,.006*length,4)
        for i in range(amount):
            a=.43*i+detail_rng.uniform(-.36,.36)
            cross=width*cos(a)+vertical*sin(a)
            f=(i+.75)/amount
            v=out*(.35+.46*f)+cross*(.84 if i%2 else -.84)
            v.z+=detail_rng.uniform(-.47,.18)
            l=length*detail_rng.uniform(.38,.73)
            if detail:l=min(.147,l*.777)
            v.normalize()
            side=(vertical+Z).cross(v).normalized()
            tone=tree_mats[min(5,max(0,col+detail_rng.choice((-1,0,0,1))+int(f>.89)))]
            leafy_blade(B,tone,p+f*d,v*l,side*l*detail_rng.uniform(.284,.422),detail)
    def shrubs(p,r,col,detail=1):
        near=detail==2
        tuft(p,r*(.43 if near else .71),max(0,col-1))
        if near:
            for j in range(14):
                t=j*2.39996
                spray(p,p+r*V((.6*cos(t),.6*sin(t),-.31+.16*cos(9*t))),col-1,4)
        for j in range(6+detail*2):
            t=j*2.39996
            u=X*cos(t)+Y*sin(t)
            v=Z.cross(u)
            f=rng.uniform(.18,.91)
            q=p+r*(u*f+Z*(.459-.47*f+rng.uniform(-.154,.128)))
            k=min(5,max(0,col+rng.choice([-1,0,0,0,1])+(1 if f<.44 else 0)))
            a=r*rng.uniform(.344,.593)
            tuft(q,a*(.39 if near else .64),k)
            B.branch(bark,p,q,.031*r,.012*r,5)
            for i in range(3+detail*3):
                az=rng.uniform(-1.91,1.91)
                direction=u*cos(az)+v*sin(az)
                d=direction+Z*rng.uniform(-.4,.88)
                pos=q+a*(direction*.439+Z*rng.uniform(.044,.385))
                tip=pos+d*a*rng.uniform(.217,.405)
                if i%3==1:tip-=Z*a*.67
                spray(q,tip,k,5 if near else 2,near and i%3==0)
    def tree(h,detail=1,start=O,grade=O):
        p=start-Z*.094
        bend=V((.048,.063,.374)) if detail==2 else V((rng.uniform(-.073,.065),rng.uniform(-.053,.064),.388))
        elbow=h*bend-Z*.094
        peak=elbow+Z*.458*h+X*h*rng.uniform(-.091,.051)
        foot=p.lerp(elbow,.179)+X*.009*h
        shoulder=elbow.lerp(peak,.56)-Y*.023*h
        spine=limb(B,[(p,h*.066),(foot,h*.043),(elbow,h*.031),(shoulder,h*.017),(peak,h*.005)],
                   32 if detail==2 else 24,8 if detail==2 else 6)
        for j in range(5+detail):
            t=1.4+j*2.3999
            u=X*cos(t)+Y*sin(t)
            down=u+Z*grade.dot(u)
            base=p+down*(.098+.009*cos(t*3))*h-Z*.054
            ankle=foot+u*.035*h
            heel=p+(.064*down+.027*Z+.004*Z.cross(u))*h
            st=elbow.lerp(peak,j*.084)
            a=st+h*(u*.098+Z*rng.uniform(.074,.157))
            b=a+h*(u*rng.uniform(.085,.171)+Z*rng.uniform(.062,.154))
            c=a.lerp(b,.691)+h*(Z*.052+Z.cross(u)*.089)
            limb(B,[(p.lerp(elbow,.343),h*.013),(ankle,h*.019),(heel,h*.021),(base,h*.004)],12,4)
            fork=st.lerp(a,.51)-.017*h*Z+.018*h*Z.cross(u)
            limb(B,[(st,h*.021),(fork,h*.015),(a,h*.012),(b,h*.005)],9 if detail==2 else 6,3)
            limb(B,[(a,h*.009),(c,h*.002)],6,2)
            tuft(c,.062*h,2 if j%3 else 3)
            for k in range(7 if detail==2 else 3):
                t=k*2.4
                spray(c,c+.105*h*V((cos(t),sin(t),.48*sin(3*t))),2+j%2,5,detail==2)
            shrubs(b,h*rng.uniform(.136,.211),rng.choice([2,3,3,4]),detail)
        shrubs(peak,.232*h,4,detail)
        return spine
    def plane_tree(origin):
        spine=tree(6.82,2)
        # Low bough on the verge, silhouetted against the sky in the opening shot.
        # All the lower wood stays beyond the wheels and handlebars.
        bough=limb(B,[(V(spine[11][:3]),.113)]+[(V((x,y,z))-origin,r) for x,y,z,r in [
            (-1.421,-2.34,1.233,.084),(-1.032,-2.089,1.254,.056),(-.809,-1.981,1.351,.038),
            (-.562,-1.947,1.522,.021),(-.399,-1.923,1.55,.011),(-.267,-1.918,1.612,.0033)]],18,7)
        fork=limb(B,[(V(bough[14][:3]),.044)]+[(V((x,y,z))-origin,r) for x,y,z,r in [
            (-.872,-2.157,1.36,.027),(-.731,-2.186,1.597,.021),(-.6,-2.222,1.818,.01)]],12,6)
        for path,first in ((bough,13),(fork,2)):
            for i in range(first,len(path),2):
                p=V(path[i][:3])
                side=1 if i%4<2 else -1
                q=p+V((rng.uniform(.015,.147),side*rng.uniform(.081,.233),rng.uniform(-.048,.108)))
                limb(B,[(p,.006),(p.lerp(q,.48)+Z*.029,.0039),(q,.0016)],6,3)
                for j in range(5):
                    t=j*2.4+i
                    ray=V((.107*cos(t),.098*sin(t),.071*sin(3*t+i)))
                    spray(q,q+ray,rng.choice((2,3,4,4,5)),rng.randint(4,7),True)
        # High, open forks carry the dappled shadow onto the path.
        upper=limb(B,[(V(spine[16][:3]),.145),(V((1.21,.62,3.077)),.114),
                      (V((2.46,.676,3.818)),.076),(V((4.153,.361,4.183)),.042),
                      (V((5.889,-.013,4.767)),.011)],13,5)
        for i in range(7,21):
            p=V(upper[i][:3])
            q=p+V((rng.uniform(.143,.554),rng.uniform(.244,.736)*(1 if i%2 else -1),rng.uniform(.08,.61)))
            if 2.72<q.x<4.87:q.y=min(q.y,.57)
            limb(B,[(p,.031),(p.lerp(q,.57)+Z*.087,.024),(q,.006)],7,3)
            for j in range(8):
                t=i+2.4*j
                tip=q+rng.uniform(.217,.387)*V((cos(t),sin(t),.73*cos(t*3)))
                spray(q,tip,3+j%2,5)

    origin=inland(-.007,2.65)
    plane_tree(origin)
    # A trunk can obstruct a following camera. Its high crown should stay in view.
    mark_screened(B.plants('Overhanging plane tree',origin),origin,.67)
    for t in (.041,.094,.167,.238,.321,.536,.627,.844,1.027,1.292,1.529,1.903,2.036,
              2.251,2.533,2.72,3.479,3.673,3.931,4.227,4.788,5.033,5.324,5.649,5.942,6.164):
        B=PlantMesh()
        origin=inland(t,rng.uniform(3.15,5.986))
        h=rng.uniform(5.412,8.611)
        tree(h)
        mark_screened(B.plants('Path trees',origin),origin,h*.098)
    # Lower branches over the water, with occlusion driven by their real
    # trunks. The moving camera stays on the dry side of the road.
    planes=(-.0093,.036,.367,.582,.787,1.168,1.573,1.941,2.025,
            2.294,2.694,3.642,3.913,4.098,4.588,4.832,5.357,5.69,6.018)
    # Stretches of closely planted, lower boughs alternate with open water.
    # Keep these last so the existing trees and their framing stay intact.
    avenues=(.8357,.8654,1.5155,1.6384,1.9053,1.9654,1.9825,2.0027,
             2.0446,2.0675,2.1079,2.239,2.314,2.672,2.711,3.6188,
             3.7304,3.7633,3.7828,3.8119,3.8652,4.6098,4.7829,4.8002,
             4.8699,4.8949,4.9282,4.9634,5.0143,5.2971,5.3328,5.3821,
             5.4137,5.441,5.7101)
    for j,t in enumerate(planes+avenues):
        B=PlantMesh()
        origin=shore(t,.802)
        height=4.46 if j==0 else rng.uniform(4.67,7.83)
        if j>=len(planes):height=4.53+1.711*rng.random()
        base,grade=plane_base(t,height,origin,B)
        spine=tree(height,1,base,grade)
        windward=M.Rotation(walk_dir(t),3,'Z')
        for s in (1,-1):
            path=[(V(spine[8][:3]),.105)]
            for x,y,z,r in [(.37,-.11,1.63,.102),(.73,-.24,1.901,.077),
                        (1.026,-.28,2.266,.057),(1.37,-.235,2.357,.041),
                        (1.736,-.164,2.498,.025),(2.031,-.104,2.552,.008)]:
                tip=z+.097*(j%3)-.143*sin(x*1.678)
                if j>=len(planes):
                    # Fine twigs trail along the verge, clear of the lane.
                    tip-=.191+.079*cos(j*2.399)
                    y+=.064*sin(j+2.*x)
                path.append((windward@V((s*x,y,tip)),r))
            bough=limb(B,path,13,5)
            for i in range(7,len(bough)-1,1 if j==0 else 2):
                p=V(bough[i][:3])
                side=1 if i%4==1 else -1
                q=p+windward@V((s*rng.uniform(.16,.411),side*rng.uniform(.117,.373),
                               rng.uniform(-.198,.413)))
                limb(B,[(p,.012),((p+q)*.5+.043*Z,.008),(q,.0021)],7,3)
                # The fine golden ends alternate with darker leaves beneath.
                for k in range(11 if j==0 else 9):
                    a=k*2.4+i*.73
                    d=V((.22*cos(a),.31*sin(a),.17*sin(3.56*a)))
                    col=rng.choice((2,3,3,4,5)) if k<7 else rng.choice((3,4,5))
                    if j==0:col=min(5,col+1)
                    spray(q,q+windward@d,col,5,True)
        mark_screened(B.plants('Waterside plane',origin),origin,.63)
    hillside_woods()

PLANTINGS=[]
def meadow():
    group(GARDEN)
    mesh=PlantMesh()
    rng=random.Random(4316)
    fibres=random.Random(1971)
    def flower(p,h,m,level):
        detail=level>0
        near=level==2
        u=V((rng.uniform(-.198,.198),rng.uniform(-.217,.217),1))
        c=p+h*u
        r=h*rng.uniform(.086,.148) if detail else h*rng.uniform(.119,.198)
        if detail:
            n=V((rng.uniform(-.72,.72),rng.uniform(-1,-.14),rng.uniform(.31,1.125))).normalized()
        else:n=V((rng.uniform(-.69,.69),rng.uniform(-.71,.62),rng.uniform(.48,1))).normalized()
        n=orientation@n
        a=n.cross(X).normalized()
        b=n.cross(a)
        d=h*.0066
        poppy=m==persimmon or m==poppy_edge
        if detail:
            mid=p+h*(.574*u-Z*.138+X*rng.uniform(-.079,.083))
            mesh.branch(leaf,p,mid,d*1.251,d,5)
            mesh.branch(leaf,mid,c,d,d*.56,5)
            for j in range(5):
                t=j*2.39+.48
                v=V((cos(t),sin(t),.831)).normalized()
                w=Z.cross(v).normalized()
                leafy_blade(mesh,tree_mats[2+j%3],p.lerp(mid,.199+.171*j),v*.29*h,w*.044*h)
                # Green sepals curl away from the receptacle below each flower.
                out=a*cos(t)+b*sin(t)
                leafy_blade(mesh,tree_mats[3],c-r*.066*n,r*(out*.365+.08*n),n.cross(out)*r*.096)
            if near and fibres.random()<.32:
                v=a*fibres.choice((-1,1))
                bud=mid+h*(v*.191+Z*fibres.uniform(.28,.48))
                mesh.branch(leaf,mid,bud,d*.78,d*.43,5)
                mesh.oval(tree_mats[3],bud,a*r*.139,b*r*.136,Z*r*.227,6,4)
                mesh.oval(m,bud+Z*r*.119,a*r*.107,b*r*.113,Z*r*.152,7,4)
        else:mesh.branch(leaf,p,c,d,d*.61,4)
        phase=fibres.uniform(0,tau)
        count=(6 if poppy else 12) if detail else 5
        for j,t in enumerate(angles(count)):
            angle=t+phase+fibres.uniform(-.044,.044)
            v=a*cos(angle)+b*sin(angle)
            side=n.cross(v)
            radius=r*rng.uniform(.916,1.109)
            if not detail:
                for _ in range(1 if poppy else 2):
                    fall=.35 if poppy else .12
                    w=.585 if poppy else .232
                    centre=c+radius*(v*.71+n*fall)
                    tip=c+radius*(v+n*fall)
                    mesh.add(m,[c,centre-side*w*radius,tip-side*w*.52*radius,tip+n*.022*radius,
                                tip+side*w*.52*radius,centre+side*w*radius],[(0,1,2,3,4,5)])
                    v=(v*.809+side*.588).normalized()
                    side=n.cross(v)
                continue
            # Broad, crinkled cups and slender daisy rays have different cross-sections.
            tilt=rng.uniform(.36,.89) if poppy else rng.uniform(-.187,.224)
            width=(.602 if poppy else .163)*fibres.uniform(.85,1.08)
            profile=((.116,.17),(.265,.46),(.478,.711),(.71,.949),(.879,1),(.967,.743),(1,.264))
            rows=profile if near else (profile[0],profile[2],profile[3],profile[4],profile[6])
            across=(8 if poppy else 4) if near else (6 if poppy else 2)
            pigment=blossoms[m]*fibres.uniform(.86,1.)
            throat=paint('9A3525') if poppy else pigment.lerp(paint('DA9F4B'),.42)
            vs,fs,tones=[],[],[]
            for y,(f,w) in enumerate(rows):
                arc=.133*sin(f*pi)+tilt*f*f if not poppy else tilt*f**1.46
                for x in range(across+1):
                    s=x*2/across-1
                    curl=.069*s*s+.028*sin(9*s+t) if poppy else .049*s*s-.019*cos(5*s)
                    pleat=(.032*sin(7*s+phase+j)+.019*sin(13*s+t))*f*f if poppy else 0
                    height=arc+curl*w+pleat+(.043 if poppy else .022)*(j%2)
                    axial=f*(.875 if poppy else 1)-.052*s*s*f*f
                    vs.append(c+radius*(v*axial+side*(s*width*w+.046*f*f)+n*height))
                    value=throat.lerp(pigment,min(1,f*1.68))
                    tones.append(value*(.922+.076*f-.075*abs(s)+.035*cos(8*s+t)))
                    if x and y:
                        k=len(vs)-1
                        fs.append((k-across-2,k-1,k,k-across-1))
            mesh.add(flower_paint,vs,fs,tones)
        center=c+n*r*(.193 if poppy else .126)
        disk=r*(.217 if poppy else .268)
        mesh.oval(cocoa if poppy else sunny,center,a*disk,b*disk,n*r*.159,
                  14 if near else 10 if detail else 5,5 if near else 4 if detail else 2)
        if detail:
            # Spiral florets become a loose ring of stamens around the poppy seed case.
            total=23 if near else 13
            for j in range(total):
                angle=2.39996*j+phase
                f=sqrt((j+.5)/total)
                rr=.713+.28*f if poppy else f*.942
                q=center+n*r*(.163*sqrt(1-rr*rr))+disk*(a*cos(angle)+b*sin(angle))*rr
                colour=(ink if j%4 else pine) if poppy else (honey if j%3 else sunny)
                mesh.oval(colour,q,a*disk*.119,b*disk*.126,n*disk*(.251 if poppy else .146),
                          5 if near else 4,3 if near else 2)
    def rushes(p,h,amount,bloom=False):
        for j in range(amount):
            t=rng.uniform(0,tau)
            a=X*cos(t)+Y*sin(t)
            side=Z.cross(a)
            l=h*rng.uniform(.395,1.179)
            r=l*rng.uniform(.012,.032)
            q=p+a*l*rng.uniform(.067,.237)
            mid=q+(a*rng.uniform(.046,.191)+Z*.47)*l
            tip=q+(a*rng.uniform(.052,.73)+Z)*l+l*.107*X
            shoulder=mid.lerp(tip,.64)+Z*.086*l
            blade=tree_mats[rng.choice([2,3,3,4,4,5])]
            colour=garden_tones[blade]
            root=colour.lerp(canopy_tones[1],.591)*.54
            top=colour.lerp(paint('D0CD76'),.27)
            mesh.add(blade,[q-r*side,q+r*side,mid-r*.8*side,mid+r*.82*side,
                            shoulder-r*.447*side,shoulder+r*.471*side,tip],
                     [(0,1,3,2),(2,3,5,4),(4,5,6)],
                     [root,root,colour*.71,colour*.91,top*.92,top,top*1.09])
            if bloom and j%6==1:
                d=(tip-mid).normalized()
                mesh.oval(sun_leaf if j%2 else tree_mats[5],tip,r*side*.658,r*d.cross(side)*.568,d*l*.134,5,3)
    daisies=(white,white,cream,white,cream,lemon,persimmon,poppy_edge)
    # A low, broken foreground border frames the wheels without closing off the path.
    # Coordinates along the verge are in metres, independent of the size of the circuit.
    orientation=M.Identity(3)
    for x,sign,label in ((-.694,-1,'West border'),(1.27,1,'East border')):
        mesh=PlantMesh()
        origin=inland(x/AX,2.128)
        for i in range(14):
            for j in range(5):
                reach=(i+rng.uniform(.03,.97))/14
                t=(x+sign*(.87*reach-.493))/AX
                d=1.928+j*.104+rng.uniform(-.038,.038)
                p=inland(t,d)-origin-Z*.013
                h=(.304+.279*smooth(.01,.62,reach)+.042*sin(reach*pi))*rng.uniform(.84,1.076)
                rushes(p,h*rng.uniform(.536,.82),rng.randint(8,14),i%4==1 and j==2)
                if (i+j)%2==0:
                    flower(p,h,rng.choice(daisies),2)
        for side,height,m in ((-.321,.488,white),(-.197,.546,poppy_edge),(.02,.604,persimmon),(.108,.592,cream)):
            p=inland((x+side*sign)/AX,1.955)-origin-.016*Z
            flower(p,height,m,2)
        for j in range(15):
            t=(x+sign*rng.uniform(-.423,-.077))/AX
            p=inland(t,rng.uniform(1.937,2.127))-origin-Z*.014
            rushes(p,rng.uniform(.352,.486),11)
            flower(p,rng.uniform(.36,.519),rng.choice(daisies),2)
        mark_screened(mesh.plants(label,origin),origin,.425)
    # White and vermilion groups behind the wheels, with shorter stems through the middle.
    mesh=PlantMesh()
    origin=shore(0,.74)
    for i in range(56):
        for j in range(6):
            x=-3.09+(i+rng.random())*.101
            t=x/AX
            f=.399+.088*j+rng.uniform(-.041,.041)
            p=shore(t,f)-origin-Z*.012
            rise=smooth(.69,1.932,abs(x+.35))
            h=(.241+.204*rise+.134*(1.-f))*rng.uniform(.66,1.168)
            rushes(p,h*rng.uniform(.411,.87),rng.randint(6,14),i%5==1 and j%3==0)
            if rng.random()<.632:
                flower(p,h,rng.choice(daisies),1 if j>=3 else 0)
    mark_screened(mesh.plants('Waterside daisies',origin),origin,3.21)

    # Denser groups mark bends and landing approaches. Short local ranges keep
    # sub-millimetre pollen and narrow stems intact after export.
    stops=(.026,.069,.102,.137,.179,.248,.343,.407,.523,.777,1.045,1.262,1.346,1.557,1.861,
           2.113,2.451,2.765,3.384,3.495,3.746,4.138,4.293,4.651,4.968,5.324,5.693,5.901,6.188)
    for k,t in enumerate(stops):
        mesh=PlantMesh()
        orientation=M.Rotation(walk_dir(t),3,'Z')
        metres=(track(t+.0005)-track(t-.0005)).length*1000
        outside=k%3==1
        origin=inland(t,walk_w(t)+.294) if outside else shore(t,.71)
        accent=(persimmon,corn,poppy_edge,lemon)[k%4]
        for j in range(7):
            offset=(j-3)*.381+rng.uniform(-.11,.11)
            pigment=rng.choice((white,cream,white,accent))
            for i in range(11):
                s=t+(offset+rng.uniform(-.189,.186))/metres
                if outside:
                    p=inland(s,walk_w(s)+rng.uniform(.094,.606))
                else:
                    p=shore(s,rng.uniform(.526,.927))
                p-=origin+Z*.017
                h=rng.uniform(.241,.55)*(.922+.155*sin(j*1.31))
                rushes(p,.73*h,8,i==1)
                if i<7:
                    flower(p,h,pigment if i%3 else rng.choice(daisies),1 if i<3 else 0)
        mark_screened(mesh.plants('Wildflower patches',origin),origin,1.503)
        PLANTINGS.append(dict(origin=list(origin.xzy),angle=walk_dir(t),outside=outside,places=[]))
        PLANTINGS[-1]['origin'][2]*=-1.
    roadside_flowers(stops)

def roadside_flowers(stops):
    # Repeat the same detailed plant meshes on the two verges of the contour.
    # Position every bed on the terrain here. The player draws nearby instances.
    rng=random.Random(71239)
    for outer,count in ((False,963),(True,672)):
        bank=[g for g in PLANTINGS if g['outside']==outer]
        for i in range(count):
            t=(i+rng.uniform(.18,.82))*tau/count
            if abs(t-pi)>pi-.018 or any(abs(t-u)<.0066 for u in stops):continue
            if abs(t-3.07)<.215:continue
            if not outer and any(abs(t-u)<.0116 for u in (.424,1.327,2.472,3.47,4.16,5.885)):continue
            crest=.54+.25*sin(t*27.)+.14*cos(t*68.)+.07*sin(t*101.)
            if rng.random()> (.47 if outer else .72)+.46*crest:continue
            if outer:
                p=inland(t,walk_w(t)+rng.uniform(.327,.523))
                h=rng.uniform(.342,.584)+crest*.11
            else:
                p=shore(t,rng.uniform(.576,.71))
                h=rng.uniform(.792,1.046)+crest*.15
            q=rng.choice(bank)
            # The outer bank is nearly flat. The inner planting surface
            # slopes down to the lake, so scale across-slope more gently.
            p.z-=.021
            place=[p.x,p.z,-p.y,walk_dir(t)-q['angle'],rng.uniform(.714,1.16),h,rng.uniform(.758,.94)]
            q['places'].append([round(x,5) for x in place])
    print('Wildflower beds',sum(len(g['places']) for g in PLANTINGS),flush=True)
