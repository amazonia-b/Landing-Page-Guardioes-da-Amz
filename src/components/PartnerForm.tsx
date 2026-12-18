"use client";
import { useState } from "react";
import { WHATSAPP } from "@/data/content";
import { Icon } from "./ui";

const interests = ["Patrocínio / investimento social", "Apresentação institucional", "Parceria técnica ou institucional", "Outro"] as const;
type St = "idle" | "sending" | "ok" | "err";

export default function PartnerForm() {
  const [st, setSt] = useState<St>("idle");
  const [msg, setMsg] = useState("");
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setSt("sending"); setMsg("");
    try {
      const r = await fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({
        name: fd.get("name"), organization: fd.get("organization"), email: fd.get("email"), phone: fd.get("phone") ?? "",
        interest: fd.get("interest"), consent: fd.get("consent") === "on", website: fd.get("website") ?? "" }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error ?? "Erro ao enviar.");
      setSt("ok"); (e.target as HTMLFormElement).reset();
    } catch (err) { setSt("err"); setMsg((err as Error).message); }
  }
  const field = "w-full rounded-xl border border-forest/20 bg-white px-4 py-3 text-ink placeholder:text-ink/40 focus:border-green";
  const wa = WHATSAPP ? `https://wa.me/${WHATSAPP.replace(/\D/g, "")}?text=${encodeURIComponent("Olá! Quero conhecer as oportunidades de parceria com o Guardiões da Amazônia.")}` : null;

  if (st === "ok") return (
    <div role="status" className="rounded-3xl bg-white p-10 text-center text-forest"><h3 className="font-display text-2xl font-bold">Recebemos seu contato!</h3><p className="mt-2 text-ink/70">Nossa equipe retornará em breve pelo e-mail informado.</p></div>
  );
  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-3xl bg-white p-6 text-ink shadow-2xl sm:p-8" noValidate={false}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium">Nome<input name="name" required minLength={2} maxLength={120} autoComplete="name" className={field} /></label>
        <label className="block text-sm font-medium">Organização<input name="organization" required minLength={2} maxLength={160} autoComplete="organization" className={field} /></label>
        <label className="block text-sm font-medium">E-mail profissional<input name="email" type="email" required maxLength={160} autoComplete="email" className={field} /></label>
        <label className="block text-sm font-medium">Telefone <span className="text-ink/50">(opcional)</span><input name="phone" type="tel" maxLength={30} autoComplete="tel" className={field} /></label>
      </div>
      <label className="block text-sm font-medium">Interesse<select name="interest" required defaultValue="" className={field}><option value="" disabled>Selecione…</option>{interests.map((i) => <option key={i}>{i}</option>)}</select></label>
      <div className="absolute -left-[9999px]" aria-hidden="true"><label>Não preencha<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <label className="flex items-start gap-3 text-sm"><input type="checkbox" name="consent" required className="mt-1 h-5 w-5 accent-green" />
        <span>Li e concordo com o tratamento dos meus dados para contato sobre parcerias, conforme o <a href="#privacidade" className="font-semibold text-green underline">aviso de privacidade</a> (LGPD).</span></label>
      {st === "err" && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{msg}</p>}
      <div className="flex flex-wrap gap-3">
        <button disabled={st === "sending"} className="rounded-full bg-forest px-7 py-3.5 font-bold text-white transition hover:scale-105 disabled:opacity-60">{st === "sending" ? "Enviando…" : "Quero ser parceiro"}</button>
        {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border-2 border-green px-6 py-3 font-bold text-green hover:bg-mint">Falar no WhatsApp <Icon name="ext" className="h-4 w-4" /></a>}
      </div>
    </form>
  );
}
