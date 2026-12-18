-- Planned Supabase schema (the app currently runs in localStorage demo mode).
create table profiles(id uuid primary key references auth.users, name text not null, role text check(role in('donor','receiver','volunteer','admin')), verified boolean default false, needs text[]);
create table donations(id uuid primary key default gen_random_uuid(), donor_id uuid references profiles, title text not null, category text, servings int check(servings>0), location text, deadline timestamptz not null, notes text,
  status text default 'available' check(status in('available','requested','accepted','picked','delivered')), requested_by uuid references profiles, volunteer_id uuid references profiles, pickup_otp text, delivery_otp text, created_at timestamptz default now());
alter table profiles enable row level security; alter table donations enable row level security;
-- Add row level security policies per role before going live.
