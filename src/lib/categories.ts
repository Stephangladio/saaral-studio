export type Category = {
    slug: string;
    /** Value stored in works.category */
    db: string;
    label: string;
    blurb: string;
    href: string;
};

export const featured: Category[] = [
    { slug: "weddings", db: "wedding", label: "Weddings", blurb: "Slow chapters, full families, long films.", href: "/weddings" },
    { slug: "birthdays", db: "birthday", label: "Birthdays", blurb: "First cakes, sixtieth surprises, messy joy.", href: "/birthdays" },
];

export const others: Category[] = [
    { slug: "piercing-ceremony", db: "piercing-ceremony", label: "Piercing Ceremony", blurb: "Small rituals, held gently.", href: "/events/piercing-ceremony" },
    { slug: "puberty-ceremony", db: "puberty-ceremony", label: "Puberty Ceremony", blurb: "A coming-of-age day with family close.", href: "/events/puberty-ceremony" },
    { slug: "baby-shower", db: "baby-shower", label: "Baby Shower", blurb: "Soft light while a new arrival is awaited.", href: "/events/baby-shower" },
    { slug: "holy-communion", db: "holy-communion", label: "Holy Communion", blurb: "A first communion day, quiet and full of light.", href: "/events/holy-communion" },
    { slug: "college-event", db: "college-event", label: "College Event", blurb: "Stage lights, farewells, friends in a hurry.", href: "/events/college-event" },
    { slug: "school-event", db: "school-event", label: "School Event", blurb: "Annual days and very proud parents.", href: "/events/school-event" },
];

export const eventBySlug = (slug: string) => others.find((c) => c.slug === slug);