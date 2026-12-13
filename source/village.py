"""Lake town, in metres. Local +Y goes uphill, -Y looks out across the water."""

# t, setback from the promenade, frontage, depth, storeys, turn in degrees.
# Alleys line up across terraces without aligning all the buildings.
RIVIERA_LOTS=(
    (2.890,18, 9,8,2,-6), (2.950,23,13,9,3,5),
    (3.021,17,17,10,3,-10), (3.116,21,11,9,2,9),
    (3.204,18,14,10,3,-6), (3.258,23,8,7,2,6),
    (2.875,42,10,7,2,8), (2.927,43,17,11,3,-4),
    (2.990,39,11,9,2,7), (3.033,41,9,8,2,6),
    (3.117,40,15,9,3,-9), (3.168,45,12,10,3,8),
    (3.235,47,16,10,3,4),
    (2.908,66,11,9,3,1), (2.967,61,13,8,2,9),
    (3.020,64,18,10,3,-6), (3.130,65,18,12,3,9),
    (3.196,70,11,10,3,-12), (3.242,63,9,8,2,-6),
    (2.930,87,13,11,2,-13), (3.006,85,10,8,2,-4),
    (3.166,86,13,10,3,-7), (3.211,92,10,8,2,4),
    (1.655,19,12,9,3,-11), (1.752,22,11,8,2,7),
    (1.712,41,15,11,3,-5), (1.658,60,14,9,3,6),
    (1.754,65,10,7,2,-20), (1.719,84,13,9,2,8),
    (4.394,20,11,9,2,-10), (4.479,19,16,10,3,8),
    (4.403,39,14,9,3,7), (4.499,43,11,8,2,-7),
    (4.450,61,18,11,3,-8), (4.494,83,11,10,2,-11),
)

class Riviera(GardenMesh):
    """One local building or stretch of waterfront, one screened vertex-colour batch."""
    def __init__(self,foot,yaw=0):
        super().__init__()
        self.foot=foot
        self.yaw=yaw
        self.tones=[]
        self.soft=[]
        self.face()

    def face(self,i=0,depth=0):
        self.rotate=M.Rotation(self.yaw+i*pi/2,3,'Z')
        self.origin=self.foot-self.rotate@Y*(depth*.5)

    def add(self,c,vs,fs,soft=False):
        self.soft.extend([soft]*len(fs))
        super().add(villa_paint,[self.origin+self.rotate@V(p) for p in vs],fs)
        self.tones.extend([paint(c)]*len(vs) if isinstance(c,str) else c)

    def emit(self,name,smooth=False):
        vs,_=self.data[villa_paint]
        x=(max(p.x for p in vs)+min(p.x for p in vs))*.5
        y=(max(p.y for p in vs)+min(p.y for p in vs))*.5
        radius=max(hypot(p.x-x,p.y-y) for p in vs)
        ob,=self.finish(name,smooth)
        if not smooth and any(self.soft):ob.data.polygons.foreach_set('use_smooth',self.soft)
        mark_screened([painted(ob,self.tones)],V((x,y,0)),radius)

    def pane(self,c,x,y,z,w,h):
        self.add(c,[(x-w*.5,y,z),(x+w*.5,y,z),(x+w*.5,y,z+h),(x-w*.5,y,z+h)],[(0,1,2,3)])

    def arc(self,x,y,z,r,thick,stone,steps=13):
        # Individual wedge stones with a projecting keystone.
        for i in range(steps):
            key=i==steps//2
            size=thick*(1.37 if key else 1.)
            pts=[(x-u*cos(a),y-(.054 if key else 0),z+u*sin(a))
                 for a in (i*pi/steps,(i+1)*pi/steps) for u in (r,r+size)]
            pts.extend((x0,y+.138,z0) for x0,_,z0 in pts[:])
            self.add('FFF3CC' if key else stone[i%len(stone)],pts,
                     [(0,2,3,1),(4,6,2,0),(1,3,7,5),(0,1,5,4),(2,6,7,3)])

    def vault(self,x,y,length,base,spring,top,r,span,wall,inner,steps=16):
        # Pier, spandrels and soffit. No background plane closes these openings.
        for s in (-1,1):
            self.block(wall,(x+s*(span*.5+r)*.5,y+length*.5,(base+top)*.5),
                       (span*.5-r,length,top-base))
        vs=[]
        for i in range(steps+1):
            a=pi*i/steps
            u=x-r*cos(a)
            z=spring+r*sin(a)
            vs.extend(((u,y,z),(u,y+length,z),(u,y+length,top),(u,y,top)))
        self.add(wall,vs,[(j+k,j+(k+1)%4,j+4+(k+1)%4,j+4+k)
                          for j in range(0,steps*4,4) for k in (1,2,3)])
        self.add(inner,[v for i,v in enumerate(vs) if i%4<2],
                 [(i,i+1,i+3,i+2) for i in range(0,2*steps,2)])

    def gate(self,x,z,span,c,wood):
        self.vault(x,0,.24,z,z+2.02,z+3.24,.82,span,c,'9D7961',12)
        self.block('3C3941',(x,.265,z+1.46),(1.68,.086,2.88))
        self.arc(x,-.052,z+2.02,.82,.20,('E3BA8E','F6D5A6','F2D7BD'))
        for side in (-1,1):
            self.block('F5DFB9',(x+side*.92,-.064,z+1.),(.2,.16,2.04))
            self.block('FFF0D5',(x+side*.92,-.098,z+2.),(.34,.25,.13))
            self.block(wood,(x+side*.412,.196,z+1.),(.788,.096,1.99))
            for u in (.57,1.46):
                self.pane('4C4640',x+side*.412,.139,z+u-.37,.57,.74)
                self.pane(wood,x+side*.412,.121,z+u-.33,.51,.66)
            self.glob('EAB659',(x+side*.139,.109,z+1),(.049,.068,.05))
        for j in range(1,6):
            a=j*pi/6
            self.branch('BF9670',(x,.166,z+2.012),(x+.82*cos(a),.166,z+2.012+.82*sin(a)),.018,k=4)
        self.block('EFC79A',(x,.03,z+2.012),(1.68,.34,.105))

