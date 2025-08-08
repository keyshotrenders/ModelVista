import { listRecentPosts, getFeaturedComparison } from '@/lib/db'
import PostCard from '@/components/PostCard'

export default async function HomePage() {
  const [featured, recent] = await Promise.all([
    getFeaturedComparison(),
    listRecentPosts(8),
  ])

  return (
    <div className="space-y-10">
      <section className="rounded-lg bg-gradient-to-br from-indigo-500/20 to-fuchsia-500/10 border border-border p-8">
        <h1 className="text-3xl font-semibold mb-2">Showcase AI Model Outputs</h1>
        <p className="opacity-80 mb-6">Compare different AI models side-by-side, preview their outputs, and inspect the code.</p>
        <div className="flex gap-3 text-sm">
          <a href="#recent" className="px-4 py-2 rounded-md bg-primary text-primary-foreground">Browse Recent</a>
          <a href="/admin" className="px-4 py-2 rounded-md border border-border">Admin</a>
        </div>
      </section>

      {featured && (
        <section>
          <h2 className="text-xl font-semibold mb-4">Featured Comparison</h2>
          <PostCard post={featured} />
        </section>
      )}

      <section id="recent">
        <h2 className="text-xl font-semibold mb-4">Recent Posts</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {recent.map((p) => (
            <PostCard key={p.id} post={p} />
          ))}
        </div>
      </section>
    </div>
  )
}


