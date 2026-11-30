# Escena del escritorio para el hero (Blender como módulo de Python)
import bpy, math, sys, os
from mathutils import Vector

OUT = os.environ.get('OUT', '/home/claude/blend/render')
SAMPLES = int(os.environ.get('SAMPLES', '32'))
RES = int(os.environ.get('RES', '100'))
HERO = '/home/claude/frames/hero_target.png'
N = int(os.environ.get('N','120'))

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene

# ---------- materiales ----------
def mat(name, color=(0.5, 0.5, 0.5), rough=0.5, metal=0.0, emit=None, estr=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*color, 1)
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    if emit:
        b.inputs['Emission Color'].default_value = (*emit, 1)
        b.inputs['Emission Strength'].default_value = estr
    return m

def wood_mat():
    m = bpy.data.materials.new('wood'); m.use_nodes = True
    nt = m.node_tree; n = nt.nodes; l = nt.links
    b = n['Principled BSDF']
    tc = n.new('ShaderNodeTexCoord'); mp = n.new('ShaderNodeMapping')
    mp.inputs['Scale'].default_value = (1.0, 18.0, 1.0)
    l.new(tc.outputs['Object'], mp.inputs['Vector'])
    wv = n.new('ShaderNodeTexWave'); wv.wave_type = 'BANDS'; wv.bands_direction = 'Y'
    wv.inputs['Scale'].default_value = 2.2; wv.inputs['Distortion'].default_value = 9.0
    wv.inputs['Detail'].default_value = 6.0; wv.inputs['Detail Scale'].default_value = 1.4
    l.new(mp.outputs['Vector'], wv.inputs['Vector'])
    cr = n.new('ShaderNodeValToRGB')
    cr.color_ramp.elements[0].color = (0.16, 0.075, 0.03, 1)
    cr.color_ramp.elements[1].color = (0.42, 0.22, 0.10, 1)
    l.new(wv.outputs['Fac'], cr.inputs['Fac'])
    l.new(cr.outputs['Color'], b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = 0.38
    b.inputs['Coat Weight'].default_value = 0.25
    b.inputs['Coat Roughness'].default_value = 0.15
    return m

def slat_mat():
    m = bpy.data.materials.new('slat'); m.use_nodes = True
    nt = m.node_tree; n = nt.nodes; l = nt.links
    b = n['Principled BSDF']
    tc = n.new('ShaderNodeTexCoord'); mp = n.new('ShaderNodeMapping')
    mp.inputs['Scale'].default_value = (30.0, 30.0, 0.6)
    l.new(tc.outputs['Object'], mp.inputs['Vector'])
    wv = n.new('ShaderNodeTexWave'); wv.bands_direction = 'Z'
    wv.inputs['Scale'].default_value = 3; wv.inputs['Distortion'].default_value = 6
    l.new(mp.outputs['Vector'], wv.inputs['Vector'])
    cr = n.new('ShaderNodeValToRGB')
    cr.color_ramp.elements[0].color = (0.05, 0.03, 0.018, 1)
    cr.color_ramp.elements[1].color = (0.11, 0.065, 0.035, 1)
    l.new(wv.outputs['Fac'], cr.inputs['Fac'])
    l.new(cr.outputs['Color'], b.inputs['Base Color'])
    b.inputs['Roughness'].default_value = 0.55
    return m

M = dict(
    wall=mat('wall', (0.022, 0.022, 0.026), 0.9),
    wood=wood_mat(), slat=slat_mat(),
    black=mat('black', (0.018, 0.018, 0.02), 0.35),
    metal=mat('metal', (0.55, 0.55, 0.57), 0.28, 1.0),
    darkmetal=mat('darkmetal', (0.05, 0.05, 0.055), 0.3, 1.0),
    mat_=mat('deskmat', (0.06, 0.06, 0.065), 0.9),
    key=mat('key', (0.85, 0.84, 0.80), 0.45),
    keydark=mat('keydark', (0.09, 0.09, 0.10), 0.5),
    ceramic=mat('ceramic', (0.9, 0.88, 0.84), 0.12),
    speaker=mat('speaker', (0.07, 0.066, 0.062), 0.55),
    cone=mat('cone', (0.03, 0.03, 0.03), 0.7),
    shade=mat('shade', (0.02, 0.02, 0.022), 0.4, 0.6),
    bulb=mat('bulb', (1, 1, 1), 0.5, 0, (1.0, 0.78, 0.5), 30.0),
    led=mat('led', (0, 0, 0), 1, 0, (1.0, 0.32, 0.06), 14.0),
    plant=mat('plant', (0.05, 0.16, 0.06), 0.6),
    pot=mat('pot', (0.6, 0.55, 0.5), 0.8),
)

# pantalla: emisión pura con la captura de la web (Standard => colores exactos)
scr = bpy.data.materials.new('screen'); scr.use_nodes = True
n = scr.node_tree.nodes; l = scr.node_tree.links
for x in list(n): n.remove(x)
img = bpy.data.images.load(HERO); img.colorspace_settings.name = 'sRGB'
tx = n.new('ShaderNodeTexImage'); tx.image = img; tx.interpolation = 'Cubic'
em = n.new('ShaderNodeEmission'); em.inputs['Strength'].default_value = 1.0
gl = n.new('ShaderNodeBsdfGlossy'); gl.inputs['Roughness'].default_value = 0.08
fr = n.new('ShaderNodeLayerWeight'); fr.inputs['Blend'].default_value = 0.08
mx = n.new('ShaderNodeMixShader'); ad = n.new('ShaderNodeAddShader')
out = n.new('ShaderNodeOutputMaterial')
l.new(tx.outputs['Color'], em.inputs['Color'])
l.new(fr.outputs['Fresnel'], mx.inputs['Fac'])
# mezcla: emisión + un reflejo muy leve en ángulos rasantes
emx = n.new('ShaderNodeMixShader'); emx.inputs['Fac'].default_value = 0.0
l.new(em.outputs[0], ad.inputs[0])
holdout = n.new('ShaderNodeBsdfTransparent')
gmix = n.new('ShaderNodeMixShader')
l.new(fr.outputs['Fresnel'], gmix.inputs['Fac'])
l.new(holdout.outputs[0], gmix.inputs[1]); l.new(gl.outputs[0], gmix.inputs[2])
# el reflejo se suma solo con su peso de fresnel (en frontal ~0)
l.new(gl.outputs[0], ad.inputs[1])
ad2 = n.new('ShaderNodeAddShader')
l.new(em.outputs[0], ad2.inputs[0])
sm = n.new('ShaderNodeMixShader')
l.new(fr.outputs['Fresnel'], sm.inputs['Fac'])
bk = n.new('ShaderNodeEmission'); bk.inputs['Strength'].default_value = 0
l.new(bk.outputs[0], sm.inputs[1]); l.new(gl.outputs[0], sm.inputs[2])
l.new(sm.outputs[0], ad2.inputs[1])
l.new(ad2.outputs[0], out.inputs['Surface'])
M['screen'] = scr

# ---------- utilidades de geometría ----------
def box(name, size, loc, m, bevel=0.0, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot)
    o = bpy.context.object; o.name = name; o.scale = size
    bpy.ops.object.transform_apply(scale=True)
    if bevel:
        b = o.modifiers.new('b', 'BEVEL'); b.width = bevel; b.segments = 3
        b.limit_method = 'ANGLE'
    o.data.materials.append(m)
    bpy.ops.object.shade_smooth() if bevel else None
    return o

def cyl(name, r, d, loc, m, rot=(0, 0, 0), verts=48):
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=d, location=loc, rotation=rot, vertices=verts)
    o = bpy.context.object; o.name = name; o.data.materials.append(m)
    bpy.ops.object.shade_smooth()
    return o

