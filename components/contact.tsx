import { ArrowUpRight, Github, Mail } from "lucide-react"

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 border-t border-border px-[var(--page-gutter)] py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[.7fr_1.3fr] lg:gap-20">
        <div>
          <p className="section-kicker">Contact / 04</p>
          <h2 className="section-heading">Say hello<span className="text-primary">.</span></h2>
        </div>
        <div>
          <p className="max-w-2xl text-xl leading-9 text-muted-foreground sm:text-2xl">
            If you&apos;d like to discuss a project, share an opportunity or just connect, my inbox is open.
          </p>
          <a href="mailto:keelsonmaxwell18@gmail.com" className="mt-8 inline-flex items-center gap-3 border-b border-foreground pb-3 text-lg font-medium transition-colors hover:border-primary hover:text-primary">
            keelsonmaxwell18@gmail.com <ArrowUpRight size={18} />
          </a>
          <div className="mt-10 flex gap-7 text-sm text-muted-foreground">
            <a href="https://github.com/keelson18" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-foreground"><Github size={16} /> GitHub</a>
            <a href="mailto:keelsonmaxwell18@gmail.com" className="inline-flex items-center gap-2 transition-colors hover:text-foreground"><Mail size={16} /> Email</a>
          </div>
        </div>
      </div>
    </section>
  )
}
