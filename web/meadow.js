import {Frustum, InstancedMesh, Matrix4, Sphere, Vector3} from 'three'

// Every group grows around its own 3D anchor on the inner or outer verge.
// Re-use the exact flowers, leaves and vertex colours from the editable beds.
export function grassVerge(scene,scenery,plantings) {
  const clusters=plantings.map(({origin:[x,y,z],angle,places})=>{
    const plants=scenery.filter(({userData:{part,screened:p}})=>part===8&&p&&
      Math.abs(x-p[0])<.0001&&Math.abs(z-p[1])<.0001)
    if(!plants.length)throw new Error('花田缺少对应的植被模型。')
    const base=new Matrix4().makeRotationY(-angle).multiply(new Matrix4().makeTranslation(-x,-y,-z))
    const plots=places.map(([a,b,c,turn,length,height,width])=>({
      x:a,z:c, matrix:new Matrix4().makeRotationY(turn+angle).scale(new Vector3(length,height,width)).setPosition(a,b,c)
    }))
    const siblings=plants.map(mesh=>{
      const material=mesh.material.clone()
      material.uniforms=mesh.material.uniforms
      material.defines={CLUSTER:1}
      const copy=new InstancedMesh(mesh.geometry,material,places.length)
      copy.name='Flowers · '+mesh.name
      copy.frustumCulled=false
      scene.add(copy)
      const anchor=new Matrix4().multiplyMatrices(base,mesh.matrixWorld)
      mesh.geometry.computeBoundingSphere()
      return {copy,anchor}
    })
    // Keep the whole planting together and allow 6 cm for shader wind.
    const bounds=new Sphere()
    for(const {copy,anchor} of siblings) bounds.union(copy.geometry.boundingSphere.clone().applyMatrix4(anchor))
    for(const plot of plots) {
      plot.bounds=bounds.clone().applyMatrix4(plot.matrix)
      plot.bounds.radius+=.06
    }
    return {plots,siblings}
  })
  const world=new Matrix4(), frustum=new Frustum()
  return (view,camera)=>{
    const eye=camera.position
    frustum.setFromProjectionMatrix(world.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
    const detail=view==='ride'||view==='basket'||view==='face'||view==='water'
    for (const {plots,siblings} of clusters){
      let count=0
      if(detail) for (const {x,z,matrix,bounds} of plots) {
        const d=(eye.x-x)**2+(eye.z-z)**2
        if(d>44*44 || !frustum.intersectsSphere(bounds))continue
        for(const {copy,anchor} of siblings) {
          world.multiplyMatrices(matrix,anchor)
          copy.setMatrixAt(count,world)
        }
        count++
      }
      for(const {copy} of siblings) {
        copy.visible=count>0
        copy.count=count
        if(count)copy.instanceMatrix.needsUpdate=true
      }
    }
  }
}
