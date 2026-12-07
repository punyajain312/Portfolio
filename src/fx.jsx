// The moving parts of the page. Every effect checks prefers-reduced-motion
// and, when it is set, shows the final state without animating.
import { animate, motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { Fragment, useEffect, useRef, useState } from 'react'

/** Glows, a grid that fades out, and a soft light under the cursor. */
export function Background() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  useEffect(() => {
    if (reduce) return
    let frame = 0
    const move = (e) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        ref.current?.style.setProperty('--mx', `${e.clientX}px`)
        ref.current?.style.setProperty('--my', `${e.clientY}px`)
      })
    }
    window.addEventListener('pointermove', move)
    return () => {
      window.removeEventListener('pointermove', move)
      cancelAnimationFrame(frame)
    }
  }, [reduce])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="bg-glow orb absolute -inset-[10%]" />
      <div className="orb orb-2 absolute -right-40 top-1/3 size-[36rem] glow-side rounded-full" />
      <div className="bg-grid absolute inset-0" />
      <div ref={ref} className="bg-spotlight absolute inset-0" />
    </div>
  )
}

/** Fades and lifts its children in the first time they scroll into view. */
export function Reveal({ children, delay = 0, y = 24, className = '', as = 'div' }) {
  const reduce = useReducedMotion()
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  )
}

/**
 * True once the given font has loaded, or after `timeout` ms at the latest.
 * The hero waits for it, so its text never swaps font mid-animation.
 */
export function useFontReady(font, timeout = 1200) {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    let done = false
    const finish = () => {
      if (!done) {
        done = true
        setReady(true)
      }
    }
    if (!document.fonts?.load) {
      finish()
      return undefined
    }
    document.fonts.load(font).then(finish, finish)
    const timer = setTimeout(finish, timeout)
    return () => clearTimeout(timer)
  }, [font, timeout])
  return ready
}

/**
 * Words that rise and fade in one after another, once `play` is true.
 * Each word is its own layer with its own gradient, so the browser only
 * moves and fades finished layers; nothing is clipped or repainted per frame.
 */
export function WordsIn({ text, className = '', delay = 0, play = true }) {
  const reduce = useReducedMotion()
  const words = text.split(' ')
  return (
    <span aria-label={text} className="inline-block">
      {words.map((word, i) => (
        <Fragment key={i}>
          <motion.span
            aria-hidden="true"
            className={`inline-block will-change-transform ${className}`}
            initial={reduce ? false : { opacity: 0, y: 40, scale: 0.96 }}
            animate={reduce || play ? { opacity: 1, y: 0, scale: 1 } : undefined}
            transition={{ duration: 1.2, delay: delay + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
          >
            {word}
          </motion.span>
          {/* a real space, so copied text and search engines read "Punya Jain" */}
          {i < words.length - 1 && ' '}
        </Fragment>
      ))}
    </span>
  )
}

/** Types each phrase, pauses, deletes it, and moves to the next. */
export function Typewriter({ phrases }) {
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [text, setText] = useState(reduce ? phrases[0] : '')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reduce) return
    const phrase = phrases[index]
    let timer
    if (!deleting && text === phrase) {
      timer = setTimeout(() => setDeleting(true), 2200)
    } else if (deleting && text === '') {
      setDeleting(false)
      setIndex((index + 1) % phrases.length)
    } else {
      timer = setTimeout(
        () => setText(deleting ? phrase.slice(0, text.length - 1) : phrase.slice(0, text.length + 1)),
        deleting ? 22 : 45,
      )
    }
    return () => clearTimeout(timer)
  }, [text, deleting, index, phrases, reduce])

  return (
    <span>
      <span className="text-text">{text}</span>
      <span className="caret ml-0.5 inline-block h-[1.1em] w-[0.55ch] translate-y-[0.18em] bg-accent" aria-hidden="true" />
    </span>
  )
}

/** A number that counts up from zero when it comes into view. */
export function CountUp({ value, decimals = 0, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const reduce = useReducedMotion()
  const [shown, setShown] = useState(reduce ? value : 0)

  useEffect(() => {
    if (!inView || reduce) return
    const controls = animate(0, value, {
      duration: 1.6,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setShown(v),
    })
    return () => controls.stop()
  }, [inView, value, reduce])

  return (
    <span ref={ref}>
      {shown.toFixed(decimals)}
      {suffix}
    </span>
  )
}

/** A card that tilts toward the cursor, with a border lit where the cursor is. */
export function TiltCard({ children, className = '' }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const rotateX = useSpring(useTransform(py, [0, 1], [6, -6]), { stiffness: 180, damping: 18 })
  const rotateY = useSpring(useTransform(px, [0, 1], [-6, 6]), { stiffness: 180, damping: 18 })

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width
    const y = (e.clientY - r.top) / r.height
    ref.current.style.setProperty('--cx', `${x * 100}%`)
    ref.current.style.setProperty('--cy', `${y * 100}%`)
    if (!reduce && e.pointerType === 'mouse') {
      px.set(x)
      py.set(y)
    }
  }
  const onLeave = () => {
    px.set(0.5)
    py.set(0.5)
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={reduce ? undefined : { rotateX, rotateY, transformPerspective: 900 }}
      className={`glow-card glass rounded-2xl ${className}`}
    >
      {children}
    </motion.div>
  )
}

/** An endless, slowly scrolling strip; paused on hover, still for reduced motion. */
export function Marquee({ items }) {
  return (
    <div className="marquee overflow-hidden">
      <ul className="marquee-track flex w-max gap-3 py-1" aria-label="Technologies I use">
        {[...items, ...items].map((item, i) => (
          <li
            key={i}
            aria-hidden={i >= items.length ? 'true' : undefined}
            className="glass whitespace-nowrap rounded-full px-4 py-2 font-mono text-sm text-muted"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

const ICONS = {
  github:
    'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
  linkedin:
    'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  leetcode:
    'M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z',
}

export function BrandIcon({ name, className = 'size-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  )
}

export function ArrowUpRight({ className = 'size-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  )
}
