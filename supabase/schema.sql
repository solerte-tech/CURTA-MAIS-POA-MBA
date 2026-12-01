-- Curta Mais Poa · esquema Supabase (PostgreSQL). Rode no SQL Editor do projeto.
create extension if not exists pgcrypto;
create extension if not exists pg_trgm;

create table categorias (id text primary key, nome text not null, icone text, ordem int default 0);
create table subcategorias (id serial primary key, categoria_id text not null references categorias on delete cascade, nome text not null, unique (categoria_id, nome));
create table fontes (id text primary key, nome text not null, tipo text check (tipo in ('api','rss','manual','parceiro')), estado text not null default 'pendente', ultima_sync timestamptz, observacao text);
create table admins (usuario_id uuid primary key references auth.users on delete cascade);

create table parceiros (
  id uuid primary key default gen_random_uuid(), dono uuid references auth.users, nome text not null,
  categoria_id text references categorias, descricao text, foto_url text, capa_url text,
  endereco text, bairro text, lat double precision, lng double precision,
  telefone text, email text, site text, instagram text,
  status text not null default 'pendente' check (status in ('pendente','aprovado','suspenso')), criado_em timestamptz default now());

create table eventos (
  id uuid primary key default gen_random_uuid(), titulo text not null, descricao text,
  organizador_id uuid references parceiros, imagem_url text,
  inicio timestamptz, fim timestamptz, dias_semana int[], horario text,
  endereco text, bairro text, lat double precision not null, lng double precision not null,
  gratuito boolean, preco_min numeric, link_oficial text,
  fonte_id text references fontes, id_externo text,
  status text not null default 'ativo' check (status in ('rascunho','ativo','cancelado','expirado')),
  destaque boolean default false, para_familias boolean, ao_ar_livre boolean, acessivel boolean,
  atualizado_em timestamptz default now(), unique (fonte_id, id_externo));
create table evento_categorias (evento_id uuid references eventos on delete cascade, categoria_id text references categorias, subcategoria_id int references subcategorias, primary key (evento_id, categoria_id));
create table publicacoes (id uuid primary key default gen_random_uuid(), parceiro_id uuid not null references parceiros on delete cascade, evento_id uuid references eventos on delete set null, titulo text, texto text, midias text[], tipo text default 'foto', status text not null default 'pendente' check (status in ('pendente','aprovado','recusado')), criado_em timestamptz default now());
create table favoritos (usuario_id uuid references auth.users on delete cascade, evento_id uuid references eventos on delete cascade, criado_em timestamptz default now(), primary key (usuario_id, evento_id));
create table preferencias (usuario_id uuid primary key references auth.users on delete cascade, categorias text[] default '{}', perfil text, localizacao_autorizada boolean default false, atualizado_em timestamptz default now());
create table avaliacoes (id uuid primary key default gen_random_uuid(), usuario_id uuid not null references auth.users on delete cascade, evento_id uuid not null references eventos on delete cascade, nota int not null check (nota between 1 and 5), comentario text, criado_em timestamptz default now(), unique (usuario_id, evento_id));

create index on eventos (status, inicio);
create index on eventos (lat, lng);
create index on eventos using gin (titulo gin_trgm_ops);
create index on eventos using gin (dias_semana);
create index on evento_categorias (categoria_id);
create index on publicacoes (parceiro_id, status);
create index on avaliacoes (evento_id);

create function eh_admin() returns boolean language sql stable security definer set search_path = public as
$$ select exists (select 1 from admins where usuario_id = auth.uid()) $$;
create function expirar_eventos() returns void language sql as
$$ update eventos set status = 'expirado' where status = 'ativo' and fim is not null and fim < now() $$;
-- agende com pg_cron: select cron.schedule('expirar', '*/30 * * * *', 'select expirar_eventos()');

alter table categorias enable row level security;      alter table subcategorias enable row level security;
alter table fontes enable row level security;          alter table admins enable row level security;
alter table parceiros enable row level security;       alter table eventos enable row level security;
alter table evento_categorias enable row level security; alter table publicacoes enable row level security;
alter table favoritos enable row level security;       alter table preferencias enable row level security;
alter table avaliacoes enable row level security;

create policy "leitura publica" on categorias for select using (true);
create policy "leitura publica" on subcategorias for select using (true);
create policy "leitura publica" on evento_categorias for select using (true);
create policy "leitura publica" on avaliacoes for select using (true);
create policy "eventos ativos" on eventos for select using (status = 'ativo' or eh_admin());
create policy "parceiros aprovados" on parceiros for select using (status = 'aprovado' or dono = auth.uid() or eh_admin());
create policy "publicacoes aprovadas" on publicacoes for select using (status = 'aprovado' or eh_admin() or exists (select 1 from parceiros p where p.id = parceiro_id and p.dono = auth.uid()));
create policy "parceiro cria perfil" on parceiros for insert with check (dono = auth.uid() and status = 'pendente');
create policy "parceiro edita o seu" on parceiros for update using (dono = auth.uid()) with check (dono = auth.uid() and status = 'pendente');
create policy "parceiro publica" on publicacoes for insert with check (status = 'pendente' and exists (select 1 from parceiros p where p.id = parceiro_id and p.dono = auth.uid()));
create policy "favoritos do usuario" on favoritos for all using (usuario_id = auth.uid()) with check (usuario_id = auth.uid());
create policy "preferencias do usuario" on preferencias for all using (usuario_id = auth.uid()) with check (usuario_id = auth.uid());
create policy "avaliacoes do usuario" on avaliacoes for insert with check (usuario_id = auth.uid());
create policy "avaliacao propria" on avaliacoes for update using (usuario_id = auth.uid()) with check (usuario_id = auth.uid());
create policy "admin total eventos" on eventos for all using (eh_admin()) with check (eh_admin());
create policy "admin total parceiros" on parceiros for all using (eh_admin()) with check (eh_admin());
create policy "admin total publicacoes" on publicacoes for all using (eh_admin()) with check (eh_admin());
create policy "admin total fontes" on fontes for all using (eh_admin()) with check (eh_admin());
create policy "admin total categorias" on categorias for all using (eh_admin()) with check (eh_admin());
create policy "admin total subcategorias" on subcategorias for all using (eh_admin()) with check (eh_admin());
