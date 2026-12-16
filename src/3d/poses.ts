export interface NodeOffsetPose {
  /** Additional local delta [x, y, z] added on top of node's rest GLB position */
  offset: [number, number, number];
  /** Additional local Euler rotation [rx, ry, rz] in radians */
  rotation: [number, number, number];
  /** Multiplier relative to rest scale (1,1,1 = native size) */
  scale: [number, number, number];
}

/**
 * Lens-Core Exploded Pose Table:
 * Optical axis runs along Three.js +Z (forward toward front hood, rear mount at Z <= 0).
 * Used both for the Page Load Hero Assembly (1 -> 0) and Exploded Detail Mode (0 -> 1).
 */
export const LENS_EXPLODED_OFFSETS: Record<string, NodeOffsetPose> = {
  lens_mount: { offset: [0, 0, -0.52], rotation: [0, 0, -0.35], scale: [1, 1, 1] },
  lens_mount_index: { offset: [0, 0.16, -0.52], rotation: [0, 0, 0], scale: [1, 1, 1] },
  lens_barrel_rear: { offset: [0, 0, -0.34], rotation: [0, 0, 0], scale: [1, 1, 1] },
  glass_element_rear: { offset: [0, 0, -0.18], rotation: [0, 0, 0], scale: [1, 1, 1] },
  ring_aperture: { offset: [0, 0, -0.05], rotation: [0, 0, 0.4], scale: [1, 1, 1] },
  lens_barrel_mid: { offset: [0, 0, 0.18], rotation: [0, 0, 0], scale: [1, 1, 1] },
  lens_trim_ring: { offset: [0, 0, 0.3], rotation: [0, 0, -0.5], scale: [1.03, 1.03, 1] },
  glass_element_mid: { offset: [0, 0, 0.42], rotation: [0, 0, 0], scale: [1, 1, 1] },
  ring_focus: { offset: [0, 0, 0.56], rotation: [0, 0, -0.65], scale: [1, 1, 1] },
  lens_barrel_front: { offset: [0, 0, 0.82], rotation: [0, 0, 0], scale: [1, 1, 1] },
  glass_front: { offset: [0, 0, 1.04], rotation: [0, 0, 0], scale: [1, 1, 1] },
  lens_hood: { offset: [0, 0, 1.36], rotation: [0, 0, 0.25], scale: [1, 1, 1] },
};

/**
 * Stage 1 (Cinema) assembly & peel poses:
 * Assembles cleanly around mount plane (Three.js Z <= 0), then peels upward/back on exit.
 */
export const CINEMA_PART_POSES: Record<
  string,
  { enterFrom: NodeOffsetPose; peelTo: NodeOffsetPose }
> = {
  cinema_chassis: {
    enterFrom: { offset: [0, -0.5, -1.6], rotation: [0.12, 0, 0], scale: [0.7, 0.7, 0.7] },
    peelTo: { offset: [0, 1.5, -1.4], rotation: [-0.28, 0.14, 0], scale: [0.55, 0.55, 0.55] },
  },
  cinema_top_plate: {
    enterFrom: { offset: [0, 1.35, -0.4], rotation: [0, 0, 0], scale: [0.85, 0.85, 0.85] },
    peelTo: { offset: [0, 2.25, -0.7], rotation: [-0.2, 0, 0.1], scale: [0.5, 0.5, 0.5] },
  },
  cinema_handle: {
    enterFrom: { offset: [0, 2.0, -0.3], rotation: [-0.2, 0, 0], scale: [0.8, 0.8, 0.8] },
    peelTo: { offset: [0, 2.85, -0.45], rotation: [-0.45, 0, -0.15], scale: [0.45, 0.45, 0.45] },
  },
  cinema_matte_rails: {
    enterFrom: { offset: [0, -1.5, 0.5], rotation: [0.18, 0, 0], scale: [0.75, 0.75, 0.75] },
    peelTo: { offset: [0, -2.0, -0.9], rotation: [0.45, 0, 0], scale: [0.45, 0.45, 0.45] },
  },
  cinema_side_grip: {
    enterFrom: { offset: [-1.45, 0.1, -0.2], rotation: [0, 0, 0.35], scale: [0.8, 0.8, 0.8] },
    peelTo: { offset: [-1.6, 1.4, -0.6], rotation: [0, 0.25, 0.45], scale: [0.45, 0.45, 0.45] },
  },
  cinema_rec_button: {
    enterFrom: { offset: [-1.5, 0.25, -0.2], rotation: [0, 0, 0.35], scale: [0.6, 0.6, 0.6] },
    peelTo: { offset: [-1.65, 1.5, -0.6], rotation: [0, 0.25, 0.45], scale: [0.3, 0.3, 0.3] },
  },
  cinema_battery_pack: {
    enterFrom: { offset: [0, 0.2, -2.4], rotation: [-0.1, 0, 0], scale: [0.75, 0.75, 0.75] },
    peelTo: { offset: [0, 1.65, -2.3], rotation: [-0.35, 0, 0], scale: [0.45, 0.45, 0.45] },
  },
  cinema_monitor: {
    enterFrom: { offset: [1.55, 0.35, -0.35], rotation: [0, -0.35, 0], scale: [0.8, 0.8, 0.8] },
    peelTo: { offset: [1.7, 1.55, -0.8], rotation: [0, -0.45, -0.25], scale: [0.4, 0.4, 0.4] },
  },
};

