import { Braces, Database, GitBranch, MonitorSmartphone } from "lucide-react"
import { Reveal } from "@/components/reveal"

const groups = [
  { icon: MonitorSmartphone, title: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"] },
  { icon: Database, title: "Backend & data", items: ["Laravel", "PHP", "Node.js", "REST APIs", "SQL / Database design"] },
  { icon: Braces, title: "Programming", items: ["C++", "Java", "Python", "HTML & CSS"] },
  { icon: GitBranch, title: "Tools & workflow", items: ["Git & GitHub", "VS Code", "Laragon", "Vercel"] },
]

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 border-y border-border/60 bg-card/35 px-[var(--page-gutter)] py-24 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-14 max-w-2xl"><p className="section-kicker">My toolkit</p><h2 className="section-heading">Technologies I work with<span className="text-primary">.</span></h2><p className="mt-5 text-lg leading-8 text-muted-foreground">A growing toolkit I use to learn, experiment and build software across the stack.</p></Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {groups.map(({ icon: Icon, title, items }, index) => (
            <Reveal key={title} delay={index * 90}>
              <article className="h-full rounded-2xl border border-border/70 bg-background/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5">
                <div className="mb-6 grid size-11 place-items-center rounded-xl bg-primary/10 text-primary"><Icon size={20} /></div>
                <h3 className="mb-4 font-semibold">{title}</h3>
                <ul className="space-y-3">{items.map((item) => <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground"><span className="size-1.5 rounded-full bg-primary/70" />{item}</li>)}</ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
