"""Blockout do prédio "Sites e Sistemas" para o Blender 4.x.

Uso:
  blender --background --python tools/blender/blockout_sites.py -- public/models/building.sites.glb

Cria volumes modulares com os nomes, a origem e os nós que o site espera
(docs/universo-3d/ASSETS.md). É ponto de partida para modelar, não arte final.
No Blender: Z para cima, frente em -Y. O exportador converte para Y para cima,
frente em +Z.
"""
import sys

import bpy

COLORS = {
    "MAT_green": (0.013, 0.147, 0.102, 1),
    "MAT_cream": (0.896, 0.839, 0.738, 1),
    "MAT_wood": (0.485, 0.223, 0.087, 1),
    "MAT_glass": (0.337, 0.571, 0.527, 1),
    "MAT_stone": (0.624, 0.546, 0.423, 1),
}


def material(name):
    found = bpy.data.materials.get(name)
    if found:
        return found
    created = bpy.data.materials.new(name)
    created.use_nodes = True
    shader = created.node_tree.nodes["Principled BSDF"]
    shader.inputs["Base Color"].default_value = COLORS[name]
    shader.inputs["Roughness"].default_value = 0.15 if name == "MAT_glass" else 0.8
    return created


def box(name, size, base, mat=None, bevel=0.05):
    """Caixa em metros; `base` é o centro em x/y e a BASE em z."""
    x, y, z = base
    bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, z + size[2] / 2))
    item = bpy.context.object
    item.name = item.data.name = name
    item.scale = size
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if mat:
        item.data.materials.append(material(mat))
    if bevel:
        modifier = item.modifiers.new("Bevel", "BEVEL")
        modifier.width = bevel
        modifier.segments = 2
    return item


def empty(name, location):
    bpy.ops.object.empty_add(type="ARROWS", location=location)
    bpy.context.object.name = name
    return bpy.context.object


def build():
    parts = [
        box("GEO_base", (8.6, 7, 0.32), (0, 0, 0), "MAT_stone"),
        box("GEO_ground_floor", (7.9, 6.1, 2.95), (0, 0.1, 0.3), "MAT_green"),
        box("GEO_slab", (8.7, 7, 0.3), (0, -0.05, 3.22), "MAT_cream", 0.09),
        box("GEO_upper_floor", (7.5, 5.5, 2.7), (0.35, 0.55, 3.5), "MAT_cream"),
        box("GEO_roof", (8, 6, 0.3), (0.35, 0.55, 6.2), "MAT_cream", 0.1),
        box("GEO_door", (2, 0.16, 2.45), (0, -2.97, 0.3), "MAT_wood", 0.03),
        box("GEO_sign", (5, 0.14, 1), (0, -3.51, 3.22), "MAT_green", 0.05),
    ]
    for side, x in (("L", -2.62), ("R", 2.62)):
        parts.append(box(f"GEO_shopfront_{side}", (2.1, 0.1, 1.75), (x, -3, 0.85), "MAT_glass", 0.02))
    for index in range(3):
        parts.append(box(f"GEO_window_{index + 1}", (1.75, 0.1, 1.6), (-2.05 + index * 2.35, -2.22, 4.05), "MAT_glass", 0.02))
    parts.append(box("COL_main", (8.6, 7, 6.5), (0, 0, 0), bevel=0))
    parts.append(empty("ENTRY_door", (0, -3.9, 0)))
    root = empty("building.sites", (0, 0, 0))
    for part in parts:
        part.parent = root


def main():
    if "--" not in sys.argv or len(sys.argv) <= sys.argv.index("--") + 1:
        raise SystemExit("Informe o caminho de saída: -- caminho/arquivo.glb")
    output = sys.argv[sys.argv.index("--") + 1]
    bpy.ops.wm.read_factory_settings(use_empty=True)
    build()
    bpy.ops.export_scene.gltf(filepath=bpy.path.abspath(output), export_format="GLB", export_apply=True, export_yup=True)


main()
