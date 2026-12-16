# Swapping 3D Models & Adding Camera Stages

This guide documents how Ourel Ads' real-time Sculta 3D camera models, poses, and GSAP ScrollTrigger stages fit together so any optical lens or camera body can be swapped without touching the rendering engine.

---

## 1. Directory Layout

| Path | Purpose |
|---|---|
| `assets/models/*.sculta` | Canonical Sculta-Pipe source scripts built against shared bayonet origin `(0, 0, 0)` |
| `assets/models/*.glb` | Raw multi-node watertight GLBs exported from Sculta (`WT=ok NM=0`) |
| `public/models/*.glb` | Runtime-served GLBs processed via `@gltf-transform/cli` (`dedup` + `prune`, preserving all node names) |
| `public/images/posters/*.png` | Static Sculta `renderPng` posters used for instant SSR preload + WebGL loading/fallback states |
| `src/3d/poses.ts` | Per-node explode offsets (`LENS_EXPLODED_OFFSETS`) and stage enter/peel transforms |
| `src/motion/config.ts` | Shared GSAP easings, optical spec metrics, and hotspot coordinates (`CAMERA_STAGES`) |
| `src/components/3d/materials.ts` | Studio PBR metal, rubber, and `MeshPhysicalMaterial` glass mappings |

---

## 2. Swapping a 3D Model (`GLB`)

1. Model your replacement lens or camera body in **Sculta MCP** (or any CAD tool) with the bayonet mount plane centered at world `(0, 0, 0)`, lens protruding along `+Z` (Three.js) / `-Y` (Sculta), and camera body sitting behind `Z <= 0` (`Sculta Y >= 0`).
2. Keep individual animatable mesh names matching `src/3d/poses.ts` (or update the node keys in `poses.ts` to match your new node names):
   - Lens core (`public/models/lens-core.glb`): `lens_mount`, `ring_focus`, `ring_aperture`, `aperture_blade_01..09`, `glass_front`, `glass_element_mid`, `glass_element_rear`, `lens_hood`, etc.
   - Cinema body (`public/models/body-cinema.glb`): `cinema_chassis`, `cinema_top_plate`, `cinema_handle`, `cinema_matte_rails`, `cinema_side_grip`, `cinema_rec_button`, `cinema_battery_pack`, `cinema_monitor`.
   - Mirrorless body (`public/models/body-mirrorless.glb`): `mirrorless_chassis`, `mirrorless_grip`, `mirrorless_evf_housing`, `mirrorless_dials`, `mirrorless_shutter_button`, `mirrorless_lcd_screen`.
   - Rangefinder body (`public/models/body-rangefinder.glb`): `rangefinder_chassis_leather`, `rangefinder_top_plate`, `rangefinder_base_plate`, `rangefinder_vf_glass`, `rangefinder_illum_glass`, `rangefinder_shutter_dial`, `rangefinder_advance_lever`, `rangefinder_rewind_crank`.
3. Optimize the exported GLB **without flattening/joining named nodes**:
   ```bash
   npx -y @gltf-transform/cli dedup assets/models/my-body.glb public/models/body-cinema.glb
   ```
   *(Avoid running `prune` unless image textures are already embedded, as `prune` strips unreferenced `TEXCOORD_0` UV attributes used by procedural canvas bump/roughness maps.)*
4. Optionally render an updated PNG poster (`public/images/posters/stage-X.png`) using Sculta `export` (`size: 800, view: "iso"`).

---

## 3. Adding a New Camera Stage

1. **Add stage metadata** in `src/motion/config.ts` (`CAMERA_STAGES`), defining `id`, `sectionId`, `shortName`, `headline`, optical `metrics`, `hotspots`, and `posterSrc`.
2. **Add presence/peel keys** in `src/store/cameraStage.ts` (`stageBus`) and `<CameraBody variant="..." />` inside `src/components/3d/CameraBody.tsx` + `src/components/3d/LensCanvas.tsx`.
3. **Add part pose entries** in `src/3d/poses.ts` (`enterFrom` and `peelTo` transforms).
4. **Extend the master timeline & section triggers** inside `src/components/OpticalStageExperience.tsx` (`masterTl`) so scroll progress blends the new body onto the continuous lens mount and `StageIndicator.tsx` includes its stop.
