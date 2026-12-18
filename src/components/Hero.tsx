import Image from "next/image";
import Link from "next/link";
export default function Hero() {
  return (
    <section className="relative flex h-[calc(100svh-4rem)] min-h-[520px] items-end overflow-hidden bg-ink">
      {/* Replace /public/images/hero.svg with a real photo (hero.jpg) and update src */}
      <Image src="/images/hero.svg" alt="" fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
      <div className="relative mx-auto w-full max-w-6xl px-5 pb-14 text-ivory md:pb-20">
        <h1 className="max-w-3xl text-5xl font-light leading-[1.05] tracking-tight md:text-7xl">
          Weddings and birthdays, told the way you will remember them.
        </h1>
        <p className="mt-5 max-w-xl text-lg text-ivory/85">
          Saaral is Tamil for drizzle: soft, unhurried, and everywhere at once. We photograph and film the quiet minutes between the big ones.
        </p>
        <div className="mt-8 flex flex-wrap gap-3 font-sans text-sm">
          <Link href="/weddings" className="rounded-full bg-ivory px-6 py-3 text-ink">See weddings</Link>
          <Link href="/birthdays" className="rounded-full border border-ivory/60 px-6 py-3">See birthdays</Link>
        </div>
      </div>
    </section>
  );
}
