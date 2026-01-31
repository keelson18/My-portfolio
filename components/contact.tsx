import { Mail, Linkedin, Github, Twitter } from "lucide-react"

const socials = [
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com", // Replace with your GitHub profile
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://linkedin.com", // Replace with your LinkedIn profile
  },
  {
    icon: Twitter,
    label: "Twitter",
    href: "https://twitter.com", // Replace with your Twitter profile
  },
  {
    icon: Mail,
    label: "Email",
    href: "mailto:your-email@example.com", // Replace with your email
  },
]

export function Contact() {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <h2 className="text-4xl font-bold">Let's Work Together</h2>
          <p className="text-xl text-foreground/70">
            Have a project in mind? I'd love to hear from you. Let's create something amazing together.
          </p>
        </div>

        <div className="bg-card border border-border rounded-lg p-8 space-y-6">
          <a
            href="mailto:your-email@example.com"
            className="inline-flex items-center gap-3 px-8 py-4 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full font-semibold transition-all duration-300"
          >
            <Mail className="h-5 w-5" />
            Get In Touch
          </a>
          <p className="text-sm text-foreground/50">
            💡 Tip: Replace the email above with your actual email address
          </p>

          <div className="pt-4">
            <p className="text-foreground/60 mb-6">
              Or connect with me on social platforms
            </p>

            <div className="flex gap-4 justify-center">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="p-3 bg-muted hover:bg-primary hover:text-primary-foreground rounded-full transition-all duration-300"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
