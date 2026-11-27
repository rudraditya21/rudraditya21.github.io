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
    <header className="site-header">
      <nav className="page-shell site-nav" aria-label="Primary navigation">
        <a className="site-mark" href="#about" aria-label="Rudraditya Thakur, back to top">RT<span>.</span></a>
        <div className="nav-links">
          {links.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
        </div>
        <a className="nav-contact" href="mailto:mr.rudradityathakur@gmail.com">Email <span aria-hidden="true">↗</span></a>
      </nav>
    </header>
  )
}
