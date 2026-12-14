import { assetUrl } from "@/lib/api";
import { optimizedSrc } from "@/lib/imageManifest";

export default function Image({
  src,
  alt = "",
  width,
  height,
  className = "",
  fill = false,
  priority = false,
  sizes,
  ...rest
}) {
  const fillClass = fill ? "absolute inset-0 h-full w-full" : "";

  return (
    <img
      src={assetUrl(optimizedSrc(src))}
      alt={alt}
      width={fill ? undefined : width}
      height={fill ? undefined : height}
      className={`${fillClass} ${className}`.trim()}
      sizes={sizes}
      fetchPriority={priority ? "high" : undefined}
      // Off-screen images wait until the visitor scrolls near them; the first screen loads straight away.
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      {...rest}
    />
  );
}
