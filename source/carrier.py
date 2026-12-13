"""Rear carrier, safety rail, fitted touring seat and articulated whale fluke."""
# The frame, rail and shoes use these same contact points.
SEAT_X=-.79
CATCH_X=-.574
CATCH_Z=.905
PAD_Z=.774
STEP_Z=.571
HOOK=V((-.908,-.012,.824))

def corners(c,d,w,n=10):
    x,y,z=c
    a,b=d
    return [V((x+(a-w)*sx+w*cos(t),y+(b-w)*sy+w*sin(t),z))
            for k,(sx,sy) in enumerate(((1,1),(-1,1),(-1,-1),(1,-1)))
            for t in ((k+j/n)*pi*.5 for j in range(n+1))]

def saddle_box(po):
    # Aluminium subframe with two pairs of under-rack clamps.
    for s in (-1,1):
        for x in (-.827,-.628):
            box('Bracket · clamp',(x,.071*s,.715),(.062,.035,.035),ocean,.008,po)
            for a in (-.021,.021):
                center=V((x+a,.091*s,.715))
                tube('Rack lock',[center-Y*.004*s,center+Y*.002*s],.0054,brass,po,6)
                ball('Roll-pin',center+.002*s*Y,(.0023,.0016,.0023),steel,po,12)
        tube('Seat rail',[(-.884,.117*s,.746),(-.886,.071*s,.723),(-.564,.071*s,.723),
                        (-.559,.109*s,.744)],.0092,ocean,po,14)
        tube('Triangulated stay',[(XR,.082*s,RW),(-.831,.092*s,.706)],.008,teal,po,14)
    for title,z,d,color,r in (('Shell',.739,(.363,.282,.041),ocean,.019),
                    ('Piping',.756,(.352,.274,.008),gum,.004),('Cushion',.762,(.342,.268,.024),padded,.011)):
        box('Touring seat · '+title,(SEAT_X+.049,0,z),d,color,r,po)
    for z,d,ma in ((.748,.002,brass),(.771,.0017,gum)):
        path=corners((SEAT_X+.049,0,z),(.176,.138),.026)
        tube('Cushion welt',path,d,ma,po,9,loop=True)
    # A curved shell with shaped side wings and an upholstered inset. The
    # shoulder straps pass through a slot below the nape.
    def back(u,v,offset=0.):
        t=(2*u-1)*1.325
        side=sin(t)
        r=.147-.013*v+.004*sin(v*pi)
        z=.741+.274*v-.022*side**4*v**6
        x=-.902-.048*v+.131*(1.-cos(t))+.022*side**4*(1.-v)
        return V((x+offset*cos(t),side*(r-offset),z))
    for m,inset,c,depth in ((ocean,-.005,0.,.013),(padded,.011,.054,.015)):
        def curve(u,v):
            p=back(c+(1.-2*c)*u,c+v*(1.-c*1.44),inset)
            if c:p+=X*.009*(sin(pi*u)*sin(pi*v))**.66
            return p
        thick(patch('Shell · wrap' if not c else 'Back · fitted leather',curve,80,33,m,po),depth)
        guide=[curve(0,k/25) for k in range(26)]+[curve(j/81,1.) for j in range(1,82)]+[curve(1.,1.-k/25) for k in range(1,26)]
        tube('Beaded seat trim',guide,.003 if c else .004,gum if c else ocean,po,10)
    for i in range(29):
        a=.087+.82*i/29
        tube('Saddle stitch',[back(a,.952,.012),back(a+.019,.952,.012)],.00063,sugar,po,6)
    for s in (-1,1):
        for v in (.251,.451,.705):
            pt=back(1. if s>0 else 0.,v,-.007)
            axis=V((.15,-s,0.)).normalized()
            ring('Rivet',pt,.0065,.00186,gold,po,axis,30,8)
            tube('Slotted screw',[pt-.001*axis,pt+.006*axis],.00455,steel,po,6)
        # Rounded side rails, handhold and a joint that follows the seat.
        a=[(-.855,.136*s,.867),(-.812,.154*s,.852),(-.774,.172*s,.83),
           (-.705,.176*s,.822),(-.674,.169*s,.791),(-.635,.127*s,.744)]
        tube('Seat · side bar',a,[.017,.019,.021,.018,.016,.014],ocean,po,24,steps=8)
        tube('Leather pad',[V(p)+Z*.017 for p in a[:4]],.0128,padded,po,20,steps=7)
        pt=V((-.649,.134*s,.755))
        tube('Release button',[pt-.012*s*Y,pt+.011*s*Y],.0124,brass,po,24)
        ring('Button rim',pt+.011*s*Y,.0096,.00097,gold,po,seg=24)
        ball('Button core',pt+.011*s*Y,(.007,.003,.007),marine,po,20)
    for sign in (-1,1):
        # Bent stanchions carry the bar outside both knees and the ruffle.
        path=[(-.657,.119*sign,.741),(-.623,.156*sign,.767),(-.594,.176*sign,.815),
              (-.575,.159*sign,.862),(-.586,.134*sign,.884)]
        tube('Outer safety post',path,[.012,.011,.012,.012,.011],ocean,po,21,steps=7)
        tube('Safety inlay',[V(p)+.0116*Y*sign for p in path],.000976,cove,po,8,steps=6)
    handhold=[(-.586,-.134,.882),(-.577,-.132,.898),(CATCH_X,-.122,CATCH_Z),
             (CATCH_X,-.097,CATCH_Z),(CATCH_X,0.,CATCH_Z),(CATCH_X,.097,CATCH_Z),
             (CATCH_X,.122,CATCH_Z),(-.577,.132,.898),(-.586,.134,.882)]
    tube('Support · wraparound bar',handhold,.0124,gum,po,32,steps=6)
    tube('Support · seam',[V(p)+V((.0121,0,.001)) for p in handhold[2:-2]],.00065,padded,po,6)
    for j in range(12):
        y=-.050+.0082*j
        tube('Support · stitch',[(CATCH_X+.0123,y,CATCH_Z+.003),(CATCH_X+.0123,y+.0047,CATCH_Z+.003)],.00048,sugar,po,6)
    for s in (-1,1):
        for y in (.1095,.1135):
            ring('Welt · hand grip',(CATCH_X,s*y,CATCH_Z),.01245,.00077,brass,po,seg=36,k=7)