def riva_light(B,x,z,span,h,c,shutter,high,arched,close,rng):
    # Cut real reveals in the facade so windows read even from the opposite bank.
    a=.59 if high else .50
    sill=z+(.135 if high else .79)
    head=z+2.49
    for s in (-1,1):
        B.pane(c,x+s*(span*.5+a)*.5,0,z,span*.5-a,h)
        B.add('AF917E',[(x+s*a,v,k) for k in (sill,head) for v in (0,.19)],
              [(0,1,3,2) if s<0 else (0,2,3,1)])
    B.pane(c,x,0,z,a*2,sill-z)
    if arched:
        B.vault(x,0,.19,head,head+.025,z+h,a-.008,2*a,c,'886B5B',10)
        B.arc(x,-.08,head+.025,a,.12,('F8DBB3','FFECCA'),9)
        B.pane('375365',x,.19,head,2*a,.64)
        B.block('EED1AA',(x,-.018,head),(2*a+.29,.19,.12))
    else:
        B.pane(c,x,0,head,2*a,z+h-head)
        B.block('ECD3AF',(x,.021,head+.042),(2*a+.3,.35,.115))
    shadow=paint(rng.choice(('253A48','314455','253D4B','30394C')))
    glass=paint(rng.choice(('548696','62949F','427282')))
    B.pane([glass,glass,shadow,shadow],x,.19,sill,a*2,head-sill)
    B.block('FFEDD1',(x,-.058,sill-.034),(a*2+.38,.54,.119))
    B.pane('B7A38E',x,.155,sill,.046,head-sill)
    B.pane('E5CCAF',x,.125,head-.56,a*2,.049)
    closed=not high and rng.random()<.115
    for s in (-1,1):
        width=a*(.96 if closed else .846)
        u=x+s*(a/2 if closed else a+.047+width*.5)
        B.block(shutter,(u,-.086,(head+sill)*.5),(width,.107,head-sill))
        for k in (sill+.137,head-.146):
            B.block('364F50',(u,-.152,k),(width-.061,.055,.051))
        if close:
            length=head-sill-.42
            n=round(length/.119)
            for i in range(n):
                v=sill+.23+i*length/n
                B.add('658478',[(u+offset,-.17+y,v+k) for k,y in ((0,0),(.039,.032))
                                 for offset in (-width*.39,width*.39)],[(0,1,3,2)])

def riva_flowers(B,x,y,z,width,rng):
    B.block('AC5243',(x,y,z),(width,.39,.275))
    B.block('DE8352',(x,y,z+.13),(width+.063,.44,.07))
    tint=rng.choice(('F76766','E1495D','FA785B','FFA92D','EB5193'))
    for i in range(round(width/.186)):
        u=x+width*(rng.random()-.5)
        riva_cluster(B,(u,y-.061,z+.203),(.253,.26,.234),rng.choice(('307347','549245','83A942')),i)
        riva_cluster(B,(u,y-.21,z+rng.uniform(.19,.41)),(.128,.131,.149),tint,i+1)

def riva_balcony(B,x,z,w,rng):
    B.block('9C796D',(x,-.47,z-.078),(w,.98,.186))
    B.block('FFF1CE',(x,-.52,z+.041),(w+.109,1.13,.098))
    B.block('364855',(x,-1.013,z+.98),(w,.071,.078))
    for s in (-1,1):
        B.block('394858',(x+s*w*.5,-.51,z+.98),(.065,1.04,.077))
        B.block('D5AC89',(x+s*w*.353,-.211,z-.256),(.225,.52,.36))
        for k in range(4):
            B.block('45535A',(x+s*w*.5,-.16-.211*k,z+.527),(.036,.04,.87))
    n=round(w/.21)
    for j in range(n+1):
        u=x+w*(j/n-.5)
        B.block('43545B',(u,-1.013,z+.527),(.032,.035,.87))
    riva_flowers(B,x-.089,-1.146,z+.829,min(w-.165,1.794),rng)

def riva_awning(B,x,z,w,tint):
    n=round(w/.34)
    for j in range(n):
        u=x+w*(j/n-.5)
        v=u+w/n
        pts=[(k,y,z+a) for y,a in ((-.024,0),(-1.614,-.475),(-1.626,-.684)) for k in (u,v)]
        B.add('FFF4CC' if j%2 else tint,pts,[(0,2,3,1),(2,4,5,3)])
    for s in (-1,1):
        B.branch('614945',(x+s*w*.479,0,z-1),(x+s*w*.479,-1.62,z-.489),.028,k=5)

