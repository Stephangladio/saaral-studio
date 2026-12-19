import type { Metadata } from "next";
import { BirthdayMosaic } from "@/components/Portfolio";
import { getCategoryWorks } from "@/lib/works";

export const revalidate = 3600;
export const metadata: Metadata = {
  title: "Birthday photography",
  description: "First birthdays, milestone surprises and family parties, photographed by Saaral Studio.",
  alternates: { canonical: "/birthdays" },
};

export default async function Birthdays() {
  const works = await getCategoryWorks("birthday");
  return (
    // Charcoal panel gives birthdays their own room, distinct from the ivory wedding pages.
    <div className="-mb-24 bg-ink pb-32 text-ivory">
      <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <h1 className="max-w-3xl text-5xl font-light leading-tight md:text-7xl">Birthdays, loud and close</h1>
        <p className="mt-5 max-w-xl text-ivory/70">Candles, chaos and the people who show up for them.</p>
      </section>
      <BirthdayMosaic works={works} />
    </div>
  );
}