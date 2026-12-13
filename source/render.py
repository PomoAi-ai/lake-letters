"""Render the saved scene, its detail cameras and a transparent cutout."""
from pathlib import Path
import bpy, json, sys, time
from mathutils import Vector

if not bpy.app.background:
    raise RuntimeError('请用独立的 Blender 后台进程渲染。')
params=sys.argv[sys.argv.index('--')+1:]
source=Path(params[0]).resolve(strict=True)
device=params[1]
if device not in ('CPU','METAL'):
    raise ValueError('请指定 CPU 或 METAL')
dest=Path(params[2]).resolve()
dest.mkdir(exist_ok=True,parents=True)
checks=dest
gpu=device=='METAL'
processor='CPU'
bpy.ops.wm.open_mainfile(filepath=str(source),load_ui=False,use_scripts=False)
if gpu:
    prefs=bpy.context.preferences.addons['cycles'].preferences
    prefs.compute_device_type='METAL'
    prefs.refresh_devices()
    for d in prefs.devices:d.use=d.type=='METAL'
    processor=', '.join(d.name for d in prefs.devices if d.use)
    if not processor:raise RuntimeError('Metal 不可用，请改用 CPU 参数。')
print('Device',processor,flush=True)

records=[]
def shot(sc,cam,path,w,h,spp):
    bpy.context.window.scene=sc
    sc.camera=sc.objects[cam]
    sc.render.engine='CYCLES'
    sc.render.threads_mode='FIXED'
    sc.render.threads=2
    sc.render.use_persistent_data=True
    sc.render.resolution_percentage=100
    sc.render.resolution_x=w
    sc.render.resolution_y=h
    sc.render.image_settings.file_format='PNG'
    sc.render.image_settings.color_mode='RGBA' if sc.render.film_transparent else 'RGB'
    sc.render.image_settings.color_depth='8'
    sc.render.filepath=str(path)
    sc.cycles.device='GPU' if gpu else 'CPU'
    sc.cycles.use_adaptive_sampling=True
    sc.cycles.adaptive_threshold=.014 if spp>=48 else .032
    sc.cycles.adaptive_min_samples=min(12,spp)
    sc.cycles.samples=spp
    sc.cycles.use_denoising=True
    sc.cycles.denoiser='OPENIMAGEDENOISE'
    sc.cycles.denoising_use_gpu=gpu
    sc.cycles.denoising_quality='HIGH'
    sc.cycles.denoising_input_passes='RGB_ALBEDO_NORMAL'
    sc.cycles.denoising_prefilter='ACCURATE'
    t=time.monotonic()
    result=bpy.ops.render.render(scene=sc.name,write_still=True)
    if 'FINISHED' not in result or not path.is_file():raise RuntimeError(str(path))
    dt=round(time.monotonic()-t,2)
    print('SHOT',cam,path.name,dt,flush=True)
    records.append(dict(file=str(path.relative_to(dest)),camera=cam,scene=sc.name,
        resolution=[w,h],max_samples=spp,threshold=sc.cycles.adaptive_threshold,frame=sc.frame_current,
        transform=sc.view_settings.view_transform,exposure=round(sc.view_settings.exposure,3),seconds=dt))
    log=dict(source=source.name,blender=bpy.app.version_string,engine='Cycles',device=device,
        processor=processor,threads=2,denoising='OpenImageDenoise high / accurate / albedo + normal',
        renders=records)
    (checks/('渲染-'+source.stem+'.json')).write_text(json.dumps(log,indent=2,ensure_ascii=False)+'\n')

ride,overview=bpy.data.scenes
def aperture(name,fstop,point):
    c=ride.objects[name]
    c.data.dof.aperture_fstop=fstop
    c.data.dof.focus_distance=(Vector(point)-c.location).length

aperture('A · Lakeside',3.6,(.12,-.08,1.25))
aperture('B · Smile',5.6,(.058,-.06,1.548))
aperture('E · Reading basket',8.0,(.582,-.094,.944))
shot(ride,'A · Lakeside',dest/'01-湖光来信.png',3200,2000,96)
shot(ride,'B · Smile',dest/'02-迎风.png',2480,1654,96)
shot(ride,'E · Reading basket',dest/'03-花与书.png',2240,1494,72)
shot(overview,'C · Lake circuit',dest/'04-环湖.png',2880,1800,80)
bpy.context.window.scene=ride
for group in ride.collection.children:
    if int(group.name[:2]) in (7,8,9,10,11): group.hide_render=True
ride.render.film_transparent=True
camera=ride.objects['A · Lakeside']
camera.data.dof.use_dof=False
camera.data.lens*=3.139/2.494
camera.rotation_euler=(Vector((-.154,0,.883))-camera.location).to_track_quat('-Z','Y').to_euler()
shot(ride,camera.name,dest/'05-透明骑手与自行车.png',2640,2640,80)
