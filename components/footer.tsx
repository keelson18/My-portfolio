export function Footer() {
  return (
    <footer className="border-t border-border bg-card px-[var(--page-gutter)] py-4">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-foreground/60">
          © {new Date().getFullYear()} keelson Maxwell. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
