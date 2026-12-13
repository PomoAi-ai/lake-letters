"""Inspect the moving skirt, ribbon layers and sleeves of the imported glTF action."""
import json
import sys
from pathlib import Path

import bpy
from mathutils.bvhtree import BVHTree

if not bpy.app.background:
    raise RuntimeError('请在独立的 Blender 后台进程中检查裙摆。')
src,dst=sys.argv[sys.argv.index('--')+1:]
bpy.ops.wm.read_factory_settings(use_empty=True)
scene=bpy.context.scene
scene.render.fps,scene.render.fps_base=60,1.
bpy.ops.import_scene.gltf(filepath=str(Path(src).resolve(strict=True)))

leg=scene.objects['legs'].children[0]
cloth=scene.objects['skirt'].children
assert len(cloth)>=5
# The light silk used to pierce the dark ribbon when seen from behind.
# Both tails have their own animated vertices in the same local space.
ribbons=scene.objects['ribbons'].children
dark,light=[next(ob for ob in ribbons if ob.active_material.name.startswith(name))
            for name in ('Dark roast silk','Cloud silk')]
dg=bpy.context.evaluated_depsgraph_get()
# The sleeves rotate as rigid meshes about the shoulder. Check each surface
# once, ignoring pairs of triangles that share a seam vertex.
sleeves={}
for ob in scene.objects:
    if ob.type!='MESH' or not ob.active_material.name.startswith('Midnight · puff sleeve'):continue
    surface=BVHTree.FromObject(ob,dg)
    polys=ob.data.polygons
    hits=[(a,b) for a,b in surface.overlap(surface) if a<b
          and set(polys[a].vertices).isdisjoint(polys[b].vertices)]
    assert not hits,(ob.name,hits[:5])
    sleeves[ob.name]=dict(polygons=len(polys),crossings=len(hits))
assert len(sleeves)==2,sleeves
start=int(min(a.frame_range[0] for a in bpy.data.actions))
seen=set()
# Each mesh has already been brought into the bicycle's coordinate system
# by the export. The material seams belong together, only check cloth-leg pairs.
for i in range(120):
    scene.frame_set(start+i//2,subframe=.5*(i%2))
    dg.update()
    pose=leg.data.shape_keys.key_blocks
    seen.add(max(range(1,len(pose)),key=lambda j:pose[j].value))
    assert dark.matrix_world==light.matrix_world
    crossings=BVHTree.FromObject(dark,dg).overlap(BVHTree.FromObject(light,dg))
    if crossings:raise ValueError(f'第 {i}/120 秒，两色发带有 {len(crossings)} 对三角面相交')
    thigh=BVHTree.FromObject(leg,dg)
    for item in cloth:
        assert item.matrix_world==leg.matrix_world,item.name
        fabric=BVHTree.FromObject(item,dg)
        overlap=fabric.overlap(thigh)
        if overlap:raise ValueError(f'第 {i}/120 秒，{item.name} 与腿部有 {len(overlap)} 对三角面相交')
assert len(seen)==len(pose)-1,len(seen)
result=dict(model=Path(src).name,sleeves=sleeves,first=start,samples=120,step_seconds=1/120,
            dominant_leg_poses=len(seen),dark_light_ribbon_crossings=0,
            layers=[ob.active_material.name for ob in cloth],intersecting_triangle_pairs=0)
print('GARMENT',result)
Path(dst).write_text(json.dumps(result,indent=2,ensure_ascii=False)+'\n')
