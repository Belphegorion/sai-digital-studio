"use client";

import * as THREE from "three";

let cachedEnvTexture: THREE.DataTexture | null = null;

/**
 * Generates one lightweight shared procedural equirectangular studio reflection
 * DataTexture (128x64) without offscreen WebGLRenderTarget / PMREM allocations,
 * keeping multiple small 3D viewports crisp, fast, and immune to context FBO loss.
 */
export function getSharedStudioEnvTexture(): THREE.DataTexture {
  if (cachedEnvTexture) return cachedEnvTexture;

  const width = 128;
  const height = 64;
  const data = new Uint8Array(width * height * 4);

  for (let y = 0; y < height; y++) {
    const v = y / (height - 1); // 0 bottom -> 1 top
    for (let x = 0; x < width; x++) {
      const u = x / (width - 1);
      const idx = (y * width + x) * 4;

      // Ambient deep obsidian base
      let r = 34;
      let g = 32;
      let b = 48;

      // Overhead softbox band
      if (v > 0.72) {
        const k = Math.min(1, (v - 0.72) / 0.22);
        r += k * 215;
        g += k * 212;
        b += k * 225;
      }

      // Warm cream key reflection strip on left azimuth
      const keyDist = Math.abs(u - 0.22);
      if (keyDist < 0.14 && v > 0.28 && v < 0.85) {
        const k = (1 - keyDist / 0.14) * 0.92;
        r += k * 210;
        g += k * 204;
        b += k * 195;
      }

      // Crisp electric violet rim strip on right azimuth
      const rimDist = Math.abs(u - 0.78);
      if (rimDist < 0.15 && v > 0.22 && v < 0.86) {
        const k = (1 - rimDist / 0.15) * 0.95;
        r += k * 155;
        g += k * 112;
        b += k * 245;
      }

      // Subtle cool studio floor bounce
      if (v < 0.24) {
        const k = 1 - v / 0.24;
        r += k * 52;
        g += k * 50;
        b += k * 78;
      }

      data[idx] = Math.min(255, Math.round(r));
      data[idx + 1] = Math.min(255, Math.round(g));
      data[idx + 2] = Math.min(255, Math.round(b));
      data[idx + 3] = 255;
    }
  }

  const tex = new THREE.DataTexture(data, width, height, THREE.RGBAFormat);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearFilter;
  tex.needsUpdate = true;

  cachedEnvTexture = tex;
  return tex;
}
