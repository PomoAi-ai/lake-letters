"""Evaluate modifiers once. Coalesce static draw calls without losing part or pigment data."""
from collections import defaultdict
import json, struct
import numpy as np

def data_array(collection, prop, n, kind):
    a=np.empty(len(collection)*n,dtype=kind)
    collection.foreach_get(prop,a)
    return a.reshape(-1,n)

def motion_group(ob,part):
    if part==10:return drive_rig(ob,part)
    if part>6:return ''
    if part==2:
        parent=ob.parent.name
        if parent.startswith('Long curls'):return 'locks'
        if parent.startswith('Flying ribbons'):return 'ribbons'
        return 'head'
    if part==3:return ob.get('rig','head')
    rig=drive_rig(ob,part)
    return rig or ('body' if part==1 else 'frame')

def face_space(name='Rider · eyes on the road'):
    xyz=np.eye(4)
    xyz[:3,:3]=((1,0,0),(0,0,1),(0,-1,0))
    return xyz@np.asarray(bpy.data.objects[name].matrix_world)

# Offsets are stored in Blender as editable relative shape keys. Export
# the very same vertices on which the native blink and smile were sculpted.
facial_offsets=defaultdict(list)
comb_map=defaultdict(list)
def face_offsets(rig,name,coords):
    delta=np.concatenate(facial_offsets[rig,name])
    assert len(delta)==len(coords) and .0001<np.abs(delta).max()<.05,(rig,name)
    packed=np.zeros((len(coords),4),dtype='<i2')
    packed[:,:3]=np.rint(delta*(32767/.05))
    return packed

def batches():
    facial_offsets.clear()
    comb_map.clear()
    grouped=defaultdict(list)
    graph=bpy.context.evaluated_depsgraph_get()
    z_to_y=np.array(((1.,0.,0.),(0.,0.,1.),(0.,-1.,0.)))
    for group_name in RIDER+(LAKE,GARDEN,VILLAGE,BOATS):
        group_id=int(group_name[:2])
        for obj in G[group_name].objects:
            if obj.type!='MESH':continue
            ob=obj.evaluated_get(graph)
            mesh=ob.data
            mt=z_to_y@np.array(ob.matrix_world)[:3]
            raw=data_array(mesh.vertices,'co',3,np.float32)
            coords=raw@mt[:,:3].T+mt[:,3]
            color=None
            layer=mesh.color_attributes.get('Pigment')
            if layer:
                assert layer.domain=='POINT',obj.name
                color=data_array(layer.data,'color',4,np.float32)
            # Split only the corners with different hard normals (saddle hardware, buildings).
            if mesh.normals_domain=='POINT':
                normals=data_array(mesh.vertices,'normal',3,np.float32)
                indices=data_array(mesh.loop_triangles,'vertices',3,np.int32)
            else:
                v=data_array(mesh.loops,'vertex_index',1,np.int32).ravel()
                n=data_array(mesh.corner_normals,'vector',3,np.float32)
                codes=np.rint((n+1)*126).astype(np.int64)
                key=v.astype(np.int64)*16777216+codes[:,0]+256*codes[:,1]+65536*codes[:,2]
                _,take,restore=np.unique(key,return_index=True,return_inverse=True)
                normals=n[take]
                coords=coords[v[take]]
                if color is not None:color=color[v[take]]
                indices=restore[data_array(mesh.loop_triangles,'loops',3,np.int32)]
            normals=normals@np.linalg.inv(mt[:,:3])
            normals/=np.maximum(1e-10,np.linalg.norm(normals,axis=1,keepdims=True))
            assert len(mesh.materials)==1, (obj.name,len(mesh.materials))
            key=(group_id,mesh.materials[0].name,color is not None,tuple(obj.get('screened',())),motion_group(obj,group_id))
            if group_id in (2,3) and 'Comb' in mesh.attributes:
                dirs=data_array(mesh.attributes['Comb'].data,'vector',3,np.float32)
                if mesh.normals_domain!='POINT':dirs=dirs[v[take]]
                comb_map[key[-1],key[1]].append(np.c_[dirs,np.full(len(dirs),obj['light'])])
            if group_id==3 and obj.data.shape_keys:
                shape=obj.data.shape_keys.key_blocks[1]
                change=data_array(shape.data,'co',3,np.float32)-raw
                if mesh.normals_domain!='POINT':change=change[v[take]]
                facial_offsets[key[-1],key[1]].append(change@mt[:,:3].T)
            grouped[key].append((coords,normals,color,indices))
        print('EVALUATED',group_name,len(grouped),flush=True)
    return grouped

