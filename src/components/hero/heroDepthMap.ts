import * as THREE from 'three';

/**
 * Generates a smooth, anatomically aligned linear depth map (CanvasTexture)
 * tailored specifically to `/assets/media/hero/golden-rose-reception.jpg` (1677x938).
 *
 * Brightness convention (linear grayscale, 0 = far background, 1 = nearest foreground):
 * - 0.04 – 0.14 : Distant reception hall walls & golden bokeh lights (upper backdrop)
 * - 0.22 – 0.34 : Mid-background tables & soft floral silhouettes
 * - 0.54 – 0.72 : Central white rose floral dome & golden brass pedestal bowl
 * - 0.74 – 0.85 : Champagne flutes, crystal wine glasses & filigree candle holders
 * - 0.88 – 1.00 : Foreground round table edge, beaded gold charger plates, napkins & gold cutlery
 *
 * Heavy Gaussian feathering prevents silhouette tearing or bending of tableware/flowers.
 */
export function createHeroDepthTexture(): THREE.CanvasTexture {
  const width = 512;
  const height = 288;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    const fallback = new THREE.CanvasTexture(canvas);
    fallback.colorSpace = THREE.NoColorSpace;
    return fallback;
  }

  // Helper to paint soft radial depth lobes using screen/lighter or alpha blending
  const drawDepthEllipse = (
    cx: number,
    cy: number,
    rx: number,
    ry: number,
    innerGray: number,
    outerGray: number,
    alpha = 1
  ) => {
    ctx.save();
    ctx.translate(cx * width, cy * height);
    ctx.scale(rx * width, ry * height);

    const grad = ctx.createRadialGradient(0, 0, 0.12, 0, 0, 1);
    grad.addColorStop(0, `rgba(${innerGray}, ${innerGray}, ${innerGray}, ${alpha})`);
    grad.addColorStop(0.65, `rgba(${Math.round((innerGray + outerGray) * 0.55)}, ${Math.round((innerGray + outerGray) * 0.55)}, ${Math.round((innerGray + outerGray) * 0.55)}, ${alpha * 0.75})`);
    grad.addColorStop(1, `rgba(${outerGray}, ${outerGray}, ${outerGray}, 0)`);

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, 1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  // 1. Base vertical perspective plane (top = distant bokeh hall 0.05, bottom = nearest table edge 0.98)
  // Note: Canvas Y=0 is TOP of image, Canvas Y=height is BOTTOM of image
  const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
  bgGrad.addColorStop(0.0, 'rgb(12, 12, 12)');   // Distant ceiling / golden bokeh
  bgGrad.addColorStop(0.38, 'rgb(28, 28, 28)');  // Distant banquet hall & chandeliers
  bgGrad.addColorStop(0.55, 'rgb(66, 66, 66)');  // Mid-distant reception tables
  bgGrad.addColorStop(0.68, 'rgb(142, 142, 142)'); // Rear edge of main banquet table
  bgGrad.addColorStop(0.80, 'rgb(206, 206, 206)'); // Mid-foreground glassware & votives
  bgGrad.addColorStop(0.92, 'rgb(240, 240, 240)'); // Foreground charger plates & cutlery
  bgGrad.addColorStop(1.0, 'rgb(255, 255, 255)');  // Closest table cloth rim
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // 2. Central lush white rose arrangement dome (coherent 3D midground volume)
  // In canvas coords (y=0 top): rose dome spans roughly x: 0.28..0.70, y: 0.17..0.64
  drawDepthEllipse(0.49, 0.43, 0.24, 0.27, 174, 96, 0.95);
  // Slightly nearer front-facing roses in center-lower dome
  drawDepthEllipse(0.49, 0.49, 0.16, 0.16, 186, 120, 0.85);
  // Golden brass pedestal bowl beneath the roses (x ~ 0.495, y ~ 0.68)
  drawDepthEllipse(0.495, 0.68, 0.11, 0.12, 182, 130, 0.9);

  // 3. Glassware & glowing filigree candles flanking centerpiece (mid-foreground)
  // Left tall champagne flutes & wine glasses (x ~ 0.16, y ~ 0.59)
  drawDepthEllipse(0.16, 0.59, 0.095, 0.20, 204, 120, 0.85);
  // Inner-left crystal glasses + warm candle (x ~ 0.34, y ~ 0.65)
  drawDepthEllipse(0.34, 0.65, 0.085, 0.19, 212, 130, 0.88);
  // Inner-right gold filigree candle + flutes (x ~ 0.64, y ~ 0.65)
  drawDepthEllipse(0.64, 0.65, 0.095, 0.20, 212, 130, 0.88);
  // Right tall glasses + candle cluster (x ~ 0.84, y ~ 0.59)
  drawDepthEllipse(0.84, 0.59, 0.105, 0.21, 202, 120, 0.85);

  // 4. Foreground beaded gold charger plates, folded napkins & cutlery
  // Center plate & napkin (closest focal plane)
  drawDepthEllipse(0.495, 0.86, 0.20, 0.13, 252, 180, 0.95);
  // Left foreground plate & napkin
  drawDepthEllipse(0.12, 0.81, 0.19, 0.12, 246, 175, 0.9);
  // Right foreground plate & napkin
  drawDepthEllipse(0.88, 0.82, 0.19, 0.12, 246, 175, 0.9);

  // 5. Final smooth pass via offscreen blur canvas so transitions are silky & artifact-free
  const smoothCanvas = document.createElement('canvas');
  smoothCanvas.width = width;
  smoothCanvas.height = height;
  const smoothCtx = smoothCanvas.getContext('2d');
  if (smoothCtx) {
    smoothCtx.filter = 'blur(10px)';
    smoothCtx.drawImage(canvas, 0, 0);
    smoothCtx.filter = 'none';
  }

  const texture = new THREE.CanvasTexture(smoothCtx ? smoothCanvas : canvas);
  texture.colorSpace = THREE.NoColorSpace; // Linear data texture (not sRGB)
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;
  texture.needsUpdate = true;

  return texture;
}

/**
 * Generates a lightweight WebGL environment check to detect both WebGL support
 * and software WebGL renderers (SwiftShader, llvmpipe, etc.) from the GPU string.
 */
export function probeWebGLCapabilities(): {
  supported: boolean;
  isSoftwareGl: boolean;
} {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return { supported: false, isSoftwareGl: false };
  }

  try {
    const probeCanvas = document.createElement('canvas');
    const gl =
      (probeCanvas.getContext('webgl2') as WebGL2RenderingContext | null) ||
      (probeCanvas.getContext('webgl') as WebGLRenderingContext | null);

    if (!gl) {
      return { supported: false, isSoftwareGl: false };
    }

    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();

    const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return { supported: true, isSoftwareGl };
  } catch {
    return { supported: false, isSoftwareGl: false };
  }
}
