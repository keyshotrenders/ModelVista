import { NextResponse } from 'next/server'
import { deletePost } from '@/lib/db'

export const runtime = 'edge'

export async function POST(req: Request) {
  const { searchParams } = new URL(req.url)
  const id = searchParams.get('id')
  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 })
  try {
    await deletePost(id)
    return NextResponse.redirect(new URL('/admin', req.url))
  } catch (e) {
    return NextResponse.json({ error: 'Failed to delete' }, { status: 500 })
  }
}


