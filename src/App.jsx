import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

import { about, education, experience, person, phrases, projects, stack, stats } from './content.js'
import { ArrowUpRight, Background, BrandIcon, CountUp, Marquee, Reveal, TiltCard, Typewriter, useFontReady, WordsIn } from './fx.jsx'

const NAV = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

function useActiveSection() {
  const [active, setActive] = useState('')
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible.length) setActive(visible[0].target.id)
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    NAV.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])
  return active
}

function Nav() {
  const active = useActiveSection()
  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="fixed inset-x-0 top-4 z-50 flex justify-center px-4"
    >
      <nav aria-label="Sections" className="glass flex items-center gap-1 rounded-full p-1.5 shadow-[0_10px_40px_-15px_rgb(0_0_0/0.8)]">
        <a href="#top" className="mr-1 grid size-9 place-items-center rounded-full bg-white/5 font-display text-sm font-bold">
          <span className="text-accent-gradient">PJ</span>
        </a>
        {NAV.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-current={active === item.id ? 'true' : undefined}
            className={`hidden rounded-full px-4 py-2 text-sm transition-colors sm:block ${
              active === item.id ? 'bg-white/10 text-text' : 'text-muted hover:text-text'
            }`}
          >
            {item.label}
          </a>
        ))}
        <a href={`mailto:${person.email}`} className="btn-glow ml-1 rounded-full px-4 py-2 text-sm font-medium sm:hidden">
          Email me
        </a>
      </nav>
    </motion.header>
  )
}

function SectionHeading({ title, lead }) {
  return (
    <Reveal className="mb-10 max-w-2xl md:mb-12">
      <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-gradient md:text-5xl">{title}</h2>
      {lead && <p className="mt-4 text-lg leading-relaxed text-muted">{lead}</p>}
    </Reveal>
  )
}

function Socials({ size = 'size-5' }) {
  return (
    <ul className="flex items-center gap-2" aria-label="Elsewhere">
      {person.links.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            target="_blank"
            rel="noreferrer"
            title={link.label}
            className="glass grid size-11 place-items-center rounded-full text-muted transition hover:-translate-y-0.5 hover:text-text"
          >
            <span className="sr-only">{link.label} (opens in a new tab)</span>
            <BrandIcon name={link.icon} className={size} />
          </a>
        </li>
      ))}
    </ul>
  )
}

