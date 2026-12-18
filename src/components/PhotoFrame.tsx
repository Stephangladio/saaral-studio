import Image from "next/image";
const tones = ["#CFC6B2", "#B9B2A2", "#A7B0A8", "#D9CFBC", "#8F9A94"];
export default function PhotoFrame({ src, alt, index, sizes, className = "" }: { src?: string | null; alt: string; index: number; sizes: string; className?: string }) {
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ backgroundColor: tones[index % tones.length] }}>
      {src && <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />}
    </div>
  );
}
