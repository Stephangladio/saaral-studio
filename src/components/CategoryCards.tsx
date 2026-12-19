import Image from "next/image";
import Link from "next/link";
import PhotoFrame from "./PhotoFrame";
import type { Category } from "@/lib/categories";

// Large full-bleed card. Image fills the card; the text sits on a soft charcoal fade.
export function FeatureCard({ category, image, priority = false }: { category: Category; image?: string; priority?: boolean }) {
    return (
        <Link
            href={category.href}
            className="relative block h-[70svh] min-h-[420px] overflow-hidden bg-[#3A3630] md:h-[calc(100svh-4rem)]"
        >
            {image && (
                <Image
                    src={image}
                    alt=""
                    fill
                    priority={priority}
                    sizes="(min-width:768px) 50vw, 100vw"
                    className="object-cover object-[center_25%] [image-orientation:from-image]"
                />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/15 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-ivory md:p-12">
                <p className="font-sans text-sm text-ivory/75">{category.blurb}</p>
                <h2 className="mt-2 text-5xl font-light italic leading-none md:text-7xl">{category.label}</h2>
                <span className="mt-6 inline-block border-b border-ivory/70 pb-1 font-sans text-sm">View the gallery</span>
            </div>
        </Link>
    );
}

// Smaller grid card. Six cards tile as 3 + 3 on desktop and 2 + 2 + 2 on mobile, with no gaps.
export function CategoryCard({ category, image, index }: { category: Category; image?: string; index: number }) {
    return (
        <Link href={category.href} className="group block md:col-span-2">
            <PhotoFrame src={image} alt="" index={index + 1} sizes="(min-width:768px) 33vw, 50vw" className="aspect-[4/5]" />
            <h3 className="mt-3 text-2xl font-light italic underline-offset-4 group-hover:underline md:text-3xl">{category.label}</h3>
            <p className="mt-1 font-sans text-sm text-stone">{category.blurb}</p>
        </Link>
    );
}