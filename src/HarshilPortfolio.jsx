import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Github, Linkedin, Mail, Moon, Sun, ExternalLink, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const CONFIG = {
  name: 'Harshilkumar Parmar',
  title: 'Frontend Engineer',
  tagline: 'I build fast, accessible, minimal web experiences.',
  location: 'San Francisco, CA',
  ctaPrimary: { label: 'View Projects', href: '#projects' },
  ctaSecondary: { label: 'Contact Me', href: '#contact' },
  socials: [
    { label: 'GitHub', icon: Github, href: 'https://github.com/' },
    { label: 'LinkedIn', icon: Linkedin, href: 'https://www.linkedin.com/' },
    { label: 'Email', icon: Mail, href: 'mailto:harshilkumar@example.com' }
  ],
  projects: [
    { name: 'Minimal UI Kit', description: 'A tiny, composable design system built with Tailwind and Radix primitives.', stack: ['React', 'Tailwind', 'Radix'], link: '#' },
    { name: 'Lightning Portfolio', description: 'Blazing-fast static portfolio powered by Vite and MDX with dark mode.', stack: ['Vite', 'MDX', 'Algolia'], link: '#' },
    { name: 'Realtime Board', description: 'Collaborative whiteboard with cursor presence and WebRTC screenshare.', stack: ['Next.js', 'tRPC', 'WebRTC'], link: '#' }
  ],
  skills: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Tailwind', 'Node.js', 'tRPC', 'PostgreSQL', 'Vite', 'Git', 'Accessibility', 'Testing'],
  experience: [
    { role: 'Frontend Developer', company: 'Freelance', period: '2023 — Present', summary: 'Delivered responsive, accessible interfaces; focused on performance budgets and UX polish.' },
    { role: 'Web Developer Intern', company: 'Acme Labs', period: '2022 — 2023', summary: 'Built internal dashboards, contributed to design system tokens and documentation.' }
  ]
}

function useThemeToggle() {
  const [dark, setDark] = useState(true)
  useEffect(() => {
    const root = document.documentElement
    if (dark) root.classList.add('dark')
    else root.classList.remove('dark')
  }, [dark])
  return { dark, setDark }
}

const Section = ({ id, children, className = '' }) => (
  <section id={id} className={`container-max ${className}`}>
    {children}
  </section>
)

export default function HarshilMinimalPortfolio() {
  const { dark, setDark } = useThemeToggle()

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-white/70 dark:supports-[backdrop-filter]:bg-black/30">
        <nav className="container-max flex items-center justify-between py-4">
          <a href="#home" className="font-semibold tracking-tight">{CONFIG.name}</a>
          <div className="flex items-center gap-1 sm:gap-2">
            <a className="hidden rounded-full px-3 py-2 text-sm hover:opacity-80 md:block" href="#projects">Projects</a>
            <a className="hidden rounded-full px-3 py-2 text-sm hover:opacity-80 md:block" href="#skills">Skills</a>
            <a className="hidden rounded-full px-3 py-2 text-sm hover:opacity-80 md:block" href="#about">About</a>
            <a className="hidden rounded-full px-3 py-2 text-sm hover:opacity-80 md:block" href="#contact">Contact</a>
            <Button variant="ghost" size="icon" onClick={() => setDark(!dark)} aria-label="Toggle theme">
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </Button>
          </div>
        </nav>
      </header>

      <Section id="home" className="pt-16 sm:pt-24">
        <div className="grid items-center gap-8 sm:gap-12 md:grid-cols-2">
          <div>
            <motion.h1 initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-3xl font-bold leading-[1.1] sm:text-5xl">
              {CONFIG.name}
            </motion.h1>
            <p className="mt-3 text-lg text-foreground/70 sm:mt-4">
              {CONFIG.title} — {CONFIG.tagline}
            </p>
            <p className="mt-1 flex items-center gap-2 text-sm text-foreground/60">
              <MapPin className="h-4 w-4" /> {CONFIG.location}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button asChild>
                <a href={CONFIG.ctaPrimary.href} className="inline-flex items-center gap-2">
                  {CONFIG.ctaPrimary.label}
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button variant="secondary" asChild>
                <a href={CONFIG.ctaSecondary.href}>{CONFIG.ctaSecondary.label}</a>
              </Button>
            </div>

            <div className="mt-6 flex items-center gap-3">
              {CONFIG.socials.map(({ label, icon: Icon, href }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm hover:bg-accent">
                  <Icon className="h-4 w-4" /> {label}
                </a>
              ))}
            </div>
          </div>

          <motion.div initial={{ opacity: 0, scale: 0.98 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="order-first aspect-square w-full rounded-3xl border bg-gradient-to-br from-muted to-muted/40 sm:order-none" />
        </div>
      </Section>

      <Section id="projects" className="pb-4 pt-16 sm:pt-24">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="text-xl font-semibold sm:text-2xl">Featured Projects</h2>
          <a href="#contact" className="text-sm text-foreground/70 hover:underline">Available for work</a>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {CONFIG.projects.map((p) => (
            <Card key={p.name} className="group">
              <CardHeader>
                <CardTitle className="text-base">{p.name}</CardTitle>
                <CardDescription>{p.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex items-center justify-between">
                <div className="flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <Badge variant="secondary" key={s}>{s}</Badge>
                  ))}
                </div>
                <a href={p.link} className="inline-flex items-center gap-1 text-sm opacity-70 transition group-hover:opacity-100">
                  Live <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      <Section id="skills" className="pb-4 pt-16 sm:pt-24">
        <h2 className="mb-6 text-xl font-semibold sm:text-2xl">Skills</h2>
        <div className="flex flex-wrap gap-2">
          {CONFIG.skills.map((skill) => (
            <Badge key={skill} variant="outline" className="rounded-full px-3 py-1">{skill}</Badge>
          ))}
        </div>
      </Section>

      <Section id="about" className="pb-4 pt-16 sm:pt-24">
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <h2 className="mb-3 text-xl font-semibold sm:text-2xl">About</h2>
            <p className="text-foreground/70">
              I'm a frontend engineer who cares about clarity, speed, and craft. I design minimal, accessible
              interfaces and deliver clean components with strong UX details. I love design systems, fine-tuned
              micro-interactions, and performance budgets.
            </p>
          </div>
          <div>
            <h2 className="mb-3 text-xl font-semibold sm:text-2xl">Experience</h2>
            <div className="space-y-4">
              {CONFIG.experience.map((e) => (
                <Card key={e.role}>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base leading-tight">{e.role}</CardTitle>
                    <CardDescription>{e.company} · {e.period}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-foreground/70">{e.summary}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section id="contact" className="pb-24 pt-16 sm:pt-24">
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-lg font-medium">Let’s collaborate</h3>
              <p className="text-sm text-foreground/70">Have a project in mind? Reach out and I’ll get back within 24 hours.</p>
            </div>
            <div className="flex gap-3">
              <Button asChild>
                <a href="mailto:harshilkumar@example.com" className="inline-flex items-center gap-2">
                  Email me <Mail className="h-4 w-4" />
                </a>
              </Button>
              <Button variant="secondary" asChild>
                <a href="#projects" className="inline-flex items-center gap-2">
                  See work <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </Section>

      <footer className="border-t py-8">
        <Section id="footer">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-xs text-foreground/70">© {new Date().getFullYear()} {CONFIG.name}. Crafted with care.</p>
            <div className="flex gap-3">
              {CONFIG.socials.map(({ label, icon: Icon, href }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer noopener" className="opacity-70 hover:opacity-100">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </Section>
      </footer>
    </div>
  )
}