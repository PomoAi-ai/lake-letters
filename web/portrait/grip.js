import {BufferGeometry,Float32BufferAttribute,Vector3} from 'three'

// Work in millimetres in the frame of each leather grip. X points at the
// front wheel, Y toward the stem and Z up. Mirror only after subdivision.
const {sin,cos,PI,sqrt,exp,abs}=Math
const A=cos(.678),B=sin(.678),C=cos(.136),D=sin(.136)
const bell=t=>exp(-t*t)
const ease=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)}
function mount([x,y,z],side){
  const h=y*C-z*D
  return [.228+.001*(A*x+B*h),.951+.001*(y*D+z*C),-side*(.277+.001*(B*x-A*h))]
}
function perimeter(w,h){
  const ring=[]
  for(let i=0;i<w;i++)ring.push([i,0])
  for(let k=0;k<h;k++)ring.push([w,k])
  for(let i=w;i>0;i--)ring.push([i,h])
  for(let k=h;k>0;k--)ring.push([0,k])
  return ring
}
const palmLoop=perimeter(8,4),fingerLoop=perimeter(2,4)

// Closed Catmull–Clark cage. Each edge belongs to two patches, even at
// the thumb saddle and between the fingers. Pinkness is interpolated too.
function refine({points,faces}){
  const n=points.length,edges=new Map(),p=[],quads=[]
  const degree=new Uint8Array(n)
  for(let i=0;i<n;i++)p.push([0,0,0,0])
  for(const face of faces){
    const mid=[0,0,0,0],center=p.push(mid)-1
    for(const i of face)for(let k=0;k<4;k++)mid[k]+=points[i][k]/face.length
    const ring=[]
    for(let i=0;i<face.length;i++){
      const a=face[i],b=face[(i+1)%face.length]
      const key=Math.min(a,b)*n+Math.max(a,b)
      let j=edges.get(key)
      if(j===undefined){
        j=p.push(points[a].map((x,k)=>(x+points[b][k])*.25))-1
        edges.set(key,j)
      }
      degree[a]++
      for(let k=0;k<4;k++){
        p[j][k]+=mid[k]*.25
        p[a][k]+=mid[k]+points[b][k]
      }
      ring.push(j)
    }
    for(let i=0;i<face.length;i++)quads.push([face[i],ring[i],center,ring[(i+face.length-1)%face.length]])
  }
  for(let i=0;i<n;i++){
    const d=degree[i]
    for(let k=0;k<4;k++)p[i][k]=p[i][k]/(d*d)+points[i][k]*(1-2/d)
  }
  return {points:p,faces:quads}
}

