import Image from "next/image"
import { ExternalLink, Github } from "lucide-react"
import { Button } from "@/components/ui/button"

type Project = {
  title: string
  description: string
  tags: string[]
  image: string
  link?: string
  repo?: string
}

const projects: Project[] = [
  {
    title: "E-Commerce Platform",
    description:
      "Full-stack e-commerce solution with product catalog, shopping cart, and checkout flow. Built with React, Node.js, and PostgreSQL.",
    tags: ["React", "Node.js", "PostgreSQL", "Stripe"],
    image: "/photo_2026-01-28_13-07-31.png",
  },
  {
    title: "Task Management App",
    description:
      "Collaborative task management application with real-time updates, team features, and intuitive drag-and-drop interface.",
    tags: ["Next.js", "WebSocket", "React DnD", "Tailwind"],
    image: "/photo_2026-01-28_13-08-00.png",
  },
  {
    title: "Analytics Dashboard",
    description:
      "Data visualization dashboard with interactive charts, filtering capabilities, and real-time metrics tracking.",
    tags: ["React", "Chart.js", "TypeScript", "API"],
    image: "/photo_2026-01-28_13-07-48.png",
  },
]

function externalLinkProps(href: string) {
  return href.startsWith("http")
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {}
}

function ProjectActions({ title, link, repo }: Pick<Project, "title" | "link" | "repo">) {
  return (
    <div className="flex flex-wrap gap-3 pt-2">
      {link ? (
        <Button
          asChild
          variant="ghost"
          size="sm"
          className="hover:bg-primary hover:text-primary-foreground"
        >
          <a href={link} aria-label={`View ${title}`} {...externalLinkProps(link)}>
            <ExternalLink className="mr-2 size-4" aria-hidden="true" />
            View
          </a>
        </Button>
      ) : (
        <Button variant="ghost" size="sm" disabled className="text-foreground/50">
          <ExternalLink className="mr-2 size-4" aria-hidden="true" />
          Demo soon
        </Button>
      )}

      {repo ? (
        <Button
          asChild
          variant="ghost"
          size="sm"
          className="hover:bg-accent hover:text-accent-foreground"
        >
          <a
            href={repo}
            aria-label={`View source code for ${title}`}
            {...externalLinkProps(repo)}
          >
            <Github className="mr-2 size-4" aria-hidden="true" />
            Code
          </a>
        </Button>
      ) : (
        <Button variant="ghost" size="sm" disabled className="text-foreground/50">
          <Github className="mr-2 size-4" aria-hidden="true" />
          Code soon
        </Button>
      )}
    </div>
  )
}

export function Projects() {
  return (
    <section
      id="projects"
      className="flex scroll-mt-20 items-center justify-center px-[var(--page-gutter)] py-20"
    >
      <div data-reveal className="mx-auto w-full max-w-6xl">
        <h2 className="mb-4 text-4xl font-bold">Featured Projects</h2>
        <p className="mb-12 text-foreground/60">
          Selecting recent work that showcases my skills
        </p>

        <div data-reveal-stagger className="grid gap-8 md:grid-cols-1 lg:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.title}
              data-reveal className="group overflow-hidden rounded-lg border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-lg hover:shadow-primary/20 motion-reduce:transform-none"
            >
              <div className="relative h-64 overflow-hidden bg-muted">
                <Image
                  src={project.image}
                  alt={`Screenshot of ${project.title}`}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="space-y-4 p-6">
                <h3 className="text-2xl font-semibold">{project.title}</h3>
                <p className="leading-relaxed text-foreground/70">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-primary/10 px-3 py-1 text-sm text-primary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <ProjectActions
                  title={project.title}
                  link={project.link}
                  repo={project.repo}
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
