import { GALLERY_2025, GALLERY_2026 } from "./media";

// Fonte única do conteúdo da LP (briefing de 17/12/2026).
// Os números têm fallback aqui; quando o Supabase estiver configurado, vêm do banco (ver src/lib/data.ts).

export type Metrics = {
  students: number;
  educators: number;
  schools: number;
  seedlings: number;
  collectors: number;
  municipalities: number;
  editions: number;
};

export type Edition = {
  slug: string;
  n: number;
  sponsor: "TAG" | "BIC" | "Valgroup";
  year: 2025 | 2026;
  cities: string[];
  tagline: string;
  approx: boolean; // 2026 = números parciais ("+")
  students: number;
  educators: number;
  schools: number;
  seedlings: number;
  collectors: number;
};

export const EDITIONS: Edition[] = [
  { slug: "tag-2025", n: 1, sponsor: "TAG", year: 2025, cities: ["Manacapuru", "Codajás", "Anori"], tagline: "Educação sustentável em diferentes territórios.", approx: false, students: 3616, educators: 218, schools: 13, seedlings: 692, collectors: 10 },
  { slug: "bic-2025", n: 2, sponsor: "BIC", year: 2025, cities: ["Manaus"], tagline: "Escrever, colorir e transformar.", approx: false, students: 4132, educators: 120, schools: 7, seedlings: 550, collectors: 5 },
  { slug: "valgroup-2025", n: 3, sponsor: "Valgroup", year: 2025, cities: ["Manaus"], tagline: "Sustentabilidade que se transforma em prática.", approx: false, students: 6440, educators: 145, schools: 8, seedlings: 160, collectors: 7 },
  { slug: "valgroup-2026", n: 4, sponsor: "Valgroup", year: 2026, cities: ["Manaus"], tagline: "Sustentabilidade que se transforma em prática.", approx: true, students: 2800, educators: 50, schools: 8, seedlings: 80, collectors: 3 },
  { slug: "bic-2026", n: 5, sponsor: "BIC", year: 2026, cities: ["Manaus", "Parintins"], tagline: "Escrever, colorir e transformar.", approx: true, students: 2700, educators: 45, schools: 8, seedlings: 40, collectors: 4 },
];

export const MUNICIPALITIES = ["Manaus", "Manacapuru", "Codajás", "Anori", "Parintins"];

export const GLOBAL_STATS = [
  { value: "47%", label: "dos referenciais curriculares de 100 países analisados pela UNESCO em 2021 não mencionavam mudanças climáticas.", source: "UNESCO (2024)", href: "https://www.unesco.org/en/articles/unesco-launches-new-initiatives-greening-education-classrooms" },
  { value: "2,1 bi t", label: "de resíduos sólidos municipais gerados no mundo em 2023.", source: "PNUMA, Global Waste Management Outlook 2024", href: "https://www.unep.org/pt-br/publications/report/panorama-global-do-manejo-de-residuos-em-2024" },
  { value: "1 milhão", label: "de espécies animais e vegetais estimadas como ameaçadas de extinção.", source: "IPBES, avaliação global de 2019", href: "https://www.ipbes.net/news/Media-Release-Global-Assessment" },
  { value: "1,43 °C", label: "temperatura média global de 2025 acima da média de 1850–1900.", source: "OMM, relatório de março de 2026", href: "https://wmo.int/publication-series/state-of-global-climate/state-of-global-climate-2025" },
];

export const STATIONS = [
  { title: "Conhecendo os ODS", text: "Desafios globais, atitudes locais.", icon: "globe", video: true },
  { title: "Compostagem e bioeconomia", text: "Biodiversidade, ciência e aproveitamento de recursos.", icon: "leaf", video: true },
  { title: "Artesanato circular", text: "Criatividade, reaproveitamento e os 5 Rs.", icon: "recycle", video: false },
  { title: "Culinária sustentável", text: "Alimentação consciente, ingredientes locais e menos desperdício.", icon: "chef", video: false },
] as const;

export const STATIONS_2027 = [
  { title: "Logística reversa", text: "Compreender o percurso dos materiais, da escolha de consumo à recuperação.", icon: "recycle" },
  { title: "Bioeconomia e Compostagem", text: "Aproximar biodiversidade, ciência e oportunidades regionais.", icon: "leaf" },
  { title: "Jogo dos ODS", text: "Aprender por meio da colaboração e da resolução de desafios.", icon: "globe" },
  { title: "Culinária sustentável", text: "Valorizar ingredientes amazônicos e reduzir desperdícios.", icon: "chef" },
] as const;

