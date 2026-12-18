import { redirect } from "next/navigation";
import { supabaseServer } from "@/lib/supabase/server";
export const metadata = { robots: { index: false, follow: false } };

export default async function Admin() {
  const db = await supabaseServer();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect("/login");
  // RLS only returns rows to the owner email set in supabase/schema.sql
  const { data } = await db.from("inquiries").select("*").order("created_at", { ascending: false }).limit(50);
  return (
    <section className="mx-auto max-w-4xl px-5 py-16 font-sans">
      <h1 className="font-serif text-4xl font-light italic">Inquiries</h1>
      {!data?.length && <p className="mt-6 text-stone">No inquiries yet.</p>}
      <ul className="mt-8 divide-y divide-ink/10">
        {data?.map((i) => (
          <li key={i.id} className="py-4">
            <p className="font-medium">{i.name} <span className="font-normal text-stone">({i.event_type}{i.event_date ? `, ${i.event_date}` : ""}{i.place ? `, ${i.place}` : ""})</span></p>
            <p className="mt-1 text-stone">{i.message}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
