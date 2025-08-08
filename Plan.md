## ModelVista – Plan

### Goal
Build a modern, free-to-host on Vercel web app to showcase AI model outputs. Supports two content types: (a) Comparisons (multiple model outputs uploaded as HTML in one post) and (b) Single showcase (one model output). Public users can preview outputs and view source code. An admin-only panel allows creating and managing posts.

### Product Overview
- **Public site**: Sleek home with hero, latest comparison featured, and a recent posts section. Post detail pages offer HTML preview (in sandboxed iframe) and code view.
- **Admin**: Username/password login. Create new Comparison (N HTML files, each labeled with model name) or Single (one HTML file). Simple list with edit/delete.

### Core User Stories
- **As a visitor**, I can view the most recent comparison on the homepage and browse recent posts.
- **As a visitor**, I can open a comparison and see each model’s output side-by-side, switch to view code, and toggle layouts on mobile.
- **As a visitor**, I can open a single showcase and preview or view its HTML code.
- **As an admin**, I can sign in with username/password.
- **As an admin**, I can create a comparison with a title and upload 2–6 HTML files, each labeled by model name.
- **As an admin**, I can create a single showcase with a title and one HTML file.
- **As an admin**, I can see a list of posts and delete or update them.

### Naming
- **App name**: ModelVista

### Tech Stack (Vercel-friendly, free tier)
- **Framework**: Next.js 14 (App Router, TypeScript, RSC)
- **Styling/UI**: Tailwind CSS + shadcn/ui (Radix-based components) + dark mode
- **Auth**: NextAuth (Auth.js) Credentials Provider with JWT session; single admin via env vars
- **Database**: Vercel Postgres (Neon) + Drizzle ORM & drizzle-kit for schema/migrations
- **File Storage**: Vercel Blob for uploaded HTML files
- **Validation**: Zod
- **Code View**: prism-react-renderer (lightweight, SSR-safe)

### Data Model
Use a minimal relational schema with one post table and a generic items table.

- `posts`
  - `id` (uuid, pk)
  - `type` (enum: `comparison` | `single`)
  - `title` (text, required)
  - `slug` (text, unique)
  - `description` (text, nullable)
  - `published` (boolean, default true)
  - `created_at` (timestamp)
  - `updated_at` (timestamp)

- `post_items`
  - `id` (uuid, pk)
  - `post_id` (uuid, fk → posts.id, on delete cascade)
  - `label` (text, e.g., model name like "gpt-4o", "claude-3.5", required)
  - `blob_url` (text, required; Vercel Blob URL)
  - `size_bytes` (int, optional)
  - `original_filename` (text, optional)
  - `created_at` (timestamp)

Notes:
- A `single` post will have exactly 1 `post_items` record.
- A `comparison` post will have 2–6 `post_items` records (configurable cap).

### Routing & Pages
- `/` Home
  - Hero (app purpose + CTA to explore)
  - Featured: most recent `comparison`
  - "Recent posts" grid (both `comparison` and `single`), newest first
- `/post/[slug]` Post detail (handles both types)
  - If `comparison`: responsive grid (2–3 columns on desktop, carousel/stack on mobile). Each item has Preview (iframe) and View Code (prism) tabs.
  - If `single`: one panel with the same Preview/Code tabs.
- `/login` Admin login form
- `/admin` Dashboard (protected)
  - Post list (title, type, created, actions)
  - Buttons: New Comparison, New Single
- `/admin/new/comparison` Form with dynamic item rows: label + .html file input (2–6 rows)
- `/admin/new/single` Form: title + one label + one .html file input

### API & Server Actions
- Prefer Next.js Server Actions (App Router) for create/update/delete operations.
- Vercel Blob upload called from server action to avoid exposing tokens.
- Route handlers for any fetch-based endpoints if needed (e.g., revalidation, health).

### Authentication & Authorization
- NextAuth Credentials Provider using env vars (`ADMIN_USERNAME`, `ADMIN_PASSWORD`) as the sole admin.
- JWT sessions stored in cookies; no DB table required for users.
- Protect `/admin` and child routes via middleware; redirect to `/login` if unauthenticated.

