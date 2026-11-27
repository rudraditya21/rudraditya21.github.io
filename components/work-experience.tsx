const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function fmt(d: Date) {
  return `${MONTHS[d.getMonth()]} ${d.getFullYear()}`
}

function duration(start: Date, end: Date) {
  const total = (end.getFullYear() - start.getFullYear()) * 12 + end.getMonth() - start.getMonth()
  const years = Math.floor(total / 12)
  const months = total % 12
  if (years === 0) return `${months} mo${months !== 1 ? 's' : ''}`
  if (months === 0) return `${years} yr${years !== 1 ? 's' : ''}`
  return `${years} yr${years !== 1 ? 's' : ''} ${months} mo${months !== 1 ? 's' : ''}`
}

export type Job = {
  company: string
  role: string
  start: Date
  end: Date | null
  location: string
  description: string[]
  href?: string
}

const jobs: Job[] = [
  {
    company: 'CloudArmour',
    role: 'Kernel Developer (Contract)',
    start: new Date(2025, 6),
    end: new Date(2026, 6),
    location: 'Remote',
    href: 'https://cloudarmour.io/',
    description: [
      'Built a zero-copy Rust eBPF metrics ingestion pipeline using NATS JetStream and ClickHouse, processing 50K+ records/sec on 8 GB RAM.',
      'Developed eBPF-based Kubernetes runtime monitoring and CIS compliance tooling in Go, improving container visibility and runtime security.',
      'Built Go REST APIs for dynamic firewall configuration and rule management, and integrated Prometheus and Grafana for infrastructure observability.',
      'Automated ClickHouse and PostgreSQL backup workflows to support data persistence and recovery.',
      'Audited eBPF programs for integer overflows, memory leaks, and potential kernel data-leak vulnerabilities.',
    ],
  },
  {
    company: 'Udyansh',
    role: 'Software Engineer (Contract)',
    start: new Date(2024, 2),
    end: new Date(2025, 5),
    location: 'Remote',
    description: [
      'Built a high-performance Perl XS wrapper over the MongoDB C driver, replacing an end-of-life client library.',
      'Developed concurrent Go ingestion and ETL pipelines integrating Ticketmaster, AllSportsDB, and SeatGeek into PostgreSQL.',
      'Implemented source-specific data transformations, validation, and fault-tolerant synchronization across external providers.',
      'Maintained backend services, database integrations, and production data processing workflows with a focus on reliability and performance.',
    ],
  },
]

export function JobEntry({ job, eyebrow }: { job: Job; eyebrow?: string }) {
  const period = job.end
    ? `${fmt(job.start)} — ${fmt(job.end)} · ${duration(job.start, job.end)}`
    : `${fmt(job.start)} — Present`

  return (
    <article className="timeline-entry">
      <span className="timeline-dot" aria-hidden="true" />
      <p className="timeline-date">{eyebrow ?? period}</p>
      <div className="entry-title-row">
        <div>
          <h3>{job.company}</h3>
          <p className="entry-role">{job.role} · {job.location}</p>
        </div>
        {job.href && <a className="entry-link" href={job.href} target="_blank" rel="noreferrer">Website <span aria-hidden="true">↗</span></a>}
      </div>
      {eyebrow && <p className="entry-period">{period}</p>}
      <ul className="entry-points">
        {job.description.map((point) => <li key={point}>{point}</li>)}
      </ul>
    </article>
  )
}

export default function WorkExperience() {
  return (
    <section id="experience" className="content-section" aria-labelledby="experience-title">
      <div className="section-heading">
        <h2 id="experience-title">Work Experience</h2>
      </div>
      <div className="timeline">
        {jobs.map((job) => <JobEntry key={job.company} job={job} />)}
      </div>
    </section>
  )
}
