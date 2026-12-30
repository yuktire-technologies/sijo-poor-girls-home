import type { ImageLoaderProps } from "next/image";

const CLOUDINARY_CLOUD_NAME =
  process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "demo";

/**
 * Lightweight inline SVG blur placeholder using the Ivory & Soft Green palette
 * to prevent layout shift (CLS) while images load.
 */
export const BLUR_DATA_URL =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImciIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIxIj48c3RvcCBvZmZzZXQ9IjAiIHN0b3AtY29sb3I9IiNGQUY4RjMiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNFOEYzRUMiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgZmlsbD0idXJsKCNnKSIvPjwvc3ZnPg==";

/**
 * Custom Next.js image loader powered by Cloudinary.
 * - Full Cloudinary URLs (`res.cloudinary.com/.../image/upload/...`): injects
 *   automatic format (WebP/AVIF via `f_auto`), smart quality (`q_auto` or given),
 *   and responsive width (`w_<width>,c_limit`).
 * - Bare Cloudinary public IDs: builds the full transformed Cloudinary URL using
 *   `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`.
 * - Demo Unsplash URLs (`images.unsplash.com`): updates width, quality, and
 *   `auto=format` so demo images stay fast until replaced with Cloudinary links.
 */
export function cloudinaryLoader({
  src,
  width,
  quality,
}: ImageLoaderProps): string {
  const q = quality ? `${quality}` : "auto";
  const cloudinaryTransform = `f_auto,q_${q},w_${width},c_limit`;

  if (src.includes("res.cloudinary.com") && src.includes("/image/upload/")) {
    const marker = "/image/upload/";
    const [prefix, rest] = src.split(marker);
    if (!rest) return src;
    // Avoid duplicating transformation segments if already present
    const cleanedRest = rest.replace(/^f_auto,q_[^/]+,w_\d+,c_limit\//, "");
    return `${prefix}${marker}${cloudinaryTransform}/${cleanedRest}`;
  }

  if (src.startsWith("https://images.unsplash.com/")) {
    try {
      const url = new URL(src);
      url.searchParams.set("w", String(width));
      url.searchParams.set("q", String(quality ?? 80));
      url.searchParams.set("auto", "format");
      url.searchParams.set("fit", "crop");
      return url.toString();
    } catch {
      return src;
    }
  }

  if (!src.startsWith("http://") && !src.startsWith("https://") && !src.startsWith("/")) {
    return `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/${cloudinaryTransform}/${src}`;
  }

  return src;
}
