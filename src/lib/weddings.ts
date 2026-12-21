import { cache } from "react";
import { createClient } from "@supabase/supabase-js";

export type Wedding = {
    id: string;
    title: string;
    story?: string | null;
    cover?: string | null;
    photos: string[];
};

const client = () =>
    createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);

// cache() lets generateMetadata and the page share one lookup per request.
export const getWedding = cache(async (id: string): Promise<Wedding | null> => {
    const supabase = client();

    // Both queries start together, so the page waits for one round trip instead of two.
    const [workRes, extraRes] = await Promise.all([
        supabase
            .from("works")
            .select("id, category, title, story, image_url")
            .eq("id", id)
            .eq("category", "wedding")
            .maybeSingle(),
        supabase.from("work_images").select("image_url").eq("work_id", id).order("sort").order("id"),
    ]);

    const work = workRes.data;
    if (workRes.error || !work) return null;
    if (extraRes.error) console.error(`work_images query failed for work ${id}:`, extraRes.error.message);

    const photos = Array.from(
        new Set(
            [work.image_url, ...(extraRes.data ?? []).map((r) => r.image_url)]
                .map((u) => (typeof u === "string" ? u.trim() : ""))
                .filter(Boolean)
        )
    );

    return { id: String(work.id), title: work.title, story: work.story, cover: work.image_url, photos };
});

export async function getWeddingIds(): Promise<string[]> {
    try {
        const { data } = await client().from("works").select("id").eq("category", "wedding");
        return (data ?? []).map((r) => String(r.id));
    } catch {
        return [];
    }
}