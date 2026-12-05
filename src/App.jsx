import { useEffect, useState } from 'react'

import { about, education, experience, person, projects } from './content.js'

const SECTIONS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
]

const ICONS = {
  github:
    'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
  linkedin:
    'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  leetcode:
    'M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z',
}

function BrandIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-6" aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-6" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  )
}

/** The small arrow that marks a link opening in a new tab. */
function OutArrow() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className="ml-1 inline-block size-4 shrink-0 translate-y-px transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true">
      <path fillRule="evenodd" d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z" clipRule="evenodd" />
    </svg>
  )
}

/** Which section is in the middle band of the screen, for the nav. */
function useActiveSection() {
  const [active, setActive] = useState(SECTIONS[0].id)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible.length) setActive(visible[0].target.id)
      },
      { rootMargin: '-35% 0px -60% 0px' },
    )
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])
  return active
}

function Tags({ items }) {
  return (
    <ul className="mt-3 flex flex-wrap" aria-label="Technologies used">
      {items.map((item) => (
        <li key={item} className="mr-1.5 mt-2">
          <span className="flex items-center rounded-full bg-tag-bg px-3 py-1 text-xs font-medium leading-5 text-tag-text">
            {item}
          </span>
        </li>
      ))}
    </ul>
  )
}

/** On a phone the section titles stick to the top while their content scrolls. */
function Section({ id, label, children }) {
  return (
    <section id={id} aria-label={label} className="mb-16 scroll-mt-16 md:mb-24 lg:mb-32 lg:scroll-mt-24">
      <div className="sticky top-0 z-20 -mx-6 mb-4 bg-bg px-6 py-5 md:-mx-12 md:px-12 lg:sr-only">
        <h2 className="text-sm font-bold text-heading">{label}</h2>
      </div>
      {children}
    </section>
  )
}

/** The hover card used for experience and projects: the hovered one lifts, the rest dim. */
function Card({ children }) {
  return (
    <div className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
      <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-hover lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)]" />
      {children}
    </div>
  )
}

function Paragraph({ parts }) {
  return (
    <p className="mb-4 leading-relaxed">
      {parts.map((part, i) =>
        typeof part === 'string' ? (
          <span key={i}>{part}</span>
        ) : (
          <span key={i} className="font-medium text-heading">
            {part.strong}
          </span>
        ),
      )}
    </p>
  )
}

