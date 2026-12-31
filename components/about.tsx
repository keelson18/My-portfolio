export function About() {
  return (
    <section
      id="about"
      className="flex scroll-mt-20 items-center justify-center bg-card/50 px-[var(--page-gutter)] py-20"
    >
      <div data-reveal className="mx-auto w-full max-w-4xl">
        <h2 className="mb-12 text-4xl font-bold">About Me</h2>

        <div className="grid gap-12 md:grid-cols-2">
          <div className="space-y-6">
            <p className="text-lg leading-relaxed text-foreground/80">
              Hi! My name is keelson Maxwell. I&apos;m a passionate web developer
              with a keen eye for creating intuitive, beautiful interfaces. I love
              turning complex problems into simple, elegant solutions that users
              love.
            </p>
            <p className="text-lg leading-relaxed text-foreground/80">
              With expertise in modern web technologies, I specialize in building
              scalable applications that are not just functional, but also a joy to
              use. I believe great code should be clean, efficient, and maintainable.
            </p>
            <p className="text-lg leading-relaxed text-foreground/80">
              When I&apos;m not coding, you can find me exploring new technologies,
              contributing to open-source projects, or sharing knowledge with the
              developer community.
            </p>
          </div>

          <div className="space-y-6">
            <div className="rounded-lg border border-border bg-background p-6 transition duration-300 hover:-translate-y-1 hover:border-primary">
              <h3 className="mb-3 text-lg font-semibold text-primary">Expertise</h3>
              <ul className="list-disc space-y-2 pl-5 text-foreground/70">
                <li>React &amp; Next.js</li>
                <li>TypeScript &amp; JavaScript</li>
                <li>Tailwind CSS &amp; UI Design</li>
                <li>API Development</li>
              </ul>
            </div>

            <div className="rounded-lg border border-border bg-background p-6 transition duration-300 hover:-translate-y-1 hover:border-accent">
              <h3 className="mb-3 text-lg font-semibold text-accent">Values</h3>
              <ul className="list-disc space-y-2 pl-5 text-foreground/70">
                <li>Clean Code</li>
                <li>Performance First</li>
                <li>Accessibility</li>
                <li>Continuous Learning</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
