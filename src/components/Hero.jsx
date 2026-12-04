import { ArrowDown, Download, Mail } from 'lucide-react'
import { profile, stats } from '../data/content'
import { GithubIcon, LinkedinIcon } from './Icons'

const iconBtn =
  'inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-mute transition-colors hover:border-amber hover:text-amber'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'linear-gradient(var(--color-line) 1px, transparent 1px), linear-gradient(90deg, var(--color-line) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 70% 60% at 30% 40%, #000 20%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 30% 40%, #000 20%, transparent 75%)',
        }}
      />
      <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-center px-5 pb-16 pt-28 sm:px-8">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-sage">
          B.Tech IT · IIIT Lucknow · Class of 2028
        </p>
        <h1 className="mt-6 font-display text-[clamp(3rem,10vw,7.5rem)] font-semibold leading-[0.95] tracking-tight">
          Khushi
          <br />
          <span className="italic text-amber">Arya</span>
        </h1>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-mute sm:text-xl">
          I’m a third-year engineering student who likes solving algorithmic problems and turning them into
          full-stack products, from real-time apps to AI-assisted tools.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-full bg-amber px-6 py-3 text-sm font-medium text-ink transition-opacity hover:opacity-90"
          >
            View projects <ArrowDown size={16} />
          </a>
          <a
            href={profile.resume}
            download
            className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm transition-colors hover:border-amber hover:text-amber"
          >
            <Download size={16} /> Resume
          </a>
          <span className="mx-1 hidden h-6 w-px bg-line sm:block" />
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className={iconBtn} aria-label="GitHub">
            <GithubIcon />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={iconBtn} aria-label="LinkedIn">
            <LinkedinIcon />
          </a>
          <a href={`mailto:${profile.email}`} className={iconBtn} aria-label="Email">
            <Mail size={18} />
          </a>
        </div>

        <dl className="mt-16 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-ink p-5">
              <dt className="order-2 mt-1 text-xs text-mute">{s.label}</dt>
              <dd className="font-display text-3xl font-semibold text-bone">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
