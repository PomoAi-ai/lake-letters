// One trip around the lake is a year. Everything samples the playback clock.
import { MathUtils } from 'three'
const ease=MathUtils.smoothstep

// Summer is the remainder. Adjacent seasons share the same branches.
export function yearAt(t,weights) {
  const rust=ease(t,63,93), ice=ease(t,156,190)
  const bloom=ease(t,243,272), green=ease(t,316,345)
  return weights.set(rust-ice,ice-bloom,bloom-green)
}

export const skySeasons=/* glsl */ `
uniform vec3 year;
vec3 mountainLight(vec3 c, vec3 ray) {
  float altitude=smoothstep(-.043,.311,ray.y);
  float lum=dot(c,vec3(.216,.668,.116));
  float sunward=pow(max(.0,dot(ray,normalize(vec3(-.36,.092,.81)))),4.);
  float summit=(1.-smoothstep(.082,.306,ray.y))*smoothstep(.093,.251,lum);
  vec3 harvest=c*vec3(1.36,1.048,.79)+vec3(.166,.044,.007)*(1.-altitude);
  harvest+=vec3(.204,.084,.026)*sunward+vec3(.102,.024,.003)*summit;
  vec3 frost=mix(vec3(.039,.119,.287),vec3(1.032,1.064,1.095),lum);
  frost+=vec3(.332,.348,.406)*summit+.057*(1.-altitude);
  vec3 snow=mix(c*vec3(.674,.818,1.02),frost,.82-.46*altitude);
  vec3 spring=c*vec3(1.086,1.025,1.06)+vec3(.103,.017,.051)*(1.-altitude);
  return c+(harvest-c)*year.x+(snow-c)*year.y+(spring-c)*year.z;
}
`

export const shoreSeasons=/* glsl */ `
vec3 foliage(vec3 c,vec2 uv,float low,float town,float grove) {
  float lum=dot(c,vec3(.28,.61,.11));
  float cloud=noise2(.221*uv);
  float spray=noise2(uv*1.89+7.*cloud);
  float tooth=noise2(uv*12.7);
  float sprig=.49*cloud+.27*spray+.24*tooth;
  float sunlight=smoothstep(.042,.642,lum);
  float haze=smoothstep(33.,344.,length(P-cameraPosition));
  // Group maples in stands, with individual variations on each branch.
  float gold=smoothstep(.353,.673,sprig+.091*sunlight);
  float wine=1.-smoothstep(.209,.393,sprig);
  vec3 cinnabar=mix(vec3(.153,.006,.013),vec3(1.082,.117,.012),sunlight);
  vec3 amber=mix(vec3(.247,.057,.002),vec3(1.35,.697,.037),sunlight);
  vec3 leaves=mix(cinnabar,amber,gold);
  leaves=mix(leaves,vec3(.096,.013,.017)+c*vec3(.74,.226,.152),wine);
  leaves*=.63+.42*spray+.342*tooth;
  leaves+=vec3(.243,.117,.01)*smoothstep(.734,.869,sprig);
  vec3 wheat=mix(vec3(.142,.062,.023),vec3(1.194,.718,.126),sunlight);
  leaves=mix(leaves,mix(wheat,leaves,.26),low);
  float distant=smoothstep(.243,.89,cloud+.24*spray);
  vec3 ledge=c*vec3(.79,.696,.41)+vec3(.081,.008,.018);
  leaves=mix(leaves,ledge,grove*(1.-distant)*.883);
  // Violet shadows under the blossoms; young green in the foothills.
  vec3 blossom=mix(vec3(.352,.055,.116),vec3(1.161,.821,.811),sunlight);
  blossom+=vec3(.182,.223,.229)*smoothstep(.438,.716,sprig);
  blossom=mix(blossom,vec3(1.211,.931,.922),.53*smoothstep(.491,.821,sunlight*tooth));
  vec3 shoots=c*vec3(1.157,1.174,.826)+vec3(.031,.031,.006);
  float cluster=smoothstep(.485,.625,cloud*.79+spray*.21+.086*tooth);
  float buds=mix(.994,cluster*.827,grove);
  buds=mix(buds,cluster*.74,town);
  vec3 cherry=mix(shoots,blossom,buds*(1.-.98*low));
  vec3 conifer=mix(c*vec3(.329,.56,.83),vec3(.091,.165,.318),.48);
  conifer+=vec3(.285,.322,.369)*smoothstep(.37,.64,sprig)*(.47+.76*sunlight);
  vec3 light=c+(leaves-c)*year.x+(conifer-c)*year.y+(cherry-c)*year.z;
  vec3 farColor=vec3(.217,.473,.811)+year.x*vec3(.359,-.103,-.541)+year.z*vec3(.197,.002,-.168);
  return mix(light,farColor,haze*.269);
}
vec3 changingShore(vec3 c) {
  if(dot(year,vec3(1.))<.0001)return c;
  vec2 uv=P.xz+P.y*vec2(-.74,.39);
  float h=(riderInverse*vec4(P,1.)).y;
  if(style==11||style==8||style==18||style==26) {
    float tree=style==26 ? smoothstep(.016,.072,pigment.g-pigment.r)*smoothstep(.009,.054,pigment.g-pigment.b):1.;
    if(tree>.001){
      bool forest=style==18||style==26;
      float low=style==8?1.:(forest?0.:1.-smoothstep(.678,1.494,h));
      vec3 leaves=foliage(c,uv,low,style==26?1.:0.,forest?1.:0.);
      return mix(c,leaves,tree);
    }
  }
  if(style==12) {
    float bright=smoothstep(.073,.821,dot(c,vec3(.27,.63,.1)));
    vec3 marigolds=mix(vec3(.35,.041,.007),vec3(1.224,.683,.161),bright);
    vec3 anemones=mix(vec3(.631,.064,.187),vec3(1.182,.886,.944),bright);
    return c+year.x*(marigolds-c)*.821+year.z*(anemones-c)*.872;
  }
  if(style==7 || style==25) {
    float light=noise2(P.xz*1.49);
    vec3 autumn=c*vec3(1.042,.744,.57)+vec3(.062,.01,.0)*light;
    vec3 spring=c*vec3(1.047,.998,1.202)+vec3(.061,.039,.021)*light;
    return c+(autumn-c)*year.x+(spring-c)*year.z;
  }
  return c*(1.+vec3(.12,-.046,-.164)*year.x+vec3(.068,.011,.053)*year.z);
}
`
