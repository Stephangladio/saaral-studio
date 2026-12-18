"use client";
import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";

export default function Login() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const { error } = await supabaseBrowser().auth.signInWithOtp({
      email, options: { emailRedirectTo: `${location.origin}/auth/callback?next=/admin` },
    });
    setStatus(error ? "error" : "sent");
  }
  return (
    <section className="mx-auto max-w-md px-5 py-24 font-sans">
      <h1 className="font-serif text-4xl font-light italic">Studio login</h1>
      <form onSubmit={submit} className="mt-8 space-y-4">
        <label className="block">Email
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border-b border-ink/30 bg-transparent py-2 focus:outline-none" />
        </label>
        <button className="rounded-full bg-ink px-6 py-3 text-sm text-ivory">Email me a login link</button>
      </form>
      {status === "sent" && <p className="mt-4">Check your inbox for the login link.</p>}
      {status === "error" && <p role="alert" className="mt-4 text-red-800">Could not send the link. Check the email and try again.</p>}
    </section>
  );
}
