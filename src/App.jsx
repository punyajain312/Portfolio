import { ArrowUpRight, Mail } from 'lucide-react'
import { useState } from 'react'

import { education, experience, featured, person, projects, skills } from './content.js'

const SECTIONS = [
  { id: 'work', label: 'Work' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

/** A link that leaves the site: marked with an arrow and opened in a new tab. */
function Out({ href, children, className = '' }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center gap-1 underline decoration-rule decoration-2 underline-offset-4 transition-colors hover:decoration-accent ${className}`}
    >
      {children}
      <ArrowUpRight className="size-4 text-soft" aria-hidden="true" />
    </a>
  )
}

function Section({ id, title, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-rule py-14 sm:py-16">
      <h2 id={`${id}-title`} className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>
      <div className="mt-8">{children}</div>
    </section>
  )
}

function Stack({ items }) {
  return (
    <ul className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-soft">
      {items.map((item, i) => (
        <li key={item} className="flex items-center gap-3">
          {i > 0 && <span className="size-1 rounded-full bg-rule" aria-hidden="true" />}
          {item}
        </li>
      ))}
    </ul>
  )
}

/** ByteSafe's screenshots, switched with tabs. */
function Shots({ shots }) {
  const [active, setActive] = useState(0)
  return (
    <div>
      <div className="overflow-hidden rounded-xl border border-rule bg-wash shadow-[0_20px_50px_-28px_rgb(0_0_0/0.45)]">
        <img
          src={shots[active].src}
          alt={shots[active].alt}
          width="1440"
          height="900"
          className="block h-auto w-full"
        />
      </div>
      <div className="mt-3 flex gap-1" role="tablist" aria-label="ByteSafe screenshots">
        {shots.map((shot, i) => (
          <button
            key={shot.label}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={`rounded-md px-3 py-1.5 text-sm transition-colors ${
              i === active ? 'bg-ink text-paper' : 'text-soft hover:bg-wash hover:text-ink'
            }`}
          >
            {shot.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function App() {
  return (
    <>
      <a href="#work" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-paper focus:px-3 focus:py-2">
        Skip to work history
      </a>

      <header className="sticky top-0 z-40 border-b border-rule bg-paper/85 backdrop-blur">
        <nav aria-label="Sections" className="mx-auto flex max-w-5xl items-center gap-1 px-5 py-3 sm:px-8">
          <a href="#top" className="mr-auto font-display text-lg font-semibold tracking-tight">
            {person.name}
          </a>
          {SECTIONS.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="hidden rounded-md px-3 py-1.5 text-sm text-soft transition-colors hover:bg-wash hover:text-ink sm:block">
              {s.label}
            </a>
          ))}
          <a
            href={`mailto:${person.email}`}
            className="ml-2 inline-flex items-center gap-2 rounded-md bg-ink px-3.5 py-1.5 text-sm font-medium text-paper transition-opacity hover:opacity-85"
          >
            <Mail className="size-4" aria-hidden="true" />
            Email me
          </a>
        </nav>
      </header>

      <main id="top" className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* ---- who ---- */}
        <section className="py-16 sm:py-24" aria-labelledby="name">
          <p className="text-soft">{person.role}</p>
          <h1 id="name" className="mt-3 font-display text-6xl font-semibold leading-[0.95] tracking-tight sm:text-8xl">
            {person.name}
          </h1>
          <p className="mt-8 max-w-2xl text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">{person.summary}</p>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
            {person.links.map((link) => (
              <li key={link.label}>
                <Out href={link.href}>{link.label}</Out>
              </li>
            ))}
          </ul>
        </section>

        {/* ---- work ---- */}
        <Section id="work" title="Work">
          <ol className="space-y-10">
            {experience.map((job) => (
              <li key={job.company} className="grid gap-x-8 gap-y-2 sm:grid-cols-[11rem_1fr]">
                <p className="pt-1 text-sm text-soft">{job.dates}</p>
                <div>
                  <h3 className="text-xl font-semibold tracking-tight">{job.company}</h3>
                  <p className="text-soft">{job.title}</p>
                  <ul className="mt-3 max-w-2xl space-y-2.5 leading-relaxed">
                    {job.points.map((point) => (
                      <li key={point} className="relative pl-5 before:absolute before:left-0 before:top-[0.7em] before:size-1.5 before:rounded-full before:bg-accent">
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        {/* ---- projects ---- */}
        <Section id="projects" title="Projects">
          <article aria-labelledby="featured-title">
            <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
              <div>
                <h3 id="featured-title" className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
                  {featured.name}
                </h3>
                <p className="mt-1 text-lg text-soft">{featured.tagline}</p>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                {featured.links.map((link) =>
                  link.primary ? (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md bg-accent px-4 py-2 font-medium text-white transition-opacity hover:opacity-90"
                    >
                      {link.label}
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <Out key={link.label} href={link.href}>
                      {link.label}
                    </Out>
                  ),
                )}
              </div>
            </div>

            <div className="mt-7">
              <Shots shots={featured.shots} />
            </div>

            <p className="mt-8 max-w-2xl text-lg leading-relaxed">{featured.description}</p>
            <div className="mt-3">
              <Stack items={featured.stack} />
            </div>

            <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {featured.details.map((d) => (
                <div key={d.title} className="border-t-2 border-ink pt-3">
                  <dt className="font-semibold">{d.title}</dt>
                  <dd className="mt-1.5 leading-relaxed text-soft">{d.body}</dd>
                </div>
              ))}
            </dl>
          </article>

          <ul className="mt-16 divide-y divide-rule border-y border-rule">
            {projects.map((p) => (
              <li key={p.name} className="grid gap-x-8 gap-y-2 py-7 sm:grid-cols-[11rem_1fr]">
                <h3 className="text-xl font-semibold tracking-tight">
                  <Out href={p.href}>{p.name}</Out>
                </h3>
                <div>
                  <p className="max-w-2xl leading-relaxed">{p.description}</p>
                  <div className="mt-2">
                    <Stack items={p.stack} />
                  </div>
                  {p.demo && (
                    <p className="mt-3 text-sm">
                      <Out href={p.demo}>Try the live demo</Out>
                      <span className="text-soft"> (free server, may take a minute to wake)</span>
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Section>

        {/* ---- skills and education ---- */}
        <Section id="skills" title="Skills">
          <dl className="space-y-5">
            {skills.map((s) => (
              <div key={s.group} className="grid gap-x-8 gap-y-1 sm:grid-cols-[11rem_1fr]">
                <dt className="text-sm text-soft sm:pt-0.5">{s.group}</dt>
                <dd className="text-lg">{s.items.join(', ')}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-12 grid gap-x-8 gap-y-1 border-t border-rule pt-8 sm:grid-cols-[11rem_1fr]">
            <p className="text-sm text-soft sm:pt-1">{education.dates}</p>
            <div>
              <h3 className="text-xl font-semibold tracking-tight">{education.school}</h3>
              <p className="text-soft">
                {education.degree} · {education.note}
              </p>
            </div>
          </div>
        </Section>

        {/* ---- contact ---- */}
        <Section id="contact" title="Get in touch">
          <p className="max-w-2xl text-xl leading-relaxed">
            I like backend problems where correctness matters: payments, identity, infrastructure. If you want to talk
            about any of the work above, email is the fastest way to reach me.
          </p>
          <a
            href={`mailto:${person.email}`}
            className="mt-6 inline-block break-all font-display text-3xl font-semibold tracking-tight underline decoration-accent decoration-4 underline-offset-8 sm:text-5xl"
          >
            {person.email}
          </a>
        </Section>
      </main>

      <footer className="border-t border-rule">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-8 text-sm text-soft sm:px-8">
          <p>{person.name}</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {person.links.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noreferrer" className="hover:text-ink">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </>
  )
}
