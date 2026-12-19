import Link from "next/link";
import PhotoFrame from "./PhotoFrame";
import Reveal from "./Reveal";

// Matches public.works: id, category, title, story, image_url. `place` is optional.
export type PortfolioWork = {
  id: string;
  title: string;
  story?: string | null;
  image_url?: string | null;
  place?: string | null;
};

// Weddings: editorial chapters on alternating warm bands. Each chapter fades in as one container
// and links to its own gallery at /weddings/[id].
export function WeddingChapters({ works }: { works: PortfolioWork[] }) {
  return (
    <div>
      {works.map((w, i) => {
        const flipped = i % 2 === 1; // image on the right, text on the left
        const href = `/weddings/${w.id}`;
        return (
          <section key={w.id} className={i % 2 === 0 ? "bg-paper" : "bg-ivory"}>
            <Reveal className="mx-auto max-w-6xl px-5">
              <article className="grid items-center gap-8 py-12 md:grid-cols-12 md:gap-12 md:py-20 lg:gap-16">
                <div className={`md:col-span-7 ${flipped ? "md:order-2" : ""}`}>
                  {/* Photo is a link too, but skipped by keyboard and screen readers: the title and button below cover it */}
                  <Link href={href} tabIndex={-1} aria-hidden="true" className="block">
                    <PhotoFrame
                      fit="contain"
                      src={w.image_url}
                      alt={`${w.title}, wedding${w.place ? ` in ${w.place}` : ""}`}
                      index={i}
                      priority={i === 0}
                      sizes="(min-width:768px) 58vw, 100vw"
                      className="aspect-[4/5] md:aspect-[4/3]"
                    />
                  </Link>
                </div>
                <div className={`md:col-span-5 ${flipped ? "md:order-1" : ""}`}>
                  {w.place && <p className="font-sans text-sm text-stone">{w.place}</p>}
                  <h2 className="mt-2 text-balance break-words text-3xl font-light italic leading-tight md:text-5xl">
                    <Link href={href} className="underline-offset-8 hover:underline">{w.title}</Link>
                  </h2>
                  {w.story && <p className="mt-5 max-w-md leading-8 text-ink/80">{w.story}</p>}
                  <Link
                    href={href}
                    aria-label={`View the full ${w.title} gallery`}
                    className="mt-8 inline-block border-b border-ink pb-1 font-sans text-sm"
                  >
                    View the full gallery
                  </Link>
                </div>
              </article>
            </Reveal>
          </section>
        );
      })}
    </div>
  );
}

// Birthdays: a livelier mosaic on charcoal, captions tucked under each frame.
export function BirthdayMosaic({ works }: { works: PortfolioWork[] }) {
  const shapes = ["aspect-square", "aspect-[3/4]", "aspect-[4/3]", "aspect-[3/4]"];
  return (
    <div className="mx-auto max-w-6xl columns-1 gap-5 px-5 sm:columns-2 lg:columns-3">
      {works.map((w, i) => (
        <figure key={w.id} className="mb-8 break-inside-avoid">
          <PhotoFrame
            src={w.image_url}
            alt={`${w.title}, birthday${w.place ? ` in ${w.place}` : ""}`}
            index={i + 2}
            sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
            className={`${shapes[i % shapes.length]} rounded-[2rem]`}
          />
          <figcaption className="mt-3 px-1">
            <span className="text-2xl italic">{w.title}</span>
            {w.place && <span className="block font-sans text-sm text-ivory/60">{w.place}</span>}
            {w.story && <span className="mt-1 block text-base text-ivory/80">{w.story}</span>}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}