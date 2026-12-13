"""大肥鱼. Section and drawing coordinates are from the DS portrait sheet.
Origin between the eyes, positive Y to her left, Z up. No adult head scaling.
"""
K_HEAD=V((-.791,-.02,1.134))
K_YAW=rad(-62.)
K_UNIT=.000684
K_ROOT=V((-.785,-.011,1.008))
K_ANGLE=rad(-58.)
K_ORIENT=M.Rotation(K_ANGLE,3,'Z')

# The face, hair and porcelain share one restrained, slightly violet palette.
deep=mat('Ink blue · dress','262458',.74)
azure=mat('Bows · gentian','7ABEFF',.45,e=.055)
wave=mat('Glacé · sky blue','8DBEFF',.317,e=.129)
sugar=mat('Porcelain frills','FFF7F8',.671,e=.116)
luster=mat('Glints · white','FFFDF4',.231,e=.416)
marine=mat('Bleu de Sèvres','344297',.296,coat=.41)
ocean=mat('Carriage · dark petrol','23364F',.312,.135,coat=.27)
webbing=mat('Seat belt · indigo','2D2B43',.812)
cove=mat('Life jacket · woven edge','62556D',.724)
gum=mat('Caramel seat · trim','D69262',.697)
padded=mat('Caramel seat · suede','B5704B',.683)
fade=mat('Mauve lace','D6CAE9',.778)
shade=mat('Little leggings · indigo','333061',.764)
shoewax=mat('Patent leather · blackberry','262445',.256,.056,coat=.82)
baby=mat('Milk and peaches','FFD9C8',.652,e=.067)

def kpoint(u,v,d):
    return V((d,u,375-v))*K_UNIT

# Row, cheek width, nose-to-chin profile, ear line, occipital profile.
DS_FACE=[
    (112,4,-10,-14,-19),(115,35,25,-14,-51),(129,80,70,-13,-94),
    (156,122,113,-10,-139),(186,153,139,-7,-169),(214,173,157,-5,-188),
    (246,188,170,-4,-202),(276,196,178,-2,-211),(314,199,181,1,-214),
    (350,195,177,5,-211),(372,189,176,8,-205),(392,183,179,13,-196),
    (410,179,184,18,-183),(425,176,189,26,-168),(439,170,188,34,-150),
    (453,160,183,43,-127),(466,146,174,52,-102),(480,122,159,63,-66),
    (490,96,145,77,-29),(497,69,129,88,19),(501,42,114,94,55),(503,6,102,98,91)]
@lru_cache(4096)
def puff(v):
    i=bisect_right([a[0] for a in DS_FACE],v)-1
    i=min(len(DS_FACE)-2,max(i,0))
    a,b,c,d=(DS_FACE[k] for k in (max(i-1,0),i,i+1,min(i+2,len(DS_FACE)-1)))
    h=c[0]-b[0]
    f=min(1.,max(0.,(v-b[0])/h))
    s=f*f*(3-2*f)
    return tuple(b[j]*(1.-s)+c[j]*s+h*f*(1-f)*((1-f)*(c[j]-a[j])/(c[0]-a[0])
             -f*(d[j]-b[j])/(d[0]-b[0])) for j in range(1,5))

def ds_depth(u,v):
    w,d,k,_=puff(v)
    t=min(abs(u)/w,1.)
    socket=gauss(u,v,0,366,194,48)
    x=d+(k-d)*(1.-sqrt(1.-t*t))**(1.14-.28*socket)
    # At the widest point the front and occiput share the same tangent.
    # A full cheek offset at that seam used to fold the last surface strip
    # behind the start of the rear arc, especially under the left cheek.
    inset=4.9*gauss(abs(u),v,112,435,63,44)+11.5*gauss(abs(u),v,79,365,61,41)
    x+=(4.3*gauss(u,v,0,393,10,7)-2.8*gauss(u,v,0,449,25,21)-inset)*smooth(1.,.79,t)
    # Round cheeks meet one shallow orbital plane. The coloured surface
    # of the eye follows this plane even when viewed directly from the side.
    h=v-430.
    chin=189.-.0122*h*h-.0028*u*u
    chin_weight=smooth(384.,406.,v)*smooth(499.,490.,v)*smooth(min(136.,.94*w),min(37.,.5*w),abs(u))
    x+=(chin-x)*chin_weight
    orbit=168.-.00273*u*u+.028*(v-362.)
    radius=hypot((abs(u)-86.)/62.,(v-362.)/(49. if v<362. else 38.))
    mask=(1.-smooth(.38,1.83,radius))*smooth(0.,36.,abs(u))*smooth(1.,.82,t)
    mask*=1.-smooth(381.,406.,v)*smooth(108.,36.,abs(u))
    return x+(orbit-x)*mask

