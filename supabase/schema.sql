-- Tabela de leads do formulário de conversão (src/servicos/leads.ts).
-- Rode no Supabase: painel do projeto > SQL Editor > cole este arquivo > Run.

create table if not exists public.leads (
  id bigint generated always as identity primary key,
  nome text not null check (char_length(nome) between 2 and 120),
  email text not null check (char_length(email) between 3 and 254),
  telefone text check (telefone is null or telefone ~ '^[0-9]{10,13}$'),
  mensagem text check (mensagem is null or char_length(mensagem) <= 5000),
  pagina text check (pagina is null or char_length(pagina) <= 300),
  utm_source text check (utm_source is null or char_length(utm_source) <= 200),
  utm_medium text check (utm_medium is null or char_length(utm_medium) <= 200),
  utm_campaign text check (utm_campaign is null or char_length(utm_campaign) <= 200),
  utm_term text check (utm_term is null or char_length(utm_term) <= 200),
  utm_content text check (utm_content is null or char_length(utm_content) <= 200),
  criado_em timestamptz not null default now()
);

create index if not exists leads_criado_em_idx on public.leads (criado_em desc);

-- RLS ligado: sem política, ninguém lê nem escreve pela API.
alter table public.leads enable row level security;

-- Visitantes (chave publicável) podem APENAS inserir. Sem política de leitura,
-- os leads só aparecem no painel do Supabase ou com a chave secreta no servidor.
drop policy if exists "Visitantes podem enviar lead" on public.leads;
create policy "Visitantes podem enviar lead"
  on public.leads
  for insert
  to anon, authenticated
  with check (true);

grant insert on table public.leads to anon, authenticated;
