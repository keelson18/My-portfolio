export function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-12">About Me</h2>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <p className="text-lg text-foreground/80 leading-relaxed">
              Hi! My name is keelson Maxwell.I'm a passionate web developer with a keen eye for creating intuitive, beautiful interfaces. I love
              turning complex problems into simple, elegant solutions that users love.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              With expertise in modern web technologies, I specialize in building scalable applications that are not
              just functional, but also a joy to use. I believe great code should be clean, efficient, and maintainable.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, or
              sharing knowledge with the developer community.
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-background p-6 rounded-lg border border-border hover:border-primary transition-colors">
              <h3 className="text-lg font-semibold mb-3 text-primary">Expertise</h3>
              <ul className="space-y-2 text-foreground/70">
                <li>• React & Next.js</li>
                <li>• TypeScript & JavaScript</li>
                <li>• Tailwind CSS & UI Design</li>
                <li>• API Development</li>
              </ul>
            </div>

            <div className="bg-background p-6 rounded-lg border border-border hover:border-accent transition-colors">
              <h3 className="text-lg font-semibold mb-3 text-accent">Values</h3>
              <ul className="space-y-2 text-foreground/70">
                <li>• Clean Code</li>
                <li>• Performance First</li>
                <li>• Accessibility</li>
                <li>• Continuous Learning</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
