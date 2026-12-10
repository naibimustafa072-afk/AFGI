create extension if not exists pgcrypto;

create type public.review_status as enum ('pending', 'approved', 'rejected');
create type public.collaboration_status as enum ('new', 'reviewing', 'responded', 'closed');
create type public.contributor_availability as enum ('remote', 'on_site', 'hybrid');

create table public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;

create or replace function public.is_afgi_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_afgi_admin() from public;
grant execute on function public.is_afgi_admin() to authenticated;

create table public.engineer_profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null check (char_length(full_name) between 2 and 120),
  discipline text not null check (char_length(discipline) between 2 and 100),
  country text not null check (char_length(country) between 2 and 100),
  expertise text[] not null default '{}',
  availability public.contributor_availability not null default 'remote',
  portfolio_url text,
  bio text not null default '' check (char_length(bio) <= 1200),
  status public.review_status not null default 'pending',
  is_public boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint engineer_portfolio_url_https check (
    portfolio_url is null or portfolio_url ~ '^https?://'
  )
);

create table public.engineer_private_details (
  user_id uuid primary key references auth.users (id) on delete cascade,
  contact_email text not null check (char_length(contact_email) <= 254),
  cv_url text,
  created_at timestamptz not null default now(),
  constraint engineer_cv_url_https check (cv_url is null or cv_url ~ '^https?://')
);

create table public.partner_institutions (
  id uuid primary key default gen_random_uuid(),
  submitted_by uuid not null references auth.users (id) on delete cascade,
  name text not null check (char_length(name) between 2 and 180),
  institution_type text not null check (char_length(institution_type) between 2 and 80),
  country text not null check (char_length(country) between 2 and 100),
  website_url text,
  summary text not null default '' check (char_length(summary) <= 1800),
  status public.review_status not null default 'pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint partner_website_url_https check (website_url is null or website_url ~ '^https?://')
);

