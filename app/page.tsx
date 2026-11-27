import OpenSource from '@/components/open-source'
import Projects from '@/components/projects'
import Publications from '@/components/publications'
import Socials from '@/components/socials'
import Tools from '@/components/tools'
import TopNav from '@/components/top-nav'
import WorkExperience from '@/components/work-experience'

const EMAIL = 'mr.rudradityathakur@gmail.com'

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <TopNav />

      <main id="main-content">
        <section id="about" className="hero" aria-labelledby="hero-title">
          <div className="hero-noise" aria-hidden="true" />
          <div className="page-shell hero-inner">
            <div className="hero-heading-row">
              <h1 id="hero-title">Rudraditya Thakur</h1>
              <Socials compact />
            </div>

          </div>
        </section>

        <div className="page-shell page-content">
          <WorkExperience />
          <OpenSource />
          <Projects />
          <Publications />
          <Tools />

          <section id="contact" className="contact-section" aria-labelledby="contact-title">
            <div className="section-heading">
              <h2 id="contact-title">Contact</h2>
            </div>
            <div className="contact-card">
              <div>
                <h3>Easy to reach.</h3>
                <p>{EMAIL}</p>
              </div>
              <a className="contact-link" href={`mailto:${EMAIL}`}>Get in touch <span aria-hidden="true">↗</span></a>
            </div>
            <div className="contact-socials"><Socials /></div>
          </section>
        </div>
      </main>
    </>
  )
}
