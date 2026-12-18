import Link from "next/link";
import Hero from "@/components/Hero";
import Testimonials from "@/components/Testimonials";
import InquiryForm from "@/components/InquiryForm";
import PhotoFrame from "@/components/PhotoFrame";
import { getTestimonials, getWorks } from "@/lib/data";

export const revalidate = 3600;

export default async function Home() {
  const [testimonials, weddings, birthdays] = await Promise.all([getTestimonials(), getWorks("wedding"), getWorks("birthday")]);
  return (
    <>
      <Hero />
      <section className="mx-auto max-w-3xl px-5 py-20 text-center md:py-28">
        <p className="text-2xl leading-relaxed md:text-3xl">
          We arrive early, stay late and keep the camera low. You get the day as it felt: the aunt laughing mid-sentence, the cake that did not survive, the hush before a promise.
        </p>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-5 md:grid-cols-2">
        <Link href="/weddings" className="group block">
          <PhotoFrame src={weddings[0]?.image_url} alt="Wedding portfolio" index={0} sizes="(min-width:768px) 50vw, 100vw" className="aspect-[4/5]" />
          <h2 className="mt-4 text-4xl font-light italic group-hover:underline">Weddings</h2>
          <p className="text-stone">Slow chapters, full families, long films.</p>
        </Link>
        <Link href="/birthdays" className="group block md:mt-24">
          <PhotoFrame src={birthdays[0]?.image_url} alt="Birthday portfolio" index={2} sizes="(min-width:768px) 50vw, 100vw" className="aspect-square rounded-[2rem]" />
          <h2 className="mt-4 text-4xl font-light italic group-hover:underline">Birthdays</h2>
          <p className="text-stone">First cakes, sixtieth surprises, messy joy.</p>
        </Link>
      </section>

      <div className="mt-24"><Testimonials items={testimonials} /></div>

      <section id="inquire" className="mx-auto max-w-3xl px-5 pt-20 md:pt-28">
        <h2 className="text-4xl font-light italic">Tell us about your day</h2>
        <p className="mb-8 mt-2 text-stone">Fill in what you know. We can draft your message, and you send it to us on WhatsApp.</p>
        <InquiryForm />
      </section>
    </>
  );
}
