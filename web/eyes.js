import { cheekForm } from './cheek.js'
import { weatherTint } from './weather.js'
import {lagoon,mochi} from './indigo.js'
import { lapRate } from './tempo.js'
import {DoubleSide, ShaderMaterial} from 'three'

// Match the portrait drawing in its own coordinate system, regardless of
// the yaw of the bicycle. The dome and lids actually deform in space.
const vertex=/* glsl */ `
  #ifdef MALAR
    attribute vec4 malar;
  #endif
  uniform mat4 head;
  varying vec3 p,pigment;
  varying float profile;
  void main(){
    vec3 q=(head*vec4(position,1.)).xyz;
    #ifdef TIDE
      q/=.000684;
      p=vec3(q.x,q.y,375.-q.z);
    #else
      q/=.000526;
      p=vec3(1357.+q.x,q.y,455.-q.z);
    #endif
    vec3 world=(modelMatrix*vec4(position,1.)).xyz;
    // The iris narrows in profile. All parts of the face share the same
    // local frame so a blink or smile follows the cheek through a turn.
    vec3 lateral=normalize(mat3(modelMatrix)*vec3(head[0].y,head[1].y,head[2].y));
    vec3 eye=isOrthographic?vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):normalize(cameraPosition-world);
    profile=smoothstep(.63,.994,abs(dot(lateral,eye)));
    #ifndef TIDE
      // Blend the three-quarter sculpt on the head's forward axis. Keep the
      // frontal and profile shapes, jaw motion and gaze independent of the lens.
      vec3 forward=normalize(mat3(modelMatrix)*vec3(head[0].x,head[1].x,head[2].x));
      vec3 axis=vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]);
      float angle=abs(dot(lateral,axis));
      float facing=dot(forward,axis);
      float weight=smoothstep(.085,.52,angle)*smoothstep(.355,.718,facing);
      float u=abs(p.y), v=p.z;
      float socket=(u-70.)*.482*smoothstep(21.,62.,u)*(1.-smoothstep(152.,205.,u));
      socket*=smoothstep(326.,422.,v)*(1.-smoothstep(486.,555.,v));
      float bridge=-31.*smoothstep(.485,.745,facing)*(1.-smoothstep(6.,118.,u))*smoothstep(462.,532.,v)*(1.-smoothstep(564.,643.,v));
      float smile=35.*smoothstep(6.,81.,u)*(1.-smoothstep(83.,161.,u));
      smile*=smoothstep(553.,593.,v)*(1.-smoothstep(610.,667.,v));
      float chin=-12.*smoothstep(609.,732.,v)*(1.-smoothstep(20.,132.,u));
      float cheek=smoothstep(85.,160.,u)*smoothstep(468.,544.,v)
                 *(-9.8+15.2*smoothstep(545.,607.,v))*(1.-smoothstep(622.,680.,v));
      float offset=weight*smoothstep(1380.,1465.,p.x)*(socket+bridge+smile+chin+cheek);
      #ifdef MALAR
        // Only the outer cheek and jaw flow into the new sculpt. Protect
        // the lower lash line, nose, lip corners and the original profile.
        float jaw=smoothstep(617.,678.,v);
        float cheekStart=mix(508.,453.,smoothstep(144.,179.,u));
        float blend=smoothstep(cheekStart,cheekStart+49.,v)
          *mix(smoothstep(57.,100.,u),1.,jaw)
          *mix(smoothstep(0.,1.,malar.w),1.,smoothstep(650.,705.,v));
        float turn=smoothstep(.085,.495,angle)*smoothstep(.355,.622,facing);
        offset=mix(offset,turn*malar.x,blend);
        vec3 crown=cross(forward,lateral);
        world+=(lateral*malar.y+crown*malar.z)*(blend*turn*.000526*.774);
      #endif
      world+=forward*(offset*.000526*.774);
    #endif
    pigment=color.rgb;
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  }
`
const common=/* glsl */ `
  varying vec3 p,pigment;
  varying float profile;
  uniform vec3 air;
  ${weatherTint}
  uniform float shut;
  float sq(float x){return x*x;}
  float spot(vec2 s,vec2 c,vec2 r) {
    vec2 q=(s-c)/r;
    return exp(-dot(q,q));
  }
  float line(float d,float w) {
    float width=max(.001,fwidth(d)*.56);
    return 1.-smoothstep(w-width,w+width,d);
  }
  float dotAt(vec2 uv,vec2 a,vec2 r) {return line(length((uv-a)/r),1.);}
`

