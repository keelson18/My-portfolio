import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-40 right-40 w-80 h-80 bg-primary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse" />
        <div className="absolute bottom-40 left-40 w-80 h-80 bg-accent/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse" />
      </div>

      <div className="relative z-10 max-w-3xl text-center space-y-8">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-balance">
          Crafting Digital
          <span className="block bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Experiences
          </span>
        </h1>

        <p className="text-xl sm:text-2xl text-foreground/70 text-balance max-w-2xl mx-auto leading-relaxed">
          I build beautiful, performant web applications that combine thoughtful design with solid engineering. Let's
          create something amazing together.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8">
            View My Work
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button size="lg" variant="outline" className="border-border hover:bg-muted rounded-full px-8 bg-transparent">
            Get In Touch
          </Button>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-foreground/30 rounded-full flex items-center justify-center">
            <div className="w-1 h-2 bg-foreground/30 rounded-full animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  )
}
