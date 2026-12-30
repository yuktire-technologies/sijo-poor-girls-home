"use client";

import Image, { type ImageProps } from "next/image";
import { BLUR_DATA_URL, cloudinaryLoader } from "@/lib/cloudinary";

export interface CloudinaryImageProps
  extends Omit<ImageProps, "loader" | "placeholder" | "blurDataURL"> {
  /** Override loading behavior; defaults to "lazy" unless priority is true. */
  lazy?: boolean;
}

export function CloudinaryImage({
  alt,
  priority,
  lazy = true,
  className,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  ...props
}: CloudinaryImageProps) {
  return (
    <Image
      {...props}
      alt={alt}
      loader={cloudinaryLoader}
      sizes={sizes}
      priority={priority}
      loading={priority ? undefined : lazy ? "lazy" : "eager"}
      placeholder="blur"
      blurDataURL={BLUR_DATA_URL}
      className={className}
    />
  );
}
