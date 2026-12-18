import { createClient } from "@supabase/supabase-js";
import { EDITIONS, type Edition } from "@/data/content";

// Leitura pública (anon key + RLS de SELECT apenas em gda_editions). Se falhar, usa o conteúdo local.
export async function getEditions(): Promise<Edition[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return EDITIONS;
  try {
    const sb = createClient(url, key, { auth: { persistSession: false } });
    const { data, error } = await sb.from("gda_editions").select("*").order("n");
    if (error || !data?.length) return EDITIONS;
    return data.map((r) => ({
      slug: r.slug, n: r.n, sponsor: r.sponsor, year: r.year, cities: r.cities,
      tagline: r.tagline, approx: r.approx, students: r.students, educators: r.educators,
      schools: r.schools, seedlings: r.seedlings, collectors: r.collectors,
    }));
  } catch {
    return EDITIONS;
  }
}
