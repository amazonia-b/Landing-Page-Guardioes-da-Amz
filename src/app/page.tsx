import { GLOBAL_STATS, REFERENCES, SDGS, STATIONS, STATIONS_2027, MUNICIPALITIES, TESTIMONIALS } from "@/data/content";
import { getEditions } from "@/lib/data";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Impact from "@/components/Impact";
import Journey from "@/components/Journey";
import Gallery from "@/components/Gallery";
import Press from "@/components/Press";
import PartnerForm from "@/components/PartnerForm";
import { Icon, Photo, Reveal, SectionHead, Wrap } from "@/components/ui";
import Logo from "@/components/Logo";
import { MEDIA, storageUrl } from "@/data/media";
import VideoModal from "@/components/VideoModal";

const STATION_IMG = [MEDIA.ods, MEDIA.compost, MEDIA.craft, MEDIA.cook];

export const revalidate = 300; // números vêm do Supabase e são cacheados por 5 min

const CONECTA = [
  { title: "Conhecimento contínuo", text: "Conteúdos mensais sobre ciência, sustentabilidade, tecnologia e inovação.", icon: "globe" },
  { title: "Conexão com a sala de aula", text: "Recursos pedagógicos e atividades práticas que podem ser integrados às diferentes disciplinas.", icon: "seed" },
  { title: "Protagonismo amazônico", text: "Conhecimento conectado às potencialidades do território, ao futuro do trabalho e às oportunidades das novas gerações.", icon: "leaf" },
] as const;

const FINAL_VIDEOS = [
  { label: "Valgroup 2026", video: "video/valgroup-2026-final.mp4", photo: MEDIA.parceiroValgroup },
  { label: "BIC 2026", video: "video/bic-2026-final.mp4", photo: MEDIA.parceiroBic },
];

const sponsors = [
  { name: "TAG", photo: MEDIA.parceiroTag, ed: "1ª edição — 2025", city: "Manacapuru, Codajás e Anori", text: "Educação sustentável em diferentes territórios." },
  { name: "BIC", photo: MEDIA.parceiroBic, video: "video/bic-2026-final.mp4", videoLabel: "BIC 2026", ed: "2ª edição — 2025 · 5ª edição — 2026", city: "Manaus · Manaus e Parintins", text: "Escrever, colorir e transformar." },
  { name: "Valgroup", photo: MEDIA.parceiroValgroup, video: "video/valgroup-2026-final.mp4", videoLabel: "Valgroup 2026", ed: "3ª edição — 2025 · 4ª edição — 2026", city: "Manaus", text: "Sustentabilidade que se transforma em prática." },
];