# ---------- sala ----------
box('back', (6, 0.1, 4), (0, 0.75, 1.5), M['wall'])
box('floor', (6, 6, 0.1), (0, 0, -0.05), M['wall'])
box('sideL', (0.1, 6, 4), (-2.6, 0, 1.5), M['wall'])
box('sideR', (0.1, 6, 4), (2.6, 0, 1.5), M['wall'])
# panel de lamas detrás del monitor
PW, PH, PZ = 2.0, 1.15, 0.78
box('panel_back', (PW + 0.04, 0.02, PH), (0, 0.69, PZ + PH / 2), M['black'])
nsl = 34
for i in range(nsl):
    x = -PW / 2 + (i + 0.5) * PW / nsl
    box(f'slat{i}', (PW / nsl * 0.62, 0.035, PH), (x, 0.66, PZ + PH / 2), M['slat'], bevel=0.004)
# tira LED cálida detrás del panel (luz de acento)
box('led', (PW, 0.01, 0.012), (0, 0.70, PZ + PH + 0.01), M['led'])
box('led2', (PW, 0.01, 0.012), (0, 0.70, PZ - 0.01), M['led'])

# ---------- mesa ----------
DZ = 0.75
box('desk', (1.75, 0.8, 0.045), (0, 0.22, DZ - 0.0225), M['wood'], bevel=0.006)
for sx in (-0.82, 0.82):
    box('leg', (0.05, 0.7, 0.03), (sx, 0.22, 0.03), M['darkmetal'])
    box('legv', (0.05, 0.05, DZ - 0.06), (sx, 0.22, (DZ - 0.045) / 2 + 0.015), M['darkmetal'])
