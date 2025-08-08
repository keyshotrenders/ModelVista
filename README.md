# ModelVista

Showcase and compare AI model HTML outputs. Admin can upload a single showcase or a comparison of multiple model outputs. Public users can preview and view the source code.

## Stack
- Next.js 14 (App Router, TypeScript)
- Tailwind CSS
- NextAuth (credentials) with JWT
- Vercel Postgres via `@vercel/postgres`
- Vercel Blob for file storage
- Zod for validation (light usage)

## One-time Setup (Vercel)
1. Create a new Vercel project and connect this repository.
2. Add integrations: Vercel Postgres and Vercel Blob.
3. Set Environment Variables:
   - `ADMIN_USERNAME`: your username
   - `ADMIN_PASSWORD`: your strong password
   - `NEXTAUTH_SECRET`: a 32+ char random string
   - `POSTGRES_URL`: from Vercel Postgres (pooled URL)
   - `BLOB_READ_WRITE_TOKEN`: from Vercel Blob
4. Deploy. Tables are created automatically at runtime.

## Usage
- Visit `/login` to sign in as admin, then go to `/admin`.
- Create a Single showcase or a Comparison (2–6 HTML files). After upload, you'll be redirected to the public post.
- Home page shows the latest comparison and a recent posts grid.

## Notes
- HTML is sandboxed in iframes (`allow-scripts allow-same-origin`).
- Upload limit is 5 MB per file. Only `text/html` is accepted.
- Deleting a post removes DB entries (blob files are not deleted to keep the app simple).

## Development
- `npm run dev` to start locally.
- Push to GitHub to deploy on Vercel.


