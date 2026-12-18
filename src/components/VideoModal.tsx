"use client";
import { useEffect, useRef, useState } from "react";
import { Icon } from "./ui";

// Envolve qualquer bloco: ao clicar abre o vídeo em janela. O vídeo só carrega quando abre (economiza dados no celular).
export default function VideoModal({ src, title, children, className = "", plain = false }: { src: string; title: string; children: React.ReactNode; className?: string; plain?: boolean }) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const btn = trigger.current;
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); btn?.focus(); };
  }, [open]);

  return (
    <>
      <button ref={trigger} type="button" onClick={() => setOpen(true)} aria-haspopup="dialog" aria-label={`Assistir vídeo: ${title}`} className={plain ? className : `group relative block w-full text-left ${className}`}>
        {children}
        {!plain && <span className="absolute right-4 top-4 grid h-12 w-12 place-items-center rounded-full bg-sun text-forest shadow-lg transition group-hover:scale-110" aria-hidden="true"><Icon name="play" className="ml-0.5 h-5 w-5" /></span>}
      </button>
      {open && (
        <div role="dialog" aria-modal="true" aria-label={title} className="fixed inset-0 z-[60] grid place-items-center bg-black/85 p-3 sm:p-8" onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
          <div className="relative max-h-full w-full max-w-md sm:max-w-3xl">
            <button ref={closeRef} type="button" onClick={() => setOpen(false)} aria-label="Fechar vídeo" className="absolute -top-12 right-0 rounded-full bg-white/15 p-2 text-white hover:bg-white/25"><Icon name="close" /></button>
            <video src={src} controls autoPlay playsInline preload="metadata" className="max-h-[85svh] w-full rounded-2xl bg-black object-contain" />
            <p className="mt-3 text-center text-sm text-white/80">{title}</p>
          </div>
        </div>
      )}
    </>
  );
}