box('deskmat', (0.86, 0.36, 0.004), (0, -0.01, DZ + 0.002), M['mat_'], bevel=0.0015)

# ---------- monitor (pantalla 16:9) ----------
SW, SH = 0.80, 0.45
SY = 0.36
SZ = DZ + 0.17 + SH / 2           # centro de la pantalla
box('bezel', (SW + 0.016, 0.022, SH + 0.016), (0, SY + 0.011, SZ), M['black'], bevel=0.004)
box('backcase', (SW * 0.6, 0.03, SH * 0.55), (0, SY + 0.035, SZ - 0.02), M['black'], bevel=0.01)
bpy.ops.mesh.primitive_plane_add(size=1, location=(0, SY - 0.0005, SZ), rotation=(math.pi / 2, 0, 0))
screen = bpy.context.object; screen.name = 'screen'; screen.scale = (SW, SH, 1)
bpy.ops.object.transform_apply(scale=True)
screen.data.materials.append(M['screen'])
box('neck', (0.05, 0.03, 0.2), (0, SY + 0.06, DZ + 0.1), M['metal'], bevel=0.005)
box('base', (0.26, 0.17, 0.008), (0, SY + 0.0, DZ + 0.004), M['metal'], bevel=0.003)

# ---------- teclado ----------
KX, KY = 0.0, -0.04
box('kb', (0.36, 0.125, 0.018), (KX, KY, DZ + 0.013), M['darkmetal'], bevel=0.003)
cols, rows = 15, 5
kw = 0.36 / cols
for r in range(rows):
    for c in range(cols):
        mm = M['keydark'] if (c in (0, cols - 1) or r == 4) else M['key']
        box('k', (kw * 0.86, 0.125 / rows * 0.84, 0.009),
            (KX - 0.18 + (c + 0.5) * kw, KY - 0.0625 + (r + 0.5) * 0.125 / rows, DZ + 0.026), mm, bevel=0.0015)
# ratón
bpy.ops.mesh.primitive_uv_sphere_add(radius=1, location=(0.3, -0.03, DZ + 0.012), segments=48, ring_count=24)
ms = bpy.context.object; ms.scale = (0.032, 0.058, 0.02); ms.data.materials.append(M['black']); bpy.ops.object.shade_smooth()

