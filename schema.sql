-- replica/schema.sql
-- Alight Motion core-loop rebuild. First migration.
-- Server-side only: the editor itself is local-first on-device; this is the
-- thin cloud layer (account, project document, media, exports).
-- Access rules: Postgres row-level security on Supabase; every user-owned
-- table carries user_id and an RLS policy user_id = auth.uid().

create extension if not exists pgcrypto;

create table users (
  id uuid primary key references auth.users(id) on delete cascade,
  is_pro boolean not null default false,
  created_at timestamptz not null default now()
);
-- keep users in sync with auth.users on signup
create or replace function on_user_created()
returns trigger language plpgsql as $$
begin
  insert into users(id, is_pro) values (new.id, false);
  return new;
end $$;
create trigger trg_user_created after insert on auth.users
  for each row execute function on_user_created();

create table projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id) on delete cascade,
  name text not null,
  res_w int not null default 1080,
  res_h int not null default 1920,
  fps int not null default 30,
  duration_ms int not null default 0,
  -- the whole editor graph (layers, clips, keyframes, effects) as one doc,
  -- so a project syncs atomically. Protected as a whole, not per-clip.
  document jsonb not null default '{}'::jsonb,
  rev int not null default 0,          -- optimistic version for upsert
  status text not null default 'draft' check (status in ('draft','exported','archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index on projects (user_id, updated_at desc);
create index on projects (user_id, status);
alter table projects enable row level security;
create policy projects_own on projects using (user_id = auth.uid())
  with check (user_id = auth.uid());

create table media_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id) on delete cascade,
  project_id uuid not null references projects(id) on delete cascade,
  kind text not null check (kind in ('video','photo','audio','camera','vector','text','effect')),
  storage_key text not null,           -- object key in Supabase Storage
  width int, height int,
  duration_ms int,
  codec text,
  created_at timestamptz not null default now()
);
create index on media_items (user_id, project_id);
create index on media_items (project_id, kind);
alter table media_items enable row level security;
create policy media_own on media_items using (user_id = auth.uid())
  with check (user_id = auth.uid());

create table export_jobs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id) on delete cascade,
  project_id uuid not null references projects(id) on delete cascade,
  format text not null check (format in ('mp4','gif','png_seq','still')),
  res_w int not null, res_h int not null,
  fps int not null default 30,
  watermark boolean not null default true,
  status text not null default 'queued' check (status in ('queued','rendering','done','failed','expired')),
  storage_key text,                    -- filled on done
  error text,
  created_at timestamptz not null default now(),
  finished_at timestamptz
);
create index on export_jobs (user_id, project_id, created_at desc);
create index on export_jobs (status) where status in ('queued','rendering');
alter table export_jobs enable row level security;
create policy exports_own on export_jobs using (user_id = auth.uid())
  with check (user_id = auth.uid());

create table project_packages (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references users(id) on delete cascade,
  project_id uuid not null references projects(id) on delete cascade,
  storage_key text not null,
  share_token text not null default gen_random_uuid()::text,
  created_at timestamptz not null default now()
);
create index on project_packages (user_id, created_at desc);
create index on project_packages (share_token) unique;
alter table project_packages enable row level security;
create policy packages_own on project_packages using (user_id = auth.uid())
  with check (user_id = auth.uid());
