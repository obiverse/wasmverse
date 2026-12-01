# Four pictures for "Letters on the Thinking Sand", built from geometry and rendered once by Blender:
#   lattice  the diamond-cubic crystal of silicon, every atom holding four hands   (Letter 2)
#   mosfet   a transistor cut open: source, drain, gate, oxide, the lit channel      (Letter 6)
#   wafer    a polished 300 mm wafer with its grid of dies                            (Letter 16)
#   stack    the metal layers rising over the transistors like a city                (Letter 21)
#
#   /Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup -P tools/art/silicon.py [-- lattice mosfet ...]
#   sh tools/art/silicon-ship.sh          → docs/art/silicon/<name>.webp (1400 and 700 wide, with alpha)
#
# The film is transparent: the pictures sit on the page's own colour in every theme.
import bpy, os, sys, math, random
from mathutils import Vector

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, 'out'); os.makedirs(OUT, exist_ok=True)
WANT = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else ['lattice', 'mosfet', 'wafer', 'stack']
random.seed(7)


def lin(h):
    c = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return tuple(x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c) + (1,)


def fresh(name, w, h, samples=96):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene
    s.render.engine = 'CYCLES'
    prefs = bpy.context.preferences.addons['cycles'].preferences
    prefs.compute_device_type = 'METAL'; prefs.get_devices()
    for d in prefs.devices: d.use = True
    s.cycles.device = 'CPU' if os.environ.get('OBI_CPU') else 'GPU'
    s.cycles.samples = samples; s.cycles.use_denoising = True
    s.render.resolution_x, s.render.resolution_y = w, h
    s.render.film_transparent = True
    s.view_settings.view_transform = 'AgX'
    s.render.image_settings.file_format = 'PNG'; s.render.image_settings.color_mode = 'RGBA'
    s.render.filepath = os.path.join(OUT, f'silicon-{name}.png')
    _unit.clear()                                   # the factory reset removed the shared meshes
    world = bpy.data.worlds.new('w'); s.world = world; world.use_nodes = True
    return s


def sky(top='#1a2238', bottom='#06060e', strength=1.0):
    """a soft gradient world: it lights and reflects, but the film stays transparent"""
    nt = bpy.context.scene.world.node_tree; N, L = nt.nodes, nt.links
    bg = N['Background']; bg.inputs['Strength'].default_value = strength
    tc = N.new('ShaderNodeTexCoord'); m = N.new('ShaderNodeMapping'); m.inputs['Rotation'].default_value = (0, -math.pi / 2, 0)
    g = N.new('ShaderNodeTexGradient'); r = N.new('ShaderNodeValToRGB')
    r.color_ramp.elements[0].color = lin(bottom); r.color_ramp.elements[1].color = lin(top)
    L.new(tc.outputs['Generated'], m.inputs['Vector']); L.new(m.outputs[0], g.inputs['Vector']); L.new(g.outputs['Fac'], r.inputs[0]); L.new(r.outputs['Color'], bg.inputs['Color'])


