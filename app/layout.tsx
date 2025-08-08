import '@/styles/globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'ModelVista',
  description: 'Showcase and compare AI model outputs with modern previews and code view.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-background text-foreground">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <header className="flex items-center justify-between py-4">
            <a href="/" className="font-semibold text-xl">ModelVista</a>
            <nav className="flex gap-4 text-sm">
              <a href="/" className="opacity-90 hover:opacity-100">Home</a>
              <a href="/admin" className="opacity-90 hover:opacity-100">Admin</a>
            </nav>
          </header>
          <main>{children}</main>
          <footer className="py-10 text-sm opacity-70">© {new Date().getFullYear()} ModelVista</footer>
        </div>
      </body>
    </html>
  )
}