### Security & Privacy
- Iframe the uploaded HTML in a sandbox to limit capabilities (e.g., `sandbox="allow-scripts allow-same-origin"`), and load via Blob URL.
- Enforce file type and size limits on upload server-side (only `text/html`, max e.g. 2–5 MB per file).
- Sanitize post titles/labels with Zod; generate unique slugs.
- Hide admin endpoints in UI when not authenticated; also enforce server-side checks.

### UI/UX Details
- **Home**: Clean hero, clear CTAs, featured comparison with quick preview, and recent posts grid with badges for `Comparison`/`Single`.
- **Post detail**: Tabbed interface per item for Preview/Code. Copy-to-clipboard for code. Sticky controls on desktop.
- **Admin**: Card-based form sections. Inline validation. Progress indicators while uploading. Simple table or list for post management.
- **Branding**: "ModelVista" logotype, modern minimalist aesthetic, dark mode default.

### Environment Variables
- `ADMIN_USERNAME` (e.g., `admin`)
- `ADMIN_PASSWORD` (strong password; consider hashing later)
- `NEXTAUTH_SECRET` (random 32+ chars)
- `POSTGRES_URL` (from Vercel Postgres)
- `BLOB_READ_WRITE_TOKEN` (from Vercel Blob)

Optional (local dev convenience):
- `POSTGRES_PRISMA_URL` / `POSTGRES_URL_NON_POOLING` (depending on platform tooling; Drizzle typically uses `POSTGRES_URL`)

### Directory Structure (to scaffold)
```
/app
  /(public)
    /post/[slug]/page.tsx
    page.tsx
    layout.tsx
  /(auth)
    /login/page.tsx
  /(admin)
    /admin/page.tsx
    /admin/new/comparison/page.tsx
    /admin/new/single/page.tsx
  /api/auth/[...nextauth]/route.ts
  /api/revalidate/route.ts (optional)
/components
  CodeViewer.tsx
  IframePreview.tsx
  PostCard.tsx
  Admin/FormRow.tsx
/lib
  auth.ts
  db.ts
  drizzle/
    schema.ts
    migrations/*
  blob.ts
  utils.ts
/styles
  globals.css
/middleware.ts
drizzle.config.ts
tailwind.config.ts
postcss.config.js
tsconfig.json
package.json
README.md
```

### Implementation Phases
1) Scaffold Next.js app, Tailwind, shadcn/ui, basic layout, dark theme.
2) Add NextAuth credentials auth, middleware protection, `/login` and `/admin` shell.
3) Set up Drizzle + Vercel Postgres schema/migrations for `posts` and `post_items`.
4) Integrate Vercel Blob with server actions; implement upload limits and validation.
5) Admin forms: create `single` and `comparison` posts; write metadata to DB; upload HTML to Blob.
6) Public pages: home (featured comparison + recent), post detail with Preview/Code tabs.
7) Polish UI (responsive, states, empty/loading), add delete/update, and finalize.

### Deployment (Vercel)
1) Create project on Vercel; link repository.
2) Add integrations: Vercel Postgres and Vercel Blob.
3) Set env vars: `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `NEXTAUTH_SECRET`, `POSTGRES_URL`, `BLOB_READ_WRITE_TOKEN`.
4) Run migrations (automated in build or via `vercel exec` running `drizzle-kit migrate`).
5) Deploy; verify `/login`, `/admin`, uploads, and public pages.

### Acceptance Criteria
- Admin can log in with username/password and access `/admin`.
- Admin can create a `single` post (title + HTML) and see it live with Preview/Code.
- Admin can create a `comparison` post with 2–6 labeled HTML files; public detail shows all items with Preview/Code.
- Home shows the most recent `comparison` prominently and a recent posts grid.
- All features work on Vercel free tier without server/stateful dependencies beyond Vercel Postgres and Blob.

### Future Enhancements (Optional)
- Multiple admins with DB-backed user table and hashed passwords.
- Tags/filters, search, and pagination.
- Versioning per post, draft/publish, and view analytics.
- Safer code rendering via HTML-to-text fallback for code view when needed.


