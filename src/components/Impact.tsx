"use client";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import type { Edition } from "@/data/content";
import { Counter, Reveal, SectionHead, Wrap } from "./ui";

type Filter = "all" | "2025" | "2026" | string;

export default function Impact({ editions }: { editions: Edition[] }) {
  const [f, setF] = useState<Filter>("all");
  const [edition, setEdition] = useState(editions[0].slug);
  const rows = useMemo(() => {
    if (f === "all") return editions;
    if (f === "edition") return editions.filter((e) => e.slug === edition);
    return editions.filter((e) => String(e.year) === f);
  }, [f, edition, editions]);

  const sum = (k: keyof Edition) => rows.reduce((a, e) => a + (e[k] as number), 0);
  const cities = new Set(rows.flatMap((e) => e.cities)).size;
  const approx = rows.some((e) => e.approx);
  const cards = [
    { label: "Estudantes", v: sum("students") }, { label: "Professores e educadores", v: sum("educators") },
    { label: "Registros de escolas", v: sum("schools") }, { label: "Mudas", v: sum("seedlings") },
    { label: "Coletoras", v: sum("collectors") }, { label: "Municípios", v: cities, plain: true },
  ];
  const max = Math.max(...editions.map((e) => e.students));
  const tabs: [Filter, string][] = [["all", "Acumulado"], ["2025", "2025"], ["2026", "2026"], ["edition", "Edição"]];

  return (
    <section id="impacto" className="relative overflow-hidden bg-forest py-24 text-white">
      <div className="grain absolute inset-0" />
      <Wrap className="relative">
        <SectionHead light kicker="Nosso impacto" title="Conhecimento que se transforma em ação." />
        <div role="tablist" aria-label="Filtrar indicadores" className="mb-3 flex flex-wrap gap-2">
          {tabs.map(([k, l]) => (
            <button key={k} role="tab" aria-selected={f === k} onClick={() => setF(k)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition ${f === k ? "bg-sun text-forest" : "bg-white/10 hover:bg-white/20"}`}>{l}</button>
          ))}
        </div>
        {f === "edition" && (
          <div className="mb-3 flex flex-wrap gap-2" role="group" aria-label="Escolher edição">
            {editions.map((e) => (
              <button key={e.slug} onClick={() => setEdition(e.slug)} aria-pressed={edition === e.slug}
                className={`rounded-full border px-4 py-1.5 text-sm ${edition === e.slug ? "border-sun text-sun" : "border-white/30 text-white/80"}`}>{e.n}ª · {e.sponsor} {e.year}</button>
            ))}
          </div>
        )}
        <div key={f + edition} className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal key={c.label} delay={i * 0.06}>
              <div className="rounded-3xl border border-white/15 bg-white/[0.07] p-6 backdrop-blur transition hover:-translate-y-1 hover:bg-white/10">
                <div className="font-display text-4xl font-extrabold text-sun sm:text-5xl"><Counter value={c.v} plus={!c.plain && approx} /></div>
                <div className="mt-2 text-sm text-white/80 sm:text-base">{c.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-4 text-sm text-white/60">Base de cálculo: soma dos registros por edição, não necessariamente pessoas ou escolas únicas. O sinal “+” indica números parciais/consolidação em andamento.</p>

        <div className="mt-14 rounded-3xl bg-white/[0.06] p-6 sm:p-8">
          <h3 className="mb-6 text-xl font-bold">Evolução por edição — estudantes</h3>
          <ul className="space-y-4">
            {editions.map((e, i) => (
              <li key={e.slug} className="grid grid-cols-[7.5rem_1fr_4.5rem] items-center gap-3 text-sm sm:grid-cols-[10rem_1fr_5rem]">
                <span className="text-white/80">{e.n}ª · {e.sponsor} {e.year}</span>
                <div className="h-4 overflow-hidden rounded-full bg-white/10">
                  <motion.div className="h-full rounded-full bg-gradient-to-r from-leaf to-sun" initial={{ width: 0 }} whileInView={{ width: `${(e.students / max) * 100}%` }} viewport={{ once: false, amount: 0.8 }} transition={{ duration: 1, delay: i * 0.1 }} />
                </div>
                <span className="text-right font-semibold">{e.students.toLocaleString("pt-BR")}{e.approx ? "+" : ""}</span>
              </li>
            ))}
          </ul>
        </div>
      </Wrap>
    </section>
  );
}
