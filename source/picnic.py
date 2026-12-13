"""Two gestures with independent shoulder rotation and counter-rotating wrists."""
porcelain=mat('Rice bowl · white glaze','FBF9FF',.234,coat=.72,e=.123)
rice_glaze=paint_surface('Steamed rice · grains','FFFCF4',.205,.843)
bamboo=mat('Bamboo · polished','A4653A',.491,coat=.214)
cedar=mat('Cedar · ends','583220',.66)

def steamed_rice(po,center):
    # Individual grains on a shallow dome. The centre is solid even
    # when the camera looks directly into the bowl from above.
    core=mat('Shiromai','FFF9F0',.831,e=.176)
    def mound(a,h):
        x,y=sqrt(1.-h*h)*cos(a),sqrt(1.-h*h)*sin(a)
        ripple=.00307*sin(8.*x+1.873)*sin(7.*y-.421)+.00134*cos(17.*x+2.*y)*sin(12.*y)
        return center+V((.0837*x,.0837*y,.067*h+ripple))
    bed=[[mound(t,.99996*sin(.5*pi*j/48)) for t in angles(108)] for j in range(49)]
    shell('Rice · mound',bed,core,po,caps='fan')
    vs,fs,colors=[],[],[]
    rng=random.Random(8341)
    count=1631
    for j in range(count):
        t=2.399963*j+.127*rng.random()
        h=(j+.25)/count
        a=V((cos(t)*sqrt(1.-h*h),sin(t)*sqrt(1.-h*h),h)).normalized()
        b=a.cross(Z).normalized()
        a2=a.cross(b)
        slope=t*2.13+2.86*rng.random()
        u=(b*cos(slope)+a2*sin(slope)).normalized()
        v=a.cross(u)
        p=mound(t,h)+a*(rng.random()*.00146-.00109)
        length=.00335+rng.random()*.00119
        width=.00185+.000845*rng.random()
        for i,q in enumerate((-.999,-.924,-.68,-.33,.0,.34,.706,.946,.999)):
            r=width*max(.079,1.-q*q)**.44
            base=len(vs)
            for k,f in enumerate(angles(11)):
                x=p+length*q*u+v*(r*cos(f)+.000472*q*q)+r*.84*sin(f)*a
                vs.append(x)
                colors.append(blend(paint('E9D4C8'),paint('FFFFFC'),.643+.216*a.z+.131*sin(f)+.165*q))
                if i:
                    s=base+k
                    z=base+(k+1)%11
                    fs.append((s-11,z-11,z,s))
            if i==0:fs.append(tuple(reversed(range(base,base+11))))
            if i==8:fs.append(tuple(range(base,base+11)))
    painted(geom('Shiromai · separate grains',vs,fs,rice_glaze,po),colors)

def rice_bowl(po):
    p=V((.001,-.042,.016))
    levels=[(.0008,.001),(.029,.001),(.032,.002),(.033,.009),(.034,.012),
            (.046,.014),(.058,.019),(.068,.026),(.078,.038),(.085,.051),(.089,.064),
            (.09,.077),(.089,.08),(.086,.08),(.085,.077),(.083,.061),(.071,.032),(.048,.021),(.001,.021)]
    rim=[[p+V((r*cos(a),r*sin(a),z)) for a in angles(128)] for r,z in levels]
    shell('Gohan · porcelain',rim,porcelain,po,sub=1,caps=True)
    for r,z,width,m in [(.0324,.008,.00115,marine),(.08865,.065,.00191,marine),
                        (.0892,.069,.00106,azure),(.0898,.078,.00084,marine)]:
        ring('Indigo stripe',p+z*Z,r,width,m,po,Z,seg=102,k=10)
    def surface(u,v,d):
        z=.037+.0183*v
        i=next(i for i in range(1,len(levels)) if z<=levels[i][1])
        low,bottom=levels[i-1]
        rad,top=levels[i]
        radius=low+(rad-low)*(z-bottom)/(top-bottom)+.0011+d
        a=.311*u+.046
        return p+V((radius*cos(a),radius*sin(a),z))
    whale_mark(po,surface)
    steamed_rice(po,p+.073*Z)
    # A thin reflected crescent under the cobalt lip.
    tube('China · glint',[p+V((.08975*cos(a),.08975*sin(a),.07476)) for a in (k*.014-.68 for k in range(50))],
         [.00017+.00063*sin(pi*k/49) for k in range(50)],luster,po,8)
    # Flat palm under the foot ring, curled fingers visible across the front.
    ball('Bowl · palm',(.0,-.013,.001),(.0283,.04,.0158),baby,po,30)
    for i in range(4):
        x=.02-.013*i
        t=(1.,.953,.944,.811)[i]
        q=[(x,-.013,.001),(x,-.032,.004),(x,-.045*t,.008),
           (x,-.057*t,.017),(x,-.061*t,.022)]
        tube('Bowl · fingers',q,[.008,.00742,.00717,.00691,.00622],baby,po,14,steps=5,ref=X)
        ball('Bowl · fingertip',q[-1],.00628,baby,po,17)
    pts=[(.013,.012,-.001),(.027,.009,.001),(.032,-.002,.014),(.034,-.007,.025),(.033,-.011,.03)]
    tube('Bowl · thumb',pts,[.013,.012,.01,.0086,.0073],baby,po,19,steps=6)
    ball('Bowl · nail',(.039,-.011,.028),(.0022,.005,.0054),nail_glaze,po,21)
    ball('Bowl · thumb pad',pts[-1],.0076,baby,po,19)

