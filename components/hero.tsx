import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-[var(--page-gutter)] pt-20">
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        <div className="absolute right-40 top-40 size-80 animate-pulse rounded-full bg-primary/20 opacity-70 blur-3xl mix-blend-multiply motion-reduce:animate-none" />
        <div className="absolute bottom-40 left-40 size-80 animate-pulse rounded-full bg-accent/20 opacity-70 blur-3xl mix-blend-multiply motion-reduce:animate-none" />
      </div>

      <div className="relative z-10 w-full max-w-5xl">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div className="hero-copy space-y-8">
            <h1 className="reveal text-balance text-5xl font-bold sm:text-6xl lg:text-7xl">
              Crafting Digital
              <span className="block bg-linear-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Experiences
              </span>
            </h1>

            <p className="reveal reveal-delay-1 text-balance text-xl leading-relaxed text-foreground/70 sm:text-2xl">
              I build beautiful, performant web applications that combine thoughtful
              design with solid engineering. Let&apos;s create something amazing together.
            </p>

            <div className="reveal reveal-delay-2 flex flex-col gap-4 pt-4 sm:flex-row">
              <Button asChild size="lg" className="rounded-full px-8">
                <a href="#projects">
                  View My Work
                  <ArrowRight className="ml-2 size-5" aria-hidden="true" />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full border-border bg-transparent px-8 hover:bg-muted"
              >
                <a href="#contact">Get In Touch</a>
              </Button>
            </div>
          </div>

          <div className="hero-portrait flex justify-center md:justify-end">
            <div className="relative size-64 max-w-full overflow-hidden rounded-2xl border-2 border-primary/20 shadow-2xl sm:size-80">
              <Image
                src="/keelson.jpg"
                alt="Portrait of keelson Maxwell"
                fill
                priority
                sizes="320px"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-primary/10 to-transparent"
              />
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce motion-reduce:animate-none"
        >
          <div className="flex h-10 w-6 items-center justify-center rounded-full border-2 border-foreground/30">
            <div className="h-2 w-1 animate-bounce rounded-full bg-foreground/30 motion-reduce:animate-none" />
          </div>
        </div>
      </div>
    </section>
  )
}
