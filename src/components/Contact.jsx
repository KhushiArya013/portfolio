import { ArrowUpRight, Mail } from 'lucide-react'
import Section from './Section'
import Reveal from './Reveal'
import { profile } from '../data/content'
import { GithubIcon, LinkedinIcon } from './Icons'

const row =
  'flex items-center justify-between rounded-xl border border-line bg-panel px-5 py-4 transition-colors hover:border-amber/60'

export default function Contact() {
  return (
    <Section id="contact" index="06" title="Let’s talk">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <Reveal>
          <p className="max-w-lg text-lg leading-relaxed text-mute">
            I’m open to internships and to working on interesting projects. If you’d like to chat about
            software, algorithms or a collaboration, email is the quickest way to reach me.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-6 inline-block break-all font-display text-2xl text-amber underline decoration-amber/30 underline-offset-8 transition-colors hover:decoration-amber sm:text-4xl"
          >
            {profile.email}
          </a>
        </Reveal>
        <Reveal delay={100} className="space-y-3">
          <a href={`mailto:${profile.email}`} className={row}>
            <span className="flex items-center gap-3"><Mail size={18} className="text-amber" /> Email</span>
            <ArrowUpRight size={18} className="text-mute" />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={row}>
            <span className="flex items-center gap-3"><LinkedinIcon className="text-amber" /> LinkedIn</span>
            <ArrowUpRight size={18} className="text-mute" />
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className={row}>
            <span className="flex items-center gap-3"><GithubIcon className="text-amber" /> GitHub</span>
            <ArrowUpRight size={18} className="text-mute" />
          </a>
        </Reveal>
      </div>
    </Section>
  )
}
