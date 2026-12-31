export function Skills() {
  const skillCategories = [
    {
      category: "Frontend",
      skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vue.js"],
      color: "from-primary to-secondary",
    },
    {
      category: "Backend",
      skills: ["Node.js", "Express", "PostgreSQL", "MongoDB", "REST APIs"],
      color: "from-secondary to-accent",
    },
    {
      category: "Tools & DevOps",
      skills: ["Git", "Docker", "CI/CD", "AWS", "Vercel"],
      color: "from-accent to-primary",
    },
  ]

  return (
    <section
      id="skills"
      className="flex scroll-mt-20 items-center justify-center bg-card/50 px-[var(--page-gutter)] py-20"
    >
      <div data-reveal className="mx-auto w-full max-w-6xl">
        <h2 className="text-4xl font-bold mb-12">Skills & Technologies</h2>

        <div data-reveal-stagger className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category) => (
            <div
              key={category.category}
              data-reveal className="group rounded-lg border border-border bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary motion-reduce:transform-none"
            >
              <h3
                className={`text-2xl font-bold mb-6 bg-linear-to-r ${category.color} bg-clip-text text-transparent`}
              >
                {category.category}
              </h3>

              <div className="space-y-3">
                {category.skills.map((skill) => (
                  <div
                    key={skill}
                    className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 group-hover:bg-muted transition-colors"
                  >
                    <div
                      aria-hidden="true"
                      className={`size-2 rounded-full bg-linear-to-r ${category.color}`}
                    />
                    <span className="text-foreground/80">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
