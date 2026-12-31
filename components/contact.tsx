import { Github, Linkedin, Mail, Twitter } from "lucide-react"

const socials = [
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com/keelson18",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://linkedin.com/in/maxwell-keelson",
  },
  {
    icon: Twitter,
    label: "Twitter",
    href: "https://twitter.com/KeelsonMaxwell_",
  },
  {
    icon: Mail,
    label: "Email",
    href: "mailto:keelsonmaxwell18@gmail.com",
  },
]

export function Contact() {
  return (
    <section
      id="contact"
      className="flex scroll-mt-20 items-center justify-center px-[var(--page-gutter)] py-20"
    >
      <div data-reveal className="mx-auto w-full max-w-3xl space-y-8 text-center">
        <div className="space-y-4">
          <h2 className="text-4xl font-bold">Let&apos;s Work Together</h2>
          <p className="text-xl text-foreground/70">
            Have a project in mind? I&apos;d love to hear from you. Let&apos;s create
            something amazing together.
          </p>
        </div>

        <div className="space-y-6 rounded-lg border border-border bg-card p-8">
          <a
            href="mailto:keelsonmaxwell18@gmail.com"
            className="inline-flex items-center gap-3 rounded-full bg-primary px-8 py-4 font-semibold text-primary-foreground transition-all duration-300 hover:bg-primary/90"
          >
            <Mail className="size-5" aria-hidden="true" />
            Get In Touch
          </a>

          <div className="pt-4">
            <p className="mb-6 text-foreground/60">
              Or connect with me on social platforms
            </p>

            <div className="flex justify-center gap-4">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  {...(href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  aria-label={label}
                  className="rounded-full bg-muted p-3 transition-all duration-300 hover:bg-primary hover:text-primary-foreground"
                >
                  <Icon className="size-5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