create table public.blueprint_submissions (
  id uuid primary key default gen_random_uuid(),
  submitted_by uuid not null references auth.users (id) on delete cascade,
  title text not null check (char_length(title) between 5 and 180),
  sector text not null check (char_length(sector) between 2 and 100),
  summary text not null check (char_length(summary) between 30 and 3000),
  repository_url text not null check (repository_url ~ '^https?://'),
  license text not null check (char_length(license) between 2 and 80),
  status public.review_status not null default 'pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.collaboration_inquiries (
  id uuid primary key default gen_random_uuid(),
  submitted_by uuid references auth.users (id) on delete set null,
  contact_name text not null check (char_length(contact_name) between 2 and 120),
  contact_email text not null check (char_length(contact_email) <= 254),
  organization text not null default '' check (char_length(organization) <= 180),
  inquiry_type text not null check (char_length(inquiry_type) between 2 and 80),
  message text not null check (char_length(message) between 10 and 4000),
  status public.collaboration_status not null default 'new',
  admin_notes text not null default '' check (char_length(admin_notes) <= 3000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.coordination_meetings (
  id uuid primary key default gen_random_uuid(),
  created_by uuid not null references auth.users (id) on delete restrict,
  title text not null check (char_length(title) between 3 and 180),
  starts_at timestamptz not null,
  meeting_url text,
  notes text not null default '' check (char_length(notes) <= 2000),
  created_at timestamptz not null default now(),
  constraint meeting_url_https check (meeting_url is null or meeting_url ~ '^https://')
);

create index engineer_profiles_public_listing on public.engineer_profiles (country, discipline)
  where status = 'approved' and is_public = true;
create index partner_institutions_public_listing on public.partner_institutions (country, institution_type)
  where status = 'approved';
create index blueprint_submissions_public_listing on public.blueprint_submissions (sector, created_at desc)
  where status = 'approved';
create index collaboration_inquiries_queue on public.collaboration_inquiries (status, created_at desc);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create or replace function public.protect_review_status()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.status is distinct from old.status and not public.is_afgi_admin() then
    raise exception 'Only an AFGI administrator can change review status';
  end if;
  return new;
end;
$$;

create or replace function public.require_profile_reapproval()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if old.id = (select auth.uid())
    and not public.is_afgi_admin()
    and (
      new.full_name is distinct from old.full_name
      or new.discipline is distinct from old.discipline
      or new.country is distinct from old.country
      or new.expertise is distinct from old.expertise
      or new.availability is distinct from old.availability
      or new.portfolio_url is distinct from old.portfolio_url
      or new.bio is distinct from old.bio
      or new.is_public is distinct from old.is_public
    )
  then
    new.status := 'pending'::public.review_status;
  end if;
  return new;
end;
$$;

create or replace function public.create_contributor_profile()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  availability_value public.contributor_availability;
begin
  if new.raw_user_meta_data ->> 'account_type' is distinct from 'engineer' then
    return new;
  end if;

  availability_value := case new.raw_user_meta_data ->> 'availability'
    when 'on_site' then 'on_site'::public.contributor_availability
    when 'hybrid' then 'hybrid'::public.contributor_availability
    else 'remote'::public.contributor_availability
  end;

  insert into public.engineer_profiles (
    id, full_name, discipline, country, expertise, availability, portfolio_url, bio
  ) values (
    new.id,
    left(trim(coalesce(new.raw_user_meta_data ->> 'full_name', '')), 120),
    left(trim(coalesce(new.raw_user_meta_data ->> 'discipline', '')), 100),
    left(trim(coalesce(new.raw_user_meta_data ->> 'country', '')), 100),
    case
      when jsonb_typeof(new.raw_user_meta_data -> 'expertise') = 'array' then
        coalesce(
          array(
            select left(trim(item.value), 80)
            from jsonb_array_elements_text(new.raw_user_meta_data -> 'expertise') as item(value)
            where char_length(trim(item.value)) between 2 and 80
            limit 15
          ),
          '{}'::text[]
        )
      else '{}'::text[]
    end,
    availability_value,
    nullif(left(trim(new.raw_user_meta_data ->> 'portfolio_url'), 2048), ''),
    left(trim(coalesce(new.raw_user_meta_data ->> 'bio', '')), 1200)
  );

  insert into public.engineer_private_details (user_id, contact_email, cv_url)
  values (
    new.id,
    left(new.email, 254),
    nullif(left(trim(new.raw_user_meta_data ->> 'cv_url'), 2048), '')
  );

  return new;
end;
$$;

create trigger auth_user_create_contributor
  after insert on auth.users
  for each row execute procedure public.create_contributor_profile();

create trigger engineer_profile_updated_at before update on public.engineer_profiles
  for each row execute procedure public.set_updated_at();
create trigger partner_institution_updated_at before update on public.partner_institutions
  for each row execute procedure public.set_updated_at();
create trigger blueprint_submission_updated_at before update on public.blueprint_submissions
  for each row execute procedure public.set_updated_at();
create trigger collaboration_inquiry_updated_at before update on public.collaboration_inquiries
  for each row execute procedure public.set_updated_at();
create trigger engineer_profile_review_guard before update on public.engineer_profiles
  for each row execute procedure public.protect_review_status();
create trigger engineer_profile_z_reapproval before update on public.engineer_profiles
  for each row execute procedure public.require_profile_reapproval();
create trigger partner_review_guard before update on public.partner_institutions
  for each row execute procedure public.protect_review_status();
create trigger blueprint_review_guard before update on public.blueprint_submissions
  for each row execute procedure public.protect_review_status();

alter table public.engineer_profiles enable row level security;
alter table public.engineer_private_details enable row level security;
alter table public.partner_institutions enable row level security;
alter table public.blueprint_submissions enable row level security;
alter table public.collaboration_inquiries enable row level security;
alter table public.coordination_meetings enable row level security;

create policy "Admins can read their own admin record"
  on public.admin_users for select to authenticated
  using (user_id = (select auth.uid()));

create policy "Approved public engineer profiles are visible"
  on public.engineer_profiles for select to anon, authenticated
  using (status = 'approved' and is_public = true);
create policy "Contributors can read their own profile"
  on public.engineer_profiles for select to authenticated
  using (id = (select auth.uid()));
create policy "Admins can read all engineer profiles"
  on public.engineer_profiles for select to authenticated
  using ((select public.is_afgi_admin()));
create policy "Contributors can update their profile"
  on public.engineer_profiles for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));
