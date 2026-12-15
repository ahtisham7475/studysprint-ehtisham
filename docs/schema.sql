-- StudySprint database schema (Supabase Postgres)
-- Run this in Supabase: SQL Editor -> New query -> paste -> Run

create table decks (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 80),
  created_at timestamptz default now()
);

create table cards (
  id uuid primary key default gen_random_uuid(),
  deck_id uuid not null references decks(id) on delete cascade,
  front text not null check (char_length(front) between 1 and 200),
  back text not null check (char_length(back) between 1 and 200),
  box int not null default 1 check (box between 1 and 5),
  created_at timestamptz default now()
);

-- Lock both tables: no access from the browser.
-- Only our server (with the secret key) can read and write.
alter table decks enable row level security;
alter table cards enable row level security;

-- Let the server (service_role / secret key) use the tables.
-- Newer Supabase projects do not grant this automatically; without it the
-- server gets "permission denied for table". anon and authenticated stay locked out.
grant usage on schema public to service_role;
grant all on all tables in schema public to service_role;
