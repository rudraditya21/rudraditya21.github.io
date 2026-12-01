export default function SectionHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <div className="mb-[58px] flex items-center gap-[22px] max-sm:mb-[42px] max-sm:gap-4">
      <h2 id={id} className="shrink-0 text-sm font-normal leading-none text-muted">{children}</h2>
      <span className="h-px flex-1 bg-line" aria-hidden="true" />
    </div>
  )
}
