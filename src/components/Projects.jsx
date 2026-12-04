import Section from './Section'
import ProjectCard from './ProjectCard'
import { projects } from '../data/content'

export default function Projects() {
  return (
    <Section id="projects" index="03" title="Selected projects">
      <div className="space-y-6">
        {projects.map((p, i) => (
          <ProjectCard key={p.title} project={p} number={String(i + 1).padStart(2, '0')} delay={0} />
        ))}
      </div>
    </Section>
  )
}
