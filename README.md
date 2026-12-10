# AFGI Global Collaboration Platform

The AFGI website is built with the Next.js App Router and Supabase. It keeps the existing editorial visual system and supports English, German, Dari, and Pashto, including RTL layout for Dari and Pashto.

## Local development

1. Install Node.js 20.9 or newer.
2. Copy `.env.example` to `.env.local` and add a Supabase project URL and publishable/anon key.
3. Install dependencies and start the app:

   ```sh
   npm install
   npm run dev
   ```

4. Open `http://localhost:3000`.

The site can render its public pages without Supabase configured, but authentication, registration, directory data, and the admin dashboard require the database setup below.

## Supabase setup

1. Create a Supabase project and run `supabase/migrations/20261210170000_global_contributor_registry.sql` in the SQL Editor (or apply it with the Supabase CLI).
2. In Authentication settings, set the site URL to the production site and add these redirect URLs:
   - `http://localhost:3000/auth/callback`
   - `https://afgiglobal.org/auth/callback`
3. Create the founder's account in Supabase Authentication, then grant command-center access from the SQL Editor:

   ```sql
   insert into public.admin_users (user_id)
   select id from auth.users where email = 'founder@example.org'
   on conflict do nothing;
   ```

   Replace the example email with the exact founder account email. Admin access is determined by this database allow-list and checked server-side; do not grant admin access using user-editable metadata.
4. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in `.env.local` and the production host's environment settings. Never expose a Supabase service-role key in the browser or commit credentials.

Engineer registration uses Supabase email/password authentication. A database trigger creates a private, pending profile after signup. The contributor confirms their email, and an administrator reviews the profile before it appears in the public directory. CV links and contact emails are kept in a separate RLS-protected table; approved profiles publish only their professional summary and optional portfolio URL. The shareable SVG badge resolves only for approved public profiles.

Partner institutions, blueprint submissions, collaboration inquiries, and coordination meetings have dedicated tables and admin review surfaces. Public submission flows for partners and blueprints can be added as the next platform increment.

## Deployment

This application requires a Next.js-compatible host; static GitHub Pages hosting cannot run the App Router, server routes, or Supabase session handling. Deploy the project to a Next.js host, set the environment variables there, and point `afgiglobal.org` to that deployment. Free-tier quotas and custom-domain availability depend on the selected providers and their current plans.

## Validation

```sh
npm run typecheck
npm run build
```
