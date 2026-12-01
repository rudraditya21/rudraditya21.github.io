import SectionHeading from '@/components/section-heading'

type Publication = {
  title: string
  conference: string
  abstract: string
  publisher: string
  year: number
  href?: string
}

function ArrowUpRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  )
}

const publications: Publication[] = [
  {
    title: 'Enhancing Deep Learning Performance Through Parallel Processing: A Comprehensive Research Study',
    conference: '2023 6th International Conference on Recent Trends in Advance Computing (ICRTAC)',
    abstract: 'Explores the multifaceted dimensions of enhancing deep learning performance through parallel processing — covering theoretical underpinnings, parallelization strategies, hardware and software infrastructures, and application-specific impact.',
    publisher: 'IEEE',
    year: 2023,
    href: 'https://doi.org/10.1109/ICRTAC59277.2023.10480769',
  },
]

function FeaturedPublication({ pub }: { pub: Publication }) {
  return (
    <article className="grid grid-cols-[110px_minmax(0,1fr)] gap-[34px] rounded-[18px] border border-line bg-surface p-[34px] max-sm:grid-cols-1 max-sm:gap-4 max-sm:p-6">
      <div className="text-xs text-accent">{pub.year}</div>
      <div>
        <h3 className="m-0 text-[clamp(1.1rem,2.1vw,1.5rem)] leading-[1.35] tracking-[-.025em]">{pub.title}</h3>
        <p className="mt-3 text-xs text-muted">{pub.conference} · {pub.publisher}</p>
        <p className="my-6 text-xs leading-[1.7] text-muted">{pub.abstract}</p>
        {pub.href && (
          <a
            href={pub.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-[5px] border-b border-line-bright pb-px text-xs text-[#cbc8c1] transition-colors hover:border-accent hover:text-accent"
          >
            View paper<ArrowUpRight />
          </a>
        )}
      </div>
    </article>
  )
}

function PublicationIndexRow({ pub }: { pub: Publication }) {
  return (
    <article className="flex justify-between gap-[30px] border-b border-line py-[22px]">
      <div>
        <h3 className="m-0 leading-[1.35] tracking-[-.025em]">{pub.title}</h3>
        <p className="text-xs text-muted">{pub.conference} · {pub.publisher}</p>
      </div>
      <div className="flex shrink-0 gap-[18px] text-xs">
        <span className="text-muted">{pub.year}</span>
        {pub.href && (
          <a className="inline-flex items-center gap-1" href={pub.href} target="_blank" rel="noreferrer">
            Paper<ArrowUpRight />
          </a>
        )}
      </div>
    </article>
  )
}

export default function Publications() {
  const [featured, ...index] = publications

  return (
    <section id="publications" className="py-24 max-sm:py-[78px]" aria-labelledby="publications-title">
      <SectionHeading id="publications-title">Publications</SectionHeading>

      {featured && <FeaturedPublication pub={featured} />}

      {index.length > 0 && (
        <div className="mt-12">
          <p className="text-[11px] uppercase tracking-[.12em] text-faint">Research index</p>
          <div>
            {index.map((pub) => <PublicationIndexRow key={pub.title} pub={pub} />)}
          </div>
        </div>
      )}
    </section>
  )
}
