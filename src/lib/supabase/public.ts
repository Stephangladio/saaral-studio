import { createClient } from "@supabase/supabase-js";
// Cookie-free client for public reads, so pages stay statically cached (ISR).
export function publicClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return url && key ? createClient(url, key) : null;
}
