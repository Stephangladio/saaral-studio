import { NextResponse } from "next/server";
import { publicClient } from "@/lib/supabase/public";
const s = (v: unknown, n: number) => String(v ?? "").slice(0, n);

export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}));
  const db = publicClient();
  if (!db || !s(b.name, 60)) return NextResponse.json({ ok: false }, { status: 400 });
  const { error } = await db.from("inquiries").insert({
    name: s(b.name, 60), event_type: b.eventType === "birthday" ? "birthday" : "wedding",
    event_date: s(b.date, 40), place: s(b.place, 80), message: s(b.message, 1000),
  });
  return NextResponse.json({ ok: !error });
}
