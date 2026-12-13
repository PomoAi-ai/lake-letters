import {Matrix3, Matrix4, Vector4, Mesh, ShaderMaterial, DoubleSide} from 'three'
import {extensions} from './sculpture.js'
import {fitGrip} from './grip.js'
import {ovalHead} from './oval.js'
import {anatomy} from './tissue.js'
import {assembleEyes} from './orbits.js'

// Dimensions in the local axes of the sculpt, before the common .774 scale.
// vault = rear projection removed, parietal width, occipital drop, cap drop
// face  = cheek width, chin width, lower-face lift, jaw return
// edges = nose return, lip return, jaw depth, cheek surface continuity
const profileB={
  vault:[27,-.006,3,2], face:[-.014,.026,3,6], edges:[5,4,2,.77]
}
const code=/* glsl */`
uniform vec4 vault, lowerFace, rim;
uniform float revised;
uniform mat4 localPortrait;
uniform mat3 worldPortrait;
vec3 reshape(vec3 world) {
  if(vault.x==0.)return world;
  vec3 q=(localPortrait*vec4(world,1.)).xyz;
  float x=q.x, u=abs(q.y), v=455.-q.z;
  #ifdef TEMPLE_LOCK
    // Comb the short curl behind the free edge of the helix. The same
    // displacement acts on the lock, flyaways, and shadow geometry.
    float slide=smoothstep(-179.,-82.,x)*(1.-smoothstep(-65.,18.,x));
    slide*=smoothstep(380.,509.,v)*(1.-smoothstep(561.,699.,v))*smoothstep(170.,222.,u);
    world-=worldPortrait[0]*(revised*slide*28.);
  #endif
  float cover=smoothstep(-854.,-402.,x)*(1.-smoothstep(730.,855.,v));
  float back=.5*(sqrt((x-104.)*(x-104.)+5200.)-x+104.)/439.;
  float occiput=smoothstep(200.,680.,v);
  float fore=smoothstep(498.,681.,v);
  float arch=smoothstep(398.,555.,v)*(1.-smoothstep(555.,716.,v));
  float lower=smoothstep(557.,722.,v);
  float center=1.-smoothstep(0.,126.,u);
  float nose=smoothstep(457.,532.,v)*(1.-smoothstep(532.,591.,v))*center;
  float lips=smoothstep(538.,593.,v)*(1.-smoothstep(612.,692.,v));
  float jaw=smoothstep(561.,724.,v);
  float bridge=smoothstep(87.,232.,x);
  float mandible=smoothstep(354.,610.,v)*(1.-smoothstep(591.,770.,v));
  float rearJaw=1.-smoothstep(34.,206.,x);
  // Pull the occipital pole forward, then bring volume back under the
  // occiput instead of merely scaling the head along one axis.
  float dx=vault.x*back*(1.-.075*occiput);
  dx-=bridge*(rim.x*nose+rim.y*lips+lowerFace.w*jaw);
  dx-=vault.x*.185*smoothstep(55.,239.,x)*(1.-smoothstep(381.,573.,v));
  dx-=vault.x*.13*smoothstep(65.,213.,x)*smoothstep(459.,579.,v);
  dx-=vault.x*.067*smoothstep(69.,177.,u)*arch;
  float dv=vault.w*(1.-smoothstep(103.,348.,v));
  dv+=vault.z*back*occiput;
  dv+=rim.z*mandible*rearJaw;
  dv-=lowerFace.z*smoothstep(467.,734.,v);
  float broad=vault.y*(1.-fore)*(.56+.44*smoothstep(99.,223.,u));
  broad+=lowerFace.x*arch*smoothstep(32.,188.,u);
  broad+=lowerFace.y*lower;
  vec3 d=vec3(dx,q.y*broad,-dv);
  return world+worldPortrait*(d*cover);
}
`

