"""Marine velvet dress, a pleated bib, a white apron and Mary Janes."""
def stocking(po,s):
    # The shorter inside seam and fuller toe box give each shoe a left and right.
    x,y,z=-.611,.122*s,STEP_Z+.00162
    ankle=V((x-.033,y,z+.063))
    knee=V((-.599,s*.112,.817))
    hip=V((SEAT_X,s*.046,PAD_Z+.048))
    tube('Knit · thigh',[hip,hip.lerp(knee,.21)+.012*Z,hip.lerp(knee,.58)+.011*Z,knee-.018*X,knee+.014*X],
           [.053,.057,.05,.042,.033],shade,po,42,steps=7)
    # Round knee and taper through the ankle, with shallow folds behind it.
    points=[(ankle-.017*Z,.021),(ankle,.023),(ankle+.029*Z,.0237),
            (ankle+.059*Z+.002*X,.0279),(ankle+.073*Z+.014*X,.0321),
            (ankle+.101*Z+.021*X,.0337),(knee-.052*Z-.007*X,.032),
            (knee-.031*Z,.0368),(knee-.014*Z,.04),(knee,.041),
            (knee+Z*.018-.006*X,.035),(knee+Z*.036-.013*X,.019),
            (knee+Z*.039-.016*X,.006)]
    tube('Knit · calf',[p for p,r in points],[r for p,r in points],shade,po,44,steps=6,ref=Y)
    for h,d in ((.014,.0261),(.023,.0258),(.033,.0255)):
        ring('Ankle · rib',ankle+h*Z,d,.0014,shade,po,axis=Z,seg=40,k=9)
    sock=[(ankle+Z*q,r) for q,r in ((-.017,.024),(.003,.027),(.031,.0248),(.037,.0252))]
    tube('Ribbed sock',[p for p,r in sock],[r for p,r in sock],shade,po,40,steps=5)
    def sole_point(t,scale,h):
        c,b=cos(t),sin(t)
        return V((x+.079*scale*c,y+scale*(.036+.0046*c-.0042*cos(2*t))*b+s*.0026*c,z+h+.0048*max(0.,c)**3))
    for title,col,rows in (
        ('Gum sole',sole,[(.891,0.),(.974,.0014),(.992,.0044)]),
        ('Sole · piping',deep,[(.974,.0041),(1.014,.0061),(1.017,.0124),(.987,.0173)]),
        ('Vamp',shoewax,[(.951,.0152),(.988,.0176),(.981,.0277),(.861,.0394),(.732,.0431)])):
        shell(title,[[sole_point(t,k,h) for t in angles(80)] for k,h in rows],col,po,caps=True,sub=1)
    tube('Sole · vulcanised line',[sole_point(t,1.014,.008) for t in angles(81)],.00066,marine,po,6,loop=True)
    tongue=[]
    for u,w,h in [(-.067,.016,.065),(-.062,.024,.081),(-.048,.028,.077),(-.029,.035,.074),
                  (-.008,.036,.069),(.007,.036,.063),(.024,.033,.049),(.038,.031,.044),
                  (.056,.028,.043),(.067,.021,.039),(.074,.012,.031),(.076,.003,.025)]:
        tongue.append([V((x+u,y+w*cos(t)+.003*s,z+.019+(h-.019)*(.5+.5*sin(t)))) for t in angles(34)])
    shell('Mary Janes · upper',tongue,shoewax,po,caps=True,sub=1)
    ball('Patent toe',(x+.053,y+.004*s,z+.0285),(.0264,.032,.0169),shoewax,po,40)
    welt=[]
    for t in angles(44):
        welt.append(V((ankle.x+.0367*cos(t),y+.0329*sin(t),z+.0718-.007*cos(t))))
    tube('Taped heel',welt,.0025,deep,po,11,loop=True)
    # Patent strap sewn into both sides, a tiny buckle and reflection.
    strap=[ankle+V((-.013,-.033,-.016)),ankle+V((-.004,-.036,.001)),
           ankle+V((.021,-.032,.012)),ankle+V((.028,.0,.017)),
           ankle+V((.021,.032,.012)),ankle+V((-.004,.036,.001)),ankle+V((-.013,.033,-.016))]
    tube('Bar shoe · strap',strap,.008,shoewax,po,14,steps=6,ref=X,ratio=.29)
    at=ankle+V((.013,.038*s,.009))
    box('Mary Jane · clasp',at,(.018,.004,.019),brass,.0016,po,(.166*s,-.26,0.))
    box('Clasp · insert',at+.002*s*Y,(.0127,.004,.0133),deep,.0012,po,(.166*s,-.26,0.))
    ball('Silver bar',at+.005*Y*s,(.0024,.0007,.008),gold,po,14)
    ball('Shoe · glints',(x+.061,y-.007,z+.045),(.0068,.0034,.00092),luster,po,19,M.Rotation(.19,3,'Y'))
    ball('Shoe · pin',(x+.061,y+.002,z+.045),(.00198,.0019,.001),luster,po,15)

