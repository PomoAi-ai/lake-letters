// Keep the texture within the scene's 4096-pixel shadow-map budget.
export const strandsPerRow=16

// Fair only the turns that fold on the inside of a curl. A pass moves
// neighbours together so it cannot just transfer the crease one step back.
function soften(points,work,mask,angleLimit) {
  const end=points.length-3
  let first=3,last=end-3
  for(let pass=0;pass<4096;pass++){
    let left=end,right=0
    for(let j=first;j<=last;j+=3) {
      const x=points[j]-points[j-3],y=points[j+1]-points[j-2],z=points[j+2]-points[j-1]
      const a=points[j+3]-points[j],b=points[j+4]-points[j+1],c=points[j+5]-points[j+2]
      const p=x*x+y*y+z*z,q=a*a+b*b+c*c
      const limit=1-Math.min(angleLimit,.5*Math.min(p,q)/(.00046**2))
      if(a*x+b*y+c*z>=limit*Math.sqrt(p*q))continue
      mask[j-3]=mask[j]=mask[j+3]=1
      left=Math.min(left,j)
      right=j
    }
    if(!right)return
    // Only the moved samples and the angles touching them can change.
    first=Math.max(3,left-6)
    last=Math.min(end-3,right+6)
    work.set(points)
    for(let j=first;j<=last;j+=3)if(mask[j]){
      mask[j]=0
      for(let k=j;k<j+3;k++)points[k]+=.32*(work[k-3]+work[k+3]-2*work[k])
    }
  }
  throw Error('发丝曲线未能平滑')
}

// Build the rest paths once. The texture holds 3D offsets from the guide
// at 4 micrometre resolution, plus the fraction of arc length. All wind,
// orientation, coverage and lighting are still evaluated per frame.
function strandPaths(guides,fibres,count,long) {
  const {width,data}=guides
  const steps=width-1, row=width*4
  const height=Math.ceil(count/strandsPerRow)
  const packed=new Uint16Array(row*strandsPerRow*height)
  const p=new Float64Array(3*width),work=p.slice(),mask=new Uint8Array(p.length)
  const lengths=new Float64Array(width)
  const clamp=x=>Math.min(1,Math.max(x,0))
  const smooth=x=>x*x*(3-2*x)
  const root=Float64Array.from(lengths,(_,j)=>smooth(clamp(j/(.16*steps))))
  const belly=Float64Array.from(lengths,(_,j)=>Math.sin(Math.PI*j/steps))
  const end=Float64Array.from(lengths,(_,j)=>smooth(clamp((j/steps-.67)/.33)))
  for(let i=0;i<count;i++) {
    const [group,angle,radius,twist,seed,phase,,,fly,fray,slip]=fibres[i]
    const base=group*4*row
    for(let j=0;j<width;j++){
      const t=j/steps
      const h=base+j*4,u=h+row,v=u+row,d=v+row
      const twine=Math.sin(6.9*t+phase)+.37*Math.sin(16.28*t-2*phase)
      const a=angle+twist*t+(.034+.111*fly)*twine
      const ca=Math.cos(a),sa=Math.sin(a),cross=sa*data[h+3]+.044*sa*sa
      const comb=.5+.5*Math.cos(11*angle+1.82*twine)
      const splay=radius+.018*root[j]*Math.sin(12*t+phase)+.024*Math.sin(4*a+1.7*t)
        +comb*.047*belly[j]+.024*Math.sin(phase+5.72*t)
      const loose=belly[j]*(fly*(.46+.224*twine)+.022*slip)
      const feather=fray*(.13+.87*belly[j]+.26*twine+.14*Math.sin(31.73*t+seed))
      const x=ca*data[u]+cross*data[v],y=ca*data[u+1]+cross*data[v+1],z=ca*data[u+2]+cross*data[v+2]
      const r=splay+feather/Math.sqrt(x*x+y*y+z*z)
      const along=slip*.0025*end[j]/Math.sqrt(data[d]**2+data[d+1]**2+data[d+2]**2)
      const s=r*ca+.63*Math.cos(6.87*t-phase)*loose
      const b=r*cross+.72*Math.sin(8.1*t+phase)*loose
      for(let k=0;k<3;k++)p[3*j+k]=data[h+k]+data[u+k]*s+data[v+k]*b+data[d+k]*along
    }
    // Leave the tighter curls over the brow intact. The long, windblown
    // ends need a little more room to bend inside their moving bundle.
    soften(p,work,mask,long?.021:.036)
    for(let j=1;j<width;j++){
      const k=3*j
      lengths[j]=lengths[j-1]+Math.sqrt((p[k]-p[k-3])**2+(p[k+1]-p[k-2])**2+(p[k+2]-p[k-1])**2)
    }
    for(let j=0;j<width;j++){
      const offset=i*row+4*j
      for(let k=0;k<3;k++){
        const code=Math.round((p[j*3+k]-data[base+4*j+k])*250000)+32768
        if(!(code>=0&&code<=65535))throw Error('发丝超出导向截面范围 '+group+'/'+i)
        packed[offset+k]=code
      }
      packed[offset+3]=Math.round(lengths[j]*65535/lengths[steps])
    }
  }
  return {data:packed,width:width*strandsPerRow,height}
}

