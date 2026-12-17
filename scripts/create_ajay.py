import bpy, math
bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(use_global=False)
def mat(n,c,metal=0,rough=.5):
 m=bpy.data.materials.new(n); m.diffuse_color=(*c,1); m.use_nodes=True; p=m.node_tree.nodes.get("Principled BSDF"); p.inputs["Base Color"].default_value=(*c,1); p.inputs["Metallic"].default_value=metal; p.inputs["Roughness"].default_value=rough; return m
hood=mat("Midnight hoodie",(.025,.022,.04)); purple=mat("Purple A",(.35,.12,.9),.3,.3); skin=mat("Warm skin",(.62,.34,.22)); hair=mat("Dark hair",(.012,.009,.018)); shades=mat("Black shades",(.004,.005,.012),.4,.18); white=mat("White sneakers",(.9,.88,1)); pants=mat("Black cargo",(.035,.032,.05))
arm=bpy.data.armatures.new("AJAY Rig"); rig=bpy.data.objects.new("AJAY_Rig",arm); bpy.context.collection.objects.link(rig); bpy.context.view_layer.objects.active=rig; rig.select_set(True); bpy.ops.object.mode_set(mode='EDIT')
def bn(n,h,t,parent=None):
 b=arm.edit_bones.new(n); b.head=h; b.tail=t
 if parent:b.parent=arm.edit_bones[parent]
bn("Root",(0,0,0),(0,0,.8)); bn("Hips",(0,0,.8),(0,0,1.18),"Root"); bn("Spine",(0,0,1.05),(0,0,1.9),"Hips"); bn("Head",(0,0,1.9),(0,0,2.55),"Spine")
bn("Arm.L",(-.18,0,1.78),(-.63,0,1.12),"Spine"); bn("Arm.R",(.18,0,1.78),(.63,0,1.12),"Spine"); bn("Leg.L",(-.2,0,.9),(-.22,0,.1),"Hips"); bn("Leg.R",(.2,0,.9),(.22,0,.1),"Hips")
bpy.ops.object.mode_set(mode='OBJECT'); rig.show_in_front=True
def orb(n,loc,scale,ma,bone):
 bpy.ops.mesh.primitive_uv_sphere_add(segments=20,ring_count=12,location=loc); o=bpy.context.object; o.name=n; o.scale=scale; bpy.ops.object.transform_apply(location=False,rotation=False,scale=True); o.data.materials.append(ma); o.parent=rig; o.parent_type='BONE'; o.parent_bone=bone; o.matrix_parent_inverse=rig.matrix_world.inverted() @ o.matrix_world
def cube(n,loc,dim,ma,bone):
 bpy.ops.mesh.primitive_cube_add(size=1,location=loc); o=bpy.context.object; o.name=n; o.dimensions=dim; bpy.ops.object.transform_apply(location=False,rotation=False,scale=True); o.data.materials.append(ma); mod=o.modifiers.new("Rounded","BEVEL"); mod.width=.06; mod.segments=3; o.parent=rig; o.parent_type='BONE'; o.parent_bone=bone; o.matrix_parent_inverse=rig.matrix_world.inverted() @ o.matrix_world
orb("Hoodie torso",(0,0,1.48),(.48,.31,.58),hood,"Spine"); orb("Hood",(0,.02,1.94),(.34,.3,.35),hood,"Spine"); orb("Face",(0,-.015,2.28),(.3,.28,.39),skin,"Head"); orb("Hair",(0,.015,2.53),(.34,.3,.2),hair,"Head")
for x in [-.2,-.1,0,.1,.2]:orb("Hair curl",(x,-.01,2.63),(.12,.13,.13),hair,"Head")
cube("Sunglasses",(0,-.285,2.34),(.52,.06,.12),shades,"Head"); cube("Purple A chest badge",(0,-.315,1.55),(.22,.025,.25),purple,"Spine")
for s,x,b in [("L",-.2,"Leg.L"),("R",.2,"Leg.R")]:
 orb("Cargo leg "+s,(x,0,.52),(.19,.22,.48),pants,b); orb("Cargo pocket "+s,(x+(.1 if s=="L" else -.1),-.18,.55),(.12,.055,.17),hood,b); orb("Sneaker "+s,(x,-.11,.1),(.25,.38,.13),white,b); orb("Purple sole "+s,(x,-.11,.035),(.25,.37,.045),purple,b)
for s,x,b in [("L",-.48,"Arm.L"),("R",.48,"Arm.R")]:
 orb("Sleeve "+s,(x,0,1.48),(.2,.22,.42),hood,b); orb("Hand "+s,(x*1.25,-.01,1.08),(.12,.13,.13),skin,b)
for x in [-.08,.08]:orb("Hood string",(x,-.29,1.73),(.018,.018,.22),white,"Spine")
# Separate named actions, each with a loopable gait.
for name,amp,end in [("Idle",.025,48),("Walk",.48,24),("Run",.78,16),("Jump",.15,32)]:
 bpy.context.view_layer.objects.active=rig; rig.animation_data_create(); rig.animation_data.action=None; bpy.ops.object.mode_set(mode='POSE')
 for p in rig.pose.bones:p.rotation_mode='XYZ'
 frames=[1,end//2+1,end] if name!="Jump" else [1,16,32]
 for f in frames:
  phase=2*math.pi*(f-1)/max(2,end/2)
  for bn,sgn in [("Leg.L",1),("Leg.R",-1),("Arm.L",-1),("Arm.R",1)]:
   p=rig.pose.bones[bn]
   p.rotation_euler[0]=(0 if bn.startswith("Leg") else .3*math.sin(math.pi*(f-1)/31)) if name=="Jump" else amp*math.sin(phase)*(sgn if bn.startswith("Leg") else sgn*.8)
   p.keyframe_insert(data_path="rotation_euler",frame=f,group=bn)
  root=rig.pose.bones["Root"]; root.location.z=.25*math.sin(math.pi*(f-1)/31) if name=="Jump" else (.025*abs(math.sin(phase)) if name!="Idle" else .01*math.sin(phase)); root.keyframe_insert(data_path="location",frame=f,group="Root")
 bpy.ops.object.mode_set(mode='OBJECT'); rig.animation_data.action.name=name
 if name!="Idle":
  tr=rig.animation_data.nla_tracks.new(); tr.name=name; tr.strips.new(name,1,rig.animation_data.action)
# Keep idle as default action; export all actions as animation clips.
idle=bpy.data.actions.get("Idle"); rig.animation_data.action=idle
bpy.ops.object.select_all(action='DESELECT'); rig.select_set(True)
for o in bpy.context.scene.objects:
 if o.type=="MESH":o.select_set(True)
bpy.context.scene.render.fps=24
bpy.ops.export_scene.gltf(filepath="public/ajay-avatar.glb",export_format="GLB",use_selection=True,export_animations=True,export_nla_strips=True,export_skins=True)