export const PRESS_TOTALS = { total: 184, y2025: 134, y2026: 50, bySponsor2025: { TAG: 60, BIC: 39, Valgroup: 35 } };

// Manchetes devem permanecer fiéis às originais: CONFERIR com a Comunicação antes de publicar.
export const PRESS: { outlet: string; sponsor: "TAG" | "BIC" | "Valgroup"; year: 2025 | 2026; headline: string; href: string }[] = [
  { outlet: "A Crítica", sponsor: "TAG", year: 2025, headline: "Projeto Guardiões da Amazônia chega ao AM levando transformação e sustentabilidade ao interior", href: "https://www.acritica.com/geral/projeto-guardi-es-da-amazonia-chega-ao-am-levando-transformac-o-e-sustentabilidade-ao-interior-1.363860" },
  { outlet: "G1 Amazonas", sponsor: "BIC", year: 2025, headline: "Projeto Guardiões da Amazônia deve alcançar 7 mil alunos da rede pública", href: "https://g1.globo.com/am/amazonas/videos-jam-1-edicao/video/projeto-guardioes-da-amazonia-deve-alcancar-7-mil-alunos-da-rede-publica-13858124.ghtml" },
  { outlet: "TV Amazonas", sponsor: "Valgroup", year: 2025, headline: "Reportagem sobre o Guardiões da Amazônia (Valgroup 2025)", href: "https://globoplay.globo.com/v/14066469/?s=0s" },
  // 2026 — títulos conforme publicados pelos veículos (conferir com a Comunicação).
  { outlet: "Jornal do Brás", sponsor: "BIC", year: 2026, headline: "“Guardiões da Amazônia” mobiliza Parintins e Manaus e transforma educação em prática sustentável", href: "https://jornaldobras.com.br/noticia/131682/guardioes-da-amazonia-mobiliza-parintins-e-manaus-e-transforma-educacao-em-pratica-sustentavel" },
  { outlet: "Cultura Amazônica", sponsor: "BIC", year: 2026, headline: "Guardiões da Amazônia mobiliza Parintins e Manaus e transforma educação em prática sustentável", href: "https://www.culturaamazonica.com.br/2026/07/28/guardioes-da-amazonia-mobiliza-parintins-e-manaus-e-transforma-educacao-em-pratica-sustentavel/" },
  { outlet: "Sala da Notícia", sponsor: "BIC", year: 2026, headline: "“Guardiões da Amazônia” mobiliza Parintins e Manaus e transforma educação em prática sustentável", href: "https://portal.saladanoticia.com.br/noticia/59917/guardioes-da-amazonia-mobiliza-parintins-e-manaus-e-transforma-educacao-em-pratica-sustentavel" },
  { outlet: "Alvorada Parintins", sponsor: "BIC", year: 2026, headline: "Projeto Guardiões da Amazônia promove educação ambiental para estudantes da Escola Municipal São Francisco de Assis", href: "https://alvoradaparintins.com.br/noticia/projeto-guardioes-da-amazonia-promove-educacao-ambiental-para-estudantes-da-escola-municipal-sao-francisco-de-assis" },
  { outlet: "Jornal do Brás", sponsor: "Valgroup", year: 2026, headline: "Projeto Guardiões da Amazônia chega à quarta edição e amplia ação sustentável em Manaus", href: "https://jornaldobras.com.br/noticia/125811/projeto-guardioes-da-amazonia-chega-a-quarta-edicao-e-amplia-acao-sustentavel-em-manaus" },
  { outlet: "Revista Kdea 360", sponsor: "Valgroup", year: 2026, headline: "Projeto Guardiões da Amazônia chega à quarta edição e amplia ação sustentável em Manaus", href: "https://revistakdea360.com.br/noticia/71187/projeto-guardioes-da-amazonia-chega-a-quarta-edicao-e-amplia-acao-sustentavel-em-manaus" },
  { outlet: "DNA Político", sponsor: "Valgroup", year: 2026, headline: "Projeto Guardiões da Amazônia amplia atuação em escolas públicas e aposta na formação de jovens para a economia sustentável", href: "https://dnapolitico.com.br/guardioes-da-amazonia-4-edicao-escolas-manaus-sustentabilidade/" },
];

