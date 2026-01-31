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

      <div className="relative z-10 max-w-5xl w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <div className="space-y-8">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-balance">
              Crafting Digital
              <span className="block bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Experiences
              </span>
            </h1>

            <p className="text-xl sm:text-2xl text-foreground/70 text-balance leading-relaxed">
              I build beautiful, performant web applications that combine thoughtful design with solid engineering.
              Let's create something amazing together.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8">
                View My Work
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-border hover:bg-muted rounded-full px-8 bg-transparent"
              >
                Get In Touch
              </Button>
            </div>
          </div>

          <div className="flex justify-center md:justify-end">
            <div className="relative w-80 h-80 rounded-2xl overflow-hidden border-2 border-primary/20 shadow-2xl">
              {/* 
                HOW TO ADD YOUR PROFILE PICTURE:
                1. Go to the public folder in your project
                2. Upload your photo (JPG, PNG, or WebP)
                3. Replace "/profile-picture.jpg" below with your actual filename
                Example: src="/my-photo.jpg" or src="/headshot.png"
              */}
              <img
                src="/profile-picture.jpg"
                alt="Your profile picture"
                className="w-full h-full object-cover"
                onError={(e) => {
                  console.log("[v0] Profile image failed to load - ensure image exists in /public folder")
                  e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='320' height='320'%3E%3Crect width='320' height='320' fill='%23e5e7eb'/%3E%3Ctext x='50%25' y='50%25' textAnchor='middle' dy='.3em' fill='%23666' fontFamily='sans-serif'%3EAdd your photo%3C/text%3E%3C/svg%3E"
                }}
              />
              {/* Gradient overlay effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent" />
            </div>
          </div>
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
