import bpy
import sys

argv = sys.argv
argv = argv[argv.index("--") + 1:] if "--" in argv else []

if len(argv) < 2:
    raise SystemExit(
        "Usage: blender --background --python make_scooter_title.py -- input.glb output.glb [decimate_ratio]"
    )

input_path = argv[0]
output_path = argv[1]
ratio = float(argv[2]) if len(argv) >= 3 else 0.25

print("Input :", input_path)
print("Output:", output_path)
print("Decimate ratio:", ratio)

# Clear scene
bpy.ops.object.select_all(action="SELECT")
bpy.ops.object.delete()

# Import GLB
bpy.ops.import_scene.gltf(filepath=input_path)

# Remove cameras/lights from CAD export
for obj in list(bpy.context.scene.objects):
    if obj.type in {"CAMERA", "LIGHT"}:
        bpy.data.objects.remove(obj, do_unlink=True)

# Make objects selectable/visible
for obj in list(bpy.context.scene.objects):
    obj.hide_viewport = False
    obj.hide_render = False
    obj.hide_select = False

bpy.context.view_layer.update()

# Clean materials but preserve their colors
for mat in bpy.data.materials:
    mat.use_nodes = True

    nodes = mat.node_tree.nodes
    bsdf = nodes.get("Principled BSDF")

    if bsdf:
        # Keep base color / metallic / roughness, but remove texture links.
        for socket_name in [
            "Base Color",
            "Metallic",
            "Roughness",
            "Alpha",
            "Normal",
            "Emission Color",
            "Emission Strength"
        ]:
            if socket_name in bsdf.inputs:
                socket = bsdf.inputs[socket_name]
                for link in list(socket.links):
                    mat.node_tree.links.remove(link)

        # Make surfaces clean for presentation
        if "Roughness" in bsdf.inputs:
            bsdf.inputs["Roughness"].default_value = max(bsdf.inputs["Roughness"].default_value, 0.55)

        if "Metallic" in bsdf.inputs:
            bsdf.inputs["Metallic"].default_value = min(bsdf.inputs["Metallic"].default_value, 0.35)

# Remove image textures from Blender data to prevent broken blob texture warnings
for img in list(bpy.data.images):
    bpy.data.images.remove(img)

# Mesh cleanup + decimation, preserving material slots
mesh_objects = [obj for obj in list(bpy.context.scene.objects) if obj.type == "MESH"]

for obj in mesh_objects:
    try:
        obj.hide_viewport = False
        obj.hide_render = False
        obj.hide_select = False

        # Remove UVs only because the original texture maps are broken normal maps.
        # Material colors remain preserved.
        while obj.data.uv_layers:
            obj.data.uv_layers.remove(obj.data.uv_layers[0])

        # Decimate each mesh, preserving assigned material slots
        dec = obj.modifiers.new("Title_Decimate", "DECIMATE")
        dec.ratio = ratio
        dec.use_collapse_triangulate = True

        bpy.ops.object.select_all(action="DESELECT")
        if obj.name in bpy.context.view_layer.objects:
            obj.select_set(True)
            bpy.context.view_layer.objects.active = obj
            bpy.ops.object.modifier_apply(modifier=dec.name)

    except Exception as e:
        print(f"Skipped decimation on {obj.name}: {e}")

# Try to join visible selectable meshes into one object.
# This keeps material slots and face material assignments.
bpy.ops.object.select_all(action="DESELECT")

selectable = []
viewlayer_names = {obj.name for obj in bpy.context.view_layer.objects}

for obj in mesh_objects:
    if obj.name not in viewlayer_names:
        print(f"Skipping non-viewlayer object: {obj.name}")
        continue

    try:
        obj.select_set(True)
        selectable.append(obj)
    except Exception as e:
        print(f"Could not select {obj.name}: {e}")

if selectable:
    bpy.context.view_layer.objects.active = selectable[0]

    if len(selectable) > 1:
        try:
            bpy.ops.object.join()
            print(f"Joined {len(selectable)} mesh objects while preserving material assignments.")
        except Exception as e:
            print("Join failed; exporting separate meshes:", e)

# Apply scale
try:
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
except Exception as e:
    print("Transform apply skipped:", e)

# Export as GLB, no Draco, no UV/texture export, but material colors preserved
export_kwargs = dict(
    filepath=output_path,
    export_format="GLB",
    export_materials="EXPORT",
    export_draco_mesh_compression_enable=False,
    export_texcoords=False,
    export_normals=True,
    export_yup=True
)

try:
    bpy.ops.export_scene.gltf(**export_kwargs)
except TypeError as e:
    print("Exporter option mismatch, retrying:", e)
    export_kwargs.pop("export_texcoords", None)
    bpy.ops.export_scene.gltf(**export_kwargs)

print("Saved optimized colored title model:", output_path)
