const groups = [
  { number: "01", title: "Frontend", items: "React · Next.js · TypeScript · JavaScript · Tailwind CSS" },
  { number: "02", title: "Backend & data", items: "Laravel · PHP · Node.js · REST APIs · SQL" },
  { number: "03", title: "Programming", items: "C++ · Java · Python · HTML · CSS" },
  { number: "04", title: "Tools", items: "Git · GitHub · VS Code · Laragon · Vercel" },
]

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 px-[var(--page-gutter)] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 border-b border-border pb-6">
          <p className="section-kicker">Tools of the trade</p>
          <h2 className="section-heading">What I work with</h2>
        </div>
        <div className="grid gap-x-12 sm:grid-cols-2">
          {groups.map((group) => (
            <div key={group.number} className="grid grid-cols-[42px_1fr] gap-4 border-b border-border py-7">
              <span className="pt-1 font-mono text-xs text-muted-foreground">{group.number}</span>
              <div>
                <h3 className="text-lg font-semibold tracking-tight">{group.title}</h3>
                <p className="mt-2 leading-7 text-muted-foreground">{group.items}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