def riva_roof(B,w,d,z,close,rng):
    a,b=w*.5+.384,d*.5+.384
    ridge=max(.4,a-b*rng.uniform(.72,1.04))
    rise=b*rng.uniform(.36,.52)
    cap=z+rise
    tiles=rng.choice((('E2764F','D85B3C','DE7045','EC8052','E67745'),
                      ('CC583E','D67048','D6613C','DA6447','E2693B'),
                      ('EF7840','EE8352','F58F55','E98151','DF6A40')))
    # A closed sub-roof sits under the ridged, staggered courses of pantiles.
    B.block('663F3B',(0,0,z-.04),(a*2,b*2,.142))
    B.block('F6D7AB',(0,0,z-.214),(w+.42,d+.42,.194))
    B.block('AF826D',(0,0,z-.366),(w+.19,d+.19,.112))
    B.branch('F99556',(-ridge,0,cap+.027),(ridge,0,cap+.027),.119,k=8)
    for j in range(4):
        B.face(j)
        side=j%2
        start,end,far,near=(b,0.,a,ridge) if side else (a,ridge,b,0.)
        B.branch('F39053',(start,-far,z+.053),(end,-near,cap+.032),.089,k=6)
        slopes=round((far-near)/(.359 if close else .588))
        for k in range(slopes):
            u=k/slopes
            v=(k+1)/slopes
            x=start+(end-start)*u
            y=start+(end-start)*v
            a0=-(far+(near-far)*u)
            a1=-(far+(near-far)*v)
            low=z+rise*u
            high=z+rise*v
            n=max(2,round((x+y)/(.257 if close else .408)))
            B.add(tiles[1],[(-x,a0,low),(x,a0,low),(y,a1,high),(-y,a1,high)] if y else
                  [(-x,a0,low),(x,a0,low),(0,a1,high)],[(0,1,2,3)] if y else [(0,1,2)])
            for i in range(n):
                u=2*i/n-1
                v=2*(i+1)/n-1
                p=(x*u,a0,low+.054)
                q=(x*v,a0,low+.054)
                r=(y*v,a1,high+.016)
                s=(y*u,a1,high+.016)
                if close:
                    m=(u*.64+v*.36)
                    t=(x*m,a0,low+.086)
                    t1=(y*m,a1,high+.045)
                    B.add('F1915A',[p,t,t1,s] if y else [p,t,s],[(0,1,2,3)] if y else [(0,1,2)])
                    p,s=t,t1
                B.add(rng.choice(tiles),[p,q,r,s] if y else [p,q,r],[(0,1,2,3)] if y else [(0,1,2)])
    B.face()
    for j in range(1+int(w>13)):
        x=rng.choice((-.58,.52))*a if w<13 else (-.53+.99*j)*a
        y=b*rng.uniform(-.32,.32)
        top=cap+rng.uniform(.12,.89)
        B.block('EAC8A0',(x,y,(z+top)*.5),(.79,.67,top-z))
        B.block('A34736',(x,y,top),(.925,.8,.145))
        B.block('F18551',(x,y,top+.109),(.988,.88,.116))
        for s in (-1,1):
            B.branch('D86D48',(x+s*.207,y,top+.154),(x+s*.207,y,top+.60),.145,.12,k=8)
            B.branch('873F34',(x+s*.207,y,top+.541),(x+s*.207,y,top+.643),.157,k=8)

def riva_cluster(B,p,dims,colour,seed):
    # Two staggered whorls and a broken sunlit crown, with colour in the silhouette.
    a,b,h=dims
    p=V(p)
    n=6
    c=paint(colour)
    vs=[p-Z*h]
    tones=[c*.549]
    fs=[]
    for j in range(2):
        for i in range(n):
            v=seed+i*tau/n+.34*j
            u=sin(seed*3.6+i*5.727+j*2.69)
            r=.835+.187*u
            vs.append(p+V((a*r*cos(v),b*r*sin(v),h*(j-.5+.22*sin(v*3.-seed)))))
            f=.065+.236*j+.194*cos(v+.31)+.181*u
            tones.append(blend(c*(.795+f),paint('DDEA62'),max(0.,f-.335)*.365))
    vs.append(p+Z*h+X*a*.164*cos(seed))
    tones.append(blend(c,paint('E3ED76'),.145))
    for i in range(n):
        u,v=i+1,1+(i+1)%n
        fs.extend(((0,v,u),(u,v,v+n,u+n),(n+u,n+v,len(vs)-1)))
    # Alternating sprays break the outline. Each is folded around a short
    # central vein with a darker underside and a sun-facing tip.
    if h>.19:
        count=12 if a<.55 else 31
        for j in range(count):
            angle=seed+j*2.39996
            r=.846+.134*cos(7.31*j+seed)
            level=-.694+1.587*(.5+.5*cos(j*3.469+seed*.323))
            x,y=cos(angle),sin(angle)
            arm=sqrt(1.-level*level)
            center=p+V((a*arm*r*x,b*arm*r*y,h*level))
            reach=V((a*x,b*y,h*(.36+.28*cos(7.3*j))))
            w=V((-a*y,b*x,.118*h*sin(8.1*j)))
            light=.48+.27*level+.27*cos(angle+.37)+.12*sin(7.43*j)
            near=c*(.59+.41*light)
            edge=blend(near,paint('DFE969'),.39*max(0.,light)**2)
            size=.214+.103*sin(7.18*j+seed)
            i=len(vs)
            vs.extend((center-.16*reach,center+w*size,center+reach*(size*.37)+Z*h*.071,
                       center+reach*size,center-w*(size*.72),center-w*size+reach*(size*.81)))
            tones.extend((near*.74,near,edge,edge*1.13,near*.96,edge))
            fs.extend(((i,i+1,i+2),(i+1,i+3,i+2),(i,i+2,i+4),(i+2,i+3,i+5,i+4)))
    B.add(tones,vs,fs,True)

def riva_blossoms(B,p,w,height,seed):
    # Bougainvillea at the upper lip, narrow trailing shoots below.
    rng=random.Random(seed)
    x,y,z=p
    for j in range(5):
        q=V((x+w*(j-2)*.236,y,z))
        for k in range(3+int(rng.random()*height*3.6)):
            s=1.-.055*k
            q+=V((rng.uniform(-.172,.159),rng.uniform(-.064,.063),-.161))
            riva_cluster(B,q,(.246*s,.193*s,.26*s),rng.choice(('598733','37683A','81A632')),j*7+k)
            if rng.random()>.363:
                riva_cluster(B,q-Y*.158+Z*.057,(.128,.115,.116),rng.choice(('EB4C83','D9395D','FA8A95')),k)

