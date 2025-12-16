import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-card/30 py-12">
      <div className="container mx-auto px-6">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="font-serif text-2xl font-bold tracking-tight inline-block mb-4">
              PRESTIGE
            </Link>
            <p className="text-sm text-muted-foreground max-w-md leading-relaxed">
              Luxury auto detailing for exotic and high-end vehicles. We specialize in white-glove service for
              collectors who demand perfection.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Navigation</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/services" className="hover:text-foreground transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-foreground transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-foreground transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/booking" className="hover:text-foreground transition-colors">
                  Book Now
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>By Appointment Only</li>
              <li>
                <a href="tel:+15551234567" className="hover:text-foreground transition-colors">
                  (555) 123-4567
                </a>
              </li>
              <li>
                <a href="mailto:info@prestigedetailing.com" className="hover:text-foreground transition-colors">
                  info@prestigedetailing.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border/40 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Prestige Auto Detailing. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