const rigTypes={brow:'PORTRAIT_BROW',lid:'LASH_TOP',lower:'LASH_BOTTOM',crease:'LID_FOLD',smile:'MOUTH',lipGlow:'LIP_INK',bowLip:'LIP_INK'}
function finishShader(material,uniforms,skin,rigName,name){
  const brow=rigName==='brow'
  let src=material.vertexShader
  // The same patient deformation acts on the skin, eyes, earrings,
  // solid curls, fine procedural strands and their 3D shadow casters.
  if(material.defines.AURICLE||material.defines.NAPE){
    // These patches are already in the head's local frame.
  } else if(src.includes('pigment=color.rgb;')) {
    if(skin)material.defines.SILK_FACE=1
    if(material.name.startsWith('Ink · cinnamon'))material.defines.NOSE_LINE=1
    if(rigTypes[rigName])material.defines[rigTypes[rigName]]=1
    if((rigName==='lid'||rigName==='lower')&&material.name.startsWith('Lid ink'))material.defines.INK_EDGE=1
    if((rigName==='lid'||rigName==='lower')&&material.name.startsWith('Micro hair'))material.defines.SILK_LASH=1
    src=anatomy+src.replace('vec3 world=(modelMatrix*vec4(position,1.)).xyz;',`
      vec3 world=(modelMatrix*vec4(position,1.)).xyz;
      #ifdef PORTRAIT_BROW
        if(tailored>.5)p.z=455.-(localPortrait*vec4(world,1.)).z;
      #endif
      vec3 sculpted=eyeOrLip(p,uv);
      float correctedDepth=sculpted.x-p.x;
      world+=worldPortrait*((sculpted-p)*vec3(1.,1.,-1.));
      p=sculpted;
      float mount=seatWeight(p);
      vec3 anchor=world+worldPortrait*vec3(1550.-p.x,sign(p.y)*109.6-p.y,p.z-462.);`)
    src=src.replace('float angle=abs(dot(lateral,axis));','if(tailored<.5){ float angle=abs(dot(lateral,axis));')
      .replace('pigment=color.rgb;', '} pigment=color.rgb;')
    src=src.replace('float bridge=-31.',`
      if(anatomyOn>.5){
        float fit=29.*bell((v-449.)/46.);
        socket-=fit*smoothstep(12.,92.,u)*(1.-smoothstep(162.,207.,u));
      }
      float bridge=-31.`).replace('float chin=-12.',`
      if(anatomyOn>.5)smile*=.184;
      float chin=-12.`)
    src=src.replace('#ifdef MALAR\n        // Only', 'offset*=1.-mount;\n      #ifdef MALAR\n        // Only')
    if(rigName==='lid'||rigName==='lower')src=src.replace('world+=forward*(offset*.000526*.774);',`
      float depth=lashHeight();
      float otherSide=smoothstep(.425,.833,-sign(p.y)*dot(lateral,axis));
      float seat=max(.0,depth-.54)*.57;
      offset-=anatomyOn*otherSide*seat;
      world+=forward*(offset*.000526*.774);`)
    if(brow)src=src.replace('world+=forward*(offset*.000526*.774);',`
      float farSide = -sign(p.y)*dot(lateral,axis);
      // At grazing angles the brow ribbon has to sit against the brow bone.
      float seat=smoothstep(.16,.56,farSide)*(4.35+6.1*smoothstep(.82,.951,farSide));
      if(vault.x>0.)offset-=seat;
      world+=forward*(offset*.000526*.774);`)
    if(skin) src=src.replace('offset=mix(offset,turn*malar.x,blend);',`
        if(anatomyOn>.5)blend*=smoothstep(.969,1.29,orbitRadius(u,v));
        float foundation=rim.w*smoothstep(489.,567.,v)*smoothstep(43.,136.,u);
        turn=mix(turn,1.,foundation);
        if(anatomyOn>.5){
          float cap=smoothstep(655.,714.,v+12.5*(1.-openSmile));
          turn=mix(turn,1.,cap);
          blend=mix(blend,1.,cap);
        }
        offset=mix(offset,turn*(malar.x-correctedDepth),blend);`)
    src=src.replace('pigment=color.rgb;', 'world=mix(reshape(world),world+(reshape(anchor)-anchor),mount); pigment=color.rgb;')
    if(material.defines.HONEY_LENS)src=src.replace('pigment=color.rgb;', 'pigment=vec3(uv,-sign(p.y)*dot(lateral,eye));')
    if(material.defines.LID_VOLUME)src=src.replace('pigment=color.rgb;', 'pigment=vec3(sin(uv.x),uv.y,0.);')
  } else if(src.includes('worldP=world.xyz;')) {
    if(material.defines.LONG===0)material.defines.TEMPLE_LOCK=1
    src=src.replace('worldP=world.xyz;','world.xyz=reshape(world.xyz); worldP=world.xyz;')
  } else if(src.includes('P = world.xyz;')) {
    if(rigName==='head'&&/^(Filaments · ginger silk|Kumquat · spun copper|Copper roots)/.test(name))material.defines.TEMPLE_LOCK=1
    src=src.replace('P = world.xyz;','world.xyz=reshape(world.xyz); P = world.xyz;')
  } else throw Error('未识别的头部材质 '+material.name)
  if(skin){
    material.fragmentShader='uniform float anatomyOn;\n'+material.fragmentShader
      .replace('vec3(.202,.312,.31)*dotAt','vec3(.202,.312,.31)*(1.-.93*profile*anatomyOn)*dotAt')

  }
  if(rigName==='drop'||(rigName==='head'&&/^(Brass hardware|Brass piping|Eyes • highlight)/.test(material.name))){
    src='uniform float tailored;\n'+src.replace('world.xyz=reshape(world.xyz);',`
      vec3 pin=(localPortrait*world).xyz;
      world.xyz=reshape(world.xyz+worldPortrait*mix(vec3(0.,sign(pin.y)*13.5,2.5),vec3(-13.4,sign(pin.y)*12.8,12.5),revised)*tailored);`)
  }
  Object.assign(material.uniforms,uniforms)
  material.vertexShader=code+src
  material.needsUpdate=true
}