function cage(side){
  const points=[],faces=[],plates=[]
  const point=(x,y,z,w)=>points.push([x,y,z,w])-1
  const join=(start,end,skip=false)=>{
    for(let i=0;i<start.length;i++){
      if(skip&&i>=7&&i<11)continue
      const j=(i+1)%start.length
      faces.push([start[i],start[j],end[j],end[i]])
    }
  }
  const shoulder=side<0?[-371.88,-61.28,365]:[-341.79,-37.27,361.72]
  const elbow=side<0?[-230.8,-31.95,181.0]:[-202.76,-9.85,175.96]
  const wrist=[-62,-1.5,40.3]
  const between=(a,b,t)=>a.map((q,k)=>q+(b[k]-q)*t)
  const rows=[
    [shoulder,42,43],[between(shoulder,elbow,.47),37,38],
    [between(shoulder,elbow,.76),31.5,32.5],[between(shoulder,elbow,.91),28.3,29],
    [elbow,27.8,28.63],[between(elbow,wrist,.12),28.4,29.1],
    [between(elbow,wrist,.28),29.6,29.3],[between(elbow,wrist,.51),26.2,24.9],
    [between(elbow,wrist,.74),21.8,18.8],[between(elbow,wrist,.92),19.6,15.7],
    [wrist,20.1,15.1],[[-53,-1.2,34.8],22.1,15.6]
  ]
  let last
  rows.forEach(([center,r,h],j)=>{
    const before=rows[Math.max(0,j-1)][0],after=rows[Math.min(j+1,rows.length-1)][0]
    const along=new Vector3(...after).sub(new Vector3(...before)).normalize()
    const dorsal=new Vector3(-along.z,0,along.x).normalize()
    const across=dorsal.clone().cross(along)
    const ring=palmLoop.map(([i,k])=>{
      const t=Math.atan2((k-2)/2,(i-4)/4)
      const u=r*cos(t),v=h*sin(t)
      const p=new Vector3(...center).addScaledVector(across,u).addScaledVector(dorsal,v)
      return point(p.x,p.y,p.z,.126*bell((j-4)/1.21)+.065*bell((j-10)/1.2))
    })
    if(last)join(last,ring)
    else faces.push([...ring].reverse())
    last=ring
  })

  // Transverse palmar arch. Between the heel and the knuckles the volar
  // surface sweeps onto the cylinder and the thumb branches off below it.
  const palm=[
    // x, half breadth, underside, dorsum, pitch, central shift
    [-43.5,26.7,12.7,45.5,.379,-.5],[-34,30.9,8.1,44.5,.239,.2],
    [-24.6,33.1,6.3,43.1,.126,.4],[-13.1,35.25,11.5,42,.052,.69],
    [-7.5,35.5,15.62,41.4,.013,.79]
  ]
  const bands=[]
  palm.forEach(([x,w,low,high,slope,center],j)=>{
    const row=palmLoop.map(([i,k],index)=>{
      if((j===1||j===2)&&index>7&&index<11)return -1
      const u=(i-4)/4,v=(k-2)/2
      const spread=ease(0,4,j),sideRound=1-.147*v*v*(1-.75*spread)
      const z0=(low+high)*.5
      const heel=bell((u-.61)/.39)*bell((x+32)/14)
      const arch=bell((u+.03)/.46)*bell((x+26)/17)
      let z=z0+.5*(high-low)*v*(1-(.37-.26*spread)*u*u)
      z-=(2.62*heel-1.67*arch)*(1-v)*.5
      z+=Math.max(0,v)*(1.25*bell((u-.24)/.42)-1.28*u*u+.64*spread*(i%2))
      return point(x+slope*(z-z0)-1.8*u*u*spread,center+w*u*sideRound,z,.046+.082*heel+.024*spread)
    })
    join(last,row,j>=1&&j<=3)
    bands.push(row)
    last=row
  })
  // The first metacarpal and the thenar pad form one curved saddle.
  // Only the two short phalanges project beyond the web.
  let web=[...bands[0].slice(7,12),bands[1][11],bands[2][11],...bands[3].slice(7,12).reverse(),bands[2][7],bands[1][7]]
  const thumb=[]
  function section(form){
    const ring=Array.from({length:14},(_,i)=>{
      const t=PI-(i-2)*2*PI/14
      return point(...form(cos(t),sin(t)))
    })
    join(web,ring)
    web=ring
    thumb.push(ring.map(i=>points[i]))
  }
  section((u,v)=>[-30.7+13.99*u,35.35+10.8*v,17.78+9.2*v+1.4*u,.113])
  section((u,v)=>[-29.15+11.84*u,36.51+11.29*v,10.1+4.02*v+1.25*u,.134])
  // Angle around the leather, medial drift, pad height and nail breadth.
  for(const [t,y,r,w] of [
    [1.378,35.9,10.6,10.8],[1.53,36.7,10.1,10.5],[1.69,36.8,9.5,9.98],
    [1.84,36.8,9,9.61],[1.987,36.6,9.17,9.73],[2.087,36.2,9.31,9.62],
    [2.18,35.9,8.81,9.28],[2.273,35.5,8.11,9.22],[2.372,35.2,7.82,9.14],
    [2.476,34.8,7.59,8.98],[2.562,34.5,7.17,8.54],[2.65,34.1,6.33,7.65],
    [2.717,33.8,4.63,5.79],[2.772,33.6,2.7,3.21]
  ]){
    const joint=bell((t-2.03)/.134)
    section((u,v)=>{
      const crease=bell((t-2.147)/.055)+bell((t-1.93)/.056)
      const radius=17.17+.942*Math.max(7.19,r)-r*u+(.53*joint-.43*crease)*Math.max(0,-u)
      return [-radius*sin(t),y+v*w,radius*cos(t),.062+.166*joint+.165*crease*Math.max(0,v)+.115*ease(2.4,2.8,t)]
    })
  }
  faces.push(web)
  plates.push([thumb,4.34,1.85,7.93,13.71])

  const grid=new Map()
  const spacing=[-35.7,-28.1,-20.45,-11.48,-2.26,7.23,16.82,26.51,35.85]
  for(let i=0;i<=8;i++)for(let k=0;k<=4;k++){
    if(k!==0&&k!==4&&i%2)continue
    const y=spacing[i],v=(k-2)*.5,u=y/36
    const dome=k===4?(i%2)*2.72:0
    grid.set(i*5+k,point(4.4-5.1*u*u+1.71*u,y,28.41+v*11.14-1.14*u*u+dome,.085+.095*(i%2)))
  }
  join(last,palmLoop.map(([i,k])=>grid.get(i*5+k)))
  const cross=fingerLoop.map((_,i)=>[cos((i-4)*PI/6),sin((i-4)*PI/6)])
  for(let f=0;f<4;f++){
    let root=fingerLoop.map(([i,k])=>grid.get((f*2+i)*5+k))
    const rings=[]
    const gauge=[.82,.935,1,.961][f],length=[.78,.942,1,.938][f]
    for(const [a,width] of [
      [.446,10.05],[.688,9.12],[.914,9.15],[1.052,9.82],[1.138,10.1],
      [1.215,9.66],[1.334,8.99],[1.55,8.29],[1.796,8.27],[1.94,8.72],
      [2.026,8.88],[2.102,8.51],[2.212,7.79],[2.346,7.66],[2.48,7.53],
      [2.608,7.21],[2.714,6.80],[2.79,5.77],[2.86,4.53],[2.915,2.31]
    ]){
      const t=a*length,r=width*gauge
      const y=spacing[f*2+1]+(.72+.174*(f-1.5))*t
      const pip=bell((a-1.122)/.145),dip=bell((a-2.011)/.114)
      const center=17.18+.936*Math.max(6.86*gauge,r)+.59*bell((a-.55)/.42)
      const ring=cross.map(([u,v])=>{
        const ridge=(pip+.58*dip)*Math.max(0,v)
        const folds=bell((a-1.034)/.058)+.87*bell((a-1.214)/.048)+.85*bell((a-2.08)/.048)
        const h=center+v*r+ridge*.722-.38*folds*Math.max(0,v)
        const s=y+u*r*(.895+.077*ease(.42,.91,a))
        return point(h*sin(t),s,h*cos(t),.056+.135*(pip+.75*dip)+.125*ease(2.31,2.86,a)+.145*folds*Math.max(0,v))
      })
      join(root,ring)
      rings.push(ring.map(i=>points[i]))
      root=ring
    }
    faces.push(root)
    plates.push([rings,7,1.42,11.78,17.8])
  }
  return {points,faces,plates}
}


