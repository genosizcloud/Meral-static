import * as THREE from "three";

const CARD_TEX_DESKTOP = 320;
const CARD_TEX_MOBILE = 224;

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + width, y, x + width, y + height, r);
  ctx.arcTo(x + width, y + height, x, y + height, r);
  ctx.arcTo(x, y + height, x, y, r);
  ctx.arcTo(x, y, x + width, y, r);
  ctx.closePath();
}

function loadHtmlImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
    img.src = src;
  });
}

async function loadOptimizedImage(rawSrc: string): Promise<HTMLImageElement> {
  const optimizedUrl = `/_next/image?url=${encodeURIComponent(rawSrc)}&w=384&q=75`;
  try {
    return await loadHtmlImage(optimizedUrl);
  } catch {
    return await loadHtmlImage(rawSrc);
  }
}

/**
 * Renders an editorial rounded-corner product card texture onto an offscreen canvas
 * with cover-fit aspect ratio preservation and subtle frame border.
 */
function buildCardCanvasTexture(
  img: HTMLImageElement,
  size: number
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.clearRect(0, 0, size, size);

    const pad = Math.round(size * 0.035);
    const outerRadius = Math.round(size * 0.14);
    const frameW = size - pad * 2;
    const frameH = size - pad * 2;

    // Subtle soft ambient shadow behind card
    ctx.save();
    ctx.shadowColor = "rgba(0, 57, 28, 0.16)";
    ctx.shadowBlur = Math.round(size * 0.045);
    ctx.shadowOffsetY = Math.round(size * 0.015);
    drawRoundedRectPath(ctx, pad, pad, frameW, frameH, outerRadius);
    ctx.fillStyle = "#FFFFFF";
    ctx.fill();
    ctx.restore();

    // Inner photo area with object-cover cropping
    const inset = Math.round(size * 0.055);
    const innerSize = size - inset * 2;
    const innerRadius = Math.round(size * 0.11);

    ctx.save();
    drawRoundedRectPath(ctx, inset, inset, innerSize, innerSize, innerRadius);
    ctx.clip();

    ctx.fillStyle = "#F0EAE1";
    ctx.fillRect(inset, inset, innerSize, innerSize);

    const imgAspect = img.naturalWidth / Math.max(1, img.naturalHeight);
    let drawW = innerSize;
    let drawH = innerSize;
    let drawX = inset;
    let drawY = inset;

    if (imgAspect > 1) {
      drawW = innerSize * imgAspect;
      drawX = inset - (drawW - innerSize) / 2;
    } else if (imgAspect < 1) {
      drawH = innerSize / imgAspect;
      drawY = inset - (drawH - innerSize) / 2;
    }

    ctx.drawImage(img, drawX, drawY, drawW, drawH);
    ctx.restore();

    // Crisp hairline border in Warm Border Subtle (#E2D9CE)
    drawRoundedRectPath(ctx, pad, pad, frameW, frameH, outerRadius);
    ctx.lineWidth = Math.max(1.5, size * 0.008);
    ctx.strokeStyle = "#E2D9CE";
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Creates a neutral warm alabaster placeholder texture while product images stream in.
 */
export function createPlaceholderCardTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const pad = 6;
    const inner = size - pad * 2;
    drawRoundedRectPath(ctx, pad, pad, inner, inner, 18);
    ctx.fillStyle = "#F0EAE1";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#E2D9CE";
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function buildFallbackLabelTexture(
  label: string,
  size: number
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const pad = Math.round(size * 0.035);
    const outerRadius = Math.round(size * 0.14);
    const frameW = size - pad * 2;
    const frameH = size - pad * 2;

    drawRoundedRectPath(ctx, pad, pad, frameW, frameH, outerRadius);
    ctx.fillStyle = "#F5F0E8";
    ctx.fill();
    ctx.lineWidth = Math.max(1.5, size * 0.008);
    ctx.strokeStyle = "#E2D9CE";
    ctx.stroke();

    ctx.fillStyle = "#00391C";
    ctx.font = `600 ${Math.round(size * 0.085)}px sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const words = label.split(" ").slice(0, 3).join(" ");
    ctx.fillText(words, size / 2, size / 2, size * 0.76);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Lifecycle-managed texture cache shared across category filter changes
 * and disposed cleanly when the 3D universe unmounts.
 */
export class ProductTextureCache {
  private readonly textures = new Map<string, THREE.CanvasTexture>();
  private readonly inflight = new Map<
    string,
    Promise<THREE.CanvasTexture | null>
  >();
  private disposed = false;

  get(src: string): THREE.CanvasTexture | undefined {
    return this.textures.get(src);
  }

  async load(
    src: string,
    isCompactViewport: boolean,
    fallbackLabel = "Meral Product"
  ): Promise<THREE.CanvasTexture | null> {
    if (this.disposed) return null;
    const existing = this.textures.get(src);
    if (existing) return existing;

    const pending = this.inflight.get(src);
    if (pending) return pending;

    const targetSize = isCompactViewport ? CARD_TEX_MOBILE : CARD_TEX_DESKTOP;
    const promise = loadOptimizedImage(src)
      .then((img) => {
        if (this.disposed) return null;
        const texture = buildCardCanvasTexture(img, targetSize);
        this.textures.set(src, texture);
        return texture;
      })
      .catch(() => {
        if (this.disposed) return null;
        const fallback = buildFallbackLabelTexture(fallbackLabel, targetSize);
        this.textures.set(src, fallback);
        return fallback;
      })
      .finally(() => {
        this.inflight.delete(src);
      });

    this.inflight.set(src, promise);
    return promise;
  }

  disposeAll() {
    this.disposed = true;
    for (const tex of this.textures.values()) {
      tex.dispose();
    }
    this.textures.clear();
    this.inflight.clear();
  }
}
