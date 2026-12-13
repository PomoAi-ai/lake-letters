"""Lake landmarks. Keep one open sightline to the bell tower from the starting bend."""

def compass(a):
    return X*cos(a)+Y*sin(a)

def rail(B,r,h,base,posts,metal,sun,gate=False):
    for i in range(posts):
        angle=tau*i/posts
        p=compass(angle)*r+Z*base
        q=compass(angle+tau/posts)*r+Z*base
        B.branch(metal,p,p+Z*(h+.072),.033,.024,8)
        if gate and posts*5//8<=i<posts*7//8:continue
        for z,c in ((.088,metal),(h*.703,metal),(h,sun)):
            B.branch(c,p+Z*z,q+Z*z,.036 if z==h else .021,k=8)
        B.branch(metal,p.lerp(q,.5)+Z*.084,p.lerp(q,.5)+Z*(h*.701),.012,k=5)

def light_station(B):
    # Rubble plinth, limewashed shaft, clay bands, a brass and blue-glass lantern.
    def stage(h0,h1,r0,r1,c,n=32):
        B.branch(c,h0*Z,h1*Z,r0,r1,n)
    for z,h,r,R,c in (
        (-2.4,.12,3.18,3.18,'BE9B79'),(.12,.22,3.25,3.21,'FAE0AC'),
        (.22,.34,2.62,2.62,'DDB18D'),(.34,.46,2.46,2.46,'FFF1CF'),
        (.46,.85,1.862,1.821,'87675B'),(.85,1.041,1.88,1.839,'B39179'),
        (1.041,3.301,1.75,1.61,'FFF3D5'),(3.301,4.238,1.61,1.551,'E24828'),
        (4.238,6.833,1.551,1.39,'FFF2D4'),(6.833,7.757,1.39,1.333,'E64726'),
        (7.757,9.271,1.333,1.231,'FFEFCE'),(9.271,9.54,1.322,1.587,'E6BE88'),
        (9.54,9.608,1.614,1.645,'B06441'),(9.608,9.714,1.916,1.916,'862E24'),
        (9.714,9.811,1.946,1.946,'E3582D'),(9.811,10.265,1.047,1.024,'983F2C'),
        (10.265,10.36,1.097,1.094,'ECA846'),(10.36,11.787,1.,1.,'32667B'),
        (11.787,11.91,1.207,1.231,'9B3E2B'),(11.91,11.998,1.269,1.23,'EF6B39'),
        (11.998,12.562,1.23,.759,'D5351E'),(12.562,12.863,.759,.113,'F05223'),
        (12.863,13.634,.081,.041,'935B38')):
        stage(z,h,r,R,c)
    B.glob('FFE26A',Z*13.117,(.137,.137,.177),16,8)
    rail(B,1.821,.861,9.779,32,'562F32','E89643')
    for i,a in enumerate(angles(12)):
        axis=compass(a)
        B.branch('FFCB67',axis*1.013+Z*10.317,axis*1.013+Z*11.792,.036,k=8)
        point=compass(a+tau/24)*1.016+11.284*Z
        B.glob('FFF6BC',point,(.081,.081,.214),9,4)
        B.branch('FFC469',axis*1.236+Z*11.995,axis*.752+Z*12.571,.017,k=6)
        if i%3:continue
        # Inset windows with drip ledges and timber glazing bars.
        B.face(i//3)
        for z,r in ((1.993,1.706),(4.82,1.533),(8.083,1.327)):
            if i==0 and z<2.:
                B.block('9E5732',(0,-1.745,1.451),(1.075,.229,2.031))
                B.block('473B32',(0,-1.854,1.469),(.909,.069,1.839))
                for j in range(6):
                    B.block('26757A',((j-2.5)*.144,-1.892,1.445),(.133,.04,1.8))
                B.block('ECBB61',(.286,-1.93,1.416),(.122,.049,.065))
                B.arc(0,-1.89,2.395,.445,.137,('D0A072','F2C791'))
                B.block('456C6A',(0,-1.711,2.38),(.861,.31,.51))
                continue
            B.block('E9B984',(0,-r,z+.363),(.58,.196,.86))
            B.block('243E4C',(0,-r-.104,z+.372),(.421,.051,.732))
            B.block('FFFFDF',(0,-r-.13,z+.36),(.036,.067,.74))
            B.block('FFF6CD',(0,-r-.14,z+.391),(.41,.041,.031))
            B.block('FFDC9B',(0,-r-.112,z-.04),(.61,.226,.093))
        B.face()
    for a in angles(16):
        B.branch('C68A61',compass(a)*1.231+Z*8.972,compass(a)*1.743+9.636*Z,.083,.125,7)
    B.emit('Punta di sole · harbour light')

def rotunda(B):
    # Open octagonal bandstand with a seamed verdigris roof and filigree.
    green,lit='135456','358576'
    for z,h,r,R,c in (
        (-2.71,.08,4.496,4.496,'BE9E76'),(.08,.19,4.539,4.539,'EED59F'),
        (.19,.323,4.174,4.174,'D8AB7E'),(.323,.475,3.967,3.967,'F4CEA0'),
        (.475,.64,3.716,3.716,'FEEDC8'),(3.839,4.034,3.961,3.961,green),
        (4.034,4.12,4.143,4.148,'9D5B33'),(4.12,4.221,4.149,4.17,'FFCB62'),
        (4.221,4.732,4.217,2.657,'419580'),(4.732,5.623,2.657,.461,'267169'),
        (5.623,5.944,.461,.131,'21665C'),(5.944,6.91,.138,.043,'A8733A')):
        B.branch(c,Z*z,Z*h,r,R,8)
    B.glob('FAD467',Z*6.18,(.22,.22,.30),16,7)
    rail(B,3.479,1.023,.628,32,green,'BB814A',True)
    for i,a in enumerate(angles(8)):
        d=compass(a)
        p=d*3.476
        for z,h,r,c in ((.631,.86,.238,green),(.86,1.784,.166,lit),
                        (1.784,3.648,.105,green),(3.648,3.806,.162,'966037'),(3.806,3.96,.224,lit)):
            B.branch(c,p+Z*z,p+Z*h,r,k=12)
        for z,r in ((.86,.213),(1.71,.193),(1.795,.169),(3.626,.149)):
            B.branch('FFD16F',p+Z*z,p+Z*(z+.053),r,k=12)
        q=compass(a+pi/4)*3.476
        # Scrollwork springing between columns, clear of the central walkway.
        for j in range(21):
            def arc(k):
                t=pi*k/21
                return p.lerp(q,.5-.486*cos(t))+Z*(2.887+.94*sin(t))
            B.branch('19665C',arc(j),arc(j+1),.043,k=7)
            if j%2==0:
                pt=arc(j)
                B.branch('30735E',pt,V((pt.x,pt.y,3.90)),.018,k=5)
        key=arc(10)+Z*.019
        B.glob('F8CB58',key,(.12,.12,.156),10,5)
        for z0,z1,r0,r1 in ((4.21,4.747,4.194,2.668),(4.747,5.641,2.668,.478),(5.641,5.946,.478,.139)):
            B.branch('80B493',d*r0+Z*z0,d*r1+Z*z1,.039,k=8)
    B.emit('Concert promenade · copper roof')

def littoral_stone(B,p,r,seed):
    # Broken facets, lichen and small sun-facing planes.
    rng=random.Random(seed)
    w=r*rng.uniform(.53,1.06)
    h=r*rng.uniform(.43,.92)
    tone=paint(rng.choice(('C59469','BD9078','E4C59A','A68D7C','F1CB92')))
    moss=paint('A4B353') if seed%4==0 else paint('FFE6B3')
    size=7
    vs,fs,cs=[],[],[]
    for j,(s,z) in enumerate(((.838,-.81),(1.,.14),(.691,.74),(.302,.926))):
        for i,a in enumerate(angles(size)):
            u=a+seed+.172*sin(2*a+seed)+.04*j
            rough=s*rng.uniform(.813,1.12)
            vs.append(p+V((r*rough*cos(u),w*rough*sin(u),h*(z+.091*sin(3*u+j)+.144*cos(u+seed)))))
            cs.append(tone.lerp(moss,.08+j*.225)*(.601+.128*j+.123*cos(u)))
            if j:
                l=j*size+i
                m=j*size+(i+1)%size
                fs.append((l-size,m-size,m,l))
    fs.extend([tuple(reversed(range(size))),tuple(range(3*size,4*size))])
    B.add(cs,vs,fs)

def point_spray(B,root,tip,tone,rng):
    # Alternate folded leaves on a woody stem. The younger pair catches the sun.
    stem=tip-root
    size=stem.length
    along=stem.normalized()
    cross=Z.cross(along).normalized()
    B.branch(tree_mats[1],root,tip,.032*size,.009*size,4)
    count=9 if size>.41 else 7
    for j in range(count):
        f=.183+.816*j/(count-1)
        out=cross*((1 if j%2 else -1)*(1.-f*.66))+along*(.36+.54*f)
        out.z+=rng.uniform(-.421,.289)
        length=min(size,.537)*rng.uniform(.43,.73)
        width=Z.cross(out).normalized()*length*rng.uniform(.21,.362)
        hue=min(5,max(0,tone+rng.choice((-1,0,0,0,1))+int(j==count-1)))
        leafy_blade(B,tree_mats[hue],root+stem*f,out.normalized()*length,width)

def point_tree(B,r,wind,rng):
    # Long swept boughs. Forks carry separate bouquets, leaving windows onto the lake.
    h=1.99*r
    neck=Z*h*.417+wind*r*.167
    crown=Z*h*.953+wind*r*.49
    limb(B,[(-Z*.271,r*.139),(Z*.226,r*.118),(neck,r*.074),
            (neck.lerp(crown,.65)-.123*r*wind,r*.043),(crown,r*.009)],14,4)
    for j in range(7):
        u=compass(j*2.4)
        s=neck.lerp(crown,j*.064)
        elbow=s+r*(u*.31+Z*.43+wind*.124)
        end=elbow+r*(u*rng.uniform(.31,.57)+Z*rng.uniform(.237,.613)+wind*.25)
        limb(B,[(Z*.591,r*.081),(u*r*.093+Z*.129,r*.07),(u*r*.224-.108*Z,r*.009)],7,2)
        limb(B,[(s,r*.05),(elbow,r*.032),(end,r*.009)],8,3)
        for i in range(5):
            side=compass(i*2.4+j)
            base=elbow.lerp(end,.36+i*.16)
            q=base+r*(side*.31+wind*.127+Z*rng.uniform(.04,.28))
            limb(B,[(base,r*.018),(q.lerp(base,.49)-Z*r*.062,r*.013),(q,r*.003)],6,2)
            tone=2+int(i>=2)+int(j>3)
            for k in range(10):
                d=compass(k*2.4+i)+wind*.238+Z*rng.uniform(-.69,1.31)
                point_spray(B,q,q+r*d*rng.uniform(.153,.316),tone-int(d.z<0),rng)

def point_cypress(B,h,wind,rng):
    # Upright fans around a curved leader. Let sky show between the sprays
    # instead of closing the outline with an opaque core.
    phase=rng.uniform(0,tau)
    width=h*rng.uniform(.063,.084)
    def axis(f):
        return h*(Z*f+wind*(.05*f*f+.009*sin(f*7.)))
    limb(B,[(axis(f),h*r) for f,r in ((-.037,.023),(.027,.017),(.23,.013),
                                     (.62,.008),(.861,.0038),(.981,.0016))],10,3)
    dark,mid,lit=paint('154447'),paint('3C814F'),paint('BACA4B')
    for i in range(82):
        f=.117+i*.01049
        t=phase+2.4*i+rng.uniform(-.27,.27)
        u,v=compass(t),compass(t+pi/2)
        fan=width*sin(pi*f)**.73*(1.31-.682*f)*rng.uniform(.63,1.19)
        base=axis(f)
        shoulder=base+u*.51*fan+Z*h*.025
        B.branch(bark,base,shoulder,.039*fan,.012*fan,4)
        light=.33+.30*cos(t+.59)+.29*f+.12*sin(6*t+f*19)
        for j in range(9):
            side=rng.uniform(-.43,.43)
            spread=rng.uniform(.19,.68)
            p=shoulder.lerp(base,j/13.)
            tip=p+fan*(spread*u+side*v)+Z*min(h*(1.002-f),fan*rng.uniform(.92,2.26))
            edge=(v*cos(side*3)-u*sin(side*3))*fan*rng.uniform(.085,.215)
            pigment=blend(dark,mid,light+.32*spread+rng.uniform(-.25,.24))
            bright=blend(pigment,lit,.73*light+.26*spread)
            # Serrated margins, dark stems and a narrow sunlit ridge.
            vs,tones,fs=[p],[dark*.67],[]
            for k,(s,w) in enumerate(((.27,.79),(.47,1.),(.63,.64),(.81,.48))):
                c=p.lerp(tip,s)+u*fan*.097*sin(pi*s)
                vs.extend((c-edge*w+Z*fan*.1,c+u*fan*w*.082,c+edge*w+Z*fan*.05))
                tone=pigment.lerp(bright,s**1.72)
                tones.extend((tone*.71,tone,tone*.85))
                a=1+k*3
                if k:fs.extend(((a-3,a-2,a+1,a),(a-2,a-1,a+2,a+1)))
                else:fs.extend(((0,2,1),(0,3,2)))
            vs.append(tip)
            tones.append(bright)
            fs.extend(((10,11,13),(11,12,13)))
            B.add(garden_paint,vs,fs,tones)

def point_grasses(B,p,r,rng):
    # Short leaves at the roots, taller glints lifting out to the sides.
    for i in range(23):
        u=compass(i*2.4+p.x)
        v=Z.cross(u)
        size=r*rng.uniform(.27,.92)
        foot=p+r*u*rng.uniform(.021,.226)
        waist=foot+size*(u*.243+Z*.66)
        tip=foot+size*(u*rng.uniform(.32,1.37)+Z*rng.uniform(.48,1.22))
        width=size*v*rng.uniform(.021,.061)
        colour=canopy_tones[rng.choice((2,2,3,3,4))]
        B.add(garden_paint,[foot-width,foot+width,waist-.62*width,waist+.62*width,tip],
              [(0,1,3,2),(2,3,4)],[colour*.34,colour*.48,colour*.89,colour,colour.lerp(canopy_tones[5],.38)])

def point_fern(B,p,r,rng):
    # Arching rachis with opposite leaflets, tapering towards the end.
    for k in range(5):
        u=compass(k*2.4+p.y)
        v=Z.cross(u)
        length=r*rng.uniform(.62,1.14)
        start=p
        for i in range(1,9):
            f=i/8
            end=p+length*(u*.964*f+Z*(1.71*f-1.19*f*f))
            side=.009*length*v
            B.add(leaf,[start-side,start+side,end+side,end-side],[(0,1,2,3)])
            for sign in (-1,1):
                ray=length*(u*.119+sign*v*.22*sin(f*2.87)+Z*.069)
                mid=end+ray*.528
                pigment=tree_mats[2+int(i>=4)+int(k==2)]
                B.add(pigment,[end,mid-.044*length*u,end+ray,mid+.06*length*u+Z*length*.023],
                      [(0,1,2),(0,2,3)])
            start=end

def point_blossom(B,p,h,outward,m,rng):
    head=p+h*(Z+compass(rng.uniform(0,tau))*.26)
    B.branch(leaf,p,head,.0032,.0019,4)
    n=(Z+rng.uniform(.31,1.426)*outward+.58*compass(rng.uniform(0,tau))).normalized()
    x=n.cross(X).normalized()
    y=n.cross(x)
    r=h*rng.uniform(.085,.137)
    cup=m in (persimmon,poppy_edge)
    for i,t in enumerate(angles(5 if cup else 8)):
        d=(x*cos(t)+y*sin(t))*r*rng.uniform(.91,1.08)
        side=n.cross(d)*(.561 if cup else .217)
        rise=.46 if cup else .13
        tip=head+d+n*r*(rise+rng.uniform(-.082,.12))
        mid=head+.607*d+n*r*rise*.59
        pigment=blossoms[m]*rng.uniform(.831,1.)
        base=pigment.lerp(blossoms[honey],.553)
        B.add(garden_paint,[head,mid-side,tip-.53*side,tip+.07*n*r,tip+.53*side,mid+side,mid+.074*n*r],
              [(6,j,(j+1)%6) for j in range(6)],
              [base,pigment*.88,pigment,pigment,pigment,pigment*.92,pigment])
    # Keep petal, pollen and stem on one wind field so the tiny heads stay attached.
    rim=head+n*r*.167
    ring=[rim+r*.24*(x*cos(t)+y*sin(t)) for t in angles(7)]
    pollen=blossoms[cocoa if cup else sunny]
    B.add(garden_paint,[head,rim+n*r*.158,*ring],
          [(1,j+2,(j+1)%7+2) for j in range(7)]+[(0,(j+1)%7+2,j+2) for j in range(7)],
          [pollen*.52,pollen*1.17]+[pollen*(.71+.24*(i%2)) for i in range(7)])

def point_beds(a,span,k,rng):
    # Small drifts separated by grass. A short local origin keeps the stems intact
    # when the exporter quantizes the coordinates of each planting.
    sections=round((track(a+span)-track(a-span)).length*.8/10.)
    for i in range(sections):
        t=a+span*1.6*((i+.5)/sections-.5)
        origin=shore(t,.437)
        B=PlantMesh()
        radius=0.
        for j in range(8):
            s=t+span*1.6*((j+rng.random())/8-.5)/sections
            if shelf(s)<2. or rng.random()<.148:continue
            f=rng.uniform(.266,.558)
            root=shore(s,f)
            if k in (1,3) and (abs(s-a)<.014 or (root-shore(a,.388)).length<5.84):continue
            p=root-origin-Z*.061
            r=rng.uniform(.305,.666)
            radius=max(radius,hypot(p.x,p.y)+1.34*r)
            outward=-Z.cross(compass(walk_dir(s)))
            tone=rng.choice((2,2,3,3,4))
            for l in range(7):
                u=compass(l*2.4+s*26)
                bend=p+r*(u*rng.uniform(.25,.59)+Z*rng.uniform(.186,.629))
                B.branch(tree_mats[1],p,bend,r*.019,r*.013,4)
                for q in range(2):
                    d=u*.37+compass(l+q*2.4)*.37+Z*rng.uniform(.17,.83)
                    point_spray(B,bend,bend+r*d*.51,tone,rng)
            colour=rng.choice((white,cream,cream,lemon,poppy_edge,persimmon))
            for l in range(3):
                # Follow the sloping ledge under each sprig, including the steeper ends.
                start=shore(s+(l-1)*rng.uniform(.0006,.0022),f+rng.uniform(.004,.036))-origin-Z*.038
                point_grasses(B,start,r*(.632+.176*sin(27*s+2.1*l)),rng)
                if l!=1:point_fern(B,start,r*rng.uniform(.65,1.1),rng)
                for m in range(rng.randint(1,3)):
                    foot=start+r*.131*compass(2.4*m+l)
                    height=r*rng.uniform(.697,1.39)*(1. if l==1 else .73)
                    point_blossom(B,foot,height,outward,colour if l==1 or m==0 else white,rng)
        if radius:mark_screened(B.plants('Flowering hedges',origin),origin,radius)

    # Two low, broken crescents beside the stonework. Leave the entrance and
    # the open centre of each lawn clear when seen from the promenade.
    if k in (1,3):
        B=PlantMesh()
        origin=shore(a,.388)
        along=compass(walk_dir(a))
        outward=-Z.cross(along)
        radius=3.25 if k==1 else 4.54
        for _ in range(181):
            s=a+rng.uniform(-.033,.033)
            p=shore(s,rng.uniform(.37,.50))-origin-Z*.042
            x,y=p.dot(along),p.dot(outward)
            if y<.41 or abs(x)<1.45 or not radius+.49<hypot(x,y)<radius+2.31+.64*sin(x*1.8):continue
            h=rng.uniform(.224,.483)
            point_grasses(B,p,h,rng)
            if rng.random()<.57:point_fern(B,p,h,rng)
            for j in range(3):
                foot=p+.11*compass(j*2.4)
                point_blossom(B,foot,h*rng.uniform(.73,1.29),outward,rng.choice((cream,white,lemon,poppy_edge)),rng)
        mark_screened(B.plants('Terrace · summer border',origin),origin,radius+3.1)

def headlands():
    group(VILLAGE)
    rng=random.Random(59703)
    # A narrow setback below keeps low branches out of the cycle path.
    for k,(a,span,_) in enumerate(HEADLANDS):
        center=shore(a,.388)
        if k in (1,3):
            base=V((center.x,center.y,track(a).z+.421))
            B=Riviera(base,walk_dir(a))
            if k==1:light_station(B)
            else:rotunda(B)
        B=Riviera(center)
        for j in range(round(340*span/.181)):
            t=a+span*rng.uniform(-1.,1.)
            distance=rng.uniform(.048,.264)
            p=shore(t,distance)-center
            r=rng.uniform(.146,.598)
            if j%8==0:r*=2.26
            if shelf(t)<3.1:r*=.347
            littoral_stone(B,p-.15*r*Z,r,j+273*k)
        B.emit('Stone beach')
    group(GARDEN)
    for k,(a,span,_) in enumerate(HEADLANDS):
        point_beds(a,span,k,random.Random(5432+k))
        rng=random.Random(2818+k)
        planted=[]
        for j,v in enumerate((-.64,-.344,-.257,.216,.504,.692)):
            t=a+span*(v+rng.uniform(-.036,.036))
            if shelf(t)<5.2 or (k in (1,3) and abs(v)<.305):continue
            f=rng.uniform(.307,.466)
            foot=shore(t,f)
            if any((foot-p).length<2.85 for p in planted):continue
            planted.append(foot)
            B=PlantMesh()
            wind=-compass(walk_dir(t))
            detail=random.Random(1309+10*k+j)
            if (j+k)%3:
                h=rng.uniform(6.14,12.42)
                point_cypress(B,h,wind,detail)
                radius=h*.103
            else:
                r=rng.uniform(1.88,3.19)
                point_tree(B,r,wind,detail)
                radius=r*.414
            for l in range(7):
                p=shore(t+detail.uniform(-.002,.002),f+detail.uniform(-.019,.057))-foot-Z*.051
                point_grasses(B,p,detail.uniform(.22,.637),detail)
                if l%2:point_fern(B,p,.464,detail)
            mark_screened(B.plants('Point · windbreak',foot),foot,radius)
