import Image from "next/image";

export function Polaroid({
  src,
  alt,
  caption,
  rotate = 0,
  className = "",
}: {
  src: string;
  alt: string;
  caption?: string;
  rotate?: number;
  className?: string;
}) {
  return (
    <figure
      className={`rounded-md bg-[var(--lm-white)] p-3 pb-4 shadow-[0_12px_30px_-10px_rgba(6,15,22,0.45)] ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <div className="relative aspect-square overflow-hidden rounded-sm bg-[var(--lm-teal)]">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 768px) 260px, 45vw"
          className="object-cover"
        />
      </div>
      {caption && (
        <figcaption className="lm-subtitle mt-3 text-center text-lg">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
