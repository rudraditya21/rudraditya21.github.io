import OpenSource from '@/components/open-source'
import Projects from '@/components/projects'
import Publications from '@/components/publications'
import SectionHeading from '@/components/section-heading'
import Socials from '@/components/socials'
import Tools from '@/components/tools'
import TopNav from '@/components/top-nav'
import WorkExperience from '@/components/work-experience'

const EMAIL = 'mr.rudradityathakur@gmail.com'

export default function Home() {
  return (
    <>
      <a className="fixed top-3 left-3 z-[100] -translate-y-[150%] rounded-md bg-foreground px-3.5 py-2 font-semibold text-background focus:translate-y-0" href="#main-content">Skip to content</a>
      <TopNav />

      <main id="main-content">
        <section id="about" className="relative isolate flex min-h-[380px] items-center bg-transparent" aria-labelledby="hero-title">
          <div className="pointer-events-none absolute inset-x-0 top-0 -bottom-5 -z-10 bg-[radial-gradient(circle_at_72%_18%,rgba(110,132,165,.14),transparent_29%),radial-gradient(circle_at_18%_55%,rgba(67,82,105,.12),transparent_32%),linear-gradient(180deg,rgba(23,26,31,.96)_0%,rgba(16,18,22,.82)_48%,rgba(12,14,18,.3)_82%,transparent_100%)]" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(9,9,9,.55),transparent_32%,transparent_68%,rgba(9,9,9,.48))] [mask-image:linear-gradient(to_bottom,#000_0%,#000_52%,transparent_100%)]" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-0 -z-10 opacity-[.62] bg-[radial-gradient(circle_at_center,rgba(4,4,4,.95)_1.35px,transparent_1.5px),radial-gradient(circle_at_22%_32%,rgba(137,155,181,.3),transparent_25%),radial-gradient(circle_at_75%_18%,rgba(104,130,166,.25),transparent_30%)] bg-[length:7px_7px,100%_100%,100%_100%] [mask-image:linear-gradient(to_bottom,#000_0%,#000_42%,transparent_100%)]" aria-hidden="true" />
          <div className="mx-auto w-[calc(100%-3rem)] max-w-[960px] py-[70px] max-sm:w-[calc(100%-2rem)] max-sm:py-[52px]">
            <div className="flex items-center justify-between gap-7 max-sm:flex-col max-sm:items-start">
              <h1 id="hero-title" className="m-0 max-w-[780px] text-[clamp(1.9rem,4.5vw,3.7rem)] font-medium leading-[.98] tracking-[-.055em] max-sm:text-[clamp(1.85rem,9vw,2.8rem)]">Rudraditya Thakur</h1>
              <Socials compact />
            </div>

          </div>
        </section>

        <div className="mx-auto w-[calc(100%-3rem)] max-w-[1040px] max-sm:w-[calc(100%-2rem)]">
          <WorkExperience />
          <OpenSource />
          <Projects />
          <Publications />
          <Tools />

          <section id="contact" className="py-24 max-sm:py-[78px]" aria-labelledby="contact-title">
            <SectionHeading id="contact-title">Contact</SectionHeading>
            <div className="flex items-end justify-between gap-10 rounded-[20px] border border-line bg-surface p-[42px] max-sm:block max-sm:p-7">
              <div>
                <h3 className="m-0 max-w-[650px] text-[clamp(1.4rem,3.5vw,2.5rem)] font-medium leading-[1.15] tracking-[-.045em]">Easy to reach.</h3>
                <p className="mt-4 text-xs text-muted">{EMAIL}</p>
              </div>
              <a className="inline-flex shrink-0 items-center rounded-full bg-foreground px-[18px] py-[11px] text-[13px] font-semibold text-background transition-colors hover:bg-accent max-sm:mt-7" href={`mailto:${EMAIL}`}>Get in touch</a>
            </div>
            <div className="mt-[26px]"><Socials /></div>
          </section>
        </div>
      </main>
    </>
  )
}
