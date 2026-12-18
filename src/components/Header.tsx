import Link from "next/link";
export default function Header() {
  return (
    // Solid background: no blur or transparency, so photos no longer show through the bar
    <header className="sticky top-0 z-30 border-b border-ink/10 bg-ivory">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 font-sans text-sm">
        <Link href="/" className="font-serif text-2xl italic">Saaral Studio</Link>
        <div className="flex gap-6">
          <Link href="/weddings" className="underline-offset-4 hover:underline">Weddings</Link>
          <Link href="/birthdays" className="underline-offset-4 hover:underline">Birthdays</Link>
          <Link href="/#inquire" className="underline-offset-4 hover:underline">Inquire</Link>
        </div>
      </nav>
    </header>
  );
}