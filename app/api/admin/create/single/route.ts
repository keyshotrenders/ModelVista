import { NextResponse } from 'next/server'
import { createSinglePost } from '@/lib/db'
import { put } from '@vercel/blob'

export const runtime = 'edge'

export async function POST(req: Request) {
  try {
    const form = await req.formData()
    const title = String(form.get('title') || '')
    const label = String(form.get('label') || '')
    const file = form.get('file') as File | null
    if (!title || !label || !file) return NextResponse.json({ error: 'Missing fields' }, { status: 400 })
    if (!file.type.includes('html')) return NextResponse.json({ error: 'Invalid file type' }, { status: 400 })
    if (file.size > 5 * 1024 * 1024) return NextResponse.json({ error: 'File too large' }, { status: 400 })

    const arrayBuffer = await file.arrayBuffer()
    const blob = await put(`html/${Date.now()}-${file.name}`, new Uint8Array(arrayBuffer), {
      access: 'public',
      contentType: file.type || 'text/html',
    })

    const post = await createSinglePost({
      title,
      label,
      blobUrl: blob.url,
      sizeBytes: file.size,
      filename: file.name,
    })
    return NextResponse.redirect(new URL(`/post/${post.slug}`, req.url))
  } catch (e) {
    return NextResponse.json({ error: 'Failed to create' }, { status: 500 })
  }
}


