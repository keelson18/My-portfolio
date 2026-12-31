import { ArrowUpRight, Lightbulb, Target, Wrench } from "lucide-react"
import { Reveal } from "@/components/reveal"

const principles = [
  { icon: Lightbulb, title: "Curiosity first", text: "I enjoy understanding how things work and exploring better ways to solve problems." },
  { icon: Wrench, title: "Build to be useful", text: "I care about creating software that addresses real needs, not just attractive screens." },
  { icon: Target, title: "Improve continuously", text: "I value clean implementation, feedback, testing and learning from each project." },
]

export function About() {
  return (
    <section id="about" className="section-shell scroll-mt-24 border-y border-border/60 bg-card/35 px-[var(--page-gutter)] py-24 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-14 max-w-2xl">
          <p className="section-kicker">A little about me</p>
          <h2 className="section-heading">Developer by practice.<br /><span className="text-muted-foreground">Problem-solver by mindset.</span></h2>
        </Reveal>
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <Reveal>
            <p className="text-lg leading-8 text-muted-foreground">
              I&apos;m Keelson Maxwell, a Computer Science student at Koforidua Technical University with a strong interest in software development.
              I enjoy taking an idea, understanding the problem behind it and turning it into a practical application.
            </p>
            <p className="mt-5 text-lg leading-8 text-muted-foreground">
              My work spans web applications and systems that bring together interfaces, application logic and data.
              I&apos;m especially interested in building complete products and learning from the challenges that come with making them reliable.
            </p>
            <a href="https://github.com/keelson18" target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 font-medium text-primary transition-colors hover:text-primary/75">
              Explore my GitHub <ArrowUpRight size={17} />
            </a>
          </Reveal>
          <div className="grid gap-4">
            {principles.map(({ icon: Icon, title, text }, index) => (
              <Reveal key={title} delay={index * 100}>
                <article className="group flex gap-4 rounded-2xl border border-border/70 bg-background/65 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5">
                  <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110"><Icon size={20} /></div>
                  <div><h3 className="font-semibold">{title}</h3><p className="mt-1 text-sm leading-6 text-muted-foreground">{text}</p></div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
