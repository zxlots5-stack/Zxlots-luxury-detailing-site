import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function CTASection() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="/elegant-luxury-car-interior-with-perfect-leather-s.jpg"
          alt="Luxury car interior"
          className="h-full w-full object-cover opacity-20"
        />
      </div>

      <div className="relative z-10 container mx-auto px-6">
        <div className="mx-auto max-w-3xl text-center space-y-8">
          <h2 className="font-serif text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl text-balance">
            Ready to Experience Perfection?
          </h2>
          <p className="text-lg text-muted-foreground md:text-xl max-w-2xl mx-auto">
            We work by appointment only to ensure every vehicle receives our full attention.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button
              asChild
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 text-base px-8 h-12"
            >
              <Link href="/booking">
                Schedule Your Detail
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-base px-8 h-12 bg-transparent">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
