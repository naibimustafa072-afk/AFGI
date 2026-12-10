create table public.charter_signatories (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 2 and 120),
  discipline text not null check (char_length(discipline) between 2 and 120),
  country_code text not null check (country_code ~ '^[A-Z]{2}$'),
  locale text not null default 'en' check (locale in ('en', 'de', 'fa-AF', 'ps', 'fr', 'ar', 'zh', 'ru')),
  consent_public boolean not null default false check (consent_public),
  status public.review_status not null default 'approved',
  signed_at timestamptz not null default now()
);

create index charter_signatories_country on public.charter_signatories (country_code)
  where status = 'approved';

create table public.blueprint_votes (
  blueprint_id uuid not null references public.blueprint_submissions (id) on delete cascade,
  voter_key uuid not null,
  created_at timestamptz not null default now(),
  primary key (blueprint_id, voter_key)
);

create index blueprint_votes_by_blueprint on public.blueprint_votes (blueprint_id);

create or replace function public.is_public_blueprint(target_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.blueprint_submissions
    where id = target_id and status = 'approved'
  );
$$;

revoke all on function public.is_public_blueprint(uuid) from public;
grant execute on function public.is_public_blueprint(uuid) to anon, authenticated;

create or replace function public.get_voter_blueprint_votes(target_voter_key uuid)
returns table (blueprint_id uuid)
language sql
stable
security definer
set search_path = ''
as $$
  select vote.blueprint_id
  from public.blueprint_votes as vote
  where vote.voter_key = target_voter_key
    and public.is_public_blueprint(vote.blueprint_id);
$$;

revoke all on function public.get_voter_blueprint_votes(uuid) from public;
grant execute on function public.get_voter_blueprint_votes(uuid) to anon, authenticated;

create table public.academy_sessions (
  id uuid primary key default gen_random_uuid(),
  submitted_by uuid not null references auth.users (id) on delete cascade,
  session_type text not null check (session_type in ('webinar', 'workshop', 'mentorship')),
  title text not null check (char_length(title) between 5 and 180),
  description text not null check (char_length(description) between 30 and 3000),
  starts_at timestamptz not null,
  session_url text not null check (session_url ~ '^https://'),
  locale text not null default 'en' check (locale in ('en', 'de', 'fa-AF', 'ps', 'fr', 'ar', 'zh', 'ru')),
  is_free boolean not null default true check (is_free),
  status public.review_status not null default 'pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index academy_sessions_public_schedule on public.academy_sessions (starts_at)
  where status = 'approved';

create table public.observatory_metrics (
  id uuid primary key default gen_random_uuid(),
  metric_key text not null unique check (metric_key in ('solar', 'wind', 'water', 'transit')),
  value numeric(18, 3) not null check (value >= 0),
  unit text not null check (char_length(unit) between 1 and 32),
  source_title text not null check (char_length(source_title) between 3 and 180),
  source_url text not null check (source_url ~ '^https://'),
  observed_on date not null,
  is_published boolean not null default false,
  updated_by uuid not null references auth.users (id) on delete restrict,
  updated_at timestamptz not null default now()
);

create trigger academy_session_updated_at before update on public.academy_sessions
  for each row execute procedure public.set_updated_at();

create trigger academy_session_review_guard before update on public.academy_sessions
  for each row execute procedure public.protect_review_status();

create trigger charter_signatory_review_guard before update on public.charter_signatories
  for each row execute procedure public.protect_review_status();

alter table public.charter_signatories enable row level security;
alter table public.blueprint_votes enable row level security;
alter table public.academy_sessions enable row level security;
alter table public.observatory_metrics enable row level security;

create policy "Public can read approved charter signatories"
  on public.charter_signatories for select to anon, authenticated
  using (status = 'approved');
create policy "Public can sign the open charter"
  on public.charter_signatories for insert to anon, authenticated
  with check (status = 'approved' and consent_public = true);
create policy "Admins can manage charter signatories"
  on public.charter_signatories for all to authenticated
  using ((select public.is_afgi_admin()))
  with check ((select public.is_afgi_admin()));

create policy "Public can read votes for approved blueprints"
  on public.blueprint_votes for select to anon, authenticated
  using (public.is_public_blueprint(blueprint_id));
create policy "Visitors can submit one vote per device key"
  on public.blueprint_votes for insert to anon, authenticated
  with check (public.is_public_blueprint(blueprint_id));

create policy "Public can read published academy sessions"
  on public.academy_sessions for select to anon, authenticated
  using (status = 'approved');
create policy "Contributors can read their academy proposals"
  on public.academy_sessions for select to authenticated
  using (submitted_by = (select auth.uid()));
create policy "Contributors can propose free academy sessions"
  on public.academy_sessions for insert to authenticated
  with check (submitted_by = (select auth.uid()) and status = 'pending' and is_free = true);
create policy "Admins can manage academy sessions"
  on public.academy_sessions for all to authenticated
  using ((select public.is_afgi_admin()))
  with check ((select public.is_afgi_admin()));

create policy "Public can read published observatory metrics"
  on public.observatory_metrics for select to anon, authenticated
  using (is_published = true);
create policy "Admins can manage observatory metrics"
  on public.observatory_metrics for all to authenticated
  using ((select public.is_afgi_admin()))
  with check ((select public.is_afgi_admin()));

create view public.public_charter_country_counts
  with (security_barrier = true)
as
  select country_code, count(*)::integer as signatories
  from public.charter_signatories
  where status = 'approved'
  group by country_code;

create view public.public_blueprint_showcase
  with (security_barrier = true)
as
  select blueprint.id, blueprint.title, blueprint.sector, blueprint.summary,
    blueprint.repository_url, blueprint.license, blueprint.created_at,
    count(vote.blueprint_id)::integer as vote_count
  from public.blueprint_submissions as blueprint
  left join public.blueprint_votes as vote on vote.blueprint_id = blueprint.id
  where blueprint.status = 'approved'
  group by blueprint.id;

create view public.public_academy_sessions
  with (security_barrier = true)
as
  select id, session_type, title, description, starts_at, session_url, locale, is_free, created_at
  from public.academy_sessions
  where status = 'approved';

create view public.public_observatory_metrics
  with (security_barrier = true)
as
  select id, metric_key, value, unit, source_title, source_url, observed_on, updated_at
  from public.observatory_metrics
  where is_published = true;

create view public.public_partner_institutions
  with (security_barrier = true)
as
  select id, name, institution_type, country, website_url, summary, created_at
  from public.partner_institutions
  where status = 'approved';

grant select, insert, update on public.charter_signatories to anon, authenticated;
grant insert on public.blueprint_votes to anon, authenticated;
grant select, insert, update on public.academy_sessions to authenticated;
grant select, insert, update, delete on public.observatory_metrics to authenticated;
grant select on public.public_charter_country_counts to anon, authenticated;
grant select on public.public_blueprint_showcase to anon, authenticated;
grant select on public.public_academy_sessions to anon, authenticated;
grant select on public.public_observatory_metrics to anon, authenticated;
grant select on public.public_partner_institutions to anon, authenticated;
