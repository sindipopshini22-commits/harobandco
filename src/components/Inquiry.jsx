import { useState } from "react";
import { company, cityOptions } from "../data/harob";

// No backend needed: the form composes a WhatsApp message (and mailto if an email is set).
// To post to your own endpoint instead, set VITE_FORM_ENDPOINT in .env.
export default function Inquiry() {
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState("");

  async function submit(e) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    const text = `Hello Harob & Co., I'd like a viewing.\nName: ${f.name}\nPhone/Email: ${f.contact}\nInterest: ${f.interest} in ${f.city}\n${f.message || ""}`;
    const endpoint = import.meta.env.VITE_FORM_ENDPOINT;
    try {
      if (endpoint) {
        const r = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) });
        if (!r.ok) throw new Error();
      } else {
        window.open(`https://wa.me/${company.phoneRaw}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      }
      setSent(true); setErr("");
    } catch { setErr("Something went wrong. Please call us instead."); }
  }

  return (
    <section id="viewing" className="relative overflow-hidden bg-gradient-to-b from-slate-900 to-ink px-6 py-28 md:py-40">
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-amber/20 blur-[140px]" />
      <div className="relative mx-auto grid max-w-7xl gap-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="reveal text-[11px] uppercase tracking-[0.32em] text-amber">Viewing &amp; inquiry</p>
          <h2 className="reveal mt-3 font-serif text-4xl leading-tight md:text-6xl">See it in the evening light.</h2>
          <dl className="reveal mt-12 space-y-6 text-sm">
            <div><dt className="text-[10px] uppercase tracking-[0.28em] text-slate-500">Office</dt><dd className="mt-1"><a href={company.mapUrl} target="_blank" rel="noreferrer" className="hover:text-amber">{company.address}</a></dd></div>
            <div><dt className="text-[10px] uppercase tracking-[0.28em] text-slate-500">Phone / WhatsApp</dt><dd className="mt-1"><a href={`tel:+${company.phoneRaw}`} className="hover:text-amber">{company.phone}</a></dd></div>
            {company.email && <div><dt className="text-[10px] uppercase tracking-[0.28em] text-slate-500">Email</dt><dd className="mt-1"><a href={`mailto:${company.email}`} className="hover:text-amber">{company.email}</a></dd></div>}
            <div><dt className="text-[10px] uppercase tracking-[0.28em] text-slate-500">Video call</dt><dd className="mt-1"><a href={company.bookingUrl} target="_blank" rel="noreferrer" className="border-b border-amber pb-0.5 hover:text-amber">Book a meeting</a></dd></div>
          </dl>
        </div>

        <form onSubmit={submit} className="reveal grid gap-8 md:col-span-6 md:col-start-7">
          <input className="field" name="name" required placeholder="Full name" autoComplete="name" />
          <input className="field" name="contact" required placeholder="Phone or email" />
          <div className="grid gap-8 sm:grid-cols-2">
            <select className="field" name="interest" defaultValue="Buying">
              {["Buying", "Selling", "Renting", "Investing"].map((o) => <option key={o} className="bg-slate-900">{o}</option>)}
            </select>
            <select className="field" name="city" defaultValue="Tirana">
              {cityOptions.map((o) => <option key={o} className="bg-slate-900">{o}</option>)}
            </select>
          </div>
          <textarea className="field resize-none" name="message" rows={3} placeholder="Tell us what you are looking for" />
          <button className="group mt-2 flex items-center justify-between border border-amber px-6 py-4 text-[11px] uppercase tracking-[0.28em] transition-colors hover:bg-amber hover:text-ink">
            Request a viewing <span className="transition-transform group-hover:translate-x-1">→</span>
          </button>
          {sent && <p className="text-sm text-amber-soft">Thank you. We'll be in touch shortly.</p>}
          {err && <p className="text-sm text-rose-glow">{err}</p>}
        </form>
      </div>
    </section>
  );
}