# ---------- taza ----------
mug = cyl('mug', 0.04, 0.095, (-0.5, -0.06, DZ + 0.0475), M['ceramic'])
sol = mug.modifiers.new('s', 'SOLIDIFY'); sol.thickness = 0.004
bpy.ops.mesh.primitive_torus_add(location=(-0.545, -0.06, DZ + 0.05), rotation=(math.pi / 2, 0, 0), major_radius=0.022, minor_radius=0.006)
bpy.context.object.data.materials.append(M['ceramic']); bpy.ops.object.shade_smooth()
cyl('coffee', 0.036, 0.002, (-0.5, -0.06, DZ + 0.085), mat('coffee', (0.05, 0.02, 0.01), 0.1))

# ---------- altavoces ----------
for sx in (-0.63, 0.63):
    box('spk', (0.16, 0.18, 0.27), (sx, 0.32, DZ + 0.135), M['speaker'], bevel=0.008)
    cyl('woof', 0.05, 0.01, (sx, 0.229, DZ + 0.09), M['cone'], rot=(math.pi / 2, 0, 0))
    cyl('woofring', 0.058, 0.004, (sx, 0.231, DZ + 0.09), M['metal'], rot=(math.pi / 2, 0, 0))
    cyl('tweet', 0.018, 0.01, (sx, 0.229, DZ + 0.205), M['cone'], rot=(math.pi / 2, 0, 0))

# ---------- planta ----------
cyl('pot', 0.055, 0.11, (0.72, 0.02, DZ + 0.055), M['pot'])
import random; random.seed(3)
for i in range(16):
    a = random.uniform(0, 2 * math.pi); t = random.uniform(0.25, 0.7)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=1, location=(0.72 + math.cos(a) * 0.04, 0.02 + math.sin(a) * 0.04, DZ + 0.16 + random.uniform(0, 0.08)), rotation=(t * math.cos(a), t * math.sin(a), a))
    o = bpy.context.object; o.scale = (0.012, 0.05, 0.004); o.data.materials.append(M['plant']); bpy.ops.object.shade_smooth()

# ---------- lámpara de brazo ----------
LX, LY = -0.80, 0.16
cyl('lbase', 0.07, 0.02, (LX, LY, DZ + 0.01), M['black'])
p0 = Vector((LX, LY, DZ + 0.02)); p1 = Vector((LX + 0.03, LY + 0.04, DZ + 0.36)); p2 = Vector((LX + 0.20, LY - 0.03, DZ + 0.47))
def rod(a, b, r=0.008):
    d = b - a; c = (a + b) / 2
    o = cyl('rod', r, d.length, c, M['black'], verts=16)
    o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = Vector((0, 0, 1)).rotation_difference(d)
rod(p0, p1); rod(p1, p2)
cyl('joint', 0.014, 0.03, p1, M['metal'], rot=(0, math.pi / 2, 0))
bpy.ops.mesh.primitive_cone_add(radius1=0.05, radius2=0.018, depth=0.085, location=p2 + Vector((0.03, -0.02, -0.04)), vertices=48)
shade = bpy.context.object; shade.data.materials.append(M['shade']); bpy.ops.object.shade_smooth()
shade.rotation_euler = (math.radians(20), math.radians(-40), 0)
sol = shade.modifiers.new('s', 'SOLIDIFY'); sol.thickness = 0.003
# quitar la tapa inferior del cono para ver la bombilla
bulb_loc = p2 + Vector((0.035, -0.02, -0.05))
bpy.ops.mesh.primitive_uv_sphere_add(radius=0.015, location=bulb_loc)
bpy.context.object.data.materials.append(M['bulb']); bpy.ops.object.shade_smooth()

# ---------- luces ----------
def light(kind, loc, energy, color, rot=(0, 0, 0), size=None, spot=None):
    ld = bpy.data.lights.new(kind, kind); ld.energy = energy; ld.color = color
    if size is not None:
        if kind == 'AREA': ld.size = size
        else: ld.shadow_soft_size = size
    if spot: ld.spot_size = spot; ld.spot_blend = 0.5
    o = bpy.data.objects.new(kind, ld); o.location = loc; o.rotation_euler = rot
    sc.collection.objects.link(o); return o