function frameAtlas(guides,steps){
  const stride=steps+1
  const data=new Float32Array(guides.length*stride*16)
  for(let n=0;n<guides.length;n++){
    const [,tone,depth,,points]=guides[n]
    for(let j=0;j<=steps;j++){
      const f=(points.length-1)*j/steps
      const i=Math.min(Math.floor(f),points.length-2), u=f-i
      const a=points[Math.max(0,i-1)], b=points[i], c=points[i+1], d=points[Math.min(i+2,points.length-1)]
      const k=(n*4*stride+j)*4
      for(let z=0;z<9;z++){
        const h=k+4*stride*Math.floor(z/3)+z%3
        data[h]=b[z]+.5*u*(c[z]-a[z]+u*(2*a[z]-5*b[z]+4*c[z]-d[z]+u*(3*(b[z]-c[z])+d[z]-a[z])))
        if(z<3)data[k+12*stride+z]=c[z]-a[z]+u*(2*(2*a[z]-5*b[z]+4*c[z]-d[z])+3*u*(3*(b[z]-c[z])+d[z]-a[z]))
      }
      data[k+3]=depth
      data[k+8*stride+3]=tone
    }
  }
  return {width:stride,height:guides.length*4,data}
}

// Deterministic numeric preparation, shared by the browser workers and
// the standalone document. The GPU receives the same arrays on both paths.
export function weave(guides,long,high) {
  let seed=long?33792:81155
  const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
  const steps=long?(high?139:107):(high?76:54)
  const fibers=[]
  guides.forEach(([,tone,,thin,sections],j)=>{
    const width=Math.max(...sections.map(p=>Math.hypot(p[3],p[4],p[5])))
    const density=Math.round((long?12000:19100)*width+(thin?30:80))
    for(let i=0;i<density;i++) {
      const random=rnd()
      const loose=random>.971?rnd()**2:0
      const radius=.984+.104*rnd()**2+loose*.147
      const angle=Math.PI*2*(i+rnd())/density
      const colour=Math.min(1,[1.06,.811,1.12,.643][tone]*(.058+.98*rnd()))
      const diameter=(.000091+.000263*rnd()**1.86)*(long?1.38:1)*(thin?.82:1)
      const fuzz=(long?.00113:.00038)*(.176+.824*rnd())+loose*(long?.0071:.0023)
      fibers.push([j,angle,radius,rnd()*.414-.207,rnd()*2-1,rnd()*6.283,diameter,colour,loose,fuzz,rnd()*2-1])
    }
  })
  // Deterministic shuffle distributes each level of detail over the entire hairstyle.
  for(let i=fibers.length-1;i>0;i--){
    const j=Math.floor(rnd()*(i+1))
    ;[fibers[i],fibers[j]]=[fibers[j],fibers[i]]
  }
  const table=frameAtlas(guides,steps)
  const count=Math.floor(fibers.length*(high ? 1 : (long?.32:.49)))
  const attributes=[]
  for(const [name,i,size] of [['follicle',0,4],['variation',4,4],['slip',8,3]]){
    const array=new Float32Array(size*count)
    for(let j=0;j<count;j++)
      for(let k=0;k<size;k++)array[j*size+k]=fibers[j][i+k]
    attributes.push({name,array,size})
  }
  return {table,paths:strandPaths(table,fibers,count,long),attributes,count}
}
