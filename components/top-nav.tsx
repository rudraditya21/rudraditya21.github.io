const links = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Open Source', href: '#open-source' },
  { label: 'Projects', href: '#projects' },
  { label: 'Research', href: '#publications' },
  { label: 'Stack', href: '#stack' },
  { label: 'Contact', href: '#contact' },
]

export default function TopNav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/35 bg-background/45 backdrop-blur-[20px] backdrop-saturate-[1.2]">
      <nav className="mx-auto flex min-h-[66px] w-[calc(100%-3rem)] max-w-[1120px] items-center gap-[30px] max-[860px]:min-h-[58px] max-[860px]:justify-between max-[860px]:gap-6 max-sm:w-[calc(100%-2rem)]" aria-label="Primary navigation">
        <a className="shrink-0 text-[13px] font-semibold tracking-[-.04em]" href="#about" aria-label="Rudraditya Thakur, back to top">RT<span className="text-accent">.</span></a>
        <div className="ml-auto flex items-center gap-[22px] max-[860px]:hidden">
          {links.map((link) => <a className="text-xs text-muted transition-colors hover:text-foreground" key={link.href} href={link.href}>{link.label}</a>)}
        </div>
        <a className="shrink-0 border-l border-line pl-[22px] text-xs text-foreground transition-colors hover:text-foreground/75 max-[860px]:ml-auto max-[860px]:border-0 max-[860px]:pl-0" href="mailto:mr.rudradityathakur@gmail.com">Email <span aria-hidden="true">↗</span></a>
      </nav>
    </header>
  )
}
