// Match the one-integer MT19937 seed and 53-bit draws used by the Blender
// scene scripts. A single seed replaces a long table of independent offsets.
export function random(seed,start) {
  const state=new Uint32Array(624)
  state[0]=19650218
  const mix=(x,k)=>Math.imul(x^(x>>>30),k)
  for(let i=1;i<624;i++)state[i]=mix(state[i-1],1812433253)+i
  let i=1
  for(let j=0;j<1247;j++) {
    const first=j<624
    state[i]=(state[i]^mix(state[i-1],first?1664525:1566083941))+(first?seed:-i)
    if(++i===624) {state[0]=state[623];i=1}
  }
  state[0]=0x80000000
  i=624
  if(start){state.set(start.state);i=start.i}
  function word() {
    if(i===624) {
      for(i=0;i<624;i++) {
        const bits=(state[i]&0x80000000)|(state[(i+1)%624]&0x7fffffff)
        state[i]=state[(i+397)%624]^(bits>>>1)^(bits&1?0x9908b0df:0)
      }
      i=0
    }
    let x=state[i++]
    x^=x>>>11
    x^=(x<<7)&0x9d2c5680
    x^=(x<<15)&0xefc60000
    return (x^(x>>>18))>>>0
  }
  function next(){return ((word()>>>5)*67108864+(word()>>>6))/9007199254740992}
  next.choice=count=>{
    const shift=Math.clz32(count)
    let j
    do {j=word()>>>shift} while(j>=count)
    return j
  }
  next.copy=()=>random(seed,{state,i})
  return next
}
