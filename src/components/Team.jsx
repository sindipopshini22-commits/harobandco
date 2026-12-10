import { useState } from "react";
import { team } from "../data/harob";

const initials = (n) => n.replace("Dr. ", "").split(" ").map((w) => w[0]).slice(0, 2).join("");

function Member({ m, i }) {
  const [bad, setBad] = useState(false);
  return (
    <a href={m.href} target="_blank" rel="noreferrer" className="reveal group block" style={{ "--d": `${i * 90}ms` }}>
      <div className="relative aspect-[4/5] overflow-hidden bg-slate-800">
        {m.img && !bad ? (
          <img src={m.img} alt={m.name} loading="lazy" referrerPolicy="no-referrer" onError={() => setBad(true)}
               className="h-full w-full object-cover object-top grayscale-[.55] transition duration-[900ms] group-hover:scale-105 group-hover:grayscale-0" />
        ) : (
          <div className="facade grid h-full w-full place-items-center bg-gradient-to-b from-slate-700 to-navy font-serif text-6xl text-amber/70">{initials(m.name)}</div>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-amber/0 transition-all duration-500 group-hover:bg-amber" />
      </div>
      <h3 className="mt-5 font-serif text-2xl leading-tight transition-colors group-hover:text-amber">{m.name}</h3>
      <p className="mt-1 text-[11px] uppercase tracking-[0.22em] text-slate-300">{m.role}</p>
      {m.base && <p className="mt-1 text-xs text-slate-500">{m.base}</p>}
    </a>
  );
}

export default function Team() {
  return (
    <section id="team" className="bg-slate-900 px-6 py-24 md:py-32">
      <div className="mx-auto max-w-7xl">
        <p className="reveal text-[11px] uppercase tracking-[0.32em] text-amber">Our team</p>
        <h2 className="reveal mt-3 font-serif text-4xl md:text-6xl">The people behind the skyline.</h2>
        <div className="mt-16 grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-3 lg:grid-cols-5">
          {team.map((m, i) => <Member key={m.name} m={m} i={i} />)}
        </div>
      </div>
    </section>
  );
}
