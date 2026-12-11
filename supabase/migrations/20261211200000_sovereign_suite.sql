do $install_hash_helper$
declare
  crypto_schema text;
begin
  select ns.nspname into crypto_schema
  from pg_catalog.pg_extension as ext
  join pg_catalog.pg_namespace as ns on ns.oid = ext.extnamespace
  where ext.extname = 'pgcrypto';

  if crypto_schema is null then
    raise exception 'pgcrypto is required to issue verifiable credentials';
  end if;

  execute format($function$
    create or replace function public.afgi_sha256(input text)
    returns text
    language sql
    immutable
    strict
    set search_path = ''
    as $body$
      select pg_catalog.encode(%I.digest(pg_catalog.convert_to(input, 'UTF8'), 'sha256'), 'hex')
    $body$
  $function$, crypto_schema);
end;
$install_hash_helper$;

revoke all on function public.afgi_sha256(text) from public;

alter table public.observatory_metrics
  drop constraint if exists observatory_metrics_metric_key_key,
  add column region text not null default 'National'
    check (char_length(region) between 2 and 80),
  add column sector text not null default 'general'
    check (sector in ('general', 'energy', 'water', 'rail', 'digital', 'agriculture', 'minerals', 'education'));
create unique index observatory_metrics_dimension_key
  on public.observatory_metrics (metric_key, region, sector);

alter table public.blueprint_submissions
  add column province text not null default 'National'
    check (char_length(province) between 2 and 80),
  add column budget_estimate_eur numeric(18, 2)
    check (budget_estimate_eur is null or budget_estimate_eur >= 0),
  add column timeline_months integer
    check (timeline_months is null or timeline_months between 1 and 600),
  add column sustainability_score numeric(5, 2)
    check (sustainability_score is null or sustainability_score between 0 and 100),
  add column technical_abstract text not null default ''
    check (char_length(technical_abstract) <= 3000);

drop policy "Authenticated users can submit blueprints" on public.blueprint_submissions;
create policy "Verified engineers can submit blueprints"
  on public.blueprint_submissions for insert to authenticated
  with check (
    submitted_by = (select auth.uid())
    and status = 'pending'
    and exists (
      select 1 from public.engineer_profiles as engineer
      where engineer.id = (select auth.uid())
        and engineer.status = 'approved'
    )
  );

