"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  type PanInfo,
  type Variants,
} from "framer-motion";
import { heroSlides as slides } from "@/lib/heroSlides";

const SLIDE_MS = 6000; // time each slide stays on screen
const CELL = 28; // width of one dot cell in px (matches Tailwind w-7 / h-7); 10 cells fit a 360px phone
const EASE = [0.22, 1, 0.36, 1] as const;

/** images[i] is the background for slides[i]. Missing images fall back to the placeholder. */
export default function Hero({ images = [] }: { images?: (string | undefined)[] }) {
  const reduce = useReducedMotion();
  const n = slides.length;
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState(false);
  const [focused, setFocused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const hold = hover || focused || dragging;

  // 0 to 1 progress of the current slide. It fills the ring and also triggers the auto-advance,
  // so the ring and the slide change can never drift apart.
  const progress = useMotionValue(0);

  useAnimationFrame((_, delta) => {
    if (hold || reduce) return;
    const p = progress.get() + Math.min(delta, 100) / SLIDE_MS;
    if (p >= 1) {
      setActive((a) => (a + 1) % n);
      progress.set(0);
    } else {
      progress.set(p);
    }
  });

  const goTo = (i: number) => {
    setActive(((i % n) + n) % n);
    progress.set(0);
  };

  // The hopping camera: slides sideways on a spring while arcing up and tilting in the travel direction.
  const hopX = useMotionValue(0);
  const hopY = useMotionValue(0);
  const tilt = useMotionValue(0);
  const prev = useRef(0);

  useEffect(() => {
    const from = prev.current;
    if (from === active) return;
    prev.current = active;
    if (reduce) {
      hopX.set(active * CELL);
      return;
    }
    const dist = Math.abs(active - from);
    const dir = active > from ? 1 : -1;
    const height = Math.min(10 + dist * 3, 22);
    const duration = 0.5 + dist * 0.05;
    const runs = [
      animate(hopX, active * CELL, { type: "spring", stiffness: 190, damping: 17, mass: 0.8 }),
      animate(hopY, [0, -height, 0], { duration, times: [0, 0.5, 1], ease: ["easeOut", "easeIn"] }),
      animate(tilt, [0, dir * 16, 0], { duration, times: [0, 0.5, 1], ease: "easeInOut" }),
    ];
    return () => runs.forEach((r) => r.stop());
  }, [active, reduce, hopX, hopY, tilt]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    setDragging(false);
    const swipe = info.offset.x + info.velocity.x * 0.2;
    if (swipe < -80) goTo(active + 1);
    else if (swipe > 80) goTo(active - 1);
  };

  const y = reduce ? 0 : 20;
  const textContainer: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.16, delayChildren: 0.4 } },
    exit: { transition: { staggerChildren: 0.05, staggerDirection: -1 } },
  };
  const textItem: Variants = {
    hidden: { opacity: 0, y },
    show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
    exit: { opacity: 0, y: reduce ? 0 : -10, transition: { duration: 0.3, ease: "easeIn" } },
  };

  const slide = slides[active];
  const upNext = (active + 1) % n;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured stories"
      className="relative h-[calc(100svh-4rem)] min-h-[560px] touch-pan-y overflow-hidden bg-ink text-ivory"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
      onPointerLeave={() => setHover(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && setFocused(true)}
      onBlur={() => setFocused(false)}
    >
      <h1 className="sr-only">Saaral Studio: wedding and birthday photography</h1>

      {/* Backgrounds. The layer is draggable: swipe or drag left and right to change slide. */}
      <motion.div
        className="absolute inset-0"
        drag="x"
        dragDirectionLock
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.18}
        dragMomentum={false}
        onDragStart={() => setDragging(true)}
        onDragEnd={onDragEnd}
      >
        {/* initial={false}: the first slide is in the server HTML, so the hero image paints immediately */}
        <AnimatePresence initial={false}>
          <motion.div
            key={active}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: reduce ? 1 : 1.06 }}
            animate={{ opacity: 1, scale: 1, transition: { duration: 0.9, ease: "easeOut" } }}
            exit={{ opacity: 0, scale: reduce ? 1 : 0.97, transition: { duration: 0.9, ease: "easeIn" } }}
          >
            {/* Ken Burns: very slow zoom on the active image, drifting back and forth */}
            <motion.div
              className="absolute inset-0"
              initial={{ scale: 1 }}
              animate={reduce ? { scale: 1 } : { scale: 1.06 }}
              transition={{ duration: 15, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
            >
              {/* Wide screens only: a blurred copy fills the space beside the photo. Phones never load it. */}
              <Image
                src={images[active] ?? "/images/hero.svg"}
                alt=""
                aria-hidden
                fill
                sizes="10vw"
                quality={30}
                className="hidden scale-125 object-cover opacity-70 blur-2xl md:block"
              />
              <Image
                src={images[active] ?? "/images/hero.svg"}
                alt=""
                fill
                priority={active === 0}
                draggable={false}
                sizes="100vw"
                className="select-none object-cover object-[center_30%] [image-orientation:from-image] md:object-contain md:object-right"
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Preload only the next slide, so a crossfade never reveals a half-loaded photo
          without downloading all 10 images up front */}
      <div aria-hidden="true" className="pointer-events-none absolute h-px w-px overflow-hidden opacity-0">
        <Image key={upNext} src={images[upNext] ?? "/images/hero.svg"} alt="" fill sizes="100vw" loading="eager" />
      </div>

      {/* Overlays keep text readable on any photo */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/35 to-ink/10" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/45 via-transparent to-transparent" />

      {/* Content is bottom-left. The wrapper ignores pointer events so swipes start anywhere. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10">
        <div className="mx-auto max-w-6xl px-5 pb-6 md:pb-10">
          <div className="max-w-2xl">
            <p className="font-sans text-sm text-ivory/75">Saaral Studio · Photography and film</p>

            <div className="mt-4 flex min-h-[11rem] flex-col justify-end md:min-h-[14rem]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${active + 1} of ${n}`}
                  variants={textContainer}
                  initial="hidden"
                  animate="show"
                  exit="exit"
                >
                  <motion.h2 variants={textItem} className="text-balance text-5xl font-light italic leading-[1.05] tracking-tight md:text-7xl">
                    {slide.headline}
                  </motion.h2>
                  <motion.p variants={textItem} className="mt-4 max-w-md text-lg text-ivory/85">
                    {slide.subtitle}
                  </motion.p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="pointer-events-auto mt-6 flex flex-wrap gap-3 font-sans text-sm">
              <Link href="#galleries" className="rounded-full bg-ivory px-6 py-3 text-ink">See our galleries</Link>
              <Link href="/#inquire" className="rounded-full border border-ivory/60 px-6 py-3">Check our dates</Link>
            </div>
          </div>

          {/* Dot track, bottom-left. The camera token hops from dot to dot. */}
          <div role="group" aria-label="Choose slide" className="pointer-events-auto relative -ml-[11px] mt-7 flex w-max max-w-full">
            {slides.map((s, i) => (
              <button
                key={s.headline}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Go to slide ${i + 1}: ${s.headline}`}
                aria-current={i === active}
                className="group flex h-7 w-7 items-center justify-center"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-ivory/50 transition-all duration-300 group-hover:scale-150 group-hover:bg-ivory" />
              </button>
            ))}

            {/* Token: progress ring plus a tiny camera. Clicks pass through to the dot beneath. */}
            <motion.span
              aria-hidden="true"
              style={{ x: hopX, y: hopY }}
              className="pointer-events-none absolute left-0 top-0 flex h-7 w-7 items-center justify-center text-ivory drop-shadow-[0_0_6px_rgba(243,237,224,0.35)]"
            >
              <svg viewBox="0 0 40 40" className="absolute inset-0 h-full w-full -rotate-90">
                <circle cx="20" cy="20" r="16" fill="rgba(38,35,31,0.6)" stroke="rgba(243,237,224,0.28)" strokeWidth="2" />
                <motion.circle
                  cx="20"
                  cy="20"
                  r="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  style={{ pathLength: reduce ? 1 : progress }}
                />
              </svg>
              <motion.span style={{ rotate: tilt }} className="relative flex">
                <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z" />
                  <circle cx="12" cy="13" r="3.5" />
                </svg>
              </motion.span>
            </motion.span>
          </div>
        </div>
      </div>
    </section>
  );
}