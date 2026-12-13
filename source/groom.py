"""Copper hair, made from the same longitudinal guides in Blender and WebGL."""
GROOM=[]
locks=paint_surface('Kumquat · spun copper','AD481C',.035,.43)
filament=paint_surface('Filaments · ginger silk','D36A20',.04,.48)
hair_tones=[
    ('872706','D95410','FE8423','FFC04B'),
    ('601308','BA3D12','F9731C','FFA32A'),
    ('9C2709','E65B14','FF8523','FFD15C'),
    ('4E130C','9E320D','D9530F','FD841F')]

def air_contact(station):
    """Support only guide samples crossing the moving passenger's reach."""
    x,y,z,w=station
    p=HEAD+V((x,y,z))
    w*=.614+.386*smooth(.064,.246,-x)
    if x>-.285:return (x,y,z,w)
    # The fitted head, the band and the two raised hands have different
    # envelopes. Use the upper branch locally, with a soft margin for the
    # thickness of the lock. There is no imposed lateral diversion.
    def cap(dx,dy,rx,ry,height,fall):
        r=(dx/(rx+.59*w))**2+(dy/(ry+.59*w))**2
        return height+w*(.71+.19*smooth(.0,.04,w))-fall*(r+.31*r*r)
    roof=max(cap(p.x-K_HEAD.x,p.y-K_HEAD.y,.264,.254,1.387,.068),
             cap(p.x+.763,p.y+.063,.135,.131,1.431,.028),
             cap(p.x+.969,p.y+.312,.155,.16,1.324,.071),
             cap(p.x+.419,p.y-.055,.129,.154,1.318,.077))
    penetration=roof-p.z
    ease=.078+.021*sin(23.*y+17.*x)
    # C1 join on either side of the contact patch. Fade the correction out
    # before it can change the free fall of the tip behind the child seat.
    if -ease<penetration<ease:penetration=(penetration+ease)**2/(4.*ease)
    return (x,y,z+max(0.,penetration),w)


def round_spine(mid,widths):
    """Ease tight changes in the guide before transporting its cross-section."""
    import numpy as np
    p=np.asarray([tuple(q) for q in mid])
    # Wider curls need more room on the inside. Only stations near
    # a turn are affected; the endpoints stay where the artist placed them.
    width=np.maximum(np.asarray(widths[1:-1])*.63,.0007)
    for _ in range(156):
        delta=np.diff(p,axis=0)
        span=np.linalg.norm(delta,axis=1)
        direction=delta/span[:,None]
        bend=np.linalg.norm(np.diff(direction,axis=0),axis=1)
        limit=np.minimum(.149,(span[:-1]+span[1:])*.5/width)
        weight=np.clip((bend/limit-.69)*1.82,0.,1.)
        if not weight.any():break
        blur=np.pad(weight,2)
        factor=np.maximum.reduce((weight,.78*blur[1:-3],.78*blur[3:-1],.38*blur[:-4],.38*blur[4:]))
        p[1:-1]+=.293*factor[:,None]*(delta[1:]-delta[:-1])
    return [V(q) for q in p]


def fit_widths(radius,steps,spans):
    # The two adjacent ring projections must fit inside each chord.
    # Spread a local width limit along the lock to avoid abrupt pinches.
    limits=[float("inf")]*len(radius)
    for i,(step,span) in enumerate(zip(steps,spans)):
        if span>.698*step:
            gain=.698*step/span
            for j in (i,i+1):
                limits[j]=min(limits[j],radius[j]*gain)
    for i,step in enumerate(steps):
        limits[i+1]=min(limits[i+1],limits[i]+.46*step)
    for i in reversed(range(len(steps))):
        limits[i]=min(limits[i],limits[i+1]+.46*steps[i])
    values=[min(w,r) for w,r in zip(radius,limits)]
    for _ in range(5):
        for i,(a,b,c) in enumerate(zip(values[:],values[1:],values[2:]),1):
            if limits[i]<1.21*radius[i]:
                values[i]=min(1.082*limits[i],radius[i],.50*b+.25*(a+c))
    return values


def turn_widths(frames,thickness):
    steps,spans=[],[]
    for a,b in zip(frames,frames[1:]):
        chord=b[0]-a[0]
        tangent=chord.normalized()
        steps.append(chord.length)
        spans.append(sum(w*hypot(e.dot(tangent),(.063+thickness)*g.dot(tangent)) for p,w,e,g in (a,b)))
    values=fit_widths([w for p,w,e,g in frames],steps,spans)
    return [(p,r,e,g) for (p,w,e,g),r in zip(frames,values)]

