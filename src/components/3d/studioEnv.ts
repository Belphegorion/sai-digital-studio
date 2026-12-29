"use client";

import * as THREE from "three";

let cachedEnvTexture: THREE.DataTexture | null = null;

/**
 * Generates one shared procedural golden-hour studio reflection DataTexture (128x64)
 * with warm sunlit cream softbox highlights and champagne-gold edge rim kickers,
 * keeping R3F optical metals & glass glowing warmly on Light Silk Ivory canvases.
 */
export function getSharedStudioEnvTexture(): THREE.DataTexture {
  if (cachedEnvTexture) return cachedEnvTexture;

  const width = 128;
  const height = 64;
  const data = new Uint8Array(width * height * 4);

  for (let y = 0; y < height; y++) {
    const v = y / (height - 1);
    for (let x = 0; x < width; x++) {
      const u = x / (width - 1);
      const idx = (y * width + x) * 4;

      // Warm dark umber ambient base
      let r = 38;
      let g = 34;
      let b = 29;

      // Overhead softbox ivory skylight
      if (v > 0.68) {
        const k = Math.min(1, (v - 0.68) / 0.25);
        r += k * 218;
        g += k * 212;
        b += k * 196;
      }

      // Warm key strip on left azimuth
      const keyDist = Math.abs(u - 0.22);
      if (keyDist < 0.16 && v > 0.24 && v < 0.86) {
        const k = (1 - keyDist / 0.16) * 0.94;
        r += k * 228;
        g += k * 214;
        b += k * 184;
      }

      // Honey-champagne gold rim kicker on right azimuth
      const rimDist = Math.abs(u - 0.78);
      if (rimDist < 0.16 && v > 0.22 && v < 0.86) {
        const k = (1 - rimDist / 0.16) * 0.95;
        r += k * 238;
        g += k * 192;
        b += k * 96;
      }

      // Soft warm silk floor bounce
      if (v < 0.25) {
        const k = 1 - v / 0.25;
        r += k * 76;
        g += k * 68;
        b += k * 54;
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
