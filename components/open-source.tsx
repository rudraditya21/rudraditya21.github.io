import { ProjectCard, type Project } from '@/components/projects'
import SectionHeading from '@/components/section-heading'

const contributions: Project[] = [
  {
    name: 'Impulse Proxy',
    description: 'Rust edge proxy supporting HTTP/1.1, HTTP/2, HTTP/3, and QUIC.',
    stack: ['Rust', 'HTTP/3', 'QUIC'],
    github: 'https://github.com/Supernova-Labs-Org/impulse',
  },
  {
    name: 'Parallax',
    description: 'Open Source Experiment Tracking Platform.',
    stack: [],
  },
]

export default function OpenSource() {
  return (
    <section id="open-source" className="py-24 max-sm:py-[78px]" aria-labelledby="open-source-title">
      <SectionHeading id="open-source-title">Open Source</SectionHeading>
      <div className="grid grid-cols-2 gap-x-[26px] gap-y-1.5 max-sm:grid-cols-1">
        {contributions.map((project) => <ProjectCard key={project.name} project={project} />)}
      </div>
    </section>
  )
}
