export const relief=/* glsl */`
uniform sampler2D supportAtlas;
#ifdef SILK_FACE
  attribute vec3 oval;
#endif
// Bilinear fetch in portrait space. This also works without floating point
// texture filtering extensions on phones.
float depthAt(float h,float v){
  vec2 st=clamp(vec2(h,v-300.)*2.,vec2(0.),vec2(459.999,799.999));
  ivec2 p=ivec2(floor(st));
  vec2 f=fract(st);
  float a=texelFetch(supportAtlas,p,0).x;
  float b=texelFetchOffset(supportAtlas,p,0,ivec2(1,0)).x;
  float c=texelFetchOffset(supportAtlas,p,0,ivec2(0,1)).x;
  float d=texelFetchOffset(supportAtlas,p,0,ivec2(1,1)).x;
  return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);
}

float orbit(float h,float v){
  float x=depthAt(h,v);
  vec2 local=vec2(h,v)-centerOfEye.yz;
  float r2=dot(local,local);
  float cap=sqrt(globeRadius*globeRadius-min(r2,68.*68.));
  float tangent=centerOfEye.x+cap-.5*max(r2-68.*68.,0.)/cap;
  float optical=length(vec2(h-108.,v-465.));
  float thickness=1.63+4.29*bell(optical/29.);
  float safety=tangent+thickness;
  float plate=.5*(x+safety+sqrt((x-safety)*(x-safety)+8.));
  float d=h-109.6;
  float w=clamp(d/54.3,-1.,1.);
  vec3 e=margin(w);
  float a=e.x-v, b=v-e.y;
  float radial=length(vec2(d/55.7,(v-463.6-4.1*d/54.3)/36.9));
  float reach=max(0.,radial-.93);
  // Carry the curvature from the corneal dome onto both lids, then
  // let it fall away into the cheek. The fold travels with the blink.
  float influence=bell(reach*1.89);
  float fan=smoothstep(.0,.57,e.z);
  float roll=fan*(1.86*bell((a-4.1)/6.7)-.98*bell((a-15.7-4.*lidPose)/6.2)
                +1.17*bell((b-3.7)/6.6)-.24*bell((b-13.)/7.6));
  float reachWeight=mix(.75,.685,revised)-mix(.57,.503,revised)*smoothstep(18.,55.,d);
  float flesh=mix(plate,safety+.92,reachWeight*influence);
  return flesh+roll*influence;
}
float expressionAt(float h,float y,float v){
  float w=clamp(h/mix(56.79,53.56,openSmile),0.,1.);
  float k=1.-w*w;
  float seam=599.07-y*.00955+2.61*w*w+mix(10.1*k,-9.17*pow(k,.825),openSmile)-mix(2.85,2.46,openSmile)*pow(w,6.);
  float lower=seam+mix(.43+.69*k,.73+25.13*k+24.66*pow(k,.719),openSmile);
  float height=1.14*bell((v-seam+5.6)/5.3)+.94*bell((v-lower-4.6)/6.7)-.83*bell((v-seam)/3.21);
  float hollow=2.3*bell((h-55.)/19.)*bell((v-602.)/13.);
  float rise=1.-openSmile;
  float centre=rise*(-1.61*bell((v-606.)/8.6)+1.21*bell((v-588.)/12.1))+
             openSmile*(-6.54*bell((v-623.)/19.)+1.85*bell((v-590.)/10.));
  return height*k+centre*bell(h/44.)-hollow;
}
float posture(float v){
  if(revised<.5)return smoothstep(606.,686.,v)*(1.-openSmile);
  float t=clamp((v-580.)/139.,0.,1.);
  return t*t*t*(10.+t*(-15.+6.*t))*(1.-openSmile);
}
float mouthAt(float h,float y,float v){
  float row=v;
  for(int j=0;j<5;j++)row=v+12.5*posture(row);
  return depthAt(h,row)+3.23*posture(row)+expressionAt(h,y,v);
}
#ifdef SILK_FACE
vec3 classicHead(){
  vec3 p=oval;
  float h=abs(p.y),v=p.z;
  if(v>314. && v<595. && p.x>1378. && h<213.){
    float r=orbitRadius(h,v);
    float mask=(1.-smoothstep(1.045,1.378,r))*smoothstep(1378.,1431.,p.x);
    p.x=mix(p.x,orbit(h,v),mask);
  }
  float lift=posture(v)*smoothstep(4.,168.,p.x-1357.);
  p.x+=3.23*lift;
  p.z-=12.5*lift;
  if(p.z>540.&&p.x>1480.)p.x+=expressionAt(h,p.y,p.z);
  return p;
}
#endif
`
