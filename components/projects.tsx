import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"

export function Projects() {
  const projects = [
    {
      title: "E-Commerce Platform",
      description:
        "Full-stack e-commerce solution with product catalog, shopping cart, and checkout flow. Built with React, Node.js, and PostgreSQL.",
      tags: ["React", "Node.js", "PostgreSQL", "Stripe"],
      image: "/photo_2026-01-28_13-07-31.png",
      link: "#",
    },
    {
      title: "Task Management App",
      description:
        "Collaborative task management application with real-time updates, team features, and intuitive drag-and-drop interface.",
      tags: ["Next.js", "WebSocket", "React DnD", "Tailwind"],
      image: "/photo_2026-01-28_13-08-00.png",
      link: "#",
    },
    {
      title: "Analytics Dashboard",
      description:
        "Data visualization dashboard with interactive charts, filtering capabilities, and real-time metrics tracking.",
      tags: ["React", "Chart.js", "TypeScript", "API"],
      image: "/photo_2026-01-28_13-07-48.png",
      link: "#",
    },
  ]

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-4">Featured Projects</h2>
        <p className="text-foreground/60 mb-12">Selecting recent work that showcases my skills</p>

        <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-card border border-border rounded-lg overflow-hidden hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
            >
              <div className="h-64 bg-muted overflow-hidden relative">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="p-6 space-y-4">
                <h3 className="text-2xl font-semibold">{project.title}</h3>
                <p className="text-foreground/70 leading-relaxed">{project.description}</p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 text-sm bg-primary/10 text-primary rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3 pt-2">
                  <Button variant="ghost" size="sm" className="hover:bg-primary hover:text-primary-foreground">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    View
                  </Button>
                  <Button variant="ghost" size="sm" className="hover:bg-accent hover:text-accent-foreground">
                    <Github className="h-4 w-4 mr-2" />
                    Code
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
