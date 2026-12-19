// Layout adapted from 21st.dev "Hero Block" (UI TripleD): badge, headline,
// two CTAs and a social icon row, with a photo slot on the right.
import { motion } from 'motion/react'
import { ArrowDown, ArrowRight, Mail, Phone } from 'lucide-react'
import { profile } from '../data/content'
import { asset, ease, GithubIcon } from './ui'

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease } },
}

export function Hero() {
  const socials = [
    { label: 'GitHub', href: profile.github, icon: GithubIcon, external: true },
    { label: 'Email', href: `mailto:${profile.email}`, icon: Mail },
    { label: 'Phone', href: profile.phoneHref, icon: Phone },
  ]

  return (
    <section id="home" className="relative isolate overflow-hidden">
      {/* background: dotted grid + soft glows */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-40 [background-image:radial-gradient(color-mix(in_srgb,var(--color-fg-subtle)_25%,transparent)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />
      <div aria-hidden className="absolute -left-40 top-20 -z-10 size-[28rem] rounded-full bg-primary/15 blur-3xl" />
      <div aria-hidden className="absolute -right-40 bottom-0 -z-10 size-[24rem] rounded-full bg-accent/10 blur-3xl" />

      <div className="mx-auto grid min-h-svh max-w-6xl items-center gap-12 px-5 pb-20 pt-28 sm:px-8 md:grid-cols-[1.4fr_1fr]">
        <motion.div initial="hidden" animate="show" transition={{ staggerChildren: 0.08 }}>
          <motion.p
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-sm text-fg-muted backdrop-blur"
          >
            <span className="size-2 rounded-full bg-primary" aria-hidden />
            Final year · Multimedia Computing · UTHM
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-6 text-display font-bold tracking-tight text-fg"
          >
            {profile.name}
          </motion.h1>

          <motion.p variants={item} className="mt-4 font-heading text-xl font-medium text-primary md:text-2xl">
            {profile.role}
          </motion.p>

          <motion.p variants={item} className="mt-5 max-w-xl text-lg leading-relaxed text-fg-muted">
            {profile.intro}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-on-accent transition-colors duration-200 hover:bg-primary"
            >
              View My Projects <ArrowRight className="size-4" aria-hidden />
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-6 py-3 font-semibold text-fg transition-colors duration-200 hover:border-primary hover:text-primary"
            >
              Get in touch
            </a>
          </motion.div>

          <motion.ul variants={item} className="mt-8 flex gap-3" aria-label="Links">
            {socials.map(({ label, href, icon: Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  className="grid size-11 place-items-center rounded-full border border-line bg-card text-fg-muted transition-colors duration-200 hover:border-primary hover:text-primary"
                >
                  <Icon className="size-5" aria-hidden />
                </a>
              </li>
            ))}
          </motion.ul>
        </motion.div>

        {/* Photo slot: shows initials until profile.photo is set */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2, ease }}
          className={`mx-auto w-full max-w-[16rem] md:max-w-sm ${profile.photo ? '' : 'hidden md:block'}`}
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-muted to-card shadow-2xl shadow-primary/10">
            {profile.photo ? (
              <img
                src={asset(profile.photo)}
                alt={`Portrait of ${profile.name}`}
                className="size-full object-cover"
                width={640}
                height={800}
              />
            ) : (
              <div className="grid size-full place-items-center">
                <span className="font-heading text-8xl font-bold text-accent/90" aria-hidden>
                  SI
                </span>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-fg-subtle transition-colors hover:text-primary md:block"
      >
        <ArrowDown className="size-5 motion-safe:animate-bounce" aria-hidden />
      </a>
    </section>
  )
}
