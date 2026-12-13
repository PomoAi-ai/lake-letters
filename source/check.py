"""Read one completed model in a fresh Blender process and measure its geometry."""
import bpy, json, sys, time
from pathlib import Path
import numpy as np

start=time.monotonic()
if not bpy.app.background:
    raise RuntimeError('请在独立后台进程中检查文件。')
path=Path(sys.argv[sys.argv.index('--')+1]).resolve(strict=True)
report_dir=Path(sys.argv[sys.argv.index('--')+2]).resolve()
report_dir.mkdir(exist_ok=True,parents=True)
full=path.name=='scene.glb'
native=path.suffix=='.blend'
bpy.ops.wm.read_factory_settings(use_empty=True)
if native:
    bpy.ops.wm.open_mainfile(filepath=str(path),load_ui=True,use_scripts=False)
elif path.suffix=='.glb':
    bpy.ops.import_scene.gltf(filepath=str(path))
else:
    raise ValueError(path)
scene=bpy.context.scene
bpy.context.view_layer.update()
dg=bpy.context.evaluated_depsgraph_get()
r={'file':path.name,'blender':bpy.app.version_string,'scenes':len(bpy.data.scenes),
   'objects':len(scene.objects),'materials':len(bpy.data.materials)}
if native:
    cameras={s.name:s.camera.name for s in bpy.data.scenes}
    assert list(cameras.values())==['A · Lakeside','C · Lake circuit'],cameras
    assert '从这里开始.txt' in bpy.data.texts
    assert all(s.frame_start==s.frame_end==1 for s in bpy.data.scenes)
    for s in bpy.data.scenes:
        assert ('11 | Horizon · Alps' in s.collection.children)==s.name.startswith('01')
        assert s.objects['Promenade']==scene.objects['Promenade']
        assert s.objects['Turquoise lake']==scene.objects['Turquoise lake']
    assert any(im.name in ('alps.png', 'alps.webp') and im.packed_file for im in bpy.data.images)
    lenses=sorted(o.name for o in scene.objects if o.type=='CAMERA')
    assert all(any(n.startswith(k+' ·') for n in lenses) for k in 'LMN')
    space=next(a.spaces.active for a in bpy.context.screen.areas if a.type=='VIEW_3D')
    assert space.shading.light=='FLAT' and space.shading.color_type=='VERTEX'
    r.update(cameras=cameras,frame=scene.frame_current,lenses=lenses,viewport=space.shading.color_type)
else:
    assert len(bpy.data.scenes)==1
assert not any(im.source=='FILE' and not im.packed_file for im in bpy.data.images)
assert not bpy.data.libraries

def buffer(items,field,n,dtype):
    data=np.empty(len(items)*n,dtype=dtype)
    items.foreach_get(field,data)
    return data.reshape(-1,n)

def tone_delta(me):
    # A jump in the stored pigment at the temple used to leave a visible
    # diagonal seam on the jaw. Test neighbouring samples in linear RGB.
    layer=me.color_attributes.active_color
    rgba=buffer(layer.data,'color',4,np.float32)
    if layer.domain=='CORNER':
        by_vertex=np.empty((len(me.vertices),4),np.float32)
        by_vertex[buffer(me.loops,'vertex_index',1,np.int32).ravel()]=rgba
        rgba=by_vertex
    a,b=buffer(me.edges,'vertices',2,np.int32).T
    return float(np.max(np.abs(rgba[a,:3]-rgba[b,:3])))

def check_path(me):
    # A connected strip with two closed boundary loops follows the lake shore.
    edges=buffer(me.loops,'edge_index',1,np.int32).ravel()
    uses=np.bincount(edges,minlength=len(me.edges))
    assert set(uses)=={1,2}
    verts=buffer(me.edges,'vertices',2,np.int32)
    def components(pairs,ring):
        graph={}
        for u,v in pairs.tolist():
            graph.setdefault(u,[]).append(v)
            graph.setdefault(v,[]).append(u)
        if ring:assert all(len(x)==2 for x in graph.values())
        sizes=[]
        while graph:
            stack=[next(iter(graph))]
            n=0
            while stack:
                i=stack.pop()
                if i in graph:
                    n+=1
                    stack.extend(graph.pop(i))
            sizes.append(n)
        return sizes
    assert components(verts,False)==[len(me.vertices)]
    loops=components(verts[uses==1],True)
    assert len(loops)==2,loops
    return loops

def stats():
    return dict(meshes=0,vertices=0,triangles=0,zero_area_triangles=0,loose_vertices=0,
                minimum=np.full(3,np.inf),maximum=np.full(3,-np.inf))

