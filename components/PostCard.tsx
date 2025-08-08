import Link from 'next/link'

export type PostSummary = {
  id: string
  type: 'comparison' | 'single'
  title: string
  slug: string
  created_at: string
}

export default function PostCard({ post }: { post: PostSummary }) {
  return (
    <Link href={`/post/${post.slug}`} className="block rounded-lg border border-border hover:border-primary/50 transition-colors">
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs px-2 py-1 rounded-md border border-border capitalize">{post.type}</span>
          <time className="text-xs opacity-70">{new Date(post.created_at).toLocaleDateString()}</time>
        </div>
        <h3 className="font-medium">{post.title}</h3>
      </div>
    </Link>
  )
}