def foot_guard(po,s):
    # Moulded spoke guards separate each foot from the wheel on both sides.
    x,y=-.612,.122*s
    def wall(f,g):
        bottom=STEP_Z-.014
        u=2*f-1
        return V((x+.095*u-.037*g,s*(.075+.021*u**4+.01*g),bottom+.188*g-.014*u*u*(1.-g)))
    thick(patch('Moulded guard',wall,40,18,ocean,po,s<0),.007)
    for side in (0,1):
        tube('Raised edge',[wall(side,k/24) for k in range(25)],.0057,ocean,po,12)
    for j in range(7):
        pts=[wall(.143+.106*j,.322+i*.061)+Y*s*.005 for i in range(9)]
        tube('Slotted trim',pts,.00296,cove,po,9,ratio=.58)
    box('Foot tray',(x,y,STEP_Z-.0095),(.189,.105,.019),ocean,.0081,po)
    box('Tray · grip mat',(x,y,STEP_Z-.002),(.181,.101,.005),rubber,.0022,po)
    tube('Leather foot tray edge',corners((x,y,STEP_Z),(.092,.048),.019),.00435,gum,po,11,loop=True)
    for j in range(15):
        p=V((x-.079+j*.011,y,STEP_Z+.00067))
        tube('Pad tread',[p-.041*Y,p+.041*Y],.00132,steel,po,7)
    tube('Step brace',[(x-.087,s*.16,STEP_Z-.007),(x-.086,s*.164,STEP_Z+.053),
                   (x-.095,s*.134,STEP_Z+.087),(x-.115,s*.101,STEP_Z+.135),
                   (-.756,s*.097,.73)],.0091,ocean,po,12,steps=4)
    tube('Tray button',[(x-.086,s*.161,STEP_Z+.045),(x-.086,s*.178,STEP_Z+.045)],.0081,brass,po,16)
    ball('Tray latch',(x-.086,s*.179,STEP_Z+.045),(.0053,.0024,.0053),steel,po,19)

