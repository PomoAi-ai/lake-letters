"""Import the portable 60 fps action in a clean Blender process. Do not touch an open file."""
from pathlib import Path
import json
import sys
import bpy
from mathutils import Quaternion, Vector

if not bpy.app.background:
    raise RuntimeError('需要独立的 Blender 后台环境。')
args=sys.argv[sys.argv.index('--')+1:]
model=Path(args[0]).resolve(strict=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene=bpy.context.scene
scene.render.fps=60
scene.render.fps_base=1.
bpy.ops.import_scene.gltf(filepath=str(model))
actor=scene.objects['Circuit']
axles=[scene.objects[n] for n in ('rearWheel','frontWheel')]
legs=scene.objects['legs'].children[0]
blink=scene.objects['lid'].children[0]
jaw=scene.objects['jaw'].children[0].data.shape_keys.key_blocks[1]
mane=scene.objects['locks'].children
blue=scene.objects['dsWave'].children
kid=scene.objects['dsHead']
tail=scene.objects['dsTail']
food=scene.objects['dsRice']
bowl=next(o for o in food.children if o.data and 'Rice bowl' in o.active_material.name)
small_blink=scene.objects['dsLid'].children[0].data.shape_keys.key_blocks
assert len(small_blink)==3
assert any(ob.data.shape_keys and len(ob.data.shape_keys.key_blocks)>=3 for ob in blue)
assert len(legs.data.shape_keys.key_blocks)==73
assert len(blink.data.shape_keys.key_blocks)==2
assert any(ob.data.shape_keys and len(ob.data.shape_keys.key_blocks)>=5 for ob in mane)
assert len(bpy.data.actions)>0
ranges=[list(a.frame_range) for a in bpy.data.actions]
print('Actions',len(ranges),ranges[:2],flush=True)
first=int(min(a for a,b in ranges))
assert abs(max(b for a,b in ranges)-first-360*60)<1.01
samples=[]
for i in [0,17,91,137,181,192,300,441,2700,5400,10800,16200,21578,21600]:
    scene.frame_set(first+i)
    bpy.context.view_layer.update()
    web=actor.matrix_world.translation
    wheelbase=(axles[1].matrix_world.translation-axles[0].matrix_world.translation).length
    assert abs(wheelbase-1.274)<.0001,(i,wheelbase)
    weights=[k.value for k in list(legs.data.shape_keys.key_blocks)[1:]]
    assert abs(sum(weights)-1)<.0015,(i,sum(weights))
    wink=blink.data.shape_keys.key_blocks[1].value
    # Use the passenger's own action in the moving bicycle frame.
    cup=actor.matrix_world.inverted() @ bowl.matrix_world
    bounds=[Vector(c) for c in bowl.bound_box]
    center=cup @ (sum(bounds,Vector())/8)
    up=(food.matrix_world.to_quaternion() @ Vector((0,0,1)))
    samples.append(dict(frame=first+i,location=list(web),blink=wink,wheelbase=wheelbase,
        pose=weights.index(max(weights)),jaw=jaw.value,cup=center.z,level=up.z,
        rider=list(kid.rotation_quaternion),fluke=list(tail.rotation_quaternion),
        little=[k.value for k in list(small_blink)[1:]]))
print('Samples',samples,flush=True)
assert (Vector(samples[0]['location'])-Vector(samples[-1]['location'])).length<.0002
assert (Vector(samples[0]['location'])-Vector(samples[10]['location'])).length>388
assert abs(samples[5]['jaw']-samples[7]['jaw'])>.8
assert samples[2]['blink']>.98 and samples[3]['blink']<.25
assert samples[4]['little'][0]>.98 and samples[2]['little'][0]<.04
assert min(row['level'] for row in samples)>.99999
assert samples[0]['cup']-samples[3]['cup']>.2
for name in ('rider','fluke'):
    q=Quaternion(samples[0][name])
    assert max(q.rotation_difference(Quaternion(row[name])).angle for row in samples)>.15,name
assert len({sample['pose'] for sample in samples})>=6
print('Blender animation imported',len(scene.objects),'objects',len(bpy.data.shape_keys),'shape key sets',len(samples),'poses OK')
if len(args)>1:
    Path(args[1]).write_text(json.dumps(dict(first=first,samples=samples),indent=2)+'\n')
