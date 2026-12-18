import type { Metadata } from "next";
import { WeddingChapters } from "@/components/Portfolio";
import { getWorks } from "@/lib/data";
export const revalidate = 3600;
export const metadata: Metadata = {
  title: "Wedding photography and films",
  description: "Wedding stories from Tamil Nadu and beyond, photographed and filmed by Saaral Studio.",
  alternates: { canonical: "/weddings" },
};
export default async function Weddings() {
  const works = await getWorks("wedding");
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <h1 className="max-w-3xl text-5xl font-light leading-tight md:text-7xl">Weddings, one chapter at a time</h1>
        <p className="mt-5 max-w-xl text-stone">Every wedding below is a short story with a beginning, a middle and a long lunch.</p>
      </section>
      <WeddingChapters works={works} />
    </>
  );
}
