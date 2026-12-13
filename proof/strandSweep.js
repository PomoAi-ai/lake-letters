import {groom,blueWind,trailingWind} from '../web/hair.js'
import {createRoute} from '../web/route.js'
import {lapSeconds} from '../web/tempo.js'

// Read drawing results directly from the WebGL2 programs used by the player.
function readback(gl,cranks) {
  function programFor(vertexShader,long,edges=false){
    gl.bindVertexArray(gl.createVertexArray())
    const program=gl.createProgram()
    function compile(type,src) {
      const shader=gl.createShader(type)
      gl.shaderSource(shader,src)
      gl.compileShader(shader)
      if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader))
      gl.attachShader(program,shader)
    }
    compile(gl.VERTEX_SHADER,`#version 300 es
    #define varying out
    #define attribute in
    #define LONG ${long}
    precision highp float;
    uniform mat4 modelMatrix,projectionMatrix,viewMatrix;
    uniform vec3 cameraPosition;
    uniform bool isOrthographic;
    in vec3 position;
    ${vertexShader}`)
    compile(gl.FRAGMENT_SHADER,`#version 300 es
    precision highp float;
    out vec4 color;
    void main(){color=vec4(1.);}`)
    gl.transformFeedbackVaryings(program,edges?['worldP','gl_Position']:['worldP'],gl.INTERLEAVED_ATTRIBS)
    gl.linkProgram(program)
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
    gl.useProgram(program)
    const uniform=name=>gl.getUniformLocation(program,name)
    gl.uniformMatrix4fv(uniform('modelMatrix'),false,new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]))
    return program
  }

  function feedback(values,draw){
    const target=gl.TRANSFORM_FEEDBACK_BUFFER
    const output=gl.createBuffer()
    const pass=gl.createTransformFeedback()
    gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK,pass)
    gl.bindBuffer(target,output)
    gl.bufferData(target,values.byteLength,gl.STREAM_READ)
    gl.bindBufferBase(target,0,output)
    gl.enable(gl.RASTERIZER_DISCARD)
    return {
      read(t){
        draw(t,t*2*Math.PI/lapSeconds*cranks)
        gl.getBufferSubData(target,0,values)
        const error=gl.getError()
        if(error)throw Error('WebGL feedback '+error)
      },
      release(){
        gl.bindBufferBase(target,0,null)
        gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK,null)
        gl.deleteTransformFeedback(pass)
        gl.deleteBuffer(output)
      }
    }
  }
  return {programFor,feedback}
}