def mochi(po):
    skin=paint_surface('Silk skin · mochi','FFF1E3',.259)
    rings=[]
    colors=[]
    for v in [*range(112,302,2),*range(302,504)]:
        w,d,k,back=puff(v)
        line=[]
        for i in range(352):
            a=pi*(i/258-.5) if i<258 else pi*(.5+(i-258)/94)
            u=w*sin(a)
            x=ds_depth(u,v) if i<258 else k+(k-back)*cos(a)
            line.append(kpoint(u,v,x))
            c=blend(paint('FFF4EF'),paint('F8B2A2'),.51*smooth(146,191,abs(u))+.24*smooth(344,248,v))
            face=smooth(18.,119.,x)
            c=blend(c,paint('FF919A'),face*.554*gauss(abs(u),v,104,421,48,21))
            c=blend(c,paint('F38986'),face*.401*gauss(abs(u),v,85,334,52,18))
            c=blend(c,paint('D87378'),face*.384*gauss(u,v,0,399,1.26,.92))
            colors.append(c)
        rings.append(line)
    colors.extend((colors[0],colors[-1]))
    painted(shell('DS · mochi cheeks',rings,skin,po,caps='fan',flip=True),colors)
    for s in (-1,1):
        ball('Pinna · little fin',kpoint(s*167,405,8),(.014,.011,.02),baby,po,33)
    return skin

