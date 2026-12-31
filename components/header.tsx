"use client"

import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
]

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("")

  useEffect(() => {
    const sections = navItems.map((item) => document.querySelector<HTMLElement>(item.href)).filter((section): section is HTMLElement => section !== null)
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible?.target.id) setActiveSection(`#${visible.target.id}`)
    }, { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.25, 0.5, 1] })
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setIsOpen(false) }
    document.addEventListener("keydown", close)
    return () => document.removeEventListener("keydown", close)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/80 bg-background/95">
      <nav aria-label="Primary navigation" className="mx-auto flex max-w-6xl items-center justify-between px-[var(--page-gutter)] py-5">
        <a href="#" aria-label="Keelson Maxwell — home" className="text-lg font-semibold tracking-[-0.04em]">KM<span className="text-primary">.</span></a>
        <div className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => <a key={item.href} href={item.href} aria-current={activeSection === item.href ? "location" : undefined} className={cn("text-sm transition-colors hover:text-foreground", activeSection === item.href ? "text-foreground" : "text-muted-foreground")}>{item.label}</a>)}
        </div>
        <button type="button" onClick={() => setIsOpen((open) => !open)} aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={isOpen} aria-controls="mobile-navigation" className="text-foreground md:hidden">
          {isOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
        {isOpen && <div id="mobile-navigation" className="absolute inset-x-0 top-full border-b border-border bg-background md:hidden"><div className="flex flex-col gap-5 px-[var(--page-gutter)] py-6">{navItems.map((item) => <a key={item.href} href={item.href} onClick={() => setIsOpen(false)} className="text-sm text-muted-foreground hover:text-foreground">{item.label}</a>)}</div></div>}
      </nav>
    </header>
  )
}
