import { ArrowUpRight } from "lucide-react"

export function About() {
  return (
    <section id="about" className="scroll-mt-24 border-y border-border bg-card/40 px-[var(--page-gutter)] py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[.7fr_1.3fr] lg:gap-20">
        <div>
          <p className="section-kicker">A little context</p>
          <h2 className="section-heading max-w-sm">About me<span className="text-primary">.</span></h2>
        </div>
        <div className="max-w-3xl">
          <p className="text-xl leading-9 tracking-[-0.02em] sm:text-2xl sm:leading-10">
            I&apos;m studying Computer Science at Koforidua Technical University.
            Outside the classroom, I spend much of my time building software,
            working through technical problems and learning how complete
            applications fit together.
          </p>
          <p className="mt-6 leading-8 text-muted-foreground">
            My projects have taken me across web development, databases,
            business workflows and machine-learning experiments. I&apos;m
            interested in the details behind a product: how its data is
            structured, how its features behave and whether it solves the
            problem it was built for.
          </p>
          <a href="https://github.com/keelson18" target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 border-b border-foreground pb-2 text-sm font-medium transition-colors hover:border-primary hover:text-primary">
            Find me on GitHub <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}