def curl_surface(parent):
    """All primary locks share the moving parent's local coordinates."""
    from mathutils.bvhtree import BVHTree
    import numpy as np
    points,triangles=[],[]
    start=0
    for ob in parent.children:
        mesh=ob.data
        points.append(data_array(mesh.vertices,'co',3,np.float32))
        triangles.append(data_array(mesh.loop_triangles,'vertices',3,np.int32)+start)
        start+=len(mesh.vertices)
    return BVHTree.FromPolygons(np.concatenate(points).tolist(),np.concatenate(triangles).tolist(),all_triangles=True)


def feather_joins(frames,surface):
    """Narrow a secondary curl as it emerges from the solid locks.
    Measure along the curve so both sides share a continuous taper."""
    arc=[0.]
    joins=[]
    for a,b in zip(frames,frames[1:]):
        step=b[0]-a[0]
        d=step.length
        hit=surface.ray_cast(a[0],step.normalized(),d)[3]
        if hit is not None:joins.append(arc[-1]+hit)
        arc.append(arc[-1]+d)
    if not joins:return frames
    reach=max(.022,9.6*max(r for p,r,e,g in frames))
    out=[]
    for s,(p,r,e,g) in zip(arc,frames):
        gap=min(abs(s-k) for k in joins)
        amount=.084+.916*smooth(.0,reach,gap)
        out.append((p,max(.000125,r*amount),e,g))
    return out


def curl(title,knots,parent,norm=-Y,shade=0,thick=.36,spin=0,light=.37,fine=False,step=7,surface=None):
    # Parallel transport keeps the volume continuous through every reverse curl.
    # A few groups are combed into a narrower taper near the ends.
    spine=interp(knots,step)
    long=parent.name.startswith('Long curls')
    if long:
        spine=[air_contact(point) for point in spine]
    mid=[V(p[:3]) for p in spine]
    if parent.name.startswith('Rider · eyes'):
        mid=[pin_clearance(p,station[3]) for p,station in zip(mid,spine)]
    mid=round_spine(mid,[point[3] for point in spine])
    rows,colors,flow,frames=[],[],[],[]
    samples=26 if fine else 68
    curvature=[]
    for j,p in enumerate(mid):
        prev=p-mid[max(j-4,0)]
        nxt=mid[min(j+4,len(mid)-1)]-p
        rate=(nxt.normalized()-prev.normalized()).length/max(.0008,.5*(prev.length+nxt.length)) if j and j<len(mid)-1 else 0.
        curvature.append(rate)
    base,tint,bright,shine=map(paint,hair_tones[shade])
    for j,(p,section) in enumerate(zip(mid,spine)):
        d=(mid[min(j+1,len(mid)-1)]-mid[max(j-1,0)]).normalized()
        f=j/(len(mid)-1)
        target=norm.cross(d)
        if j==0:
            u=target.normalized()
        else:
            u=(u-u.dot(d)*d).normalized()
            u=(u+.178*max(-1.,min(1.,5.*target.dot(u)))*target).normalized()
        assert u.length>.93,(title,j)
        v=d.cross(u)
        a=spin*sin(4.65*f-.84)*(.586 if long else .889)+.063*cos(2.6*f)
        e,g=cos(a)*u+sin(a)*v,-sin(a)*u+cos(a)*v
        w=max(.00014,section[3]*(1.-(.156 if long else .315)*smooth(.705,1,f)))
        bend=sum(curvature[max(j-3,0):j+4])/7.
        w/=sqrt(1.+(bend*w*(.814 if long else .697))**2)
        w=max(.000125,w)
        frames.append((p,w,e,g))
    if surface is not None:frames=feather_joins(frames,surface)
    frames=turn_widths(frames,thick)
    for j,(p,w,e,g) in enumerate(frames):
        f=j/(len(frames)-1)
        row=[]
        for t in angles(samples):
            k=cos(t)
            groove=1.+.014*cos(6*t+.90*f)+.007*sin(10*t+2*f)-.003*sin(16*t)
            # A rounded lance section gives the drawn edges a sharp taper.
            blade=1.-(.29 if long else .132)*k*k
            row.append(p+w*(e*k+g*(thick*sin(t)*groove*blade+.044*(1.-k*k))))
            root=smooth(.012,.37,f)
            edge=smooth(.68,1.,abs(k))
            mix=.22+.62*root-.21*abs(sin(t))-.21*edge+.128*cos(t*8+1.4*f)
            pigment=blend(base,tint,mix)
            h=.21*exp(-((k+.31-.126*sin(4.7*f))/.32)**2)+.21*f+.105*cos(t*11.6+f*5)
            pigment=blend(pigment,bright,root*h)
            if light:
                center=light+.042*k+.017*cos(k*6.1)
                lobe=exp(-((f-center)/(.061+.025*abs(sin(7*k+.6))))**2)
                pigment=blend(pigment,shine,.218*lobe*(1-k*k)**.55)
            if title=='Parted roots':
                pigment=blend(paint('A3431F'),pigment,smooth(.043,.197,f))
            colors.append(pigment)
            flow.append((cos(t),sin(t),f))
        rows.append(row)
    # On a 0.14 mm tapered end, triangulating a 56-sided n-gon can
    # produce nearly collinear ears. Use a radial fan on the end planes.
    colors.extend((colors[0],colors[-1]))
    flow.extend(((1.,0.,0.),(1.,0.,1.)))
    ob=painted(shell(title,rows,locks,parent,caps='fan'),colors)
    import numpy as np
    chart=ob.data.attributes.new('Comb','FLOAT_VECTOR','POINT')
    chart.data.foreach_set('vector',np.asarray(flow,dtype=np.float32).reshape(-1))
    ob['light']=light*(-1 if fine else 1)
    GROOM.append((parent,frames,shade,thick,fine))
    return ob