def riva_forecourt(B,landing,w,loggia,seed):
    rng=random.Random(9231+seed)
    deep=2.076 if loggia else rng.uniform(.72,1.53)
    # Solid masonry supports the entrance even at the steepest corner.
    B.block('C39D7A',(0,-deep*.5,-1.643),(w+.342,deep,3.15))
    B.block('F1DAB5',(0,-deep*.5,-.093),(w+.474,deep+.165,.139))
    for k in range(16):
        z=-.045-.178*k
        B.block('D9B590',(landing,-deep-.176-.31*k,z*.5-1.73),(2.58+.083*k,.334,3.46+z))
        B.block('F1D8AD',(landing,-deep-.201-.31*k,z-.03),(2.673+.083*k,.346,.072))
    for sign in (-1,1):
        start=landing+1.694*sign
        span=w*.5-start*sign
        x=start+sign*span*.5
        B.block('C4A486',(x,-deep-.403,-1.898),(span,.856,3.07))
        B.block('E5C39F',(x,-deep-.423,-.414),(span+.13,.94,.153))
        for i in range(int(span/.61)):
            x=start+sign*(.327+.61*i)
            s=rng.uniform(.85,1.115)
            p=V((x,-deep-.389,-.02))
            riva_cluster(B,p,(.542*s,.53*s,.685*s),rng.choice(('538538','6E9638','417749')),i*.976)
            if rng.random()>.377:
                riva_cluster(B,p+Z*.329-X*.217,(.389,.415,.389),'87A83A',i)
    if loggia:
        n=round(w/3.15)
        span=w/n
        for i in range(n):
            x=-w*.5+(i+.5)*span
            r=span*.396
            spring=3.031-r
            B.vault(x,-deep,.473,-.025,spring,3.217,r,span,'F1D8AE','BC9A80',13)
            B.arc(x,-deep-.058,spring,r,.159,('FFE7C8','FAD8B0'),11)
        for i in range(n+1):
            B.block('FFF1D2',(-w*.5+i*span,-deep+.19,spring-.068),(.517,.699,.159))
        B.block('FFE8BD',(0,-deep*.5,3.256),(w+.234,deep+.247,.178))
        B.block('4D6664',(0,-deep,4.184),(w,.069,.087))
        for i in range(round(w/.241)+1):
            B.block('425053',(-w*.5+i*w/round(w/.241),-deep,3.765),(.043,.045,.85))
    if seed%3:
        sign=1 if seed%2 else -1
        riva_blossoms(B,((w*.5-.307)*sign,-.267,3.25),1.27,2.4,seed)

def riva_villa(lot,key):
    t,d,w,depth,storeys,turn=lot
    pos=inland(t,d)
    pos.z=inland(t,d-depth*.5).z+.67
    B=Riviera(pos,walk_dir(t)-pi+rad(turn))
    rng=random.Random(8164+key*711)
    stucco=('FFF1D3','F8D09F','FFE8CB','FFE1A1','FFF3E6','FBC3A1','FFF4D9','F1C686')[key%8]
    shutter=rng.choice(('2B564A','366766','405862','30585D','567054','5A4954'))
    close=d<26
    floor=3.24
    top=storeys*floor
    loggia=key in (1,4,7,11,15,16,22,25,31)
    B.block('C5A086',(0,0,-1.77),(w+.14,depth+.14,3.53))
    B.block('F7D8AE',(0,0,-.116),(w+.29,depth+.29,.211))
    B.block('DFB78C',(0,0,floor),(w+.16,depth+.16,.11))
    for j in range(4):
        width,dist=(depth,w) if j%2 else (w,depth)
        B.face(j,dist)
        count=round(width/3.23)
        span=width/count
        door=count//2
        for i in range(count):
            x=span*(i+.5)-width*.5
            for level in range(storeys):
                z=level*floor
                if level==0 and j==0 and i==door:
                    B.gate(x,z,span,stucco,shutter)
                elif level==0 and j!=0:
                    B.pane(stucco,x,0,z,span,floor)
                else:
                    balcony=level==1 and j==0 and (i==door or w>=13 and i==door-1)
                    arched=level==(key%2) and j!=2 and key%3!=0
                    riva_light(B,x,z,span,floor,stucco,shutter,balcony,arched,close and j!=2,rng)
                    if j==0 and not balcony and rng.random()<.23:
                        riva_flowers(B,x,-.32,z+.823,1.24,rng)
            if close and not loggia and j==0 and i!=door and (i+key)%2 and key%3:
                riva_awning(B,x,2.73,span-.29,'D95744' if key%2 else '338478')
        if j==0:
            landing=span*(door+.5)-width*.5
            if not loggia:
                riva_balcony(B,landing-(span*.5 if w>=13 else 0),floor,2.49+(span if w>=13 else 0),rng)
            riva_forecourt(B,landing,w,loggia,key)
        for side in (-1,1):
            B.block('EDD0A5',((width*.5-.112)*side,-.05,top*.5),(.235,.12,top))
            if j==0:
                B.branch('995847',((width*.5-.32)*side,-.147,-.8),((width*.5-.32)*side,-.147,top),.063,k=7)
    B.face()
    riva_roof(B,w,depth,top,close,rng)
    B.emit('Casa sul lago' if close else 'Villa collinare')

