import { motion } from 'motion/react'
import type { ReactNode } from 'react'

export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`

export const ease = [0.16, 1, 0.3, 1] as const

/** Fade-up on scroll. MotionConfig reducedMotion="user" turns it off for reduced-motion users. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.4, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

export function Section({
  id,
  eyebrow,
  title,
  alt = false,
  children,
}: {
  id: string
  eyebrow: string
  title: string
  alt?: boolean
  children: ReactNode
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={alt ? 'bg-bg-alt' : 'bg-bg'}>
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-primary">{eyebrow}</p>
          <h2 id={`${id}-title`} className="mt-3 text-3xl font-bold text-fg md:text-4xl">
            {title}
          </h2>
        </Reveal>
        <div className="mt-10 md:mt-12">{children}</div>
      </div>
    </section>
  )
}

export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-line bg-muted px-3 py-1 font-mono text-xs text-fg-muted">
      {children}
    </span>
  )
}

/** GitHub mark (lucide no longer ships brand icons). */
export function GithubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.6.2 2.9.1 3.2.8.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1.1.9 2.2v3.3c0 .3.1.7.8.6A12 12 0 0 0 12 .3" />
    </svg>
  )
}
