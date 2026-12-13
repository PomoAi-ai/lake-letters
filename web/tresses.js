import { DataTexture, NearestFilter, RGBAIntegerFormat, UnsignedShortType } from 'three'

// Keep the texture within the scene's 4096-pixel shadow-map budget.
export const strandsPerRow=16

// Fair only the turns that fold on the inside of a curl. A pass moves
// neighbours together so it cannot just transfer the crease one step back.
function soften(points,work,mask,angleLimit) {
  const end=points.length-3
  for(let pass=0;pass<4096;pass++){
    let clean=true
    for(let j=3;j<end;j+=3) {
      const x=points[j]-points[j-3],y=points[j+1]-points[j-2],z=points[j+2]-points[j-1]
      const a=points[j+3]-points[j],b=points[j+4]-points[j+1],c=points[j+5]-points[j+2]
      const p=x*x+y*y+z*z,q=a*a+b*b+c*c
      const limit=1-Math.min(angleLimit,.5*Math.min(p,q)/(.00046**2))
      if(a*x+b*y+c*z>=limit*Math.sqrt(p*q))continue
      mask[j-3]=mask[j]=mask[j+3]=1
      clean=false
    }
    if(clean)return
    work.set(points)
    for(let j=3;j<end;j+=3)if(mask[j]){
      mask[j]=0
      for(let k=j;k<j+3;k++)points[k]+=.32*(work[k-3]+work[k+3]-2*work[k])
    }
  }
  throw Error('发丝曲线未能平滑')
}

// Build the rest paths once. The texture holds 3D offsets from the guide
// at 4 micrometre resolution, plus the fraction of arc length. All wind,
// orientation, coverage and lighting are still evaluated per frame.
export function strandPaths(guides,fibres,count,long) {
  const {width,data}=guides.image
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
  const texture=new DataTexture(packed,width*strandsPerRow,height,RGBAIntegerFormat,UnsignedShortType)
  texture.magFilter=texture.minFilter=NearestFilter
  texture.needsUpdate=true
  return texture
}
