import {random} from './random.js'

// Replay source/groom.py's solid filaments from the same guide data that
// drives the live wisps. Tight turns were faired in Blender: those offsets
// are still sent explicitly. The predictor only removes redundant bits.
export function fibres(guides,long) {
  const rng=random(60117),list=[]
  for(const [tail,tone,thick,fine,path] of guides) {
    const count=fine?9:tail?38:33
    for(let i=0;i<count;i++) {
      const phi=2*Math.PI*(i+.87*rng())/count
      const length=.898+.105*rng(),phase=6.28*rng(),shift=-.22+.44*rng()
      rng() // The original radius and paint samples are stored separately.
      rng()
      if(Boolean(tail)!==long)continue
      list.push({path,phi,length,phase,shift,thick,long,free:i%9===0,
        scale:(fine?.36:long?1.65:1)*(long?1:.774)})
    }
  }
  return list
}

export function spine(g,j) {
  const {path,phi,length,phase,shift,thick,long,free,scale}=g
  const [x,y,z,u,v,w,r,s,t]=path[j]
  const f=j/(path.length-1)
  const angle=phi+.071*Math.sin(6*f+phase)+shift*f
  const spread=Math.max(0,Math.sin(Math.PI*f/length))**.736
  const drift=(free?.00242:.00037)*scale*spread
  const k=Math.cos(angle)
  const blade=1-(long?.29:.132)*k*k
  const ridge=1+.014*Math.cos(6*angle+.9*f)+.007*Math.sin(10*angle+2*f)-.003*Math.sin(16*angle)
  const rise=thick*Math.sin(angle)*blade*ridge+.044*(1-k*k)
  const flutter=(free?.00137:.000149)*scale*spread*Math.cos(8.16*f+phase)
  const l=Math.sqrt(u*u+v*v+w*w)
  const distance=.985+.016*Math.sin(11*f+phase)+.039*spread+drift/l
  const a=k*distance,b=rise*distance+flutter/l
  return [Math.round((x+u*a+r*b)*1e5),Math.round((y+v*a+s*b)*1e5),Math.round((z+w*a+t*b)*1e5)]
}
