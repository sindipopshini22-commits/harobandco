import { company } from "../data/harob";
export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink px-6 py-12">
      <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-8">
        <div>
          <div className="font-serif text-3xl">{company.name}</div>
          <div className="mt-1 text-sm italic text-slate-300 font-serif">{company.tagline}</div>
        </div>
        <ul className="flex flex-wrap gap-6 text-[11px] uppercase tracking-[0.24em] text-slate-300">
          {company.socials.map((s) => <li key={s.label}><a href={s.href} target="_blank" rel="noreferrer" className="hover:text-amber">{s.label}</a></li>)}
        </ul>
      </div>
      <p className="mx-auto mt-10 max-w-7xl text-[10px] uppercase tracking-[0.2em] text-slate-500">© {new Date().getFullYear()} Harob &amp; Co. · Tirana, Albania</p>
    </footer>
  );
}
