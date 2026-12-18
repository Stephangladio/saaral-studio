import Link from "next/link";
export default function Footer() {
  return (
    // pb-28 leaves room for the fixed WhatsApp button so it never covers footer text
    <footer className="mt-24 border-t border-ink/10 px-5 pb-28 pt-10 font-sans text-sm text-stone">
      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4">
        <p>© {new Date().getFullYear()} Saaral Studio</p>
        <Link href="/login" className="hover:underline">Studio login</Link>
      </div>
    </footer>
  );
}