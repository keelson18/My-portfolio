import { ArrowUpRight, Github, Layers3 } from "lucide-react"
import { Reveal } from "@/components/reveal"

const projects = [
  {
    number: "01",
    name: "Quantum Intelligence",
    type: "AI · Market intelligence",
    description: "An ambitious trading intelligence platform exploring market analysis, machine learning, signal validation and multi-market coverage.",
    stack: ["TypeScript", "Machine Learning", "Market Data"],
    href: "https://github.com/keelson18/ML",
    accent: "from-violet-500/25 via-indigo-500/10 to-transparent",
    icon: "QI",
  },
  {
    number: "02",
    name: "AgriInvest",
    type: "Web application · Investment management",
    description: "A Laravel-based investment management project focused on project administration, investor workflows and investment tracking.",
    stack: ["Laravel", "PHP", "MySQL"],
    href: "https://github.com/keelson18/Agriinvest",
    accent: "from-emerald-500/25 via-teal-500/10 to-transparent",
    icon: "AI",
  },
  {
    number: "03",
    name: "Point of Sales",
    type: "Business software · POS",
    description: "A point-of-sale system with product management, sales workflows, stock handling and customer ledger requirements.",
    stack: ["Web Development", "Database", "Business Logic"],
    href: "https://github.com/keelson18/POINT-OF-SALES",
    accent: "from-sky-500/25 via-cyan-500/10 to-transparent",
    icon: "POS",
  },
  {
    number: "04",
    name: "PharmaCare",
    type: "Pharmacy management · Architecture",
    description: "A pharmacy management system planned around multi-business support, local deployment, health records and flexible payment methods.",
    stack: ["System Architecture", "Database Design", "Laravel / Web"],
    href: "https://github.com/keelson18/pharmaCare",
    accent: "from-amber-500/25 via-orange-500/10 to-transparent",
    icon: "PC",
  },
]

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 px-[var(--page-gutter)] py-24 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-14 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div><p className="section-kicker">Selected work</p><h2 className="section-heading">Things I&apos;m building<span className="text-primary">.</span></h2></div>
          <a href="https://github.com/keelson18?tab=repositories" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary">More on GitHub <ArrowUpRight size={16} /></a>
        </Reveal>
        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.name} delay={index * 90}>
              <article className="project-card group h-full overflow-hidden rounded-3xl border border-border/70 bg-card/55 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/5">
                <div className={`project-art relative flex h-48 items-center justify-center overflow-hidden bg-gradient-to-br ${project.accent}`}>
                  <div aria-hidden="true" className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(127,127,127,.2)_1px,transparent_1px),linear-gradient(90deg,rgba(127,127,127,.2)_1px,transparent_1px)] [background-size:28px_28px]" />
                  <span aria-hidden="true" className="project-monogram relative grid size-24 place-items-center rounded-[1.8rem] border border-white/15 bg-background/55 text-2xl font-bold tracking-tight shadow-2xl backdrop-blur-xl">{project.icon}</span>
                  <span className="absolute left-5 top-5 font-mono text-xs text-muted-foreground">{project.number} / 04</span>
                  <Layers3 className="absolute bottom-5 right-5 size-5 text-muted-foreground/60" />
                </div>
                <div className="p-6 sm:p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">{project.type}</p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight">{project.name}</h3>
                  <p className="mt-3 min-h-[72px] leading-7 text-muted-foreground">{project.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">{project.stack.map((tag) => <span key={tag} className="rounded-full border border-border bg-background/70 px-3 py-1 text-xs text-muted-foreground">{tag}</span>)}</div>
                  <a href={project.href} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold transition-colors hover:text-primary">
                    <Github size={16} /> View repository <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
