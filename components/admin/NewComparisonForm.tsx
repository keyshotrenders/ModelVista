"use client"
import { useState } from 'react'

type Row = { id: number; label: string }

export default function NewComparisonForm() {
  const [rows, setRows] = useState<Row[]>([
    { id: 1, label: '' },
    { id: 2, label: '' },
  ])
  const [submitting, setSubmitting] = useState(false)

  const addRow = () => {
    if (rows.length >= 6) return
    setRows(r => [...r, { id: Date.now(), label: '' }])
  }
  const removeRow = (id: number) => {
    if (rows.length <= 2) return
    setRows(r => r.filter(x => x.id !== id))
  }

  return (
    <form action="/api/admin/create/comparison" method="post" encType="multipart/form-data" onSubmit={() => setSubmitting(true)} className="space-y-6">
      <div>
        <label className="block text-sm mb-1">Title</label>
        <input name="title" required className="w-full px-3 py-2 rounded-md bg-transparent border border-border" />
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-medium">Model Outputs</h2>
          <button type="button" onClick={addRow} className="text-sm px-3 py-1.5 rounded-md border border-border" disabled={rows.length>=6}>Add</button>
        </div>
        {rows.map((row, idx) => (
          <div key={row.id} className="grid md:grid-cols-2 gap-3 items-end">
            <div>
              <label className="block text-sm mb-1">Model Label</label>
              <input name="label" required className="w-full px-3 py-2 rounded-md bg-transparent border border-border" />
            </div>
            <div>
              <label className="block text-sm mb-1">HTML File</label>
              <input type="file" name="file" accept="text/html,.html" required className="block w-full" />
            </div>
            <div className="md:col-span-2 flex justify-end">
              <button type="button" className="text-xs px-2 py-1 rounded-md border border-border" onClick={() => removeRow(row.id)} disabled={rows.length<=2}>Remove</button>
            </div>
          </div>
        ))}
        <p className="text-xs opacity-70">Upload 2–6 HTML files, each with a model label.</p>
      </div>

      <button disabled={submitting} className="px-4 py-2 rounded-md bg-primary text-white">{submitting ? 'Uploading…' : 'Create Comparison'}</button>
    </form>
  )
}


