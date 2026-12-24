"use client";
import { useState } from "react";
import { GALLERY } from "@/data/content";
import { Photo, Reveal, SectionHead, Wrap } from "./ui";

const kinds = ["Todas", "Oficinas", "Teatro", "Educadores", "Legado"] as const;

export default function Gallery() {
  const [year, setYear] = useState<"Todos" | 2025 | 2026>("Todos");
  const [kind, setKind] = useState<(typeof kinds)[number]>("Todas");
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

      </Wrap>
    </section>
  );
}
