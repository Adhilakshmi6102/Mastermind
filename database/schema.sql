-- GOAT Mastermind — applications table
-- Run this in the Neon SQL editor (or via any Postgres client).

create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text not null,
  instagram_url text not null,
  business_name text not null,
  industry text not null,
  current_job_role text not null,
  monthly_revenue_range text not null,
  authority_goal text not null,
  biggest_challenge text not null,
  application_reason text not null,
  investment_readiness text not null,
  decision_timeline text not null,
  status text not null default 'NEW'
    check (status in (
      'NEW','REVIEWING','QUALIFIED','CONTACTED','CONVERTED','REJECTED'
    )),
  source text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists applications_status_idx on public.applications (status);
create index if not exists applications_email_idx on public.applications (email);
create index if not exists applications_created_at_idx on public.applications (created_at desc);

-- Keep updated_at current on row updates
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists applications_set_updated_at on public.applications;
create trigger applications_set_updated_at
  before update on public.applications
  for each row execute function public.set_updated_at();

-- Row Level Security is not required for the server-only Neon access model.
-- The database connection uses a direct role with full table permissions.
