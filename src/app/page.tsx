import Hero from "@/components/Hero";
import Testimonials from "@/components/Testimonials";
import InquiryForm from "@/components/InquiryForm";
import { CategoryCard, FeatureCard } from "@/components/CategoryCards";
import { featured, others } from "@/lib/categories";
import { getCategoryCovers, getHeroImages } from "@/lib/works";
import { getTestimonials } from "@/lib/data";

export const revalidate = 3600;

export default async function Home() {
  const [testimonials, covers, heroImages] = await Promise.all([
    getTestimonials(),
    getCategoryCovers([...featured, ...others].map((c) => c.db)),
    getHeroImages(),
  ]);

  return (
    <>
      <Hero images={heroImages} />

      <section id="galleries" aria-label="Featured galleries" className="grid scroll-mt-16 md:grid-cols-2">
        {featured.map((c) => (
          <FeatureCard key={c.slug} category={c} image={covers[c.db]} />
        ))}
      </section>

      <section className="mx-auto max-w-3xl px-5 py-20 text-center md:py-28">
        <p className="text-2xl leading-relaxed md:text-3xl">
          We arrive early, stay late and keep the camera low. You get the day as it felt: the aunt laughing mid-sentence, the cake that did not survive, the hush before a promise.
        </p>
      </section>

      <section aria-labelledby="more-days" className="mx-auto max-w-6xl px-5">
        <h2 id="more-days" className="text-3xl font-light italic text-stone">More days we photograph</h2>
        <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-6 md:gap-x-8 md:gap-y-14">
          {others.map((c, i) => (
            <CategoryCard key={c.slug} category={c} image={covers[c.db]} index={i} />
          ))}
        </div>
      </section>

      <div className="mt-24"><Testimonials items={testimonials} /></div>

      <section id="inquire" className="mx-auto max-w-3xl px-5 pt-20 md:pt-28">
        <h2 className="text-4xl font-light italic">Tell us about your day</h2>
        <p className="mb-8 mt-2 text-stone">Fill in what you know. We can draw your message up for you, and you send it to us on WhatsApp.</p>
        <InquiryForm />
      </section>
    </>
  );
}