def lagoon(po):
    lens=paint_surface('Lagoon iris · milk glass','334499',.59,.468)
    pen=paint_surface('Ink · black plum','291737',.149)
    crease=paint_surface('Ink · rose tea','B36476',.177)
    def color(u,v,s,q):
        x,y=(u-77.*s)/34.8,(v-374.8)/39.6
        d=hypot(x,y)
        a=atan2(y,x)
        # The baked version retains the same sapphire pupil and broken
        # lower reflection as the animated eye, including its radial rays.
        c=blend(paint('0E0A33'),paint('303B87'),smooth(-.78,-.244,y))
        c=blend(c,paint('6799F8'),smooth(-.22,.58,y+.023*cos(5*a+2*d)))
        ray=cos(23*a+.63*sin(8*a)-1.7*d)+.57*sin(39*a+.92*d)
        fan=smooth(.184,.44,d)*smooth(.90,.686,d)
        c*=1.+.163*ray*fan
        cup=hypot(.864*(x-.036),1.156*(y-.847))
        jewel=.073*sin(12*a+1.48*d)+.027*ray
        c=blend(c,paint('63C1FF'),.77*smooth(.756,.682,cup+jewel))
        c=blend(c,paint('8EE1FF'),.754*smooth(.549,.479,cup-.41*jewel))
        c=blend(c,paint('BDEBFF'),.8*gauss(x,y,.05,.611,.38,.202))
        c=blend(c,paint('1C174B'),smooth(.842,.983,d))
        pupil=hypot((x-.004)*1.156,y+.013)
        c=blend(c,paint('110934'),smooth(.368,.313,pupil))
        c=blend(c,blend(paint('171755'),paint('5176C3'),smooth(-.091,.329,y)),smooth(.306,.267,pupil))
        c*=.571+.429*smooth(.055,.286,q)
        c=blend(c,paint('ACB8FE'),.61*gauss(x,y,.214,-.554,.35,.188))
        gleam=(catchlight(x,y,-.356,-.524,.228,.186)+catchlight(x,y,-.086,-.302,.062,.054)+
               catchlight(x,y,.472,-.461,.066,.042)+catchlight(x,y,-.69,.368,.091,.038)+
               smooth(1.12,.85,sqrt(abs(x-.581)/.211)+sqrt(abs(y-.421)/.197)))
        white=blend(paint('FFFAFD'),paint('CBB8D0'),.879*smooth(.251,.109,q))
        return blend(blend(c,paint('FFFFFF'),gleam),white,smooth(.96,1.02,d))
    def lids(w):
        k=max(0.,1.-w*w)
        mid=375.+4.8*w
        up=mid-42.4*k**.666*(1.-.129*w)
        down=mid+26.2*k**.386+4.31*k**.78*w
        return up,down,379.-3.27*w+12.84*k**.926
    for s in (-1,1):
        def at(u,v,lift=0.):
            return kpoint(s*u,v,ds_depth(u,v)+lift)
        def eye(f,t):
            w=(f-.5)*1.9976
            u=87.5+55.6*w
            up,down,mid=lids(w)
            v=up+(down-up)*t
            # The centre catches light, but both edges sit behind the ink.
            push=1.05+3.1*(1.-w*w)*sin(t*pi)**.827
            return at(u,v,push),at(u,mid+.16*t,1.),color(u*s,v,s,t)
        panel('Lagoon · cornea',lens,po,180,80,eye,s>0,'iris')
        def lid(f,t):
            w=(f-.5)*1.9996
            u=87.5+55.6*w
            up,_,mid=lids(w)
            q=max(.0,1.-w*w)**.497
            a=(2.81+11.97*q+7.99*w*q)*(.044+.956*smooth(.0,.174,f))
            a+=3.64*smooth(.646,.999,w)
            pigment=blend(paint('0E0D21'),paint('711D25'),f**3)
            pigment=blend(pigment,paint('6366A7'),.39*gauss(w,t,.011,.694,.327,.134))
            v=up+a*(.204-t)
            v2=mid+(.54*a+.285)*(.353-t)
            return at(u,v,2.32),at(u,v2,2.94),pigment
        panel('DS · upper line',pen,po,160,11,lid,s<0,'lid')
        def bottom(f,t):
            w=f*1.999-.9995
            u=87.5+55.6*w
            _,down,mid=lids(w)
            v=(t-.426)*(.48+1.37*smooth(.61,.99,w)+.49*smooth(-.36,-.92,w))
            tone=blend(paint('E6A6A9'),paint('8F3940'),smooth(.48,1.,w))
            return at(u,down+v,1.42),at(u,mid+v*.48,1.64),tone
        panel('DS · lower lash',pen,po,148,3,bottom,s>0,'lower')
        def fold(f,t):
            w=-.821+1.24*f
            u=87.5+55.6*w
            up,_,mid=lids(w)
            v=up-16.7+(t-.5)*(.27+2.5*sin(pi*f)**.58)+3.4*f
            return at(u,v,2.62),at(u,v+(mid-up)*.49,2.79),blend(paint('CA6364'),paint('FFE5DB'),f**1.6)
        panel('DS · eyelid fold',crease,po,95,4,fold,s>0,'crease')
        def brows(f,t):
            u=39.+88.*f
            v=297.-13.5*sin(pi*f)-4.8*f+(t-.5)*(.28+2.68*sin(pi*f)**.764)
            return at(u,v,2.53),None,blend(paint('343372'),paint('6064A1'),f)
        animate(panel('DS · arched brows',pen,po,90,5,brows,s>0),'brow')
        # The fan and the outer wing taper from within the ink, with the
        # same parallel-transported roots in the open and closed poses.
        for w,dx,dy,r,swoop in ((.941,18.63,11.1,18.43,6.7),(.831,17.1,1.3,9.37,5.7),(.69,13.3,-3.4,6.58,4.14),
                                (.539,9.3,-6.45,3.49,1.47),(.28,6.75,-15.3,5.64,1.73),(.127,4.21,-14.2,6.4,2.31),
                                (.013,-1.68,-10.8,1.95,1.41),(-.44,-6.55,-11.2,2.07,-1.72)):
            def tip(f,t):
                a=(t-.5)*r*(1.-.985*f)**1.28
                u=87.5+55.6*w+dx*f+(a*sin(pi*w))
                up,_,mid=lids(w)
                v=up-5.+dy*f+swoop*sin(pi*f)+a
                h=mid-1.21-.37*abs(dy)*f+.41*a
                c=blend(paint('160D26'),paint('733038'),smooth(.14,1.,w))
                return at(u,v,2.37+3.1*f),at(u,h,3.14+3.63*f),c
            panel('DS · eyelash',pen,po,28,5,tip,s>0,'lid')
        for w,dx,dy in ((.387,2.2,1.93),(.553,1.75,1.76),(.921,5.41,.61)):
            def lower_tip(f,t):
                u=87.5+55.6*w+dx*f+(t-.5)*1.41*(1.-.95*f)
                _,down,mid=lids(w)
                return at(u,down-.243+dy*f,1.67),at(u,mid-.24+.22*dy*f,1.65),paint('964955')
            panel('DS · lower accent',pen,po,11,3,lower_tip,s>0,'lower')


