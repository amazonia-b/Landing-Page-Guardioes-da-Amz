"use client";
import { motion, useReducedMotion } from "framer-motion";
import { useRef, useState } from "react";
import { Icon } from "./ui";
import { MEDIA } from "@/data/media";

export default function Hero() {
  const reduce = useReducedMotion();
  const vref = useRef<HTMLVideoElement>(null);
  const [videoOk, setVideoOk] = useState(true);
  const [paused, setPaused] = useState(false);
  const toggle = () => { const v = vref.current; if (!v) return; if (v.paused) { v.play(); setPaused(false); } else { v.pause(); setPaused(true); } };
  const fade = (d: number) => reduce ? {} : { initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: d, ease: [0.22, 1, 0.36, 1] as const } };

  return (
    <section id="topo" className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-forest text-white">
      <div className="grain leafpattern absolute inset-0 -z-20" />
      {/* Imagem estática: fundo padrão e alternativa quando o vídeo não existe/não carrega */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={MEDIA.hero} alt="" aria-hidden="true" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-40" fetchPriority="high" />
      {videoOk && (
        // Vídeo institucional sem áudio. Coloque o corte em public/media/hero.mp4 e a imagem em hero.jpg.
        <video ref={vref} className="absolute inset-0 -z-10 h-full w-full object-cover opacity-45" autoPlay={!reduce} muted loop playsInline preload="metadata" aria-hidden="true">
          <source src="/media/hero.mp4" type="video/mp4" onError={() => setVideoOk(false)} />
        </video>
      )}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-forest via-forest/50 to-forest/70" />
      <div className="mx-auto w-full max-w-6xl px-5 pb-24 pt-32 sm:px-8">
        <motion.p {...fade(0.1)} className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] backdrop-blur">
          <span className="h-2 w-2 rounded-full bg-sun" /> Guardiões da Amazônia
        </motion.p>
        <motion.h1 {...fade(0.25)} className="max-w-4xl text-4xl font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl">O futuro sustentável começa pelas <span className="text-sun">pessoas.</span></motion.h1>
        <motion.p {...fade(0.4)} className="mt-7 max-w-2xl text-lg text-white/85 sm:text-xl">Educação, cultura e inovação para formar jovens protagonistas da Amazônia.</motion.p>
        <motion.div {...fade(0.55)} className="mt-10 flex flex-wrap gap-4">
          <a href="#impacto" className="group inline-flex items-center gap-2 rounded-full bg-sun px-7 py-4 font-bold text-forest transition hover:scale-105">Conheça nosso impacto <Icon name="arrow" className="h-5 w-5 transition group-hover:translate-x-1" /></a>
          <a href="#melhores-momentos" className="inline-flex items-center gap-2 rounded-full border-2 border-white/60 px-7 py-4 font-bold transition hover:bg-white hover:text-forest"><Icon name="play" className="h-4 w-4" />Melhores momentos</a>
          <a href="#parceiro" className="rounded-full border-2 border-white/60 px-7 py-4 font-bold transition hover:bg-white hover:text-forest">Seja parceiro</a>
        </motion.div>
        <motion.p {...fade(0.7)} className="mt-12 text-sm text-white/70">Uma feira. Diferentes experiências. Um propósito. · Educação sustentável · Cultura amazônica · Protagonismo juvenil</motion.p>
      </div>
      {videoOk && !reduce && (
        <button onClick={toggle} className="absolute bottom-6 right-6 rounded-full bg-white/15 px-4 py-2 text-sm backdrop-blur hover:bg-white/25" aria-label={paused ? "Reproduzir vídeo de fundo" : "Pausar vídeo de fundo"}>{paused ? "▶ Reproduzir" : "❚❚ Pausar"}</button>
      )}
    </section>
  );
}