create table public.blueprint_peer_reviews (
  id uuid primary key default gen_random_uuid(),
  blueprint_id uuid not null references public.blueprint_submissions (id) on delete cascade,
  reviewer_id uuid not null references auth.users (id) on delete cascade,
  recommendation text not null check (recommendation in ('endorse', 'revise', 'decline')),
  technical_review text not null check (char_length(technical_review) between 30 and 3000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (blueprint_id, reviewer_id)
);

create trigger blueprint_peer_review_updated_at before update on public.blueprint_peer_reviews
  for each row execute procedure public.set_updated_at();

alter table public.blueprint_peer_reviews enable row level security;

create policy "Authors and reviewers can read pending reviews"
  on public.blueprint_peer_reviews for select to authenticated
  using (
    reviewer_id = (select auth.uid())
    or public.is_afgi_admin()
    or exists (
      select 1 from public.blueprint_submissions as blueprint
      where blueprint.id = blueprint_id
        and blueprint.submitted_by = (select auth.uid())
    )
  );
create policy "Public can read reviews of approved blueprints"
  on public.blueprint_peer_reviews for select to anon, authenticated
  using (
    exists (
      select 1 from public.blueprint_submissions as blueprint
      where blueprint.id = blueprint_id and blueprint.status = 'approved'
    )
  );
create policy "Verified engineers can review blueprints"
  on public.blueprint_peer_reviews for insert to authenticated
  with check (
    reviewer_id = (select auth.uid())
    and exists (
      select 1 from public.engineer_profiles as engineer
      where engineer.id = (select auth.uid()) and engineer.status = 'approved'
    )
    and exists (
      select 1 from public.blueprint_submissions as blueprint
      where blueprint.id = blueprint_id and blueprint.submitted_by <> (select auth.uid())
    )
  );
create policy "Reviewers can edit their own reviews"
  on public.blueprint_peer_reviews for update to authenticated
  using (reviewer_id = (select auth.uid()))
  with check (
    reviewer_id = (select auth.uid())
    and exists (
      select 1 from public.engineer_profiles as engineer
      where engineer.id = (select auth.uid()) and engineer.status = 'approved'
    )
  );
create policy "Admins can manage blueprint reviews"
  on public.blueprint_peer_reviews for all to authenticated
  using ((select public.is_afgi_admin()))
  with check ((select public.is_afgi_admin()));

create or replace view public.public_blueprint_showcase
  with (security_barrier = true)
as
  select blueprint.id, blueprint.title, blueprint.sector, blueprint.summary,
    blueprint.repository_url, blueprint.license, blueprint.created_at,
    count(vote.blueprint_id)::integer as vote_count,
    blueprint.province, blueprint.budget_estimate_eur, blueprint.timeline_months,
    blueprint.sustainability_score, blueprint.technical_abstract
  from public.blueprint_submissions as blueprint
  left join public.blueprint_votes as vote on vote.blueprint_id = blueprint.id
  where blueprint.status = 'approved'
  group by blueprint.id;

create view public.public_blueprint_peer_reviews
  with (security_barrier = true)
as
  select review.id, review.blueprint_id, reviewer.full_name as reviewer_name,
    reviewer.discipline as reviewer_discipline, review.recommendation,
    review.technical_review, review.created_at
  from public.blueprint_peer_reviews as review
  join public.blueprint_submissions as blueprint on blueprint.id = review.blueprint_id
  join public.engineer_profiles as reviewer on reviewer.id = review.reviewer_id
  where blueprint.status = 'approved'
    and reviewer.status = 'approved'
    and reviewer.is_public = true;

create or replace view public.public_observatory_metrics
  with (security_barrier = true)
as
  select id, metric_key, value, unit, source_title, source_url, observed_on, updated_at, region, sector
  from public.observatory_metrics
  where is_published = true;

create type public.consortium_status as enum ('proposed', 'reviewing', 'active', 'completed', 'declined');

create table public.project_consortia (
  id uuid primary key default gen_random_uuid(),
  submitted_by uuid not null references auth.users (id) on delete cascade,
  project_title text not null check (char_length(project_title) between 5 and 180),
  province text not null check (char_length(province) between 2 and 80),
  sector text not null check (char_length(sector) between 2 and 80),
  institutions text not null check (char_length(institutions) between 2 and 1000),
  technical_assistance text not null check (char_length(technical_assistance) between 20 and 3000),
  status public.consortium_status not null default 'proposed',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger project_consortium_updated_at before update on public.project_consortia
  for each row execute procedure public.set_updated_at();
create trigger project_consortium_review_guard before update on public.project_consortia
  for each row execute procedure public.protect_review_status();

alter table public.project_consortia enable row level security;
create policy "Contributors can read their consortium proposals"
  on public.project_consortia for select to authenticated
  using (submitted_by = (select auth.uid()));
create policy "Authenticated contributors can propose consortia"
  on public.project_consortia for insert to authenticated
  with check (submitted_by = (select auth.uid()) and status = 'proposed');
create policy "Admins can manage consortium proposals"
  on public.project_consortia for all to authenticated
  using ((select public.is_afgi_admin()))
  with check ((select public.is_afgi_admin()));
create policy "Public can read active consortium milestones"
  on public.project_consortia for select to anon, authenticated
  using (status in ('active', 'completed'));

create view public.public_project_consortia
  with (security_barrier = true)
as
  select id, project_title, province, sector, institutions, technical_assistance, status, created_at, updated_at
  from public.project_consortia
  where status in ('active', 'completed');

create table public.contributor_credentials (
  id uuid primary key default gen_random_uuid(),
  subject_user_id uuid not null references auth.users (id) on delete cascade,
  blueprint_id uuid references public.blueprint_submissions (id) on delete cascade,
  kind text not null check (kind in ('contributor', 'blueprint_author')),
  verification_hash text not null unique check (verification_hash ~ '^[0-9a-f]{64}$'),
  issued_at timestamptz not null default now(),
  revoked_at timestamptz,
  constraint credential_target_matches_kind check (
    (kind = 'contributor' and blueprint_id is null)
    or (kind = 'blueprint_author' and blueprint_id is not null)
  )
);
create unique index contributor_credentials_once_per_subject
  on public.contributor_credentials (subject_user_id)
  where blueprint_id is null;
create unique index contributor_credentials_once_per_blueprint
  on public.contributor_credentials (blueprint_id)
  where blueprint_id is not null;
alter table public.contributor_credentials enable row level security;
create policy "Public can verify active credentials"
  on public.contributor_credentials for select to anon, authenticated
  using (
    revoked_at is null
    and (
      (kind = 'contributor' and exists (
        select 1 from public.engineer_profiles as engineer
        where engineer.id = subject_user_id and engineer.status = 'approved' and engineer.is_public = true
      ))
      or (kind = 'blueprint_author' and exists (
        select 1 from public.blueprint_submissions as blueprint
        where blueprint.id = blueprint_id and blueprint.status = 'approved'
      ))
    )
  );
create policy "Admins can manage credentials"
  on public.contributor_credentials for all to authenticated
  using ((select public.is_afgi_admin()))
  with check ((select public.is_afgi_admin()));

create or replace function public.issue_contributor_credential()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.status = 'approved' and (tg_op = 'INSERT' or old.status is distinct from 'approved') then
    insert into public.contributor_credentials (subject_user_id, kind, verification_hash)
    values (
      new.id,
      'contributor',
      public.afgi_sha256(gen_random_uuid()::text || new.id::text || clock_timestamp()::text)
    )
    on conflict do nothing;
  end if;
  return new;
end;
$$;

create trigger issue_engineer_credential
  after insert or update of status on public.engineer_profiles
  for each row execute procedure public.issue_contributor_credential();

create or replace function public.issue_blueprint_credential()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.status = 'approved' and (tg_op = 'INSERT' or old.status is distinct from 'approved') then
    insert into public.contributor_credentials (subject_user_id, blueprint_id, kind, verification_hash)
    values (
      new.submitted_by,
      new.id,
      'blueprint_author',
      public.afgi_sha256(gen_random_uuid()::text || new.id::text || new.submitted_by::text || clock_timestamp()::text)
    )
    on conflict do nothing;
  end if;
  return new;
end;
$$;

create trigger issue_blueprint_author_credential
  after insert or update of status on public.blueprint_submissions
  for each row execute procedure public.issue_blueprint_credential();

create view public.public_credential_verifications
  with (security_barrier = true)
as
  select credential.id, credential.subject_user_id, credential.blueprint_id, credential.kind,
    credential.verification_hash, credential.issued_at,
    coalesce(engineer.full_name, 'Verified AFGI contributor') as display_name,
    blueprint.title as blueprint_title
  from public.contributor_credentials as credential
  left join public.engineer_profiles as engineer
    on engineer.id = credential.subject_user_id and engineer.status = 'approved' and engineer.is_public = true
  left join public.blueprint_submissions as blueprint
    on blueprint.id = credential.blueprint_id and blueprint.status = 'approved'
  where credential.revoked_at is null
    and (engineer.id is not null or blueprint.id is not null);

grant select, insert, update on public.blueprint_peer_reviews to authenticated;
grant select on public.public_blueprint_peer_reviews to anon, authenticated;
grant select, insert, update on public.project_consortia to authenticated;
grant select on public.public_project_consortia to anon, authenticated;
grant select on public.contributor_credentials to anon, authenticated;
grant select on public.public_credential_verifications to anon, authenticated;