export function sculpt(rider,metadata,comparison) {
  const original=new Matrix4().fromArray(metadata.portrait).multiply(new Matrix4().makeScale(.000526,.000526,.000526))
  const uniforms={vault:{value:new Vector4()},lowerFace:{value:new Vector4()},rim:{value:new Vector4()}}
  const head=rider.getObjectByName('head')
  const skin=head.getObjectByName('jaw').children.find(m=>m.material?.name.startsWith('Silk skin'))
  const air=skin.material.uniforms.air
  const body=rider.getObjectByName('body')
  const shoulders={value:new Matrix4()}
  // Only the turntable needs the earlier revision. The lake player keeps
  // one head, one set of contact surfaces and one neck in memory.
  const shapes=[{ovalHead,extensions}]
  if(comparison)shapes.push(comparison)
  const revisions=shapes.map(shape=>{
    const atlas=shape.ovalHead(skin,original)
    const parts=shape.extensions(original,air,shoulders)
    return {atlas,oval:skin.geometry.attributes.oval,parts}
  })
  uniforms.supportAtlas={value:revisions[0].atlas}
  uniforms.tailored={value:1}
  uniforms.revised={value:1}
  const eyes=assembleEyes(head,skin,original)
  for(const mesh of head.children)if(mesh.isMesh&&/^(Ear ·|Apricot porcelain)/.test(mesh.material.name))mesh.visible=false
  body.children.find(m=>m.material.name==='Apricot porcelain').visible=false
  const contour=revisions.flatMap(shape=>shape.parts)
  head.add(...contour)
  uniforms.anatomyOn={value:1}
  uniforms.lidPose=eyes.eye.uniforms.shut
  uniforms.openSmile=skin.material.uniforms.smile
  uniforms.lookPoint=eyes.eye.uniforms.gaze
  function recipe(previous,showNeck) {
    const active=revisions[previous?1:0]
    uniforms.revised.value=previous?0:1
    uniforms.supportAtlas.value=active.atlas
    skin.geometry.setAttribute('oval',active.oval)
    for(const shape of revisions){
      const [right,left,neck]=shape.parts
      right.visible=left.visible=shape===active
      neck.visible=shape===active&&showNeck
    }
  }
  const f=profileB
  uniforms.vault.value.fromArray(f.vault)
  uniforms.lowerFace.value.fromArray(f.face)
  uniforms.rim.value.fromArray(f.edges)
  eyes.set(true)
  recipe(false,true)
  const seen=new Set()
  const update=[]
  for(const name of ['head','locks','ribbons']){
    const group=rider.getObjectByName(name)
    const anatomy=new Matrix4(), inverse=new Matrix4()
    const basis=new Matrix3()
    const rig={...uniforms,worldPortrait:{value:basis},localPortrait:{value:inverse}}
    update.push(()=>{
      anatomy.multiplyMatrices(group.matrixWorld,original)
      inverse.copy(anatomy).invert()
      basis.setFromMatrix4(anatomy)
    })
    group.traverse(o=>{
      if(!o.isMesh)return
      for(const m of [o.material,o.portraitDepth]){
        if(!m||seen.has(m))continue
        seen.add(m)
        finishShader(m,rig,o===skin,o.userData.rig,o.material.name)
      }
    })
  }
  const grasp=fitGrip(rider)
  const hands=body.children.filter(o=>/^(Apricot porcelain · hands|Rose opal · nails)$/.test(o.material.name))
  const crown=['head','locks','ribbons'].map(name=>rider.getObjectByName(name))
  function seat(){
    grasp(uniforms.revised.value)
    if(uniforms.revised.value)for(const part of crown)part.position.y+=.0088
  }
  return {skin,eyes,head,contour,hands,uniforms,recipe,seat,update(){for(const sync of update)sync()
    shoulders.value.makeTranslation(body.userData.collar).multiply(original).premultiply(body.matrixWorld)}}
}

