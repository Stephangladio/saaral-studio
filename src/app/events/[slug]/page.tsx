import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PhotoFrame from "@/components/PhotoFrame";
import Reveal from "@/components/Reveal";
import { eventBySlug, others } from "@/lib/categories";
import { getCategoryWorks } from "@/lib/works";

export const revalidate = 3600;

export function generateStaticParams() {
    return others.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const c = eventBySlug(slug);
    if (!c) return { title: "Gallery not found" };
    return {
        title: `${c.label} photography`,
        description: `${c.blurb} ${c.label} photographs by Saaral Studio.`,
        alternates: { canonical: c.href },
    };
}

export default async function EventGallery({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const c = eventBySlug(slug);
    if (!c) notFound();
    const works = await getCategoryWorks(c.db);

    return (
        // -mb-24 cancels the footer's top margin so the charcoal band meets the footer
        <div className="-mb-24">
            <section className="bg-ivory">
                <div className="mx-auto max-w-6xl px-5 py-14 md:py-20">
                    <Link href="/" className="font-sans text-sm text-stone underline-offset-4 hover:underline">Back to home</Link>
                    <h1 className="mt-6 max-w-3xl text-balance text-5xl font-light italic leading-tight md:text-7xl">{c.label}</h1>
                    <p className="mt-6 max-w-xl leading-8 text-ink/80">{c.blurb}</p>
                </div>
            </section>

            <section className="bg-paper">
                <Reveal className="mx-auto max-w-6xl px-5 py-12 md:py-20">
                    {works.length > 0 ? (
                        <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                            {works.map((w, i) => (
                                <li key={w.id}>
                                    <PhotoFrame
                                        fit="contain"
                                        blur={false}
                                        src={w.image_url}
                                        alt={`${w.title}, ${c.label.toLowerCase()}`}
                                        index={i}
                                        priority={i < 2}
                                        sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                                        className="aspect-[4/5]"
                                    />
                                    <h2 className="mt-4 text-2xl font-light italic">{w.title}</h2>
                                    {w.story && <p className="mt-2 max-w-md text-ink/80">{w.story}</p>}
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="text-stone">Photographs for this category are coming soon.</p>
                    )}
                </Reveal>
            </section>

            <section className="bg-ink text-ivory">
                <Reveal className="mx-auto max-w-6xl px-5 py-20 md:py-28">
                    <h2 className="max-w-2xl text-balance text-4xl font-light italic leading-tight md:text-5xl">Planning your own day?</h2>
                    <p className="mt-4 max-w-md text-ivory/70">Tell us the date and the place. We will reply on WhatsApp.</p>
                    <Link href="/#inquire" className="mt-8 inline-block rounded-full bg-ivory px-6 py-3 font-sans text-sm text-ink">Check our dates</Link>
                </Reveal>
            </section>
        </div>
    );
}