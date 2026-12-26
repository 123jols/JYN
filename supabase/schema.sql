-- JYN customer data. Run once in the Supabase SQL editor.
create table public.addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  name text not null, phone text not null, street text not null, barangay text not null,
  city text not null, province text not null, postal text not null check (postal ~ '^\d{4}$'),
  created_at timestamptz not null default now()
);
create table public.orders (
  id text primary key,
  user_id uuid not null references auth.users on delete cascade,
  date timestamptz not null default now(),
  items jsonb not null, total numeric(10,2) not null, status text not null, demo boolean not null default false
);
create index on public.addresses (user_id);
create index on public.orders (user_id);
alter table public.addresses enable row level security;
alter table public.orders enable row level security;
create policy "own addresses" on public.addresses for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
-- Customers read orders. Only the server (a Shopify order webhook with the service role) writes them.
create policy "read own orders" on public.orders for select to authenticated using ((select auth.uid()) = user_id);
