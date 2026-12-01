/**
 * Samples the user's real photograph via Canvas API, removes only the outer
 * white studio background using border flood-fill (preserving the white shirt),
 * and returns GPU-ready Float32Arrays for Three.js BufferGeometry.
 */

export interface SampledPortraitData {
  count: number;
  targetPositions: Float32Array;
  atomPositions: Float32Array;
  colors: Float32Array;
  energyColors: Float32Array;
  randoms: Float32Array;
  edges: Float32Array;
}

const ENERGY_PALETTE: [number, number, number][] = [
  [0.22, 0.74, 0.97], // #38BDF8 cyan
  [0.05, 0.65, 0.91], // #0EA5E9 electric blue
  [0.55, 0.36, 0.96], // #8B5CF6 violet
  [0.95, 0.98, 1.0],  // #F2FAFF glowing white
];

export async function samplePortraitImage(
  src: string,
  gridSize: number
): Promise<SampledPortraitData> {
  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.crossOrigin = "anonymous";
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error(`Failed to load portrait image: ${src}`));
    el.src = src;
  });

  const canvas = document.createElement("canvas");
  canvas.width = gridSize;
  canvas.height = gridSize;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) throw new Error("2D canvas context unavailable");

  // Draw square-cropped cover of the portrait
  const minDim = Math.min(img.width, img.height);
  const sx = (img.width - minDim) / 2;
  const sy = (img.height - minDim) / 2;
  ctx.drawImage(img, sx, sy, minDim, minDim, 0, 0, gridSize, gridSize);

  const { data } = ctx.getImageData(0, 0, gridSize, gridSize);
  const total = gridSize * gridSize;

  // Border flood-fill to mark outer white studio background as excluded,
  // while preserving the white shirt enclosed inside the suit & neck.
  const isBg = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const isNearWhite = (idx: number) => {
    const o = idx * 4;
    return data[o] > 232 && data[o + 1] > 232 && data[o + 2] > 232;
  };

  const tryPush = (x: number, y: number) => {
    if (x < 0 || x >= gridSize || y < 0 || y >= gridSize) return;
    const idx = y * gridSize + x;
    if (isBg[idx] || !isNearWhite(idx)) return;
    isBg[idx] = 1;
    queue[tail++] = idx;
  };

  for (let x = 0; x < gridSize; x++) {
    tryPush(x, 0);
    tryPush(x, gridSize - 1);
  }
  for (let y = 0; y < gridSize; y++) {
    tryPush(0, y);
    tryPush(gridSize - 1, y);
  }

  while (head < tail) {
    const idx = queue[head++];
    const x = idx % gridSize;
    const y = (idx - x) / gridSize;
    tryPush(x + 1, y);
    tryPush(x - 1, y);
    tryPush(x, y + 1);
    tryPush(x, y - 1);
  }

  // Compute luminance & simple gradient edge magnitude for 3D depth relief
  const lum = new Float32Array(total);
  for (let i = 0; i < total; i++) {
    const o = i * 4;
    lum[i] = (0.299 * data[o] + 0.587 * data[o + 1] + 0.114 * data[o + 2]) / 255;
  }

  const subjectIndices: number[] = [];
  const edgeVals = new Float32Array(total);

  for (let y = 1; y < gridSize - 1; y++) {
    for (let x = 1; x < gridSize - 1; x++) {
      const idx = y * gridSize + x;
      if (isBg[idx]) continue;

      const gx = lum[idx + 1] - lum[idx - 1];
      const gy = lum[idx + gridSize] - lum[idx - gridSize];
      const grad = Math.min(1, Math.sqrt(gx * gx + gy * gy) * 3.2);
      const isSilhouetteEdge =
        isBg[idx - 1] || isBg[idx + 1] || isBg[idx - gridSize] || isBg[idx + gridSize];

      edgeVals[idx] = isSilhouetteEdge ? 1.0 : grad;
      subjectIndices.push(idx);
    }
  }

  // Add ambient floating atoms around the shoulders/silhouette
  const ambientCount = Math.min(900, Math.floor(subjectIndices.length * 0.08));
  const count = subjectIndices.length + ambientCount;

  const targetPositions = new Float32Array(count * 3);
  const atomPositions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const energyColors = new Float32Array(count * 3);
  const randoms = new Float32Array(count * 4);
  const edges = new Float32Array(count);

  const scale = 3.1; // World-space portrait width/height

  for (let i = 0; i < subjectIndices.length; i++) {
    const idx = subjectIndices[i];
    const x = idx % gridSize;
    const y = (idx - x) / gridSize;
    const o = idx * 4;

    // World coordinates centered at (0, 0, 0)
    const wx = (x / gridSize - 0.5) * scale;
    const wy = -(y / gridSize - 0.5) * scale;
    const e = edgeVals[idx];
    const l = lum[idx];
    // Subtle 3D relief: brighter facial features & edges sit slightly forward
    const wz = (l * 0.14 + e * 0.12 - 0.08);

    const i3 = i * 3;
    targetPositions[i3] = wx;
    targetPositions[i3 + 1] = wy;
    targetPositions[i3 + 2] = wz;

    // Lift very dark suit pixels slightly with deep slate-blue so suit lapels stay visible on #080B12
    const r = data[o] / 255;
    const g = data[o + 1] / 255;
    const b = data[o + 2] / 255;
    colors[i3] = Math.max(r, 0.055);
    colors[i3 + 1] = Math.max(g, 0.075);
    colors[i3 + 2] = Math.max(b, 0.12);

    // Orbital atom starting positions distributed across 3D shells
    const shell = (i % 4) + 1;
    const radius = 1.15 + shell * 0.55 + Math.random() * 0.85;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    atomPositions[i3] = radius * Math.sin(phi) * Math.cos(theta);
    atomPositions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.88;
    atomPositions[i3 + 2] = radius * Math.cos(phi);

    const pal = ENERGY_PALETTE[i % ENERGY_PALETTE.length];
    energyColors[i3] = pal[0];
    energyColors[i3 + 1] = pal[1];
    energyColors[i3 + 2] = pal[2];

    const i4 = i * 4;
    randoms[i4] = Math.random();                  // stagger seed
    randoms[i4 + 1] = 0.6 + Math.random() * 1.1;  // orbit speed
    randoms[i4 + 2] = 0.7 + Math.random() * 0.8;  // size multiplier
    randoms[i4 + 3] = Math.random() * Math.PI * 2; // phase offset

    edges[i] = e;
  }

  // Ambient shoulder & aura atoms
  for (let j = 0; j < ambientCount; j++) {
    const i = subjectIndices.length + j;
    const i3 = i * 3;
    const angle = Math.random() * Math.PI * 2;
    const rad = 1.45 + Math.random() * 0.85;
    targetPositions[i3] = Math.cos(angle) * rad * 0.95;
    targetPositions[i3 + 1] = Math.sin(angle) * rad * 0.85 - 0.15;
    targetPositions[i3 + 2] = (Math.random() - 0.5) * 0.9;

    const pal = ENERGY_PALETTE[j % ENERGY_PALETTE.length];
    colors[i3] = pal[0] * 0.85;
    colors[i3 + 1] = pal[1] * 0.85;
    colors[i3 + 2] = pal[2] * 0.85;

    energyColors[i3] = pal[0];
    energyColors[i3 + 1] = pal[1];
    energyColors[i3 + 2] = pal[2];

    const r = 1.6 + Math.random() * 1.4;
    const t = Math.random() * Math.PI * 2;
    const p = Math.acos(2 * Math.random() - 1);
    atomPositions[i3] = r * Math.sin(p) * Math.cos(t);
    atomPositions[i3 + 1] = r * Math.sin(p) * Math.sin(t);
    atomPositions[i3 + 2] = r * Math.cos(p);

    const i4 = i * 4;
    randoms[i4] = Math.random();
    randoms[i4 + 1] = 0.9 + Math.random() * 1.2;
    randoms[i4 + 2] = 0.5 + Math.random() * 0.8;
    randoms[i4 + 3] = Math.random() * Math.PI * 2;

    edges[i] = 1.0;
  }

  return { count, targetPositions, atomPositions, colors, energyColors, randoms, edges };
}
