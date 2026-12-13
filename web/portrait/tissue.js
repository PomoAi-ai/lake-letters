// All dimensions are in the original portrait drawing. X points out of the
// face, Y runs between the eyes and V runs down. The same functions drive
// the socket margin, the lid meshes and the eyelashes on the moving head.
import {relief} from './plaster.js'
export const sphere={x:1466.6,y:87,z:451.9,radius:85}
export const anatomy=/* glsl */ String.raw`
uniform float anatomyOn;
uniform float tailored;
uniform float lidPose;
uniform float openSmile;
uniform vec2 lookPoint;
#if defined(LASH_TOP)||defined(LASH_BOTTOM)||defined(LID_FOLD)
  attribute vec2 clearance;
  #ifdef SILK_LASH
    attribute vec3 openRoot,closedRoot;
  #endif
#endif

float bell(float x) { return exp(-x*x); }
float orbitRadius(float h, float v) {
  float w=(h-109.6)/73.;
  float r=v-471.2-4.1*w;
  return length(vec2(w,r/(r<0.?73.:60.)));
}
// The iris rotates in a tangent frame of the sphere. Keep a rigid
// mounting frame and let only the skin and lids change shape.
const vec3 axisOrigin=vec3(${sphere.x.toFixed(3)},${sphere.y.toFixed(3)},${sphere.z.toFixed(3)});
#define centerOfEye (axisOrigin+tailored*vec3(1.94,0.,6.12))
const float globeRadius=${sphere.radius.toFixed(3)};
float scleraFront(float h,float v) {
  vec2 q=vec2(h,v)-centerOfEye.yz;
  return centerOfEye.x+sqrt(max(0.,globeRadius*globeRadius-dot(q,q)));
}
float seatWeight(vec3 a){
  #if defined(GLOBE) || defined(HONEY_LENS)
    return 1.;
  #else
    float h=abs(a.y);
    return anatomyOn*(1.-smoothstep(.812,1.53,orbitRadius(h,a.z)))*smoothstep(12.,50.,h)*smoothstep(1340.,1450.,a.x);
  #endif
}
vec3 margin(float w) {
  float k=max(0.,1.-w*w);
  float base=471.2+4.1*w;
  float meeting=base+18.1*pow(k,.842);
  float top=mix(base-44.1*pow(k,.884)*(1.+.169*w),meeting,lidPose);
  float lower=mix(base+26.18*pow(k,.57)-1.1*w*k,meeting,lidPose);
  return vec3(top,lower,k);
}
${relief}
float envelope(float h,float v) {
  if(tailored>.5)return orbit(h,v);
  float d=h-109.6, e=v-462.;
  float r=orbitRadius(h,v);
  float outer=1552.5-.559*d-.00536*d*d+.022*e-.00386*e*e;
  outer+=20.1*smoothstep(23.,95.,-e)+55.6*smoothstep(26.,88.,e);
  outer+=29.2*smoothstep(3.,68.,-d)*smoothstep(13.,68.,e);
  float temple=smoothstep(34.,79.,d);
  outer+=17.8*temple*(1.-smoothstep(37.,89.,abs(e+12.)));
  outer+=7.3*temple*bell((e+52.)/32.);
  outer+=4.85*bell((d-37.)/40.)*bell((e-43.)/19.);
  outer+=10.6*bell((d-55.)/19.)*bell((e+2.)/44.);
  outer-=3.5*bell((d-28.)/17.)*bell((e+15.)/24.);
  // Wrap the tarsal plate and the softer lower roll over a stationary globe.
  // The fold follows the eyelid, so the blink has thickness in profile.
  float w=clamp(d/54.3,-1.,1.);
  vec3 edge=margin(w);
  float up=edge.x-v, low=v-edge.y;
  float fan=smoothstep(.02,.53,edge.z)*(1.-smoothstep(.76,.975,r));
  float pad=2.19*bell((up-4.3)/6.45)-1.8*bell((up-16.6-6.*lidPose)/5.1);
  pad+=1.32*bell((low-2.9)/5.55)-.43*bell((low-11.7)/5.91);
  // The tarsal plate always clears the convex lens, including while the
  // double fold travels across the iris during a half blink.
  float cushion=length(max(abs(vec2(h-107.,v-468.))-vec2(7.,4.),vec2(0.)));
  vec2 loc=vec2(h,v)-centerOfEye.yz;
  float radialSquared=dot(loc,loc);
  // Continue the globe tangent into the bone. Following the hidden
  // hemisphere would make a deep groove at the outer corner.
  float apex=sqrt(globeRadius*globeRadius-min(radialSquared,58.*58.));
  float support=centerOfEye.x+apex-.5*max(0.,radialSquared-58.*58.)/apex;
  float height=1.25+4.62*bell(cushion/25.);
  float safe=support+height;
  float skin=outer+fan*pad;
  float rim=.5*(skin+safe+sqrt((skin-safe)*(skin-safe)+4.));
  // Use the actual moving aperture, so both folds land on the cornea.
  float away=length(vec2(max(0.,abs(d)-54.3),max(0.,max(up,low))));
  float scleral=sqrt(globeRadius*globeRadius-min(radialSquared,77.*77.));
  float natural=centerOfEye.x+scleral-.5*max(0.,radialSquared-77.*77.)/scleral;
  float edgeFit=natural+height+1.02+fan*(1.31*bell((up-4.)/5.62)+.61*bell((low-2.)/3.9));
  float mixSkin=smoothstep(.0,20.+8.*smoothstep(2.,51.,-d),away);
  float seat=mix(.78,.39,smoothstep(29.,54.,d));
  seat-=.103*smoothstep(32.,54.,-d);
  return mix(rim,edgeFit,seat*(1.-mixSkin));
}
float orbitCoverage(vec3 a) {
  float h=abs(a.y), r=orbitRadius(h,a.z);
  return (1.-smoothstep(1.01,1.72,r))*smoothstep(4.,34.,h)*smoothstep(1360.,1443.,a.x);
}

// A rounded longitudinal contour through the lower lip and chin. The closed
// profile keeps the lip roll next to the seam as the jaw rises. No displaced
// lower-lip crest is left behind in the middle of the chin.
float profileSpline(vec4 p,float t) {
  float s=1.-t;
  return dot(p,vec4(s*s*s,4.-3.*t*t*(2.-t),4.-3.*s*s*(2.-s),t*t*t))/6.;
}
float labialProfile(float v){
  float x=clamp((v-560.)*.05,0.,7.99999);
  int i=int(floor(x));
  // Control points every 20 portrait units, starting at row 540.
  const float rest[11]=float[11](1655.,1647.3,1643.6,1636.,1629.7,1623.6,1615.2,1607.4,1603.,1597.1,1582.);
  const float open[11]=float[11](1655.,1647.3,1644.9,1638.4,1620.,1618.2,1616.,1608.8,1602.,1599.,1590.);
  vec4 p=vec4(rest[i],rest[i+1],rest[i+2],rest[i+3]);
  vec4 q=vec4(open[i],open[i+1],open[i+2],open[i+3]);
  float lip=1.37*bell((v-586.)/10.6)+.72*bell((v-618.)/11.0)-3.24*bell((v-606.)/8.7);
  return profileSpline(mix(p,q,openSmile),fract(x))+lip*(1.-openSmile);
}
float lipsAndChin(vec3 a, float gapToSkin) {
  float h=abs(a.y), v=a.z;
  float closed=1.-openSmile;
  float limit=v+12.5*closed*smoothstep(609.,680.,v);
  if(v<534.||a.x<1410.)return a.x;
  // Remove the static smile crease on the original cheek before drawing
  // the new mouth. Otherwise the groove stays behind after the jaw lifts.
  float cushion=34.4*bell((h-66.)/61.)*bell((limit-605.)/38.);
  float base=a.x+cushion*smoothstep(3.,68.,h)*smoothstep(1390.,1524.,a.x)*smoothstep(534.,578.,v);
  float taper=1.-smoothstep(34.,116.-48.*smoothstep(622.,694.,limit),h);
  float fade=smoothstep(540.,582.,v)*(1.-smoothstep(669.,707.,limit));
  float mask=fade*taper*smoothstep(1410.,1524.,a.x);
  if(mask<=0.)return base;
  float chin=max(0.,limit-603.);
  float cheek=1604.7-.065*(limit-546.)-.00133*chin*chin;
  float slope=.00158+.00185*smoothstep(591.,672.,limit);
  float crest=labialProfile(v);
  float muzzle=cheek-slope*h*h+(crest-cheek)*bell(h/51.);
  muzzle-=2.2*bell((h-55.)/23.)*bell((v-602.)/14.);
  float w=clamp(h/mix(56.79,53.56,openSmile),0.,1.);
  float k=1.-w*w;
  float top=599.07-a.y*.00955+2.61*w*w+mix(10.1*k,-9.17*pow(k,.825),openSmile)-mix(2.85,2.46,openSmile)*pow(w,6.);
  float bottom=top+mix(.43+.69*k,.73+25.13*k+24.66*pow(k,.719),openSmile);
  muzzle+=k*(.94*bell((v-top+4.3)/5.4)+1.06*bell((v-bottom-4.4)/6.4));
  muzzle-=k*.68*bell((v-top)/3.65);
  return mix(base,muzzle,mask)+gapToSkin;
}

#if defined(LASH_TOP) || defined(LASH_BOTTOM) || defined(LID_FOLD)
float lashHeight(){
  float h=mix(clearance.x,clearance.y,lidPose);
  #ifdef INK_EDGE
    return .64+.11*h;
  #elif defined(LASH_TOP)
    return .5+.85*max(.48,h-(4.75-1.65*lidPose));
  #else
    return .28+.58*max(.58,h-3.75);
  #endif
}
#endif

vec3 eyeOrLip(vec3 a, vec2 lattice) {
  if(anatomyOn<.5)return a;
  float h=abs(a.y), side=sign(a.y), v=a.z;
  #if defined(GLOBE)
    return a+centerOfEye-axisOrigin;
  #elif defined(HONEY_LENS)
    vec3 origin=centerOfEye*vec3(1.,side,1.);
    vec2 target=vec2(side*106.7-.44,461.3)+lookPoint*vec2(31.16,34.17)-origin.yz;
    float r2=globeRadius*globeRadius;
    vec3 axis=vec3(sqrt(r2-dot(target,target)),target)/globeRadius;
    vec3 horizontal=normalize(vec3(-axis.y,axis.x,0.));
    vec3 vertical=cross(axis,horizontal);
    vec2 plane=lattice*vec2(33.52,35.34);
    vec3 shell=axis*sqrt(r2-dot(plane,plane))+horizontal*plane.x+vertical*plane.y;
    float r=length(lattice);
    float rise=.24+4.08*pow(max(0.,1.-r*r),1.71);
    rise-=.83*(1.-smoothstep(.198,.302,r));
    rise+=.28*bell((r-.827)/.103);
    return origin+shell*(1.+rise/globeRadius);
  #elif defined(LID_VOLUME)
    float w=cos(lattice.x), z=sin(lattice.x);
    float t=lattice.y;
    vec3 edge=margin(w);
    float opening=z<0.?edge.x:edge.y;
    float ring=471.2+4.1*w+z*(z<0.?73.:60.);
    // The first loops turn inwards and land below the tear film. The
    // remaining loops run over the globe and join the fixed orbital rim.
    float outward=max(0.,(t-.125)/.875);
    float roll=.016*(1.-smoothstep(0.,.083,t))+.012*smoothstep(.075,.168,t);
    float rr=outward+roll*(1.-outward)*(1.-lidPose);
    h=109.6+w*mix(54.3,73.,rr);
    v=mix(opening,ring,rr)-sign(z)*edge.z*.33*smoothstep(.92,1.,lidPose)*(1.-outward);
    float bulge=envelope(h,v)-.94*smoothstep(.81,1.,rr);
    // Roll the lid into the canthus instead of exposing a square end wall.
    float ends=smoothstep(.79,1.,abs(w))*(1.-smoothstep(.07,.38,rr));
    bulge=mix(bulge,scleraFront(h,v)+2.94,ends*.15);
    float wet=scleraFront(h,v)-.83;
    a=vec3(mix(wet,bulge,smoothstep(0.,.138,t)),side*h,v);
    return a;
  #elif defined(SILK_FACE)
    if(tailored>.5)return classicHead();
    if(v>321. && v<575. && h<223. && a.x>1360.) {
      a.x=mix(a.x,envelope(h,v),orbitCoverage(a));
      // A continuous nasal side wall supports the inner corner through
      // the 60–75° turn without moving the point of the nose in profile.
      float root=1591.1-.00461*h*h+.0042*(v-453.)*(v-453.);
      float c=smoothstep(1.,15.,h)*(1.-smoothstep(21.,39.,h));
      c*=smoothstep(386.,429.,v)*(1.-smoothstep(469.,516.,v))*smoothstep(1494.,1547.,a.x);
      a.x=mix(a.x,root,c);
    }
    a.x=lipsAndChin(a,0.);
  #elif defined(LASH_TOP) || defined(LASH_BOTTOM) || defined(LID_FOLD) || defined(PORTRAIT_BROW)
    #ifdef PORTRAIT_BROW
      if(tailored>.5)return vec3(depthAt(h,v)+.57,a.y,v);
      float lift=5.9;
    #else
      float lift=lashHeight();
    #endif
    float bed=envelope(h,v);
    #ifdef SILK_LASH
    if(openRoot.x>0.){
      vec3 root=mix(openRoot,closedRoot,lidPose);
      float start=abs(root.y);
      float slope=.12-.63*smoothstep(64.,165.,start);
      float reach=a.x-root.x+slope*(h-start)+.12*(v-root.z);
      float lash=envelope(start,root.z)+1.57+reach;
      a.x=max(bed+.39,lash);
      return a;
    }
    #endif
    a.x=mix(a.x,bed+lift,max(tailored,orbitCoverage(a)));
    #if defined(LASH_TOP) && !defined(INK_EDGE)
      // The brush tips leave the lid on its tangent. Projecting them
      // back to the temple would slice their outline as the face turns.
      float root=envelope(154.,v);
      float stem=root-.68*(h-154.)+lift-14.3*smoothstep(179.,201.,h);
      a.y+=side*4.8*smoothstep(162.,203.,h);
      float guard=envelope(abs(a.y),v)+.85;
      a.x=mix(a.x,max(stem,guard),smoothstep(155.,182.,h));
    #endif
  #elif defined(MOUTH)
    a.x=tailored>.5?mouthAt(h,a.y,v)+.218:lipsAndChin(a,.196);
  #elif defined(LIP_INK)
    a.x=tailored>.5?mouthAt(h,a.y,v)+.416:lipsAndChin(a,.384);
  #elif defined(NOSE_LINE)
    if(tailored>.5)a.x=depthAt(h,v)+.39;
  #endif
  return a;
}
`
