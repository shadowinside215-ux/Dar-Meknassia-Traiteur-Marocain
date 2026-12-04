import * as THREE from 'three';
import { pickLang } from '../../data/content';
import { Language } from '../../types';
import { CAROUSEL_SECTION_COPY, CarouselServiceItem } from './serviceCarouselData';

/**
 * Word-wraps text cleanly across lines WITHOUT ever dropping words, shrinking
 * font size gradually when needed so long multi-word service titles fit neatly
 * inside the card width with generous margins and crisp typography.
 */
function fitAndWrapTitle(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxFontSize: number,
  minFontSize: number,
  maxLines: number,
  fontWeight: number,
  fontFamily: string
): { lines: string[]; fontSize: number } {
  const words = text.trim().split(/\s+/).filter(Boolean);

  for (let size = maxFontSize; size >= minFontSize; size -= 3) {
    ctx.font = `${fontWeight} ${size}px ${fontFamily}`;
    const lines: string[] = [];
    let current = '';
    let singleWordOverflow = false;

    for (const word of words) {
      if (ctx.measureText(word).width > maxWidth) {
        singleWordOverflow = true;
        break;
      }
      const candidate = current ? `${current} ${word}` : word;
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        if (current) lines.push(current);
        current = word;
      }
    }
    if (current) lines.push(current);

    if (!singleWordOverflow && lines.length <= maxLines) {
      return { lines, fontSize: size };
    }
  }

  // Guaranteed fallback at minimum readable size — still keeps every single word
  ctx.font = `${fontWeight} ${minFontSize}px ${fontFamily}`;
  const fallbackLines: string[] = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (!current || ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      fallbackLines.push(current);
      current = word;
    }
  }
  if (current) fallbackLines.push(current);
  return { lines: fallbackLines, fontSize: minFontSize };
}

/**
 * Draws Latin uppercase text with explicit pixel letter-spacing (eliminating browser
 * inconsistencies with Unicode space hacks) while respecting left alignment & max width.
 */
function drawTrackedLatinText(
  ctx: CanvasRenderingContext2D,
  text: string,
  startX: number,
  baselineY: number,
  trackingPx: number,
  maxWidth: number
) {
  const chars = Array.from(text);
  let totalW = 0;
  for (let i = 0; i < chars.length; i++) {
    totalW += ctx.measureText(chars[i]).width;
    if (i < chars.length - 1) totalW += trackingPx;
  }

  const effectiveTracking =
    totalW > maxWidth && chars.length > 1
      ? Math.max(0, trackingPx - (totalW - maxWidth) / (chars.length - 1))
      : trackingPx;

  let cursorX = startX;
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    ctx.fillText(ch, cursorX, baselineY);
    cursorX += ctx.measureText(ch).width + effectiveTracking;
  }
}

/**
 * Subtle royal-purple & champagne-gold luxury canvas backdrop displayed only for the
 * brief milliseconds before the portrait WebP photo finishes decoding.
 */