def soften_tracks(tracks):
    """Fair individual filaments where the inside of a curl folds back.
    Work on a packed list but never let adjacent hairs share a neighbour.
    Both ends remain fixed, including their radius and pigment.
    """
    import numpy as np
    first=np.cumsum([0]+[len(path) for path,_,_ in tracks])
    raw=np.array([tuple(p) for path,_,_ in tracks for p in path])
    ends=np.zeros(len(raw),bool)
    ends[first[:-1]]=ends[first[1:]-1]=True
    def elbows(path,subset):
        a=path[subset]-path[subset-1]
        b=path[subset+1]-path[subset]
        da,db=(a*a).sum(-1),(b*b).sum(-1)
        # Bound the angle as well as curvature on short segments. Closely
        # spaced sections otherwise fold through the inside of the tube.
        limit=1.-np.minimum(.037,.5*np.minimum(da,db)/(.00043**2))
        return subset[(a*b).sum(-1)<limit*np.sqrt(da*db)]
    sharp=elbows(raw,np.flatnonzero(~ends))
    if not len(sharp):return tracks
    # More stations only on long edges next to abrupt turns. In a compact
    # curl the inside and outside of a ribbon have very different lengths.
    sample=np.ones(len(raw),int)
    edges=np.unique(np.r_[sharp-1,sharp])
    step=np.linalg.norm(raw[edges+1]-raw[edges],axis=1)
    sample[edges]=np.clip(np.ceil(step/.00215),1,7)
    at=np.r_[0,sample.cumsum()]
    prev=np.repeat(np.arange(len(raw)),sample)
    f=(np.arange(len(prev))-at[prev])/sample[prev]
    path=raw[prev]+(raw[np.minimum(prev+1,len(raw)-1)]-raw[prev])*f[:,None]
    ends2=np.zeros(len(path),bool)
    ends2[at[np.flatnonzero(ends)]]=True
    work=at[sharp]
    for _ in range(2048):
        if not len(work):break
        active=np.unique(np.r_[work-1,work,work+1])
        active=active[~ends2[active]]
        path[active]+=.32*(path[active-1]+path[active+1]-2.*path[active])
        around=np.unique(np.r_[active-1,active,active+1])
        work=elbows(path,around[~ends2[around]])
    if len(work):raise ValueError(f"Could not fair {len(work)} tight turns in hair")
    # Subdivision interpolates the strand's radius and its reflected colour.
    result=[]
    for i,(curve,width,colour) in enumerate(tracks):
        region=slice(at[first[i]],at[first[i+1]])
        points=[V(p) for p in path[region]]
        if len(curve)!=len(points):
            samples=list(zip((prev[region]-first[i]).tolist(),f[region].tolist()))
            width=[width[k]+t*(width[k+1]-width[k]) if t else width[k] for k,t in samples]
            if isinstance(colour,list):
                colour=[colour[k].lerp(colour[k+1],t) if t else colour[k] for k,t in samples]
        result.append((points,width,colour))
    return result


