import {BufferGeometry, Float32BufferAttribute, Mesh, ShaderMaterial, DoubleSide} from 'three'
import {weatherTint} from '../../weather.js'
import {throat} from './nape.js'
import {sectionAt} from './oval.js'

const PI=Math.PI, bell=x=>Math.exp(-x*x)
const ease=(a,b,v)=>{const t=Math.min(1,Math.max(0,(v-a)/(b-a)));return t*t*(3-2*t)}
function spline(seq,t,periodic=false){
  const n=seq.length, i=Math.floor(t),u=t-i,s=1-u
  const at=j=>seq[periodic?(j+n)%n:Math.max(0,Math.min(n-1,j))]
  const a=at(i-1),b=at(i),c=at(i+1),d=at(i+2)
  return a.map((x,k)=>(x*s*s*s+b[k]*(4-3*u*u*(2-u))+c[k]*(4-3*s*s*(2-s))+d[k]*u*u*u)/6)
}

// Integrate the rounded cross section of a fold down a cubic spine.
// Keeping stroke widths and amplitudes in the same spline gives a soft,
// continuous Y-shaped antihelix without intersecting tubes.
function ridge(seq){
  let last=seq[0]
  const points=[]
  const steps=Math.ceil(30/Math.min(...seq.map(p=>p[2])))+4
  for(let i=1;i<=seq.length*steps;i++){
    const p=spline(seq,i/steps)
    const d=Math.hypot(p[0]-last[0],p[1]-last[1])
    const w=(p[2]+last[2])/2
    points.push([(p[0]+last[0])/2,(p[1]+last[1])/2,1/(w*w),d*(p[3]+last[3])/(2*w*Math.sqrt(PI))])
    last=p
  }
  return (x,v)=>{
    let h=0
    for(let j=0;j<points.length;j++){
      const p=points[j]
      const dx=x-p[0],dz=v-p[1],r=(dx*dx+dz*dz)*p[2]
      if(r<14)h+=p[3]*Math.exp(-r)
    }
    return h
  }
}

// Outline from the superior helix to the root, lobule and posterior crus.
const outline=[
  [-25,458],[2,461],[21,474],[29,493],[28,514],[28,534],
  [33,546],[33,564],[26,579],[24,598],[14,612],[-6,613],
  [-22,605],[-29,585],[-44,562],[-60,536],[-65,504],[-60,475],[-46,461]
]
const antihelix=ridge([
  [2,581,10,.3],[-12,568,9,7.6],[-24,550,7.7,10.5],
  [-31,529,7.7,11.2],[-30,505,8.4,10.4],[-24,484,7.8,4.5],[-17,477,5.2,0]
])
const inferior=ridge([[-30,527,7,0],[-20,509,6.8,6.4],[-5,500,6.4,9.5],[12,496,5,0]])
const crus=ridge([[20,492,7.6,.6],[19,510,7.5,7.9],[9,518,6.5,10.1],[-10,517,4.1,1.3]])
const scapha=ridge([
  [-20,581,5.8,.0],[-38,552,5.4,.43],[-51,518,5,.8],[-46,488,4.3,.94],
  [-24,472,4.1,1.2],[4,479,4.8,1.15],[19,497,5.1,.67],[22,508,5,.0]
])
const notch=ridge([[16,533,4.1,.06],[9,542,5,.58],[2,551,4,.65],[5,563,4.6,.0]])
const rimInk=ridge([[-21,578,1.3,0],[-39,552,1.34,.31],[-51,518,1.65,.68],[-45,488,1.38,.91],[-24,472,1.53,.77],[4,479,1.7,.74],[18,496,1.65,.45],[22,508,1,.0]])
const basinInk=ridge([[-11,562,1.7,.0],[-24,542,1.48,.45],[-20,521,1.67,.58],[-8,508,1.54,.42],[7,503,1.47,0]])
const rootInk=ridge([[-13,521,2.6,.0],[3,524,1.84,.6],[12,517,1.83,.51],[17,512,1.1,0]])
const tragusInk=ridge([[16,530,1.6,.0],[10,539,1.26,.5],[12,548,1.6,.61],[16,553,1.27,.22],[19,557,1,0]])
const forkInk=ridge([[-21,488,1.4,.0],[-23,501,1.19,.48],[-23,511,1.27,0]])
const bones=Array.from({length:176},(_,i)=>sectionAt(450+i))
function sideAt(x,v){
  const k=v-450,i=Math.floor(k)
  function side(row){
    const [,w,f,m,b]=row,A=.5*(f-b),B=.5*(f+b)-m
    const c=2*(x-m)/(A+Math.sqrt(A*A+4*B*(x-m)))
    return w*Math.sqrt(Math.max(0,1-c*c))
  }
  return side(bones[i])*(1-k+i)+side(bones[i+1])*(k-i)
}

