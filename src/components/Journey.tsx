"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MUNICIPALITIES, type Edition } from "@/data/content";
import { Reveal, SectionHead, Wrap } from "./ui";

export default function Journey({ editions }: { editions: Edition[] }) {
  const [sel, setSel] = useState(editions[0].slug);
  const cur = editions.find((e) => e.slug === sel)!;
  const plus = cur.approx ? "+" : "";
  return (
    <section id="trajetoria" className="bg-cream py-24">
      <Wrap>
        <SectionHead kicker="Nossa trajetória" title="Uma jornada que cresce com a Amazônia." />
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <ol className="relative space-y-3 border-l-2 border-leaf/30 pl-6">
            {editions.map((e) => (
              <li key={e.slug} className="relative">
                <span className={`absolute -left-[2.15rem] top-5 h-4 w-4 rounded-full border-4 border-cream transition ${sel === e.slug ? "scale-125 bg-sun" : "bg-leaf"}`} />
                <button onClick={() => setSel(e.slug)} aria-pressed={sel === e.slug}
                  className={`w-full rounded-2xl p-4 text-left transition ${sel === e.slug ? "bg-forest text-white shadow-xl" : "bg-white hover:bg-mint"}`}>
                  <span className="text-xs font-semibold uppercase tracking-widest opacity-70">{e.n}ª edição · {e.year}</span>
                  <span className="block font-display text-lg font-bold">{e.sponsor} — {e.cities.join(", ")}</span>
                  <span className="text-sm opacity-80">{e.students.toLocaleString("pt-BR")}{e.approx ? "+" : ""} estudantes e {e.schools}{e.approx && e.schools !== 8 ? "+" : ""} escolas</span>
                </button>
              </li>
            ))}
          </ol>
          <div className="space-y-6">
            <AnimatePresence mode="wait">
              <motion.div key={cur.slug} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="rounded-3xl bg-white p-8 shadow-sm">
                <p className="text-sm font-semibold uppercase tracking-widest text-leaf">{cur.n}ª edição · {cur.sponsor} {cur.year}</p>
                <h3 className="mt-2 text-2xl font-bold text-forest">{cur.tagline}</h3>
                <p className="mt-1 text-ink/70">{cur.cities.join(" · ")}</p>
                <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {[["Estudantes", cur.students], ["Educadores", cur.educators], ["Escolas", cur.schools], ["Mudas", cur.seedlings], ["Coletoras", cur.collectors]].map(([l, v]) => (
                    <div key={l as string} className="rounded-2xl bg-mint/60 p-4"><dt className="text-xs text-ink/60">{l}</dt><dd className="font-display text-2xl font-extrabold text-forest">{(v as number).toLocaleString("pt-BR")}{plus}</dd></div>
                  ))}
                </dl>
              </motion.div>
            </AnimatePresence>
            <Reveal>
              <div className="rounded-3xl bg-forest p-6 text-white">
                <h3 className="mb-4 font-bold">5 municípios do Amazonas</h3>
                <div className="flex flex-wrap gap-2">
                  {MUNICIPALITIES.map((m) => <span key={m} className={`rounded-full px-4 py-1.5 text-sm ${cur.cities.includes(m) ? "bg-sun font-bold text-forest" : "bg-white/10 text-white/80"}`}>{m}</span>)}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Wrap>
    </section>
  );
}