// The distal rings are regular bicubic patches. Evaluate the same limit
// surface for a rolled nail edge, a shallow bed and a translucent free rim.
function nails(plates){
  const points=[],faces=[]
  function weights(t){
    const f=t-Math.floor(t),u=1-f
    return [u**3/6,(4-3*f*f*(2-f))/6,(4-3*u*u*(2-u))/6,f**3/6]
  }
  for(const [rows,axis,width,start,end] of plates){
    const n=rows[0].length
    function skin(a,b){
      const u=weights(a),v=weights(b)
      const p=new Vector3()
      for(let y=0;y<4;y++)for(let x=0;x<4;x++){
        const s=rows[Math.floor(a)+y-1][(Math.floor(b)+x-1+n)%n]
        const w=u[y]*v[x]
        p.x+=s[0]*w;p.y+=s[1]*w;p.z+=s[2]*w
      }
      return p
    }
    const nu=32,nv=28
    const base=points.length
    for(let y=0;y<=nv;y++)for(let x=0;x<=nu;x++){
      const u=x/nu,q=2*y/nv-1
      const a=start+(end-start)*(.121*q*q+u*(1-.22*q*q))
      const b=axis+width*q*(.779+.183*sin(PI*u)+.074*u)
      const p=skin(a,b)
      const normal=skin(a,b+.003).sub(p).cross(skin(a+.003,b).sub(p)).normalize()
      const margin=Math.min(u*2,(1-u)*2,1-abs(q))
      const relief=-.194+.323*ease(0,.141,margin)+.34*sin(.92*PI*u)*(1-q*q)+.105*ease(.73,.94,u)
      p.addScaledVector(normal,relief)
      const pink=.22+.08*ease(0,.19,margin)+.264*(1-q*q)
      const moon=1-ease(.075,.24,u+.191*q*q)
      const edge=ease(.79,.848,u-.058*q*q)
      const shine=bell((q+.46)/.094)*bell((u-.46)/.228)+.84*bell((q+.225)/.095)*bell((u-.329)/.077)
      const tint=pink+.29*moon+.49*edge+.41*shine
      points.push([p.x,p.y,p.z,tint])
      if(x<nu&&y<nv){
        const id=base+y*(nu+1)+x
        faces.push([id,id+nu+1,id+nu+2,id+1])
      }
    }
  }
  return {points,faces}
}

