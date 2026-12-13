"""Check the saved quad meshes and cameras independently of the authoring scene."""
from pathlib import Path
import sys
import json
import bpy
import numpy as np
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view

if not bpy.app.background:
    raise RuntimeError('请在独立后台进程中检查文件。')
path = Path(sys.argv[sys.argv.index('--')+1]).resolve(strict=True)
report = Path(sys.argv[sys.argv.index('--')+2]).resolve()
bpy.ops.wm.open_mainfile(filepath=str(path), load_ui=True, use_scripts=False)
assert len(bpy.data.scenes) == 2 and len(bpy.data.images) >= 12
assert not bpy.data.libraries
results = {}
for scene, actor in zip(sorted(bpy.data.scenes, key=lambda sc: sc.name), ('claude','ds')):
    bpy.context.window.scene = scene
    data = json.loads((report.parent / (actor+'-shell.json')).read_text())
    stats = data['stats']
    face, = [obj for obj in scene.objects if obj.type=='MESH']
    mesh = face.data
    points = np.empty(len(mesh.vertices)*3, dtype=np.float32)
    mesh.vertices.foreach_get('co', points)
    expected = np.fromfile(report.parent.parent/'cache'/(actor+'-head.f32'), dtype='<f4')
    assert len(points)==3*stats['vertices'] and np.array_equal(points, expected)
    quads = sum(1 for f in mesh.polygons if len(f.vertices)==4)
    assert 2*quads + len(mesh.polygons)-quads == stats['triangles']
    assert len(scene.timeline_markers)==6 and len(scene.objects)==7
    assert scene.frame_start==1 and scene.frame_end==6
    views = {}
    # Horizontal and vertical screen directions, read in standard Blender axes.
    X, Y, Z = Vector((1,0,0)), Vector((0,1,0)), Vector((0,0,1))
    for frame, (right, up) in enumerate([(X,Z),(-X,Z),(Y,Z),(-Y,Z),(X,Y),(X,-Y)],1):
        scene.frame_set(frame)
        bpy.context.view_layer.update()
        marker, = [m for m in scene.timeline_markers if m.frame==frame]
        cam = marker.camera
        assert scene.camera==cam, (actor,frame,scene.camera.name)
        assert cam.data.type=='ORTHO' and abs(cam.data.ortho_scale-.352)<1e-6
        assert abs(cam.location.length-5.4)<1e-5 and not cam.data.show_background_images
        bg, = cam.data.background_images
        assert bg.image.packed_file is not None and list(bg.image.size)==[1792,1792]
        def screen(point):
            return np.array(world_to_camera_view(scene, cam, point))[:2]
        assert np.allclose(screen(Vector()), [.5,.5], atol=2e-6, rtol=0)
        assert np.allclose(screen(.088*right), [.75,.5], atol=2e-6, rtol=0)
        assert np.allclose(screen(.088*up), [.5,.75], atol=2e-6, rtol=0)
        views[marker.name] = {'frame':frame, 'reference':bg.image.name, 'span_mm':round(1000*cam.data.ortho_scale)}
    results[actor] = {'vertices':len(mesh.vertices), 'quads':quads, 'views':views}
    print(actor,len(mesh.vertices),'vertices,',quads,'quads,',len(views),'camera views')
report.write_text(json.dumps(results, indent=2, ensure_ascii=False)+'\n')
