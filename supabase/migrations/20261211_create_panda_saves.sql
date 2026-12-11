create table if not exists public.panda_saves (
  user_id uuid primary key references auth.users (id) on delete cascade,
  game_state jsonb not null,
  updated_at timestamptz not null default now()
);

create or replace function public.set_panda_saves_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger trg_panda_saves_updated_at
before update on public.panda_saves
for each row
execute function public.set_panda_saves_updated_at();

alter table public.panda_saves enable row level security;

grant select, insert, update, delete on table public.panda_saves to authenticated;

create policy "panda_saves_select_own"
on public.panda_saves
for select
to authenticated
using ( (select auth.uid()) = user_id );

create policy "panda_saves_insert_own"
on public.panda_saves
for insert
to authenticated
with check ( (select auth.uid()) = user_id );

create policy "panda_saves_update_own"
on public.panda_saves
for update
to authenticated
using ( (select auth.uid()) = user_id )
with check ( (select auth.uid()) = user_id );

create policy "panda_saves_delete_own"
on public.panda_saves
for delete
to authenticated
using ( (select auth.uid()) = user_id );
