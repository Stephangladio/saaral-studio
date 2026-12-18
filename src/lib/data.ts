import { publicClient } from "./supabase/public";

export type Work = { id: string; category: "wedding" | "birthday"; title: string; place: string; story: string; image_url?: string | null };
export type Testimonial = { id: string; quote: string; name: string; context: string };

// Sample content. Shown until the Supabase tables have rows. Replace with real work.
const works: Work[] = [
  { id: "w1", category: "wedding", title: "Meenakshi and Karthik", place: "Madurai", story: "The temple bells started before the muhurtham did. We spent the morning with the mothers, and the evening with the cousins who never sat down." },
  { id: "w2", category: "wedding", title: "Anjali and Rohan", place: "Pondicherry", story: "A courtyard wedding under a monsoon sky. The rain arrived at the vows and nobody moved." },
  { id: "w3", category: "wedding", title: "Divya and Arun", place: "Coimbatore", story: "A small guest list and a long lunch. The film follows one grandfather's walk down the aisle." },
  { id: "b1", category: "birthday", title: "Aarav turns five", place: "Chennai", story: "Cake on the floor by four o'clock. The best frames are of the grown-ups on their knees." },
  { id: "b2", category: "birthday", title: "Amma at sixty", place: "Trichy", story: "Three generations, one saree, and a surprise the family kept for six months." },
  { id: "b3", category: "birthday", title: "Meera's first", place: "Bengaluru", story: "A first birthday told in small hands, balloon strings and one very serious cake." },
  { id: "b4", category: "birthday", title: "Ishaan at ten", place: "Cuddalore", story: "A terrace party, a borrowed speaker and fifteen friends who would not stop running." },
];
const testimonials: Testimonial[] = [
  { id: "t1", quote: "They noticed my father wiping his eyes during the vows. That frame is now on our wall.", name: "Meenakshi", context: "Wedding, Madurai" },
  { id: "t2", quote: "Fifteen children, one terrace, no stress. We got every moment, and the delivery was early.", name: "Priya", context: "Birthday, Cuddalore" },
  { id: "t3", quote: "Our families still ask who the photographer was. We say they were just there, and somehow everywhere.", name: "Anjali", context: "Wedding, Pondicherry" },
];

export async function getWorks(category: Work["category"]): Promise<Work[]> {
  const db = publicClient();
  if (db) {
    const { data } = await db.from("works").select("id,category,title,place,story,image_url").eq("category", category).eq("published", true).order("sort");
    if (data?.length) return data as Work[];
  }
  return works.filter((w) => w.category === category);
}

export async function getTestimonials(): Promise<Testimonial[]> {
  const db = publicClient();
  if (db) {
    const { data } = await db.from("testimonials").select("id,quote,name,context").eq("published", true).order("sort");
    if (data?.length) return data as Testimonial[];
  }
  return testimonials;
}
