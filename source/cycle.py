def wheel(x):
    position=V((x,0,RW))
    name='Front' if x>0 else 'Rear'
    hub=anchor(name+' · road wheel',position)
    hub['rig']='frontWheel' if x>0 else 'rearWheel'
    ring(name+' tire',O,RW-.023,.023,rubber,hub,seg=128,k=24)
    ring(name+' bead',O,.282,.0118,rim,hub,seg=144,k=18)
    for s in (-1,1):
        ring(name+' sidewall',Y*.0105*s,.303,.01535,sidewall,hub,seg=128,k=16)
        ring('Twin coach line',Y*.021*s,.316,.00115,leather,hub,seg=112,k=8)
        ring('Spun brake track',Y*.01*s,.279,.0053,rim,hub,seg=144,k=10)
        ring('Flange',Y*.028*s,.0205,.0034,steel,hub,seg=32)
        tube('Axle locknut',[Y*.055*s,Y*.075*s],.0115,brass,hub,6)
        tube('Hub flange',[Y*.026*s,Y*.031*s],.022,rim,hub,28)
    tube('Axle',[-Y*.075,Y*.075],.007,steel,hub,18)
    tube('Hub barrel',[-Y*.037,Y*.037],.014,rim,hub,24)
    for i,t in enumerate(angles(32)):
        p=V((cos(t),0,sin(t)))
        a=t+(.72 if (i//2)%2 else -.72)
        q=V((.02*cos(a),.029*(-1)**i,.02*sin(a)))
        tube('Laced spoke',[q,.279*p],.00132,rim,hub,9)
        tube('Nipple',[.265*p,.279*p],.00215,steel,hub,8)
    tube('Valve',[V((.177,0,-.177)),V((.198,0,-.198))],.0033,brass,hub,10)
    a,b=(-.11,2.76) if x>0 else (.25,3.26)
    ts=[a+(b-a)*j/66 for j in range(67)]
    def fender(t,q):
        r=RW+.021-.009*q*q
        return position+V((r*cos(t),.033*q,r*sin(t)))
    rows=[[fender(t,q/5) for q in range(-5,6)] for t in ts]
    fs=[]
    for i in range(len(rows)-1):
        for j in range(10):
            u=i*11+j
            fs.append((u,u+1,u+12,u+11))
    thick(geom(name+' enamel mudguard',sum(rows,[]),fs,teal),.0033)
    for q in (-.98,.98):
        tube('Mudguard piping',[fender(t,q) for t in ts],.0025,mint,sides=8)
        for t in ((.29,1.05) if x>0 else (2.26,2.94)):
            tube('Mudguard stay',[position+V((0,.057*q,0)),fender(t,q)],.00275,steel,sides=8)
    for t in (a,b):
        tube('Rolled tip',[fender(t,q/5) for q in range(-5,6)],.0028,brass,sides=8)
    if x<0:
        stop=mat('Tail reflector','D92D23',.22,.22,e=.12)
        ball('Stay reflector',fender(2.97,0),(.013,.027,.036),stop,rot=(0,.17,0))
def running_gear():
    group(WHEELS)
    for x in (XF,XR):wheel(x)
    end=V((XR,-.051,RW))
    c=CRANK-Y*.05
    tube('Bottom bracket',[CRANK-Y*.069,CRANK+Y*.069],.032,steel,sides=40)
    sprocket=anchor('Rear sprocket')
    sprocket['rig']='rearWheel'
    crank=anchor('Chainring and cranks')
    crank['rig']='crank'
    for gear,cp,r,teeth in [(sprocket,end,.045,18),(crank,c,.093,38)]:
        ring('Sprocket',cp,r-.007,.009,steel,gear,seg=80)
        ring('Polished chainring',cp-Y*.006,r-.009,.005,rim,gear,seg=80)
        for i,t in enumerate(angles(teeth)):
            v=V((cos(t),0,sin(t)))
            box('Sprocket tooth',cp+v*(r+.001),(.009,.007,.007),steel,.001,gear,rot=(0,-t,0))
        for t in angles(5):
            u=V((cos(t),0,sin(t)))
            tube('Spider',[cp,cp+u*(r-.01)],.0085,rim,gear,sides=12)
            ball('Chainring bolt',cp+u*(r-.017)-Y*.007,.004,brass,gear,res=10)
    chain=[]
    for point,r,ta,tb in ((end,.049,pi/2,3*pi/2),(c,.097,-pi/2,pi/2)):
        chain.extend(point+V((r*cos(ta+(tb-ta)*i/24),0,r*sin(ta+(tb-ta)*i/24))) for i in range(25))
    tube('Chain',chain,.005,steel,sides=8,loop=True)
    for side,a,b in [('chainBottom',chain[24],chain[25]),('chainTop',chain[49],chain[0])]:
        run=anchor('Chain pins')
        run['rig']=side
        for j in range(32):
            v=a.lerp(b,(j+.5)/32)-Y*.004
            ball('Chain pin',v,(.0025,.0019,.0025),rim,run,res=8)
    # The curved enamel chain case sits outside the chain and underneath the crank.
    def guard_edge(f):
        path=[end+V((-.021,-.012,.033+.022*f)),end+V((.008,-.012,.025+.037*f)),
              end.lerp(c,.58)+V((0,-.012,.053+.038*f)),c+V((-.091,-.013,.053+.058*f))]
        for j in range(27):
            t=pi/2-1.733*j/26
            path.append(c+V((cos(t)*(.072+f*.041),-.013,sin(t)*(.072+f*.041))))
        return path
    bottom,top=guard_edge(0),guard_edge(1)
    strip=geom('Enamel chain case',bottom+top,[(i,i+1,i+1+len(bottom),i+len(bottom)) for i in range(len(bottom)-1)],teal)
    thick(strip,.0032)
    tube('Case bead',top,.0027,teal,sides=9)
    tube('Case border',bottom,.0024,teal,sides=9)
    tube('Case coach line',[p-.0035*Y for p in guard_edge(.78)],.0016,mint,sides=8)
    for f in (1,2,25):
        ball('Case rivet',guard_edge(.36)[f]-.0033*Y,(.0048,.0028,.0048),brass,res=12)
    for s in (-1,1):
        p=pedal(s)
        # A narrow forged section clears the chain case and the inside welts of the shoes.
        a=CRANK+Y*(s*.0745)
        b=V((p.x,a.y,p.z))
        tube('Polished crank',[a,a.lerp(b,.34),b],[.0056,.0044,.0049],rim,crank,sides=16,steps=4,ref=Y,ratio=2.9)
        ball('Crank pin',a,(.019,.0063,.019),brass,crank)
        tube('Pedal axle',[b,p+Y*s*.054],.006,steel,crank,sides=12)
        plat=anchor("Pedal pivot",p,(0,pitch(s),0))
        plat['rig']=pedal_rig(s)
        box('Platform pedal',O,(.085,.110,.018),steel,.005,plat)
        for i in (-1,1):
            box('Pedal reflector',X*i*.042,(.004,.067,.009),sunny,.001,plat)
            box('Pedal rubber',X*i*.031+Z*.009,(.019,.102,.006),rubber,.002,plat)
        box('Pedal end',Y*s*.054,(.065,.005,.012),brass,.002,plat)

def frame():
    global root
    group(BIKE)
    aft=V((XR,0,RW))
    front=V((XF,0,RW))
    seat=V((-.252,0,.824-SADDLE_DROP))
    crown=V((.435,0,.659))
    steering=V((.390,0,.838))
    tube('Seat tube',[CRANK,seat],[.024,.0185],teal,sides=28)
    tube('Seat pillar',[CRANK.lerp(seat,.78),seat],.014,rim,sides=28)
    tube('Seat collar',[CRANK.lerp(seat,.77),CRANK.lerp(seat,.81)],.024,brass,sides=28)
    for s in (-1,1):
        tab=aft+Y*s*.06
        tube('Chain stay',[tab,tab.lerp(CRANK,.66)+.042*Y*s,CRANK+Y*s*.021],[.011,.014,.017],teal,steps=6,sides=18)
        tube('Seat stay',[tab,tab.lerp(seat,.62)+.019*Y*s,CRANK.lerp(seat,.755)+Y*.014*s],[.012,.011,.013],teal,steps=5,sides=16)
        fork=[front+Y*.054*s,V((.496,.053*s,.424)),V((.454,.048*s,.596)),V((.441,.043*s,.669)),V((.432,.029*s,.686)),V((.431,0,.689))]
        tube('Raked fork',fork,[.011,.014,.018,.019,.019,.018],teal,steps=4,sides=20)
        tube('Fork flash',[fork[0]+Y*s*.011,fork[1]+Y*.014*s,fork[2]+Y*.017*s],.0022,mint,steps=6,sides=8)
    tube('Headset',[crown,steering],.025,teal,sides=32)
    tube('Stem',[steering,V((.372,0,.904)),V((.365,0,.929))],.0145,rim,sides=24,steps=4)
    for t in [.08,.18,.89,1]:
        tube('Head lug',[crown.lerp(steering,t-.025),crown.lerp(steering,t+.025)],.027,brass,sides=32)
    for j in (0,1):
        h=[CRANK.lerp(seat,.195*j),V((.064,0,.334+.096*j)),V((.21,0,.453+j*.115)),V((.341,0,.646+.098*j)),crown.lerp(steering,.24+.54*j)]
        tube('Swan neck' if j==0 else 'Mixte rail',h,.0245 if j==0 else .015,teal,steps=8,sides=24)
        for s in (-1,1):
            tube('Painted pinstripe',[v+Y*s*(.0242 if j==0 else .0148) for v in h],.0017,mint,steps=8,sides=8)
    for s in (-1,1):
        g=grip(s)
        pivot=M.Translation(g)@sweep(s).to_4x4()@M.Translation(-g)
        bar=[(.365,0,.929),(.377,.039*s,.953),(.355,.089*s,.985),(.307,.135*s,.984)]
        bar.extend(pivot@(g+Y*s*dist) for dist in (-.094,-.061,.004,.071))
        tube('Touring bar',bar,.012,rim,steps=7,sides=32)
        root=anchor('Swept-back grip')
        root.matrix_basis=pivot
        tube('Honey leather grip',[g-Y*s*.068,g+Y*s*.075],.0175,ochre,sides=48)
        for j in [-.065,.071]:
            a=g+Y*s*j
            tube('Grip ferrule',[a,a+Y*s*.007],.0188,brass,sides=44)
            for off in (.0006,.0058):
                ring('Rolled ferrule',a+Y*s*off,.0186,.00074,gold,axis=Y,seg=44,k=7)
        cap=g+Y*s*.0786
        ring('Turned end',cap,.0139,.0016,sole,axis=Y,seg=48,k=10)
        ring('End inlay',cap,.0109,.00057,gold,axis=Y,seg=48,k=6)
        ball('Grip bolt',cap,(.0064,.0019,.0064),brass,res=24)
        tube('Slot',[cap+Y*s*.0016-X*.003,cap+Y*s*.0016+X*.003],.00054,steel,sides=8)
        for i in range(3):
            a=g+Y*s*(.048+.007*i)
            ring('Grip welt',a,.0176,.00063,leather,axis=Y,seg=44,k=6)
        def sew(q):
            return cap-Y*(s*.00069)+.0169*(cos(q)*X+sin(q)*Z)
        for t in angles(19):
            tube('Hand sew',[sew(t+a) for a in (.018,.13,.233)],.00039,sidewall,sides=6)
        hinge=g+V((.017,-.073*s,-.009))
        tube('Lever bracket',[g-Y*.075*s,hinge],.011,rim,sides=24)
        tube('Hinge boss',[hinge-.008*Z,hinge+.008*Z],.0087,steel,sides=26)
        ring('Pivot washer',hinge+.008*Z,.0058,.00112,rim,axis=Z,seg=22,k=7)
        tube('Hinge bolt',[hinge+.007*Z,hinge+.0106*Z],.0048,brass,sides=6)
        lever=[hinge]+[g+V(x) for x in ((.037,-.069*s,-.019),(.053,-.054*s,-.029),
                  (.058,-.028*s,-.035),(.058,.007*s,-.038),(.059,.029*s,-.037))]
        tube('Brake lever',lever,[.0087,.0072,.0065,.0058,.0048,.004],rim,sides=20,steps=6,ref=Z,ratio=.79)
        ball('Lever bead',lever[-1],.0062,rim,res=22)
        root=P[BIKE]
        start=pivot@(hinge-.0065*Z)
        if s==-1: tube('Brake cable',[start,(.419,.166*s,.941),(.409,.081*s,.846),(.382,.067*s,.722),(.421,.025*s,.69)],.003,rubber,sides=10,steps=9)
        for v in (front,aft):
            if v.x>0:
                c=v+V((-.102,0,.258))
                boss=V((.435,0,.66))
            else:
                c=v+V((.212,0,.181))
                boss=V((-.431,0,.613))
            path=[c+s*.021*Y,c+s*.045*Y+Z*.011,c.lerp(boss,.49)+s*.05*Y,
                  boss+.044*s*Y,boss+.027*s*Y]
            tube('Caliper',path,[.0041,.0072,.0062,.0069,.0063],rim,sides=18,steps=6)
            box('Brake pad',c+Y*.016*s,(.035,.012,.011),rubber,.003,rot=(0,-.362 if v.x>0 else .864,0))
            ring('Mount · pivot',boss+.047*Y*s,.0084,.00114,brass,seg=24,k=7)
            tube('Pivot fastener',[boss+.038*Y*s,boss+.052*Y*s],.0063,steel,sides=6)
            ball('Acorn nut',c+Y*.037*s+Z*.008,.006,brass,res=16)
    clamp=V((.365,0,.929))
    tube('Stem clamp',[clamp-.026*Y,clamp+.026*Y],.021,teal,sides=40)
    for s in (-1,1):
        ring('Split ferrule',clamp+s*.021*Y,.0207,.00128,brass,axis=Y,seg=44,k=8)
        center=clamp+s*.011*Y+.020*X
        ring('Clamp washer',center,.0044,.00104,rim,axis=X,seg=24,k=8)
        tube('Clamp screw',[center,center+.0026*X],.0031,steel,sides=6)
    base=V((.342,-.104,.983))
    tube('Bell post',[base,base+.027*Z],.009,steel,sides=28)
    profile=[(.007,.011),(.016,.015),(.026,.020),(.033,.024),(.034,.026),(.035,.029),
             (.034,.032),(.033,.033),(.032,.041),(.029,.047),(.024,.053),(.018,.056),(.006,.058)]
    rows=[[base+V((r*cos(t),r*sin(t),z)) for t in angles(56)] for r,z in profile]
    shell('Spun brass bell',rows,brass,caps=True,sub=1)
    ring('Bell rim',base+.028*Z,.034,.00183,brass,axis=Z,seg=56,k=9)
    ring('Bell reveal',base+.032*Z,.033,.00085,sole,axis=Z,seg=56,k=8)
    ring('Bell filigree',base+.037*Z,.0326,.00102,gold,axis=Z,seg=56,k=7)
    ring('Bell cap washer',base+.058*Z,.0058,.00104,rim,axis=Z,seg=35,k=7)
    ball('Bell stud',base+Z*.058,.0051,steel,res=20)
    tube('Bell striker',[base+X*.021+Z*.014,base+X*.035+Z*.021,base+X*.039+Z*.041],
         .0031,steel,sides=14,steps=6)
    ball('Bell bead',base+X*.039+Z*.041,.0069,brass,res=22)
    rows=[]
    for f,fac in [(0,.75),(.11,.93),(.44,1),(.84,.98),(1,.79)]:
        rows.append([(-.266+.133*fac*cos(t),.088*fac*sin(t)*(1-.58*cos(t)),.807+.055*f+.004*cos(t)+.012*sin(t)**2+.012*max(0,-cos(t))**4) for t in angles(48)])
    tube("Rear brake housing",[grip(1)+sweep(1)@V((.017,-.073,-.0155)),(.416,.169,.932),(.428,.05,.821),(.36,.022,.777),(.212,.018,.58),(.067,.019,.446),(-.103,.024,.432),(-.179,.026,.566),(-.338,.05,.644),(-.431,.038,.613)],.0031,rubber,sides=10,steps=7)
    for cp in [(.435,0,.66),(-.431,0,.613)]:
        tube("Brake bridge",[V(cp)-.046*Y,V(cp)+.046*Y],.006,steel)
    saddle=anchor('Touring saddle',-SADDLE_DROP*Z)
    root=saddle
    for s in (-1,1):
        tube('Spring cup',[(-.325,.049*s,.764),(-.325,.049*s,.772)],.022,steel,sides=20)
        tube('Lower spring stay',[(-.325,.049*s,.765),(-.303,.037*s,.781),(-.251,.007*s,.811)],.0068,rim,steps=4)
    shell('Leather saddle',rows,ochre,caps=True,sub=2)
    for i in range(48):
        a=V(rows[2][i])
        b=V(rows[2][(i+1)%48])
        tube('Saddle seam',[a.lerp(b,.11),a.lerp(b,.67)],.00124,sidewall,sides=6)
        if i in (13,18,21,27,30,35):
            ball('Saddle pin',a-Z*.009,.0043,brass,res=12)
    for s in (-1,1):
        root=saddle
        tube('Saddle rails',[seat+SADDLE_DROP*Z,(-.312,.054*s,.789),(-.337,.054*s,.814)],.006,rim,steps=4)
        spring=[(-.325+.018*cos(t),.049*s+.018*sin(t),.768+.048*t/(tau*4)) for t in (tau*4*i/64 for i in range(65))]
        tube('Saddle spring',spring,.0036,steel,sides=9)
        root=P[BIKE]
        tube('Rack support',[aft+.063*Y*s,(-.869,.071*s,.714),(-.464,.071*s,.714),(-.208,.011*s,.704)],.0082,teal,sides=14)
        tube('Rack strut',[aft+.063*Y*s,(-.49,.071*s,.714)],.0077,teal)
    for i in range(9):
        tube('Luggage rail',[(-.869+i*.05,.071*s,.714) for s in (-1,1)],.0055,teal,sides=12)

def petal_flower(n,pos,normal,r,petal,center,parent=None,count=12,roll=0,detail=True):
    z=V(normal).normalized()
    x=(Z if abs(z.z)<.87 else Y).cross(z).normalized()
    y=z.cross(x)
    pos=V(pos)
    for i in range(count):
        t=tau*i/count+roll
        u=cos(t)*x+sin(t)*y
        d=(u+(.125+(.095 if i%2 else 0))*z).normalized()
        ball(n+' petal',pos+r*(.59*u+(.042+.04*(i%2))*z),(.42*r,.8*r*pi*.73/count,.092*r),petal,parent,14 if detail else 8,axes(d,z))
    ball(n+' heart',pos+.13*r*z,(.315*r,.315*r,.187*r),center,parent,20 if detail else 10,M((x,y,z)).transposed())
    if detail:
        for i in range(19):
            t=2.4*i
            f=sqrt(i/19)*.254
            ball('Pollen',pos+r*(f*(x*cos(t)+y*sin(t))+z*(.317-f*f*1.33)),.033*r,sunny,parent,8)

def wild_daisy(n,pos,normal,r,parent=None,count=13,roll=0):
    silk=bpy.data.materials.get('Daisy · ivory rays')
    if silk is None:
        silk=paint_surface('Daisy · ivory rays','FFF9EC',.037,.72)
    z=V(normal).normalized()
    x=(X if abs(z.x)<.88 else Y).cross(z).normalized()
    y=z.cross(x)
    pos=V(pos)
    for i in range(count):
        t=tau*i/count+roll+.028*sin(i*2.4)
        a=x*cos(t)+y*sin(t)
        b=z.cross(a)
        length=.79+.052*sin(2.4*i+roll)
        rows=[]
        colors=[]
        for f in (0,.13,.26,.41,.56,.71,.83,.91,.96,.991,1):
            width=(.020+.56*pi/count*sin(pi*f)**.58)*(1+.18*f)
            height=.075+(.055*(-1)**i+.047*sin(3*t))*f+.075*sin(1.29*pi*f)
            p=pos+r*(a*(.205+length*f)+b*.047*sin(t+3*f)+z*height)
            row=[]
            for q in angles(12):
                side=cos(q)
                curl=.035*side*side+.012*cos(4*q)+(.021-.012*f)*sin(q)
                notch=.029*(side*side-.35)*f**9
                row.append(p+r*(b*(side*width)+z*curl+a*notch))
                shadow=.21*(1-f)+.48*smooth(.34,0,f)+.056*cos(4*q)
                colors.append(blend(paint('FFFEF6'),paint('DA9867'),shadow))
            rows.append(row)
        painted(shell(n+' · fluted petal',rows,silk,parent,caps=True),colors)
    ball(n+' · disc',pos+.085*r*z,(.295*r,.295*r,.175*r),sunny,parent,24,M((x,y,z)).transposed())
    for i in range(42):
        t=2.399963*i+roll
        d=.274*sqrt(i/42)
        p=pos+r*(d*(cos(t)*x+sin(t)*y)+z*(.09+.176*sqrt(1-(d/.295)**2)))
        ball(n+' · pollen',p,.032*r,sunny if i%4 else honey,parent,res=8)

def basket():
    group(BASKET)
    reed=mat('Oiled willow','CA803E',.58)
    reed2=mat('Wicker shade','A6592A',.62)
    straw=mat('Wicker rim','E9AB5B',.53)
    x=.619
    def wicker(t,u,a=0):
        return V((x+(.125+.028*u+a)*cos(t),(.161+.047*u+a)*sin(t),.712+u*.186))
    for s in (-1,1):
        tube('Porteur strut',[(XF,.062*s,RW),(.631,.093*s,.695),(.691,.093*s,.71)],.0058,rim,steps=4)
        tube('Basket bracket',[(.41,.014*s,.795),(.456,.081*s,.772),(.502,.106*s,.746),(.712,.088*s,.706)],.007,steel,steps=3)
        tube('Basket hook',[(.455,.079*s,.773),wicker(pi-s*.54,.66),wicker(pi-s*.54,1)],.0077,leather,steps=4)
    ball('Willow bottom',(x,0,.716),(.13,.164,.009),reed2,res=40)
    for t in angles(52):
        tube('Upright reed',[wicker(t,0),wicker(t,1)],.0036,straw,sides=12)
    # Flat, split willow travels over and under the stakes in alternating rows.
    willow=paint_surface('Oiled willow · split cane','CE8640',.018,.64)
    for j in range(23):
        rows=[]
        colors=[]
        grain=paint(('CD8340','D99346','C47338','E29B4B','D78B3F')[j%5])
        for t in angles(416):
            bend=cos(26*t+pi*j)
            level=(j+.735+.053*sin(4*t+.92*j))/23.51
            mid=wicker(t,level,.0057*bend)
            outward=X*cos(t)+Y*sin(t)
            stripe=.09*cos(3*t+.72*j)+.033*sin(9*t-j)
            row=[]
            for a in angles(10):
                row.append(mid+.00222*cos(a)*outward-.00364*sin(a)*Z)
                tone=blend(grain,paint('813C1A'),.29-.19*bend+stripe+.082*sin(3*a))
                colors.append(blend(tone,paint('F8BE72'),.22*smooth(.28,-1,sin(a))))
            rows.append(row)
        painted(shell('Split willow',rows,willow,closed=True),colors)
    for u in (.0,1.0):
        tube('Cane binding',[wicker(t,u) for t in angles(144)],.0058,straw,sides=12,loop=True,ref=Z)
        strands=3 if u else 2
        for i in range(strands):
            loop=[]
            for t in angles(546 if u else 336):
                a=42*t+tau*i/strands
                loop.append(wicker(t,u+.031*sin(a),.0056*cos(a)))
            tube('Three strand rim',loop,.00372,(reed,straw,reed2)[i],sides=9,loop=True)
    for s in (-1,1):
        t=s*1.34
        normal=X*cos(t)+Y*sin(t)
        tangent=Z.cross(normal)
        def strap(f,q):
            u=.672+.317*f+.029*q**4*(1-f)**6
            depth=.0126-.0013*q*q
            return wicker(t,u,depth)+.0146*q*tangent
        def fold(twist,q):
            depth=.0126*cos(twist)-.0013*q*q
            return wicker(t,.989+.071*sin(twist),depth)+.0146*q*tangent
        rows=[[strap(j/12,q/5-1) for q in range(11)] for j in range(13)]
        rows+=[[fold(j*pi/18,q/5-1) for q in range(11)] for j in range(1,19)]
        rows.append([wicker(t,.873,-.0126)+.0146*(q/5-1)*tangent for q in range(11)])
        fs=[]
        for j in range(len(rows)-1):
            for k in range(10):
                idx=11*j+k
                fs.append((idx,idx+1,idx+12,idx+11))
        thick(geom('Bridle leather clasp',sum(rows,[]),fs,leather,sub=1),.0021)
        for edge in (-.79,.79):
            tube('Linen saddle stitch',[strap(i/112,edge)+normal*(.00024+.00086*cos(i*pi/4)) for i in range(113)],
                 .00046,sidewall,sides=6)
        stud=strap(.274,0)
        ring('Stud washer',stud,.0059,.00099,sole,axis=normal,seg=24,k=8)
        ball('Copper rivet',stud,(.0049,.0049,.0027),brass,res=20,rot=axes(tangent,normal))
    # Leather book in the basket, spine and two gilded covers.
    book=anchor('A good read',(.585,-.057,.887),(rad(7),rad(-12),rad(-23)))
    box('Gilt pages',O,(.163,.043,.265),sidewall,.004,book)
    for s in (-1,1):
        box('Morocco cover',Y*s*.025,(.18,.008,.279),cocoa,.0038,book)
        for j in (-1,1):
            box('Gold tool',(.079*j,.029*s,0),(.002,.001,.254),gold,.0004,book)
            box('Gold tool',(0,.029*s,.126*j),(.16,.001,.002),gold,.0004,book)
    box('Book spine',(-.088,0,0),(.013,.055,.28),sole,.005,book)
    for j in (-1,1):
        box('Double rule',(.074*j,-.0295,0),(.00093,.0008,.243),brass,.0002,book)
        box('Double rule',(0,-.0295,.121*j),(.15,.0008,.00093),brass,.0002,book)
        for k in (-1,1):
            # Quarter trefoil ornaments around the sun.
            corner=V((.074*j,-.03,.121*k))
            for angle in (.19,.785,1.38):
                axis=V((-j*cos(angle),0,-k*sin(angle)))
                length=.021 if angle==.785 else .016
                tube('Gilt leaves',[corner+axis*(length*t) for t in (.13,.61,1.)],
                    [.00067,.00199,.00042],gold,book,7,steps=2,ref=Y,ratio=1.07)
            ball('Leather stamp',corner,(.004,.001,.004),gold,book,res=12)
    centre=V((0,-.030,.071))
    ring('Levant gold',centre,.043,.00092,brass,book,seg=60,k=7)
    ring('Levant gold',centre,.0145,.0014,gold,book,seg=36,k=7)
    ball('Sunstone',centre,(.012,.003,.012),brass,book,res=26)
    for i,t in enumerate(angles(32)):
        p=V((cos(t),0,sin(t)))
        r=.032 if i%2 else .040
        tube('Ray',[centre+.0175*p,centre+.022*p,centre+r*p],[.00097,.00194,.00032],gold,book,7)
        if i%2:ball('Stipple',centre+.038*p,(.0015,.00094,.0015),gold,book,res=8)
    for j in range(29):
        y=-.017+.00121*j+.00023*sin(2.4*j)
        paper=cream if j%4 else straw
        box('Page edge',(.08157,y,0),(.00031,.00022,.254),paper,0,book)
        box('Page edge',(0,y,.13253),(.158,.00021,.00019),paper,0,book)
    for z in (.028,.042,.108,.12):
        box('Spine rib',(-.089,0,z),(.014,.0573,.004),brass,.0014,book)
    for i in range(10):
        t=tau*i/10
        h=.989+.056*sin(1.795*i)
        pt=V((.713+.077*cos(t),.059+.083*sin(t),h))
        normal=V((cos(t),sin(t),.53+.70*(i%2))).normalized()
        tip=pt-.003*normal
        bottom=V((.638,.051,.737))
        stem=[bottom.lerp(tip,f)+.014*sin(f*pi)*(X*sin(2*t)+Y*cos(2*t)) for f in (0,.34,.57,.755,1)]
        sprig=stem[3]
        tube('Flower stem',stem,[.0023,.002,.00178,.00155,.0014],leaf,sides=9,steps=4)
        ball('Calyx',tip,.0053,leaf,res=12)
        wild_daisy('Marguerite',pt,normal,.031+.006*sin(i),count=12+i%3,roll=.8*i)
        azimuth=t+.25-.17*sin(t)
        d=V((cos(azimuth),sin(azimuth),.32+.24*sin(t*3))).normalized()
        u=Z.cross(d).normalized()
        v=d.cross(u)
        def blade(f,q):
            width=.00024+.011*sin(pi*f)**.76
            curl=.009*sin(pi*f)+.003*q*q*sin(pi*f)
            return sprig+.056*d*f+u*(width*q+.005*f*f)+v*curl
        thick(fabric_patch('Willow leaf',lambda f,q:blade(f,2*q-1),14,8,leaf),.00051)
        tube('Leaf midrib',[blade(j/10,0)+.00018*v for j in range(11)],
             [.00052-.00036*j/10 for j in range(11)],pine,sides=6)