function auricle(side){
  const positions=[],color=[],index=[]
  const segments=264,rows=132
  const border=Array.from({length:segments},(_,i)=>spline(outline,outline.length*i/segments,true))
  function point(i,a){
    const r=Math.sin(a)
    const x=-8+(border[i][0]+8)*r
    const v=535+(border[i][1]-535)*r
    const sideWall=sideAt(x,v)
    const lower=ease(551,604,v)
    const free=ease(20,-43,x)*(1-.87*lower)
    const flesh=ease(470,545,v)
    const thickness=Math.cos(a)
    // The back of the ear stands away from the cranium. The root
    // buries into the temple. They share a single rolled edge.
    const root=ease(11,38,x)*ease(467,510,v)*(1-ease(584,604,v))
    const backing=-5.3+14.9*free+4.3*lower+3.*flesh-13.8*root
    const tangent=thickness*(17.9+free*3.4-1.9*lower)
    let relief=0,tone=.12+.33*(1-ease(0,.6,thickness)),accent=0
    if(thickness>0){
      const spot=(cx,z,sx,sz)=>bell((x-cx)/sx)*bell((v-z)/sz)
      const bowl=spot(-3,540,20,25),canal=spot(7,543,9.6,12.7)
      const lip=(1-.83*ease(542,585,v))*(1-.95*ease(3,21,x)*ease(497,533,v))
      const roll=bell((r-.837)/.135)*lip
      const inner=scapha(x,v)
      const fold=antihelix(x,v)+inferior(x,v)+crus(x,v)
      const tragus=spot(19,544,9.4,13.8),antitragus=spot(-3,566,9.7,9.9)
      const cleft=notch(x,v)
      const cartilage=roll*12.7+fold*1.12+tragus*14.65+antitragus*9.3
      const hollow=inner*5.57+bowl*6.75+canal*1.75+cleft*4.5+spot(-15,493,10,14)*3.8
      const roundness=ease(.0,.33,thickness)
      relief=(cartilage-hollow-2.7*lower)*roundness
      tone+=roundness*(.34*inner+.23*cleft+.29*bowl+.22*canal+.18*spot(-15,495,12,13)-.011*cartilage)
      const edging=rimInk(x,v)*.90+basinInk(x,v)*1.38+rootInk(x,v)*1.55+tragusInk(x,v)*1.93+forkInk(x,v)*1.48
      tone+=roundness*(.411*edging+.14*inner+.07*spot(-12,539,20,24)+.13*spot(-20,498,11,13))
      const sheen=bell((r-.84)/.034)*spot(-16,468,43,27)
      accent=roundness*(.45*roll+.038*fold+.19*tragus+.28*antitragus+1.5*sheen)
    }
    const lobe=ease(557,605,v)
    const seat=sideWall+(184.45-sideWall)*lobe+.42*bell((v-599)/10)
    const y=seat+backing+tangent+relief-3.8*ease(0,24,x)*lower
    positions.push(x,side*y,455-v)
    color.push(Math.max(.0,tone),accent,ease(0,7,y-sideWall))
  }
  point(0,0)
  for(let r=1;r<rows*2;r++){
    for(let i=0;i<segments;i++){
      point(i,PI*r/(2*rows))
      const a=1+(r-1)*segments+i,b=1+(r-1)*segments+(i+1)%segments
      if(r===1)index.push(0,a,b)
      if(r===rows*2-1)index.push(b,a,1+(rows*2-1)*segments)
      else index.push(a,a+segments,b,b,a+segments,b+segments)
    }
  }
  point(0,PI)
  if(side<0)index.reverse()
  const g=new BufferGeometry()
  g.setAttribute('position',new Float32BufferAttribute(positions,3))
  g.setAttribute('color',new Float32BufferAttribute(color,3))
  g.setIndex(index)
  g.computeVertexNormals()
  return g
}

