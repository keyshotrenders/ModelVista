"use client"
import { useState } from 'react'

export default function NewSingleForm() {
  const [submitting, setSubmitting] = useState(false)

  return (
    <form action="/api/admin/create/single" method="post" encType="multipart/form-data" onSubmit={() => setSubmitting(true)} className="space-y-4">
      <div>
        <label className="block text-sm mb-1">Title</label>
        <input name="title" required className="w-full px-3 py-2 rounded-md bg-transparent border border-border" />
      </div>
      <div>
        <label className="block text-sm mb-1">Model Label</label>
        <input name="label" required className="w-full px-3 py-2 rounded-md bg-transparent border border-border" />
      </div>
      <div>
        <label className="block text-sm mb-1">HTML File</label>
        <input type="file" name="file" accept="text/html,.html" required className="block w-full" />
        <p className="text-xs opacity-70 mt-1">Only .html, up to 5 MB.</p>
      </div>
      <button disabled={submitting} className="px-4 py-2 rounded-md bg-primary text-white">{submitting ? 'Uploading…' : 'Create'}</button>
    </form>
  )
}


