import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { nav, profile } from '../data/content'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const els = nav.map((n) => document.getElementById(n.id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const link = (n, mobile) => (
    <a
      key={n.id}
      href={`#${n.id}`}
      onClick={() => setOpen(false)}
      className={
        mobile
          ? 'block rounded-lg px-3 py-3 text-lg text-bone hover:bg-panel-2'
          : `text-sm transition-colors hover:text-bone ${active === n.id ? 'text-amber' : 'text-mute'}`
      }
    >
      {n.label}
    </a>
  )

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors ${
        scrolled || open ? 'border-b border-line bg-ink/90 backdrop-blur' : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="font-display text-xl font-semibold tracking-tight" aria-label="Back to top">
          {profile.name.split(' ')[0]}<span className="text-amber">.</span>
        </a>
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {nav.map((n) => link(n, false))}
          <a
            href={profile.resume}
            download
            className="rounded-full border border-amber/60 px-4 py-1.5 text-sm text-amber transition-colors hover:bg-amber hover:text-ink"
          >
            Resume
          </a>
        </nav>
        <button
          type="button"
          className="rounded-lg p-2 text-bone hover:bg-panel-2 md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <nav id="mobile-menu" className="border-t border-line px-5 pb-5 pt-3 md:hidden" aria-label="Mobile">
          {nav.map((n) => link(n, true))}
          <a
            href={profile.resume}
            download
            onClick={() => setOpen(false)}
            className="mt-3 block rounded-lg border border-amber/60 px-3 py-3 text-center text-amber"
          >
            Download resume
          </a>
        </nav>
      )}
    </header>
  )
}
