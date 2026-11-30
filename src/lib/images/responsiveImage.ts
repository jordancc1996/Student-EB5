import { getImage, type ImageMetadata } from 'astro:assets';

export const HERO_WIDTHS = [828, 1280, 1600, 1920] as const;
/** 1440/1920 cover phone DPR slots above 1080 (device pixels × 1.25). */
export const CARD_WIDTHS = [480, 640, 828, 1080, 1440, 1920] as const;
export const WIDE_CARD_WIDTHS = [480, 640, 828, 1080, 1440, 1920] as const;

/**
 * Mobile uses 1920px so the browser selects the same full companion main
 * serves. Desktop uses the laid-out width × 1.25.
 */
export const HERO_SIZES = '(max-width: 767px) 1920px, calc(100vw * 1.25)';

/** Related pathway cards: 1 column under 768, 2 columns until 1024, then 4. */
export const PATHWAY_CARD_SIZES =
  '(max-width: 767px) 1920px, (max-width: 1023px) calc(((min(100vw, 72rem) - 4.5rem) / 2) * 1.25), calc(((min(100vw, 72rem) - 7.5rem) / 4) * 1.25)';

/** Three-column blog cards inside the same max-w-6xl container. */
export const BLOG_CARD_SIZES =
  '(max-width: 767px) 1920px, calc(((min(100vw, 72rem) - 6rem) / 3) * 1.25)';

const WEBP_QUALITY = 85;
const JPEG_QUALITY = 85;

export function researchCardSizes(count: number): string {
  const mobile = '(max-width: 767px) 1920px';
  if (count <= 1) return `${mobile}, calc((min(100vw, 72rem) - 3rem) * 1.25)`;
  if (count === 2) return `${mobile}, calc(((min(100vw, 72rem) - 4.5rem) / 2) * 1.25)`;
  return `${mobile}, (min-width: 1152px) calc(352px * 1.25), (min-width: 768px) calc(((min(100vw, 72rem) - 4.5rem) / 2) * 1.25), calc(((min(100vw, 72rem) - 4.5rem) / 2) * 1.25)`;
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

/** Widths to encode from the full source. Never upscales and never re-encodes the source width. */
function encodeWidths(sourceWidth: number, requested: readonly number[]): number[] {
  return uniqueSorted(requested.filter((width) => width > 0 && width < sourceWidth && width <= 1920));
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

  // Main already sends this file whole. A smaller or recompressed candidate
  // would fail the "serve the whole source" check.
  if (image.width > 0 && image.width <= 1920) {
    const sameWidthWebp = webp && webp.width === image.width ? `${webp.src} ${webp.width}w` : undefined;
    return {
      webpSrcSet: sameWidthWebp,
      fallbackSrcSet: `${image.src} ${image.width}w`,
      fallbackSrc: image.src,
    };
  }

  // Prefer the existing companion at its width (same file main serves).
  // Never encode wider than the companion: a 1920 portrait encode of a 1080
  // companion source is larger and slower than what main already ships.
  const companionWidth =
    webp && webp.width > 0 && webp.width <= 1920 && webp.width < image.width ? webp.width : 0;
  const requested = companionWidth
    ? widths.filter((width) => width <= companionWidth).concat(companionWidth)
    : [...widths];
  const generate = encodeWidths(image.width, requested);
  const fallback = await encode(image, generate, fallbackFormat(image));
  if (!fallback?.srcset) {
    throw new Error(`No resized candidate for ${image.src}`);
  }

  let webpSrcSet: string | undefined;
  if (webp || options.includeWebp) {
    const generated = await encode(
      image,
      generate.filter((width) => width !== companionWidth),
      'webp',
    );
    const parts: string[] = [];
    if (companionWidth && webp) {
      parts.push(`${webp.src} ${companionWidth}w`);
    }
    if (generated?.srcset) {
      parts.push(generated.srcset);
    }
    webpSrcSet = parts.length
      ? parts
          .join(', ')
          .split(', ')
          .filter(Boolean)
          .sort((a, b) => Number.parseInt(a.split(' ')[1], 10) - Number.parseInt(b.split(' ')[1], 10))
          .join(', ')
      : undefined;
  }

  return {
    webpSrcSet,
    fallbackSrcSet: fallback.srcset,
    fallbackSrc: fallback.src,
  };
}