export default function App() {
  const active = useActiveSection()

  return (
    <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 md:px-12 md:py-20 lg:px-24 lg:py-0">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-accent focus:px-4 focus:py-3 focus:text-sm focus:font-bold focus:text-bg"
      >
        Skip to content
      </a>

      <div className="lg:flex lg:justify-between lg:gap-4">
        {/* ---- left: who, nav, links (pinned on wide screens) ---- */}
        <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-1/2 lg:flex-col lg:justify-between lg:py-24">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-heading sm:text-5xl">
              <a href="./">{person.name}</a>
            </h1>
            <h2 className="mt-3 text-lg font-medium tracking-tight text-heading sm:text-xl">{person.role}</h2>
            <p className="mt-4 max-w-xs leading-normal">{person.tagline}</p>

            <nav className="hidden lg:block" aria-label="Sections">
              <ul className="mt-16 w-max">
                {SECTIONS.map((s) => {
                  const on = active === s.id
                  return (
                    <li key={s.id}>
                      <a href={`#${s.id}`} className="group flex items-center py-3" aria-current={on ? 'true' : undefined}>
                        <span
                          className={`mr-4 h-px transition-all motion-reduce:transition-none ${
                            on ? 'w-16 bg-heading' : 'w-8 bg-muted group-hover:w-16 group-hover:bg-heading'
                          }`}
                        />
                        <span
                          className={`text-sm font-semibold ${on ? 'text-heading' : 'text-muted group-hover:text-heading'}`}
                        >
                          {s.label}
                        </span>
                      </a>
                    </li>
                  )
                })}
              </ul>
            </nav>
          </div>

          <ul className="ml-1 mt-8 flex items-center gap-5" aria-label="Elsewhere">
            {person.links.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noreferrer" className="block hover:text-heading" title={link.label}>
                  <span className="sr-only">{link.label} (opens in a new tab)</span>
                  <BrandIcon name={link.icon} />
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${person.email}`} className="block hover:text-heading" title={person.email}>
                <span className="sr-only">Email {person.email}</span>
                <MailIcon />
              </a>
            </li>
          </ul>
        </header>

        {/* ---- right: the content ---- */}
        <main id="content" className="pt-24 lg:w-[52%] lg:py-24">
          <Section id="about" label="About">
            {about.map((parts, i) => (
              <Paragraph key={i} parts={parts} />
            ))}
            <p className="leading-relaxed">
              The best way to reach me is email:{' '}
              <a href={`mailto:${person.email}`} className="font-medium text-heading underline-offset-4 hover:text-accent hover:underline">
                {person.email}
              </a>
              .
            </p>
          </Section>

          <Section id="experience" label="Experience">
            <ol className="group/list">
              {experience.map((job) => (
                <li key={job.company} className="mb-12">
                  <Card>
                    <p className="z-10 mb-2 mt-1 text-xs font-semibold leading-6 text-muted sm:col-span-2">{job.dates}</p>
                    <div className="z-10 sm:col-span-6">
                      <h3 className="font-medium leading-snug text-heading">{job.company}</h3>
                      <p className="text-sm text-muted">{job.title}</p>
                      <ul className="mt-2 space-y-2 text-sm leading-normal">
                        {job.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                      <Tags items={job.tech} />
                    </div>
                  </Card>
                </li>
              ))}
            </ol>
          </Section>

          <Section id="projects" label="Projects">
            <ul className="group/list">
              {projects.map((p) => (
                <li key={p.name} className="mb-12">
                  <Card>
                    <div className="z-10 sm:col-span-8">
                      <h3 className="font-medium leading-snug text-heading">
                        <a
                          href={p.demo || p.source}
                          target="_blank"
                          rel="noreferrer"
                          className="group/link inline-flex items-baseline text-base font-medium leading-tight text-heading hover:text-accent focus-visible:text-accent"
                        >
                          <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block" />
                          {p.name}
                          <OutArrow />
                        </a>
                      </h3>
                      <p className="mt-2 text-sm leading-normal">{p.description}</p>
                      {p.highlights && (
                        <ul className="mt-3 list-disc space-y-1 pl-4 text-sm leading-normal marker:text-muted">
                          {p.highlights.map((h) => (
                            <li key={h}>{h}</li>
                          ))}
                        </ul>
                      )}
                      <p className="relative z-20 mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm font-medium">
                        {p.demo && (
                          <a href={p.demo} target="_blank" rel="noreferrer" className="group/link inline-flex items-center text-heading hover:text-accent">
                            Live demo
                            <OutArrow />
                          </a>
                        )}
                        <a href={p.source} target="_blank" rel="noreferrer" className="group/link inline-flex items-center text-heading hover:text-accent">
                          Source code
                          <OutArrow />
                        </a>
                      </p>
                      <Tags items={p.tech} />
                    </div>
                  </Card>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="education" label="Education">
            <Card>
              <p className="z-10 mb-2 mt-1 text-xs font-semibold leading-6 text-muted sm:col-span-2">{education.dates}</p>
              <div className="z-10 sm:col-span-6">
                <h3 className="font-medium leading-snug text-heading">{education.school}</h3>
                <p className="text-sm text-muted">{education.degree}</p>
                <p className="mt-2 text-sm leading-normal">{education.note}</p>
              </div>
            </Card>
          </Section>

          <footer className="max-w-md pb-16 text-sm text-muted sm:pb-0">
            <p>
              Built with React and Tailwind CSS, hosted on GitHub Pages. Layout after{' '}
              <a href="https://brittanychiang.com" target="_blank" rel="noreferrer" className="font-medium text-text hover:text-accent">
                Brittany Chiang
              </a>
              ’s portfolio.
            </p>
          </footer>
        </main>
      </div>
    </div>
  )
}
