"use client";
import { motion, useInView, useReducedMotion, animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

export function Counter({ value, suffix = "", plus = false, className = "" }: { value: number; suffix?: string; plus?: boolean; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: false, amount: 0.6 });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, value, { duration: 1.6, ease: "easeOut", onUpdate: (v) => setN(Math.round(v)) });
    return () => { c.stop(); setN(0); };
  }, [inView, value, reduce]);
  // Quando o valor muda por filtro, anima do atual até o novo.
  return <span ref={ref} className={className} aria-label={`${value.toLocaleString("pt-BR")}${plus ? " mais" : ""}${suffix}`}>{(reduce ? value : n).toLocaleString("pt-BR")}{plus ? "+" : ""}{suffix}</span>;
}

// Espaço reservado até o acervo oficial ser otimizado e publicado em /public/media.
export function Photo({ src, label, className = "", tone = 0, caption = true }: { src?: string; label: string; className?: string; tone?: number; caption?: boolean }) {
  const tones = ["from-forest to-leaf", "from-green to-sun/80", "from-leaf to-forest", "from-forest via-green to-mint"];
  // eslint-disable-next-line @next/next/no-img-element
  if (src) return <img src={src} alt={label} loading="lazy" decoding="async" className={`object-cover ${className}`} />;
  return (
    <div role="img" aria-label={label} className={`relative flex items-end overflow-hidden bg-gradient-to-br ${tones[tone % tones.length]} ${className}`}>
      <div className="leafpattern absolute inset-0" />
      {caption && <span className="relative m-3 rounded-full bg-black/30 px-3 py-1 text-xs font-medium text-white backdrop-blur">{label}</span>}
    </div>
  );
}

const paths: Record<string, string> = {
  globe: "M12 2a10 10 0 100 20 10 10 0 000-20zm0 0c3 3 4.5 6.5 4.5 10S15 19 12 22M12 2C9 5 7.5 8.5 7.5 12S9 19 12 22M2.5 9h19M2.5 15h19",
  leaf: "M20 4C9 4 4 9 4 15c0 2 1 4 3 5 6 0 13-4 13-16zM4 20c3-5 6-8 11-11",
  recycle: "M7 19l-3-5h6M17 5l3 5h-6M4 14l3-5 3 2M20 10l-3 5-3-2M10 5h4l-1 4",
  chef: "M6 14a4 4 0 01-1-7.8A5 5 0 0115 5a4 4 0 013 7v8H6v-6z",
  arrow: "M5 12h14M13 6l6 6-6 6",
  play: "M8 5v14l11-7z",
  star: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z",
  users: "M16 11a3 3 0 100-6 3 3 0 000 6zM8 11a3 3 0 100-6 3 3 0 000 6zM2 20c0-3 3-5 6-5s6 2 6 5M14 15c3 0 8 1 8 5",
  seed: "M12 22V12M12 12C12 7 8 4 3 4c0 5 3 8 9 8zM12 14c0-4 3-7 9-7 0 5-3 8-9 8z",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6L6 18",
  ext: "M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5",
};
export function Icon({ name, className = "h-6 w-6" }: { name: string; className?: string }) {
  return <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name] ?? paths.leaf} /></svg>;
}

export function SectionHead({ kicker, title, sub, light = false, center = false }: { kicker: string; title: string; sub?: string; light?: boolean; center?: boolean }) {
  return (
    <Reveal className={`mb-12 max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <p className={`mb-3 text-sm font-semibold uppercase tracking-[0.2em] ${light ? "text-sun" : "text-leaf"}`}>{kicker}</p>
      <h2 className={`text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl ${light ? "text-white" : "text-forest"}`}>{title}</h2>
      {sub && <p className={`mt-5 text-lg leading-relaxed ${light ? "text-white/80" : "text-ink/75"}`}>{sub}</p>}
    </Reveal>
  );
}

export const Wrap = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