# lámpara: foco cálido hacia la mesa
lamp = light('SPOT', bulb_loc + Vector((0, 0, 0.01)), 38, (1.0, 0.72, 0.42), size=0.03, spot=math.radians(95))
d = Vector((0.15, -0.15, DZ)) - lamp.location
lamp.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
light('POINT', bulb_loc, 3.0, (1.0, 0.75, 0.45), size=0.02)
# relleno general suave desde arriba-delante
light('AREA', (0.2, -1.4, 2.4), 32, (0.85, 0.88, 1.0), rot=(math.radians(50), 0, 0), size=2.2)
# luz de la pantalla hacia la mesa (refuerza lo que ya emite)
light('AREA', (0, SY - 0.05, SZ), 5, (0.98, 0.97, 0.95), rot=(math.radians(90), 0, 0), size=0.7)
# contra cálida rasante para las lamas
light('AREA', (0, 0.45, PZ + PH + 0.25), 25, (1.0, 0.55, 0.25), rot=(math.radians(25), 0, 0), size=1.8)

w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
w.node_tree.nodes['Background'].inputs[0].default_value = (0.004, 0.004, 0.005, 1)

# ---------- cámara ----------
cd = bpy.data.cameras.new('cam'); cd.lens = 35; cd.sensor_width = 36; cd.sensor_fit = 'HORIZONTAL'
cam = bpy.data.objects.new('cam', cd); sc.collection.objects.link(cam); sc.camera = cam
hf = 2 * math.atan(18 / 35)
dfin = (SW / 2) / math.tan(hf / 2)
END = Vector((0, SY - dfin, SZ)); END_T = Vector((0, SY, SZ))
START = Vector((0.0, -2.0, 1.38)); START_T = Vector((0, 0.3, 1.0))
cd.dof.use_dof = True; cd.dof.aperture_fstop = 4.0

def ease(t):  # rápido al principio no; suave en ambos lados
    return t * t * t * (t * (t * 6 - 15) + 10)

def pose(f):
    t = min(max((f - 1) / (N - 6), 0.0), 1.0)   # últimos fotogramas quietos en la pose final
    e = ease(t)
    p = START.lerp(END, e)
    p.x += math.sin(e * math.pi) * 0.18            # pequeño arco lateral para dar paralaje
    p.z += math.sin(e * math.pi) * 0.04
    tg = START_T.lerp(END_T, ease(min(t * 1.15, 1.0)))
    return p, tg, t

sc.render.engine = 'CYCLES'
cy = sc.cycles
cy.device = 'CPU'; cy.samples = SAMPLES; cy.use_adaptive_sampling = True; cy.adaptive_threshold = 0.02
cy.use_denoising = True; cy.denoiser = 'OPENIMAGEDENOISE'
cy.max_bounces = 4; cy.diffuse_bounces = 2; cy.glossy_bounces = 2; cy.transmission_bounces = 2
cy.caustics_reflective = False; cy.caustics_refractive = False
cy.blur_glossy = 1.0
sc.render.use_persistent_data = True
sc.render.resolution_x = 1600; sc.render.resolution_y = 900; sc.render.resolution_percentage = RES
sc.view_settings.view_transform = 'Standard'; sc.view_settings.look = 'None'
sc.view_settings.exposure = 0.0
sc.render.image_settings.file_format = 'PNG'
sc.render.threads_mode = 'AUTO'

frames = [int(a) for a in sys.argv[1:]] if len(sys.argv) > 1 else list(range(1, N + 1))
os.makedirs(OUT, exist_ok=True)
for f in frames:
    p, tg, t = pose(f)
    cam.location = p
    cam.rotation_euler = (tg - p).to_track_quat('-Z', 'Y').to_euler()
    # desenfoque: enfoca la pantalla, y se apaga al final para que la web quede nítida
    cd.dof.focus_distance = (END_T - p).length
    cd.dof.aperture_fstop = 2.8 + 40 * t * t
    if t >= 0.999: cd.dof.use_dof = False
    sc.render.filepath = f'{OUT}/f_{f:04d}.png'
    bpy.ops.render.render(write_still=True)
    print('done', f, flush=True)
