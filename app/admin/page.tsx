import { requireAdmin } from '@/lib/auth'
import { listRecentPosts } from '@/lib/db'

export default async function AdminPage() {
  await requireAdmin()
  const posts = await listRecentPosts(20)
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
        <div className="flex gap-2">
          <a href="/admin/new/comparison" className="px-3 py-2 rounded-md bg-primary text-white text-sm">New Comparison</a>
          <a href="/admin/new/single" className="px-3 py-2 rounded-md border border-border text-sm">New Single</a>
        </div>
      </div>
      <div className="rounded-lg border border-border">
        <table className="w-full text-sm">
          <thead className="text-left opacity-80">
            <tr>
              <th className="py-3 px-3">Title</th>
              <th className="py-3 px-3">Type</th>
              <th className="py-3 px-3">Created</th>
              <th className="py-3 px-3"></th>
            </tr>
          </thead>
          <tbody>
            {posts.map(p => (
              <tr key={p.id} className="border-t border-border">
                <td className="py-3 px-3"><a href={`/post/${p.slug}`} className="hover:underline">{p.title}</a></td>
                <td className="py-3 px-3">{p.type}</td>
                <td className="py-3 px-3">{new Date(p.created_at).toLocaleString()}</td>
                <td className="py-3 px-3 text-right">
                  <form action={`/api/admin/delete?id=${p.id}`} method="post">
                    <button className="px-3 py-1.5 rounded-md border border-border">Delete</button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}