def chopsticks(po):
    grip=V((.018,.008,.002))
    ball('Chopsticks · palm',(.0,.004,.002),(.024,.0265,.028),baby,po,32)
    # Each fingertip rolls inward around the two tapered sticks. The
    # index reaches over the upper shaft, the little finger stays tucked in.
    for j in range(4):
        z=.0228-.01355*j
        y=(.026,.03,.029,.024)[j]
        d=(.033,.035,.033,.029)[j]
        sweep=(.0073,.0037,-.0009,-.0041)[j]
        pts=[(-.005,.004,z),(.003,.66*y,z+.44*sweep),(.016,y,z+.95*sweep),
            (d-.004,.851*y,z+sweep-.00052),(d,.452*y,z-.0025+.572*sweep),
            (d-.0012,.196*y-.0025,z-.0069+.393*sweep)]
        radius=(.00827,.0078,.00762,.00726)[j]
        tube('Chopsticks · finger',pts,[.0094,.0089,.0087,.0086,.008,radius],baby,po,18,steps=8)
        ball('Chopsticks · tip',pts[-1],radius*1.015,baby,po,23)
        nail=V(pts[-1])+V((radius*.87,.0008,.0017))
        ball('Chopsticks · nail',nail,(.00183,.00489,.0042),nail_glaze,po,21,M.Rotation(.24,3,'X'))
    for s in (-1,1):
        mid=grip+V((.004,.006*s,0.))
        tilt=V((-.211,.595+.129*s,.901)).normalized()
        tip=mid-.048*tilt
        end=mid+.151*tilt
        tube('Chopsticks · taper',[tip,mid,end-.026*tilt,end],[.002,.00331,.0041,.00431],bamboo,po,22)
        ball('Chopsticks · tip',tip,.00202,bamboo,po,13)
        tube('Chopsticks · lacquer',[end-.023*tilt,end],.00447,cedar,po,20)
        ball('Lacquer · rounded end',end,.00441,cedar,po,22)
        tube('Lacquer · glint',[mid+.045*tilt+.00358*X,end-.025*tilt+.00415*X],.000317,gum,po,8)
        for h in (.012,.016,.024):
            ring('Chopsticks · gilt',end-h*tilt,.00428,.000412,brass,po,tilt,seg=25,k=7)
    pts=[(.012,-.008,-.009),(.022,-.017,-.002),(.028,-.012,.013),(.027,-.004,.025)]
    tube('Chopsticks · thumb',pts,[.011,.0116,.009,.0081],baby,po,17,steps=6)
    ball('Chopsticks · thumb pad',pts[-1],.0081,baby,po,25)
    ball('Thumb · nail',(.0338,-.0053,.0254),(.00193,.0043,.005),nail_glaze,po,19,M.Rotation(.381,3,'X'))

def picnic_pivots(s):
    shoulder=V((-.004,.083*s,-.006))
    wrist=V((.157,-.274,.113)) if s<0 else V((.148,.244,.102))
    return shoulder,wrist

def picnic_rig():
    def point(x):
        p=K_ROOT+K_ORIENT@x
        return (p.x,p.z,-p.y)
    return [[point(p) for p in picnic_pivots(s)] for s in (-1,1)]

