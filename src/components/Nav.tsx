"use client";
import { useEffect, useState } from "react";
import { NAV } from "@/data/content";
import { Icon } from "./ui";
import Logo from "./Logo";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState("");
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive("#" + e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    NAV.forEach((n) => { const el = document.getElementById(n.href.slice(1)); if (el) io.observe(el); });
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false); window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${solid || open ? "bg-forest/95 shadow-lg backdrop-blur" : "bg-transparent"}`}>
      <a href="#sobre" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:rounded focus:bg-sun focus:px-3 focus:py-2 focus:text-forest">Pular para o conteúdo</a>
      <nav aria-label="Principal" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#topo" aria-label="Guardiões da Amazônia — início"><Logo /></a>
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => n.href === "#parceiro" ? null : (
            <li key={n.href}><a href={n.href} aria-current={active === n.href ? "true" : undefined}
              className={`rounded-full px-3 py-2 text-sm font-medium transition ${active === n.href ? "bg-white/15 text-white" : "text-white/80 hover:text-white"}`}>{n.label}</a></li>
          ))}
          <li><a href="#parceiro" className="ml-2 rounded-full bg-sun px-5 py-2 text-sm font-bold text-forest transition hover:scale-105">Seja parceiro</a></li>
        </ul>
        <button className="rounded p-2 text-white lg:hidden" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} aria-controls="menu-m" onClick={() => setOpen(!open)}>
          <Icon name={open ? "close" : "menu"} />
        </button>
      </nav>
      {open && (
        <ul id="menu-m" className="border-t border-white/10 px-5 pb-5 lg:hidden">
          {NAV.map((n) => <li key={n.href}><a href={n.href} onClick={() => setOpen(false)} className="block py-3 text-lg font-medium text-white">{n.label}</a></li>)}
        </ul>
      )}
    </header>
  );
}