// Shares the actual position, blink, gaze and pose buffers with the coloured
// head. Setting all layers to the same clay still exposes their relief.
export function clayStudy(fitting,background){
  const materials=new Map()
  const smile=fitting.head.getObjectByName('smile').children
  const parts=[fitting.skin,...fitting.eyes.parts,...smile,...fitting.contour,...fitting.hands]
  const studies=parts.map(part=>{
    const paint=part.material
    if(!materials.has(paint)){
      const glove=fitting.hands.includes(part)
      const tint=paint.name.startsWith('Rose opal')?.887:paint.defines.GLOBE?1.055:paint.defines.HONEY_LENS?.79:paint.defines.MOUTH?.53:1
      const clay=new ShaderMaterial({
        name:'Porcelain · '+paint.name,side:DoubleSide,vertexColors:true,
        uniforms:{...paint.uniforms,albedo:{value:tint}},defines:{...paint.defines},
        vertexShader:glove?`
          varying vec3 bisque;
          varying vec3 pigment;
          void main(){
            pigment=vec3(0.);
            bisque=(modelViewMatrix*vec4(position,1.)).xyz;
            gl_Position=projectionMatrix*vec4(bisque,1.);
          }`:'varying vec3 bisque;\n'+paint.vertexShader.replace('gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);','bisque=(viewMatrix*vec4(world,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);'),
        fragmentShader:` varying vec3 bisque;
        uniform float albedo;
        varying vec3 pigment;
        void main(){
          #ifdef HONEY_LENS
            if(length(pigment.xy)>1.008)discard;
          #endif
          vec3 n=normalize(cross(dFdx(bisque),dFdy(bisque)));
          float a=dot(n,normalize(vec3(-.52,.73,.61)));
          float b=dot(n,normalize(vec3(1.,.23,.23)));
          float r=pow(max(0.,1.-abs(n.z)),2.);
          vec3 c=mix(vec3(.15,.23,.265),vec3(.972,.877,.739),smoothstep(-.86,1.16,a));
          c+=vec3(.096,.088,.081)*max(b,0.)+vec3(.17,.156,.14)*r;
          gl_FragColor=vec4(c*albedo,1.);
          #include <colorspace_fragment>
        }`
      })
      materials.set(paint,clay)
    }
    const clone=new Mesh(part.geometry,materials.get(paint))
    clone.frustumCulled=false
    clone.matrixAutoUpdate=false
    background.add(clone)
    return clone
  })
  return hand=>{
    for(let i=0;i<studies.length;i++){
      const shell=studies[i],live=parts[i]
      shell.geometry=live.geometry
      shell.visible=hand===fitting.hands.includes(live)&&live.visible&&(!live.material.defines.MOUTH||fitting.uniforms.anatomyOn.value>0)
      shell.matrix.copy(live.matrixWorld)
      shell.matrixWorldNeedsUpdate=true
    }
  }
}
