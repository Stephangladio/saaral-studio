import type { Testimonial } from "@/lib/data";
export default function Testimonials({ items }: { items: Testimonial[] }) {
  return (
    <section aria-labelledby="kind-words" className="bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-5">
        <h2 id="kind-words" className="text-3xl font-light italic text-stone">What families say after the album arrives</h2>
        <div className="mt-12 space-y-14">
          {items.map((t, i) => (
            <blockquote key={t.id} className={i % 2 ? "md:pl-24" : "md:pr-24"}>
              <p className="text-2xl leading-snug md:text-4xl">{t.quote}</p>
              <footer className="mt-3 font-sans text-sm text-stone">{t.name}, {t.context}</footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