def whale_skirt(po):
    # Double circular hem, rising in front over both knees. Five silk folds
    # gather behind each thigh, then turn back below the seat belt.
    def drape(t,f,b=0.,under=0):
        c,q=cos(t),sin(t)
        v=t+.128*f*sin(3*t+.77)
        r=(.0094*cos(12*v)+.0027*cos(23*v+.53))*f**1.28
        r+=b-.004*under
        flare=.047+.074*f+.052*f*max(0.,c)**.47+r
        x=SEAT_X+.014+.077*f+flare*c
        y=(.066+.073*f+r+.009*f*max(0.,c))*q
        z=.906-.049*f-.038*f*f+.045*f*sin(pi*f)+.049*c*max(.0,c)*f
        z+=.009*f**1.4+.031*f*max(0.,cos(abs(atan2(q,c))*2-1.06))**6*max(0,c)
        z+=.015*f*cos(2*t)*max(0.,-c)+.0064*cos(12*v+.3)*f**1.61
        # Break the front line over the individual knees.
        z-=.019*f**3*exp(-((abs(q)-.01)/.267)**2)*max(.0,c)
        z-=under*(.012+.006*f)
        if under:
            z-=.0049*cos(41*t+f)
            y+=.0052*sin(41*t+f)
        return V((x,y,z)),r
    dye=paint_surface('Velvet · pleats','252656',.072)
    for layer,levels in [(0,[0,.064,.164,.31,.48,.62,.739,.816,.89,.968,1]),
                         (1,[.668,.756,.838,.91,.965,1.])]:
        rows,colors=[],[]
        for f in levels:
            row=[]
            for t in angles(252):
                p,r=drape(t,f,under=layer)
                row.append(p)
                tone=blend(paint('1B1642'),paint('484786'),.378+r*39+.19*cos(t))
                colors.append(blend(paint('F9DCC8'),paint('FFF9F1'),.53+46*r) if layer else tone)
            rows.append(row)
        dress=shell('Tide · fluted skirt' if not layer else 'Chantilly hem',rows,dye,po,sub=1,flip=True)
        thick(painted(dress,colors),.00141)
    for f,r,m in ((.872,.00124,gum),(.903,.00065,brass),(.99,.00128,deep)):
        tube('Velvet · edging',[drape(t,f,.00167)[0] for t in angles(243)],r,m,po,9,loop=True)
    tube('Lace · edging',[drape(t,.989,.00045,1)[0] for t in angles(377)],.0016,sugar,po,9,loop=True)
    return drape


def whale_mark(po,coord):
    """Small blue whale, conformed to both the apron and the cup."""
    def patch_oval(label,cx,cy,rx,ry,roll,material,layer):
        vs=[coord(cx,cy,layer)]
        faces=[]
        n=36
        for j in range(1,9):
            for k,t in enumerate(angles(n)):
                x,y=rx*cos(t)*j/8,ry*sin(t)*j/8
                vs.append(coord(cx+x*cos(roll)-y*sin(roll),cy+x*sin(roll)+y*cos(roll),layer))
                a,b=1+n*(j-1)+k,1+n*(j-1)+(k+1)%n
                faces.append((0,a,b) if j==1 else (a-n,a,b,b-n))
        return geom(label,vs,faces,material,po)
    patch_oval('Whale · belly',-.216,-.132,.735,.525,-.168,marine,.0001)
    for side in (-1,1):
        patch_oval('Whale · flippers',.756+.157*side,.213,.227,.111,.56*side,marine,.00016)
        patch_oval('Whale · spout',-.301+.167*side,.706,.159,.079,.522*side,azure,.00014)
    patch_oval('Whale · eye',-.592,-.11,.063,.054,0.,sugar,.00039)
    tube('Whale · tail',[coord(x,y,.00019) for x,y in ((.15,-.36),(.514,-.295),(.697,-.17),(.765,.136))],
         [.00227,.00156,.00114,.00078],marine,po,12,steps=5)
    tube('Foam',[coord(-.305,.39,.00017),coord(-.309,.545,.00017)],.00057,marine,po,8)

