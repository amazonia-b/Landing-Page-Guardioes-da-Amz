"use client";
import { useState } from "react";
import { OUTLETS, PRESS, PRESS_TOTALS } from "@/data/content";
import { Counter, Icon, Reveal, SectionHead, Wrap } from "./ui";

export default function Press() {
  const [f, setF] = useState<"Todos" | "TAG" | "BIC" | "Valgroup">("Todos");
  const items = PRESS.filter((p) => f === "Todos" || p.sponsor === f);
  const count = f === "Todos" ? PRESS_TOTALS.total : PRESS_TOTALS.bySponsor2025[f];
  return (
    <section id="midia" className="bg-white py-24">
      <Wrap>
        <SectionHead kicker="Guardiões na mídia" title="Uma agenda que ganha voz na sociedade." />
        <div className="mb-8 flex flex-wrap items-end gap-6">
          <div><div className="font-display text-6xl font-extrabold text-green"><Counter key={f} value={count} /></div><div className="text-sm text-ink/70">registros de mídia{f === "Todos" ? " · 2025–2026" : ` · ${f} 2025`}</div></div>
          <p className="text-sm text-ink/70">2025: {PRESS_TOTALS.y2025} registros — TAG {PRESS_TOTALS.bySponsor2025.TAG} | BIC {PRESS_TOTALS.bySponsor2025.BIC} | Valgroup {PRESS_TOTALS.bySponsor2025.Valgroup}<br />2026: {PRESS_TOTALS.y2026} inserções, conforme consolidado institucional.</p>
        </div>
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filtrar por edição">
          {(["Todos", "TAG", "BIC", "Valgroup"] as const).map((k) => <button key={k} aria-pressed={f === k} onClick={() => setF(k)} className={`rounded-full px-4 py-2 text-sm font-semibold ${f === k ? "bg-forest text-white" : "bg-mint hover:bg-mint/70"}`}>{k}</button>)}
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {items.map((p, i) => (
            <Reveal key={p.href} delay={i * 0.08}>
              <a href={p.href} target="_blank" rel="noopener noreferrer" className="group flex h-full flex-col rounded-3xl border border-forest/10 bg-cream p-6 transition hover:-translate-y-1 hover:shadow-xl">
                <span className="text-xs font-bold uppercase tracking-widest text-leaf">{p.outlet} · {p.sponsor} {p.year}</span>
                <h3 className="mt-3 flex-1 text-lg font-bold leading-snug text-forest">{p.headline}</h3>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-green">Ler matéria original <Icon name="ext" className="h-4 w-4" /><span className="sr-only">(abre em nova aba)</span></span>
              </a>
            </Reveal>
          ))}
        </div>
        <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-ink/50" aria-label="Veículos">
          {OUTLETS.map((o) => <li key={o} className="font-display text-lg font-bold">{o}</li>)}
        </ul>
      </Wrap>
    </section>
  );
}
