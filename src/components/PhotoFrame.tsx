import Image from "next/image";
const tones = ["#CFC6B2", "#B9B2A2", "#A7B0A8", "#D9CFBC", "#8F9A94"];

type Props = {
  src?: string | null;
  alt: string;
  index: number;
  sizes: string;
  className?: string;
  priority?: boolean;
  /** "cover" crops to the frame (birthdays). "contain" shows the whole photo over a blurred backdrop (weddings). */
  fit?: "cover" | "contain";
};

export default function PhotoFrame({ src, alt, index, sizes, className = "", priority = false, fit = "cover" }: Props) {
  const tone = tones[index % tones.length];

  if (fit === "contain") {
    return (
      <div className={`relative overflow-hidden ${className}`} style={{ backgroundColor: tone }}>
        {src && (
          <>
            {/* Decorative blurred copy fills any space the full photo leaves */}
            <Image src={src} alt="" aria-hidden fill sizes="10vw" className="scale-125 object-cover opacity-70 blur-2xl" />
            <Image
              src={src}
              alt={alt}
              fill
              priority={priority}
              sizes={sizes}
              className="object-contain [image-orientation:from-image]"
            />
          </>
        )}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`} style={{ backgroundColor: tone }}>
      {src && (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover object-top [image-orientation:from-image]"
        />
      )}
    </div>
  );
}