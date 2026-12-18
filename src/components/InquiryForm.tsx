"use client";
import { useState } from "react";
import { waLink } from "@/lib/site";

export default function InquiryForm() {
  const [f, setF] = useState({ name: "", eventType: "wedding", date: "", place: "", notes: "" });
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });

  async function draft() {
    setBusy(true); setError("");
    try {
      const r = await fetch("/api/ai/draft", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error ?? "Could not draft the message.");
      setMessage(d.message);
    } catch (e) { setError((e as Error).message); } finally { setBusy(false); }
  }

  function send() {
    fetch("/api/inquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...f, message }) }).catch(() => {});
    window.open(waLink(message), "_blank", "noopener");
  }

  const input = "w-full rounded-none border-b border-ink/30 bg-transparent py-2 font-sans text-base focus:border-ink focus:outline-none";
  return (
    <div className="grid gap-5 font-sans md:grid-cols-2">
      <label>Your name<input className={input} value={f.name} onChange={set("name")} autoComplete="name" /></label>
      <label>Occasion
        <select className={input} value={f.eventType} onChange={set("eventType")}>
          <option value="wedding">Wedding</option><option value="birthday">Birthday</option>
        </select>
      </label>
      <label>Date<input className={input} value={f.date} onChange={set("date")} placeholder="e.g. 14 February" /></label>
      <label>Place<input className={input} value={f.place} onChange={set("place")} placeholder="Town or venue" /></label>
      <label className="md:col-span-2">Anything we should know<textarea className={input} rows={2} value={f.notes} onChange={set("notes")} /></label>
      <div className="md:col-span-2">
        <button type="button" onClick={draft} disabled={busy || !f.name} className="rounded-full border border-ink px-6 py-3 text-sm disabled:opacity-40">
          {busy ? "Drafting…" : "Draft my message"}
        </button>
        {error && <p role="alert" className="mt-3 text-sm text-red-800">{error}</p>}
      </div>
      {message && (
        <div className="md:col-span-2">
          <label>Your message (edit freely)
            <textarea className={`${input} border border-ink/30 p-3`} rows={5} value={message} onChange={(e) => setMessage(e.target.value)} />
          </label>
          <button type="button" onClick={send} className="mt-4 rounded-full bg-ink px-6 py-3 text-sm text-ivory">Send on WhatsApp</button>
        </div>
      )}
    </div>
  );
}
