import { useState } from "react";
import { properties } from "../data/harob";

function Card({ p, i }) {
  const [bad, setBad] = useState(false);
  // placeholder "facade" art until a real photo URL is set in data.img
  const x = 20 + ((i * 23) % 60), y = 25 + ((i * 37) % 50);
  return (
    <a href={p.href} target="_blank" rel="noreferrer" className="reveal group block" style={{ "--d": `${(i % 3) * 90}ms` }}>
      <div className="relative aspect-[4/5] overflow-hidden bg-slate-800">
        {p.img && !bad ? (
          <img src={p.img} alt={p.title} loading="lazy" referrerPolicy="no-referrer" onError={() => setBad(true)} className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
        ) : (
          <div className="facade lit absolute inset-0 bg-gradient-to-b from-slate-700 to-navy transition-transform duration-[1200ms] group-hover:scale-105" style={{ "--x": `${x}%`, "--y": `${y}%` }} />
        )}
        <span className="absolute left-4 top-4 bg-ink/70 px-3 py-1 text-[10px] uppercase tracking-[0.24em] backdrop-blur">{p.tag}</span>
        <span className="absolute bottom-4 right-4 font-serif text-2xl text-amber-soft">{p.price}</span>
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-serif text-2xl leading-tight transition-colors group-hover:text-amber">{p.title}</h3>
          <p className="mt-1 text-sm text-slate-300">{p.place}</p>
        </div>
        <span className="mt-1 text-amber transition-transform group-hover:translate-x-1">→</span>
      </div>
      <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-slate-500">
        {[p.layout, p.area, p.agent].filter(Boolean).join("  ·  ")}
      </p>
    </a>
  );
}

export default function Residences() {
  return (
    <section id="residences" className="bg-gradient-to-b from-ink to-slate-900 px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="reveal text-[11px] uppercase tracking-[0.32em] text-amber">Latest properties</p>
            <h2 className="reveal mt-3 font-serif text-4xl md:text-6xl">Featured residences</h2>
          </div>
          <a href="https://harobandco.com/en/properties" target="_blank" rel="noreferrer" className="reveal border-b border-amber pb-1 text-[11px] uppercase tracking-[0.24em] hover:text-amber">View all properties</a>
        </div>
        <div className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {properties.map((p, i) => <Card key={p.id} p={p} i={i} />)}
        </div>
      </div>
    </section>
  );
}
