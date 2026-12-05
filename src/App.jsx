import { education, experience, otherProjects, person, projects, skills } from './content.js'

const NAV = [
  { id: 'projects', label: 'Projects' },
  { id: 'work', label: 'Work' },
  { id: 'contact', label: 'Contact' },
]

/** "Go, PostgreSQL, React and TypeScript" */
function listPhrase(items) {
  if (items.length < 2) return items.join('')
  return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`
}

/** A link that opens in a new tab. */
function Out({ href, children, className = '' }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`underline decoration-1 underline-offset-[5px] transition-colors hover:decoration-2 ${className}`}
    >
      {children}
    </a>
  )
}

function SectionTitle({ id, children, lead }) {
  return (
    <div className="mb-10 sm:mb-14">
      <h2 id={`${id}-title`} className="wide text-4xl font-extrabold leading-none tracking-tight sm:text-6xl">
        {children}
      </h2>
      {lead && <p className="mt-4 max-w-xl text-lg text-soft">{lead}</p>}
    </div>
  )
}

/** One project: what it is, then each claim beside how it was checked. */
function Project({ project }) {
  return (
    // A heavy rule starts each project; thin rules separate its claims.
    <article aria-labelledby={`${project.name}-title`} className="border-t-[3px] border-ink pt-8">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <div>
          <h3 id={`${project.name}-title`} className="wide text-3xl font-extrabold tracking-tight sm:text-5xl">
            {project.name}
          </h3>
          <p className="mt-2 text-xl sm:text-2xl">{project.summary}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="rounded-[3px] bg-signal px-4 py-2.5 font-semibold text-white transition-opacity hover:opacity-90 dark:text-paper"
          >
            Try the live demo
          </a>
          <Out href={project.source} className="font-medium">
            Source code
          </Out>
        </div>
      </div>

      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-soft">
        {project.about} Built with {listPhrase(project.stack)}.
      </p>

      <ul className="mt-8 border-b border-rule">
        {project.proofs.map((p) => (
          <li
            key={p.claim}
            className="grid gap-x-10 gap-y-2 border-t border-rule py-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
          >
            <p className="semiwide text-lg font-semibold leading-snug">{p.claim}</p>
            <p className="leading-relaxed text-soft">
              <span className="font-semibold text-signal">{p.how}.</span> {p.evidence}
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-soft">{project.footnote}</p>
    </article>
  )
}

export default function App() {
  return (
    <>
      <a
        href="#projects"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-paper focus:px-3 focus:py-2"
      >
        Skip to projects
      </a>

      <header className="sticky top-0 z-40 border-b border-rule bg-paper">
        <nav aria-label="Sections" className="mx-auto flex max-w-6xl items-center gap-1 px-5 py-3 sm:px-8">
          <a href="#top" className="wide mr-auto text-lg font-extrabold tracking-tight">
            {person.name}
          </a>
          {NAV.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="hidden px-3 py-1.5 text-soft transition-colors hover:text-ink sm:block"
            >
              {s.label}
            </a>
          ))}
          <a
            href={`mailto:${person.email}`}
            className="ml-2 rounded-[3px] bg-signal px-3.5 py-1.5 font-semibold text-white transition-opacity hover:opacity-90 dark:text-paper"
          >
            Email me
          </a>
        </nav>
      </header>

      <main id="top">
        {/* ---- who: the one loud block on the page ---- */}
        <section aria-labelledby="claim" className="on-field bg-field text-on-field">
          <div className="mx-auto max-w-6xl px-5 pb-16 pt-14 sm:px-8 sm:pb-24 sm:pt-20">
            <h1
              id="claim"
              className="wide max-w-[14ch] text-[clamp(2.6rem,7.4vw,6.4rem)] font-extrabold leading-[0.96] tracking-tight [text-wrap:balance]"
            >
              I build backend systems that have to be right.
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-on-field-soft sm:text-xl">
              I’m {person.name}, a backend engineer at SurePass Technologies, working on the contracts, eSign and
              identity verification behind legally binding digital signatures. Python and FastAPI at work, Go on my
              own time.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a
                href={`mailto:${person.email}`}
                className="rounded-[3px] bg-on-field px-5 py-3 font-semibold text-field transition-opacity hover:opacity-90"
              >
                Email me
              </a>
              {person.links.map((link) => (
                <Out key={link.label} href={link.href} className="font-medium">
                  {link.label}
                </Out>
              ))}
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          {/* ---- projects ---- */}
          <section id="projects" aria-labelledby="projects-title" className="py-16 sm:py-24">
            <SectionTitle id="projects" lead="Each claim comes with how I checked it.">
              Projects
            </SectionTitle>
            <div className="space-y-20">
              {projects.map((p) => (
                <Project key={p.name} project={p} />
              ))}
            </div>

            <h3 className="semiwide mt-20 text-xl font-bold">Also built</h3>
            <ul className="mt-4 border-b border-rule">
              {otherProjects.map((p) => (
                <li key={p.name} className="grid gap-x-10 gap-y-1 border-t border-rule py-5 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
                  <p className="semiwide text-lg font-semibold">
                    <Out href={p.href}>{p.name}</Out>
                  </p>
                  <p className="leading-relaxed text-soft">
                    {p.description} Built with {listPhrase(p.stack)}.
                  </p>
                </li>
              ))}
            </ul>
          </section>

          {/* ---- work ---- */}
          <section id="work" aria-labelledby="work-title" className="border-t border-rule py-16 sm:py-24">
            <SectionTitle id="work">Work</SectionTitle>
            <ol className="space-y-12">
              {experience.map((job) => (
                <li key={job.company} className="grid gap-x-10 gap-y-2 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
                  <div>
                    <h3 className="semiwide text-xl font-bold leading-snug">{job.company}</h3>
                    <p className="mt-1 text-soft">
                      {job.title}, {job.dates}
                    </p>
                  </div>
                  <ul className="space-y-3 leading-relaxed">
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </section>

          {/* ---- skills and education ---- */}
          <section aria-labelledby="skills-title" className="border-t border-rule py-16 sm:py-24">
            <SectionTitle id="skills">Skills</SectionTitle>
            <dl className="border-b border-rule">
              {skills.map((s) => (
                <div key={s.group} className="grid gap-x-10 gap-y-1 border-t border-rule py-4 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
                  <dt className="font-semibold">{s.group}</dt>
                  <dd className="text-soft">{listPhrase(s.items)}</dd>
                </div>
              ))}
              <div className="grid gap-x-10 gap-y-1 border-t border-rule py-4 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
                <dt className="font-semibold">Education</dt>
                <dd className="text-soft">
                  {education.degree}, {education.school}, {education.dates}. {education.note}.
                </dd>
              </div>
            </dl>
          </section>

          {/* ---- contact ---- */}
          <section id="contact" aria-labelledby="contact-title" className="border-t border-rule py-16 sm:py-24">
            <h2 id="contact-title" className="wide max-w-[18ch] text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl">
              Hiring for backend work where correctness matters?
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-soft">
              Payments, identity, infrastructure: I’d like to hear about it. Email is the fastest way to reach me.
            </p>
            <a
              href={`mailto:${person.email}`}
              className="semiwide mt-8 inline-block break-all text-2xl font-bold text-signal underline decoration-2 underline-offset-[6px] sm:text-4xl"
            >
              {person.email}
            </a>
          </section>
        </div>
      </main>

      <footer className="border-t border-rule">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-8 text-soft sm:px-8">
          <p>{person.name}</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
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