export function illuminatedEyes(inverseHead,gaze,tide,air) {
  return new ShaderMaterial({
    name:tide?'Lagoon · sapphire':'Mikan · honey',defines:tide?{TIDE:1}:{},vertexColors:true,side:DoubleSide,
    uniforms:{air,head:{value:inverseHead},gaze:{value:gaze},shut:{value:0},seconds:{value:0}},
    vertexShader:vertex,fragmentShader:common+/* glsl */`
      uniform vec2 gaze;
      uniform float seconds;
      float star(vec2 p,vec2 c,float r) {
        vec2 q=sqrt(abs((p-c)/r));
        return line(q.x+q.y,1.);
      }
      void main() {
        float s=sign(p.y),h=abs(p.y);
        #ifdef TIDE
  ${lagoon}
        #else
        float w=clamp((h-109.6)/54.3,-1.,1.);
        float k=max(0.,1.-w*w);
        float base=471.2+4.1*w;
        float meeting=base+18.1*pow(k,.842);
        float top=mix(base-44.1*pow(k,.884)*(1.+.169*w),meeting,shut);
        float bottom=mix(base+26.18*pow(k,.57)-1.1*w*k,meeting,shut);
        float row=clamp((p.z-top)/max(.001,bottom-top),0.,1.);
        vec3 paper=mix(vec3(1.,.95,.888),vec3(.98,.666,.546),.84*pow(abs(w),4.));
        paper=mix(paper,vec3(.563,.375,.391),1.-smoothstep(.128,.233,row-.062*w));
        paper*=1.-.147*pow(1.-row,1.74);
        paper=mix(paper,vec3(1.,.767,.649),.38*smoothstep(.72,.989,row));
        float center=mix(106.7*s-.44,100.65*s-6.44,profile);
        vec2 q=vec2((p.y-center)/31.16,(p.z-465.7)/34.17)-gaze;
        q.x=(q.x-(.209-.146*s)*profile)*(1.+.188*profile);
        float d=length(q);
        float t=atan(q.y,q.x);
        float layer=q.y+.041*cos(9.*t+2.4*d);
        vec3 c=mix(vec3(.049,.011,.006),vec3(.231,.038,.012),smoothstep(-.76,-.24,q.y));
        c=mix(c,vec3(.628,.089,.002),smoothstep(-.079,.037,layer));
        c=mix(c,vec3(1.078,.292,.005),smoothstep(.082,.589,q.y));
        float rays=sin(29.*t+1.8*d+2.18*sin(12.*t))+.732*cos(48.*t-3.4*d)+.46*sin(67.*t+2.*d);
        float rayMask=(1.-smoothstep(.078,.216,fwidth(t)))*smoothstep(.23,.669,d);
        float shards=rayMask*(.121*rays+.042*sign(rays));
        c*=1.+shards;
        float gem=length((q-vec2(-.012,.525))*vec2(.92,1.36));
        c=mix(c,vec3(1.122,.516,.003),(.91+.081*shards)*line(gem+.036*rays*rayMask,.494));
        c+=vec3(.532,.33,.022)*spot(q,vec2(.004,.584),vec2(.398,.242));
        c=mix(c,vec3(1.27,.578,.013),.377*line(abs(d-.568-.051*rays*rayMask),.055));
        for(int j=0;j<12;j++){
          float a=float(j)*.375-.537;
          vec2 r=vec2(cos(a),sin(a));
          float h=.649+.084*cos(57.62*float(j));
          vec2 u=mat2(r.x,-r.y,r.y,r.x)*q;
          float b=abs((u.x-h)/.157)+abs(u.y)/.089;
          c=mix(c,vec3(1.1,.482,.024),.433*line(b,1.));
        }
        float roll=smoothstep(.817,.983,d);
        c=mix(c,mix(vec3(.049,.007,.003),vec3(.379,.056,.005),smoothstep(-.312,.598,q.y)),roll);
        float pupil=length((q-vec2(.007,.012))*vec2(1.092,.941));
        c=mix(c,vec3(.906,.203,.009),line(pupil,.291));
        c=mix(c,mix(vec3(.037,.006,.002),vec3(.41,.065,.001),smoothstep(-.041,.316,q.y)),line(pupil,.272));
        c=mix(c,vec3(1.,.792,.47),dotAt(q,vec2(-.034,-.042),vec2(.026,.041)));
        c*=1.-(1.-smoothstep(.049,.261,row))*vec3(.451,.519,.563);
        // Sun at the lower iris, the pale sky above it, and two tiny
        // converging glints move at different speeds over the corneal dome.
        vec2 g=q+.432*gaze+vec2(.026*sin(seconds*${lapRate(2.87).toFixed(9)}),.017*cos(seconds*${lapRate(2.09).toFixed(9)}));
        float fleck=dotAt(g,vec2(.734,.34),vec2(.13,.052))
                   +.8*dotAt(g,vec2(-.713,.341),vec2(.125,.037))
                   +.562*dotAt(g,vec2(.589,-.225),vec2(.134,.065));
        float arc=.493*line(abs(length((g-vec2(.003,.061))*vec2(1.063,1.))-.778),.043)
              *smoothstep(.264,.532,g.y);
        float sheen=.349*dotAt(g,vec2(-.379,-.492),vec2(.424,.201))
                    +.168*dotAt(g,vec2(.045,-.584),vec2(.58,.19));
        c=mix(c,vec3(1.039,.754,.475),min(.98,sheen+arc+fleck));
        float twinkle=.97+.106*sin(seconds*${lapRate(3.36).toFixed(9)});
        float pin=dotAt(g,vec2(.089,-.529),vec2(.196,.186))
                +dotAt(g,vec2(-.263,-.438),vec2(.135,.119))
                +dotAt(g,vec2(.538,-.202),vec2(.044,.065))
                +star(g,vec2(.014,.552),.132*twinkle)
                +star(g,vec2(-.334,-.469),.11*twinkle)
                +star(g,vec2(.495,.414),.116*twinkle);
        c=mix(c,vec3(1.24,1.149,1.077),min(1.,pin));
        c=mix(paper,c,line(d,.995));
        float edge=dotAt(g,vec2(-.906,-.191),vec2(.138,.043))
                   +dotAt(g,vec2(-.887,.426),vec2(.172,.047))
                   +dotAt(g,vec2(.882,.315),vec2(.192,.051));
        c=mix(c,vec3(1.16,.985,.895),.854*edge);
        c=mix(c,vec3(.109,.021,.01),smoothstep(.684,1.,shut));
        #endif
        gl_FragColor=vec4(lakeLight(c,air),1.);
        #include <colorspace_fragment>
      }`
  })
}

