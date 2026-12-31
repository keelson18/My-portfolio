import { ArrowUpRight, Github } from "lucide-react"

const projects = [
  {
    number: "01",
    name: "Quantum Intelligence",
    category: "Trading intelligence · TypeScript",
    description: "A machine-learning trading platform exploring market behaviour, multi-market data, signal validation and the engineering required to make predictions useful.",
    status: "In development",
    href: "https://github.com/keelson18/ML",
  },
  {
    number: "02",
    name: "AgriInvest",
    category: "Investment management · Laravel",
    description: "An investment management application focused on investor workflows, project administration, investment tracking and a database-backed operating model.",
    status: "In development",
    href: "https://github.com/keelson18/Agriinvest",
  },
  {
    number: "03",
    name: "Point of Sales",
    category: "Business software · Web application",
    description: "A point-of-sale system covering product and stock management, cashier workflows, sales processing and customer account records.",
    status: "In development",
    href: "https://github.com/keelson18/POINT-OF-SALES",
  },
  {
    number: "04",
    name: "PharmaCare",
    category: "Pharmacy systems · Architecture",
    description: "A pharmacy management project at the architecture stage, planned for multi-business operation, local deployment, health records and flexible payments.",
    status: "Architecture",
    href: "https://github.com/keelson18/pharmaCare",
  },
]

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 px-[var(--page-gutter)] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 border-b border-border pb-6">
          <div>
            <p className="section-kicker">Selected work / 01—04</p>
            <h2 className="section-heading">Projects</h2>
          </div>
          <a href="https://github.com/keelson18?tab=repositories" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
            All repositories <ArrowUpRight size={16} />
          </a>
        </div>
        <div>
          {projects.map((project) => (
            <article key={project.number} className="group grid gap-5 border-b border-border py-8 transition-colors sm:grid-cols-[72px_1fr_190px] sm:gap-8 sm:py-10">
              <span className="pt-1 font-mono text-xs text-muted-foreground">{project.number}</span>
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.13em] text-primary">{project.category}</p>
                <h3 className="mt-3 text-2xl font-semibold tracking-[-0.04em] sm:text-3xl">{project.name}</h3>
                <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">{project.description}</p>
                <a href={project.href} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary">
                  <Github size={15} /> View source <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </a>
              </div>
              <div className="flex items-start sm:justify-end">
                <span className="border border-border px-3 py-1.5 text-xs text-muted-foreground">{project.status}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