def dress_apron(po,skirt):
    def across(t,f):
        a=(t*2.-1.)*(.92-.14*f)-.596
        a+=.044*f*cos(7*t)
        h=(.851-.126*abs(t*2.-1.)**5)*f
        x=skirt(a,h,b=.0056)[0]
        x.z+=.0097+.006*f*sin(t*pi)-.0028*cos(t*12.6*pi)*f
        return x
    thick(patch('Apron · flared silk',across,146,66,sugar,po,True),.0024)
    path=[]
    path.extend(across(0,j/43) for j in range(43))
    path.extend(across(k/116,1.) for k in range(116))
    path.extend(across(1.,1.-j/43) for j in range(44))
    def lace(k,u):
        i=round(k*(len(path)-1))
        p=path[i]
        across=(path[min(len(path)-1,i+1)]-path[max(0,i-1)]).normalized()
        edge=across.cross(Z).normalized()
        return p+u*(.009+.0032*cos(tau*29*k))*edge+Z*(.0025*sin(tau*29*k)-.0026)*u
    thick(patch('Apron · scallops',lace,len(path)-1,6,sugar,po),.0016)
    tube('Eyelet hem',path,.00141,fade,po,8)
    tube('Needlework',[across(j/91,.933)+.0019*Z for j in range(92)],.00071,fade,po,7)
    def emblem(u,v,d):
        return across(.417+.163*u,.7-.161*v)+(.0033+d)*Z
    whale_mark(po,emblem)
    # Delicate white back knot resting on the seat.
    xyz=V((-.952,-.061,.914))
    frame=M.Rotation(rad(224),3,'Z') @ M.Rotation(-.127,3,'X')
    periwinkle_bow(po,xyz,frame,.048,sugar)
    tube('Apron · belt',[(x,y,.917) for x,y in ((-.863,-.084),(-.851,-.135),(-.875,-.132),(-.924,-.106),
        (-.95,-.073),(-.964,-.015),(-.956,.058),(-.921,.108),(-.86,.134),(-.844,.129),(-.86,.091))],.0125,sugar,po,14,ref=Z,ratio=.249,steps=8)
    for s in (-1,1):
        mount=V((-.853,.137*s,.917))
        box('Seat · ribbon keeper',mount,(.026,.008,.031),brass,.0038,po,(0.,0.,s*.246))
        box('Seat · keeper inlay',mount+.0041*s*Y,(.021,.004,.025),webbing,.0012,po,(0.,0.,s*.246))
        ball('Rivet · pearl',mount+.007*s*Y,(.0058,.002,.0058),gold,po,19)
        def tail(f,u):
            t=2*u-1.
            v=s*(.019*f+.063*smooth(.142,1.124,f))
            d=(.017-.004*f)*t
            # Curl across the upper side of the chair, clear of the tail.
            return xyz+frame@V((.006+.007*sin(f*4.17)+d*.46*s-.014*f,
                             v+d,.003-.055*f+.012*f**6*(1.-abs(t))-.002*t*cos(f*6.9)))
        thick(patch('Apron · ties',tail,43,14,sugar,po),.00193)
        tube('Silk selvedge',[tail(k/43,.93)+frame@X*.00127 for k in range(44)],.00058,fade,po,7)

