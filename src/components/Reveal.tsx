"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Quiet entrance for a layout container: fades in and rises 16px once, as it scrolls into view.
 * Wrap whole chapters or panels with this, never a photo or a line of text.
 * Content starts visible, so nothing is hidden if JavaScript fails or the section is already on screen.
 */
export default function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const [state, setState] = useState<"visible" | "hidden" | "shown">("visible");

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return; // already on screen

        setState("hidden");
        const io = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setState("shown");
                    io.disconnect();
                }
            },
            { threshold: 0.12 }
        );
        io.observe(el);
        return () => io.disconnect();
    }, []);

    const motion = state === "hidden" ? "translate-y-4 opacity-0" : "translate-y-0 opacity-100";
    return (
        <div ref={ref} className={`transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none ${motion} ${className}`}>
            {children}
        </div>
    );
}