import type { Work } from "@/lib/data";
import PhotoFrame from "./PhotoFrame";

// Weddings: slow, editorial chapters. Image and text alternate sides.
export function WeddingChapters({ works }: { works: Work[] }) {
  return (
    <div className="mx-auto max-w-6xl space-y-24 px-5 md:space-y-32">
      {works.map((w, i) => (
        <article key={w.id} className={`grid items-center gap-8 md:grid-cols-12 ${i % 2 ? "md:[&>div:first-child]:order-2" : ""}`}>
          <div className="md:col-span-7">
            <PhotoFrame src={w.image_url} alt={`${w.title}, wedding in ${w.place}`} index={i} sizes="(min-width:768px) 58vw, 100vw" className="aspect-[4/5] md:aspect-[5/4]" />
          </div>
          <div className="md:col-span-5">
            <p className="font-sans text-sm text-stone">{w.place}</p>
            <h2 className="mt-2 text-4xl font-light italic">{w.title}</h2>
            <p className="mt-4 max-w-md">{w.story}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

// Birthdays: a livelier mosaic on charcoal, captions tucked under each frame.
export function BirthdayMosaic({ works }: { works: Work[] }) {
  const shapes = ["aspect-square", "aspect-[3/4]", "aspect-[4/3]", "aspect-[3/4]"];
  return (
    <div className="mx-auto max-w-6xl columns-1 gap-5 px-5 sm:columns-2 lg:columns-3">
      {works.map((w, i) => (
        <figure key={w.id} className="mb-8 break-inside-avoid">
          <PhotoFrame src={w.image_url} alt={`${w.title}, birthday in ${w.place}`} index={i + 2} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className={`${shapes[i % shapes.length]} rounded-[2rem]`} />
          <figcaption className="mt-3 px-1">
            <span className="text-2xl italic">{w.title}</span>
            <span className="block font-sans text-sm text-ivory/60">{w.place}</span>
            <span className="mt-1 block text-base text-ivory/80">{w.story}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
