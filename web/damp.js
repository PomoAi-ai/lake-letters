import { MathUtils } from 'three'
import { lapSeconds } from './tempo.js'

// Sample exposure at the riders, never at the camera. Accumulate rain
// under the cloud, then evaporate the remaining water in moving air.
// A short lookup by lap time also works when scrubbing or looping.
export function showerTrack(route,center,bank) {
  const speed=route.length/lapSeconds
  const first=center-Math.ceil(1.4*bank.z/speed)
  const samples=new Float32Array(Math.ceil((center-first+bank.z/speed+21)*4)+1)
  let wet=0
  for(let i=0;i<samples.length;i++) {
    const {position:p}=route.at(speed*(first+i*.25))
    const d=Math.hypot(p.x-bank.x,p.z-bank.y)
    const rain=1-MathUtils.smoothstep(d/bank.z,.42,1)
    wet+=(1-wet)*.072*rain-.015*(1-rain)**2
    samples[i]=wet=Math.max(0,wet)
  }
  return seconds=>{
    const x=4*(seconds-first)
    if(x<0 || x>=samples.length-1)return 0
    const i=Math.floor(x)
    return MathUtils.lerp(samples[i],samples[i+1],x-i)
  }
}

// The blotches follow the rider, so the sun dries individual folds rather
// than fading a blue filter over the image. No change to skin or eye inks.
export const wetFabric=/* glsl */ `
uniform float moisture;
vec3 raincoat(vec3 dye) {
  bool silk = style==2 || style==24 || style==35;
  bool cotton = style==30 || style==27 || style==13;
  bool fabric = cotton || style==14 || style==21 || style==28 || style==31 || style==32;
  if(moisture<.001 || !(silk || fabric))return dye;
  vec3 pos=(riderInverse*vec4(P,1.)).xyz;
  vec3 n=normalize(N);
  vec3 eye=normalize(cameraPosition-P);
  n*=dot(eye,n)<0.?-1.:1.;
  vec3 local=mat3(riderInverse)*n;
  float sky=clamp(local.y*.5+.5,0.,1.);
  vec2 uv=pos.xy+pos.z*vec2(.634,-.48);
  float windward=clamp(dot(local,normalize(vec3(.504,.86,-.12))),0.,1.);
  float patches=.64*noise2(uv*14.)+.23*noise2(uv*39.)+.13*noise2(uv*113.);
  float wick=.17*windward+.14*sky+.64*patches;
  float wet=smoothstep(.82,1.16,moisture+wick*.77)*smoothstep(.01,.33,moisture);
  float edge=1.-smoothstep(.13,.6,dot(n,eye));
  vec3 spec=reflect(-eye,n);
  float sheen=pow(max(0.,dot(n,normalize(eye+riderLight+vec3(0.,.38,0.)))),24.);
  float band=smoothstep(.44,.6,spec.y)*(1.-smoothstep(.63,.85,spec.y));
  vec3 tint=silk ? vec3(.673,.613,.74) : (cotton?vec3(.63,.748,.861):vec3(.613,.584,.73));
  dye*=mix(vec3(1.),tint,wet*(.76+.24*patches));
  dye+=wet*(.56*sheen+.125*edge+.171*band)*vec3(.667,.827,1.);
  // Short beads catch the sky and run off in staggered groups. Suppress
  // subpixel sparkles in the distance. Residual drops slow after the rain.
  vec2 grid=uv*vec2(53.,28.);
  float span=max(.018,length(fwidth(grid))*.43);
  float column=floor(grid.x);
  float pace=.84+.67*dice(vec2(column,4.81));
  float lap=mod(time,${lapSeconds.toFixed(1)});
  float tail=max(0.,lap-166.);
  float flow=lap-.84*(tail-4.*(1.-exp(-tail*.25)));
  grid.y+=flow*pace+dice(vec2(column,16.09));
  vec2 cell=floor(grid);
  float r=dice(cell);
  vec2 q=fract(grid)-vec2(.23+.54*r,.27+.45*dice(cell+6.81));
  q.y*=1.16-.5*air.y;
  float radius=.056+.092*dice(cell+3.73);
  float drop=1.-smoothstep(radius-span,radius+span,length(q));
  float sparkle=1.-smoothstep(.0,radius*.73+span,length(q-vec2(-.032,.043)));
  float catchLight=.3+.7*smoothstep(.31,.73,sky+.3*windward);
  float detail=catchLight*smoothstep(.01,.65,wet)*smoothstep(.31,.61,r)*(1.-smoothstep(.14,.56,span));
  dye*=1.-.21*detail*drop;
  return dye+vec3(.746,.909,1.)*detail*(.16*drop+1.02*sparkle)*(.39+.61*sky);
}
`