def shade_sculpture(groups):
    """Bake short-range contact colour from nearby geometry into the glTF vertices."""
    from mathutils.bvhtree import BVHTree
    import time
    start=time.monotonic()
    # Two sides are handled explicitly on the ribbons, finger webs and dress hems.
    n=48
    points=[]
    for i in range(n):
        y=(i+.5)*2/n-1
        r=sqrt(1-y*y)
        points.append(V((r*cos(i*2.399963),y,r*sin(i*2.399963))))
    def build(keys):
        positions,faces=[],[]
        count=0
        for key in keys:
            for pos,_,_,idx in groups[key]:
                positions.append(pos.astype(np.float32))
                faces.append(idx+count)
                count+=len(pos)
        return BVHTree.FromPolygons(np.concatenate(positions).tolist(),np.concatenate(faces).tolist(),all_triangles=True)

    def ambient(position,normal,reach):
        origin=position+normal*.00019
        total=blocked=0
        for d in points:
            weight=normal.dot(d)
            if weight<.065:continue
            total+=weight
            depth=ray(origin,d,reach)[3]
            if depth is not None:
                blocked+=weight*(1-depth/reach)**2
        return blocked/max(total,1)

    keys=[k for k in groups if k[0]<=6 and not k[1].startswith("Filaments")]
    tree=build(keys)
    ray=tree.ray_cast
    for key in keys:
        group_id,name,tinted,_,rig=key
        if group_id==3 and name!='Apricot porcelain':continue
        strength,reach={1:(.59,.051),2:(.462,.053),3:(.29,.028),4:(.57,.041),5:(.5,.032),6:(.67,.035)}[group_id]
        if group_id==1 and name=='Apricot porcelain':strength,reach=.73,.023
        if group_id==2 and ('petal' in name or 'pollen' in name):reach=.019
        touched=[]
        for pos,norm,color,idx in groups[key]:
            occlusion=np.empty(len(pos),dtype=np.float32)
            for i,(p,no) in enumerate(zip(pos.tolist(),norm.tolist())):
                point,normal=V(p),V(no)
                value=ambient(point,normal,reach)
                if value>.65:
                    value=min(value,ambient(point,-normal,reach))
                occlusion[i]=value
            if color is None:color=np.ones((len(pos),4),dtype=np.float32)
            # Smooth small sampling changes along the mesh without crossing hard edges.
            a,b,c=idx.T
            for _ in range(2):
                neighbors=np.zeros_like(occlusion)
                np.add.at(neighbors,a,occlusion[b]+occlusion[c])
                np.add.at(neighbors,b,occlusion[a]+occlusion[c])
                np.add.at(neighbors,c,occlusion[a]+occlusion[b])
                weight=np.maximum(2*np.bincount(idx.ravel(),minlength=len(pos)),1)
                occlusion=occlusion*.53+.47*neighbors/weight
            cast=np.array((.85,1.,1.05)) if group_id<=3 else np.array((.96,1.,.98))
            color[:,:3]*=1.-(strength*occlusion[:,None])*cast
            touched.append((pos,norm,color,idx))
        groups[key]=touched
        print('CONTACT',group_id,name,round(time.monotonic()-start,1),flush=True)


