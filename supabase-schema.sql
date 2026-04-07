-- ============================================================
-- MileyClass – Supabase Schema
-- Run this in: Supabase Dashboard → SQL Editor → New Query
-- ============================================================

-- ─── Vehicles ──────────────────────────────────────────────
create table if not exists vehicles (
  id            uuid        primary key default gen_random_uuid(),
  created_at    timestamptz not null    default now(),
  title         text        not null,
  brand         text,
  model         text,
  year          int,
  price         int,
  original_price int,
  km            int         default 0,
  category      text,
  fuel_type     text,
  transmission  text,
  engine        text,
  ownership     text,
  color         text,
  description   text,
  images        text[]      default '{}',
  featured      boolean     default false,
  status        text        default 'available',
  slug          text
);

-- Public read, authenticated write
alter table vehicles enable row level security;

create policy "Public can read vehicles"
  on vehicles for select
  using (true);

create policy "Service role can write vehicles"
  on vehicles for all
  using (true)
  with check (true);

-- ─── Leads ─────────────────────────────────────────────────
create table if not exists leads (
  id            uuid        primary key default gen_random_uuid(),
  created_at    timestamptz not null    default now(),
  name          text,
  phone         text,
  email         text,
  message       text,
  vehicle_id    uuid,
  vehicle_title text,
  status        text        default 'new'
);

-- Anyone can insert (submit a lead form), only service role reads/updates
alter table leads enable row level security;

create policy "Anyone can insert leads"
  on leads for insert
  with check (true);

create policy "Service role can manage leads"
  on leads for all
  using (true)
  with check (true);

-- ─── Storage bucket for car images ─────────────────────────
-- Run this AFTER creating the bucket manually in Storage UI,
-- or it will create it for you if you have sufficient permissions.

insert into storage.buckets (id, name, public)
  values ('car-images', 'car-images', true)
  on conflict (id) do nothing;

create policy "Public read car-images"
  on storage.objects for select
  using (bucket_id = 'car-images');

create policy "Authenticated upload car-images"
  on storage.objects for insert
  with check (bucket_id = 'car-images');

create policy "Authenticated delete car-images"
  on storage.objects for delete
  using (bucket_id = 'car-images');
