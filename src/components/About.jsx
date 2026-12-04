import { GraduationCap } from 'lucide-react'
import Section from './Section'
import Reveal from './Reveal'
import { profile } from '../data/content'

export default function About() {
  return (
    <Section id="about" index="01" title="A bit about me">
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <Reveal className="space-y-5 text-lg leading-relaxed text-mute">
          <p>
            Hi, I’m Khushi. I’m a third-year B.Tech student in Information Technology at IIIT Lucknow, graduating in
            2028. My foundation is data structures, algorithms and object-oriented design, which I’ve sharpened by
            solving 600+ problems on LeetCode and competing in rated contests on Codeforces and CodeChef.
          </p>
          <p>
            On the development side I work across the stack with React.js, Node.js, Express and FastAPI, and I’ve
            built projects involving real-time WebSockets, OAuth and JWT authentication, LLM APIs and Solidity smart
            contracts.
          </p>
          <p>
            I contributed to open source through GirlScript Summer of Code 2024, and I enjoy hackathons because they
            push me to learn quickly and work with a team.
          </p>
        </Reveal>

        <Reveal delay={120}>
          <div className="rounded-2xl border border-line bg-panel p-6 sm:p-8">
            <GraduationCap className="text-amber" size={28} />
            <p className="mt-5 font-mono text-xs uppercase tracking-[0.18em] text-mute">Education</p>
            <h3 className="mt-2 font-display text-2xl font-semibold leading-snug">{profile.college}</h3>
            <p className="mt-2 text-mute">{profile.degree}</p>
            <div className="mt-6 flex items-center justify-between border-t border-line pt-5 text-sm">
              <span className="text-mute">{profile.period}</span>
              <span className="rounded-full bg-panel-2 px-3 py-1 font-mono text-sage">CGPA {profile.cgpa}</span>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