def bodice():
    po=anchor('DS · pearl and marine',K_ROOT,(0.,0.,K_ANGLE))
    po['rig']='dsSuit'
    loft('Velvet bodice',[(-.17,0,0,.05,.061),(-.113,0,0,.056,.066),(-.086,0,0,.063,.069),
         (-.055,0,0,.069,.089),(-.01,0,0,.061,.102),(.011,0,0,.05,.083),(.022,0,0,.044,.066)],
         deep,po,k=66,sub=2)
    loft('Neck',[(-.015,0,0,.053,.045),(.023,0,0,.04,.036),(.056,0,0,.036,.035),(.08,0,0,.051,.047)],baby,po,sub=2)
    # Angle the white bib towards the face. Parallel pintucks run behind
    # the pearl buttons. The ruffles are sewn onto each outer edge.
    def bib(t,f):
        a=t*2.-1.
        width=.052+.024*sin(f*pi)
        d=.052+.021*sin(f*2.71)-.019*a*a
        return V((d+.0014*cos(7.*pi*a),a*width,.025-.121*f-.007*(1.-a*a)))
    thick(patch('Blouse · bib',bib,116,38,sugar,po,True),.0035)
    for j in (-3,-2,-1,0,1,2,3):
        tube('Pintuck',[bib(.5+j*.141,k/36)+.00194*X for k in range(37)],.000581,fade,po,7)
    for s in (-1,1):
        def edge(t,f):
            q=bib(.5+.499*s,f)
            width=smooth(.198,.542,f)
            gather=.0051*cos(f*18*pi+.74*t)+.018+.011*(1-width)
            return q+V((t*gather,s*t*(.009+.015*width+.0039*cos(18*pi*f)),.0039*sin(18*pi*f)))
        thick(patch('Blouse · Valenciennes',edge,9,129,sugar,po,s>0),.00165)
        tube('Ruffle · rolled hem',[edge(1.,k/126) for k in range(127)],.00153,sugar,po,7)
        a=V((.041,.019*s,.018))
        ball('Peter Pan collar',a,(.016,.034,.017),sugar,po,32,M.Rotation(-.38*s,3,'Z'))
        def ribbons(t,f):
            a=t*2-1.
            return V((.083+.0017*cos(t*pi),s*(.009+.022*f+.01*a),
                        .009-.046*f+.009*f**7*(1.-abs(a))))
        thick(patch('Satin · tie',ribbons,18,31,deep,po,s<0),.0016)
        tube('Bow piping',[ribbons(j/32,.947)+.001*X for j in range(33)],.00063,gum,po,6)
    for i in range(3):
        p=bib(.5,.469+.163*i)+.00196*X
        ball('Pearl button',p,(.0023,.0037,.0037),deep,po,19)
        ball('Thread',p+.00241*X,(.00036,.00066,.00042),luster,po,9)
    periwinkle_bow(po,V((.077,0.,-.0006)),M.Identity(3),.0363,deep)
    ball('Pearl bezel',(.092,0,0),(.0046,.0116,.0116),brass,po,20)
    ball('Pearl',(.095,0,0),(.0041,.0087,.0087),fade,po,27)
    ball('Nacre',(.099,.001,.003),(.00087,.00238,.0023),luster,po,15)
    loft('Cummerbund',[(-.125,0,0,.063,.078),(-.12,0,0,.066,.081),(-.103,0,0,.068,.077),
         (-.085,0,0,.075,.079),(-.082,0,0,.076,.081)],deep,po,k=66,sub=1)
    for s in (-1,1):
        for h,x in ((-.092,.064),(-.108,.061)):
            ball('Fastener · brass',(x,.034*s,h),.0043,brass,po,19)
        harness=[(-.101,.069*s,-.022),(-.062,.065*s,.012),(-.032,.062*s,.027),
                 (.004,.069*s,.03),(.054,.065*s,.022),(.072,.054*s,-.009),
                 (.076,.046*s,-.047),(.073,.028*s,-.085),(.069,.018*s,-.109)]
        tube('Diagonal webbing',harness,.0124,webbing,po,14,steps=8,ref=Y,ratio=.153)
        for j in (-1,1):
            tube('Taped edge',[V(p)+.0107*Y*j+.00178*X for p in harness],.00064,cove,po,7,steps=8)
        box('Slide · metal',(.078,.046*s,-.046),(.005,.032,.019),steel,.0021,po,(.273*s,0,0))
        box('Slide · centre',(.081,.046*s,-.046),(.003,.021,.012),webbing,.0016,po,(.273*s,0,0))
        tube('Lap belt',[(-.06,.093*s,-.113),(.012,.079*s,-.105),(.055,.061*s,-.103),(.072,0,-.112)],
             .012,webbing,po,13,steps=8,ref=Z,ratio=.232)
    box('Harness buckle',(.074,0,-.103),(.017,.045,.023),steel,.0031,po)
    box('Harness release',(.084,0,-.103),(.006,.033,.014),marine,.0026,po)

def little_maid():
    group(BODY)
    po=anchor('DS · hem and shoes')
    po['rig']='dsSuit'
    for s in (-1,1):
        stocking(po,s)
        tea_sleeves(s)
    dress_apron(po,whale_skirt(po))
    bodice()