def tea_sleeves(s):
    po=anchor('DS · raised sleeve',K_ROOT,(0.,0.,K_ANGLE))
    po['rig']='dsBowlArm' if s<0 else 'dsChopArm'
    a,b=picnic_pivots(s)
    elbow=a.lerp(b,.491)+V((.013,.009*s,-.027))
    direction=(b-elbow).normalized()
    # Keep the inside of the elbow open. The radius of the fillet is
    # greater than the sleeve radius even where the cloth gathers.
    shoulder=(elbow-a).normalized()
    knots=[(*q,r) for q,r in [(a-.028*shoulder,.011),(a-.019*shoulder,.029),
          (a,.044),(a+.029*shoulder,.050),(a+.057*shoulder,.047),
          (elbow-.042*shoulder,.042),(elbow-.023*shoulder,.039),
          (elbow+.005*(direction-shoulder),.037),(elbow+.023*direction,.0395),
          (elbow+.043*direction,.039),(b-.060*direction,.037),(b-.044*direction,.034),
          (b-.032*direction,.036),(b-.022*direction,.038)]]
    line=interp(knots,6)
    pts=[V(h[:3]) for h in line]
    rows,colors=[],[]
    cloth=paint_surface('Midnight · puff sleeve '+str(s),'232353',.116)
    for i,p in enumerate(pts):
        tangent=(pts[min(i+1,len(pts)-1)]-pts[max(0,i-1)]).normalized()
        f=i/(len(pts)-1)
        u=Z.cross(tangent).normalized()
        v=tangent.cross(u)
        row=[]
        for t in angles(62):
            fold=(.028+.038*sin(pi*f))*cos(8*t+.77*sin(3*t)+4.6*f)-.022*cos(15*t+.41)
            pleat=f-.548-.069*cos(t+.69*s)
            fold-=.116*exp(-(pleat/.026)**2)*(.61+.38*sin(t))
            fold+=.043*exp(-((pleat-.042)/.027)**2)
            r=line[i][-1]*(1.+fold)
            row.append(p+r*(u*cos(t)+v*sin(t)))
            colors.append(blend(paint('151438'),paint('454780'),.437+fold*2.8+.29*sin(t)+.098*cos(f*7)))
        rows.append(row)
    painted(shell('Velvet sleeve',rows,cloth,po,caps=True,sub=1),colors)
    # Set the shoulder lace on its moving sleeve so the gathered white
    # edge stays visible for both the raised and resting arm poses.
    side=(X-shoulder*shoulder.x).normalized()
    across=shoulder.cross(side)
    def cap(t,f):
        angle=(t-.5)*1.442*pi
        ruffle=cos(24*pi*t+.526*f)
        rise=sin(pi*t)**.62
        r=.044+.0121*f+rise*((.011+.0044*ruffle)*f+.0014*ruffle)
        h=.013+.032*f+.0041*sin(24*pi*t)*rise+.016*rise**4
        return a+shoulder*h+(side*cos(angle)+across*sin(angle))*r+.004*rise**3*X
    thick(patch('Cap · batiste',cap,194,13,sugar,po),.0016)
    for f,dye,w in ((.991,sugar,.00114),(.829,fade,.000453)):
        tube('Cap · edging',[cap(j/192,f) for j in range(193)],w,dye,po,8)
    u=Z.cross(direction).normalized()
    v=direction.cross(u)
    # A blue cuff edged with gold loops, white ruche and scalloped piping.
    def cuff(t,d,w):
        return b+direction*d+w*(cos(t)*u+sin(t)*v)
    rows=[[cuff(t,d,w) for t in angles(84)] for d,w in ((-.045,.037),(-.04,.041),(-.035,.042),(-.018,.043),(-.014,.044))]
    thick(shell('Velvet cuff',rows,deep,po,sub=1),.002)
    for d,w in ((-.038,.043),(-.018,.044)):
        tube('Frog · gilt braid',[cuff(t,d,w) for t in angles(83)],.00067,gum,po,7,loop=True)
    tube('Frog · linked silver',[cuff(t,-.03+.0048*cos(14*t),.04381) for t in angles(189)],.00057,brass,po,6,loop=True)
    for j in range(14):
        a0=tau*(j+.5)/14.
        petal=[cuff(a0+.027*sin(t),-.03-.00446*cos(t),.04391) for t in angles(22)]
        tube('Cuff · gilt loop',petal,.00042,gum,po,7,loop=True)
    def ruffle(t,f):
        wave=cos(12.*t+.67)
        distance=-.0297+.029*f+.00384*cos(12*t)*f
        width=.0321+(.0064+.0056*wave)*sin(f*1.951)
        return cuff(t,distance,width)
    rows=[[ruffle(t,f/12) for t in angles(144)] for f in range(13)]
    thick(shell('Chantilly cuff',rows,sugar,po),.00156)
    tube('Scallops',rows[-1],.00113,sugar,po,8,loop=True)
    tube('Crochet · inner braid',rows[-4],.000566,fade,po,7,loop=True)
    ball('Small wrist',b-.009*direction,(.022,.021,.023),baby,po,27)
    hand=anchor('DS · teatime',K_ROOT+K_ORIENT@b,(0,0,K_ANGLE))
    hand['rig']='dsRice' if s<0 else 'dsSticks'
    if s<0:rice_bowl(hand)
    else:chopsticks(hand)
