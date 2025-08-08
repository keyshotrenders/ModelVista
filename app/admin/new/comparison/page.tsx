import { requireAdmin } from '@/lib/auth'
import NewComparisonForm from '@/components/admin/NewComparisonForm'

export default async function NewComparisonPage() {
  await requireAdmin()
  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-semibold mb-6">New Comparison</h1>
      <NewComparisonForm />
    </div>
  )
}


