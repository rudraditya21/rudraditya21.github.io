import SectionHeading from '@/components/section-heading'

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

export function JobEntry({ job }: { job: Job }) {
  const period = job.end
    ? `${fmt(job.start)} — ${fmt(job.end)} · ${duration(job.start, job.end)}`
    : `${fmt(job.start)} — Present`

  return (
    <article className="relative pb-12 last:pb-0">
      <p className="m-0 text-xs text-faint">{period}</p>
      <div className="mt-4 flex items-start justify-between gap-6 max-sm:block">
        <div>
          <h3 className="m-0 text-[clamp(1.2rem,2.4vw,1.7rem)] leading-[1.2] tracking-[-.035em]">{job.company}</h3>
          <p className="mt-[7px] text-[13px] text-muted">{job.role} · {job.location}</p>
        </div>
        {job.href && <a className="inline-flex shrink-0 items-center gap-[5px] border-b border-line-bright pb-px text-xs text-[#cbc8c1] transition-colors hover:border-accent hover:text-accent max-sm:mt-3.5" href={job.href} target="_blank" rel="noreferrer">Website <span aria-hidden="true">↗</span></a>}
      </div>
      <ul className="mt-7 grid list-none gap-[11px] p-0 text-[13px] leading-[1.7] text-muted">
        {job.description.map((point) => <li className="relative pl-[18px] before:absolute before:left-0 before:text-faint before:content-['—']" key={point}>{point}</li>)}
      </ul>
    </article>
  )
}

export default function WorkExperience() {
  return (
    <section id="experience" className="pt-14 pb-24 max-sm:pb-[78px]" aria-labelledby="experience-title">
      <SectionHeading id="experience-title">Work Experience</SectionHeading>
      <div>
        {jobs.map((job) => <JobEntry key={job.company} job={job} />)}
      </div>
    </section>
  )
}
