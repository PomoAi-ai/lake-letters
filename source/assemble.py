def rider():
    running_gear()
    frame()
    basket()
    group(BODY)
    trousers()
    for s in (-1,1):
        arm_and_hand(s)
        boot(s)
    jacket()
    skirt()
    build_face()
    build_hair()
    whale_passenger()

PORTRAIT_INKS=('Silk skin · apricot cel','Silk skin · mochi','Amber iris · sunburst',
                 'Lagoon iris · milk glass','Lid ink · umber','Ink · cinnamon',
                 'Ink · black plum','Ink · rose tea','Micro hair · sable',
                 'Inner smile','Inner smile · strawberry','Peach stroke','Ink · cranberry')

def portrait_display():
    # In Workbench, show the painted irises instead of the solid material swatch.
    def flat_paint(shading):
        shading.light='FLAT'
        shading.color_type='VERTEX'
        shading.show_cavity=False
        shading.show_specular_highlight=False
        shading.show_object_outline=False

    for scene in bpy.data.scenes:
        flat_paint(scene.display.shading)
    for screen in bpy.data.screens:
        for area in screen.areas:
            if area.type=='VIEW_3D' and area.spaces.active.shading.type=='SOLID':
                flat_paint(area.spaces.active.shading)

    # Camera rays use the cheek and eye gradients. Reflections and indirect
    # illumination still use ordinary materials, so the faces do not cast light.
    for name in PORTRAIT_INKS:
        graph=bpy.data.materials[name].node_tree
        nodes=graph.nodes
        ink=nodes['Principled BSDF']
        pigment=ink.inputs['Base Color'].links[0].from_socket
        output=nodes['Material Output']
        output.location=(815,360)
        surface=nodes.new('ShaderNodeEmission')
        surface.label='Portrait pigment'
        surface.inputs['Strength'].default_value=1.41
        surface.location=(48,414)
        graph.links.new(pigment,surface.inputs['Color'])
        path=nodes.new('ShaderNodeLightPath')
        path.location=(304,766)
        mix=nodes.new('ShaderNodeMixShader')
        mix.location=(576,360)
        graph.links.new(path.outputs['Is Camera Ray'],mix.inputs[0])
        graph.links.new(ink.outputs[0],mix.inputs[1])
        graph.links.new(surface.outputs[0],mix.inputs[2])
        graph.links.new(mix.outputs[0],output.inputs['Surface'])

def assemble():
    rider()
    set_lights()
    landscape()
    harbour()
    town()
    headlands()
    grove()
    meadow()
    backdrop()
    gallery=sc.copy()
    # A background process has no second window to retain this scene on save.
    gallery.use_fake_user=True
    gallery.name='02 | 湖光来信 · 阿尔卑斯湖区'
    gallery.collection.children.unlink(G[BACK])
    gallery.camera=bpy.data.objects['C · Lake circuit']
    gallery.render.filepath='//湖光来信-全景.png'
    sc.camera=bpy.data.objects['A · Lakeside']
    sc.render.filepath='//湖光来信-骑行.png'
    if bpy.context.window:
        bpy.context.window.scene=sc
    assert G[BACK].name in sc.collection.children and G[BACK].name not in gallery.collection.children
    assert (pedal(-1)+pedal(1)-CRANK*2).length<1e-5
    for s in (-1,1):
        hip,knee,ankle=leg(s)
        assert abs((hip-knee).length-THIGH)<1e-5 and abs((knee-ankle).length-SHIN)<1e-5
    for area in bpy.context.screen.areas if bpy.context.screen else []:
        if area.type!='VIEW_3D':continue
        sp=area.spaces.active
        sp.overlay.show_overlays=False
        sp.shading.type='SOLID'
        v=sp.region_3d
        v.view_location=(0,0,1)
        v.view_distance=3.6
        v.view_perspective='CAMERA'
        v.view_camera_zoom=9
    portrait_display()
    txt=bpy.data.texts.new('从这里开始.txt')
    txt.use_fake_user=True
    txt.write('湖光来信 | 晴岚 · 双人环湖骑行\n\n场景 01 打开湖边的骑行特写。选择场景 02 查看完整环湖步道和湖区。\n两者共用同一套几何，改动会同步。物件按 01–06 两位角色、饭碗和单车，07–10 湖景分组。\nA 为主镜头，B 看人物，C 看湖湾，D 看侧面，E 看车篮，F 从后方看，G 看小镇，H 为方形构图，I 为开阔湖景，J 看后座大肥鱼，K 是双人近景。L、M、N 按顺序查看面朝左、面朝右和正面。\n实体视图使用平直照明和顶点颜色，便于核对脸颊和虹膜。前座下颌与嘴唇有同步的 Soft smile 形态键，眼皮、睫毛和虹膜有 Blink 形态键。\n这是动画的基准姿势，F12 运行 Cycles 渲染。网页读取同源几何、表情偏移、腿部 24 相位和环线，实时驱动整车与人物。可导入独立的 Circuit.glb 查看标准关键帧版。雾、雨、积雪、闪光的湖水与部分细发由网页实时绘制。无需外部图像或字体。\n')
    bpy.context.view_layer.update()

def selected(groups):
    bpy.ops.object.select_all(action='DESELECT')
    for label in groups:
        for ob in G[label].objects:ob.select_set(True)
