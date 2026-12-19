export type HeroSlide = {
    headline: string;
    subtitle: string;
    /** works.category to take the photo from */
    category: string;
    /** which photo of that category (0 = newest). Falls back to the first one if there are fewer. */
    nth: number;
};

export const heroSlides: HeroSlide[] = [
    { headline: "Weddings, told slowly.", subtitle: "Full families, long lunches and the hush before a promise.", category: "wedding", nth: 0 },
    { headline: "Birthdays, loud and close.", subtitle: "First cakes, sixtieth surprises and joy that gets everywhere.", category: "birthday", nth: 0 },
    { headline: "Two families, one long lunch.", subtitle: "The elders, the aunts and the cousins who never sit down.", category: "wedding", nth: 1 },
    { headline: "Small rituals, held gently.", subtitle: "Piercing days with family close and nerves quickly forgotten.", category: "piercing-ceremony", nth: 0 },
    { headline: "The quiet before the vows.", subtitle: "Garlands, glances and hands held between the big moments.", category: "wedding", nth: 2 },
    { headline: "A coming-of-age day.", subtitle: "Blessings, silk and very proud grandparents.", category: "puberty-ceremony", nth: 0 },
    { headline: "Soft light, a new arrival.", subtitle: "Gentle afternoons while a family waits to grow.", category: "baby-shower", nth: 0 },
    { headline: "Candles, chaos, cake.", subtitle: "The best frames are of grown-ups down on their knees.", category: "birthday", nth: 1 },
    { headline: "Stages, lights, friends.", subtitle: "College fests and farewells, caught as they happen.", category: "college-event", nth: 0 },
    { headline: "Annual days, proud parents.", subtitle: "Sports mornings, stage fright and flowers in small hands.", category: "school-event", nth: 0 },
];