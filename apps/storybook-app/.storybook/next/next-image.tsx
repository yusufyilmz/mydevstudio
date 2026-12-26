import type { ImgHTMLAttributes } from "react";

type ImageSource = string | { src: string };

export default function Image({
  alt,
  preload: _preload,
  src,
  unoptimized: _unoptimized,
  ...props
}: Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & {
  alt: string;
  preload?: boolean;
  src: ImageSource;
  unoptimized?: boolean;
}) {
  // biome-ignore lint/performance/noImgElement: this is the Storybook stand-in for next/image.
  return <img alt={alt} src={typeof src === "string" ? src : src.src} {...props} />;
}
