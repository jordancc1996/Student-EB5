import { getImage, type ImageMetadata } from 'astro:assets';

export const HERO_WIDTHS = [640, 828, 1280, 1920] as const;
export const CARD_WIDTHS = [320, 480, 640, 828] as const;
export const WIDE_CARD_WIDTHS = [320, 480, 640, 828, 1280, 1920] as const;

/**
 * 1x screens pick the original file (pixel match). Screens at 1.5x and above
 * pick a candidate for the real CSS width. Lighthouse mobile is 1.75x.
 */
export const HERO_SIZES = '(min-resolution: 1.5dppx) 100vw, 2400px';

/** Related pathway cards: 1 column under 768, 2 columns until 1024, then 4. */
export const PATHWAY_CARD_SIZES =
  '(min-resolution: 1.5dppx) and (max-width: 767px) calc(100vw - 3rem), (min-resolution: 1.5dppx) and (max-width: 1023px) calc((min(100vw, 72rem) - 4.5rem) / 2), (min-resolution: 1.5dppx) calc((min(100vw, 72rem) - 7.5rem) / 4), 2400px';

/** Three-column blog cards inside the same max-w-6xl container. */
export const BLOG_CARD_SIZES =
  '(min-resolution: 1.5dppx) and (max-width: 767px) calc(100vw - 3rem), (min-resolution: 1.5dppx) calc((min(100vw, 72rem) - 6rem) / 3), 2400px';

const WEBP_QUALITY = 80;
const JPEG_QUALITY = 82;

export function researchCardSizes(count: number): string {
  const hi = '(min-resolution: 1.5dppx) and ';
  const mobile = `${hi}(max-width: 767px) calc(100vw - 3rem)`;
  if (count <= 1) return `${mobile}, ${hi}(min-width: 768px) calc(min(100vw, 72rem) - 3rem), 2400px`;
  if (count === 2) return `${mobile}, ${hi}(min-width: 768px) calc((min(100vw, 72rem) - 4.5rem) / 2), 2400px`;
  return `${mobile}, ${hi}(min-width: 1152px) 352px, ${hi}(min-width: 768px) calc((min(100vw, 72rem) - 4.5rem) / 2), 2400px`;
}

interface BuiltSource {
  srcset: string;
  src: string;
}

export interface ResponsivePicture {
  webpSrcSet?: string;
  fallbackSrcSet: string;
  fallbackSrc: string;
}

function uniqueSorted(widths: number[]): number[] {
  return [...new Set(widths.filter((width) => width > 0))].sort((a, b) => a - b);
}

/** Widths to encode. Never returns a width greater than the source or 1920. */
function encodeWidths(sourceWidth: number, requested: readonly number[]): number[] {
  const limit = Math.min(sourceWidth, 1920);
  const widths = requested.filter((width) => width > 0 && width <= limit && width < sourceWidth);
  if (limit > 0 && !widths.includes(limit) && requested.some((width) => width >= sourceWidth)) {
    widths.push(limit);
  }
  return uniqueSorted(widths);
}

function webpPlan(
  sourceWidth: number,
  requested: readonly number[],
  canUseOriginalFile: boolean,
): { generate: number[]; useOriginal: boolean } {
  const generate = requested.filter((width) => width > 0 && width < sourceWidth && width <= 1920);
  const useOriginal = canUseOriginalFile && sourceWidth <= 1920 && requested.some((width) => width >= sourceWidth);
  if (!useOriginal) {
    const limit = Math.min(sourceWidth, 1920);
    const needsLimit = requested.some((width) => width >= sourceWidth || width >= limit);
    if (limit > 0 && !generate.includes(limit) && needsLimit) generate.push(limit);
  }
  return { generate: uniqueSorted(generate), useOriginal };
}

function srcsetFrom(result: Awaited<ReturnType<typeof getImage>>): BuiltSource {
  const parts = (result.srcSet?.values ?? [])
    .map((item) => ({
      url: item.url,
      width: Number.parseInt(item.descriptor || '', 10),
    }))
    .filter((item) => item.url && item.width > 0)
    .sort((a, b) => a.width - b.width);
  const largest = parts[parts.length - 1];
  return {
    srcset: parts.map((item) => `${item.url} ${item.width}w`).join(', '),
    src: largest?.url || result.src,
  };
}

async function encode(
  image: ImageMetadata,
  widths: number[],
  format: 'webp' | 'jpg' | 'png',
): Promise<BuiltSource | null> {
  if (widths.length === 0) return null;
  const quality = format === 'png' ? undefined : format === 'webp' ? WEBP_QUALITY : JPEG_QUALITY;
  const result = await getImage({
    src: image,
    widths,
    format,
    ...(quality ? { quality } : {}),
  });
  return srcsetFrom(result);
}

function fallbackFormat(image: ImageMetadata): 'jpg' | 'png' | 'webp' {
  if (image.format === 'png') return 'png';
  if (image.format === 'webp') return 'webp';
  return 'jpg';
}

export async function pictureCandidates(options: {
  image: ImageMetadata;
  webp?: ImageMetadata;
  widths: readonly number[];
  includeWebp?: boolean;
}): Promise<ResponsivePicture> {
  const { image, widths } = options;
  const webp = options.webp;
  const fallback = await encode(image, encodeWidths(image.width, widths), fallbackFormat(image));
  if (!fallback?.srcset) {
    throw new Error(`No resized candidate for ${image.src}`);
  }

  let webpSrcSet: string | undefined;
  if (webp || options.includeWebp) {
    const source = webp ?? image;
    const plan = webpPlan(source.width, widths, Boolean(webp));
    const generated = await encode(source, plan.generate, 'webp');
    const parts = generated?.srcset ? [generated.srcset] : [];
    if (webp && webp.width <= 1920) parts.push(`${webp.src} ${webp.width}w`);
    if (!webp && options.includeWebp && image.width > 0) {
      const full = await getImage({ src: image, format: 'webp', width: image.width, quality: 75 });
      parts.push(`${full.src} ${image.width}w`);
    }
    webpSrcSet = parts.filter(Boolean).join(', ') || undefined;
  }

  return {
    webpSrcSet,
    fallbackSrcSet: fallback.srcset,
    fallbackSrc: fallback.src,
  };
}
