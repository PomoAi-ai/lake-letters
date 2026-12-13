"""Bicycle linkage in Blender metres. Export one cyclic deformation for the seamless tights."""
def pedal_rig(s):
    return 'pedalR' if s<0 else 'pedalL'

def drive_rig(obj,group_id):
    while obj is not None:
        if 'rig' in obj:
            return obj['rig']
        obj=obj.parent
    return ''

def pedal_pose(s,phase):
    # Phase zero is the sculpted pose. The opposite leg follows exactly half a turn later.
    p=CRANK+M.Rotation(phase,3,'Y')@(pedal(s)-CRANK)
    angle=pitch(s)+.5*(pitch(-s)-pitch(s))*(1-cos(phase))
    hip=HIP+Y*(s*.081)
    ankle=p+M.Rotation(angle,3,'Y')@V((-.086,.002*s,.092))
    d=ankle-hip
    reach=d.length
    along=(reach*reach+THIGH**2-SHIN**2)/(2*reach)
    forward=V((-d.z,0,d.x)).normalized()
    knee=hip+d*(along/reach)+sqrt(THIGH**2-along**2)*forward
    shin=M.Rotation(-angle,3,'Y')@(knee-ankle)
    return (hip,knee,ankle),(knee.z,shin.x/shin.z,-shin.y/shin.z)

def bake_drive():
    import numpy as np
    from base64 import b64encode

    ob=next(o for o in G[BODY].objects if o.get('rig')=='legs')
    source=ob.data
    rest=data_array(source.vertices,'co',3,np.float32)
    graph=bpy.context.evaluated_depsgraph_get()
    positions,normals,posture=[],[],[]
    def pose(coords):
        source.vertices.foreach_set('co',coords.ravel())
        source.update()
        graph.update()
    try:
        for phase in angles(24):
            right,contact=pedal_pose(-1,phase)
            left,_=pedal_pose(1,phase)
            points,_=trouser_mesh({-1:right,1:left})
            pose(np.array(points,dtype=np.float32))
            mesh=ob.evaluated_get(graph).data
            if mesh.normals_domain!='POINT':
                raise ValueError('Leg cache requires smooth point normals')
            positions.append(data_array(mesh.vertices,'co',3,np.float32))
            normals.append(data_array(mesh.vertices,'normal',3,np.float32))
            posture.append(contact)
    finally:
        pose(rest)

    # Batches are Y up and have not reordered any of the smooth trouser vertices.
    def packed(frames,scale,dtype):
        xyz=frames[:,:,[0,2,1]]
        xyz[:,:,2]*=-1
        return b64encode(np.rint(xyz*scale).astype(dtype).tobytes()).decode('ascii')
    positions=np.stack(positions)
    scale=32767/float(np.max(np.abs(positions)))
    delta=pedal(-1)-CRANK
    return dict(crank=[CRANK.x,CRANK.z],offset=[delta.x,delta.z],
                hubs=[XF,XR,RW],pitch=[pitch(-1),pitch(1)],posture=posture,
                unit=1/scale,positions=packed(positions,scale,'<i2'),
                normals=packed(np.stack(normals),127,'i1'))
