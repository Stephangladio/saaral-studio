import type { Metadata } from "next";
import Link from "next/link";
import { createClient } from "@supabase/supabase-js";
import { WeddingChapters, type PortfolioWork } from "@/components/Portfolio";
import Reveal from "@/components/Reveal";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Wedding photography and films",
  description: "Wedding stories from Tamil Nadu and beyond, photographed and filmed by Saaral Studio.",
  alternates: { canonical: "/weddings" },
};

async function fetchWeddingWorks(): Promise<PortfolioWork[]> {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  // Only columns that exist in public.works. No `published`, `place` or `sort`.
  const { data, error } = await supabase
    .from("works")
    .select("id, category, title, story, image_url")
    .eq("category", "wedding");

  if (error) {
    console.error("Failed to load wedding works:", error.message);
    return [];
  }
  return (data ?? []) as PortfolioWork[];
}

export default async function Weddings() {
  const works = await fetchWeddingWorks();
  return (
    // -mb-24 cancels the footer's top margin so the charcoal band meets the footer
    <div className="-mb-24">
      <section className="bg-ivory">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
          <h1 className="max-w-3xl text-5xl font-light leading-tight md:text-7xl">Weddings, one chapter at a time</h1>
          <p className="mt-5 max-w-xl text-stone">Every wedding below is a short story with a beginning, a middle and a long lunch.</p>
        </div>
      </section>

      <WeddingChapters works={works} />

      <section className="bg-ink text-ivory">
        <Reveal className="mx-auto max-w-6xl px-5 py-20 md:py-28">
          <h2 className="max-w-2xl text-balance text-4xl font-light italic leading-tight md:text-5xl">Planning your own day?</h2>
          <p className="mt-4 max-w-md text-ivory/70">Tell us the date and the place. We will reply on WhatsApp.</p>
          <Link href="/#inquire" className="mt-8 inline-block rounded-full bg-ivory px-6 py-3 font-sans text-sm text-ink">
            Check our dates
          </Link>
        </Reveal>
      </section>
    </div>
  );
}