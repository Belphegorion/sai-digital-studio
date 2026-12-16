import * as THREE from "three";

export interface MaterialBank {
  dispose: () => void;
  applyToObject: (root: THREE.Object3D) => void;
}

function makeTiledTexture(
  size: number,
  repeat: number,
  draw: (ctx: CanvasRenderingContext2D, size: number) => void
): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) draw(ctx, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat, repeat);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates deterministic photorealistic procedural surface maps + calibrated PBR materials
 * for bead-blasted anodized magnesium, brushed steel/chrome, vulcanite leatherette,
 * micro-diamond rubber knurling, and multi-coated sapphire optical cinema glass.
 */
export function createStudioMaterialBank(): MaterialBank {
  const disposableTextures: THREE.Texture[] = [];

  const beadGrainTex = makeTiledTexture(256, 6, (ctx, s) => {
    const img = ctx.createImageData(s, s);
    let seed = 1337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < img.data.length; i += 4) {
      const v = Math.floor(110 + rand() * 52);
      img.data[i] = v;
      img.data[i + 1] = v;
      img.data[i + 2] = v;
      img.data[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
  });
  if (beadGrainTex) disposableTextures.push(beadGrainTex);

  const brushedTex = makeTiledTexture(256, 3, (ctx, s) => {
    ctx.fillStyle = "#888888";
    ctx.fillRect(0, 0, s, s);
    let seed = 4242;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let y = 0; y < s; y++) {
      const shade = Math.floor(115 + rand() * 48);
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(0, y, s, 1);
    }
  });
  if (brushedTex) disposableTextures.push(brushedTex);

  const leatherTex = makeTiledTexture(256, 8, (ctx, s) => {
    ctx.fillStyle = "#525252";
    ctx.fillRect(0, 0, s, s);
    let seed = 9001;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < 650; i++) {
      const x = rand() * s;
      const y = rand() * s;
      const r = 2 + rand() * 3.6;
      const v = Math.floor(135 + rand() * 75);
      const grad = ctx.createRadialGradient(x, y, 0.2, x, y, r);
      grad.addColorStop(0, `rgb(${v},${v},${v})`);
      grad.addColorStop(1, "rgba(70,70,70,0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  });
  if (leatherTex) disposableTextures.push(leatherTex);

  const knurlTex = makeTiledTexture(128, 10, (ctx, s) => {
    ctx.fillStyle = "#707070";
    ctx.fillRect(0, 0, s, s);
    ctx.strokeStyle = "#d0d0d0";
    ctx.lineWidth = 2.2;
    for (let i = -s; i < s * 2; i += 12) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + s, s);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(i + s, 0);
      ctx.lineTo(i, s);
      ctx.stroke();
    }
  });
  if (knurlTex) disposableTextures.push(knurlTex);

  const anodizedBlack = new THREE.MeshPhysicalMaterial({
    color: "#222229",
    metalness: 0.86,
    roughness: 0.34,
    bumpMap: beadGrainTex ?? undefined,
    bumpScale: 0.0035,
    roughnessMap: beadGrainTex ?? undefined,
    clearcoat: 0.14,
    clearcoatRoughness: 0.45,
    envMapIntensity: 1.55,
  });

  const anodizedSlate = new THREE.MeshPhysicalMaterial({
    color: "#2e2e38",
    metalness: 0.88,
    roughness: 0.28,
    bumpMap: beadGrainTex ?? undefined,
    bumpScale: 0.0028,
    roughnessMap: beadGrainTex ?? undefined,
    clearcoat: 0.18,
    clearcoatRoughness: 0.38,
    envMapIntensity: 1.65,
  });

  const brushedSteel = new THREE.MeshPhysicalMaterial({
    color: "#d4d7e0",
    metalness: 0.96,
    roughness: 0.2,
    bumpMap: brushedTex ?? undefined,
    bumpScale: 0.0025,
    roughnessMap: brushedTex ?? undefined,
    anisotropy: 0.72,
    envMapIntensity: 1.75,
  });

  const champagneViolet = new THREE.MeshPhysicalMaterial({
    color: "#9d7df8",
    metalness: 0.92,
    roughness: 0.18,
    bumpMap: brushedTex ?? undefined,
    bumpScale: 0.0018,
    anisotropy: 0.6,
    envMapIntensity: 1.65,
  });

  const knurledRubber = new THREE.MeshStandardMaterial({
    color: "#1b1b21",
    metalness: 0.08,
    roughness: 0.74,
    bumpMap: knurlTex ?? undefined,
    bumpScale: 0.009,
    roughnessMap: knurlTex ?? undefined,
    envMapIntensity: 0.85,
  });

  const matteHood = new THREE.MeshStandardMaterial({
    color: "#191920",
    metalness: 0.24,
    roughness: 0.62,
    bumpMap: beadGrainTex ?? undefined,
    bumpScale: 0.003,
    envMapIntensity: 1.05,
  });

  const irisGraphite = new THREE.MeshStandardMaterial({
    color: "#32323d",
    metalness: 0.86,
    roughness: 0.34,
    bumpMap: brushedTex ?? undefined,
    bumpScale: 0.0015,
    envMapIntensity: 1.35,
  });

  const violetIndexEmissive = new THREE.MeshStandardMaterial({
    color: "#8b5cf6",
    metalness: 0.35,
    roughness: 0.22,
    emissive: new THREE.Color("#7c3aed"),
    emissiveIntensity: 1.6,
  });

  const rfSilverChrome = new THREE.MeshPhysicalMaterial({
    color: "#dcdee6",
    metalness: 0.96,
    roughness: 0.16,
    bumpMap: brushedTex ?? undefined,
    bumpScale: 0.0022,
    roughnessMap: brushedTex ?? undefined,
    anisotropy: 0.78,
    clearcoat: 0.2,
    envMapIntensity: 1.85,
  });

  const rfVulcanite = new THREE.MeshStandardMaterial({
    color: "#17171c",
    metalness: 0.06,
    roughness: 0.78,
    bumpMap: leatherTex ?? undefined,
    bumpScale: 0.011,
    roughnessMap: leatherTex ?? undefined,
    envMapIntensity: 0.9,
  });

  const opticalGlass = new THREE.MeshPhysicalMaterial({
    color: "#f1ecff",
    metalness: 0.0,
    roughness: 0.03,
    transmission: 0.92,
    transparent: true,
    opacity: 0.94,
    ior: 1.62,
    thickness: 0.46,
    attenuationColor: new THREE.Color("#a78bfa"),
    attenuationDistance: 2.2,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    iridescence: 0.88,
    iridescenceIOR: 1.38,
    iridescenceThicknessRange: [280, 560],
    envMapIntensity: 2.1,
  });

  const opticalGlassCoated = new THREE.MeshPhysicalMaterial({
    color: "#d4c7fe",
    metalness: 0.02,
    roughness: 0.04,
    transmission: 0.86,
    transparent: true,
    opacity: 0.92,
    ior: 1.58,
    thickness: 0.32,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    iridescence: 1.0,
    iridescenceIOR: 1.35,
    iridescenceThicknessRange: [320, 620],
    envMapIntensity: 2.2,
  });

  const allMaterials: THREE.Material[] = [
    anodizedBlack,
    anodizedSlate,
    brushedSteel,
    champagneViolet,
    knurledRubber,
    matteHood,
    irisGraphite,
    violetIndexEmissive,
    rfSilverChrome,
    rfVulcanite,
    opticalGlass,
    opticalGlassCoated,
  ];

  const byMatName: Record<string, THREE.Material> = {
    anodized_black: anodizedBlack,
    anodized_slate: anodizedSlate,
    cin_magnesium: anodizedBlack,
    mir_alloy: anodizedSlate,
    battery_graphite: anodizedSlate,
    brushed_steel: brushedSteel,
    champagne_violet: champagneViolet,
    knurled_rubber: knurledRubber,
    textured_grip: rfVulcanite,
    matte_hood: matteHood,
    iris_blade_graphite: irisGraphite,
    violet_index: violetIndexEmissive,
    cinema_rec: violetIndexEmissive,
    violet_shutter: violetIndexEmissive,
    rf_silver_chrome: rfSilverChrome,
    rf_vulcanite: rfVulcanite,
    optical_glass: opticalGlass,
    optical_glass_coated: opticalGlassCoated,
  };

  return {
    applyToObject(root: THREE.Object3D) {
      root.traverse((obj) => {
        if (!(obj instanceof THREE.Mesh)) return;
        obj.castShadow = true;
        obj.receiveShadow = true;

        const origMat = Array.isArray(obj.material) ? obj.material[0] : obj.material;
        const matName = origMat?.name || "";
        const nodeName = obj.name || "";

        if (byMatName[matName]) {
          obj.material = byMatName[matName];
          return;
        }
        if (
          nodeName.includes("glass_front") ||
          nodeName.includes("glass_element_rear") ||
          nodeName.includes("illum_glass")
        ) {
          obj.material = opticalGlass;
        } else if (nodeName.includes("glass") || nodeName.includes("vf_glass")) {
          obj.material = opticalGlassCoated;
        } else if (nodeName.includes("ring_")) {
          obj.material = knurledRubber;
        } else if (nodeName.includes("grip") || nodeName.includes("vulcanite")) {
          obj.material = rfVulcanite;
        } else if (nodeName.includes("mount") && !nodeName.includes("index")) {
          obj.material = brushedSteel;
        } else if (
          (nodeName.includes("top_plate") && nodeName.includes("rangefinder")) ||
          nodeName.includes("base_plate") ||
          nodeName.includes("dial") ||
          nodeName.includes("lever") ||
          nodeName.includes("crank")
        ) {
          obj.material = rfSilverChrome;
        } else if (nodeName.includes("trim")) {
          obj.material = champagneViolet;
        } else if (
          nodeName.includes("index") ||
          nodeName.includes("rec") ||
          nodeName.includes("shutter_button")
        ) {
          obj.material = violetIndexEmissive;
        } else {
          obj.material = anodizedBlack;
        }
      });
    },
    dispose() {
      allMaterials.forEach((m) => m.dispose());
      disposableTextures.forEach((t) => t.dispose());
    },
  };
}