function drawLoadingBackdrop(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#32145C');
  grad.addColorStop(0.5, '#200B3D');
  grad.addColorStop(1, '#120524');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  const glow = ctx.createRadialGradient(w * 0.5, h * 0.35, 10, w * 0.5, h * 0.35, w * 0.5);
  glow.addColorStop(0, 'rgba(229,199,107,0.22)');
  glow.addColorStop(1, 'rgba(18,5,36,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);
}

/**
 * Renders the 3:4 portrait card face with exact, metric-verified, non-overlapping
 * vertical layout zones for French, English, and RTL Arabic typography.
 */
function paintCardCanvas(
  canvas: HTMLCanvasElement,
  item: CarouselServiceItem,
  lang: Language,
  img: HTMLImageElement | null
) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const w = canvas.width;
  const h = canvas.height;
  const isRtl = lang === 'ar';

  ctx.clearRect(0, 0, w, h);

  // 1. Edge-to-edge portrait photograph (strict aspect-preserving object-fit: cover)
  if (img && img.naturalWidth > 0 && img.naturalHeight > 0) {
    const imgAspect = img.naturalWidth / img.naturalHeight;
    const canvasAspect = w / h;
    let drawW = w;
    let drawH = h;
    let offsetX = 0;
    let offsetY = 0;

    if (imgAspect > canvasAspect) {
      drawW = h * imgAspect;
      offsetX = (w - drawW) * 0.5;
    } else {
      drawH = w / imgAspect;
      offsetY = (h - drawH) * 0.5;
    }
    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  } else {
    drawLoadingBackdrop(ctx, w, h);
  }

  // 2. Measure typography upfront so the dark luxury scrim dynamically covers every line cleanly
  const padX = Math.round(w * 0.082);
  const maxTextWidth = w - padX * 2;
  const categoryRaw = pickLang(lang, item.categoryFr, item.categoryEn, item.categoryAr);
  const title = pickLang(lang, item.titleFr, item.titleEn, item.titleAr);
  const cta = CAROUSEL_SECTION_COPY[lang].discoverCta;

  const titleFontFamily = isRtl
    ? '"Amiri", "Cairo", serif'
    : '"Cormorant Garamond", Georgia, serif';
  const uiFontFamily = isRtl
    ? '"Cairo", sans-serif'
    : '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif';

  const maxTitleSize = Math.round(w * (isRtl ? 0.072 : 0.084));
  const minTitleSize = Math.round(w * (isRtl ? 0.052 : 0.060));

  const { lines: titleLines, fontSize: titleFontSize } = fitAndWrapTitle(
    ctx,
    title,
    maxTextWidth,
    maxTitleSize,
    minTitleSize,
    3,
    600,
    titleFontFamily
  );

  const titleLineHeight = Math.round(titleFontSize * (isRtl ? 1.32 : 1.15));

  // Explicit non-overlapping bottom-to-top vertical layout coordinates
  const bottomPad = Math.round(h * 0.066);
  const ctaBoxHeight = Math.round(h * 0.048);
  const ctaBoxBottom = h - bottomPad;
  const ctaBoxTop = ctaBoxBottom - ctaBoxHeight;

  const dividerGapBelow = Math.round(h * 0.024);
  const dividerY = ctaBoxTop - dividerGapBelow;

  const titleGapAboveDivider = Math.round(h * 0.032);
  const lastTitleBaseline = dividerY - titleGapAboveDivider;
  const firstTitleBaseline = lastTitleBaseline - (titleLines.length - 1) * titleLineHeight;

  // Generous cap-height + diacritic headroom so category label NEVER touches the title
  const titleTopEdge = firstTitleBaseline - Math.round(titleFontSize * (isRtl ? 0.92 : 0.84));
  const catGapAboveTitle = Math.round(h * 0.036);
  const catFontSize = Math.round(w * (isRtl ? 0.030 : 0.026));
  const catBaseline = titleTopEdge - catGapAboveTitle;

  // 3. Subtle top vignette for clean index badge legibility
  const topGrad = ctx.createLinearGradient(0, 0, 0, h * 0.2);
  topGrad.addColorStop(0, 'rgba(16, 5, 32, 0.56)');
  topGrad.addColorStop(1, 'rgba(16, 5, 32, 0)');
  ctx.fillStyle = topGrad;
  ctx.fillRect(0, 0, w, h * 0.22);

  // 4. Adaptive dark royal-plum contrast gradient behind all bottom text
  const scrimTopY = Math.max(h * 0.28, Math.min(h * 0.42, catBaseline - Math.round(h * 0.16)));
  const bottomGrad = ctx.createLinearGradient(0, scrimTopY, 0, h);
  bottomGrad.addColorStop(0, 'rgba(15, 5, 30, 0)');
  bottomGrad.addColorStop(0.28, 'rgba(16, 5, 32, 0.54)');
  bottomGrad.addColorStop(0.58, 'rgba(15, 5, 30, 0.88)');
  bottomGrad.addColorStop(0.84, 'rgba(12, 4, 24, 0.95)');
  bottomGrad.addColorStop(1, 'rgba(10, 3, 20, 0.99)');
  ctx.fillStyle = bottomGrad;
  ctx.fillRect(0, scrimTopY, w, h - scrimTopY);

  // 5. Refined champagne-gold inner architectural frame + subtle corner brackets
  const inset = Math.round(w * 0.036);
  ctx.strokeStyle = 'rgba(229, 199, 107, 0.42)';
  ctx.lineWidth = Math.max(1.5, w * 0.002);
  ctx.strokeRect(inset, inset, w - inset * 2, h - inset * 2);

  const cornerLen = Math.round(w * 0.04);
  ctx.strokeStyle = 'rgba(247, 231, 180, 0.88)';
  ctx.lineWidth = Math.max(2.2, w * 0.003);
  const corners: [number, number, number, number][] = [
    [inset, inset, 1, 1],
    [w - inset, inset, -1, 1],
    [inset, h - inset, 1, -1],
    [w - inset, h - inset, -1, -1],
  ];
  for (const [cx, cy, dx, dy] of corners) {
    ctx.beginPath();
    ctx.moveTo(cx, cy + dy * cornerLen);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx + dx * cornerLen, cy);
    ctx.stroke();
  }

  // 6. Discreet top corner index numeral ("01" .. "08")
  ctx.save();
  ctx.fillStyle = 'rgba(247, 231, 180, 0.88)';
  ctx.font = `500 ${Math.round(w * 0.03)}px "Plus Jakarta Sans", sans-serif`;
  ctx.textBaseline = 'top';
  ctx.textAlign = isRtl ? 'left' : 'right';
  ctx.direction = 'ltr';
  ctx.fillText(item.indexLabel, isRtl ? padX : w - padX, Math.round(h * 0.054));
  ctx.restore();

  const anchorX = isRtl ? w - padX : padX;

  // 7. Small gold category label (cleanly separated above the title block)
  ctx.save();
  ctx.fillStyle = '#E5C76B';
  ctx.font = `600 ${catFontSize}px ${uiFontFamily}`;
  ctx.textBaseline = 'alphabetic';
  ctx.shadowColor = 'rgba(10, 3, 20, 0.72)';
  ctx.shadowBlur = 8;
  ctx.shadowOffsetY = 2;

  if (isRtl) {
    ctx.direction = 'rtl';
    ctx.textAlign = 'right';
    ctx.fillText(categoryRaw, anchorX, catBaseline);
  } else {
    ctx.direction = 'ltr';
    ctx.textAlign = 'left';
    drawTrackedLatinText(
      ctx,
      categoryRaw.toUpperCase(),
      anchorX,
      catBaseline,
      Math.round(w * 0.0052),
      maxTextWidth
    );
  }
  ctx.restore();

  // 8. Large sophisticated serif service title (1–3 balanced lines, zero overlap)
  ctx.save();
  ctx.font = `600 ${titleFontSize}px ${titleFontFamily}`;
  ctx.fillStyle = '#FFFFFF';
  ctx.textBaseline = 'alphabetic';
  ctx.direction = isRtl ? 'rtl' : 'ltr';
  ctx.textAlign = isRtl ? 'right' : 'left';
  ctx.shadowColor = 'rgba(8, 2, 18, 0.82)';
  ctx.shadowBlur = 14;
  ctx.shadowOffsetY = 3;

  for (let i = 0; i < titleLines.length; i++) {
    const lineY = firstTitleBaseline + i * titleLineHeight;
    ctx.fillText(titleLines[i], anchorX, lineY);
  }
  ctx.restore();

  // 9. Fine champagne-gold hairline divider rule
  const ruleW = Math.round(w * 0.18);
  const ruleStartX = isRtl ? anchorX - ruleW : anchorX;
  const ruleGrad = ctx.createLinearGradient(ruleStartX, dividerY, ruleStartX + ruleW, dividerY);
  ruleGrad.addColorStop(0, isRtl ? 'rgba(229, 199, 107, 0.14)' : 'rgba(247, 231, 180, 0.94)');
  ruleGrad.addColorStop(1, isRtl ? 'rgba(247, 231, 180, 0.94)' : 'rgba(229, 199, 107, 0.14)');
  ctx.fillStyle = ruleGrad;
  ctx.fillRect(ruleStartX, dividerY, ruleW, Math.max(2, Math.round(h * 0.002)));

  // 10. Discreet, crisp Explore / Découvrir interactive button cue at bottom
  ctx.save();
  const ctaFontSize = Math.round(w * (isRtl ? 0.029 : 0.026));
  ctx.font = `600 ${ctaFontSize}px ${uiFontFamily}`;
  const ctaText = isRtl ? `←   ${cta}` : `${cta.toUpperCase()}   →`;
  const ctaTextWidth = ctx.measureText(ctaText).width;
  const ctaPadX = Math.round(w * 0.036);
  const ctaBoxW = Math.min(maxTextWidth, Math.round(ctaTextWidth + ctaPadX * 2));
  const ctaBoxX = isRtl ? anchorX - ctaBoxW : anchorX;

  ctx.fillStyle = 'rgba(34, 12, 64, 0.72)';
  ctx.fillRect(ctaBoxX, ctaBoxTop, ctaBoxW, ctaBoxHeight);
  ctx.strokeStyle = 'rgba(229, 199, 107, 0.68)';
  ctx.lineWidth = Math.max(1.5, w * 0.002);
  ctx.strokeRect(ctaBoxX, ctaBoxTop, ctaBoxW, ctaBoxHeight);

  ctx.fillStyle = '#F7E7B4';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'center';
  ctx.direction = isRtl ? 'rtl' : 'ltr';
  ctx.fillText(ctaText, ctaBoxX + ctaBoxW * 0.5, ctaBoxTop + ctaBoxHeight * 0.52);
  ctx.restore();
}

