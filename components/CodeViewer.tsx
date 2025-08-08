"use client"
import React from 'react'
import Highlight, { defaultProps } from 'prism-react-renderer'
import theme from 'prism-react-renderer/themes/dracula'

export default function CodeViewer({ code, language }: { code: string; language: string }) {
  const preRef = React.useRef<HTMLPreElement | null>(null)
  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(code)
    } catch {}
  }
  return (
    <div className="relative">
      <button onClick={onCopy} className="absolute right-2 top-2 z-10 text-xs px-2 py-1 rounded-md border border-border">Copy</button>
      <Highlight {...defaultProps} code={code || ''} language={language as any} theme={theme}>
        {({ className, style, tokens, getLineProps, getTokenProps }) => (
          <pre ref={preRef} className={className + ' p-4 overflow-auto text-xs'} style={style}>
            {tokens.map((line, i) => (
              <div key={i} {...getLineProps({ line })}>
                {line.map((token, key) => (
                  <span key={key} {...getTokenProps({ token })} />
                ))}
              </div>
            ))}
          </pre>
        )}
      </Highlight>
    </div>
  )
}


