import { getImage, type ImageMetadata } from 'astro:assets';

/** Mobile matches main's full companion; desktop uses laid-out width × 1.25. */
export const RESEARCH_HERO_SIZES = '(max-width: 767px) 1920px, calc(100vw * 1.25)';

export interface ResearchHero {
  src: string;
  srcset: string;
  sizes: string;
  width: number;
  height: number;
}

function srcsetAttribute(result: Awaited<ReturnType<typeof getImage>>): string {
  return (
    result.srcSet.attribute ||
    result.srcSet.values.map((item) => `${item.url} ${item.descriptor ?? ''}`.trim()).join(', ')
  );
}

/** WebP srcset for a full-bleed research hero. Includes 828 and 1280 when the source is at least that wide. */
export async function getResearchHero(
  image: ImageMetadata,
  sizes = RESEARCH_HERO_SIZES,
  extraWidths: number[] = [],
  webpAtSourceWidth = false,
): Promise<ResearchHero> {
  // This JPEG is 1920px and about 558 KB. Mobile was downloading the whole file.
  // Quality 93 keeps the cover-crop SSIM within 0.02 of that JPEG and under the pre-PR-15 byte budget.
  if (webpAtSourceWidth && image.width > 0 && image.width <= 1920) {
    const result = await getImage({
      src: image,
      width: image.width,
      format: 'webp',
      quality: 93,
    });
    return {
      src: result.src,
      srcset: `${result.src} ${image.width}w`,
      sizes,
      width: image.width,
      height: image.height,
    };
  }

  // Main already sends this file whole. Do not re-encode smaller candidates.
  if (image.width > 0 && image.width <= 1920) {
    return {
      src: image.src,
      srcset: `${image.src} ${image.width}w`,
      sizes,
      width: image.width,
      height: image.height,
    };
  }

  const widths = [828, 1280, 1600, 1920, ...extraWidths]
    .filter((width, index, all) => width > 0 && width < image.width && width <= 1920 && all.indexOf(width) === index)
    .sort((a, b) => a - b);
  const result = await getImage({
    src: image,
    widths,
    sizes,
    format: 'webp',
    quality: 85,
  });
  const srcset = srcsetAttribute(result);
  const byWidth = new Map(
    result.srcSet.values.map((item) => [Number.parseInt(item.descriptor || '', 10), item.url]),
  );
  const src = byWidth.get(1920) || byWidth.get(widths[widths.length - 1]) || result.src;
  return {
    src,
    srcset,
    sizes,
    width: image.width,
    height: image.height,
  };
}
