import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";

const schema = z.object({
  name: z.string().trim().min(2).max(120),
  organization: z.string().trim().min(2).max(160),
  email: z.string().trim().toLowerCase().email().max(160),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  interest: z.enum(["Patrocínio / investimento social", "Apresentação institucional", "Parceria técnica ou institucional", "Outro"]),
  consent: z.literal(true),
  website: z.string().max(0).optional(), // honeypot
});

// Rate limit simples em memória (por instância). Para produção em escala, use Upstash/Vercel KV.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) {
    return NextResponse.json({ error: "Origem inválida." }, { status: 403 });
  }
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) return NextResponse.json({ error: "Muitas tentativas. Tente novamente em alguns minutos." }, { status: 429 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Requisição inválida." }, { status: 400 });
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Verifique os campos e o aceite de privacidade." }, { status: 422 });
  const lead = { ...parsed.data };
  delete lead.website;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const hook = process.env.CRM_WEBHOOK_URL;
  if (!(url && key) && !hook) {
    console.error("[lead] nenhum destino configurado (Supabase/CRM)");
    return NextResponse.json({ error: "Serviço indisponível no momento." }, { status: 503 });
  }

  let saved = false;
  if (url && key) {
    const sb = createClient(url, key, { auth: { persistSession: false } });
    const { error } = await sb.from("gda_leads").insert({ ...lead, phone: lead.phone || null });
    if (error) console.error("[lead] supabase:", error.code);
    else saved = true;
  }
  if (hook) {
    try {
      const r = await fetch(hook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...lead, source: "lp-guardioes" }), signal: AbortSignal.timeout(8000) });
      saved ||= r.ok;
    } catch (e) {
      console.error("[lead] crm:", (e as Error).name);
    }
  }
  if (!saved) return NextResponse.json({ error: "Não foi possível enviar. Tente novamente." }, { status: 502 });
  return NextResponse.json({ ok: true });
}
