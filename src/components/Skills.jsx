import Section from './Section'
import Reveal from './Reveal'
import { skills } from '../data/content'

export default function Skills() {
  return (
    <Section id="skills" index="02" title="Technical skills">
      <div className="grid gap-5 md:grid-cols-2">
        {skills.map((group, i) => (
          <Reveal key={group.title} delay={i * 70} className={i === 0 ? 'md:col-span-2' : ''}>
            <div className="h-full rounded-2xl border border-line bg-panel p-6">
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-sage">{group.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-line bg-panel-2 px-3.5 py-1.5 text-sm transition-colors hover:border-amber/60"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
