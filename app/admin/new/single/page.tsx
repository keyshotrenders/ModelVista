import { requireAdmin } from '@/lib/auth'
import NewSingleForm from '@/components/admin/NewSingleForm'

export default async function NewSinglePage() {
  await requireAdmin()
  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-semibold mb-6">New Single Showcase</h1>
      <NewSingleForm />
    </div>
  )
}