export interface ManagedCardTexture {
  texture: THREE.CanvasTexture;
  dispose: () => void;
}

/**
 * Builds a sharp sRGB CanvasTexture (exact 3:4 aspect ratio) for each 3D card,
 * repainting automatically once display webfonts and the portrait WebP photo load.
 */
export function createServiceCardTexture(
  item: CarouselServiceItem,
  lang: Language,
  maxAnisotropy: number,
  isMobile: boolean,
  onReady?: () => void
): ManagedCardTexture {
  const canvas = document.createElement('canvas');
  canvas.width = isMobile ? 680 : 900;
  canvas.height = isMobile ? 906 : 1200;

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.anisotropy = Math.min(8, Math.max(1, maxAnisotropy));

  let disposed = false;
  let loadedImg: HTMLImageElement | null = null;

  const redraw = () => {
    if (disposed) return;
    paintCardCanvas(canvas, item, lang, loadedImg);
    texture.needsUpdate = true;
    onReady?.();
  };

  // Paint immediately so there is never an unstyled flash
  redraw();

  if (typeof document !== 'undefined' && 'fonts' in document) {
    document.fonts.ready.then(() => {
      redraw();
    });
  }

  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.decoding = 'async';
  img.onload = () => {
    if (disposed) return;
    loadedImg = img;
    redraw();
  };
  img.src = item.imageSrc;

  return {
    texture,
    dispose: () => {
      disposed = true;
      texture.dispose();
    },
  };
}
