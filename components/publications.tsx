import SectionHeading from '@/components/section-heading'

type Publication = {
  title: string
  conference: string
  abstract: string
  publisher: string
  year: number
  href?: string
}

const publication: Publication = {
  title: 'Enhancing Deep Learning Performance Through Parallel Processing: A Comprehensive Research Study',
  conference: '2023 6th International Conference on Recent Trends in Advance Computing (ICRTAC)',
  abstract: 'Explores the multifaceted dimensions of enhancing deep learning performance through parallel processing — covering theoretical underpinnings, parallelization strategies, hardware and software infrastructures, and application-specific impact.',
  publisher: 'IEEE',
  year: 2023,
  href: 'https://doi.org/10.1109/ICRTAC59277.2023.10480769',
}

function FeaturedPublication({ pub }: { pub: Publication }) {
  return (
    <article className="grid grid-cols-[110px_minmax(0,1fr)] gap-[34px] rounded-[18px] border border-line bg-surface p-[34px] max-sm:grid-cols-1 max-sm:gap-4 max-sm:p-6">
      <div className="text-xs text-accent">{pub.year}</div>
      <div>
        <h3 className="m-0 text-[clamp(1.1rem,2.1vw,1.5rem)] leading-[1.35] tracking-[-.025em]">{pub.title}</h3>
        <p className="mt-3 text-sm text-muted">{pub.conference} · {pub.publisher}</p>
        <p className="my-6 text-sm leading-[1.7] text-muted">{pub.abstract}</p>
        {pub.href && (
          <a
            href={pub.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center border-b border-line-bright pb-px text-sm text-[#cbc8c1] transition-colors hover:border-accent hover:text-accent active:text-foreground/70"
          >
            View paper
          </a>
        )}
      </div>
    </article>
  )
}

export default function Publications() {
  return (
    <section id="publications" className="py-24 max-sm:py-[78px]" aria-labelledby="publications-title">
      <SectionHeading id="publications-title">Publications</SectionHeading>

      <FeaturedPublication pub={publication} />
    </section>
  )
}
