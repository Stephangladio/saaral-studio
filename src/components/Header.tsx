import Link from "next/link";
export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-ink/10 bg-ivory/90 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 font-sans text-sm">
        <Link href="/" className="font-serif text-2xl italic">Saaral Studio</Link>
        <div className="flex gap-6">
          <Link href="/weddings" className="hover:underline underline-offset-4">Weddings</Link>
          <Link href="/birthdays" className="hover:underline underline-offset-4">Birthdays</Link>
          <Link href="/#inquire" className="hover:underline underline-offset-4">Inquire</Link>
        </div>
      </nav>
    </header>
  );
}
