create table public.works (
  id uuid primary key default gen_random_uuid(),
  category text not null check (category in ('wedding','birthday')),
  title text not null, place text not null, story text not null,
  image_url text, sort int default 0, published boolean default true
);
create table public.testimonials (
  id uuid primary key default gen_random_uuid(),
  quote text not null, name text not null, context text not null,
  sort int default 0, published boolean default true
);
create table public.inquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz default now(),
  name text not null, event_type text not null, event_date text, place text, message text
);
alter table public.works enable row level security;
alter table public.testimonials enable row level security;
alter table public.inquiries enable row level security;

create policy "public reads published works" on public.works for select using (published);
create policy "public reads published testimonials" on public.testimonials for select using (published);
create policy "anyone can send an inquiry" on public.inquiries for insert with check (true);
-- Replace with the studio owner's login email:
create policy "owner reads inquiries" on public.inquiries for select to authenticated
  using ((auth.jwt() ->> 'email') = 'owner@your-domain.com');
-- Storage: create a public bucket named "portfolio" and upload photos, then paste URLs into works.image_url
