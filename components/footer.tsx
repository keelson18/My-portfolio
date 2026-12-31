import { ArrowUp } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border/70 px-[var(--page-gutter)] py-7">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-muted-foreground sm:flex-row">
        <p>© {new Date().getFullYear()} Keelson Maxwell. Built with curiosity and care.</p>
        <a href="#" className="inline-flex items-center gap-2 transition-colors hover:text-foreground">Back to top <ArrowUp size={14} /></a>
      </div>
    </footer>
  )
}
