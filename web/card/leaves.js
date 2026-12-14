import { random } from './random.js'
import { signed } from './surfaces.js'
import { patches } from './patches.js'
import { planes } from './streams.js'

// Frame of a plane-tree spray in Y-up coordinates. The sequence, handedness
// and blade lengths mirror grove.spray in source/vegetation.py.
export function spray(a,b,c,x,y,z,count,detail,rng,leaf) {
  const len=Math.sqrt(x*x+y*y+z*z)
  const u=x/len,v=y/len,w=z/len
  const flat=Math.sqrt(u*u+w*w)
  const sx=w/flat,sz=-u/flat
  const vx=v*sz,vy=flat,vz=-v*sx
  for(let i=0;i<count;i++) {
    const angle=.43*i+.72*rng()-.36
    const f=(i+.75)/count,out=.35+.46*f
    const side=(i%2?.84:-.84)
    const h=Math.cos(angle)*side,m=Math.sin(angle)*side
    let dx=u*out+sx*h+vx*m,dy=v*out+vy*m+.65*rng()-.47,dz=w*out+sz*h+vz*m
    let length=len*(.38+.35*rng())
    if(detail)length=Math.min(.147,length*.777)
    const inv=1/Math.sqrt(dx*dx+dy*dy+dz*dz)
    dx*=inv;dy*=inv;dz*=inv
    let px=(vy+1)*dz-vz*dy,py=vz*dx-vx*dz,pz=vx*dy-(vy+1)*dx
    const r=1/Math.sqrt(px*px+py*py+pz*pz)
    px*=r;py*=r;pz*=r
    rng.choice(4)
    const width=.284+.138*rng()
    leaf(a+f*x,b+f*y,c+f*z,length,width,dx,dy,dz,px,py,pz,dy*pz-dz*py,dz*px-dx*pz,dx*py-dy*px)
  }
}


export function branch(a,b,c,x,y,z,stem,alternate) {
  const len=Math.sqrt(x*x+y*y+z*z)
  const u=x/len,v=y/len,w=z/len
  // Blender's alternative cross axis is Y (negative Z after export).
  let px=0,py=w,pz=-v
  if(alternate){px=-v;py=u;pz=0}
  const inv=1/Math.sqrt(px*px+py*py+pz*pz)
  px*=inv;py*=inv;pz*=inv
  stem(a,b,c,len,1,u,v,w,px,py,pz,v*pz-w*py,w*px-u*pz,u*py-v*px)
}

export function widthBin(w){return Math.floor(32*(w-.284)/.138)}

export function grove({trees,ground,shapes,paints},read,set) {
  const beds=patches(ground,read,set)
  const rng=random(3458)
  const palette=paints.map(span=>read(span))
  for(const tree of trees) {
    const wood=beds[tree.wood],leaf=beds[tree.leaf]
    const commands=new Int32Array(tree.commands[1]/4)
    planes(commands,9,9,1,read(tree.commands))
    const tones=read(tree.tones)
    let color=0,base=0,detail=false
    function place(mesh,first,shape,id,x,y,z,length,width,dx,dy,dz,px,py,pz,nx,ny,nz) {
      const {origin,unit,stride,p,n,c}=mesh
      const {coords,normals}=shapes[shape]
      const count=coords.length/3
      const normal=normals[shape?widthBin(width):0]
      const colors=palette[shape],start=id*count*4
      x-=origin[0];y-=origin[1];z-=origin[2]
      for(let j=0;j<count;j++) {
        let u=coords[3*j]*length,v=coords[3*j+1]*length*width,w=coords[3*j+2]*length*width
        const i=(first+j)*stride
        const a=x+dx*u+px*v+nx*w,b=y+dy*u+py*v+ny*w,d=z+dz*u+pz*v+nz*w
        if(unit===1) {
          p[i]=a;p[i+1]=b;p[i+2]=d
        } else {
          p[i]=signed(a/unit);p[i+1]=signed(b/unit);p[i+2]=signed(d/unit)
        }
        u=normal[3*j];v=normal[3*j+1];w=normal[3*j+2]
        const k=(first+j)*4
        n[k]=Math.round(dx*u+px*v+nx*w);n[k+1]=Math.round(dy*u+py*v+ny*w);n[k+2]=Math.round(dz*u+pz*v+nz*w)
        for(let h=0;h<4;h++)c[k+h]=colors[start+j*4+h]
      }
    }
    function stem(...pose){place(wood,base,0,0,...pose)}
    function blade(...pose){
      place(leaf,base,detail?2:1,tones[color++],...pose)
      base+=detail?23:8
    }
    for(let i=0;i<commands.length;i+=9) {
      const x=commands[i]*1e-5+leaf.origin[0],y=commands[i+1]*1e-5+leaf.origin[1],z=commands[i+2]*1e-5+leaf.origin[2]
      const u=commands[i+3]*1e-5,v=commands[i+4]*1e-5,w=commands[i+5]*1e-5
      base=commands[i+6]
      branch(x,y,z,u,v,w,stem,commands[i+8]&16)
      base=commands[i+7]
      detail=Boolean(commands[i+8]&8)
      spray(x,y,z,u,v,w,commands[i+8]&7,detail,rng,blade)
    }
    if(color!==tones.length)throw Error('枝叶数量与原模型不同')
  }
}
