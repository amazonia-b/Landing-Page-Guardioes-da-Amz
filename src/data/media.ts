// Gerado a partir das fotos otimizadas em public/media/photos (acervo "Melhores fotos 2026").
export const MEDIA = {
  "hero": "/media/curadoria/c09.webp",
  "panorama": "/media/curadoria/c10.webp",
  "ods": "/media/curadoria/c02.webp",
  "compost": "/media/curadoria/c19.webp",
  "craft": "/media/curadoria/c17.webp",
  "cook": "/media/curadoria/c16.webp",
  "teatro": "/media/curadoria/c07.webp",
  "mind": "/media/curadoria/c04.webp",
  "parceiroBic": "/media/curadoria/c11.webp",
  "parceiroValgroup": "/media/curadoria/c14.webp",
  "parceiroTag": "/media/photos/tag-2025-04.webp",
  "edu": "/media/photos/geral-2026-37.webp"
} as const;

export const GALLERY_2026 = [
  {
    "id": "g1",
    "title": "Oficina com estudantes",
    "kind": "Oficinas",
    "src": "/media/photos/geral-2026-22.webp"
  },
  {
    "id": "g2",
    "title": "Culinária sustentável",
    "kind": "Oficinas",
    "src": "/media/photos/geral-2026-02.webp"
  },
  {
    "id": "g3",
    "title": "Culinária com ingredientes locais",
    "kind": "Oficinas",
    "src": "/media/photos/geral-2026-28.webp"
  },
  {
    "id": "g4",
    "title": "Jogo dos ODS",
    "kind": "Oficinas",
    "src": "/media/curadoria/c03.webp"
  },
  {
    "id": "g5",
    "title": "Teatro nas escolas",
    "kind": "Teatro",
    "src": "/media/photos/geral-2026-03.webp"
  },
  {
    "id": "g6",
    "title": "Raízes Sustentáveis",
    "kind": "Teatro",
    "src": "/media/photos/valgroup-2026-56.webp"
  },
  {
    "id": "g7",
    "title": "Espetáculo teatral",
    "kind": "Teatro",
    "src": "/media/photos/geral-2026-01.webp"
  },
  {
    "id": "g8",
    "title": "Formação pedagógica",
    "kind": "Educadores",
    "src": "/media/photos/geral-2026-37.webp"
  },
  {
    "id": "g9",
    "title": "Educadores e materiais reaproveitados",
    "kind": "Educadores",
    "src": "/media/photos/geral-2026-27.webp"
  },
  {
    "id": "g10",
    "title": "Mudas para plantio",
    "kind": "Legado",
    "src": "/media/photos/geral-2026-35.webp"
  },
  {
    "id": "g11",
    "title": "Equipe e estudantes",
    "kind": "Legado",
    "src": "/media/photos/valgroup-2026-58.webp"
  },
  {
    "id": "g12",
    "title": "Feira em Parintins",
    "kind": "Legado",
    "src": "/media/curadoria/c13.webp"
  },
  { "id": "g13", "title": "Painel dos ODS em uso", "kind": "Oficinas", "src": "/media/curadoria/c01.webp" },
  { "id": "g14", "title": "Dinâmica coletiva", "kind": "Oficinas", "src": "/media/curadoria/c05.webp" },
  { "id": "g15", "title": "Oficina com a marca parceira", "kind": "Oficinas", "src": "/media/curadoria/c12.webp" },
  { "id": "g16", "title": "Apresentação teatral", "kind": "Teatro", "src": "/media/curadoria/c08.webp" }
];

// Vídeos pesados ficam no Supabase Storage (bucket público gda-media), servidos por CDN.
// URL pública do projeto (não é segredo). Fallback evita 404 quando a variável não está definida no build.
const SUPABASE_PUBLIC_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://zjubswpbzuvsxhcbmlju.supabase.co";
export const storageUrl = (path: string) => `${SUPABASE_PUBLIC_URL}/storage/v1/object/public/gda-media/${path}`;

export const GALLERY_2025 = [
  {
    "id": "t1",
    "title": "Oficina de compostagem",
    "kind": "Oficinas",
    "src": "/media/photos/tag-2025-01.webp"
  },
  {
    "id": "t2",
    "title": "Teatro: Raízes Sustentáveis",
    "kind": "Teatro",
    "src": "/media/photos/tag-2025-10.webp"
  },
  {
    "id": "t3",
    "title": "Culinária sustentável",
    "kind": "Oficinas",
    "src": "/media/photos/tag-2025-12.webp"
  },
  {
    "id": "t4",
    "title": "Plantio de mudas",
    "kind": "Legado",
    "src": "/media/photos/tag-2025-15.webp"
  },
  {
    "id": "t5",
    "title": "Jogo dos ODS",
    "kind": "Oficinas",
    "src": "/media/photos/tag-2025-13.webp"
  },
  {
    "id": "t6",
    "title": "Teatro nas escolas",
    "kind": "Teatro",
    "src": "/media/photos/tag-2025-11.webp"
  },
  {
    "id": "t7",
    "title": "Culinária com ingredientes locais",
    "kind": "Oficinas",
    "src": "/media/photos/tag-2025-14.webp"
  },
  {
    "id": "t8",
    "title": "Equipe e estudantes — TAG 2025",
    "kind": "Legado",
    "src": "/media/photos/tag-2025-04.webp"
  },
  {
    "id": "t9",
    "title": "Momento de atenção plena",
    "kind": "Oficinas",
    "src": "/media/photos/tag-2025-09.webp"
  },
  {
    "id": "t10",
    "title": "Oficina com estudantes",
    "kind": "Oficinas",
    "src": "/media/photos/tag-2025-07.webp"
  },
  {
    "id": "b1",
    "title": "Culinária com ingredientes amazônicos",
    "kind": "Oficinas",
    "src": "/media/photos/bic-2025-14.webp"
  },
  {
    "id": "b2",
    "title": "Oficina de compostagem",
    "kind": "Oficinas",
    "src": "/media/curadoria/c21.webp"
  },
  {
    "id": "b3",
    "title": "Plantio de mudas — BIC 2025",
    "kind": "Legado",
    "src": "/media/photos/bic-2025-45.webp"
  },
  {
    "id": "b4",
    "title": "Oficina de compostagem",
    "kind": "Oficinas",
    "src": "/media/photos/bic-2025-29.webp"
  },
  {
    "id": "b5",
    "title": "Estudantes e equipe — BIC 2025",
    "kind": "Legado",
    "src": "/media/photos/bic-2025-23.webp"
  },
  {
    "id": "b6",
    "title": "Culinária sustentável",
    "kind": "Oficinas",
    "src": "/media/photos/bic-2025-21.webp"
  }
];