def mat(name, color, metallic=0.0, rough=0.4, emit=None, strength=0.0, coat=0.0, aniso=0.0, alpha=1.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    p = m.node_tree.nodes['Principled BSDF']
    p.inputs['Base Color'].default_value = lin(color)
    p.inputs['Metallic'].default_value = metallic
    p.inputs['Roughness'].default_value = rough
    p.inputs['Coat Weight'].default_value = coat
    p.inputs['Anisotropic'].default_value = aniso
    p.inputs['Alpha'].default_value = alpha
    if emit: p.inputs['Emission Color'].default_value = lin(emit); p.inputs['Emission Strength'].default_value = strength
    if alpha < 1: m.blend_method = 'BLEND'
    return m


def light(kind, loc, energy, size=3, color=(1, 1, 1), aim=(0, 0, 0)):
    d = bpy.data.lights.new('l', kind); d.energy = energy; d.color = color
    if kind == 'AREA': d.size = size
    o = bpy.data.objects.new('l', d); bpy.context.scene.collection.objects.link(o); o.location = loc
    o.rotation_euler = (Vector(aim) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    return o


def camera(loc, aim, lens=50, ortho=None):
    c = bpy.data.cameras.new('cam'); c.lens = lens
    if ortho: c.type = 'ORTHO'; c.ortho_scale = ortho
    o = bpy.data.objects.new('cam', c); bpy.context.scene.collection.objects.link(o); bpy.context.scene.camera = o
    o.location = loc; o.rotation_euler = (Vector(aim) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    return o


_unit = {}
def unit(kind):
    """one shared mesh per primitive; every box, ball and rod is an instance of it"""
    if kind not in _unit:
        if kind == 'cube': bpy.ops.mesh.primitive_cube_add(size=1)
        elif kind == 'ball': bpy.ops.mesh.primitive_uv_sphere_add(radius=1, segments=48, ring_count=24)
        elif kind == 'rod': bpy.ops.mesh.primitive_cylinder_add(radius=1, depth=1, vertices=32)
        o = bpy.context.object
        if kind != 'cube': bpy.ops.object.shade_smooth()
        _unit[kind] = o.data; bpy.data.objects.remove(o)
    return _unit[kind]


def place(kind, m, loc, scale=(1, 1, 1), rot=None):
    o = bpy.data.objects.new(kind, unit(kind)); bpy.context.scene.collection.objects.link(o)
    o.location = loc; o.scale = scale
    if rot is not None: o.rotation_euler = rot
    if m:
        if not o.data.materials: o.data.materials.append(m)       # the shared mesh needs one slot
        o.material_slots[0].link = 'OBJECT'; o.material_slots[0].material = m
    return o


def box(m, centre, size): return place('cube', m, centre, size)
def ball(m, centre, r): return place('ball', m, centre, (r, r, r))
def rod(m, a, b, r):
    a, b = Vector(a), Vector(b); d = b - a
    return place('rod', m, (a + b) / 2, (r, r, d.length), d.to_track_quat('Z', 'Y').to_euler())


# ── 1. the lattice ────────────────────────────────────────────────────────
def lattice():
    fresh('lattice', 1600, 1100); sky('#22304a', '#06060e', 0.6)
    a = 2.0
    fcc = [(0, 0, 0), (0, .5, .5), (.5, 0, .5), (.5, .5, 0)]
    atoms = []
    for i in range(3):
        for j in range(3):
            for k in range(3):
                for f in fcc:
                    for basis in ((0, 0, 0), (.25, .25, .25)):
                        p = Vector(((i + f[0] + basis[0]) * a, (j + f[1] + basis[1]) * a, (k + f[2] + basis[2]) * a))
                        if all(-0.01 <= c <= 2 * a + 0.01 for c in p): atoms.append(p)
    atoms = list({(round(p.x, 3), round(p.y, 3), round(p.z, 3)): p for p in atoms}.values())
    bond = a * math.sqrt(3) / 4
    # drop the loose atoms at the cut edge whose neighbours fell outside the block: a crystal, not a scatter
    atoms = [p for p in atoms if sum(1 for q in atoms if abs((p - q).length - bond) < 0.02) >= 2]
    si = mat('si', '#8fb8de', metallic=0.15, rough=0.28, coat=1.0)
    hot = mat('hot', '#e4c98a', metallic=0.1, rough=0.3, emit='#e4c98a', strength=1.2, coat=1.0)
    rodm = mat('bond', '#d9d4c7', rough=0.55)
    centre = Vector((a, a, a))
    for p in atoms: ball(hot if (p - centre).length < 0.01 else si, p, 0.17)
    for i, p in enumerate(atoms):
        for q in atoms[i + 1:]:
            if abs((p - q).length - bond) < 0.02: rod(rodm, p, q, 0.038)
    light('AREA', (7, -6, 9), 3600, 5, aim=centre)
    light('AREA', (-7, -3, 4), 700, 6, color=(0.75, 0.85, 1.0), aim=centre)
    light('AREA', (2, 8, 5), 900, 4, color=(1.0, 0.9, 0.75), aim=centre)
    camera(centre + Vector((5.2, -7.4, 4.6)) * 1.75, centre, lens=70)   # far enough to hold the whole crystal
    bpy.ops.render.render(write_still=True)


# ── 2. the transistor, cut open ──────────────────────────────────────────
def mosfet():
    fresh('mosfet', 1600, 1000); sky('#1c2434', '#06060e', 0.7)
    p_sub = mat('p', '#5e5470', rough=0.6)
    n_well = mat('n', '#3f9a9a', rough=0.45)
    oxide = mat('ox', '#dfeeff', rough=0.05, emit='#cfe6ff', strength=0.35, alpha=0.85)
    gate = mat('gate', '#c9a96e', metallic=1.0, rough=0.32)
    metal = mat('metal', '#b9bcc4', metallic=1.0, rough=0.25)
    chan = mat('chan', '#8fb8de', emit='#9fd0ff', strength=6.0)
    el = mat('el', '#ffffff', emit='#dff2ff', strength=14.0)
    W, D, H = 6.4, 3.0, 2.2
    box(p_sub, (0, 0, H / 2), (W, D, H))                                   # the p-type body
    for x in (-2.0, 2.0): box(n_well, (x, 0, H - 0.36), (1.8, D + 0.002, 0.72))   # source, drain
    box(chan, (0, 0, H - 0.03), (2.1, D + 0.004, 0.06))                   # the channel, lit: the tap is open
    box(oxide, (0, 0, H + 0.05), (2.1, D, 0.10))                          # the oxide, a few atoms thick (here, not to scale)
    box(gate, (0, 0, H + 0.10 + 0.32), (2.1, D, 0.64))                    # the gate
    for x, z in ((-2.0, H), (2.0, H), (0, H + 0.74)):                      # contacts rising to the metal above
        rod(metal, (x, 0, z), (x, 0, z + 1.0), 0.22)
        box(metal, (x, 0, z + 1.05), (1.0, D * 0.9, 0.16))
    for i in range(7):                                                     # electrons crossing the channel
        ball(el, (-0.85 + i * 0.285, -D / 2 + 0.001, H - 0.03), 0.045)
    light('AREA', (5, -7, 8), 2600, 5, aim=(0, 0, 1.5))
    light('AREA', (-6, -4, 3), 800, 6, color=(0.8, 0.88, 1.0), aim=(0, 0, 1.5))
    light('AREA', (1, 6, 6), 700, 5, color=(1, 0.92, 0.8), aim=(0, 0, 1.5))
    camera((5.2, -10.4, 6.3), (0, 0, 1.45), lens=55)
    bpy.ops.render.render(write_still=True)


# ── 3. the wafer ─────────────────────────────────────────────────────────
def wafer():
    fresh('wafer', 1600, 1000); sky('#9fb6d6', '#06060e', 1.1)
    R = 3.0
    skin = mat('wafer', '#7d8ea6', metallic=0.95, rough=0.10, aniso=0.5)
    die = mat('die', '#2f3a52', metallic=0.85, rough=0.22, aniso=0.3)
    # circuits on the dies: a fine noise breaks the roughness so each die glints a little differently
    nt = die.node_tree; nz = nt.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 90; nz.inputs['Detail'].default_value = 8
    mr = nt.nodes.new('ShaderNodeMapRange'); mr.inputs['To Min'].default_value = 0.12; mr.inputs['To Max'].default_value = 0.4
    nt.links.new(nz.outputs['Fac'], mr.inputs['Value']); nt.links.new(mr.outputs['Result'], nt.nodes['Principled BSDF'].inputs['Roughness'])
    pivot = bpy.data.objects.new('wafer', None); bpy.context.scene.collection.objects.link(pivot)   # an unscaled parent: the whole wafer tilts together
    disc = place('rod', skin, (0, 0, 0), (R, R, 0.07)); disc.parent = pivot
    pitch, size = 0.30, 0.27
    n = int(R / pitch) + 1
    for i in range(-n, n + 1):
        for j in range(-n, n + 1):
            x, y = i * pitch, j * pitch
            if math.hypot(abs(x) + size / 2, abs(y) + size / 2) < R - 0.12:
                d = box(die, (x, y, 0.035 + 0.006), (size, size, 0.012)); d.parent = pivot
    pivot.rotation_euler = (math.radians(-8), math.radians(4), math.radians(18))
    light('AREA', (-4, -8, 7), 1800, 7, aim=(0, 0, 0))
    light('AREA', (6, -2, 9), 1200, 3, color=(0.85, 0.92, 1.0), aim=(0, 0, 0))
    light('AREA', (0, 7, 3), 500, 8, color=(1, 0.95, 0.85), aim=(0, 0, 0))
    camera((2.4, -11.6, 6.2), (0, 0.3, 0.0), lens=70)   # the whole disc, edge and all
    bpy.ops.render.render(write_still=True)


# ── 4. the metal layers, a city over the transistors ─────────────────────
def stack():
    fresh('stack', 1600, 1100, samples=128); sky('#1f2740', '#06060e', 0.8)
    S = 6.0
    base = mat('base', '#141826', rough=0.7)
    tr = mat('tr', '#5b6b86', metallic=0.3, rough=0.5)
    w_ = mat('w', '#9a9ca3', metallic=1.0, rough=0.4)                 # tungsten contacts
    cu = mat('cu', '#b87333', metallic=1.0, rough=0.3)
    cu_top = mat('cu2', '#c98a4a', metallic=1.0, rough=0.28)
    box(base, (0, 0, 0.1), (S, S, 0.2))
    # the transistor layer: a fine field of gates
    g = 0.11
    for i in range(44):
        for j in range(44):
            if random.random() < 0.82:
                x, y = -S / 2 + 0.07 + i * 0.135, -S / 2 + 0.07 + j * 0.135
                box(tr, (x, y, 0.2 + 0.03), (g * random.choice((1, 1, 2)), g, 0.06))
    z = 0.36
    prev_lines = []
    for k in range(7):
        w = 0.05 * 1.42 ** k; h = w * 1.3; pitch = w * 2.3
        m = w_ if k == 0 else (cu_top if k == 6 else cu)
        cnt = int(S / pitch)
        lines = []
        for i in range(cnt):
            c = -S / 2 + pitch / 2 + i * pitch
            # a wire is a few segments with gaps, like a street that stops and resumes
            t = -S / 2
            while t < S / 2 - 0.2:
                ln = random.uniform(0.4, 2.6) * (1 + k * 0.3)
                if random.random() < 0.75:
                    a, b = t, min(t + ln, S / 2)
                    if k % 2 == 0: box(m, ((a + b) / 2, c, z + h / 2), (b - a, w, h)); lines.append(('x', c, a, b))
                    else: box(m, (c, (a + b) / 2, z + h / 2), (w, b - a, h)); lines.append(('y', c, a, b))
                t += ln + random.uniform(0.15, 0.6)
        # vias: where a wire of this layer crosses one below, sometimes a rod joins them
        if prev_lines and k > 0:
            for _ in range(220):
                p = random.choice(prev_lines); q = random.choice(lines)
                if p[0] == q[0]: continue
                x, y = (q[1], p[1]) if q[0] == 'y' else (p[1], q[1])
                if p[2] <= (y if p[0] == 'y' else x) <= p[3] and q[2] <= (y if q[0] == 'y' else x) <= q[3]:
                    rod(m, (x, y, z - 0.12), (x, y, z + 0.02), w * 0.42)
        prev_lines = lines
        z += h + 0.12 + k * 0.03
    light('AREA', (6, -7, 9), 3200, 5, aim=(0, 0, 1.4))
    light('AREA', (-7, -2, 4), 900, 7, color=(0.75, 0.85, 1.0), aim=(0, 0, 1.4))
    light('AREA', (2, 7, 6), 900, 5, color=(1.0, 0.85, 0.7), aim=(0, 0, 1.4))
    camera((6.7, -9.1, 7.4), (0, 0, 1.5), lens=50)
    bpy.ops.render.render(write_still=True)


for name in WANT:
    globals()[name]()
    print('→', bpy.context.scene.render.filepath)