def call_for_rice(po,skin):
    lips=paint_surface('Ink · cranberry','9F3F50',.175)
    mouth=paint_surface('Inner smile · strawberry','F29D9A',.292)
    def lip(f,t,edge=0.,lift=0.):
        k=f*1.99996-.99998
        q=max(0.,1.-k*k)
        u=37.29*k
        # A little notch at each corner of the upper lip gives the
        # open-mouthed cheer its silhouette without exposing the cheek.
        top=441.-34.42*q**.545+1.77*cos(k*pi*1.847)*q-6.22*exp(-((abs(k)-.626)/.159)**2)
        low=441.+47.6*q**.458
        v=top+(low-top)*t
        h=435.24+7.47*q**.685+.64*t
        # Fit both edges to the cheek, including the steep underside of the smile.
        radius=edge*(.895+.445*abs(k))
        du,dv=radius*k,radius*(2*t-1)*sqrt(q)
        def on_cheek(y,z):
            return kpoint(y,z,ds_depth(y,z)+.36+lift)
        a=on_cheek(u+du,v+dv)
        b=on_cheek(u*.559+du,h+dv)
        return a,b,k
    def aperture(f,t):
        a,b,k=lip(f,t)
        tongue=smooth(.153,.234,t-.364*k*k+.104*k)
        c=blend(paint('973647'),paint('EA7779'),.15+.56*t)
        c=blend(c,blend(paint('FFB0B0'),paint('EF788E'),.114+.277*(1.-t)),tongue)
        c=blend(c,paint('FFF7EB'),smooth(.093,.047,abs(k-.494)+max(0.,t-.039)*1.19))
        return a,b,c
    panel('DS · Itadakimasu',mouth,po,201,81,aperture,True,'smile')
    for s in (-1,1):
        def rim(f,t):
            a,b,_=lip(f,0. if s>0 else 1.,2*t-1,.14)
            dye=blend(paint('862F42'),paint('E17980'),.939 if s<0 else 0.)
            return a,b,dye
        rig='bowLip' if s>0 else 'lipGlow'
        panel('DS · lip contour',lips,po,202,4,rim,s<0,rig)
        # Return the outermost half of the lip to the cheek in depth.
        # The folded rim must stay connected when seen exactly edge-on.
        def wall(f,t):
            a,b,_=lip(f,0. if s>0 else 1.,1.,.14-.95*t)
            return a,b,paint('FFE5DC')
        panel('DS · lip return',skin,po,202,3,wall,s>0,rig)

def whale_passenger():
    group(FACE)
    po=anchor('Sea breeze · portrait',K_HEAD,(0.,0.,K_YAW))
    cheeks=mochi(po)
    lagoon(po)
    call_for_rice(po,cheeks)
    tide_hair(po)
    for ob in po.children:
        tag=ob.get('rig','head')
        ob['rig']='ds'+tag[0].upper()+tag[1:]
    child_seat()
    little_maid()
