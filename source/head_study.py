"""Two editable anatomical studies with six registered ortho cameras each.
Run after proof/six.cjs. Work in a fresh background session, never in the open project.
"""
import json
from pathlib import Path
import sys

import bpy
import numpy as np
from mathutils import Matrix, Vector

ROOT = Path(__file__).resolve().parents[1]
NAMES = {'claude': 'Malar plane · philtrum · jaw', 'ds': 'DS · mochi cheeks'}
# X to screen right in the front portrait, -Y towards the nose, Z up.
DIRECTIONS = (
    ('front', '正面', (0, -1, 0), (0, 0, 1)),
    ('back', '背面', (0, 1, 0), (0, 0, 1)),
    ('side-left', '左侧', (1, 0, 0), (0, 0, 1)),
    ('side-right', '右侧', (-1, 0, 0), (0, 0, 1)),
    ('top', '正上方', (0, 0, 1), (0, 1, 0)),
    ('bottom', '正下方', (0, 0, -1), (0, -1, 0)),
)


def add_head(scene, actor, mesh, stats):
    # Indexing is unchanged by the GLB export. Replace only the vertex
    # positions on the local copy, so the original quad loops stay editable.
    points = np.fromfile(ROOT / 'cache' / (actor + '-head.f32'), dtype='<f4').reshape(-1, 3)
    if len(mesh.vertices) != len(points) or len(points) != stats['vertices']:
        raise ValueError('顶点顺序或数量不符，请重新拍摄头型六向。')
    extents = np.ptp(points, axis=0) * 1000
    if not np.allclose(extents, [stats[k] for k in ('width','depth','height')], atol=.006):
        raise ValueError('网格尺寸与正交实拍不一致')
    head = bpy.data.objects.new(scene.name + ' · 头壳', mesh)
    scene.collection.objects.link(head)
    if mesh.shape_keys:
        head.shape_key_clear()
    mesh.vertices.foreach_set('co', points.ravel())
    mesh.materials.clear()
    material = bpy.data.materials.new(scene.name + ' · 瓷')
    material.diffuse_color = (.75, .72, .65, 1.)
    mesh.materials.append(material)
    mesh.update()
    # The common frontal envelope stays available to the sculptor when
    # refining depth. The vertex group is a selection, not a geometry modifier.
    ids = np.arange(len(points)-2).reshape(-1, 352 if actor == 'ds' else 432)
    side = 258 if actor == 'ds' else 332
    rim = head.vertex_groups.new(name='正面轮廓 · XZ')
    rim.add(ids[:, [0, side]].ravel().tolist(), 1., 'REPLACE')
    head['mesh_source'] = 'Lake-Letters.blend'
    scene.view_layers[0].objects.active = head


def assign_cameras(scene, actor, data):
    cameras = bpy.data.collections.new(scene.name + ' · 正交机位')
    scene.collection.children.link(cameras)
    for n, (key, title, direction, up) in enumerate(DIRECTIONS, 1):
        match = data['cameras'][key]
        settings = bpy.data.cameras.new(actor + ' · ' + title)
        settings.type = 'ORTHO'
        settings.ortho_scale = match['span'] / 1000.
        settings.clip_start = .05
        settings.clip_end = 12.
        camera = bpy.data.objects.new(f'{actor} · {n:02} · {title}', settings)
        cameras.objects.link(camera)
        eye = Vector(direction)
        mat = Matrix((Vector(up).cross(eye), up, direction)).transposed().to_4x4()
        mat.translation = eye * 5.4
        # Cardinal half-turns must not drift through rounded Euler angles.
        camera.rotation_mode = 'QUATERNION'
        camera.matrix_world = mat
        camera.lock_location = camera.lock_rotation = camera.lock_scale = (True, True, True)
        picture = ROOT / '对照' / '六向' / (actor + '-shell') / (key + '.png')
        image = bpy.data.images.load(str(picture.resolve(strict=True)))
        image.name = camera.name + ' · 实拍'
        image.pack()
        image.filepath = '//../对照/六向/' + actor + '-shell/' + key + '.png'
        ref = settings.background_images.new()
        ref.image = image
        ref.frame_method = 'FIT'
        ref.display_depth = 'FRONT'
        ref.alpha = .35
        settings.show_background_images = False
        marker = scene.timeline_markers.new(title, frame=n)
        marker.camera = camera
        if n == 1:
            scene.camera = camera
    # Centre the sensor on the origin using the actual stored forward axis.
    # The float rotation can differ from the design vector by a fraction of
    # a micrometre over the throw of the camera.
    scene.view_layers[0].update()
    for camera in cameras.objects:
        camera.location = camera.matrix_world.col[2].xyz.normalized() * 5.4
    scene.frame_start, scene.frame_end = 1, len(DIRECTIONS)
    scene.frame_set(1)


def setup(scene, actor, mesh):
    data = json.loads((ROOT / '验收' / (actor+'-shell.json')).read_text())
    scene.name = ('01 · Claude 大小姐' if actor == 'claude' else '02 · 大肥鱼 DS 娘')
    scene.unit_settings.system = 'METRIC'
    scene.unit_settings.length_unit = 'MILLIMETERS'
    scene.render.engine = 'BLENDER_WORKBENCH'
    scene.render.resolution_x = scene.render.resolution_y = data['cameras']['front']['pixels']
    scene.render.resolution_percentage = 100
    scene.display.shading.color_type = 'MATERIAL'
    scene['time_s'] = data['seconds']
    add_head(scene, actor, mesh, data['stats'])
    assign_cameras(scene, actor, data)


def main():
    if not bpy.app.background:
        raise RuntimeError('请在独立的 Blender 后台进程中运行。')
    output = Path(sys.argv[sys.argv.index('--')+1]).resolve()
    if output.exists():
        raise FileExistsError(output)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.context.preferences.filepaths.file_preview_type = 'NONE'
    library = ROOT / 'models' / 'Lake-Letters.blend'
    with bpy.data.libraries.load(str(library), link=False) as (available, local):
        if not set(NAMES.values()).issubset(available.meshes):
            raise ValueError('完整 Blender 文件中缺少头壳')
        local.meshes = list(NAMES.values())
    active = bpy.context.scene
    setup(active, 'claude', local.meshes[0])
    setup(bpy.data.scenes.new('DS'), 'ds', local.meshes[1])
    text = bpy.data.texts.new('六个方向.txt')
    text.use_fake_user = True
    text.write('在场景列表选择角色。第 1 至 6 帧依次对应正面、背面、角色左侧、角色右侧、正上方和正下方。\n'
               '两个头壳均为独立可编辑副本。顶点取自网页的定格表情，保留原生四边形环线。\n'
               '摄影机属性中的背景图像可叠加同方向的实拍灰模。每张原图已内置，默认不叠加。\n'
               '回到网页的「独立人车」查看全部五官、头发和表情动画。')
    for area in bpy.context.screen.areas:
        if area.type == 'VIEW_3D':
            space = area.spaces.active
            space.overlay.show_overlays = False
            space.shading.type = 'SOLID'
            space.shading.color_type = 'MATERIAL'
            space.region_3d.view_distance = .55
            space.region_3d.view_location = (0., 0., 0.)
            space.region_3d.view_perspective = 'CAMERA'
            space.region_3d.view_camera_zoom = 6.
    bpy.context.view_layer.update()
    bpy.ops.wm.save_as_mainfile(filepath=str(output), compress=True, check_existing=False)


if __name__ == '__main__':
    main()
