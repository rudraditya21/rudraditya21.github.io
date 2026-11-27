import { ProjectCard, type Project } from '@/components/projects'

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
    <section id="open-source" className="content-section" aria-labelledby="open-source-title">
      <div className="section-heading">
        <h2 id="open-source-title">Open Source</h2>
      </div>
      <div className="project-grid">
        {contributions.map((project) => <ProjectCard key={project.name} project={project} />)}
      </div>
    </section>
  )
}