const skinVertex=/* glsl */`
  varying vec3 pigment;
  varying vec3 localNormal;
  #ifdef NAPE
    uniform mat4 shoulders;
    uniform float openSmile;
    attribute vec2 jawAttach;
    varying vec3 seam;
  #endif
  void main(){
    pigment=color.rgb;
    localNormal=normal;
    vec3 pose=position;
    #ifdef NAPE
      pose+=vec3(3.23,0.,12.5)*jawAttach.x*(1.-openSmile);
      seam=vec3(1357.+pose.x,455.-pose.z,jawAttach.y);
    #endif
    vec3 world=reshape((modelMatrix*vec4(pose,1.)).xyz);
    #ifdef NAPE
      world=mix(world,(shoulders*vec4(position,1.)).xyz,pigment.z);
    #endif
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  }
`
const skinFragment=/* glsl */`
  uniform vec3 air;
  varying vec3 pigment;
  varying vec3 localNormal;
  ${weatherTint}
  #ifdef NAPE
    varying vec3 seam;
  #endif
  void main(){
    vec3 n=normalize(localNormal);
    float dotLight=dot(vec3(n.x,abs(n.y),n.z),normalize(vec3(.31,.45,.84)));
    #ifdef NAPE
      vec3 c=mix(vec3(1.032,.598,.421),vec3(.926,.316,.206),clamp(pigment.x,0.,1.));
      c+=vec3(.022,.047,.043)*pigment.y;
      // Continue the jaw's pigment through the tangent zone before
      // introducing the softer occlusion from the chin and the collar.
      float rear=1.-smoothstep(1314.,1521.,seam.x);
      float jaw=smoothstep(637.,755.,seam.y)*(1.-smoothstep(1475.,1600.,seam.x));
      float shade=clamp(.77*rear+.66*jaw,0.,1.);
      vec3 complexion=mix(vec3(1.036,.640,.447),vec3(.989,.392,.256),shade);
      c=mix(complexion,c,smoothstep(.109,.543,seam.z));
    #else
      float warm=clamp(pigment.x+.19*(.48-dotLight)+.088*(1.-smoothstep(-.21,.25,dotLight)),0.,1.);
      vec3 c=mix(vec3(1.031,.571,.386),vec3(.717,.193,.109),smoothstep(.01,.76,warm));
      c=mix(c,vec3(.428,.099,.041),smoothstep(.58,.94,warm));
      c+=vec3(.037,.117,.109)*pigment.y*(.8+.44*dotLight);
      c=mix(vec3(.993,.407,.265),c,pigment.z);
    #endif
    gl_FragColor=vec4(lakeLight(c,air),.052);
    #include <colorspace_fragment>
  }
`
function tissue(name,g,frame,air,defines,extra={}){
  const m=new ShaderMaterial({name,side:DoubleSide,vertexColors:true,defines,uniforms:{air,...extra},
    vertexShader:skinVertex,fragmentShader:skinFragment})
  const mesh=new Mesh(g,m)
  mesh.name=name
  mesh.frustumCulled=false
  mesh.matrixAutoUpdate=false
  mesh.matrix.copy(frame)
  return mesh
}
export function extensions(original,air,shoulders){
  return [
    tissue('Auricle · right',auricle(-1),original,air,{AURICLE:1}),
    tissue('Auricle · left',auricle(1),original,air,{AURICLE:1}),
    tissue('Nape · silk',throat(),original,air,{NAPE:1},{shoulders})
  ]
}