export default async function Home() {
  const editions = await getEditions();
  const ed25 = editions.filter((e) => e.year === 2025).reduce((a, e) => a + e.educators, 0);
  const ed26 = editions.filter((e) => e.year === 2026).reduce((a, e) => a + e.educators, 0);

  return (
    <>
      <Nav />
      <main>
        <Hero />

        {/* Vídeo de abertura — relatório final / melhores momentos */}
        <section id="melhores-momentos" className="relative overflow-hidden bg-forest py-20 text-white">
          <div className="leafpattern absolute inset-0 opacity-60" />
          <Wrap className="relative">
            <SectionHead light kicker="Vídeo de abertura" title="Os melhores momentos do Guardiões da Amazônia." sub="Assista ao relatório final de cada edição de 2026 e veja, em imagens, como a feira transformou escolas públicas em espaços de aprendizagem." />
            <div className="grid gap-6 md:grid-cols-2">
              {FINAL_VIDEOS.map((v, i) => (
                <Reveal key={v.label} delay={i * 0.1}>
                  <VideoModal src={storageUrl(v.video)} title={`Relatório final — ${v.label}`} className="overflow-hidden rounded-3xl ring-1 ring-white/15">
                    <Photo src={v.photo} label={`Relatório final — ${v.label}`} caption={false} tone={i} className="aspect-video w-full transition duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest/90 via-forest/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6"><p className="text-xs font-bold uppercase tracking-widest text-sun">Melhores momentos · Relatório final</p><p className="mt-1 text-2xl font-extrabold">{v.label}</p></div>
                  </VideoModal>
                </Reveal>
              ))}
            </div>
          </Wrap>
        </section>

        {/* 02 Propósito */}
        <section id="sobre" className="bg-cream py-24">
          <Wrap>
            <SectionHead kicker="Propósito e contexto global" title="Desenvolver o território é desenvolver quem vive nele." sub="A Amazônia é território de conhecimento, biodiversidade e oportunidades. Preparamos jovens para transformar esse potencial em escolhas conscientes e soluções para o futuro." />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {GLOBAL_STATS.map((s, i) => (
                <Reveal key={s.value} delay={i * 0.08}>
                  <article className="flex h-full flex-col rounded-3xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                    <p className="font-display text-4xl font-extrabold text-green">{s.value}</p>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/80">{s.label}</p>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="mt-4 text-xs font-semibold text-leaf underline">Fonte: {s.source}<span className="sr-only"> (abre em nova aba)</span></a>
                  </article>
                </Reveal>
              ))}
            </div>
          </Wrap>
        </section>

        {/* 03 Sobre */}
        <section className="bg-white py-24">
          <Wrap className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionHead kicker="Sobre o projeto" title="Educar para transformar. Transformar para desenvolver." sub="Uma Feira de Cultura e Sustentabilidade que transforma escolas públicas em espaços de experiências, criatividade e aprendizagem prática." />
              <ol className="grid gap-3 sm:grid-cols-2">
                {["Investimento social", "Educação e cultura", "Novas capacidades", "Desenvolvimento territorial"].map((s, i) => (
                  <Reveal key={s} delay={i * 0.1}><li className="flex items-center gap-4 rounded-2xl bg-mint/60 p-4"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-forest font-display font-bold text-sun">{i + 1}</span><span className="font-semibold text-forest">{s}</span></li></Reveal>
                ))}
              </ol>
            </div>
            <Reveal><Photo src={MEDIA.panorama} label="Estudantes reunidos na quadra durante a feira" className="aspect-[4/3] w-full rounded-[2rem]" /></Reveal>
          </Wrap>
        </section>

        <Impact editions={editions} />
        <Journey editions={editions} />

        {/* 06 Estações */}
        <section id="experiencias" className="bg-white py-24">
          <Wrap>
            <SectionHead kicker="Estações do conhecimento" title="Uma feira. Quatro experiências. Um novo olhar para o futuro." />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {STATIONS.map((s, i) => (
                <Reveal key={s.title} delay={i * 0.08}>
                  <article className="group relative overflow-hidden rounded-3xl bg-forest text-white">
                    <Photo src={STATION_IMG[i]} label={s.title} caption={false} tone={i} className="aspect-[4/3] w-full opacity-80 sm:aspect-[3/4] transition duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/40 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6">
                      <Icon name={s.icon} className="mb-3 h-8 w-8 text-sun" />
                      <h3 className="text-xl font-bold">{s.title}</h3>
                      <p className="mt-1 text-sm text-white/80">{s.text}</p>
                    </div>
                  </article>
                </Reveal>
              )) }
            </div>
            <div className="mt-24">
              <SectionHead kicker="Cultura e desenvolvimento humano" title="A cultura nos conecta. O conhecimento nos transforma." />
              <div className="grid gap-6 md:grid-cols-2">
                {[["Teatro", "Cultura amazônica, pertencimento e sustentabilidade.", "Espetáculo “Raízes Sustentáveis: a jornada pela cultura amazônica”"], ["Mindfulness", "Atenção plena, respiração e autocuidado.", "Registro oficial da atividade"]].map(([t, d, l], i) => (
                  <Reveal key={t} delay={i * 0.1}>
                    <article className="overflow-hidden rounded-3xl bg-mint/50">
                      <Photo src={i === 0 ? MEDIA.teatro : MEDIA.mind} label={l} tone={i + 1} className="aspect-video w-full" />
                      <div className="p-6"><h3 className="text-2xl font-bold text-forest">{t}</h3><p className="mt-1 text-ink/75">{d}</p></div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </Wrap>
        </section>

        {/* 08 Educadores */}
        <section id="educadores" className="relative overflow-hidden bg-green py-24 text-white">
          <div className="leafpattern absolute inset-0" />
          <Wrap className="relative grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionHead light kicker="Educadores" title="Transformar a educação é valorizar quem ensina." sub="Formação e ferramentas pedagógicas para multiplicar a cultura sustentável nas escolas." />
              <div className="grid grid-cols-3 gap-3 text-center">
                {[[ed25 + ed26, "no acumulado", true], [ed25, "em 2025", false], [ed26, "em 2026", true]].map(([v, l, p]) => (
                  <div key={l as string} className="rounded-2xl bg-white/10 p-4"><div className="font-display text-3xl font-extrabold text-sun">{(v as number).toLocaleString("pt-BR")}{p ? "+" : ""}</div><div className="text-xs text-white/80">{l}</div></div>
                ))}
              </div>
              <p className="mt-3 text-sm text-white/70">Registros de professores e educadores.</p>
            </div>
            <Reveal><Photo src={MEDIA.edu} label="Formação de educadores" tone={2} className="aspect-[4/3] w-full rounded-[2rem]" /></Reveal>
          </Wrap>
        </section>

        {/* 09 Parceiros */}
        <section className="bg-cream py-24">
          <Wrap>
            <SectionHead kicker="Edições e parceiros" title="Diferentes parceiros. Um compromisso com a Amazônia." />
            <div className="grid gap-5 md:grid-cols-3">
              {sponsors.map((s, i) => (
                <Reveal key={s.name} delay={i * 0.1}>
                  <article className="h-full overflow-hidden rounded-3xl border border-forest/10 bg-white transition hover:shadow-xl">
                    <Photo src={s.photo} label={`Edição com ${s.name}`} caption={false} tone={i} className="aspect-[16/10] w-full" />
                    <div className="p-8">
                    <p className="font-display text-4xl font-extrabold text-forest">{s.name}</p>
                    <p className="mt-3 text-sm font-semibold text-leaf">{s.ed}</p>
                    <p className="text-sm text-ink/60">{s.city}</p>
                    <p className="mt-4 text-ink/80">{s.text}</p>
                    {s.video && <VideoModal plain src={storageUrl(s.video)} title={`Vídeo final — ${s.videoLabel}`} className="mt-6 inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-bold text-white transition hover:scale-105"><Icon name="play" className="h-4 w-4" />Assistir vídeo {s.videoLabel}</VideoModal>}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
            <div className="mt-14">
              <h3 className="text-2xl font-bold text-forest">Depoimentos</h3>
              <p className="mt-1 text-ink/70">Quem viveu a feira conta como foi.</p>
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {TESTIMONIALS.map((t, i) => (
                  <Reveal key={t.id} delay={i * 0.08}>
                    <VideoModal src={t.video} title={`Depoimento — ${t.who} · ${t.edition}`} className="overflow-hidden rounded-3xl bg-forest text-white">
                      <Photo src={t.poster} label={`Depoimento — ${t.edition}`} caption={false} tone={i} className="aspect-video w-full transition duration-500 group-hover:scale-105" />
                      <div className="p-4"><p className="text-xs font-bold uppercase tracking-widest text-sun">{t.edition}</p><p className="mt-1 font-semibold leading-snug">{t.who}</p></div>
                    </VideoModal>
                  </Reveal>
                ))}
              </div>
            </div>
            <p className="mt-6 text-sm text-ink/60">Realização: Amazônia B · Patrocínio 2025: TAG, BIC e Valgroup · Patrocínio 2026: BIC e Valgroup.</p>
          </Wrap>
        </section>

        <Gallery />
        <Press />

        {/* 12 ODS */}
        <section className="bg-forest py-24 text-white">
          <Wrap>
            <SectionHead light kicker="Objetivos de Desenvolvimento Sustentável (ODS)" title="Da escola para o território. Do território para o mundo." sub="O Guardiões da Amazônia contribui com seis dos 17 Objetivos de Desenvolvimento Sustentável (ODS) da Agenda 2030 da ONU." />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {SDGS.map((g, i) => (
                <Reveal key={g.n} delay={i * 0.06}>
                  <div className="flex items-center gap-4 rounded-2xl bg-white/[0.07] p-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={g.img} alt={`Ícone oficial do ODS ${g.n}`} width={80} height={80} loading="lazy" className="h-20 w-20 shrink-0 rounded-lg" />
                    <div><p className="text-xs font-bold uppercase tracking-widest text-sun">ODS {g.n}</p><p className="font-semibold leading-tight">{g.name}</p><p className="text-sm text-white/70">{g.link}</p></div>
                  </div>
                </Reveal>
              ))}
            </div>
            <p className="mt-6 text-sm text-white/60">Alinhamento temático com os Objetivos de Desenvolvimento Sustentável; não sugere endosso da ONU. Referências conceituais, sem vínculo, financiamento ou parceria formal presumida:</p>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {REFERENCES.map((r) => <li key={r.href}><a className="text-sun underline" href={r.href} target="_blank" rel="noopener noreferrer">{r.name}</a></li>)}
            </ul>
          </Wrap>
        </section>

        {/* 13 2027 */}
        <section id="expansao-2027" className="bg-white py-24">
          <Wrap>
            <SectionHead kicker="Expansão 2027" title="Mais conhecimento. Novas experiências. Mais oportunidades." sub="Em 2027, o Guardiões propõe ampliar a experiência de educação sustentável, renovando suas estações de conhecimento e aproximando a juventude amazônica das oportunidades da biodiversidade, da economia circular e da inovação." />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {STATIONS_2027.map((s, i) => (
                <Reveal key={s.title} delay={i * 0.08}>
                  <article className="h-full rounded-3xl bg-gradient-to-br from-mint to-white p-7 ring-1 ring-forest/10 transition hover:-translate-y-1 hover:shadow-xl">
                    <span className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-forest text-sun"><Icon name={s.icon} className="h-7 w-7" /></span>
                    <h3 className="text-lg font-bold text-forest">{s.title}</h3><p className="mt-2 text-sm text-ink/75">{s.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
            <p className="mt-6 text-ink/70">A proposta preserva as experiências de teatro e mindfulness e prevê uma cartilha pedagógica para ampliar a continuidade do aprendizado nas escolas.</p>
          </Wrap>
        </section>

        {/* Amazônia B Conecta */}
        <section id="amazonia-b-conecta" className="relative overflow-hidden bg-mint/60 py-24">
          <Wrap>
            <SectionHead kicker="Amazônia B Conecta" title="Conhecimento que conecta. Educação que transforma." sub="Uma jornada de aprendizagem que continua ao longo do ano letivo." />
            <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
              <Reveal>
                <div className="space-y-5 text-lg leading-relaxed text-ink/85">
                  <p>O Amazônia B Conecta é uma iniciativa social permanente e gratuita da Amazônia B, desenvolvida para fortalecer o relacionamento com os educadores das escolas atendidas pelo projeto Guardiões da Amazônia.</p>
                  <p>Por meio de uma trilha de conhecimento, os educadores receberão mensalmente conteúdos audiovisuais, materiais pedagógicos e sugestões de atividades práticas, desenvolvidos com especialistas, pesquisadores e instituições de referência.</p>
                  <p>A iniciativa busca ampliar o repertório dos professores, conectar temas contemporâneos ao cotidiano escolar e contribuir para a formação de jovens protagonistas do desenvolvimento sustentável da Amazônia.</p>
                </div>
              </Reveal>
              <div className="grid gap-4">
                {CONECTA.map((c, i) => (
                  <Reveal key={c.title} delay={i * 0.1}>
                    <article className="flex gap-4 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-forest/10 transition hover:-translate-y-1 hover:shadow-xl">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-forest text-sun"><Icon name={c.icon} className="h-6 w-6" /></span>
                      <div><h3 className="text-lg font-bold text-forest">{c.title}</h3><p className="mt-1 text-sm text-ink/75">{c.text}</p></div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </Wrap>
        </section>

        {/* 14 Visão 2030 */}
        <section className="relative overflow-hidden bg-forest py-28 text-center text-white">
          <div className="grain absolute inset-0" />
          <Wrap className="relative">
            <Reveal>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sun">Visão 2030 · O futuro se constrói no território.</p>
              <p className="mt-6 font-display text-7xl font-extrabold text-sun sm:text-9xl">90 mil</p>
              <p className="text-3xl font-bold">pessoas</p>
              <p className="mx-auto mt-6 max-w-2xl text-white/80">Meta institucional de educação sustentável da Amazônia B até 2030, compartilhada entre Guardiões e Escolas do Futuro.</p>
              <a href="#parceiro" className="mt-10 inline-flex items-center gap-2 rounded-full bg-sun px-8 py-4 font-bold text-forest transition hover:scale-105">Faça parte dessa meta <Icon name="arrow" className="h-5 w-5" /></a>
            </Reveal>
          </Wrap>
        </section>

        {/* 15 Parceiro */}
        <section id="parceiro" className="bg-green py-24 text-white">
          <Wrap className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <SectionHead light kicker="Seja parceiro" title="Vamos formar a próxima geração de protagonistas da Amazônia?" sub="Transforme investimento social em educação, conhecimento e oportunidades para o território amazônico." />
              <ul className="space-y-3">
                {["Capital humano", "Capital social", "Capital territorial"].map((c) => <li key={c} className="flex items-center gap-3 rounded-2xl bg-white/10 p-4 font-semibold"><Icon name="seed" className="h-6 w-6 text-sun" />{c}</li>)}
              </ul>
            </div>
            <Reveal><PartnerForm /></Reveal>
          </Wrap>
        </section>
      </main>

      <footer className="bg-forest py-14 text-white/80">
        <Wrap className="grid gap-8 md:grid-cols-3">
          <div><Logo /><p className="mt-3 text-sm">Uma realização Amazônia B.</p></div>
          <nav aria-label="Rodapé"><ul className="space-y-2 text-sm"><li><a className="hover:text-white" href="#sobre">Sobre</a></li><li><a className="hover:text-white" href="#impacto">Impacto</a></li><li><a className="hover:text-white" href="#parceiro">Seja parceiro</a></li><li><a id="privacidade" className="hover:text-white" href="#privacidade">Política de privacidade</a></li></ul></nav>
          <p className="text-sm">Municípios atendidos: {MUNICIPALITIES.join(", ")}.<br />Redes sociais e régua de marcas aprovada: inserir após validação da Comunicação.</p>
        </Wrap>
        <Wrap><p className="mt-10 border-t border-white/10 pt-6 text-xs text-white/50">© {new Date().getFullYear()} Amazônia B. Todos os direitos reservados.</p></Wrap>
      </footer>
    </>
  );
}
