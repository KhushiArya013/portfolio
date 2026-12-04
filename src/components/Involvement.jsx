import Section from './Section'
import Reveal from './Reveal'
import { involvement } from '../data/content'

export default function Involvement() {
  return (
    <Section id="involvement" index="05" title="Beyond the code">
      <div className="grid gap-5 md:grid-cols-2">
        {involvement.map((c, i) => (
          <Reveal key={c.title} delay={i * 80}>
            <div className="h-full rounded-2xl border border-line bg-panel p-6 sm:p-8">
              <span className="font-mono text-xs text-mute">{c.meta}</span>
              <h3 className="mt-3 font-display text-3xl font-semibold">{c.title}</h3>
              <p className="mt-1 text-sage">{c.subtitle}</p>
              <p className="mt-4 text-mute">{c.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