/**
 * Stage 2 (Mirrorless) assembly & peel poses:
 */
export const MIRRORLESS_PART_POSES: Record<
  string,
  { enterFrom: NodeOffsetPose; peelTo: NodeOffsetPose }
> = {
  mirrorless_chassis: {
    enterFrom: { offset: [0, -0.4, -1.55], rotation: [0.1, 0, 0], scale: [0.75, 0.75, 0.75] },
    peelTo: { offset: [0, 1.55, -1.2], rotation: [-0.25, -0.15, 0], scale: [0.45, 0.45, 0.45] },
  },
  mirrorless_grip: {
    enterFrom: { offset: [-1.35, -0.1, -0.15], rotation: [0, 0, 0.25], scale: [0.8, 0.8, 0.8] },
    peelTo: { offset: [-1.45, 1.3, -0.6], rotation: [0, 0, 0.4], scale: [0.4, 0.4, 0.4] },
  },
  mirrorless_evf_housing: {
    enterFrom: { offset: [0, 1.45, -0.45], rotation: [-0.2, 0, 0], scale: [0.75, 0.75, 0.75] },
    peelTo: { offset: [0, 2.35, -0.75], rotation: [-0.45, 0, 0], scale: [0.4, 0.4, 0.4] },
  },
  mirrorless_dials: {
    enterFrom: { offset: [0, 1.65, -0.2], rotation: [0, 0.5, 0], scale: [0.75, 0.75, 0.75] },
    peelTo: { offset: [0.45, 2.35, -0.5], rotation: [0, 0.8, 0], scale: [0.4, 0.4, 0.4] },
  },
  mirrorless_shutter_button: {
    enterFrom: { offset: [-1.35, 0.55, -0.15], rotation: [0, 0, 0], scale: [0.7, 0.7, 0.7] },
    peelTo: { offset: [-1.45, 1.8, -0.5], rotation: [0, 0, 0], scale: [0.3, 0.3, 0.3] },
  },
  mirrorless_lcd_screen: {
    enterFrom: { offset: [0, -0.25, -1.9], rotation: [0.35, 0, 0], scale: [0.75, 0.75, 0.75] },
    peelTo: { offset: [0, 1.45, -1.95], rotation: [-0.45, 0, 0], scale: [0.4, 0.4, 0.4] },
  },
};

/**
 * Stage 3 (Rangefinder) assembly & peel poses:
 */
export const RANGEFINDER_PART_POSES: Record<
  string,
  { enterFrom: NodeOffsetPose; peelTo: NodeOffsetPose }
> = {
  rangefinder_chassis_leather: {
    enterFrom: { offset: [0, -0.45, -1.5], rotation: [0.08, 0, 0], scale: [0.78, 0.78, 0.78] },
    peelTo: { offset: [0, 1.45, -1.1], rotation: [-0.22, 0.12, 0], scale: [0.5, 0.5, 0.5] },
  },
  rangefinder_top_plate: {
    enterFrom: { offset: [0, 1.4, -0.2], rotation: [0, 0, 0], scale: [0.85, 0.85, 0.85] },
    peelTo: { offset: [0, 2.15, -0.5], rotation: [-0.25, 0, 0], scale: [0.5, 0.5, 0.5] },
  },
  rangefinder_base_plate: {
    enterFrom: { offset: [0, -1.35, -0.2], rotation: [0, 0, 0], scale: [0.85, 0.85, 0.85] },
    peelTo: { offset: [0, -1.7, -0.6], rotation: [0.25, 0, 0], scale: [0.45, 0.45, 0.45] },
  },
  rangefinder_vf_glass: {
    enterFrom: { offset: [0.6, 1.4, 0.25], rotation: [0, 0, 0], scale: [0.7, 0.7, 0.7] },
    peelTo: { offset: [0.6, 2.2, -0.2], rotation: [0, 0, 0], scale: [0.4, 0.4, 0.4] },
  },
  rangefinder_illum_glass: {
    enterFrom: { offset: [0.3, 1.4, 0.25], rotation: [0, 0, 0], scale: [0.7, 0.7, 0.7] },
    peelTo: { offset: [0.3, 2.2, -0.2], rotation: [0, 0, 0], scale: [0.4, 0.4, 0.4] },
  },
  rangefinder_shutter_dial: {
    enterFrom: { offset: [-0.28, 1.75, -0.2], rotation: [0, 0.9, 0], scale: [0.75, 0.75, 0.75] },
    peelTo: { offset: [-0.28, 2.45, -0.5], rotation: [0, 1.2, 0], scale: [0.4, 0.4, 0.4] },
  },
  rangefinder_advance_lever: {
    enterFrom: { offset: [-0.9, 1.65, -0.2], rotation: [0, -0.5, 0], scale: [0.75, 0.75, 0.75] },
    peelTo: { offset: [-0.95, 2.35, -0.5], rotation: [0, 0.6, 0], scale: [0.4, 0.4, 0.4] },
  },
  rangefinder_rewind_crank: {
    enterFrom: { offset: [0.95, 1.65, -0.2], rotation: [0, 0.5, 0], scale: [0.75, 0.75, 0.75] },
    peelTo: { offset: [1.0, 2.35, -0.5], rotation: [0, -0.5, 0], scale: [0.4, 0.4, 0.4] },
  },
};