export function skinTone(mesh,inverseHead,shut,smile,tide) {
  mesh.updateMatrix()
  const {name,uniforms:{air}}=mesh.material
  const mode=name.startsWith('Silk')?0:name.startsWith('Inner')?2:1
  const defines={ZONE:mode}
  if(tide) defines.TIDE=1
  else if(mode===0) {
    defines.MALAR=1
    cheekForm(mesh.geometry,inverseHead)
  }
  mesh.material.dispose()
  mesh.material=new ShaderMaterial({
    name,vertexColors:true,side:DoubleSide,defines,
    uniforms:{air,head:{value:inverseHead.clone().multiply(mesh.matrix)},shut,smile},
    vertexShader:vertex,fragmentShader:common+/* glsl */`
      uniform float smile;
      void main(){
        vec3 c=pigment;
        #if defined(TIDE)
  ${mochi}
        #elif ZONE==0
          // Keep clean, continuous portrait tones on both cheeks. The
          // temple, lip and jaw are shaded in the head's own coordinates
          // so a shadow-map texel cannot cut a contour through the face.
          float h=abs(p.y);
          vec2 uvFace=vec2(h,p.z);
          float front=smoothstep(1374.,1512.,p.x);
          float underBangs=1.-smoothstep(318.,422.,p.z);
          float temple=smoothstep(139.,235.,h)*(1.-smoothstep(370.,561.,p.z));
          float rear=1.-smoothstep(1314.,1521.,p.x);
          float jaw=smoothstep(637.,755.,p.z)*(1.-smoothstep(1475.,1600.,p.x));
          float soft=clamp(underBangs*.81+.39*temple+.77*rear+.66*jaw,0.,1.);
          c=mix(vec3(1.036,.640,.447),vec3(.989,.392,.256),soft);
          float fringe=1.-smoothstep(346.,373.,p.z+23.*cos(p.y/78.));
          c=mix(c,vec3(.94,.321,.211),.44*fringe*front);
          float blush=spot(uvFace,vec2(121.,534.),vec2(63.,34.));
          c=mix(c,vec3(1.053,.28,.213),blush*(.48+.144*smile)*front);
          // Fine diagonal rouge strokes follow the cheekbones in object space.
          vec2 stroke=uvFace-vec2(120.,536.);
          float col=(stroke.x-.46*stroke.y)/8.73;
          float ink=1.-smoothstep(.75,1.,length(vec2(col*.232,(stroke.y+1.7*cos(5.3*floor(col+.5)))*.057)));
          float tint=line(abs(fract(col+.5)-.5),.04)*ink*front;
          c*=1.-vec3(.0,.242,.206)*tint*(1.-smoothstep(.26,.66,fwidth(col)));
          float warm=spot(uvFace,vec2(8.,540.),vec2(28.,26.));
          c=mix(c,vec3(1.039,.467,.325),.54*warm*front);
          c+=vec3(.02,.04,.045)*spot(uvFace,vec2(45.,640.),vec2(131.,79.))*front;
          float socket=spot(uvFace,vec2(112.,429.),vec2(68.,28.));
          c=mix(c,vec3(.838,.261,.141),.706*socket*front*(1.-.63*shut));
          float dimple=spot(uvFace,vec2(56.+smile*4.,601.),vec2(7.,5.));
          c*=1.-dimple*front*vec3(.044,.161,.176);
          vec2 mouth=vec2(h,p.z-605.);
          float spread=mix(8.25,42.7,smile);
          float gloss=spot(mouth,vec2(4.,spread-6.),vec2(41.,8.));
          c=mix(c,vec3(1.081,.256,.16),front*gloss*.395);
          c+=vec3(.062,.094,.085)*spot(mouth,vec2(3.,spread+11.),vec2(18.,4.))*front;
          c+=vec3(.202,.312,.31)*dotAt(mouth,vec2(8.,spread+3.),vec2(3.48,.879))*front;
          float philtrum=spot(uvFace,vec2(3.,548.),vec2(8.,14.));
          c=mix(c,vec3(.974,.383,.235),philtrum*.16*front);
        #elif ZONE==2
          float w=clamp(abs(p.y)/mix(56.79,53.56,smile),0.,1.);
          float gap=max(.0,1.-w*w);
          float top=599.07-p.y*.00955+2.61*w*w+mix(10.1*gap,-9.17*pow(gap,.825),smile)-mix(2.85,2.46,smile)*pow(w,6.);
          float height=mix(.43+.69*gap,.73+25.13*gap+24.66*pow(gap,.719),smile);
          float q=(p.z-top)/max(.01,height);
          float glint=(1.-smoothstep(.68,.965,w))*(1.-smoothstep(.731,.882,q+.13*w*w));
          c=mix(c,mix(vec3(.607,.354,.203),vec3(1.,.966,.874),.332+.67*q),glint*(1.-smoothstep(.345,.727,smile)));
          c=mix(vec3(.376,.068,.029),c,smoothstep(.097,.244,smile));
          // Shade the back of the mouth in profile. A narrow crescent of
          // reflected light remains under the upper lip.
          float shade=smoothstep(1604.,1629.,p.x)*profile*smoothstep(.28,.75,smile);
          c*=1.-vec3(.32,.68,.79)*shade*smoothstep(.156,.288,q);
          c=mix(c,vec3(1.,.771,.682),.32*shade*(1.-smoothstep(.15,.21,q)));
        #endif
        // The intermediate render target is opaque. Its alpha marks the
        // complexion so the edge pass can distinguish cheek from silhouette.
        #if ZONE==0 && !defined(TIDE)
          gl_FragColor=vec4(lakeLight(c,air),.05);
        #else
          gl_FragColor=vec4(lakeLight(c,air),1.);
        #endif
        #include <colorspace_fragment>
      }`
  })
  return smile
}
