import {Color,DoubleSide,Mesh,Scene,ShaderMaterial,Vector3} from 'three'

// The inspection view shares the actual three geometries and their blink and
// gaze controls. Separation translates them only after deformation, keeping
// the same edge loops, cap shape and clearances as on the live character.
export function eyeStudy(fitting) {
  const scene=new Scene()
  scene.background=new Color(0xf3f2ea)
  const offsets={GLOBE:-.058,HONEY_LENS:.006,LID_VOLUME:.076}
  const parts=fitting.eyes.parts.filter(mesh=>mesh.name.endsWith('_R'))
  const copies=[...parts,...fitting.eyes.oldEyes].map(part=>{
    const paint=part.material
    const group=paint.name
    const pull={value:new Vector3()}
    const vertex='uniform vec3 pull;\nvarying vec3 point;\n'+paint.vertexShader
      .replace('gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);',`
         point=(viewMatrix*vec4(world+pull,1.)).xyz;
         gl_Position=projectionMatrix*vec4(point,1.);`)
    const ink=paint.fragmentShader.replace('void main() {','void main() {\n if(p.y>0.)discard;')
    const clay=`
      varying vec3 point;
      varying vec3 pigment;
      void main(){
        vec3 normal=normalize(cross(dFdx(point),dFdy(point)));
        vec3 light=normalize(vec3(-.48,.65,.57));
        float d=dot(normal,light);
        float rim=pow(1.-max(.0,normal.z),2.);
        float spec=pow(max(.0,dot(normal,normalize(light+vec3(0.,0.,1.)))),48.);
        #if defined(GLOBE)
          vec3 c=mix(vec3(.335,.431,.49),vec3(1.,.97,.907),smoothstep(-.73,1.09,d));
          c+=vec3(.19,.15,.14)*rim+vec3(.15,.16,.17)*spec;
        #else
          vec3 c=mix(vec3(.43,.186,.114),vec3(1.03,.68,.468),smoothstep(-.72,1.,d));
          c=mix(c,vec3(.487,.168,.09),.36*(1.-smoothstep(.04,.16,pigment.y)));
          c+=vec3(.15,.116,.105)*rim;
        #endif
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }
    `
    const material=new ShaderMaterial({
      vertexShader:vertex,
      fragmentShader:paint.defines.GLOBE||paint.defines.LID_VOLUME?clay:ink,
      uniforms:{...paint.uniforms,pull},defines:{...paint.defines},vertexColors:true,side:DoubleSide
    })
    if(paint.defines.HONEY_LENS)material.uniforms.shut={value:0}
    const mesh=new Mesh(part.geometry,material)
    mesh.frustumCulled=false
    mesh.matrixAutoUpdate=false
    scene.add(mesh)
    return {part,mesh,pull,offset:offsets[group]||0}
  })
  return {scene,pose(axis,spread){
    for(const {mesh,part,pull,offset} of copies){
      mesh.matrix.copy(part.matrixWorld)
      mesh.matrixWorldNeedsUpdate=true
      mesh.visible=part.visible
      pull.value.copy(axis).multiplyScalar(offset*spread)
    }
  }}
}