def riva_clock(B):
    z=12.82
    B.branch('9E7356',(0,-.06,z),(0,-.27,z),1.839,k=48)
    B.branch('F8C066',(0,-.26,z),(0,-.34,z),1.712,k=48)
    B.branch('FFF5DA',(0,-.328,z),(0,-.39,z),1.578,k=48)
    for i in range(12):
        a=pi*i/6
        p=V((0,-.428,z))
        d=V((sin(a),0,cos(a)))
        v=V((cos(a),0,-sin(a)))*(.083 if i%3==0 else .039)
        B.add('5A463D',[p+v*s+d*h for h,s in ((1.146,-1),(1.146,1),(1.468,1),(1.468,-1))],[(0,1,2,3)])
    for a,r in ((-.967,.818),(1.045,1.22)):
        p=V((0,-.509,z))
        d=V((sin(a),0,cos(a)))
        v=V((cos(a),0,-sin(a)))
        B.add('334252',[p+v*u+d*k for u,k in ((-.078,-.25),(.078,-.25),(.093,.64*r),(0,r),(-.093,.64*r))],
              [(0,1,2,3,4)])
    B.glob('DA8B38',(0,-.54,z),(.176,.129,.176),12,5)

def riva_campanile():
    pos=inland(3.07,62)
    pos.z+=.11
    B=Riviera(pos,walk_dir(3.07)-pi+rad(8))
    w=6.84
    stone='FCE4C0'
    orders=('E0B589','ECD5AE','F6DCAB','E8C399')
    B.block('C99D79',(0,0,-1.927),(w+1.28,w+1.28,4.19))
    B.block(stone,(0,0,8.33),(w,w,16.6))
    for z,margin,h,c in ((.3,.39,.49,'FAD4A8'),(5.86,.24,.22,'E7BF97'),(10.08,.29,.22,'F0C69B'),
                         (15.84,.28,.2,'C39170'),(16.18,.53,.53,'FFEDCB'),(16.54,.71,.17,'CE9C75'),
                         (22.74,.35,.32,'AD7D62'),(23.12,.63,.49,'FFF1CE'),(23.46,.83,.17,'D3A37D')):
        B.block(c,(0,0,z),(w+margin,w+margin,h))
    for j in range(4):
        B.face(j,w)
        for s in (-1,1):
            B.block('FFEFCE',(s*3.016,-.085,8.18),(.648,.27,16.31))
            for i in range(20):
                u=3.07+.091*(i%2)
                B.block(orders[(i*3+j)%4],(s*u,-.22,.832+.75*i),((3.42-u)*2,.11,.66))
        if j==0:
            B.pane('4F3D39',0,-.157,.1,2.16,3.32)
            B.glob('523E37',(0,-.137,3.387),(1.08,.123,1.08),24,10)
            B.arc(0,-.303,3.387,1.08,.385,orders)
            for s in (-1,1):
                B.block('FFF3CE',(s*1.267,-.188,1.922),(.386,.5,3.42))
                B.block('7B4937',(s*.548,-.233,1.925),(.99,.14,2.867))
                B.glob('EBB25A',(s*.22,-.36,1.83),(.089,.077,.093),10,4)
        for z in ((7.15,) if not j else (2.865,7.15)):
            B.pane('344754',0,-.188,z,.675,1.422)
            B.glob('354350',(0,-.183,z+1.42),(.34,.046,.337),14,6)
            B.arc(0,-.194,z+1.422,.341,.162,orders,9)
            B.block('CB9766',(0,-.134,z-.061),(1.28,.38,.165))
        riva_clock(B)
        for s in (-1,1):
            u=1.421*s
            B.vault(u,0,.744,16.48,20.64,22.66,1.118,w*.5-.578,stone,'9F7668',18)
            B.arc(u,-.126,20.64,1.118,.271,orders,17)
            B.block(stone,(s*3.126,.258,19.54),(.586,.662,6.185))
            for x in (u-1.283,u+1.283):
                B.block('FFF0C8',(x,-.084,18.48),(.273,.225,4.025))
                B.block('F7D4A7',(x,-.126,20.528),(.508,.35,.3))
                B.block('E8C496',(x,-.166,16.79),(.517,.48,.374))
        for k in range(-5,6):
            B.block('FFECCA',(k*.585,-.145,22.528),(.276,.377,.292))
        for k in range(-2,3):
            u=k*1.31
            B.vault(u,.246,.448,23.5,24.33,25.059,.427,1.31,'FFE8C2','A5785E',9)
        B.block('FFF1CE',(-3.184,.208,24.518),(.398,.389,2.472))
        B.branch('AC664A',(-3.184,.208,25.709),(-3.184,.208,26.45),.286,.048,k=6)
    B.face()
    # Bell skirt, yoke and clapper can be seen through the twin arches.
    B.block('694738',(0,0,21.478),(6.,.378,.565))
    for s in (-1,1):
        u=1.215*s
        B.branch('705644',(u,0,18.57),(u,0,21.479),.101,k=8)
        B.glob('7A6352',(u,0,18.5),(.224,.224,.28),12,5)
        for z0,z1,r0,r1,c in ((18.85,19.08,.916,.952,'D49B55'),(19.08,19.5,.94,.6,'99714B'),
                              (19.5,20.63,.6,.469,'AD744B'),(20.63,20.88,.469,.223,'D59352')):
            B.branch(c,(u,0,z0),(u,0,z1),r0,r1,k=16)
    B.block('D09F75',(0,0,25.05),(6.73,6.73,.26))
    for j in range(4):
        B.face(j)
        a,b,c=3.307,2.638,.129
        for k in range(5):
            u=k*.4-1
            v=u+.4
            B.add(('BB573D','D97754','E88051','D96A43','C76141')[k],
                  [(x*m,-m,z) for z,m in ((25.131,a),(25.855,b),(33.754,c)) for x in (u,v)],
                  [(0,1,3,2),(2,3,5,4)])
        B.branch('F9A35D',(a,-a,25.154),(b,-b,25.87),.077,k=5)
        B.branch('EB9856',(b,-b,25.87),(c,-c,33.806),.071,.026,k=5)
    B.face()
    B.branch('695448',(0,0,33.65),(0,0,35.68),.059,.043,k=8)
    B.glob('E3A34B',(0,0,34.079),(.237,.237,.253),12,6)
    B.branch('7E5D41',(-.729,0,35.069),(.728,0,35.069),.045,k=6)
    B.add('AC5C43',[(-.792,0,35.319),(-.246,0,35.15),(-.246,0,34.963),(-.792,0,34.83)],[(3,2,1,0)])
    B.emit('Campanile · balconata delle campane')

