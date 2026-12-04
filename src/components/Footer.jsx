import { ArrowUp } from 'lucide-react'
import { profile } from '../data/content'

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-mute sm:flex-row sm:px-8">
        <p>© {new Date().getFullYear()} {profile.name}. Built with React, Vite and Tailwind CSS.</p>
        <a href="#top" className="inline-flex items-center gap-2 transition-colors hover:text-amber">
          Back to top <ArrowUp size={14} />
        </a>
      </div>
    </footer>
  )
}