function Hero() {
  const reduce = useReducedMotion()
  // The whole opening sequence starts when the heading font is ready.
  const ready = useFontReady('600 100px "Sora Variable"')
  const show = (to) => (reduce || ready ? to : undefined)
  return (
    <section id="top" className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col items-center justify-center px-5 pb-20 pt-32 text-center md:px-8">
      {/* The drift animation sets transform, so centring lives on a wrapper. */}
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[42%] -z-10 h-[26rem] w-[min(60rem,95vw)] -translate-x-1/2 -translate-y-1/2">
        <div className="orb glow-hero size-full rounded-full" />
      </div>
      <motion.p
        initial={reduce ? false : { opacity: 0, y: 12 }}
        animate={show({ opacity: 1, y: 0 })}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="glass inline-flex w-fit items-center gap-2.5 rounded-full px-4 py-1.5 text-sm text-muted"
      >
        <span className="relative flex size-2">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
          <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
        </span>
        Building eSign at SurePass Technologies
      </motion.p>

      <h1 className="mt-7 font-display text-[clamp(3.2rem,10vw,8rem)] font-semibold leading-[0.95] tracking-tight">
        <WordsIn text={person.name} className="text-gradient" delay={0.1} play={ready} />
      </h1>
      <motion.p
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={show({ opacity: 1, y: 0 })}
        transition={{ duration: 1, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="mt-4 font-display text-2xl font-medium md:text-4xl"
      >
        <span className="text-accent-gradient">{person.role}</span>
      </motion.p>

      <motion.p
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={show({ opacity: 1, y: 0 })}
        transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="mt-6 min-h-[3.5em] max-w-2xl font-mono text-base text-muted md:min-h-0 md:text-lg"
      >
        <span className="text-accent">&gt;</span> building systems that <Typewriter phrases={phrases} />
      </motion.p>

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={show({ opacity: 1, y: 0 })}
        transition={{ duration: 1, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="mt-10 flex flex-wrap items-center justify-center gap-4"
      >
        <a href="#projects" className="btn-glow rounded-full px-7 py-3.5 font-medium">
          View my work
        </a>
        <a href="#contact" className="glass rounded-full px-7 py-3.5 font-medium text-text transition hover:bg-white/10">
          Contact me
        </a>
        <Socials />
      </motion.div>

      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-faint tall:flex"
      >
        Scroll
        <span className="relative h-10 w-px overflow-hidden bg-line">
          <motion.span
            className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-transparent to-accent"
            animate={reduce ? undefined : { y: ['-100%', '200%'] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
      </a>
    </section>
  )
}

function Stats() {
  return (
    <section aria-label="In numbers" className="mx-auto max-w-6xl px-5 md:px-8">
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {stats.map((s, i) => (
          <Reveal as="li" key={s.label} delay={i * 0.08} className="glass rounded-2xl p-5 md:p-6">
            <p className="font-display text-3xl font-semibold text-gradient md:text-4xl">
              <CountUp value={s.value} decimals={s.decimals} suffix={s.suffix} />
            </p>
            <p className="mt-1 text-sm text-muted">{s.label}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-14 md:px-8 md:py-20">
      <SectionHeading title="Backend work where correctness matters." />
      <div className="grid gap-10 md:grid-cols-[1.2fr_1fr] md:gap-16">
        <Reveal className="space-y-5 text-lg leading-relaxed text-muted">
          {about.map((parts, i) => (
            <p key={i}>
              {parts.map((part, j) =>
                typeof part === 'string' ? (
                  <span key={j}>{part}</span>
                ) : (
                  <span key={j} className="font-medium text-text">
                    {part.strong}
                  </span>
                ),
              )}
            </p>
          ))}
        </Reveal>
        <Reveal delay={0.15} className="glass h-fit rounded-2xl p-6">
          <p className="text-sm font-medium text-accent">Now</p>
          <p className="mt-2 font-display text-xl font-semibold">Software Developer, SurePass</p>
          <p className="mt-2 leading-relaxed text-muted">
            Contract lifecycle on Temporal, real-time editing over WebSockets, and liveness and face-match checks in the Aadhaar
            eSign flow.
          </p>
          <div className="my-5 h-px bg-line" />
          <p className="text-sm font-medium text-accent">Outside work</p>
          <p className="mt-2 leading-relaxed text-muted">Go, Postgres, and measuring things before trusting them.</p>
        </Reveal>
      </div>
      <Reveal delay={0.1} className="mt-12">
        <Marquee items={stack} />
      </Reveal>
    </section>
  )
}

function ProjectCard({ project, index }) {
  return (
    <Reveal delay={(index % 2) * 0.1} className="h-full">
      <TiltCard className="flex h-full flex-col p-6 md:p-8">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">{project.name}</h3>
          {project.demo && (
            <span className="shrink-0 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
              Live
            </span>
          )}
        </div>
        <p className="mt-3 leading-relaxed text-muted">{project.description}</p>
        {project.highlights && (
          <ul className="mt-5 space-y-2.5 text-sm leading-relaxed">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-3">
                <span className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                <span className="text-text">{h}</span>
              </li>
            ))}
          </ul>
        )}
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies used">
          {project.tech.map((t) => (
            <li key={t} className="rounded-md border border-line bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-muted">
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-3 pt-7">
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer" className="btn-glow inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-medium">
              Live demo <ArrowUpRight />
            </a>
          )}
          <a href={project.source} target="_blank" rel="noreferrer" className="glass inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-medium transition hover:bg-white/10">
            <BrandIcon name="github" className="size-4" /> Code
          </a>
        </div>
      </TiltCard>
    </Reveal>
  )
}

function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-14 md:px-8 md:py-20">
      <SectionHeading
        title="Things I’ve built."
        lead="Two are live, and every highlight below is backed by a test or a measurement in the project’s README."
      />
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <ProjectCard key={p.name} project={p} index={i} />
        ))}
      </div>
    </section>
  )
}

function Experience() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const entries = [
    ...experience,
    { dates: education.dates, title: education.degree, company: education.school, points: [education.note], tech: [] },
  ]

  return (
    <section id="experience" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-14 md:px-8 md:py-20">
      <SectionHeading title="Where I’ve worked." />
      <div ref={ref} className="relative">
        <div className="absolute bottom-2 left-[7px] top-2 w-px bg-line md:left-[11.5rem]" aria-hidden="true" />
        <motion.div
          aria-hidden="true"
          style={{ scaleY: reduce ? 1 : fill }}
          className="absolute bottom-2 left-[7px] top-2 w-px origin-top bg-gradient-to-b from-accent to-accent2 shadow-[0_0_12px_rgb(var(--accent)/0.6)] md:left-[11.5rem]"
        />
        <ol className="space-y-12">
          {entries.map((job, i) => (
            <Reveal as="li" key={job.company} delay={0.05 * i} className="relative grid gap-2 pl-10 md:grid-cols-[11.5rem_1fr] md:gap-0 md:pl-0">
              <span
                aria-hidden="true"
                className="absolute left-0 top-1.5 size-[15px] rounded-full border-2 border-accent bg-bg shadow-[0_0_14px_rgb(var(--accent)/0.7)] md:left-[calc(11.5rem-7px)]"
              />
              <p className="pt-0.5 font-mono text-sm text-muted md:pr-8 md:text-right">{job.dates}</p>
              <div className="glass rounded-2xl p-6 md:ml-8">
                <h3 className="font-display text-xl font-semibold">{job.company}</h3>
                <p className="mt-0.5 text-sm text-accent/80">{job.title}</p>
                <ul className="mt-4 space-y-2.5 leading-relaxed text-muted">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                {job.tech.length > 0 && (
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
                    {job.tech.map((t) => (
                      <li key={t} className="rounded-md border border-line bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-muted">
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-24 px-5 pb-20 pt-6 md:px-8 md:pb-28">
      <Reveal>
        <TiltCard className="relative overflow-hidden px-6 py-16 text-center md:px-16 md:py-24">
          <div
            aria-hidden="true"
            className="absolute -top-40 left-1/2 -z-10 size-[34rem] -translate-x-1/2 glow-contact rounded-full"
          />
          <h2 className="mx-auto max-w-3xl font-display text-4xl font-semibold leading-tight tracking-tight text-gradient md:text-6xl">
            Let’s build something reliable.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted">
            Backend work on payments, identity or infrastructure? I’d like to hear about it. Email is the fastest way to reach me.
          </p>
          <a href={`mailto:${person.email}`} className="btn-glow mt-9 inline-flex max-w-full break-all rounded-full px-8 py-4 font-medium">
            {person.email}
          </a>
          <div className="mt-8 flex justify-center">
            <Socials />
          </div>
        </TiltCard>
      </Reveal>
    </section>
  )
}

// Temporary: lets the four candidate themes be compared on the live page.
// Remove once one is chosen, and set it as the default in index.css.
const THEMES = [
  { id: 'silver', label: 'Silver', swatch: '#e8e8ec' },
  { id: 'blue', label: 'Midnight blue', swatch: '#3b82f6' },
  { id: 'amber', label: 'Amber', swatch: '#fbbf24' },
  { id: 'emerald', label: 'Emerald', swatch: '#34d399' },
]

function ThemePicker() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'silver')
  const choose = (id) => {
    document.documentElement.dataset.theme = id
    const url = new URL(location.href)
    url.searchParams.set('theme', id)
    history.replaceState(null, '', url)
    setTheme(id)
  }
  return (
    <div className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-4">
      <div role="group" aria-label="Preview a colour theme" className="glass flex items-center gap-1 rounded-full p-1.5 shadow-[0_10px_40px_-15px_rgb(0_0_0/0.9)]">
        <span className="hidden px-3 text-xs text-muted sm:block">Theme</span>
        {THEMES.map((t) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={theme === t.id}
            onClick={() => choose(t.id)}
            className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-xs transition-colors ${
              theme === t.id ? 'bg-white/10 text-text' : 'text-muted hover:text-text'
            }`}
          >
            <span className="size-3 rounded-full ring-1 ring-white/20" style={{ background: t.swatch }} />
            <span className="hidden sm:inline">{t.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

export default function App() {
  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-20 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-black"
      >
        Skip to content
      </a>
      <Background />
      <Nav />
      <ThemePicker />
      <main>
        <Hero />
        <Stats />
        <About />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-8 text-sm text-faint md:px-8">
          <p>© {new Date().getFullYear()} {person.name}</p>
          <p>Built with React, Tailwind CSS and Framer Motion</p>
        </div>
      </footer>
    </>
  )
}
