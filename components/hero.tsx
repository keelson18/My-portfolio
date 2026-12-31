import Image from "next/image"
import { ArrowDown, ArrowUpRight, Code2, Github } from "lucide-react"
import { Button } from "@/components/ui/button"

const highlights = ["Full-stack development", "Product-minded engineering", "Continuous learning"]

export function Hero() {
  return (
    <section className="hero-section relative flex min-h-[min(900px,100svh)] items-center overflow-hidden px-[var(--page-gutter)] pb-24 pt-32">
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="hero-orb hero-orb-one pointer-events-none absolute" />
      <div aria-hidden="true" className="hero-orb hero-orb-two pointer-events-none absolute" />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.2fr_.8fr]">
        <div className="max-w-3xl">
          <div className="hero-enter mb-7 inline-flex items-center gap-3 rounded-full border border-border/80 bg-card/70 px-4 py-2 text-sm text-muted-foreground shadow-sm backdrop-blur">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-50 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            Computer Science · Software Developer
          </div>

          <p className="hero-enter mb-4 font-mono text-sm tracking-[0.18em] text-primary uppercase" style={{ animationDelay: "100ms" }}>
            Hello, I&apos;m
          </p>
          <h1 className="hero-enter text-balance text-5xl font-semibold leading-[1.04] tracking-[-0.055em] sm:text-6xl md:text-7xl lg:text-[5.6rem]" style={{ animationDelay: "180ms" }}>
            Keelson Maxwell<span className="text-primary">.</span>
            <span className="mt-3 block text-foreground/55">I build ideas into</span>
            <span className="hero-gradient block">working software.</span>
          </h1>

          <p className="hero-enter mt-8 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl" style={{ animationDelay: "260ms" }}>
            I&apos;m a software developer focused on building thoughtful digital products,
            solving practical problems and continuously improving how things work.
          </p>

          <div className="hero-enter mt-9 flex flex-wrap gap-3" style={{ animationDelay: "340ms" }}>
            <Button asChild size="lg" className="group h-12 rounded-full px-6 shadow-lg shadow-primary/20">
              <a href="#projects">Explore my work <ArrowUpRight className="ml-1 size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></a>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 rounded-full border-border/80 bg-background/40 px-6">
              <a href="#contact">Let&apos;s connect</a>
            </Button>
          </div>

          <div className="hero-enter mt-12 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground" style={{ animationDelay: "420ms" }}>
            {highlights.map((item) => (
              <span key={item} className="inline-flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-primary" />{item}
              </span>
            ))}
          </div>
        </div>

        <div className="hero-portrait-wrap hero-enter relative mx-auto w-full max-w-[390px] lg:mr-0" style={{ animationDelay: "300ms" }}>
          <div aria-hidden="true" className="absolute -inset-5 rounded-[2.5rem] border border-primary/20 rotate-6" />
          <div aria-hidden="true" className="absolute -inset-2 rounded-[2.25rem] bg-gradient-to-br from-primary/25 via-transparent to-accent/25 blur-xl" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-border/70 bg-card shadow-2xl shadow-black/20">
            <Image src="/keelson.jpg" alt="Portrait of Keelson Maxwell" fill priority sizes="(min-width: 1024px) 390px, 80vw" className="object-cover object-center" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-background/35 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/15 bg-background/75 p-4 shadow-lg backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <div className="grid size-10 place-items-center rounded-xl bg-primary/15 text-primary"><Code2 size={19} /></div>
                <div><p className="font-semibold">Building with purpose</p><p className="text-xs text-muted-foreground">From concept to implementation</p></div>
              </div>
            </div>
          </div>
          <div className="absolute -right-5 top-10 hidden rounded-2xl border border-border bg-card/90 p-3 shadow-xl backdrop-blur sm:block">
            <Github className="size-5 text-primary" />
          </div>
        </div>
      </div>

      <a href="#about" aria-label="Scroll to about section" className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-foreground sm:flex">
        Scroll to explore <ArrowDown size={15} className="animate-bounce motion-reduce:animate-none" />
      </a>
    </section>
  )
}
