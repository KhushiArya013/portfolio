import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { profile } from '../data/content'
import Reveal from './Reveal'
import { GithubIcon } from './Icons'

export default function ProjectCard({ project, number, delay }) {
  const { title, subtitle, year, summary, points, stack, github, live } = project
  const hasLinks = github || live
  const mainLink = live || github || profile.reposUrl
  return (
    <Reveal delay={delay}>
      <article className="group relative grid gap-6 rounded-2xl border border-line bg-panel p-6 transition-colors hover:border-amber/50 sm:p-8 lg:grid-cols-[6rem_1fr] lg:gap-10">
        <div className="font-display text-6xl font-semibold leading-none text-line transition-colors group-hover:text-amber/70 lg:text-7xl">
          {number}
        </div>
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="font-display text-2xl font-semibold sm:text-3xl">
              <a
                href={mainLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 after:absolute after:inset-0 after:content-[''] hover:text-amber"
                aria-label={`Open ${title}`}
              >
                {title}
                <ArrowUpRight size={22} className="text-mute transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-amber" />
              </a>
            </h3>
            <span className="font-mono text-xs text-mute">{year}</span>
          </div>
          <p className="mt-1 text-sage">{subtitle}</p>
          <p className="mt-5 leading-relaxed text-mute">{summary}</p>
          <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-mute">
            {points.map((p) => (
              <li key={p} className="flex gap-3">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-amber" aria-hidden="true" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <ul className="mt-6 flex flex-wrap gap-2">
            {stack.map((t) => (
              <li key={t} className="rounded-md bg-panel-2 px-2.5 py-1 font-mono text-xs text-bone/80">
                {t}
              </li>
            ))}
          </ul>
          {hasLinks && (
            <div className="mt-6 flex flex-wrap gap-3 border-t border-line pt-5">
              {github && (
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative z-10 inline-flex items-center gap-2 text-sm text-bone transition-colors hover:text-amber"
                >
                  <GithubIcon size={16} /> Source code
                </a>
              )}
              {live && (
                <a
                  href={live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative z-10 inline-flex items-center gap-2 text-sm text-bone transition-colors hover:text-amber"
                >
                  <ExternalLink size={16} /> Live demo
                </a>
              )}
            </div>
          )}
        </div>
      </article>
    </Reveal>
  )
}
