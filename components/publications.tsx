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
    <article className="publication-card">
      <div className="publication-year">{pub.year}</div>
      <div>
        <h3>{pub.title}</h3>
        <p className="publication-venue">{pub.conference} · {pub.publisher}</p>
        <p className="publication-abstract">{pub.abstract}</p>
        {pub.href && (
          <a
            href={pub.href}
            target="_blank"
            rel="noreferrer"
            className="publication-link"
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
    <article className="publication-index-row">
      <div>
        <h3>{pub.title}</h3>
        <p>{pub.conference} · {pub.publisher}</p>
      </div>
      <div>
        <span>{pub.year}</span>
        {pub.href && (
          <a href={pub.href} target="_blank" rel="noreferrer">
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
    <section id="publications" className="content-section" aria-labelledby="publications-title">
      <div className="section-heading">
        <h2 id="publications-title">Publications</h2>
      </div>

      {featured && <FeaturedPublication pub={featured} />}

      {index.length > 0 && (
        <div className="publication-index">
          <p>Research index</p>
          <div>
            {index.map((pub) => <PublicationIndexRow key={pub.title} pub={pub} />)}
          </div>
        </div>
      )}
    </section>
  )
}
