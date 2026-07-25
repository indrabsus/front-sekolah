// Placeholder graphics are locally generated SVGs. Next's image optimizer
// (dangerouslyAllowSVG + sandboxed CSP) returns valid SVG bytes but this
// browser target then refuses to paint them inline as an <img> — so these
// route around next/image entirely. Swap back to next/image once real
// photos (jpg/png) replace the dummy assets.
export function DummyImage({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={`absolute inset-0 h-full w-full object-cover ${className}`}
    />
  );
}