create policy "Admins can manage engineer profiles"
  on public.engineer_profiles for all to authenticated
  using ((select public.is_afgi_admin()))
  with check ((select public.is_afgi_admin()));

create policy "Contributors can read their private details"
  on public.engineer_private_details for select to authenticated
  using (user_id = (select auth.uid()));
create policy "Contributors can update their private details"
  on public.engineer_private_details for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));
create policy "Admins can read private contributor details"
  on public.engineer_private_details for select to authenticated
  using ((select public.is_afgi_admin()));
create policy "Admins can manage private contributor details"
  on public.engineer_private_details for all to authenticated
  using ((select public.is_afgi_admin()))
  with check ((select public.is_afgi_admin()));

create policy "Approved partner institutions are visible"
  on public.partner_institutions for select to anon, authenticated
  using (status = 'approved');
create policy "Organizations can read their own submissions"
  on public.partner_institutions for select to authenticated
  using (submitted_by = (select auth.uid()));
create policy "Authenticated users can submit organizations"
  on public.partner_institutions for insert to authenticated
  with check (submitted_by = (select auth.uid()) and status = 'pending');
create policy "Admins can manage partner institutions"
  on public.partner_institutions for all to authenticated
  using ((select public.is_afgi_admin()))
  with check ((select public.is_afgi_admin()));

create policy "Approved blueprints are visible"
  on public.blueprint_submissions for select to anon, authenticated
  using (status = 'approved');
create policy "Authors can read their own blueprints"
  on public.blueprint_submissions for select to authenticated
  using (submitted_by = (select auth.uid()));
create policy "Authenticated users can submit blueprints"
  on public.blueprint_submissions for insert to authenticated
  with check (submitted_by = (select auth.uid()) and status = 'pending');
create policy "Admins can manage blueprints"
  on public.blueprint_submissions for all to authenticated
  using ((select public.is_afgi_admin()))
  with check ((select public.is_afgi_admin()));

create policy "Authenticated users can create collaboration inquiries"
  on public.collaboration_inquiries for insert to authenticated
  with check (submitted_by = (select auth.uid()));
create policy "Admins can manage collaboration inquiries"
  on public.collaboration_inquiries for all to authenticated
  using ((select public.is_afgi_admin()))
  with check ((select public.is_afgi_admin()));

create policy "Admins can manage coordination meetings"
  on public.coordination_meetings for all to authenticated
  using ((select public.is_afgi_admin()))
  with check ((select public.is_afgi_admin()));

create view public.public_engineer_directory
  with (security_invoker = true)
as
  select id, full_name, discipline, country, expertise, availability, portfolio_url, bio, created_at
  from public.engineer_profiles
  where status = 'approved' and is_public = true;

create view public.admin_participation_by_country
  with (security_invoker = true)
as
  select country,
    count(*) filter (where participant_type = 'engineer')::integer as engineers,
    count(*) filter (where participant_type = 'organization')::integer as organizations
  from (
    select country, 'engineer'::text as participant_type from public.engineer_profiles
    union all
    select country, 'organization'::text as participant_type from public.partner_institutions
  ) as participation
  group by country;

grant usage on schema public to anon, authenticated;
grant select on public.public_engineer_directory to anon, authenticated;
grant select on public.admin_participation_by_country to authenticated;
grant select on public.engineer_profiles to anon, authenticated;
grant update on public.engineer_profiles to authenticated;
grant select, update on public.engineer_private_details to authenticated;
grant select, insert, update on public.partner_institutions to authenticated;
grant select, insert, update on public.blueprint_submissions to authenticated;
grant select, insert, update on public.collaboration_inquiries to authenticated;
grant select on public.admin_users to authenticated;
grant select, insert, update, delete on public.coordination_meetings to authenticated;

-- After creating the founder account, grant dashboard access by running:
-- insert into public.admin_users (user_id)
-- select id from auth.users where email = 'founder@example.org'
-- on conflict do nothing;