groups={'rider_and_bike':stats(),'lake_with_rider':stats(),'whole_import':stats()}
issues=[]
wheel_centres=[]
for ob in scene.objects:
    if ob.type!='MESH':continue
    ev=ob.evaluated_get(dg)
    me=ev.data
    assert me.vertices and me.polygons and me.materials and all(me.materials),ob.name
    if 'apricot cel' in ob.active_material.name:
        r['max_face_edge_linear_rgb_delta']=tone_delta(me)
    co=buffer(me.vertices,'co',3,np.float32).astype(np.float64)
    matrix=np.array(ev.matrix_world)
    world=co@matrix[:3,:3].T+matrix[:3,3]
    assert np.isfinite(world).all(),ob.name
    lo,hi=world.min(axis=0),world.max(axis=0)
    faces=buffer(me.loop_triangles,'vertices',3,np.int32)
    assert faces.size and faces.min()>=0 and faces.max()<len(co),ob.name
    a,b,c=world[faces].transpose(1,0,2)
    zero=int(np.count_nonzero(~np.any(np.cross(b-a,c-a),axis=1)))
    loose=int(np.count_nonzero(np.bincount(faces.ravel(),minlength=len(co))==0))
    if zero or loose:issues.append((ob.name,zero,loose))
    root=ob
    while root.parent:root=root.parent
    number=int(root.name.lstrip('_')[:2])
    for group,limit in zip(groups.values(),(6,10,13)):
        if number>limit:continue
        group['meshes']+=1
        group['vertices']+=len(co)
        group['triangles']+=len(faces)
        group['zero_area_triangles']+=zero
        group['loose_vertices']+=loose
        group['minimum']=np.minimum(group['minimum'],lo)
        group['maximum']=np.maximum(group['maximum'],hi)
    if ob.name.replace('_',' ') in ('Front tire','Rear tire'):
        assert abs(lo[2])<.0002 and abs(hi[2]-.66)<.0002,ob.name
        wheel_centres.append((lo+hi)/2)
    if not native and number==5 and 'Graphite tires' in ob.name:
        for direction in (-1,1):
            pts=world[world[:,0]*direction>.205]
            if not len(pts):continue
            centre=.5*(pts.min(axis=0)+pts.max(axis=0))
            assert abs(pts[:,2].min())<.0002
            assert abs(centre[2]-.33)<.0002
            wheel_centres.append(centre)
    if number==9:r['highest_building_m']=round(max(r.get('highest_building_m',0),float(hi[2])),3)
    if ob.name=='Turquoise lake' or (not native and number==7 and 'Aegean glaze' in ob.name):
        dims=hi-lo
        assert 568<dims[0]<647 and 390<dims[1]<449 and dims[2]<.001,dims
        r['water_span_m']=dims.round(5).tolist()
    if ob.name=='Promenade' or (not native and number==7 and 'Sun-washed sandy path' in ob.name):
        r['path_boundary_loops_vertices']=check_path(me)
        r['road_span_m']=(hi-lo).round(4).tolist()
        assert r['path_boundary_loops_vertices']==[4096,4096]
assert r['max_face_edge_linear_rgb_delta']<.04,r['max_face_edge_linear_rgb_delta']
assert len(wheel_centres)==2
r['wheelbase_m']=round(float(np.linalg.norm(wheel_centres[0]-wheel_centres[1])),5)
assert abs(r['wheelbase_m']-1.274)<.0002,wheel_centres
if native:
    assert 'path_boundary_loops_vertices' in r
elif not full:
    del groups['lake_with_rider']
if not native:
    assert len(bpy.data.objects)==groups['whole_import']['meshes']+(10 if full else 6),len(bpy.data.objects)
for group in groups.values():
    size=group.pop('maximum')-group.pop('minimum')
    group['dimensions_m']=size.round(5).tolist()
height=groups['rider_and_bike']['dimensions_m'][2]
assert 1.668<height<1.743,height
if native or full:
    assert 'water_span_m' in r and 'road_span_m' in r
    assert 34<r['highest_building_m']<70,r.get('highest_building_m')
if not native:
    assert groups['whole_import']['triangles']==groups['lake_with_rider' if full else 'rider_and_bike']['triangles']
r['geometry']=groups
r['issues']=issues
r['seconds']=round(time.monotonic()-start,2)
print('CHECK',r,flush=True)
(report_dir/(path.stem+'.json')).write_text(json.dumps(r,ensure_ascii=False,indent=2)+'\n')
if issues:raise ValueError(f'几何异常 {issues[:10]}')
