import { Trophy } from 'lucide-react'
import Section from './Section'
import Reveal from './Reveal'
import { achievements, cpStats } from '../data/content'

export default function Achievements() {
  return (
    <Section id="achievements" index="04" title="Achievements">
      <Reveal>
        <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-sage">Competitive programming</h3>
      </Reveal>
      <div className="mt-5 grid gap-5 md:grid-cols-3">
        {cpStats.map((c, i) => (
          <Reveal key={c.platform} delay={i * 80}>
            <div className="h-full rounded-2xl border border-line bg-panel p-6">
              <p className="text-sm text-mute">{c.platform}</p>
              <p className="mt-2 font-display text-5xl font-semibold text-amber">{c.main}</p>
              <p className="mt-3 text-sm leading-relaxed text-mute">{c.note}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <h3 className="mt-14 font-mono text-xs uppercase tracking-[0.18em] text-sage">Hackathons, fellowship and open source</h3>
      </Reveal>
      <div className="mt-5 grid gap-5 md:grid-cols-2">
        {achievements.map((a, i) => (
          <Reveal key={a.title} delay={(i % 2) * 80}>
            <div className="h-full rounded-2xl border border-line bg-panel p-6">
              <div className="flex items-start justify-between gap-4">
                <Trophy className="shrink-0 text-amber" size={22} />
                <span className="font-mono text-xs text-mute">{a.meta}</span>
              </div>
              <h4 className="mt-4 font-display text-xl font-semibold">{a.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-mute">{a.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