def comb_filaments():
    # Independently tapered solid micro-locks even in the portable base GLB.
    # The real-time groom uses the full section frames in addition to these.
    fibers={}
    rng=random.Random(60117)
    for parent,frames,tone,thick,fine in GROOM:
        tracks=fibers.setdefault(parent,[])
        long=parent.name.startswith('Long curls')
        n=9 if fine else (38 if long else 33)
        base,tint,bright,shine=map(paint,hair_tones[tone])
        for i in range(n):
            phi=tau*(i+.87*rng.random())/n
            length=rng.uniform(.898,1.003)
            phase=6.28*rng.random()
            free=i%9==0
            accent=i%5==2 and not fine
            paths=[]
            radii=[]
            shift=rng.uniform(-.22,.22)
            r0=(.000066 if fine else .000108)*rng.uniform(.72,1.47)
            if accent:r0*=1.91
            if long:r0*=1.22
            length_scale=.36 if fine else (1.65 if long else 1.)
            for j,(p,w,e,g) in enumerate(frames):
                f=j/(len(frames)-1)
                if f>length:break
                q=f/length
                a=phi+.071*sin(6.*f+phase)+shift*f
                spread=sin(q*pi)**.736
                floating=(.00242 if free else .00037)*length_scale*spread
                k=cos(a)
                blade=1.-(.29 if long else .132)*k*k
                ridge=1.+.014*cos(6*a+.9*f)+.007*sin(10*a+2*f)-.003*sin(16*a)
                normal=e*k+g*(thick*sin(a)*blade*ridge+.044*sin(a)**2)
                flutter=(.00137 if free else .000149)*length_scale*spread*cos(8.16*f+phase)
                distance=w*(.985+.016*sin(11.*f+phase)+.039*spread)+floating
                paths.append(p+normal*distance+g*flutter)
                envelope=(.29+.71*spread)*(.76+.24*sin(8.8*q+.63*phase))*(1.-.83*q**6)
                radii.append(max(.022,r0/UNIT*envelope))
            color=blend(tint,shine,(rng.random()**2)*.77)
            if i%6==0 or i%7==2:color=base
            elif accent:color=blend(bright,shine,.736)
            tracks.append((paths,radii,color))
    for po,paths in fibers.items():
        fibres=[(p,None,r,c) for p,r,c in soften_tracks(paths)]
        microfibres('Crown and loose filaments',fibres,filament,po,'head',V((.479,.789,.391)).normalized(),5)
    print('SOLID HAIRS',len(GROOM),'guides',sum(len(g) for g in fibers.values()),'filaments',flush=True)

def groom_data():
    # Store section centres and the two transported radius vectors in Y-up metres.
    data=[]
    for parent,frames,tone,thickness,fine in GROOM:
        M=parent.matrix_world
        turn=M.to_3x3()
        def point(v):return (round(v.x,6),round(v.z,6),round(-v.y,6))
        path=[[ *point(M@p), *point(turn@(w*e)), *point(turn@(w*g)) ] for p,w,e,g in frames]
        data.append([1 if parent.name.startswith('Long curls') else 0,tone,thickness,int(fine),path])
    return data


def flyaway_curls():
    """Split selected locks into asymmetric wisps and return them to their parent."""
    rng=random.Random(648)
    for parent,rows,tone,thick,fine in tuple(GROOM):
        trailing=parent.name.startswith('Long curls')
        width=max(p[1] for p in rows)
        if fine or width<(.029 if trailing else .016):continue
        count=4 if trailing else 1
        phase=rng.random()*tau
        for i in range(count):
            base=phase+tau*(i+rng.uniform(-.32,.34))/count
            run=rng.uniform(.2,.66)
            radius=width*(rng.uniform(.021,.068) if trailing else rng.uniform(.012,.042))
            stretch=rng.uniform(.09,.36)
            dist=rng.uniform(.03,.235)
            pieces=[]
            for j in range(23):
                f=j/22
                u=(len(rows)-1)*f
                ix=min(int(u),len(rows)-2)
                p,w,e,g=(a+(b-a)*(u-ix) for a,b in zip(rows[ix],rows[ix+1]))
                gain=max(0.,sin(pi*f))**.65
                q=base+run*sin(5.74*f+phase)+.213*sin(12.4*f+base)
                normal=cos(q)*e+sin(q)*g*thick
                depth=w*(.66+.47*gain)+width*gain*(dist+.317*cos(10.45*f+base))
                pos=p+depth*normal+g*gain*width*stretch*sin(f*6.982+phase)
                if not trailing:
                    temple=smooth(.042,.088,abs(pos.y))*smooth(.058,.096,pos.x)*(1-smooth(.018,.093,pos.z))
                    pos.y+=(1 if pos.y>0 else -1)*temple*.019
                r=max(.000126,radius*(.131+.684*gain)*(1.-.94*f**4))
                pieces.append((*pos,r))
            curl('Feathered curl',pieces,parent,-Y if trailing else Z,
                 rng.choice((tone,0,2)),rng.uniform(.37,.68),rng.uniform(-.74,.81),
                 rng.uniform(.21,.71),True,4)
