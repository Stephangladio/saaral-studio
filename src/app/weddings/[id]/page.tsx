import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PhotoFrame from "@/components/PhotoFrame";
import Reveal from "@/components/Reveal";
import { getWedding, getWeddingIds } from "@/lib/weddings";

export const revalidate = 3600;

export async function generateStaticParams() {
    return (await getWeddingIds()).map((id) => ({ id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
    const { id } = await params;
    const w = await getWedding(id);
    if (!w) return { title: "Wedding not found" };
    return {
        title: `${w.title}: wedding gallery`,
        description: w.story?.slice(0, 155) ?? `Wedding photographs of ${w.title} by Saaral Studio.`,
        alternates: { canonical: `/weddings/${w.id}` },
        openGraph: w.cover ? { images: [w.cover] } : undefined,
    };
}

export default async function WeddingGallery({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const w = await getWedding(id);
    if (!w) notFound();

    return (
        // -mb-24 cancels the footer's top margin so the charcoal band meets the footer
        <div className="-mb-24">
            <section className="bg-ivory">
                <div className="mx-auto max-w-6xl px-5 py-14 md:py-20">
                    <Link href="/weddings" className="font-sans text-sm text-stone underline-offset-4 hover:underline">
                        Back to all weddings
                    </Link>
                    <h1 className="mt-6 max-w-3xl text-balance text-5xl font-light italic leading-tight md:text-7xl">{w.title}</h1>
                    {w.story && <p className="mt-6 max-w-xl leading-8 text-ink/80">{w.story}</p>}
                    <p className="mt-4 font-sans text-sm text-stone">
                        {w.photos.length} {w.photos.length === 1 ? "photograph" : "photographs"}
                    </p>
                </div>
            </section>

            <section className="bg-paper">
                <Reveal className="mx-auto max-w-6xl px-5 py-12 md:py-20">
                    {w.photos.length > 0 ? (
                        <ul className="grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
                            {w.photos.map((src, i) => (
                                <li key={`${src}-${i}`}>
                                    <PhotoFrame
                                        fit="contain"
                                        blur={false}
                                        src={src}
                                        alt={`${w.title}, wedding photograph ${i + 1}`}
                                        index={i}
                                        priority={i < 2}
                                        sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                                        className="aspect-[4/5]"
                                    />
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="text-stone">Photographs for this wedding are coming soon.</p>
                    )}
                </Reveal>
            </section>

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