def riva_ombrellone(B,x,y,z,r,tint):
    B.branch('93683A',(x,y,z),(x,y,z+2.72),.042,.035,k=8)
    B.glob('F3BF61',(x,y,z+2.78),(.079,.079,.123),9,4)
    for i in range(12):
        a=i*pi/6
        c=tint if i%2 else 'FFFFE1'
        pts=[(x+cos(a+u)*r,y+sin(a+u)*r,z+2.205-h) for h in (0,.186) for u in (0,pi/6)]
        B.add(c,pts+[(x,y,z+2.75)],[(0,1,4),(0,2,3,1)])

    B.branch('F4D29E',(x,y,z+.705),(x,y,z+.782),.622,k=16)
    for s in (-1,1):
        q=x+s*.916
        B.block('C88A57',(q,y,z+.455),(.418,.464,.047))
        B.block('9E5B3E',(q+s*.207,y,z+.823),(.044,.467,.156))
        for u in (-1,1):
            for v in (-1,1):
                height=.855 if u==s else .456
                B.block('81563C',(q+.174*u,y+.176*v,z+height*.5),(.042,.048,height))

def riva_portico(t,n,span,side,key):
    rng=random.Random(2704+key)
    p=track(t,-8.83)
    p.z=WATER
    yaw=walk_dir(t)-pi
    B=Riviera(p,yaw)
    w=span*n
    r=span*.395
    spring=1.826
    top=spring+r+.675
    length=5.236
    stone=('F0D4AB','EAC199','FDDFC0','F5CD9E')
    for j in range(n):
        x=span*(j+.5-n*.5)
        B.vault(x,-length*.5,length,-.81,spring,top,r,span,'E0BF9A','866E65',24)
    B.block('C59976',(0,0,top+.037),(w+.49,length+.36,.28))
    B.block('FCE8BF',(0,0,top+.23),(w+.62,length+.48,.19))
    B.block('F4DAAD',(0,0,top+.349),(w+.61,length+.465,.063))
    for face in (0,2):
        B.face(face,length)
        for j in range(n):
            x=span*(j+.5-n*.5)
            B.arc(x,-.104,spring,r,.405,stone,21)
            for s in (-1,1):
                B.block('F8E3BA',(x+s*(r+.189),-.048,spring*.5),(.372,.211,spring))
                B.block('FFF4D4',(x+s*(r+.196),-.163,spring),(.528,.175,.179))
            for i in range(8):
                B.block('BFA187' if i%2 else 'E1BD96',(x-2.49+i*.65,-.018,top-.082),(.589,.07,.107))
            B.block('AC7F5D',(x,-.072,top+1.255),(span,.111,.096))
            for i in range(1,round(span/.26)):
                u=x+span*(i/round(span/.26)-.5)
                B.block('67585A',(u,-.062,top+.803),(.039,.052,.862))
            if (j+key)%2==0:riva_flowers(B,x+.31,-.214,top+1.106,2.06,rng)
        for j in range(n+1):
            x=(j-n*.5)*span
            if (j+key+face)%3==0:
                riva_blossoms(B,(x,-.411,top+.77),1.86,3.1,key*138+face+j)
            B.block('EDD0A5',(x,-.025,(top-.42)*.5),(.469,.19,top+.42))
            for i in range(11):
                h=(top-.213)/11
                B.block(rng.choice(stone),(x,-.132,h*(i+.5)+.089),(.486+.124*(i%2),.12,h-.04))
            B.block('FDDFB6',(x,-.082,top+.774),(.416,.422,.824))
            B.block('FFF3D9',(x,-.082,top+1.237),(.573,.59,.146))
        if (face==0 and side==1) or (face==2 and side==-1):
            B.block('997554',(-w*.5,2.64,top+1.25),(.117,5.37,.116))
            for i in range(20):
                B.block('68554F',(-w*.5,.181+.259*i,top+.796),(.05,.05,.84))
    B.face()
    # Stair runs parallel to the quay before turning back to the promenade.
    stairs=round((top+.363+p.z-track(t).z)/.171)
    end=side*(w*.5+.271+.32*stairs+1.)
    lo=t-end/311.
    inv=M.Rotation(-yaw,3,'Z')
    for j in range(3):
        q=inv@(track(lo,-walk_w(lo)-.56)-p)
        lo+=(q.x-end)/311.
    B.block('DBBA94',(end,(q.y-.81)*.5,q.z*.5-.376),(2.14,q.y+.81,q.z+.719))
    for j in range(stairs):
        x=side*(w*.5+.274+.32*(j+.5))
        z=top+.368-(top+.368-q.z)*(j+1)/stairs
        B.block('DDC09A',(x,.48,z*.5-.469),(.324,2.296,z+.85))
        B.block('F9E9C6',(x,.48,z-.051),(.342,2.48,.099))
        if j%3==0:
            for y in (-.606,1.573):
                B.block('67483C',(x,y,z+.473),(.065,.071,.94))
    for y in (-.606,1.573):
        B.branch('956644',(side*(w*.5+.249),y,top+1.219),(end-side*1.04,y,q.z+.876),.052,k=6)
    # Coursed limestone and a darker wet line on the exterior stair cheeks.
    for i in range(8):
        z=.216+.461*i
        run=.32*stairs*(top+.094-z)/(top+.362-q.z)
        left=0.
        while left<run-.137:
            width=min(run-left,rng.uniform(.577,1.171))
            x=side*(w*.5+.274+left+width*.5)
            for y in (-.671,1.633):
                B.block(rng.choice(stone) if i else 'AF9881',(x,y,z),(width-.032,.061,.422))
            left+=width
    # Guard the returns beside the stair opening.
    for a,b in ((-2.68,-.606),(1.573,2.672)):
        x=side*(w*.5+.108)
        B.block('946340',(x,(a+b)*.5,top+1.254),(.076,b-a,.084))
        count=round((b-a)/.24)
        for j in range(count):
            B.block('554847',(x,a+j*(b-a)/count,top+.84),(.045,.044,.896))
    if key%2==0:
        for j in range(2):
            x=-side*(w*.5-3.526-4.718*j)
            riva_ombrellone(B,x,0.,top+.39,1.806,'ED9074' if j==0 else 'F6BD71')
    for j in range(n+1):
        x=span*(j-n*.5)
        B.branch('82503B',(x,-3.098,-.54),(x,-3.098,1.147),.119,k=8)
        B.branch('FFF4DA',(x,-3.098,1.141),(x,-3.098,1.275),.129,k=8)
    B.emit('Loggia sul porto')

