-- TaskFlow schema
-- Run this in the Supabase SQL editor

create table tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users not null,
  text text not null,
  area text not null check (area in ('peru', 'trabajo', 'busqueda', 'diseno', 'diplomatura', 'personal')),
  zone text not null default 'despues' check (zone in ('hoy', 'manana', 'esta-semana', 'despues')),
  done boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Index for fast user queries
create index tasks_user_id_idx on tasks (user_id);
create index tasks_zone_idx on tasks (zone);

-- Row Level Security
alter table tasks enable row level security;

create policy "Users can see their own tasks"
  on tasks for select
  using (auth.uid() = user_id);

create policy "Users can insert their own tasks"
  on tasks for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own tasks"
  on tasks for update
  using (auth.uid() = user_id);

create policy "Users can delete their own tasks"
  on tasks for delete
  using (auth.uid() = user_id);

-- Auto-update updated_at on row change
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger tasks_updated_at
  before update on tasks
  for each row execute function update_updated_at();
