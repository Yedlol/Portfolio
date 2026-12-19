import { motion } from 'motion/react'
import {
  BookOpen,
  Briefcase,
  Check,
  Code2,
  Copy,
  Database,
  Gamepad2,
  GraduationCap,
  Mail,
  MapPin,
  Palette,
  Phone,
  School,
  Smartphone,
  Target,
  User,
  Users,
} from 'lucide-react'
import { useState } from 'react'
import {
  about,
  contact,
  featuredProjects,
  otherProjects,
  profile,
  skills,
  timeline,
  type Project,
} from '../data/content'
import { asset, Chip, ease, GithubIcon, Reveal, Section } from './ui'

/* ---------------- About ---------------- */

const factIcons = { user: User, school: School, book: BookOpen, target: Target }

export function About() {
  return (
    <Section id="about" eyebrow="01 · About" title="About Me" alt>
      <div className="grid gap-10 md:grid-cols-[1.1fr_1fr]">
        <Reveal className="space-y-5 text-lg leading-relaxed text-fg-muted">
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2">
          {about.facts.map((f, i) => {
            const Icon = factIcons[f.icon]
            return (
              <Reveal key={f.label} delay={i * 0.06}>
                <div className="h-full rounded-2xl border border-line bg-card p-5">
                  <Icon className="size-5 text-primary" aria-hidden />
                  <p className="mt-3 text-sm font-medium text-accent">{f.label}</p>
                  <p className="mt-1 text-fg-muted">{f.value}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </Section>
  )
}

/* ---------------- Projects ----------------
   Card structure adapted from 21st.dev "Project Card" (ravikatiyar162):
   media on top, title, description, tool chips. */

function ProjectMedia({ project, tall }: { project: Project; tall?: boolean }) {
  const h = tall ? 'h-48' : 'h-44'
  if (project.image) {
    return (
      <img
        src={asset(project.image)}
        alt={`${project.title} screenshot`}
        loading="lazy"
        width={800}
        height={450}
        className={`${h} w-full border-b border-line ${
          project.imageFit === 'contain' ? 'bg-bg-alt object-contain p-6' : 'object-cover'
        }`}
      />
    )
  }
  const b = project.banner!
  return (
    <div
      className={`${h} grid w-full place-items-center border-b border-line`}
      style={{ backgroundImage: `linear-gradient(135deg, ${b.from}, ${b.to})` }}
      role="img"
      aria-label={`${b.label} (screenshot coming soon)`}
    >
      <span className="font-heading text-2xl font-bold tracking-wide text-white drop-shadow">{b.label}</span>
    </div>
  )
}

function ProjectCard({ project, featured }: { project: Project; featured?: boolean }) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      style={{ ['--glow' as string]: project.glow }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card transition-[border-color,box-shadow] duration-200 hover:border-[var(--glow)] hover:shadow-[0_12px_40px_-12px_var(--glow)]"
    >
      <ProjectMedia project={project} tall={featured} />
      <div className="flex flex-1 flex-col p-6">
        {project.tag && (
          <span className="mb-3 w-fit rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent">
            {project.tag}
          </span>
        )}
        <h3 className="text-xl font-semibold text-fg">{project.title}</h3>
        <p className="mt-3 flex-1 leading-relaxed text-fg-muted">{project.description}</p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tools">
          {project.tools.map((t) => (
            <li key={t}>
              <Chip>{t}</Chip>
            </li>
          ))}
        </ul>
        {project.links && (
          <div className="mt-5 flex gap-4">
            {project.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="font-medium text-primary hover:underline">
                {l.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </motion.article>
  )
}

export function Projects() {
  return (
    <Section id="projects" eyebrow="02 · Work" title="Projects">
      <h3 className="sr-only">Featured projects</h3>
      <div className="grid gap-6 lg:grid-cols-3">
        {featuredProjects.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.06}>
            <ProjectCard project={p} featured />
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-16">
        <h3 className="font-heading text-xl font-semibold text-fg">Games, 3D &amp; coursework</h3>
      </Reveal>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {otherProjects.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.06}>
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

/* ---------------- Experience & Education ----------------
   Numbered timeline adapted from 21st.dev "Timeline" (ShadcnStudio, Stacks & Experience). */

export function Experience() {
  return (
    <Section id="experience" eyebrow="03 · Journey" title="Experience & Education" alt>
      <ol className="relative space-y-10 border-l border-line pl-8 md:ml-6 md:pl-12">
        {timeline.map((e, i) => {
          const Icon = e.kind === 'Experience' ? Briefcase : GraduationCap
          return (
            <li key={e.title} id={e.kind === 'Education' ? 'education' : undefined} className="relative">
              <span
                className="absolute -left-[3.05rem] top-0 grid size-10 place-items-center rounded-full border border-line bg-card text-primary md:-left-[4.3rem]"
                aria-hidden
              >
                <Icon className="size-5" />
              </span>
              <Reveal delay={i * 0.06}>
                <div
                  className={`rounded-2xl border bg-card p-6 ${
                    e.placeholder ? 'border-dashed border-accent/50' : 'border-line'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-3 text-sm">
                    <span className="font-mono text-fg-subtle">0{i + 1}</span>
                    <span className="rounded-full bg-primary/10 px-3 py-0.5 font-medium text-primary">{e.kind}</span>
                    <span className="text-fg-subtle">{e.date}</span>
                    {e.placeholder && (
                      <span className="rounded-full bg-accent/15 px-3 py-0.5 font-medium text-accent">Placeholder</span>
                    )}
                  </div>
                  <h3 className="mt-3 text-xl font-semibold text-fg">{e.title}</h3>
                  <p className="mt-1 font-medium text-fg-muted">{e.org}</p>
                  <ul className="mt-4 space-y-2 text-fg-muted">
                    {e.points.map((p) => (
                      <li key={p} className="flex gap-3">
                        <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                        {p}
                      </li>
                    ))}
                  </ul>
                  {e.tags && (
                    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tools">
                      {e.tags.map((t) => (
                        <li key={t}>
                          <Chip>{t}</Chip>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}

/* ---------------- Skills ----------------
   Bento layout adapted from 21st.dev "bento grid 01" (avanishverma4):
   6-column grid, mixed tile sizes, fade-up + hover lift. */

const skillIcons = {
  code: Code2,
  phone: Smartphone,
  gamepad: Gamepad2,
  database: Database,
  palette: Palette,
  users: Users,
}

export function Skills() {
  return (
    <Section id="skills" eyebrow="04 · Toolkit" title="Skills">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
        {skills.map((s, i) => {
          const Icon = skillIcons[s.icon]
          const span = { 2: 'md:col-span-3 lg:col-span-2', 3: 'md:col-span-3', 4: 'md:col-span-3 lg:col-span-4' }[s.span]
          return (
            <motion.div
              key={s.title}
              className={`${span} flex flex-col rounded-2xl border border-line bg-card p-6 transition-colors duration-200 hover:border-primary/60`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: i * 0.06, ease }}
              whileHover={{ y: -4 }}
            >
              <span className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary">
                <Icon className="size-5" aria-hidden />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-fg">{s.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {s.items.map((it) => (
                  <li key={it}>
                    <Chip>{it}</Chip>
                  </li>
                ))}
              </ul>
            </motion.div>
          )
        })}
      </div>
    </Section>
  )
}

/* ---------------- Contact ----------------
   Layout adapted from 21st.dev "Contact 01" (shadcnspace): contact details on the left;
   the form is replaced by the Available For list (GitHub Pages has no backend). */

export function Contact() {
  const [copied, setCopied] = useState(false)
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const rows = [
    { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: 'Phone', value: profile.phone, href: profile.phoneHref },
    { icon: MapPin, label: 'Location', value: profile.location },
    { icon: GithubIcon, label: 'GitHub', value: profile.githubLabel, href: profile.github, external: true },
  ]

  return (
    <Section id="contact" eyebrow="05 · Contact" title="Contacts" alt>
      <div className="grid gap-6 md:grid-cols-[1.2fr_1fr]">
        <Reveal className="rounded-2xl border border-line bg-card p-6 md:p-8">
          <h3 className="text-2xl font-semibold text-accent">{contact.heading}</h3>
          <p className="mt-3 leading-relaxed text-fg-muted">{contact.text}</p>
          <dl className="mt-8 grid gap-5 sm:grid-cols-2">
            {rows.map(({ icon: Icon, label, value, href, external }) => (
              <div key={label} className={`flex gap-3 ${label === 'Email' ? 'sm:col-span-2' : ''}`}>
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="size-5" aria-hidden />
                </span>
                <div className="min-w-0">
                  <dt className="text-sm text-fg-subtle">{label}</dt>
                  <dd className="break-words font-medium text-fg">
                    {href ? (
                      <a
                        href={href}
                        {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                        className="hover:text-primary hover:underline"
                      >
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-on-accent transition-colors duration-200 hover:bg-primary"
            >
              <Mail className="size-4" aria-hidden /> Email me
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-line px-6 py-3 font-semibold text-fg transition-colors duration-200 hover:border-primary hover:text-primary"
            >
              {copied ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
              <span aria-live="polite">{copied ? 'Copied!' : 'Copy email'}</span>
            </button>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="rounded-2xl border border-line bg-card p-6 md:p-8">
          <h3 className="text-2xl font-semibold text-accent">Available For</h3>
          <ul className="mt-6 flex flex-wrap gap-2.5">
            {contact.availableFor.map((a) => (
              <li
                key={a}
                className="flex items-center gap-2 rounded-full border border-line bg-muted px-4 py-2 text-sm text-fg-muted"
              >
                <Check className="size-4 shrink-0 text-primary" aria-hidden />
                {a}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-line bg-bg">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 text-sm text-fg-subtle sm:flex-row sm:px-8">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p>Built with React, Vite &amp; Tailwind CSS</p>
        <a href="#home" className="font-medium text-fg-muted hover:text-primary">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