def riva_avenue():
    B=Riviera(O)
    t=3.07
    foot=inland(t,62)+Z*.11
    yaw=walk_dir(t)-pi+rad(8)
    # Bend the upper flight into the actual campanile door, above its retaining wall.
    landing=foot-M.Rotation(yaw,3,'Z')@Y*4.691+Z*.287
    offset=landing-inland(t,57.18)-Z*.179
    for i in range(118):
        if i and i%30==0:
            B.emit('Salita alla torre')
            B=Riviera(O)
        d=4.881+.447*i
        p=inland(t,d)+Z*.179+offset*smooth(26.,57.18,d)
        p.z-=.923
        up=V((sin(t),-cos(t),0))
        side=up.cross(Z)
        B.add('E7CFAD' if i%4 else 'F7E0BD',
              [p+up*u+side*v+Z*h for h in (0,.923) for u,v in ((-.286,-1.73),(-.286,1.73),(.286,1.73),(.286,-1.73))],
              [(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)])
        for s in (-1,1):
            q=p+side*s*1.819
            B.block('FCE5C1',q+Z*.386,(.298,.51,1.386))
            if i%12==0:
                B.block('E9C59C',q+Z*1.217,(.495,.614,1.06))
                B.block('FFDFB4',q+Z*1.798,(.599,.639,.168))
                B.glob('F8C985',q+Z*2.062,(.196,.196,.199),10,6)
            if i%2==0 and 8<i<106:
                riva_cluster(B,q+side*s*.691+Z*.931,(.745,.886,.691+.18*sin(i*.45)),
                             ('477B3C','7C9E45','548B3C')[(i+s)%3],i)
    B.emit('Salita alla torre')
    B=Riviera(foot,yaw)
    B.block('E0B890',(0,-4.124,-1.236),(5.315,2.154,2.836))
    B.block('FFE2C2',(0,-4.124,.235),(5.513,2.24,.126))
    B.emit('Sagrato')

def riva_lanes():
    # Pale transverse lanes bind the terraces together and break the long slope.
    for start,end,d in ((2.88,3.262,30.35),(2.906,3.246,54.25),(2.905,3.227,76.32),
                        (1.65,1.76,29.5),(4.388,4.508,30.22)):
        B=Riviera(O)
        prev=None
        count=round((end-start)*343)
        for i in range(count+1):
            t=start+(end-start)*i/count
            if abs(t-3.07)<.009:
                prev=None
                continue
            y=d+.54*sin(55*t+d)
            p=inland(t,y)
            p.z+=.319
            side=V((sin(t),-cos(t),0))
            curb=p-side*.831
            inner=p+side*.92+Z*.061
            curr=[curb-Z*.948,curb,curb+side*.174,inner,inner-Z*.437]
            if prev:
                B.add('E4C199',prev+curr,[(0,1,6,5),(2,3,8,7),(3,4,9,8)])
                B.add('F8DBB5',[prev[1],prev[2],curr[2],curr[1]],[(0,1,2,3)])
            prev=curr
        B.emit('Vicolo')

def riva_cypress(B,p,h,rng):
    r=h*rng.uniform(.052,.086)
    B.branch('73543C',p-Z*.64,p+Z*(h*.629),.229,.098,7)
    k=9
    vs,fs,tones=[],[],[]
    lean=V((rng.uniform(-.47,.47),rng.uniform(-.27,.27),0))
    for j,(u,v) in enumerate(((.068,.156),(.139,.564),(.245,.888),(.394,1.),(.563,.939),
                              (.717,.664),(.849,.443),(.922,.239),(.973,.11),(.999,.024))):
        q=p+lean*u+Z*u*h
        for i,a in enumerate(angles(k)):
            d=V((cos(a),sin(a),0))
            vs.append(q+d*r*v*rng.uniform(.84,1.23))
            light=.363*u+.27*cos(a+.46)+rng.uniform(-.16,.15)
            tones.append(blend(paint('153D43'),paint('5F8940'),light))
            if j:
                a=j*k+i
                b=j*k+(i+1)%k
                fs.append((a-k,b-k,b,a))
    top=len(vs)-k
    vs.extend((p+Z*(h*.043),p+lean+Z*h*1.017))
    tones.extend([tones[0],tones[-1]])
    for i in range(k):
        j=(i+1)%k
        fs.extend(((top+k,j,i),(top+k+1,top+i,top+j)))
    B.add(tones,vs,fs)
    for j in range(31):
        u=rng.uniform(.18,.938)
        a=j*2.4
        s=r*(sin(pi*u)**.6)
        v=V((cos(a),sin(a),0))
        q=p+lean*u+Z*(u*h)+v*(s*.789)
        c=('194740','255A43','327048','4C8243','6D933F')[min(4,int((1+cos(a+.41))*1.59+u+rng.random()*.273))]
        riva_cluster(B,q,(s*.481,s*.439,h*.108),c,j)

