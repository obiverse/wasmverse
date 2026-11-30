# The night behind the Letterverse sky: a nebula painted in light, rendered once by Blender.
#
#   /Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup -P tools/art/nebula.py
#   sh tools/art/ship.sh          → docs/art/nebula-1920.webp, nebula-960.webp
#
# Gas is light (emission), dust is its absence (a darker noise multiplied through it). The cloud
# gathers to the right, where the stars are, and falls to the page's own black (#06060e) at every
# edge, so the headline on the left stays legible and the picture has no border.
import bpy, os

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, 'out'); os.makedirs(OUT, exist_ok=True)
W, H = 2560, 1440


def lin(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return tuple(x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c) + (1,)


bpy.ops.wm.read_factory_settings(use_empty=True)
s = bpy.context.scene
s.render.engine = 'CYCLES'
prefs = bpy.context.preferences.addons['cycles'].preferences
prefs.compute_device_type = 'METAL'; prefs.get_devices()
for d in prefs.devices: d.use = True
s.cycles.device = 'CPU' if os.environ.get('OBI_CPU') else 'GPU'
s.cycles.samples = 48
s.cycles.use_denoising = True
s.render.resolution_x, s.render.resolution_y = W, H
s.view_settings.view_transform = 'Standard'
s.render.image_settings.file_format = 'PNG'
s.render.filepath = os.path.join(OUT, 'nebula.png')
world = bpy.data.worlds.new('w'); s.world = world; world.use_nodes = True
world.node_tree.nodes['Background'].inputs[0].default_value = lin('#06060e')

# a plane filling an orthographic camera
bpy.ops.mesh.primitive_plane_add(size=1)
plane = bpy.context.object; plane.scale = (W / H, 1, 1)
cam = bpy.data.cameras.new('cam'); cam.type = 'ORTHO'; cam.ortho_scale = W / H
co = bpy.data.objects.new('cam', cam); s.collection.objects.link(co); s.camera = co
co.location = (0, 0, 5)

m = bpy.data.materials.new('nebula'); m.use_nodes = True; plane.data.materials.append(m)
N, L = m.node_tree.nodes, m.node_tree.links
for n in list(N): N.remove(n)
out = N.new('ShaderNodeOutputMaterial'); emit = N.new('ShaderNodeEmission'); L.new(emit.outputs[0], out.inputs[0])
tc = N.new('ShaderNodeTexCoord')

def node(kind, **kw):
    n = N.new(kind)
    for k, v in kw.items():
        if k.startswith('i_'): n.inputs[k[2:].replace('_', ' ')].default_value = v
        else: setattr(n, k, v)
    return n

def noise(scale, detail, rough, distort, w):
    n = node('ShaderNodeTexNoise', noise_dimensions='4D', i_Scale=scale, i_Detail=detail, i_Roughness=rough, i_Distortion=distort, i_W=w)
    L.new(tc.outputs['Object'], n.inputs['Vector']); return n

def ramp(src, stops):
    r = node('ShaderNodeValToRGB'); L.new(src, r.inputs[0])
    e = r.color_ramp.elements
    while len(e) > len(stops): e.remove(e[-1])
    while len(e) < len(stops): e.new(0)
    for el, (pos, col) in zip(e, stops): el.position = pos; el.color = lin(col) if isinstance(col, str) else (col, col, col, 1)
    return r

def math(op, a, b=None, v=None):
    n = node('ShaderNodeMath', operation=op)
    L.new(a, n.inputs[0])
    if b is not None: L.new(b, n.inputs[1])
    elif v is not None: n.inputs[1].default_value = v
    return n

def mix(a, b, f, blend='MIX'):
    n = node('ShaderNodeMix', data_type='RGBA', blend_type=blend)
    # Blender 4's Mix node has a float, a vector and a colour socket all named "A"/"B": take the colour ones.
    ca = next(i for i in n.inputs if i.name == 'A' and i.type == 'RGBA'); cb = next(i for i in n.inputs if i.name == 'B' and i.type == 'RGBA')
    if isinstance(f, (int, float)): n.inputs['Factor'].default_value = f
    else: L.new(f, n.inputs['Factor'])
    L.new(a, ca); L.new(b, cb); return n

# where the cloud lives: a soft ellipse to the right of centre
# warp the coordinates first, so the cloud's edge is gas, not geometry
warp = node('ShaderNodeTexNoise', noise_dimensions='3D', i_Scale=2.4, i_Detail=6, i_Roughness=0.6)
L.new(tc.outputs['Object'], warp.inputs['Vector'])
centred = node('ShaderNodeVectorMath', operation='SUBTRACT'); L.new(warp.outputs['Color'], centred.inputs[0]); centred.inputs[1].default_value = (0.5, 0.5, 0.5)
scaled = node('ShaderNodeVectorMath', operation='SCALE'); L.new(centred.outputs[0], scaled.inputs[0]); scaled.inputs['Scale'].default_value = 0.42
warped = node('ShaderNodeVectorMath', operation='ADD'); L.new(tc.outputs['Object'], warped.inputs[0]); L.new(scaled.outputs[0], warped.inputs[1])
grad_v = node('ShaderNodeMapping', vector_type='POINT'); L.new(warped.outputs[0], grad_v.inputs['Vector'])
# Object space spans ±0.5; mapping out = S·in + L puts the centre at in = -L/S = (+0.17, -0.02) and reaches 0 within the frame
grad_v.inputs['Scale'].default_value = (1.55, 2.25, 1); grad_v.inputs['Location'].default_value = (-0.25, 0.04, 0)
grad = node('ShaderNodeTexGradient', gradient_type='SPHERICAL'); L.new(grad_v.outputs[0], grad.inputs['Vector'])
soft = math('POWER', grad.outputs['Fac'], v=1.8)                      # a fall, not an edge
mask = ramp(soft.outputs[0], [(0.0, 0.0), (0.7, 1.0)])

gas = noise(2.0, 14, 0.64, 1.05, 0.3)                       # the body of the cloud
fil = noise(6.5, 10, 0.70, 1.20, 4.1)                       # filaments
dust = noise(3.4, 12, 0.66, 0.35, 9.7)                      # dark lanes
hue = noise(1.1, 3, 0.5, 0.2, 2.2)                          # colour drifts across it

density = math('MULTIPLY', gas.outputs['Fac'], mask.outputs['Color'])
strands = node('ShaderNodeMath', operation='MULTIPLY_ADD'); L.new(fil.outputs['Fac'], strands.inputs[0])
strands.inputs[1].default_value = 0.9; strands.inputs[2].default_value = 0.35          # filaments shape the gas, never erase it
density = math('MULTIPLY', density.outputs[0], strands.outputs[0])
dens = ramp(density.outputs[0], [(0.05, 0.0), (0.18, 0.3), (0.34, 1.0)])
core = ramp(density.outputs[0], [(0.24, '#000000'), (0.42, '#c27a3e'), (0.55, '#f2c58a')])   # the hot heart
lanes = ramp(dust.outputs['Fac'], [(0.40, 0.08), (0.58, 1.0)])

cold = ramp(hue.outputs['Fac'], [(0.2, '#22307a'), (0.42, '#6a2a8a'), (0.6, '#8a2a5a'), (0.8, '#1a6a78')])   # indigo, violet, rose, teal
warm = ramp(fil.outputs['Fac'], [(0.55, '#000000'), (0.85, '#c98a3a')])                   # gold where filaments burn
color = mix(cold.outputs['Color'], warm.outputs['Color'], dens.outputs['Color'], 'ADD')
color = mix(next(o for o in color.outputs if o.type == 'RGBA'), core.outputs['Color'], 1.0, 'ADD')
rgb = lambda n: next(o for o in n.outputs if o.type == 'RGBA')
lit = mix(rgb(color), dens.outputs['Color'], 1.0, 'MULTIPLY')        # gas: colour × density
lit = mix(rgb(lit), lanes.outputs['Color'], 1.0, 'MULTIPLY')          # dust: × the dark lanes
L.new(rgb(lit), emit.inputs['Color'])
emit.inputs['Strength'].default_value = 1.45

# the page's black underneath: emission adds onto #06060e
base = node('ShaderNodeEmission'); base.inputs['Color'].default_value = lin('#06060e')
add = node('ShaderNodeAddShader'); L.new(emit.outputs[0], add.inputs[0]); L.new(base.outputs[0], add.inputs[1])
L.new(add.outputs[0], out.inputs[0])

bpy.ops.render.render(write_still=True)
print('→', s.render.filepath)
