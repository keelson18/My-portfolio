import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react"
import { Reveal } from "@/components/reveal"

const socials = [
  { icon: Github, label: "GitHub", href: "https://github.com/keelson18" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/in/maxwell-keelson" },
  { icon: Mail, label: "Email", href: "mailto:keelsonmaxwell18@gmail.com" },
]

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 px-[var(--page-gutter)] py-24 sm:py-32">
      <Reveal className="contact-panel relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-primary/20 bg-card px-6 py-16 text-center shadow-2xl shadow-primary/5 sm:px-14">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-28 size-72 rounded-full bg-primary/15 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 -left-20 size-72 rounded-full bg-accent/15 blur-3xl" />
        <div className="relative">
          <p className="section-kicker">Have an idea?</p>
          <h2 className="mx-auto max-w-3xl text-balance text-4xl font-semibold tracking-[-0.04em] sm:text-6xl">Let&apos;s make something <span className="hero-gradient">meaningful.</span></h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-muted-foreground">Have a project, opportunity or an interesting problem to solve? I&apos;d be glad to hear from you.</p>
          <a href="mailto:keelsonmaxwell18@gmail.com" className="mt-9 inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5 hover:bg-primary/90">
            Send me an email <ArrowUpRight size={17} />
          </a>
          <div className="mt-10 flex justify-center gap-3">{socials.map(({ icon: Icon, label, href }) => <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined} aria-label={label} className="grid size-11 place-items-center rounded-full border border-border bg-background/70 text-muted-foreground transition-all hover:-translate-y-1 hover:border-primary/50 hover:text-primary"><Icon size={18} /></a>)}</div>
        </div>
      </Reveal>
    </section>
  )
}
