import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ChevronRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Hero Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/sleek-black-luxury-sports-car-perfectly-detailed-i.jpg"
          alt="Luxury exotic car detailing"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/70 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 py-32 text-center">
        <div className="mx-auto max-w-4xl space-y-8">
          <h1 className="font-serif text-5xl font-bold tracking-tight text-foreground sm:text-6xl md:text-7xl lg:text-8xl text-balance">
            Luxury Auto Detailing — Perfected.
          </h1>
          <p className="mx-auto max-w-2xl text-xl text-muted-foreground md:text-2xl text-balance">
            White-glove detailing for exotic and high-end vehicles.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button
              asChild
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 text-base px-8 h-12"
            >
              <Link href="/booking">
                Book a Detail
                <ChevronRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-base px-8 h-12 bg-transparent">
              <Link href="/services">View Services</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 animate-bounce">
        <div className="h-12 w-6 rounded-full border-2 border-muted-foreground/30 p-1">
          <div className="h-2 w-2 rounded-full bg-muted-foreground/50 mx-auto" />
        </div>
      </div>
    </section>
  )
}
