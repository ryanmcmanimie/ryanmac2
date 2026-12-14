// design-sync shim for next/image: Claude Design renders outside Next.js, so
// <Image> becomes a plain <img>. Site-root assets the core components use are
// inlined as data URLs (the bundler's .svg loader) so they resolve post-upload.
import type { CSSProperties, ImgHTMLAttributes } from "react";
import ryanmacv2 from "../../public/ryanmacv2.svg";
import ryanmacv1 from "../../public/ryanmacv1.svg";

const ASSETS: Record<string, string> = {
  "/ryanmacv2.svg": ryanmacv2 as unknown as string,
  "/ryanmacv1.svg": ryanmacv1 as unknown as string,
};

type StaticSrc = { src: string; width?: number; height?: number };
type ImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & {
  src: string | StaticSrc;
  fill?: boolean;
  priority?: boolean;
  quality?: number;
  placeholder?: string;
  blurDataURL?: string;
  unoptimized?: boolean;
  loader?: unknown;
};

export default function Image({
  src, fill, priority, quality, placeholder, blurDataURL, unoptimized, loader,
  width, height, style, loading, ...rest
}: ImageProps) {
  const raw = typeof src === "string" ? src : src.src;
  const resolved = ASSETS[raw] ?? raw;
  const fillStyle: CSSProperties | undefined = fill
    ? { position: "absolute", inset: 0, width: "100%", height: "100%" }
    : undefined;
  return (
    <img
      src={resolved}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      loading={priority ? "eager" : loading ?? "lazy"}
      style={{ ...fillStyle, ...style }}
      {...rest}
    />
  );
}
