import { BufferAttribute, Vector3 } from 'three'

// One symmetric, three-dimensional in-between for the turn. Rows run from
// the orbit to the base of the chin. Each gives height, half-width, then
// depths in the portrait frame, every 15 degrees from the nose to the nape.
const cage = [
  [402,224,238,195,188,179,111, 47, -7,-90,-167,-232,-284,-314,-324],
  [452,219,233,187,181,169,106, 49,  3,-77,-155,-220,-270,-301,-313],
  [487,214,237,185,181,181,133, 63, 10,-68,-141,-205,-254,-283,-294],
  [522,211,263,233,220,200,155, 79, 18,-54,-122,-180,-222,-250,-260],
  [554,204,268,249,238,211,159, 90, 25,-41,-101,-155,-194,-219,-228],
  [590,190,261,245,239,213,165,103, 39,-18, -70,-114,-149,-171,-179],
  [628,162,257,246,234,215,174,121, 66, 26, -18, -53, -78, -92, -99],
  [661,134,254,248,232,213,181,142, 99, 72,  49,  30,  16,   8,   5],
  [689,102,240,238,229,212,189,155,124,106,  91,  78,  68,  63,  61],
  [713, 68,232,230,223,211,195,172,151,137, 127, 117, 110, 104, 103],
  [726, 35,229,227,222,214,204,195,186,177, 169, 163, 159, 157, 156],
]

// End the surface in a single rounded pole. A reflected control row
// gives zero vertical slope and a circular tangent plane at the chin.
const tip = 210
const edge = cage.at(-1).slice(2)
const opposite = edge.map((x,i)=>x-70*Math.cos(i*Math.PI/12))
const center = edge.map((x,i)=>(6*tip-x-opposite[i])/4)
cage.push([736.5,0,...center], [726,-35,...opposite])

// Use a separate monotone height curve for mapping the original rings
// onto the cap. One continuous spline avoids folds near the final rows.
const levels = cage.map(row=>row[0])
levels.splice(-3,3,729.8,734.8,729.8)

function cubic(a,b,c,d,f) {
  const g=1-f
  return (a*g*g*g+b*(4-3*f*f*(2-f))+c*(4-3*g*g*(2-g))+d*f*f*f)/6
}

// Evaluate the tensor product once, never per frame. Use the same ring
// angles as sculpt_face(), with denser sampling around the nose and eyes.
function section(height) {
  let lo=1, hi=cage.length-2
  for(let k=0;k<18;k++) {
    const t=(lo+hi)/2, i=Math.floor(t)
    const y=cubic(levels[i-1],levels[i],levels[i+1],levels[i+2],t-i)
    if(y<height) lo=t
    else hi=t
  }
  const t=(lo+hi)/2, i=Math.floor(t)
  return cage[i].map((value,j)=>cubic(cage[i-1][j],value,cage[i+1][j],cage[i+2][j],t-i))
}

export function cheekForm(geometry, inverse) {
  const p=geometry.attributes.position
  const ring=432
  if(p.count!==427*ring+2) throw Error('脸部拓扑与下颌控制曲面不一致')
  const sculpt=new Float32Array(p.count*4)
  const q=new Vector3()
  const read=i=>q.fromBufferAttribute(p,i).applyMatrix4(inverse).divideScalar(.000526)
  for(let r=146;r<427;r++) {
    const base=r*ring
    const guide=section(455-read(base+166).z)
    for(let i=0;i<ring;i++) {
      let a=(i-166)*Math.PI/332
      if(i<332) a-=.092*Math.sin(2*a)
      else a=Math.PI/2+Math.PI*(i-332)/100
      if(a>Math.PI)a-=2*Math.PI
      const u=Math.abs(a)*12/Math.PI
      const j=Math.min(Math.floor(u),11)+2
      const x=cubic(guide[j===2?3:j-1],guide[j],guide[j+1],guide[j===13?13:j+2],u+2-j)
      read(base+i)
      const k=(base+i)*4
      sculpt[k]=x-q.x
      sculpt[k+1]=guide[1]*Math.sin(a)-q.y
      sculpt[k+2]=455-guide[0]-q.z
      sculpt[k+3]=1-Math.max(0,Math.min(1,(u-6)/3))
    }
  }
  // Keep the bottom fan at the centre of the closing ring.
  read(p.count-1)
  sculpt.set([tip-q.x, -q.y, 455-733-q.z, 1], (p.count-1)*4)
  geometry.setAttribute('malar',new BufferAttribute(sculpt,4))
}