def riva_canopy(B,p,r,rng):
    h=r*1.854
    B.branch('67503E',p-Z*.61,p+Z*(h+.121),r*.125,r*.063)
    for j in range(8):
        a=j*2.394
        v=V((cos(a),sin(a),0))
        q=p+v*r*rng.uniform(.34,.796)+Z*h*rng.uniform(.84,1.165)
        B.branch('826449',p+Z*h*.461,q,r*.067,r*.029)
        riva_cluster(B,q,(r*.725,r*.652,r*.673),'235B41',j+13)
        for k in range(5):
            b=a+k*1.56
            u=V((cos(b),sin(b),0))
            shade=(.54*cos(b+.82)+.23*cos(a+.31)+.389+rng.uniform(-.08,.12))
            tone=('306742','558533','76A43C','A2C346','BED955')[max(0,min(4,round(shade*4)))]
            riva_cluster(B,q+r*(.429*u+(.35+.164*cos(j+k))*Z),(.535*r,.484*r,.513*r),tone,a+b)

def riva_greenery(t0,t1,seed):
    rng=random.Random(seed)
    footprints=[]
    for t,d,w,h,_,turn in (*RIVIERA_LOTS,(3.07,62,7,7,1,8)):
        if t0<=t<=t1:
            count=round(w/3.23)
            entry=0. if count%2 else w*.5/count
            footprints.append((inland(t,d),M.Rotation(pi-walk_dir(t)-rad(turn),3,'Z'),w*.5,h*.5,entry))
    planted=[]
    beds={}
    for layer in range(4):
        for i in range(round((t1-t0)*343)):
            t=rng.uniform(t0,t1)
            d=rng.uniform(8.39,99)
            p=inland(t,d)
            r=(1.28,rng.uniform(1.97,3.81),rng.uniform(.64,1.35),rng.uniform(.56,1.15))[layer]
            if abs(t-3.07)*(313+d)<3.14+r and d<65:continue
            if abs(d-30)<1.65 or 2.85<t<3.3 and min(abs(d-54),abs(d-76))<1.476:continue
            for center,rotate,w,h,entry in footprints:
                q=rotate@(p-center)
                if abs(q.x)<w+r+.497 and -h-r-2.56<q.y<h+r+.569:break
                if abs(q.x-entry)<2.03+r and -h-7.16-r<q.y<-h:break
            else:
                if any((p-o).length<(r+s)*.816 for o,s in planted):continue
                planted.append((p,r))
                cell=(int(p.x//25),int(p.y//24))
                if cell not in beds:beds[cell]=Riviera(O)
                B=beds[cell]
                if layer==0:riva_cypress(B,p,rng.uniform(8.,16.),rng)
                elif layer==1:riva_canopy(B,p,r,rng)
                else:
                    for j in range(9):
                        q=p+r*V((.726*cos(j*2.414),.58*sin(j*2.414),rng.uniform(.17,.93)))
                        riva_cluster(B,q,(r*.754,r*.643,r*.57),rng.choice(('36714B','568E39','90B33D','77A142')),j)
    # An irregular treeline above the last row of houses hides the bare
    # terrace and blends the cypresses into the more distant forest.
    for i in range(round((t1-t0)*286)):
        t=rng.uniform(t0,t1)
        p=inland(t,rng.uniform(102.,117.))
        cell=(int(p.x//25),int(p.y//24))
        if cell not in beds:beds[cell]=Riviera(O)
        B=beds[cell]
        if i%10==3:
            riva_cypress(B,p,rng.uniform(8.62,15.7),rng)
        else:
            r=rng.uniform(2.,5.)
            crown=p+Z*rng.uniform(1.27,4.96)
            B.branch('684A36',p-.37*Z,crown,.19,.11)
            riva_cluster(B,crown,(r,r,r),'275C42',i*.726)
            for j in range(6):
                a=j*2.394+i
                pos=crown+V((.724*r*cos(a),.69*r*sin(a),r*(.15+.55*sin(2.1*a))))
                color=rng.choice(('397449','4F923E','87B345','749635','438853'))
                riva_cluster(B,pos,(.584*r,.56*r,.552*r),color,2.37*i+j)
    for B in beds.values():B.emit('Giardini terrazzati',True)

def town():
    group(VILLAGE)
    for i,lot in enumerate(RIVIERA_LOTS):
        riva_villa(lot,i)
    riva_campanile()
    riva_avenue()
    riva_lanes()
    for i,spec in enumerate(((2.918,3,6.21,1),(3.016,3,5.99,1),(3.123,4,6.41,1),(3.242,2,5.85,-1))):
        riva_portico(*spec,i)
    for t0,t1,seed in ((2.85,3.30,331),(1.60,1.80,743),(4.35,4.55,369)):
        riva_greenery(t0,t1,seed)
