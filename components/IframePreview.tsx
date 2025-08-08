export default function IframePreview({ src }: { src: string }) {
  return (
    <iframe
      src={src}
      className="w-full h-full bg-white"
      sandbox="allow-scripts allow-same-origin"
      referrerPolicy="no-referrer"
    />
  )
}


