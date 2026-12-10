import { useEffect, useState } from "react";
import { company } from "../data/harob";

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => setSolid(window.scrollY > window.innerHeight * 0.9);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${solid || open ? "bg-ink/85 backdrop-blur-md border-b border-white/5" : ""}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <a href="#top" className={`font-serif text-xl tracking-wide transition-opacity duration-500 ${solid || open ? "opacity-100" : "opacity-0"}`}>
          {company.name}
        </a>
        <nav className="hidden gap-9 md:flex">
          {company.nav.map((n) => (
            <a key={n.href} href={n.href} className="text-[11px] uppercase tracking-[0.24em] text-bone/80 transition-colors hover:text-amber">{n.label}</a>
          ))}
        </nav>
        <button aria-label="Menu" onClick={() => setOpen(!open)} className="md:hidden text-[11px] uppercase tracking-[0.24em]">{open ? "Close" : "Menu"}</button>
      </div>
      {open && (
        <nav className="flex flex-col gap-5 px-6 pb-8 md:hidden">
          {company.nav.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="font-serif text-3xl">{n.label}</a>
          ))}
        </nav>
      )}
    </header>
  );
}
