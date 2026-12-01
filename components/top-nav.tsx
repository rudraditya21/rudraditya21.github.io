const links = [
  { label: 'Experience', href: '#experience' },
  { label: 'Open Source', href: '#open-source' },
  { label: 'Projects', href: '#projects' },
  { label: 'Research', href: '#publications' },
  { label: 'Stack', href: '#stack' },
  { label: 'Contact', href: '#contact' },
]

export default function TopNav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/35 bg-background/85 pt-[env(safe-area-inset-top)] backdrop-blur-[20px] backdrop-saturate-[1.2] supports-[backdrop-filter:blur(1px)]:bg-background/45">
      <nav className="mx-auto flex min-h-[66px] w-[calc(100%-3rem)] max-w-[1120px] items-center gap-[30px] max-[860px]:min-h-[58px] max-[860px]:justify-between max-[860px]:gap-6 max-sm:w-[calc(100%-2rem)]" aria-label="Primary navigation">
        <a className="shrink-0 text-[13px] font-semibold tracking-[-.04em]" href="#about" aria-label="Rudraditya Thakur, back to top">RT<span className="text-accent">.</span></a>
        <div className="ml-auto flex items-center gap-[22px] max-[860px]:hidden">
          {links.map((link) => <a className="text-sm text-muted transition-colors duration-150 hover:text-foreground active:text-foreground/70" key={link.href} href={link.href}>{link.label}</a>)}
        </div>
        <details className="group relative ml-auto hidden max-[860px]:block">
          <summary className="cursor-pointer list-none select-none rounded-lg border border-line bg-surface px-3.5 py-2 text-sm text-foreground transition-[transform,background-color] duration-150 hover:bg-surface-raised active:scale-[.97]">Menu</summary>
          <div className="absolute top-[calc(100%+10px)] right-0 grid min-w-44 gap-1 rounded-xl border border-line bg-background/95 p-2 shadow-2xl backdrop-blur-xl">
            {links.map((link) => <a className="rounded-lg px-3 py-2.5 text-sm text-muted transition-colors hover:bg-surface hover:text-foreground active:bg-surface-raised" key={link.href} href={link.href}>{link.label}</a>)}
          </div>
        </details>
      </nav>
    </header>
  )
}
