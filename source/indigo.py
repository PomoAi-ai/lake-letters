"""Deep blue curls and the scalloped headband on the character sheet."""
ink_blue=mat("Ultramarine silk","1D194C",.62,e=.073)

def periwinkle_bow(po,center,frame,size,cloth=azure):
    # Folded pointed wings with a small pearl of reflected sky.
    for s in (-1,1):
        rows=[]
        for f,w,z in ((.08,.18,0.),(.32,.45,-.07),(.72,.71,-.11),(.96,.696,-.105),(1.03,.50,-.12),(1.044,.07,-.15)):
            rows.append([center+size*(frame@V((z+(.082+.248*w)*sin(t)-.093*sin(t)**12*sin(f*3.4),s*f,.816*w*cos(t)+.047*s*f))) for t in angles(32)])
        shell('Blue bow · wing',rows,cloth,po,caps=True,flip=s>0,sub=2)
        if cloth==azure:
            p=center+size*(frame@V((.172,.742*s,.242)))
            ball('Bow · glint',p,size*V((.031,.13,.062)),luster,po,22,frame)
            p=center+size*(frame@V((.139,.85*s,.339)))
            ball('Bow · pin',p,size*.037,luster,po,12)
        line=[center+size*(frame@V((.112,s*f,.072*sin(f*pi)))) for f in (.18,.278,.42,.58)]
        crease=marine if cloth==azure else fade if cloth==sugar else ink_blue
        tube('Bow · crease',line,[size*k for k in (.031,.062,.051,.003)],crease,po,10,steps=6)
        for edge in (-1,1):
            edge_line=[center+size*(frame@V((.01,s*f,edge*w+.047*s*f))) for f,w in
                       ((.115,.13),(.412,.38),(.703,.511),(.876,.48),(.973,.334),(.993,.112))]
            tube('Bow · hem',edge_line,size*.018,crease,po,6,steps=6)
    ball('Bow · twist',center+size*(frame@X)*.158,V((.243,.291,.268))*size,cloth,po,27,frame)

