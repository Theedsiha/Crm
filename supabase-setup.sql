create table if not exists public.crm_data (
  key text primary key,
  value jsonb not null,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.crm_data enable row level security;

do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'crm_data' and policyname = 'Allow all access for demo'
  ) then
    create policy "Allow all access for demo" on public.crm_data
      for all
      using (true)
      with check (true);
  end if;
end
$$;
