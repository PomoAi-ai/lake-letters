import {BufferGeometry, Float32BufferAttribute, Mesh, ShaderMaterial, DoubleSide} from 'three'
import {weatherTint} from '../weather.js'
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

// Ear coordinates are measured from the piercing, in the plane of the jaw.
// The upper pole tilts back. The lower third runs forward to join the cheek.
const pin=[-12.5,591]
const outline=[
 [-51,-130],[-28,-129],[-10,-118],[0,-101],[2,-84],[-2,-66],
 [1,-51],[9,-39],[22,-28],[24,-9],[23,5],[15,14],[3,16],
 [-11,13],[-25,5],[-44,-8],[-60,-24],[-74,-45],[-82,-66],
 [-84,-91],[-79,-111],[-68,-125]
]
// A section through the curled rim, paired with a round, unrolled section
// through the lobe. The turn back before the free edge is a real undercut.
const wall=[
 [0,0,0,0],[.17,0,.17,0],[.35,0,.35,.1],[.51,-.7,.51,0],
 [.63,-3.9,.63,-.2],[.716,-5.7,.71,-.6],[.763,-3.7,.77,-.9],
 [.77,.3,.81,-1.3],[.716,4.3,.84,-1.7],[.681,9.5,.865,-2.1],
 [.748,14.8,.9,-3],[.868,15,.943,-4.7],[.965,10.9,.98,-7.5],
 [1.008,4.4,1,-10.7],[.998,-1.4,.995,-14.7],[.96,-6.8,.97,-18],
 [.856,-10.5,.92,-20.5],[.72,-12.5,.78,-23.3],
 [.59,-15.2,.62,-25],[.38,-21,.39,-25.5],[.18,-26,.18,-26],[0,-26,0,-26]
]
const antihelix=ridge([
 [-17,-13,5,0],[-35,-23,6.3,5.5],[-51,-39,7.4,10.7],[-58,-61,7.2,10.5],
 [-56,-75,6.3,9.4],[-49,-94,6,5.4],[-39,-103,5,0]
])
const inferior=ridge([[-57,-55,5,0],[-52,-71,5.3,5.1],[-35,-81,5.9,8.9],[-18,-86,4.2,0]])
const crus=ridge([[-4,-96,6.7,.5],[-8,-79,6.5,6.2],[-13,-66,6.4,10.3],[-27,-67,4.8,5.9],[-38,-72,3.8,0]])
const tragus=ridge([[0,-64,6.1,0],[1,-54,6.7,5.2],[-11,-42,7.2,15.7],[-5,-36,7.1,13.4],[7,-26,6.6,0]])
const antitragus=ridge([[-43,-27,5,0],[-34,-26,5.1,5.5],[-23,-21,5.9,11.9],[-15,-18,5.6,4.2],[-7,-15,4,0]])
const notch=ridge([[-9,-50,4.1,0],[-19,-39,4,3],[-16,-33,4.4,3.5],[-10,-28,4.3,6.1],[2,-24,5.1,0]])
const basinInk=ridge([[-18,-16,1,0],[-42,-29,1.3,.63],[-51,-49,1.25,.74],[-46,-66,1.2,.85],[-27,-73,1.5,.8],[-20,-70,1,.0]])
const rootInk=ridge([[-38,-70,1.3,0],[-19,-61,1.3,.72],[-12,-63,1.3,1.14],[-7,-76,1.1,0]])
const tragusInk=ridge([[-1,-60,1.5,0],[-8,-50,1.3,.44],[-16,-42,1.3,1.21],[-13,-36,1.5,1.31],[-3,-30,1.2,1],[4,-23,1,0]])
const forkInk=ridge([[-51,-100,1,0],[-49,-85,1,.62],[-43,-79,1,.16],[-28,-84,1.15,0]])
const notchInk=ridge([[-40,-27,1.1,0],[-31,-23,1.1,.67],[-16,-25,1.35,1.04],[-5,-23,1.42,.91],[9,-16,1,0]])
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
  const segments=300,rows=(wall.length-1)*12
  const border=Array.from({length:segments},(_,i)=>{
    const [u,w]=spline(outline,outline.length*i/segments,true)
    const curl=ease(8,-43,w)*(1-ease(-35,-1,u)*ease(-122,-61,w))
    return {u,w,curl}
  })
  function point(edge,t,section){
    const {u,w,curl}=edge
    const [r0,d0,r1,d1]=section
    const r=r1+(r0-r1)*curl
    const a=-34+(u+34)*r,b=-54+(w+54)*r
    const x=pin[0]+a,v=pin[1]+b
    const skull=sideAt(x,v)
    const lobe=ease(-45,-2,b)
    const root=ease(-10,20,a)*ease(-110,-42,b)*(1-.5*lobe)
    const fan=ease(4,-80,a)*(1-lobe)
    const base=skull+12.2+13.8*fan-11.8*root
    // An inset root, a free posterior flange and a plump, attached lobule.
    const seat=base+(194.25-.157*b-.065*a-base)*lobe-1.9*ease(6,24,a)*lobe
    let depth=d1+(d0-d1)*curl
    let tone=.092,accent=0
    if(t<14){
      const spot=(cx,cy,sx,sy)=>bell((a-cx)/sx)*bell((b-cy)/sy)
      const bowl=spot(-27,-46,18.6,20.3),canal=spot(-17,-47,10.4,11)
      const fork=spot(-39,-89,11,12.3)
      const fold=antihelix(a,b)+inferior(a,b)+crus(a,b)
      const bead=tragus(a,b)+antitragus(a,b)
      const cleft=notch(a,b)
      const front=(1-ease(4.05,6.4,t)*curl)*(1-ease(10,14,t))
      depth+=front*(fold*1.09+bead*1.21-cleft-8.11*bowl-1.45*canal-4.05*fork)
      const ink=basinInk(a,b)+rootInk(a,b)+tragusInk(a,b)+forkInk(a,b)+notchInk(a,b)
      const scapha=bell((t-6)/2.6)*curl
      const rim=bell((t-10.35)/2.5)*curl
      tone+=.565*scapha-.1*rim+front*(.172*bowl+.058*canal+.022*cleft+.13*fork-.015*(fold+bead)+.74*ink)
      accent=.79*rim+front*(.057*fold+.055*bead)+lobe*.19
    }else tone+=.23*ease(14,16,t)
    const h=seat+depth
    positions.push(x,side*h,455-v)
    color.push(Math.max(0,tone),accent,ease(0,6,h-skull))
  }
  point(border[0],0,wall[0])
  for(let j=1;j<rows;j++){
    const t=j/12,section=spline(wall,t)
    // Extend the end tangents so there is no short step around either pole.
    if(t<1)section[0]=section[2]=.17*t
    if(t>wall.length-2)section[0]=section[2]=.18*(wall.length-1-t)
    for(let i=0;i<segments;i++){
      point(border[i],t,section)
      const a=1+(j-1)*segments+i,b=1+(j-1)*segments+(i+1)%segments
      if(j===1)index.push(0,a,b)
      if(j===rows-1)index.push(b,a,1+(rows-1)*segments)
      else index.push(a,a+segments,b,b,a+segments,b+segments)
    }
  }
  point(border[0],wall.length-1,wall[wall.length-1])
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
      float warm=clamp(pigment.x+.14*(.48-dotLight)+.065*(1.-smoothstep(-.21,.25,dotLight)),0.,1.);
      vec3 c=mix(vec3(1.031,.571,.386),vec3(.717,.193,.109),smoothstep(.01,.76,warm));
      c=mix(c,vec3(.428,.099,.041),smoothstep(.58,.94,warm));
      c+=vec3(.037,.117,.109)*pigment.y*(.8+.44*dotLight);
      c=mix(vec3(.993,.407,.265),c,pigment.z);
    #endif
    #ifdef AURICLE
      gl_FragColor=vec4(lakeLight(c,air),.86);
    #else
      gl_FragColor=vec4(lakeLight(c,air),.53);
    #endif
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
