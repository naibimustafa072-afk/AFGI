# AFGI Global Collaboration Platform

The AFGI website is built with the Next.js App Router and Supabase. It keeps the existing editorial visual system and provides English, German, Dari, Pashto, French, Arabic, Chinese, and Russian, with RTL layout for Dari, Pashto, and Arabic.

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

1. Create a Supabase project and apply the migrations in order:
   - `supabase/migrations/20261210170000_global_contributor_registry.sql`
   - `supabase/migrations/20261210190000_global_engagement.sql`
   - `supabase/migrations/20261211200000_sovereign_suite.sql`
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

Partner institutions, blueprint submissions, collaboration inquiries, and coordination meetings have authenticated submission flows and admin review surfaces. Public partner, blueprint, Academy, and Observatory views expose only approved or published fields through dedicated database views. Charter signatories are published immediately after explicit consent and receive a verifiable SVG certificate. Blueprint votes use a browser-generated identifier and local storage to discourage repeat votes; this is not abuse-proof rate limiting.

The homepage showcase video is optional. Set `NEXT_PUBLIC_AFGI_VISION_VIDEO_URL` to a YouTube or Vimeo URL to enable it; the embed is loaded only after a visitor opens the video. The Afghanistan 2040 hero animates its illustrated canvas panorama without external assets. To layer in hosted footage, set `NEXT_PUBLIC_AFGI_HERO_VIDEO_URL` to an HTTPS MP4 or WebM URL; playback is muted and looping, and the canvas remains visible if the video cannot load. Observatory metrics are intentionally empty until an administrator enters values with an HTTPS source and observation date.

## Sovereign collaboration tools

The Digital Twin uses MapLibre GL JS from its public CDN, OpenFreeMap vector tiles, public AWS Terrain Tiles, and Esri World Imagery. No paid map key is required. These external services remain subject to their own availability, attribution, and usage terms; the displayed infrastructure lines and locations are conceptual and are not approved projects, surveys, or engineering designs. Investment estimates are left unassessed until sourced data is published.

The Engineering Copilot is an offline, deterministic planning-template generator, not a live generative-AI service. It requires no API key and does not fetch current regulations or project data. Standards are candidate references for qualified professionals to validate; budget splits and roadmaps are starting points, not feasibility studies.

Verified engineers can submit structured blueprints and peer reviews. Consortium proposals remain private to submitters and administrators until administrators publish a milestone as active or completed. Approved public contributors and blueprint authors receive unique credential verification pages with a LinkedIn sharing link; QR images are not generated. Matchmaking ranks approved public engineer profiles against exploratory prompts; it does not yet automatically match institutional partners. The Observatory simulator is user-calibrated arithmetic, not an economic forecast; source-attributed Observatory metrics remain empty until administrators publish verified sources.

The language dictionaries are maintained in `lib/translations.ts`, `lib/feature-translations.ts`, `lib/i18n.ts`, and `lib/new-language-translations.ts`. Add interface text to the dictionaries rather than hardcoding it in page components.

## Deployment

This application requires a Next.js-compatible host; static GitHub Pages hosting cannot run the App Router, server routes, or Supabase session handling. Deploy the project to a Next.js host, set the environment variables there, and point `afgiglobal.org` to that deployment. Free-tier quotas and custom-domain availability depend on the selected providers and their current plans.

## Validation

```sh
npm run typecheck
npm run build
```