export function check({curves,road,radius,anchor,solid}){
  const route=createRoute(road)
  const wheels=Math.round(route.length/(radius*2*Math.PI))
  const cranks=Math.round(wheels*18/38)
  const times=[1.113,2.29,3.018,3.14,3.23,12.887,40.31,48.3,54,60.5,64.2,84,108,136.5,
    149,162.78,255.5,279,308.45,336.5,339.5,341.47,359.94,lapSeconds]
  for(let t=0;t<lapSeconds;t+=5)times.push(t)
  times.sort((a,b)=>a-b)
  const gl=document.createElement('canvas').getContext('webgl2')
  if(!gl)throw Error('WebGL2 required')
  const report={seconds:times,groups:[],edges:[]}
  const {programFor,feedback}=readback(gl,cranks)

  function sweep(name,count,offsets,draw){
    const positions=new Float32Array(count*3)
    const capture=feedback(positions,draw)
    let first,peak=1,at,loop2=0,minimum=Infinity,over45=0
    const total=offsets.length-1
    for(const t of times){
      capture.read(t)
      for(let i=0;i<total;i++){
        let px=0,py=0,pz=0,prior=1,angle=1
        const start=offsets[i],end=offsets[i+1]
        for(let j=start+1;j<end;j++){
          const k=j*3
          const x=positions[k]-positions[k-3],y=positions[k+1]-positions[k-2],z=positions[k+2]-positions[k-1]
          const len=Math.sqrt(x*x+y*y+z*z)
          if(!(len>0 && Number.isFinite(len)))throw Error('Invalid step '+[name,t,i,j-start])
          minimum=Math.min(minimum,len)
          if(j>start+1){
            const c=(x*px+y*py+z*pz)/(len*prior)
            if(c<=0)throw Error('Folded strand '+[name,t,i,j-start])
            if(c<angle)angle=c
            if(c<peak){peak=c;at={seconds:t,strand:i,station:j-start-1}}
          }
          px=x;py=y;pz=z;prior=len
        }
        if(angle<Math.SQRT1_2)over45++
      }
      if(t===0)first=positions.slice()
      if(t===lapSeconds)for(let j=0;j<positions.length;j+=3){
        const x=first[j]-positions[j],y=first[j+1]-positions[j+1],z=first[j+2]-positions[j+2]
        loop2=Math.max(loop2,x*x+y*y+z*z)
      }
    }
    const loopMm=Math.sqrt(loop2)*1000
    if(!total || !at || loopMm>.1)throw Error('Invalid layer or loop drift '+name+' '+loopMm)
    capture.release()
    report.groups.push({name,strands:total,samplesPerPose:count,maxTurnDeg:Math.acos(peak)*180/Math.PI,
      at,over45StrandPoses:over45,over90StrandPoses:0,minStepMm:minimum*1000,loopMm})
  }

  for(const {rig,offsets,bytes} of solid){
    const blue=rig==='dsWave'
    const program=programFor(`uniform float seconds,phase,anchor;
      out vec3 worldP;
      ${blue?blueWind:trailingWind}
      void main(){
        vec3 normal=vec3(0.);
        worldP=${blue?'tipWind(position,normal,seconds,anchor)':'trail(position,normal,seconds,phase,0.)'};
        gl_Position=vec4(worldP,1.);
      }`,0)
    const uniform=name=>gl.getUniformLocation(program,name)
    gl.uniform1f(uniform('anchor'),anchor)
    const index=gl.getAttribLocation(program,'position')
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER,Uint8Array.from(atob(bytes),x=>x.charCodeAt(0)),gl.STATIC_DRAW)
    gl.enableVertexAttribArray(index)
    gl.vertexAttribPointer(index,3,gl.FLOAT,false,0,0)
    const count=offsets.at(-1)
    sweep(rig,count,offsets,(t,phase)=>{
      gl.uniform1f(uniform('seconds'),t)
      gl.uniform1f(uniform('phase'),phase)
      gl.beginTransformFeedback(gl.POINTS)
      gl.drawArrays(gl.POINTS,0,count)
      gl.endTransformFeedback()
    })
  }

  // Observe the ribbon edge in an orthographic projection. Its offset
  // must be perpendicular to this fibre's own moving centre line.
  function edgeCheck(name,width,total,uniform,draw){
    const values=new Float32Array(width*total*7)
    const capture=feedback(values,draw)
    gl.uniform1i(uniform('isOrthographic'),1)
    gl.uniform2f(uniform('viewport'),2048,2048)
    gl.uniformMatrix4fv(uniform('viewMatrix'),false,new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]))
    gl.uniformMatrix4fv(uniform('projectionMatrix'),false,new Float32Array([.5,0,0,0,0,.5,0,0,0,0,.5,0,0,0,0,1]))
    for(const t of [0,3.14,54]){
      capture.read(t)
      let peak=0,subgrid=0,subgridError=0,subgridAngle=0
      for(let i=0;i<total;i++)for(let j=0;j<width;j++){
        const k=(i*width+j)*7
        const lo=j?k-7:k,hi=j===width-1?k:k+7
        const dx=values[hi]-values[lo],dy=values[hi+1]-values[lo+1]
        const x=2*values[k+3]-values[k],y=2*values[k+4]-values[k+1]
        const span=dx*dx+dy*dy,side=x*x+y*y
        // A nearly axial chord may project to less than one 4 µm step.
        // There the angular error is ill-conditioned. Keep the raw angle,
        // but bound the perpendicularity residual to two float32 ULPs at 1 m.
        const residual=Math.abs(x*dx+y*dy)/Math.sqrt(side)
        const dot=span===0?0:residual/Math.sqrt(span)
        if(span<.000004**2){
          if(!(residual<=2**-22))throw Error('Sub-grid alignment '+[name,t,i,j,residual])
          subgrid++
          subgridError=Math.max(subgridError,residual)
          subgridAngle=Math.max(subgridAngle,dot)
        }else{
          if(!(dot<.018))throw Error('Misaligned ribbon '+[name,t,i,j,dot])
          peak=Math.max(peak,dot)
        }
      }
      report.edges.push({name,seconds:t,strands:total,stations:width*total,maxErrorDeg:Math.asin(peak)*180/Math.PI,
        subgrid,maxSubgridResidualMicrons:subgridError*1e6,maxSubgridDeg:Math.asin(Math.min(1,subgridAngle))*180/Math.PI})
    }
    capture.release()
  }

  function strips(mesh,play,quality,edges=false) {
    const {vertexShader,defines,uniforms}=mesh.material
    const program=programFor(vertexShader,defines.LONG,edges)
    const uniform=name=>gl.getUniformLocation(program,name)
    for(const [name,attr] of Object.entries(mesh.geometry.attributes)){
      const index=gl.getAttribLocation(program,name)
      if(index<0)continue
      gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
      gl.bufferData(gl.ARRAY_BUFFER,attr.array,gl.STATIC_DRAW)
      gl.enableVertexAttribArray(index)
      gl.vertexAttribPointer(index,attr.itemSize,gl.FLOAT,false,name==='position'?24:0,0)
      gl.vertexAttribDivisor(index,name==='position'?0:1)
    }
    const {data,width,height}=uniforms.guides.value.image
    const texture=gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D,texture)
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST)
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST)
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA32F,width,height,0,gl.RGBA,gl.FLOAT,data)
    gl.uniform1i(uniform('guides'),0)
    const atlas=uniforms.strands3D.value.image
    gl.activeTexture(gl.TEXTURE1)
    const paths=gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D,paths)
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST)
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST)
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16UI,atlas.width,atlas.height,0,gl.RGBA_INTEGER,gl.UNSIGNED_SHORT,atlas.data)
    gl.uniform1i(uniform('strands3D'),1)
    gl.activeTexture(gl.TEXTURE0)
    const total=mesh.geometry.instanceCount
    const name=quality+' · '+mesh.name
    const draw=(t,phase)=>{
      play(t,phase,'ride')
      for(const name of ['seconds','phase'])gl.uniform1f(uniform(name),uniforms[name].value)
      gl.beginTransformFeedback(gl.POINTS)
      gl.drawArraysInstanced(gl.POINTS,0,width,total)
      gl.endTransformFeedback()
    }
    if(edges)edgeCheck(name,width,total,uniform,draw)
    else {
      sweep(name,width*total,Array.from({length:total+1},(_,i)=>width*i),draw)
      Object.assign(report.groups.at(-1),{
        triangles:mesh.geometry.index.count/3*total,texturePixels:[atlas.width,atlas.height]
      })
    }
    gl.deleteTexture(texture)
    gl.deleteTexture(paths)
  }

  for(const high of [true,false]){
    const layers=[]
    const host={children:[{material:{uniforms:{}}}],add(mesh){layers.push(mesh)}}
    const play=groom(new Map([['head',host],['locks',host]]),curves,high)
    if(layers.length!==2)throw Error('Missing copper layers')
    for(const mesh of layers){
      const quality=high?'high':'balanced'
      strips(mesh,play,quality)
      strips(mesh,play,quality,true)
    }
  }
  return report
}
