import { publicClient } from "@/lib/supabase/public";
import { heroSlides } from "@/lib/heroSlides";

export type CategoryWork = {
    id: string;
    title: string;
    story?: string | null;
    image_url?: string | null;
};

// Uses only columns that exist in public.works: id, category, title, story, image_url, created_at.
export async function getCategoryWorks(db: string): Promise<CategoryWork[]> {
    const supabase = publicClient();
    if (!supabase) return [];
    const { data, error } = await supabase
        .from("works")
        .select("id, title, story, image_url")
        .eq("category", db)
        .order("created_at", { ascending: false });
    if (error) {
        console.error(`works query failed for ${db}:`, error.message);
        return [];
    }
    return (data ?? []) as CategoryWork[];
}

// One query for every card image on the home page: the newest photo per category.
export async function getCategoryCovers(dbs: string[]): Promise<Record<string, string>> {
    const supabase = publicClient();
    if (!supabase) return {};
    const { data, error } = await supabase
        .from("works")
        .select("category, image_url")
        .in("category", dbs)
        .not("image_url", "is", null)
        .order("created_at", { ascending: false });
    if (error) {
        console.error("cover query failed:", error.message);
        return {};
    }
    const covers: Record<string, string> = {};
    for (const row of data ?? []) {
        const url = typeof row.image_url === "string" ? row.image_url.trim() : "";
        if (url && !covers[row.category]) covers[row.category] = url;
    }
    return covers;
}

// One photo per hero slide. Order of preference for slide i:
// 1) the i-th row you added with category "hero", 2) the slide's own category, 3) any photo.
export async function getHeroImages(): Promise<(string | undefined)[]> {
    const none = heroSlides.map(() => undefined);
    const supabase = publicClient();
    if (!supabase) return none;

    const { data, error } = await supabase
        .from("works")
        .select("category, image_url")
        .not("image_url", "is", null)
        .order("created_at", { ascending: false });
    if (error) {
        console.error("hero images query failed:", error.message);
        return none;
    }

    const byCat: Record<string, string[]> = {};
    const all: string[] = [];
    for (const row of data ?? []) {
        const url = typeof row.image_url === "string" ? row.image_url.trim() : "";
        if (!url) continue;
        const list = (byCat[row.category] ??= []);
        if (!list.includes(url)) list.push(url);
        if (!all.includes(url)) all.push(url);
    }

    const pinned = [...(byCat["hero"] ?? [])].reverse(); // oldest first, in the order you added them
    return heroSlides.map(
        (s, i) => pinned[i] ?? byCat[s.category]?.[s.nth] ?? byCat[s.category]?.[0] ?? all[i % Math.max(all.length, 1)]
    );
}