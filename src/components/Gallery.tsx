"use client";
import { useEffect, useState } from "react";
import { GALLERY, TESTIMONIALS } from "@/data/content";
import { Icon, Photo, Reveal, SectionHead, Wrap } from "./ui";

const kinds = ["Todas", "Oficinas", "Teatro", "Educadores", "Legado"] as const;

export default function Gallery() {
  const [year, setYear] = useState<"Todos" | 2025 | 2026>("Todos");
  const [kind, setKind] = useState<(typeof kinds)[number]>("Todas");
  const [t, setT] = useState(0);
  useEffect(() => { const id = setInterval(() => setT((x) => (x + 1) % TESTIMONIALS.length), 7000); return () => clearInterval(id); }, []);
  const items = GALLERY.filter((g) => (year === "Todos" || g.year === year) && (kind === "Todas" || g.kind === kind));
  const chip = (on: boolean) => `rounded-full px-4 py-2 text-sm font-semibold transition ${on ? "bg-forest text-white" : "bg-white hover:bg-mint"}`;
  return (
    <section id="momentos" className="bg-mint/50 py-24">
      <Wrap>
        <SectionHead kicker="Vozes e melhores momentos" title="Sustentabilidade vivida. Histórias que ficam." />
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filtros da galeria">
          {(["Todos", 2025, 2026] as const).map((y) => <button key={y} aria-pressed={year === y} onClick={() => setYear(y)} className={chip(year === y)}>{y}</button>)}
          <span className="mx-2 hidden w-px bg-ink/20 sm:block" />
          {kinds.map((k) => <button key={k} aria-pressed={kind === k} onClick={() => setKind(k)} className={chip(kind === k)}>{k}</button>)}
        </div>
        <div className="grid grid-flow-dense auto-rows-[9rem] grid-cols-2 gap-3 sm:auto-rows-[11rem] sm:gap-4 md:grid-cols-4">
          {items.map((g, i) => (
            <Reveal key={g.id} delay={i * 0.04} className={`h-full ${i % 5 === 0 ? "col-span-2 row-span-2" : ""}`}>
              <figure className="group h-full overflow-hidden rounded-3xl">
                <Photo src={g.src} label={g.title} tone={i} className="h-full w-full transition duration-500 group-hover:scale-105" />
              </figure>
            </Reveal>
          ))}
          {!items.length && <p className="col-span-full text-ink/60">Nenhum registro para esse filtro.</p>}
        </div>

        <div className="mt-16 rounded-3xl bg-forest p-8 text-white sm:p-12" aria-roledescription="carrossel" aria-label="Depoimentos">
          <div aria-live="polite" className="min-h-[9rem]">
            <p className="font-display text-xl leading-relaxed sm:text-2xl">“{TESTIMONIALS[t].quote}”</p>
            <p className="mt-5 font-semibold text-sun">{TESTIMONIALS[t].author} <span className="font-normal text-white/70">· {TESTIMONIALS[t].role}</span></p>
          </div>
          <div className="mt-6 flex items-center gap-3">
            <button aria-label="Depoimento anterior" onClick={() => setT((t + TESTIMONIALS.length - 1) % TESTIMONIALS.length)} className="rounded-full bg-white/10 p-3 hover:bg-white/20"><Icon name="arrow" className="h-5 w-5 rotate-180" /></button>
            <button aria-label="Próximo depoimento" onClick={() => setT((t + 1) % TESTIMONIALS.length)} className="rounded-full bg-white/10 p-3 hover:bg-white/20"><Icon name="arrow" className="h-5 w-5" /></button>
            <span className="ml-2 text-sm text-white/60">{t + 1}/{TESTIMONIALS.length}</span>
          </div>
        </div>
      </Wrap>
    </section>
  );
}