def export_glb(groups,path,last_group,performance):
    doc={'asset':{'version':'2.0','generator':'湖光来信 · Lake Letters'},
         'extensionsRequired':['KHR_mesh_quantization'],'extensionsUsed':['KHR_mesh_quantization','KHR_materials_unlit'],
         'buffers':[],'bufferViews':[],'accessors':[],'materials':[],'meshes':[],'nodes':[],
         'scenes':[{'name':'Lake Letters','nodes':[]}],'scene':0}
    if last_group==10:doc['scenes'][0]['extras']=performance
    buf=bytearray()
    angles_yup=RIDER+(LAKE,GARDEN,VILLAGE,BOATS)
    for i,name in enumerate(angles_yup[:last_group]):
        doc['scenes'][0]['nodes'].append(i)
        doc['nodes'].append(dict(name=name,children=[],extras={'part':i+1}))
    def attribute(arr,component,channels,normalized=False,position=False):
        n=len(arr)
        item={'buffer':0,'byteOffset':len(buf),'byteLength':arr.nbytes,'target':34963 if channels==1 else 34962}
        if channels>1 and arr.shape[1]!=channels:item['byteStride']=arr.strides[0]
        rec={'bufferView':len(doc['bufferViews']),'componentType':component,'count':n,'type':'SCALAR' if channels==1 else 'VEC'+str(channels)}
        if normalized:rec['normalized']=True
        if position:
            rec['min']=arr[:,:3].min(axis=0).tolist()
            rec['max']=arr[:,:3].max(axis=0).tolist()
        doc['bufferViews'].append(item)
        doc['accessors'].append(rec)
        buf.extend(arr.tobytes())
        buf.extend(b'\0'*(-len(buf)%4))
        return len(doc['accessors'])-1
    material_indices={}
    triangles=0
    for (group_id,material_name,tinted,screened,rig),pieces in sorted(groups.items()):
        if group_id>last_group:continue
        ma=bpy.data.materials[material_name]
        if material_name not in material_indices:
            material_indices[material_name]=len(doc['materials'])
            bsdf=ma.node_tree.nodes['Principled BSDF'].inputs
            color=[1.,1.,1.,1.] if tinted else list(ma.diffuse_color)
            pbr=dict(baseColorFactor=color,roughnessFactor=bsdf['Roughness'].default_value,metallicFactor=bsdf['Metallic'].default_value)
            material=dict(name=material_name,pbrMetallicRoughness=pbr,doubleSided=True)
            if material_name in PORTRAIT_INKS:
                material['extensions']={'KHR_materials_unlit':{}}
            doc['materials'].append(material)
        pos=np.concatenate([x[0] for x in pieces])
        norm=np.concatenate([x[1] for x in pieces])
        running=0
        indices=[]
        for xyz,_,_,ii in pieces:
            indices.append(ii+running)
            running+=len(xyz)
        idx=np.concatenate(indices)
        assert len(pos)>0 and idx.min()>=0 and idx.max()<len(pos) and np.isfinite(pos).all()
        triangles+=len(idx)
        name='%02d %s'%(group_id,material_name)
        node={'mesh':len(doc['meshes']),'name':name,'extras':{'part':group_id}}
        if rig:node['extras']['rig']=rig
        if screened:node['extras']['screened']=screened
        # Each batch has an independent local range. Keep original floats if a detail would vanish.
        lo,hi=pos.min(axis=0),pos.max(axis=0)
        center=(hi+lo)*.5
        extent=float(np.max(hi-lo))*.5
        xyz=np.rint((pos-center)*(32767./extent)).astype(np.int32)
        a,b,c=xyz[idx].transpose(1,0,2)
        collapsed=np.any(np.all(np.cross((b-a).astype(np.int64),c-a)==0,axis=1))
        if collapsed:
            p=attribute(pos.astype('<f4'),5126,3,position=True)
        else:
            node.update(translation=center.tolist(),scale=[extent]*3)
            packed=np.zeros((len(xyz),4),dtype='<i2')
            packed[:,:3]=xyz
            p=attribute(packed,5122,3,True,True)
        encoded=np.zeros((len(pos),4),dtype=np.int8)
        encoded[:,:3]=np.rint(norm*127)
        attrs={'POSITION':p,'NORMAL':attribute(encoded,5120,3,True)}
        if pieces[0][2] is not None:
            colors=np.concatenate([x[2] for x in pieces])
            if material_name in PORTRAIT_INKS:
                attrs['COLOR_0']=attribute(np.rint(np.clip(colors,0,1)*65535).astype('<u2'),5123,4,True)
            else:
                attrs['COLOR_0']=attribute(np.rint(np.clip(colors,0,1)*255).astype('u1'),5121,4,True)
        if (rig,material_name) in comb_map:
            field=np.concatenate(comb_map[rig,material_name])
            assert len(field)==len(pos)
            comb=np.rint(field*32767.).astype('<i2')
            attrs['_COMB']=attribute(comb,5122,4,True)
        if (rig,material_name) in facial_offsets:
            attrs['_FOLD']=attribute(face_offsets(rig,material_name,pos),5122,3,True)
        small=len(pos)<65535
        i=attribute(idx.ravel().astype('<u2' if small else '<u4'),5123 if small else 5125,1)
        doc['meshes'].append(dict(name=name,primitives=[dict(attributes=attrs,indices=i,material=material_indices[material_name])]))
        doc['nodes'][group_id-1]['children'].append(len(doc['nodes']))
        doc['nodes'].append(node)
    doc['buffers'].append({'byteLength':len(buf)})
    header=json.dumps(doc,ensure_ascii=False,separators=(',',':')).encode()
    header+=b' '*(-len(header)%4)
    with path.open('wb') as out:
        out.write(struct.pack('<4s4I',b'glTF',2,len(header)+len(buf)+28,len(header),0x4e4f534a))
        out.write(header)
        out.write(struct.pack('<I4s',len(buf),b'BIN\0'))
        out.write(buf)
    print('EXPORTED',path.name,triangles,'triangles',len(doc['meshes']),'batches',len(buf),'bytes',flush=True)

def export_files():
    native=OUT/'Lake-Letters.blend'
    full=OUT/'scene.glb'
    figure=OUT/'Claude-Ride.glb'
    for path in (native,full,figure):
        if path.exists():raise FileExistsError(f'请选择新的输出目录，已有 {path}')
    bpy.ops.object.select_all(action='DESELECT')
    bpy.ops.wm.save_as_mainfile(filepath=str(native),compress=True,check_existing=False)
    groups=batches()
    performance=dict(groom=groom_data(),fleet=BOAT_FLEET,plantings=PLANTINGS,road=waypoints(),drive=bake_drive(),portrait=face_space().T.ravel().tolist(),
                     passenger=face_space('Sea breeze · portrait').T.ravel().tolist(),picnic=picnic_rig())
    shade_sculpture(groups)
    export_glb(groups,full,10,performance)
    export_glb(groups,figure,6,None)
