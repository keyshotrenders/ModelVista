import { getPostBySlug, getPostItems } from '@/lib/db'
import CodeViewer from '@/components/CodeViewer'
import IframePreview from '@/components/IframePreview'
import { notFound } from 'next/navigation'

export default async function PostPage({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug)
  if (!post) return notFound()
  const items = await getPostItems(post.id)

  const isComparison = post.type === 'comparison'

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold mb-1">{post.title}</h1>
        <p className="opacity-70 text-sm">{isComparison ? 'Comparison' : 'Single showcase'}</p>
      </div>

      {isComparison ? (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {items.map((item) => (
            <ItemPanel key={item.id} label={item.label} blobUrl={item.blob_url} />
          ))}
        </div>
      ) : (
        items[0] && <ItemPanel label={items[0].label} blobUrl={items[0].blob_url} />
      )}
    </div>
  )
}

function ItemPanel({ label, blobUrl }: { label: string; blobUrl: string }) {
  return (
    <div className="rounded-lg border border-border overflow-hidden bg-card">
      <div className="flex items-center justify-between px-4 py-2 border-b border-border">
        <span className="text-sm font-medium">{label}</span>
        <span className="text-xs opacity-70">Preview / Code</span>
      </div>
      <Tabs previewUrl={blobUrl} />
    </div>
  )
}

async function Tabs({ previewUrl }: { previewUrl: string }) {
  // Fetch source to display code text; if it fails, we still show the iframe
  let source = ''
  try {
    const res = await fetch(previewUrl, { cache: 'no-store' })
    source = await res.text()
  } catch {}

  return (
    <div className="">
      <div className="p-0">
        <div className="h-[460px]">
          <IframePreview src={previewUrl} />
        </div>
        <div className="border-t border-border">
          <CodeViewer code={source} language="html" />
        </div>
      </div>
    </div>
  )
}