function paired(right,left,polish=false){
  const positions=[],colors=[],indices=[]
  for(const side of [-1,1]){
    const {points,faces}=side<0?right:left
    const at=positions.length/3
    for(const p of points){
      let [x,y,z,t]=p
      if(!polish){
        // Flatten the contact pads onto the 35 mm leather cylinder.
        // The four low ridges flow from the wrist into the knuckles.
        const dorsal=ease(32,42,z)*bell((x+25)/24)
        const fan=.68+.32*ease(-47,2,x)
        for(const axis of [-27,-11,7,25]){
          const cord=bell((y-axis*fan)/3.3)*dorsal
          z+=.68*cord
          t-=.066*cord
        }
        const hollow=bell((x+18)/8)*bell((y-28)/6)*ease(21,31,z)
        z-=1.17*hollow
        t+=.118*hollow
        // Tighten the leather contact in the saddle between index and thumb.
        const gap=bell((x+12)/10)*bell((y-31)/9)*bell((z-13)/9)
        x+=1.89*gap
        z-=2.64*gap
        const dist=Math.hypot(x,z)
        if(dist<18.65){
          const r=17.48+.5*(dist-17.48+sqrt((dist-17.48)**2+.019))
          x*=r/dist;z*=r/dist
        }
        const contact=1-ease(17.5,21,dist)
        colors.push(1-.225*t-.097*contact,.636-.51*t-.102*contact,.429-.338*t-.077*contact)
      } else colors.push(.71+.284*t,.118+.782*t,.089+.703*t)
      positions.push(...mount([x,y,z],side))
    }
    for(const face of faces){
      let [a,b,c,d]=face
      if(side>0)[b,d]=[d,b]
      indices.push(at+a,at+b,at+c,at+a,at+c,at+d)
    }
  }
  const g=new BufferGeometry()
  g.setAttribute('position',new Float32BufferAttribute(positions,3))
  g.setAttribute('color',new Float32BufferAttribute(colors,3))
  g.setIndex(indices)
  g.computeVertexNormals()
  return g
}
function hands(){
  const right=cage(-1),left=cage(1)
  const polish=paired(nails(right.plates),nails(left.plates),true)
  const smooth=g=>refine(refine(refine(g)))
  return [paired(smooth(right),smooth(left)),polish]
}

export function fitGrip(rider){
  const body=rider.getObjectByName('body')
  const meshes=['Apricot porcelain · hands','Rose opal · nails'].map(name=>body.children.find(m=>m.material.name===name))
  const previous=meshes.map(m=>m.geometry)
  const current=hands()
  const finish=meshes[1].material,skin=meshes[0].material
  const glaze={value:0}
  skin.uniforms.grasp=glaze
  skin.fragmentShader='uniform float grasp;\n'+skin.fragmentShader
    .replace('float form=smoothstep(-.027,.014,plane);',`
      float wrap=smoothstep(.087,.188,actor.x)*grasp;
      float form=mix(smoothstep(-.027,.014,plane),
                     .56*smoothstep(-.103,.072,plane)+.44*smoothstep(-.72,.837,plane),wrap);`)
    .replace('color+=vec3(.091,.067,.048)',`
      float arch=1.-smoothstep(.06,.37,view);
      float backLight=clamp(dot(localN,normalize(vec3(-.61,.52,-.28))),0.,1.);
      color+=wrap*vec3(.025,.083,.068)*(backLight+.45*arch);
      color*=1.-wrap*vec3(.032,.132,.109)*(1.-key)*(.43+.57*(1.-up));
      color+=vec3(.091,.067,.048)`)
  skin.needsUpdate=true
  finish.uniforms.glaze=glaze
  finish.fragmentShader='uniform float glaze;\n'+finish.fragmentShader.replace('float rim = pow(1.-view',`
    if(glaze>.5) {
      float spec=pow(max(0.,dot(n,normalize(v+direct))),112.);
      float moon=smoothstep(.309,.439,value.g);
      color=mix(color,vec3(.998,.523,.43)*(.74+.31*key),.34);
      color+=vec3(.12,.21,.17)*moon+spec*vec3(.51,.36,.32);
    }
    float rim = pow(1.-view`)
  finish.needsUpdate=true
  const p=current[0].attributes.position,rest=p.array.slice()
  const weights=new Float32Array(p.count)
  for(let j=0;j<p.count;j++)weights[j]=ease(1.002,1.286,p.getY(j))*(1-ease(.038,.167,p.getX(j)))
  return revised=>{
    glaze.value=revised
    const parts=revised?current:previous
    for(let i=0;i<meshes.length;i++)meshes[i].geometry=parts[i]
    if(!revised)return
    const {x,y,z}=body.userData.collar
    for(let i=0;i<weights.length;i++){
      const factor=weights[i]
      if(factor===0)continue
      const k=i*3
      p.setXYZ(i,rest[k]+x*factor,rest[k+1]+y*factor,rest[k+2]+z*factor)
    }
    p.needsUpdate=true
  }
}
