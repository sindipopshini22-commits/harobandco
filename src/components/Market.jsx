import { places, pillars, marketStats } from "../data/harob";
export default function Market() {
  return (
    <section id="market" className="bg-navy px-6 py-24 md:py-36">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="reveal text-[11px] uppercase tracking-[0.32em] text-amber">Tirana &amp; Albania</p>
            <h2 className="reveal mt-3 font-serif text-4xl leading-tight md:text-6xl">From the capital to the Riviera.</h2>
          </div>
          <div className="reveal md:col-span-6 md:col-start-7 self-end text-slate-300 leading-relaxed">
            Albania pairs a capital in motion with an Adriatic and Ionian coastline. We guide investors across both, from Tirana apartments to Riviera villas and tourist complexes.
          </div>
        </div>

        {marketStats.length > 0 && (
          <div className="mt-16 grid gap-px bg-white/10 sm:grid-cols-3">
            {marketStats.map((s) => (
              <div key={s.label} className="bg-navy p-8">
                <div className="font-serif text-5xl text-amber-soft">{s.value}</div>
                <div className="mt-2 text-sm">{s.label}</div>
                <div className="mt-1 text-[10px] uppercase tracking-widest text-slate-500">{s.source}</div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-20 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {places.map((p, i) => (
            <a key={p.city} href={`https://harobandco.com/en/properties?city=${p.q}`} target="_blank" rel="noreferrer"
               className="reveal group bg-navy p-8 transition-colors hover:bg-slate-800" style={{ "--d": `${(i % 3) * 80}ms` }}>
              <p className="text-[10px] uppercase tracking-[0.28em] text-slate-500">{p.role}</p>
              <h3 className="mt-3 font-serif text-4xl transition-colors group-hover:text-amber">{p.city}</h3>
              <p className="mt-3 text-sm text-slate-300">{p.note}</p>
            </a>
          ))}
        </div>

        <div className="mt-20 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p) => (
            <div key={p.title} className="reveal border-t border-amber/60 pt-5">
              <h4 className="font-serif text-2xl">{p.title}</h4>
              <p className="mt-2 text-sm text-slate-300">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
