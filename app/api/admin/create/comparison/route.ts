import { NextResponse } from 'next/server'
import { createComparisonPost } from '@/lib/db'
import { put } from '@vercel/blob'

export const runtime = 'edge'

export async function POST(req: Request) {
  try {
    const form = await req.formData()
    const title = String(form.get('title') || '')
    const labels = form.getAll('label').map(v => String(v))
    const files = form.getAll('file') as File[]
    if (!title || labels.length === 0 || files.length === 0) return NextResponse.json({ error: 'Missing fields' }, { status: 400 })
    if (labels.length !== files.length) return NextResponse.json({ error: 'Mismatch in labels/files' }, { status: 400 })
    if (files.length < 2 || files.length > 6) return NextResponse.json({ error: 'Provide 2–6 files' }, { status: 400 })

    const items: Array<{ label: string; blobUrl: string; sizeBytes?: number; filename?: string }> = []
    for (let i = 0; i < files.length; i++) {
      const f = files[i]
      const label = labels[i]
      if (!f.type.includes('html')) return NextResponse.json({ error: `Invalid file type at #${i+1}` }, { status: 400 })
      if (f.size > 5 * 1024 * 1024) return NextResponse.json({ error: `File too large at #${i+1}` }, { status: 400 })
      const arrayBuffer = await f.arrayBuffer()
      const blob = await put(`html/${Date.now()}-${i}-${f.name}`, new Uint8Array(arrayBuffer), {
        access: 'public',
        contentType: f.type || 'text/html',
      })
      items.push({ label, blobUrl: blob.url, sizeBytes: f.size, filename: f.name })
    }

    const post = await createComparisonPost({ title, items })
    return NextResponse.redirect(new URL(`/post/${post.slug}`, req.url))
  } catch (e) {
    return NextResponse.json({ error: 'Failed to create' }, { status: 500 })
  }
}


