import Image from "next/image"
import { ArrowDown, ArrowUpRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative px-[var(--page-gutter)] pb-24 pt-36 sm:pt-44">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_340px] lg:items-end">
        <div className="max-w-4xl">
          <p className="mb-8 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            <span className="h-px w-8 bg-primary" />
            Portfolio · 2026
          </p>
          <h1 className="max-w-4xl text-[clamp(3.5rem,9vw,7.8rem)] font-semibold leading-[.91] tracking-[-.075em]">
            Keelson<br />
            Maxwell<span className="text-primary">.</span>
          </h1>
          <div className="mt-10 grid gap-7 border-t border-border pt-6 sm:grid-cols-[1fr_auto] sm:items-end">
            <p className="max-w-xl text-lg leading-8 text-muted-foreground sm:text-xl">
              Computer Science student and software developer in Ghana.
              I build web applications and practical systems, with a focus on
              understanding the problem before writing the code.
            </p>
            <div className="flex flex-wrap gap-5 text-sm font-medium">
              <a href="#projects" className="inline-flex items-center gap-2 border-b border-foreground pb-2 transition-colors hover:border-primary hover:text-primary">
                Selected work <ArrowUpRight size={16} />
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 border-b border-border pb-2 text-muted-foreground transition-colors hover:border-foreground hover:text-foreground">
                Get in touch <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[340px] lg:mx-0">
          <div className="relative aspect-[4/5] overflow-hidden bg-muted">
            <Image src="/keelson.jpg" alt="Keelson Maxwell" fill priority sizes="(min-width: 1024px) 340px, 80vw" className="object-cover object-center" />
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
            <span>Koforidua, Ghana</span>
            <span>Computer Science</span>
          </div>
        </div>
      </div>
      <a href="#about" aria-label="Scroll to about section" className="mx-auto mt-20 flex w-fit items-center gap-3 text-xs uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground">
        Discover more <ArrowDown size={14} />
      </a>
    </section>
  )
}