def fluke():
    # A plush-looking whale tail in two colours emerges behind the seat.
    # Its hinge stays on the rear shell, away from the revolving wheel.
    po=anchor('DS · orca',HOOK,(0.,0.,0.))
    po['rig']='dsTail'
    shell_mat=paint_surface('Pacific silk · whale','286FC6',.154)
    path=interp([(0,0,.004,.037),(-.042,-.016,-.015,.044),
                 (-.092,-.035,-.01,.058),(-.147,-.052,.024,.055),
                 (-.184,-.061,.08,.043),(-.204,-.069,.128,.031),
                 (-.216,-.075,.156,.023),(-.222,-.079,.173,.014)],40)
    rows,colors=[],[]
    mid=[V(p[:3]) for p in path]
    for j,p in enumerate(mid):
        turn=(mid[min(j+1,len(mid)-1)]-mid[max(0,j-1)]).normalized()
        a=turn.cross(Y).normalized()
        b=a.cross(turn)
        r=path[j][3]
        row=[]
        f=j/(len(mid)-1)
        for t in angles(320):
            cor=cos(t)
            row.append(p+r*(a*cor+b*.79*sin(t)))
            blue=blend(paint('1F1B58'),paint('475ABC'),.751-.204*cos(t+.36)+.084*sin(t*2.)+.051*sin(f*9.1))
            dye=blend(blue,paint('D7D2F2'),smooth(.38,.424,cor)*(1-smooth(.7,.97,f)))
            # Pearly spots in the flanks. Pigment follows the surface and
            # never breaks the smooth silhouette against the water.
            side=min(t,tau-t)
            for along,centre,w,h in ((.372,1.353,.015,.077),(.413,1.541,.009,.055),(.447,1.375,.018,.097),
                                     (.513,1.45,.009,.058),(.547,1.774,.012,.078),(.584,1.512,.008,.053)):
                d=hypot((f-along)/w,(side-centre)/h)
                dye=blend(dye,paint('A7D7FF'),.824*smooth(1.24,.678,d))
            colors.append(dye)
        rows.append(row)
    colors.extend((colors[0],colors[-1]))
    painted(shell('Whale · tailstock',rows,shell_mat,po,caps='fan',flip=True),colors)
    # A single soft fork instead of two intersecting rounded roots.
    # Lift the ridge, fold the two trailing edges and taper both tips.
    station=[(-.149,.105,.0011),(-.14,.092,.0084),(-.117,.078,.021),
             (-.084,.062,.033),(-.056,.046,.038),(-.032,.021,.034),
             (-.017,.005,.029),(0,-.011,.022),(.017,.002,.028),
             (.032,.013,.031),(.054,.02,.027),(.074,.027,.0213),
             (.091,.038,.0137),(.107,.056,.0011)]
    sections=interp(station,8)
    def fin(i,t,out=0):
        x,z,r=sections[i]
        f=i/(len(sections)-1)
        # The near fin catches more light as the tail rises above the saddle.
        y=.364*x+.014*sin(f*5.7)-.004
        shape=.584+.114*sin(t)+.036*sin(pi*f)
        return mid[-1]+V((x,y-(r*shape+out)*cos(t),z+(r+out)*sin(t)))
    rows,colors=[],[]
    for i in range(len(sections)):
        row=[]
        for t in angles(48):
            row.append(fin(i,t))
            f=i/(len(sections)-1)
            c=blend(paint('27205E'),paint('4557B5'),.692+.29*sin(t)-.28*exp(-((f-.544)/.08)**2))
            c=blend(c,paint('6B94E6'),.43*smooth(.55,.94,sin(t))+.2*abs(2*f-1))
            colors.append(c)
        rows.append(row)
    colors.extend((colors[0],colors[-1]))
    painted(shell('Whale · fluke',rows,shell_mat,po,caps='fan',flip=True),colors)
    for s in (-1,1):
        for start,end in ((4,45),(69,100)):
            glint=[]
            edge=[]
            for i in range(start,end+1):
                u=(i-start)/(end-start)
                t=.85+.166*cos(3.*u)
                glint.append(fin(i,t if s<0 else pi-t,.00035))
                edge.append(.000094+.00082*sin(pi*u)**1.46)
            tube('Water glint',glint,edge,wave,po,9)
    return po

def child_seat():
    group(BIKE)
    po=anchor('DS · child seat')
    po['rig']='dsSeat'
    saddle_box(po)
    for s in (-1,1):foot_guard(po,s)
    fluke()
