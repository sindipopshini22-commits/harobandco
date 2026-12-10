import { company } from "../data/harob";
export default function Intro() {
  return (
    <section className="relative bg-ink px-6 py-28 md:py-40">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-12">
        <p className="reveal text-[11px] uppercase tracking-[0.32em] text-amber md:col-span-3">Tirana · Albania</p>
        <div className="md:col-span-9">
          <p className="reveal font-serif text-3xl leading-[1.2] md:text-5xl">{company.intro}</p>
          <p className="reveal mt-8 max-w-2xl text-base leading-relaxed text-slate-300" style={{ "--d": "120ms" }}>{company.focus}</p>
        </div>
      </div>
    </section>
  );
}
