create schema if not exists p3_dashboard;

create table p3_dashboard.profiles (
  id          uuid primary key references auth.users on delete cascade,
  full_name   text,
  avatar_url  text,
  role        text not null default 'owner' check (role in ('owner','admin','member')),
  updated_at  timestamptz default now()
);

create table p3_dashboard.clients (
  id              uuid primary key default gen_random_uuid(),
  owner_id        uuid not null references auth.users on delete cascade,
  name            text not null,
  email           text,
  phone           text,
  status          text not null default 'active' check (status in ('active','inactive','lead')),
  monthly_revenue numeric(12,2) default 0,
  created_at      timestamptz not null default now()
);

create table p3_dashboard.revenue_events (
  id          uuid primary key default gen_random_uuid(),
  owner_id    uuid not null references auth.users on delete cascade,
  occurred_on date not null,
  amount      numeric(12,2) not null,
  source      text
);

create index on p3_dashboard.clients (owner_id);
create index on p3_dashboard.revenue_events (owner_id, occurred_on desc);

alter table p3_dashboard.profiles enable row level security;
alter table p3_dashboard.clients enable row level security;
alter table p3_dashboard.revenue_events enable row level security;

create policy "profile_self_select" on p3_dashboard.profiles
  for select to authenticated using (id = auth.uid());

create policy "profile_self_update" on p3_dashboard.profiles
  for update to authenticated using (id = auth.uid());

create policy "client_owner_all" on p3_dashboard.clients
  for all to authenticated
  using (owner_id = auth.uid())
  with check (owner_id = auth.uid());

create policy "revenue_owner_select" on p3_dashboard.revenue_events
  for select to authenticated using (owner_id = auth.uid());

create policy "revenue_owner_insert" on p3_dashboard.revenue_events
  for insert to authenticated with check (owner_id = auth.uid());

create or replace function p3_dashboard.handle_new_user()
returns trigger as $$
begin
  insert into p3_dashboard.profiles (id, full_name, avatar_url, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', 'Dashboard Admin'),
    new.raw_user_meta_data->>'avatar_url',
    'owner'
  );
  return new;
end;
$$ language plpgsql security definer;

create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure p3_dashboard.handle_new_user();
