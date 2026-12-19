export default function Loading() {
    return (
        <div role="status" aria-live="polite" className="flex min-h-[60svh] flex-col items-center justify-center gap-5 bg-ivory px-5 text-center">
            <span
                aria-hidden="true"
                className="h-10 w-10 animate-spin rounded-full border-2 border-ink/15 border-t-ink motion-reduce:animate-none"
            />
            <p className="text-2xl font-light italic text-stone">Opening the gallery…</p>
            <span className="sr-only">Loading wedding gallery</span>
        </div>
    );
}