def comb_tide(po,layers,colors,floss,rng,tag,count,cheek):
    """Trace fine, tapering hairs on the final deformed shell, including
    the cheek turns and free curled ends. A narrow fan closes each tip."""
    n,k=len(layers),len(layers[0])
    centres=[sum(row,O.copy())/k for row in layers]
    pigment=[colors[i*k:(i+1)*k] for i in range(n)]
    def surface(rows,j,v,a,b,u):
        lo=rows[j][a].lerp(rows[j][b],u)
        hi=rows[j+1][a].lerp(rows[j+1][b],u)
        return lo.lerp(hi,v)

    tracks=[]
    sides=5
    spacing=1.52*pi/count
    for strip in range(count):
        # Neighbouring hairs travel together, then split gently at the curl.
        if strip%3==0:
            group_angle=(strip+rng.uniform(.7,2.3))*spacing-.26*pi
            sweep=rng.uniform(-.18,.18)
            bend=rng.random()*tau
        theta=group_angle+(strip%3-1)*spacing*rng.uniform(.31,.92)
        swing=sweep+rng.uniform(-.047,.047)
        phase=bend+rng.uniform(-.39,.39)
        role=rng.random()
        loose=.107 if tag=='wave' else .079
        fly=role<loose
        accent=loose<=role<loose+.088
        root=rng.uniform(.025,.287)
        end=rng.uniform(.912,.998) if fly else rng.uniform(.728,.992)
        radius=rng.uniform(.000064,.000129)*(1.32 if accent else 1.)
        loft=rng.uniform(.00117,.00482) if fly else rng.uniform(.00016,.00046)
        shade=rng.uniform(.36,.59) if accent else rng.uniform(.167,.419)
        tint=paint('B9DBFF' if accent else '819BE9' if role<.43 else '18174E')
        free=fly and tag=='wave'
        if free:
            loft*=1.54
            end=max(.966,end)
        run=round((n-1)*(end-root)*(.665 if tag=='wave' else .79))
        pos,hue,prior=[],[],[]
        for step in range(run+1):
            w=step/run
            f=root+w*(end-root)
            row=f*(n-1)
            j=int(row)
            turn=theta+swing*f+.047*sin(6.*f+phase)+.038*sin(11.*f+phase)
            i=k*(turn%tau)/tau
            a,b=int(i)%k,(int(i)+1)%k
            mid=surface(layers,j,row-j,a,b,i-int(i))
            color=surface(pigment,j,row-j,a,b,i-int(i))
            axis=(mid-centres[j].lerp(centres[j+1],row-j)).normalized()
            belly=sin(pi*w)**.833
            height=loft*belly*(1.+.21*cos(8.*w+phase))-.000159*(1.-belly)
            if free:
                # A few tapered tips leave the wave independently; keep
                # their roots fixed while only the last third fans out.
                height+=loft*smooth(.62,1.,w)*(.73+.42*cos(phase))
            h=mid+axis*height
            # At a tight fold the inner arc may approach a single point.
            if pos and (pos[-1]-h).length<.000041:continue
            pos.append(h)
            hue.append(blend(color,tint,shade*belly*(.81+.19*cos(9.*w+phase))))
            prior.append(max(.000016,radius*(.27+.73*belly)*(1.-.52*w**4)))
        tracks.append((pos,prior,hue))
    # Stagger individual hairs that clear the silhouette. Lay the short
    # cheek hairs close to the eye and leave more air at the back curls.
    if cheek or (tag=='wave' and count>=24):
        for side in (-1,1):
            edge=0 if side>0 else k//2
            row=layers[round(.67*(n-1))]
            inner=cheek and abs(row[edge].y)<abs(row[(edge+k//2)%k].y)
            for i in range(3 if cheek else rng.choice((1,2,2,3))):
                if cheek:
                    start=round((n-1)*rng.uniform(.19,.57))
                    finish=rng.uniform(.807,.881)+i*.037
                else:
                    finish=rng.uniform(.627,.989)
                    start=round((n-1)*(finish-rng.uniform(.186,.49)))
                last=round((n-1)*finish)
                phase=rng.random()*tau
                reach=(1.41+i*2.08)*K_UNIT if cheek else rng.uniform(.0012,.00438)+i*.00087
                if inner:reach*=.56
                tint=paint(('37397E','AFD1FF','646CC4','83AAED')[i])
                pos,hue,prior=[],[],[]
                for j in range(start,last+1):
                    w=(j-start)/(last-start)
                    arch=sin(pi*w)
                    outward=(layers[j][edge]-centres[j]).normalized()
                    along=(layers[j][(edge+1)%k]-layers[j][edge-1]).normalized()
                    sway=sin(5.34*w+phase)+.46*cos(9.14*w+phase)
                    spread=.29*w**4 if cheek else (.21+.217*cos(phase))*w**3
                    radius=reach*(arch**1.24+spread)*(.94+.24*sway)
                    lift=along*(reach*.54*arch*sway)+outward*radius
                    pos.append(layers[j][edge]+lift+X*(.00054*arch-.00018))
                    hue.append(blend(pigment[j][edge],tint,.49+.27*arch))
                    width=(.000083 if inner else .000117 if cheek else .000072)+.000012*i
                    prior.append(.000019+width*arch**1.14*(1.+.14*sway))
                tracks.append((pos,prior,hue))
        count=len(tracks)
    vs,faces,dyes=[],[],[]
    for pos,prior,hue in soften_tracks(tracks):
        guide=V((.476,.816,.321)).normalized()
        first=len(vs)
        for j,p in enumerate(pos):
            t=(pos[min(j+1,len(pos)-1)]-pos[max(j-1,0)]).normalized()
            guide=(guide-guide.dot(t)*t).normalized()
            normal=t.cross(guide)
            start=len(vs)
            for a in angles(sides):
                vs.append(p+prior[j]*(cos(a)*guide+sin(a)*normal))
                dyes.append(hue[j])
            if j:
                for i in range(sides):
                    a,b=start+i,start+(i+1)%sides
                    faces.append((a-sides,b-sides,b,a))
        # Keep the side rings contiguous before appending the cap centres.
        for ring,end_index,sign in ((first,0,-1),(len(vs)-sides,-1,1)):
            centre=len(vs)
            vs.append(pos[end_index])
            dyes.append(hue[end_index])
            for i in range(sides):
                faces.append((centre,ring+i,ring+(i+sign)%sides))
    ob=painted(geom('Indigo · loose strands',vs,faces,floss,po),dyes)
    ob['strands']=count
    animate(ob,tag)


def tide_colour(h,q,thread,f,key,lit,crown):
    light=max(0.,thread)
    band=.371+.13*key+.322*light+.189*cos(2.61*q+f*3.46)+.116*f
    band+=.032*sin(11.*q+f*3.86)+.011*cos(q*33.-7.*f)
    base=blend(paint('222061'),paint('5A70D0'),band)
    base=blend(base,paint('32308C'),.279*smooth(.235,.038,f))
    edge=smooth(.89,1.,abs(q))
    end=blend(paint('34469A'),paint('8DBFFF'),.165+.641*light+.187*key-.16*cos(4.66*q+f*6.1))
    color=blend(base,end,smooth(397.,641.,h)*.863+.125*f)
    color=blend(color,paint('A19AED'),.58*smooth(257,373,h)*smooth(462,401,h)*light*lit)
    # Break up the reflection where clumps overlap. The smaller filaments
    # pick this colour up at the same arc length as their parent lock.
    arc=211.+6.4*sin(key*12.2)-.162*abs(crown)+5.9*cos(2.8*q+key)+2.1*sin(7.7*q+key)
    if h<264.:
        width=8.8+2.9*cos(5.71*q+.68+key*7.)+1.2*sin(11.*q+.74)
        stamp=smooth(width+3.74,width-3.25,abs(h-arc))
        gap=smooth(.031,.072,abs(q-.363+.128*key+.004*(h-arc)))
        stamp*=smooth(.31,.58,light)*smooth(.937,.763,abs(q))*lit*(.27+.73*gap)
        fleck=smooth(4.61,1.96,abs(h-arc+25.1))*smooth(.161,.097,abs(q+.347))*light
        color=blend(color,paint('B3CCFF'),.452*stamp+.488*fleck*lit)
    elif h>432.:
        shine=531.+44.*sin(f*1.91+key*3.4+crown*.027)+8.*sin(q*3.34)
        gleam=.385*exp(-((h-shine)/10.4)**2)+.214*exp(-((h-shine-18.)/4.7)**2)
        color=blend(color,paint('A4D6FF'),gleam*smooth(.582,.806,light))
        color=blend(color,paint('1A1A5F'),.263*smooth(.275,.93,abs(q)))
    return blend(color,paint('131445'),.475*edge)


def comb_crown(lock):
    # A short, diagonal parting under the Alice band. Successive sections
    # wrap over the ears and fall into the waves, with no radial centre seam.
    bearings=(.932,1.204,1.523,1.777,2.11,2.436,2.758,3.041,3.348,
              3.603,3.928,4.245,4.56,4.829,5.095,5.34)
    for j,a in enumerate(bearings):
        phase=2.399963*j
        wide=.94+.186*sin(phase)
        sweep=.372+.237*cos(.72*phase)
        s=1. if a<pi else -1.
        pts=[]
        for t,width in ((.044,14),(.289,28),(.534,44),(.773,49),(1.012,56),
                        (1.319,62),(1.612,58),(1.877,48),(2.083,37)):
            root=1.-smooth(.04,.854,t)
            yaw=a+sweep*(1.-smooth(.0,1.923,t))+.108*sin(3.34*t+.65*j)+.038*cos(phase+4.8*t)
            # The middle sections run diagonally across the back of the head.
            # Put the roots at different depths along the part.
            spread=3.9+6.7*sin(phase+2.632*t)+4.9*cos(1.834*t-.384*j)
            r=sin(min(t,pi/2)+max(0.,t-pi/2)*.45)
            u=(229.+spread)*r*sin(yaw)+root*(-34.+j*3.46)
            d=-19.+(243.+spread)*r*cos(yaw)+root*(73.-j*6.3)
            h=321.-(228.+spread)*cos(t)+root*8.4
            # The near-side sweep falls behind the outer cheek turn.
            # Return to full width as it clears the lower edge of the curl.
            if j==14:
                u+=35.*smooth(288.,371.,h)*smooth(467.,400.,h)
            pts.append((u,h,d,width*wide))
        u,h,d,r=pts[-1]
        if abs(a-pi)<1.793:
            # Rolls coming off the occiput loosen at different heights.
            l=sin(phase+1.74)
            pts.extend([(u+23*l,h+47+10*l,d-24.,39*wide),
                        (u-14*l,h+96.+27*l,d-34.+21*l,34*wide),
                        (u-38*l+12*s,h+135.+31*l,d-30.+29*l,23*wide),
                        (u-47*l+26*s,h+157.+33*l,d+1.+32*l,11*wide),
                        (u-33*l+34*s,h+144.+31*l,d+21.+21*l,.31)])
        else:
            pts.extend([(u+32*s,h+41,d-8,29.),(u+54*s,h+66,d-44,16.),
                        (u+35*s,h+87,d-59.,.21)])
        lock('Hydrangea · swept layers',pts,.06+.49*sin(phase),.351*cos(phase),
             .69+.159*sin(3.15*phase),True,True)
    # Counter-curving tufts cover the hidden start of the long sections.
    strokes=[
        [(-86,129,68,3),(-72,111,31,16),(-22,91,16,32),(41,90,-24,39),(91,112,-79,31),
         (114,144,-139,26),(94,193,-196,16),(58,243,-242,5),(32,257,-241,.24)],
        [(83,122,48,6),(42,105,21,19),(-18,96,-12,32),(-62,93,-52,34),(-91,117,-105,33),
         (-116,163,-159,19),(-103,211,-204,11),(-61,246,-236,.2)],
        [(-66,120,-12,7),(-53,95,-59,24),(-16,92,-81,37),(26,115,-134,43),
         (71,161,-187,38),(87,219,-222,23),(66,301,-254,19),(30,361,-263,7),(18,379,-256,.2)],
        [(34,116,-42,3),(12,103,-76,14),(-21,111,-126,35),(-73,144,-168,45),
         (-85,198,-202,32),(-66,262,-240,24),(-34,319,-256,12),(10,379,-258,3),(21,405,-226,.1)],
        [(-115,157,-114,5),(-137,164,-145,23),(-125,212,-193,36),(-82,269,-242,43),
         (-56,338,-263,37),(-79,392,-253,22),(-108,432,-217,9),(-146,431,-182,.16)],
        [(91,177,-127,8),(94,193,-202,24),(64,230,-242,36),(9,270,-262,36),(-26,331,-271,34),
         (-12,413,-250,36),(30,479,-240,23),(36,519,-249,12),(21,545,-263,.17)]
    ]
    # Slightly wider waves leave the part over the shoulder of each curl.
    # Their tips turn at different heights, breaking up the hem of the cap.
    strokes.extend([
        [(-101,162,-134,5),(-109,221,-218,25),(-83,274,-260,37),(-96,334,-266,43),
         (-151,408,-236,47),(-173,475,-242,45),(-142,536,-283,45),(-102,603,-307,32),
         (-109,649,-287,19),(-154,661,-248,6),(-165,636,-223,.36)],
        [(35,180,-184,6),(59,251,-242,26),(65,313,-271,46),(33,376,-282,42),
         (-27,456,-284,52),(-36,527,-300,48),(0,584,-321,33),(12,622,-303,19),
         (-10,655,-265,9),(-36,644,-236,.34)],
        [(92,154,-117,3),(131,197,-179,14),(152,274,-214,31),(118,334,-248,43),(114,414,-271,43),
         (161,506,-272,53),(191,569,-286,37),(173,612,-297,27),(136,629,-275,14),
         (118,594,-254,.3)],
        [(-63,215,-195,3),(-41,296,-272,13),(-70,383,-295,21),(-110,456,-293,25),
         (-92,513,-312,20),(-56,539,-327,16),(-43,580,-346,9),(-77,612,-332,3),
         (-99,591,-310,.21)],
        [(175,226,-144,4),(199,312,-164,21),(197,394,-182,23),(223,467,-198,27),
         (255,506,-215,18),(276,557,-200,8),(258,587,-183,3),(240,578,-179,.24)]
    ])
    strokes.extend([
        [(-16,108,-61,3),(-39,133,-145,14),(-63,171,-211,21),(-76,218,-240,18),(-93,263,-257,19),(-112,319,-265,25),(-143,384,-269,24),(-124,448,-302,25),
         (-56,493,-331,20),(-45,541,-353,18),(-70,573,-350,12),(-101,586,-337,7),(-113,565,-326,.21)],
        [(15,111,-63,3),(63,128,-132,17),(92,151,-183,23),
         (121,183,-213,28),(141,226,-228,27),(131,276,-243,24),(87,317,-273,26),(70,378,-301,31),(92,419,-324,35),(122,467,-334,35),
         (119,525,-332,34),(72,575,-349,26),(45,624,-361,16),(63,661,-335,12),
         (91,678,-316,5),(102,660,-301,.27)],
        [(161,243,-182,1),(150,282,-214,8),(134,335,-245,8),(161,391,-254,14),(191,432,-268,14),(200,487,-293,9),
         (182,535,-301,7),(189,567,-317,4),(223,585,-297,2),(238,567,-279,.18)],
        [(-128,191,-126,2),(-162,234,-198,12),(-151,289,-232,17),(-165,346,-249,21),(-188,415,-267,24),(-209,489,-292,24),
         (-244,528,-277,14),(-251,556,-268,9),(-233,584,-267,5),(-214,577,-266,.26)]
    ])
    # A broken highlight follows the turn into the hanging sections.
    strokes.extend([
        [(9,109,-82,2),(-19,147,-182,13),(-29,191,-231,17),(-19,239,-268,16),(-42,319,-295,22),
         (-91,398,-307,24),(-112,455,-333,25),(-91,515,-344,20),(-48,551,-359,12),
         (-40,587,-357,7),(-54,604,-334,3),(-77,584,-309,.08)],
        [(6,121,-91,2),(25,138,-162,13),(48,162,-207,15),(59,196,-249,15),
         (54,237,-271,11),(33,281,-287,13),(27,342,-306,12),
         (68,433,-342,16),(113,516,-361,14),(109,588,-375,10),(89,621,-365,5),
         (68,627,-351,2),(55,611,-340,.1)],
        [(88,218,-155,2),(127,265,-222,7),(133,339,-251,8),(108,389,-298,13),
         (119,448,-333,14),(176,486,-337,12),(213,512,-311,10),(224,563,-296,6),
         (210,585,-293,3),(186,569,-288,.11)],
        [(162,223,-127,2),(177,289,-202,12),(207,357,-214,21),(210,419,-221,19),
         (174,456,-299,23),(153,518,-338,19),(170,581,-363,9),(192,622,-354,4),
         (225,617,-340,.24)]
    ])
    for i,path in enumerate(strokes):
        lock('Hydrangea · parting',path,.18*cos(i),.212*sin(i*1.4),.922,True,True)

def chair_drape(center,knots,outer):
    # A curl falling across the backrest should come to rest on its outer
    # edge. Let the free ends settle independently after clearing the rim.
    offset=.007*sin(.081*knots[0][0]+.083*knots[0][1]+.055*knots[2][2])
    for p,(_,h,_,width) in zip(center,knots):
        if h<392.:continue
        r=sqrt(p.x*p.x+p.y*p.y)
        behind=-(p.x*cos(K_YAW)-p.y*sin(K_YAW))/r
        reach=.193+.204*width*K_UNIT+offset-.008*smooth(585.,698.,h)
        if outer:reach+=.026
        slack=reach-r
        slide=.5*(slack+sqrt(slack*slack+.000072))
        weight=smooth(392.,527.,h)*smooth(-.21,.37,behind)
        rise=slide+.346*max(-.024,r-.15)
        scale=1.+weight*rise/r
        p.x*=scale
        p.y*=scale

def tide_flow(ob,rings,radial,serial,bang):
    import numpy as np
    # Shell vertices run around each ring, then from the root to the tip.
    # A circular coordinate keeps the gloss continuous across the seam.
    chart=ob.data.attributes.new('Comb','FLOAT_VECTOR','POINT')
    flow=np.empty((rings*radial+2,3),dtype=np.float32)
    rows=flow[:-2].reshape(rings,radial,3)
    rows[:,:,:2]=[(cos(a),sin(a)) for a in angles(radial)]
    rows[:,:,2]=np.linspace(0.,1.,rings)[:,None]
    flow[-2:]=((1.,0.,0.),(1.,0.,1.))
    chart.data.foreach_set('vector',flow.ravel())
    phase=.05+.95*((serial*.61803398875)%1.)
    ob['light']=-phase if bang else phase

def tide_cap(po,rag):
    # d, h and v are measured independently from the profile and front views.
    def dome(a,f,inflate=0.):
        length=1.32+.763*(1.-cos(a))
        t=f*length+.003
        return kpoint((221+inflate)*sin(a)*sin(t),321-(228+inflate)*cos(t),-19+(237+inflate)*cos(a)*sin(t))
    rows,colors=[],[]
    for i in range(81):
        f=i/80
        rows.append([])
        for a in angles(188):
            p=dome(a,f)
            h=375-p.z/K_UNIT
            # The scalp tapers under the parted fringe. Its front edge
            # is hidden beneath the skin instead of crossing the eyebrows.
            p.x-=K_UNIT*56.*smooth(134.,256.,h)*smooth(193.,107.,abs(p.y)/K_UNIT)*smooth(83.,182.,p.x/K_UNIT)
            # Seat the lining below the combed layers under the band.
            # The sweep and brooch recesses shorten the visible locks
            # near each ear, so the foundation needs the same clearance.
            side=smooth(114.,205.,abs(p.y)/K_UNIT)
            p.y*=1.-side*(.103+.059*gauss(h,p.x/K_UNIT,294.,-22.,63.,112.))
            rows[-1].append(p)
            w=.594+.062*cos(4.*a-f*2.8)+.195*cos(a+.311)-.183*f
            colors.append(blend(paint('22205C'),paint('596AC9'),w))
    cap=painted(shell('Crown · shell',rows,rag,po,flip=True,sub=1),colors)
    cap.data.attributes.new('Comb','FLOAT_VECTOR','POINT')
    cap['light']=0.

def tide_bends(layers):
    """Fit the varying, already combed sections of a wave to its turn."""
    import numpy as np
    points=np.array([[tuple(p) for p in layer] for layer in layers])
    axis=points.mean(1)
    arms=points-axis[:,None,:]
    radius=np.linalg.norm(arms,axis=2).max(1)
    chords=np.diff(axis,axis=0)
    step=np.linalg.norm(chords,axis=1)
    forward=(chords/step[:,None])[:,None,:]
    # Compare the same angle on consecutive rings. The forehead locks
    # have tilted, parallel sections: opposite edges must not be paired.
    span=(forward*(arms[:-1]-arms[1:])).sum(2).max(1)
    if np.all(span<.89*step):return
    limits=fit_widths(radius.tolist(),step.tolist(),span.tolist())
    for j,limit in enumerate(limits):
        if limit<radius[j]:
            layers[j]=[V(p) for p in axis[j]+arms[j]*(limit/radius[j])]


def tide_hair(po):
    serial=0
    floss=paint_surface('Filaments · indigo satin','728EDB',.086,.518)
    rag=paint_surface('Hydrangea · locks','354B9F',.275,.54)
    ink=mat('Indigo · keyline','1D1A44',.612,e=.107)
    indigo=mat('Night tide','26255D',.641,e=.101)
    tide_cap(po,rag)
    def lock(name,points,key=0.,twist=.24,lit=1.,floating=False,crown=False,rails=None):
        nonlocal serial
        serial+=1
        bang=name=='Petal fringe'
        knots=interp(points,21 if bang else (14 if floating else 16))
        radial=91 if bang else (54 if floating else 69)
        center=[kpoint(u,v,d) for u,v,d,w in knots]
        if floating:
            chair_drape(center,knots,name=='Hydrangea · parting')
            center=round_spine(center,[k[3]*K_UNIT for k in knots])
        layers=[]
        colors=[]
        # Transport the transverse axis through each hook, then roll it
        # back to expose one rolled edge. The tips close to a fraction of a pixel.
        side=points[0][0]
        parting=abs(points[2][0]) if bang else 0.
        temple=rails is not None
        facing=V((1.,.081 if side>0 else -.081,.078)).normalized()
        for j,p in enumerate(center):
            f=j/(len(center)-1)
            t=(center[min(j+1,len(center)-1)]-center[max(j-1,0)]).normalized()
            if floating:
                facing=V((p.x+19*K_UNIT,p.y,max(0.,p.z-54*K_UNIT))).normalized()
            target=facing.cross(t)
            if j==0:u=target.normalized()
            u=(u-t*t.dot(u)).normalized()
            u=(u+target*(.312*max(-1.,min(1.,u.dot(target)*5.)))).normalized()
            v=t.cross(u)
            a=twist*sin(f*4.41-.53)
            s=u*cos(a)+v*sin(a)
            z=t.cross(s)
            radius=max(.000163,knots[j][3]*K_UNIT*(1.-.24*smooth(.72,1.,f)))
            if temple:
                s=rails[j]
                radius=s.length
                s=s.normalized()
                z=t.cross(s).normalized()
            if floating and not bang:
                lower=smooth(327.,502.,375.-p.z/K_UNIT)
                radius*=1.-(.154 if crown else .275)*lower
            row=[]
            for a in angles(radial):
                q,l=cos(a),sin(a)
                relief=.013*sin(7.*a+2.17*f)+.007*cos(11.*a+3.8*f)
                width=.361 if bang else (.28+.081*smooth(353.,494.,375.-p.z/K_UNIT) if crown else .438)
                x=p+radius*(s*q+z*(width*l*(1.-.16*q*q+relief)+.048*l*l))
                row.append(x)
                h=375.-x.z/K_UNIT
                # Comb the crown under the Alice band, leaving the lower
                # ringlets full. Sweep the outer edge clear of both eyelids.
                gate=smooth(423,345,h)
                if not temple:x.y*=1.-.088*gate*smooth(161,248,abs(x.y)/K_UNIT)
                # Make a shallow seat for the brooch where the fringe meets
                # both ends of the band. Leave the crown and the flips alone.
                fullness=gauss(abs(x.y)/K_UNIT,h,248.,294.,62.,48.)
                x.y*=1.-.054*fullness
                if bang and not temple and parting<55 and h>247:
                    x.z+=K_UNIT*24.*smooth(246,374,h)
                if h<144. and not bang:
                    x.z-=K_UNIT*6.*smooth(144.,84.,h)
                if not temple and abs(x.y)>112*K_UNIT and x.x>82.*K_UNIT:
                    roll=smooth(302.,365.,h)*smooth(469.,411.,h)*smooth(112.,182.,abs(x.y)/K_UNIT)
                    x.x-=(x.x-82.*K_UNIT)*roll*.639
                if bang and not temple and parting<112:
                    wrap=smooth(169.,329.,h)*smooth(153.,65.,abs(x.y)/K_UNIT)
                    x.x-=K_UNIT*(16.4+11.3*smooth(279.,355.,h))*wrap
                if crown:
                    # Tuck the swept layer beneath the two face-framing
                    # curls instead of letting it resurface at the eye.
                    tuck=smooth(19.,97.,x.x/K_UNIT)*smooth(178.,300.,h)*smooth(522.,428.,h)
                    x.x*=1.-.516*tuck
                    x.y*=1.-.088*tuck
                if floating and not crown:
                    # Bury hanging curls in the existing crown. Later
                    # wave motion is anchored above the ears.
                    root=smooth(.217,.0,f)
                    x.z+=K_UNIT*min(59.,max(-31.,(points[0][1]-264.)*.68))*root
                    x.y*=1.-.26*root+.059*smooth(395.,599.,h)
                    x.x*=1.-.15*root
                # The parallel frame may flip at a tight hook. Shade the
                # outward half of the lock, whichever edge now faces the sky.
                light=l if not floating else l*z.dot(facing)
                colors.append(tide_colour(h,q,light,f,key,lit,knots[j][0]))
            layers.append(row)
        if not temple:tide_bends(layers)
        colors.extend((colors[0],colors[-1]))
        tag='wave' if floating else 'head'
        ob=animate(painted(shell(name,layers,rag,po,caps='fan'),colors),tag)
        tide_flow(ob,len(layers),radial,serial,bang)
        # The hidden inner roots share the head. Only locks below the
        # ear inherit the smaller delayed wave of the secondary movement.
        n=len(layers)
        for i in (0,radial//2):
            a=round(.128*n)
            pts=[layers[k][i] for k in range(a,n)]
            radii=[.000314*(.176+.824*sin(pi*j/(len(pts)-1))**.649) for j in range(len(pts))]
            animate(tube('Edge of the wave',pts,radii,ink,po,6),tag)
        density=1.08 if crown else .645 if floating else 1.6
        count=10+round(density*max(p[3] for p in points))
        comb_tide(po,layers,colors,floss,random.Random(78214+serial),tag,count,temple)

    comb_crown(lock)
    for s in (-1,1):
        def swing(points,*args,drift=False):
            lock('Tide · crest',[(s*u,v,d,w) for u,v,d,w in points],*args,floating=drift)
        swing([(155,163,15,39),(208,248,-47,59),(203,365,-98,62),(156,494,-113,64),
               (160,584,-107,58),(201,655,-147,37),(185,696,-161,21),(147,683,-159,.51)],-.436,.41*s,0.,drift=True)
        swing([(109,186,-66,51),(131,327,-123,84),(83,452,-173,78),(51,535,-167,65),
               (62,619,-183,59),(125,669,-141,27),(169,637,-122,.48)],-.36,-.47*s,.12,drift=True)
        swing([(16,174,-158,46),(53,345,-221,68),(51,419,-241,59),(21,487,-219,62),
               (21,598,-256,51),(74,669,-219,45),(118,690,-209,17),(128,667,-188,.59)],-.47,.21*s,.42,drift=True)
        # The tips curl in alternately. Keep a small window of sky between the loops.
        swing([(182,239,-31,24),(219,339,-56,52),(227,443,-56,55),(261,510,-46,64),
               (245,569,-72,55),(201,604,-74,47),(179,649,-48,31),(204,692,-20,15),(234,676,-8,.58)],-.27,.463*s,.33,drift=True)
        swing([(184,261,-51,11),(214,358,-62,22),(262,437,-78,17),(304,472,-95,13),
               (316,511,-105,14),(295,545,-88,10),(274,538,-66,.38)],.67,-.376*s,.079,drift=True)
        swing([(153,358,-81,21),(213,451,-113,35),(280,503,-123,46),(326,551,-142,43),
               (327,596,-148,36),(291,632,-130,35),(308,680,-96,20),(338,690,-74,11),(356,667,-66,.468)],-.01,.45*s,.21,drift=True)
        swing([(199,404,-87,17),(247,473,-115,21),(303,520,-155,26),(359,547,-173,13),
               (374,588,-165,8),(348,613,-153,5),(338,593,-143,.38)],.43,.42*s,.38,drift=True)
        swing([(165,380,-44,13),(209,465,-31,41),(209,515,-44,58),(170,557,-25,51),
               (148,597,-15,32),(178,635,-11,24),(210,633,-9,16),(226,611,-12,.5)],.08,.62*s,.42,drift=True)
        swing([(187,274,61,20),(215,342,47,43),(197,428,28,39),(185,467,52,34),
               (209,501,79,35),(243,539,76,31),(236,564,63,21),(207,576,47,12),(177,563,26,.41)],.55,-.63*s,.32,drift=True)
        swing([(154,277,69,14),(190,341,89,28),(176,415,109,29),(144,464,88,19),
               (152,502,107,25),(180,527,113,17),(176,570,119,12),(153,580,104,.43)],.73,.461*s,.275,drift=True)
        swing([(223,380,-24,14),(220,435,1,9),(265,519,5,12),(276,559,4,10),
               (271,579,16,5),(248,583,27,.52)],.35,-.49*s,.284,drift=True)
        swing([(197,333,45,5),(222,406,31,7),(254,445,27,6),(307,482,-14,5.8),
               (329,539,-17,4.4),(313,575,3,2.5),(298,555,13,.35)],.67,-.321*s,.15,drift=True)
        swing([(196,409,-25,16),(243,477,-37,29),(279,503,-22,30),
               (293,559,-44,25),(273,601,-51,17),(262,657,-39,12.2),
               (283,678,-46,7.2),(308,660,-57,.41)],.01,-.541*s,.214,drift=True)
        swing([(150,306,-128,27),(194,372,-134,52),(182,449,-115,56),
               (139,521,-72,48),(134,571,-28,43),(164,622,-49,34),
               (155,660,-126,25),(138,695,-137,15),(116,697,-87,.42)],-.332,.384*s,.13,drift=True)
        swing([(89,271,-157,19),(116,369,-203,43),(129,428,-226,46),
               (149,504,-254,38),(165,573,-247,51),(189,637,-254,32),
               (182,684,-211,23),(141,698,-201,7),(119,681,-157,.37)],.046,.539*s,.24,drift=True)
        swing([(145,265,-122,14),(117,336,-182,19),(102,438,-231,22),
               (132,501,-286,14),(149,541,-323,11),(151,604,-328,7.2),
               (129,626,-301,4.1),(109,609,-281,.27)],.28,.377*s,.16,drift=True)
    tide_fringe(lock)
    alice_band(po,indigo,ink)
    print('DS · strands',sum(ob.get('strands',0) for ob in po.children),flush=True)


def tide_fringe(lock):
    def bang(points,key=.23,twist=.21):
        lock('Petal fringe',points,key,twist,1.)
    for s in (-1,1):
        def front(points,key=.119,roll=.21):
            bang([(s*u,v,d,w) for u,v,d,w in points],key,roll*s)
        def cheek(path,key):
            # Guide both edges separately. Tight hooks need a longer outer
            # rail and a much shorter inner one to avoid folding over.
            points=[]
            for a,h,d,b,g,e in path:
                r=.5*hypot(hypot(b-a,g-h),e-d)
                points.append((s*(a+b)*.5,(h+g)*.5,(d+e)*.5,r))
            rails=[s*.5*(kpoint(s*b,g,e)-kpoint(s*a,h,d))
                   for a,h,d,b,g,e in interp(path,21)]
            lock('Petal fringe',points,key,rails=rails)
        # Inner and outer stations (lateral, height, depth). The two turns
        # travel in the same direction, with the short one above the long.
        cheek([(-7,117,64,24,119,50),(26,129,123,96,112,89),
               (76,173,173,165,149,86),(134,226,179,207,219,63),
               (157,278,148,222,278,45),(172,315,116,227,333,22),
               (180,342,91,228,387,21),(182,369,80,223,426,49),
               (178,398,90,203,452,96),(166,422,121,167,469,138),
               (148,438,150,140,466,159),(125,446,166,121,455,172),
               (101.4,443.8,177.6,101.8,444.5,177.85)],-.217)
        cheek([(-2,128,99,38,127,85),(41,145,165,117,145,109),
               (91,203,196,168,193,127),(102,255,201,181,247,125),
               (115,284,181,195,282,110),(137,310,151,203,322,86),
               (152,328,126,206,357,72),(161,347,110,204,391,82),
               (165,370,112,191,412,110),(159,389,133,167,422,143),
               (144,405,156,141,422,162),(112,415.9,173,112,416.6,173.14)],.14)
        front([(13,112,68,16),(60,143,131,32),(86,197,178,36),(91,241,191,29),
               (97,274,183,17.2),(100,302,174,5.12),(106,320,160,.27)],.108,-.233)
    # A continuous sweep over a pair of recessed underlocks. Keep the
    # highlight unbroken above the eyes and separate only the lower tips.
    bang([(0,117,81,9),(-17,137,132,29),(-27,195,182,37),(-29,249,205,34),
          (-26,294,211,33),(-17,332,205,19),(-4,350,202,7),(11,358,198,.43)],.35)
    bang([(3,111,81,18),(15,147,144,28),(23,206,188,42),(27,263,212,40),
          (20,312,214,23),(14,339,205,9),(4,350,200,.394)],.44,-.24)
    bang([(-21,109,45,9),(-11,113,97,20),(3,145,157,33),(3,185,194,43),
          (-5,241,219,49),(-7,293,226,42),(1,336,218,24),(13,356,211,10),
          (32,364,204,.411)],.252,.081)
    bang([(-9,129,96,13),(-32,182,161,16),(-55,249,209,12),(-54,301,214,9),(-33,347,197,.33)],.51,.14)
    # Two staggered fillets close the crown underneath the headband.
    for s in (-1,1):
        bang([(-s*7.,102,36,17),(s*33.,101,56,26),(s*78.,119,81,37),
            (s*132.,164,103,27),(s*153.,209,93,.493)],-.11,.32*s)
    # A single small curl breaks the outline above the lace.
    bang([(-18,121,70,10),(-34,93,95,13),(-39,66,89,14),(-25,35,72,11),
          (13,18,51,9),(43,27,36,5.8),(55,44,29,.27)],-.148,.41)
    # Lifted crescents divide the air between the lower locks. A pair
    # of tapered gloss wisps turn toward the cheeks above the cuffs.
    for s in (-1,1):
        def flick(points,twist,hang):
            lock('Bent wisp',[(s*u,v,d,w) for u,v,d,w in points],.042,twist*s,.71,hang)
        flick([(36,124,78,8.1),(101,148,147,5.3),(151,189,167,3.6),
               (166,224,171,3.1),(173,261,160,1.93),(168,287,154,.42)],.17,False)
        flick([(142,308,57,11),(199,377,63,9),(197,450,72,9),
               (215,494,95,8),(238,511,109,4),(232,541,106,2.8),(205,545,97,.4)],-.193,True)
        flick([(183,359,-26,7),(177,411,-36,17),(179,465,-21,24),
               (157,504,22,23),(157,535,63,19),(173,564,74,11),(198,570,78,.4)],.246,True)
        flick([(154,353,-117,8),(258,416,-92,5),(325,477,-116,5),
               (352,530,-124,4),(347,564,-159,2.2),(331,571,-163,.31)],-.217,True)
        flick([(141,279,-131,13),(265,430,-205,6),(303,557,-182,7),
               (281,628,-194,6),(290,672,-164,4),(321,686,-121,2.7),
               (332,677,-105,.25)],.38,True)

def alice_band(po,indigo,ink):
    # White ruffle tucked into a dark headband, each lobe with a curved stitched edge.
    def ribbon(t,y=0.,puff=0.):
        return kpoint((242+puff)*sin(t),327.-(248+puff)*cos(t),y-49.+114.*cos(t))
    for d,w,ma in ((1.,23.,indigo),(6.,19.,sugar)):
        rows=[]
        for j in range(101):
            t=-1.491+2.982*j/100
            rows.append([ribbon(t,w*cos(a),d+6.*sin(a)) for a in angles(22)])
        shell('Alice band · base',rows,ma,po,caps=True,sub=1)
    # Fold the gathered fabric backwards over the crown. The return is
    # visible in profile as a full lobe rather than a narrow zigzag edge.
    for j in range(17):
        def frill(u,f):
            t=-1.442+2.884*(j+.5+(u-.5)*(.982+.031*f))/17.
            w=sin(pi*u)**.715
            rise=6.+f*(25.+10.7*w)+6.8*sin(pi*f)+1.38*sin(3.1*pi*u)*f
            across=9.-f*(16.+7.*w)-4.2*sin(pi*f)+4.9*cos(3.82*pi*u)*sin(pi*f)
            return ribbon(t,across,rise)
        thick(patch('Chantilly · pleat',frill,25,22,sugar,po,True),.00225)
        tube('Hem piping',[frill(k/28,1.) for k in range(29)],.00118,sugar,po,8)
        tube('Hem · shadow',[frill(k/32,.926)+.00142*X for k in range(33)],.000489,fade,po,7)
        for h in (.198,.803):
            path=[frill(h+.036*sin(pi*f/24),f/24)+.0014*V((.576,sin((j-8)*.17),cos((j-8)*.17))) for f in range(23)]
            tube('Lace · rib',path,[.00012+.00111*sin(pi*f/22)**.74 for f in range(23)],fade,po,8)
        p=frill(.51,.221)+.00122*X
        ball('Lace · tuft',p,(.00156,.0031,.00492),fade,po,16,M.Rotation((j-8)*-.17,3,'X'))
    for depth,high,width,m in ((21.,3.,.00089,indigo),(19.,9.,.00062,fade)):
        tube('Headband · edging',[ribbon(-1.469+2.938*j/128,depth,high) for j in range(129)],width,m,po,9)
    for s in (-1,1):
        # The two elevations of the flipper have a common, curved silhouette.
        # It projects sideways in the front view and back towards the nape.
        def fin(t,u):
            length=1.-t**4
            h=312.+46.*smooth(.052,1.,t)
            span=(76.+38.*sin(pi*t))*length
            v=h+span*(u-.432)+9.36*abs(sin(3.6*pi*t+.64))**.81*u*length
            x=225.+106.*t+6.3*sin(pi*u)+2.3*sin(2*pi*t)
            return kpoint(s*x,v,-24.-104.*t+14.*sin(pi*u)+6.7*sin(pi*t))
        for bottom,m,d in ((1.,sugar,.0),(.766,indigo,.0036)):
            def layer(t,u):
                return fin(t*.995,bottom*u if d else .28+.72*u)+V((d,d*s,-.002*bottom))
            thick(patch('Pectoral fin',layer,64,23,m,po,s>0),.0029)
            tube('Fin · blue bias',[layer(j/66,1.) for j in range(67)],.00074,ink,po,8)
        tube('Fin · embroidery',[fin(.11+.824*k/32,.676)+V((.0046,.0046*s,0.)) for k in range(33)],
             [.00017+.00067*sin(k*pi/32)**.91 for k in range(33)],marine,po,7)
        rot=M.Rotation(rad(36.*s),3,'Z') @ M.Rotation(-.12*s,3,'X')
        clasp=kpoint(262*s,287,-19)
        tube('Bow · clasp',[kpoint(226*s,288,-37),clasp],.00742,indigo,po,16)
        periwinkle_bow(po,clasp,rot,.0293)
