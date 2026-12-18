-- Guardiões da Amazônia — schema da LP.
-- SEGURO PARA BANCO COMPARTILHADO: cria SOMENTE objetos novos com prefixo gda_.
-- Não altera, remove nem referencia nenhuma tabela existente. Pode rodar mais de uma vez.

create table if not exists public.gda_editions (
  slug        text primary key,
  n           smallint not null,
  sponsor     text not null check (sponsor in ('TAG','BIC','Valgroup')),
  year        smallint not null,
  cities      text[] not null,
  tagline     text not null,
  approx      boolean not null default false,
  students    integer not null default 0,
  educators   integer not null default 0,
  schools     integer not null default 0,
  seedlings   integer not null default 0,
  collectors  integer not null default 0,
  updated_at  timestamptz not null default now()
);

create table if not exists public.gda_leads (
  id           uuid primary key default gen_random_uuid(),
  created_at   timestamptz not null default now(),
  name         text not null check (char_length(name) between 2 and 120),
  organization text not null check (char_length(organization) between 2 and 160),
  email        text not null check (char_length(email) between 5 and 160),
  phone        text check (char_length(phone) <= 30),
  interest     text not null,
  consent      boolean not null check (consent),
  source       text default 'lp-guardioes',
  utm          jsonb,
  synced_crm   boolean not null default false
);

alter table public.gda_editions enable row level security;
alter table public.gda_leads    enable row level security;

-- Editions: leitura pública (só SELECT). Escrita apenas pelo painel/service role.
drop policy if exists gda_editions_read on public.gda_editions;
create policy gda_editions_read on public.gda_editions for select to anon, authenticated using (true);

-- Leads: NENHUMA policy para anon/authenticated => ninguém lê nem escreve pelo navegador.
-- A API da LP grava com a service role (somente no servidor).

insert into public.gda_editions (slug,n,sponsor,year,cities,tagline,approx,students,educators,schools,seedlings,collectors) values
 ('tag-2025',1,'TAG',2025,'{Manacapuru,Codajás,Anori}','Educação sustentável em diferentes territórios.',false,3616,218,13,692,10),
 ('bic-2025',2,'BIC',2025,'{Manaus}','Escrever, colorir e transformar.',false,4132,120,7,550,5),
 ('valgroup-2025',3,'Valgroup',2025,'{Manaus}','Sustentabilidade que se transforma em prática.',false,6440,145,8,160,7),
 ('valgroup-2026',4,'Valgroup',2026,'{Manaus}','Sustentabilidade que se transforma em prática.',true,2800,50,8,80,3),
 ('bic-2026',5,'BIC',2026,'{Manaus,Parintins}','Escrever, colorir e transformar.',true,2700,45,8,40,4)
on conflict (slug) do nothing;

-- Permissões (necessárias além do RLS). Somente nas tabelas gda_*.
grant usage on schema public to anon, authenticated, service_role;
grant select on public.gda_editions to anon, authenticated;
grant all    on public.gda_editions to service_role;
grant insert, select, update on public.gda_leads to service_role;
-- anon/authenticated NÃO recebem nada em gda_leads.