export const OUTLETS = ["A Crítica", "G1 Amazonas", "TV Amazonas", "TV Diário", "Band Amazonas", "Jovem Pan", "TV Cultura", "Panorama Parintins", "Jornal do Brás", "Cultura Amazônica", "Sala da Notícia", "Alvorada Parintins", "Revista Kdea 360", "DNA Político"];

export const SDGS = [
  { n: 4, img: "/media/ods/ods-4.webp", name: "Educação de qualidade", color: "#C5192D", link: "Todas as estações" },
  { n: 8, img: "/media/ods/ods-8.webp", name: "Trabalho decente e crescimento econômico", color: "#A21942", link: "Bioeconomia" },
  { n: 12, img: "/media/ods/ods-12.webp", name: "Consumo e produção responsáveis", color: "#BF8B2E", link: "Artesanato circular e culinária" },
  { n: 13, img: "/media/ods/ods-13.webp", name: "Ação contra a mudança global do clima", color: "#407F46", link: "Plantio de mudas" },
  { n: 15, img: "/media/ods/ods-15.webp", name: "Vida terrestre", color: "#3F7E44", link: "Compostagem e mudas" },
  { n: 17, img: "/media/ods/ods-17.webp", name: "Parcerias e meios de implementação", color: "#19486A", link: "Realização e patrocínio" },
];

export const REFERENCES = [
  { name: "UNESCO — Educação para o Desenvolvimento Sustentável 2030", href: "https://www.unesco.org/en/articles/education-sustainable-development-roadmap" },
  { name: "UNESCO — Greening Education Partnership", href: "https://www.unesco.org/en/sustainable-development/education/greening-future?hub=72522" },
  { name: "Agenda 2030 — ODS", href: "https://brasil.un.org/pt-br/sdgs" },
  { name: "PNUMA — Panorama Global do Manejo de Resíduos 2024", href: "https://www.unep.org/pt-br/publications/report/panorama-global-do-manejo-de-residuos-em-2024" },
  { name: "IPBES — Avaliação global de biodiversidade", href: "https://www.ipbes.net/news/Media-Release-Global-Assessment" },
];

export const NAV = [
  { href: "#sobre", label: "Sobre" },
  { href: "#impacto", label: "Impacto" },
  { href: "#experiencias", label: "Experiências" },
  { href: "#educadores", label: "Educadores" },
  { href: "#midia", label: "Mídia" },
  { href: "#expansao-2027", label: "2027" },
  { href: "#parceiro", label: "Seja parceiro" },
];

// Galeria / depoimentos: troque `src` pelos arquivos otimizados em /public/media (ver README).
// Galeria: fotos reais de 2026 (src/data/media.ts). Fotos de 2025 entram quando o acervo for baixado.
export const GALLERY: { id: string; title: string; year: 2025 | 2026; kind: "Oficinas" | "Teatro" | "Educadores" | "Legado"; src?: string }[] = [
  ...GALLERY_2026.map((g) => ({ ...g, year: 2026 as const, kind: g.kind as "Oficinas" | "Teatro" | "Educadores" | "Legado" })),
  ...GALLERY_2025.map((g) => ({ ...g, year: 2025 as const, kind: g.kind as "Oficinas" | "Teatro" | "Educadores" | "Legado" })),
];

// Depoimentos em vídeo (public/media/depoimentos). Legendas genéricas: conferir nomes/autorização de imagem com a Comunicação.
export const TESTIMONIALS: { id: string; who: string; edition: string; sponsor: "BIC" | "Valgroup"; video: string; poster: string }[] = [
  { id: "v1", who: "Estudante", edition: "Valgroup 2026", sponsor: "Valgroup", video: "/media/depoimentos/dep-valgroup-1.mp4", poster: "/media/depoimentos/dep-valgroup-1.webp" },
  { id: "v2", who: "Oficina de culinária sustentável", edition: "Valgroup 2026", sponsor: "Valgroup", video: "/media/depoimentos/dep-valgroup-2.mp4", poster: "/media/depoimentos/dep-valgroup-2.webp" },
  { id: "b1", who: "Oficina de culinária sustentável", edition: "BIC 2026", sponsor: "BIC", video: "/media/depoimentos/dep-bic-1.mp4", poster: "/media/depoimentos/dep-bic-1.webp" },
  { id: "b2", who: "Oficina de culinária sustentável", edition: "BIC 2026", sponsor: "BIC", video: "/media/depoimentos/dep-bic-2.mp4", poster: "/media/depoimentos/dep-bic-2.webp" },
];

export const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP ?? ""; // ex.: 5592999999999
