import { sql } from '@vercel/postgres'
import { slugify } from './utils'
import { randomUUID } from 'crypto'

export type Post = {
  id: string
  type: 'comparison' | 'single'
  title: string
  slug: string
  description: string | null
  published: boolean
  created_at: string
  updated_at: string
}

export type PostItem = {
  id: string
  post_id: string
  label: string
  blob_url: string
  size_bytes: number | null
  original_filename: string | null
  created_at: string
}

async function ensureTables() {
  await sql`CREATE TABLE IF NOT EXISTS posts (
    id text PRIMARY KEY,
    type text NOT NULL CHECK (type IN ('comparison','single')),
    title text NOT NULL,
    slug text UNIQUE NOT NULL,
    description text,
    published boolean NOT NULL DEFAULT true,
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now()
  )`;
  await sql`CREATE TABLE IF NOT EXISTS post_items (
    id text PRIMARY KEY,
    post_id text NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
    label text NOT NULL,
    blob_url text NOT NULL,
    size_bytes integer,
    original_filename text,
    created_at timestamptz NOT NULL DEFAULT now()
  )`;
}

export async function createSinglePost(params: { title: string; label: string; blobUrl: string; sizeBytes?: number; filename?: string }) {
  await ensureTables()
  const baseSlug = slugify(params.title)
  const slug = await uniqueSlug(baseSlug)
  const postId = randomUUID()
  const { rows } = await sql<Post>`INSERT INTO posts (id, type, title, slug) VALUES (${postId}, 'single', ${params.title}, ${slug}) RETURNING *`
  const post = rows[0]
  await sql`INSERT INTO post_items (id, post_id, label, blob_url, size_bytes, original_filename) VALUES (${randomUUID()}, ${post.id}, ${params.label}, ${params.blobUrl}, ${params.sizeBytes ?? null}, ${params.filename ?? null})`
  return post
}

export async function createComparisonPost(params: { title: string; items: Array<{ label: string; blobUrl: string; sizeBytes?: number; filename?: string }> }) {
  await ensureTables()
  const baseSlug = slugify(params.title)
  const slug = await uniqueSlug(baseSlug)
  const postId = randomUUID()
  const { rows } = await sql<Post>`INSERT INTO posts (id, type, title, slug) VALUES (${postId}, 'comparison', ${params.title}, ${slug}) RETURNING *`
  const post = rows[0]
  for (const it of params.items) {
    await sql`INSERT INTO post_items (id, post_id, label, blob_url, size_bytes, original_filename) VALUES (${randomUUID()}, ${post.id}, ${it.label}, ${it.blobUrl}, ${it.sizeBytes ?? null}, ${it.filename ?? null})`
  }
  return post
}

export async function listRecentPosts(limit = 8): Promise<Post[]> {
  await ensureTables()
  const { rows } = await sql<Post>`SELECT * FROM posts WHERE published = true ORDER BY created_at DESC LIMIT ${limit}`
  return rows
}

export async function getFeaturedComparison(): Promise<Post | null> {
  await ensureTables()
  const { rows } = await sql<Post>`SELECT * FROM posts WHERE type = 'comparison' AND published = true ORDER BY created_at DESC LIMIT 1`
  return rows[0] ?? null
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  await ensureTables()
  const { rows } = await sql<Post>`SELECT * FROM posts WHERE slug = ${slug} LIMIT 1`
  return rows[0] ?? null
}

export async function getPostItems(postId: string): Promise<PostItem[]> {
  await ensureTables()
  const { rows } = await sql<PostItem>`SELECT * FROM post_items WHERE post_id = ${postId} ORDER BY created_at ASC`
  return rows
}

export async function deletePost(id: string) {
  await ensureTables()
  await sql`DELETE FROM posts WHERE id = ${id}`
}

async function uniqueSlug(base: string): Promise<string> {
  let candidate = base
  let i = 1
  // Ensure uniqueness by appending -n if needed
  while (true) {
    const { rows } = await sql`SELECT 1 FROM posts WHERE slug = ${candidate} LIMIT 1`
    if (rows.length === 0) return candidate
    i++
    candidate = `${base}-${i}`
  }
}


