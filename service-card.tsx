import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Clock, Tag, Car } from "lucide-react"
import { cn } from "@/lib/utils"

interface ServiceCardProps {
  title: string
  description: string
  idealFor: string
  duration: string
  pricing: string
  featured?: boolean
}

export function ServiceCard({ title, description, idealFor, duration, pricing, featured = false }: ServiceCardProps) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-lg border bg-card p-8 transition-all hover:shadow-lg",
        featured
          ? "border-accent shadow-md shadow-accent/10 hover:shadow-accent/20"
          : "border-border/40 hover:border-accent/50 hover:shadow-accent/5",
      )}
    >
      {featured && (
        <div className="absolute top-4 right-4 bg-accent text-accent-foreground text-xs font-semibold px-3 py-1 rounded-full">
          Most Popular
        </div>
      )}

      <h3 className="font-serif text-2xl font-semibold mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed mb-6">{description}</p>

      <div className="space-y-3 mb-6">
        <div className="flex items-start gap-3 text-sm">
          <Car className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
          <div>
            <span className="font-medium">Ideal For:</span>
            <span className="text-muted-foreground ml-2">{idealFor}</span>
          </div>
        </div>

        <div className="flex items-center gap-3 text-sm">
          <Clock className="h-5 w-5 text-accent flex-shrink-0" />
          <div>
            <span className="font-medium">Duration:</span>
            <span className="text-muted-foreground ml-2">{duration}</span>
          </div>
        </div>

        <div className="flex items-center gap-3 text-sm">
          <Tag className="h-5 w-5 text-accent flex-shrink-0" />
          <div>
            <span className="font-medium">Pricing:</span>
            <span className="text-muted-foreground ml-2">{pricing}</span>
          </div>
        </div>
      </div>

      <Button
        asChild
        className={cn(
          "w-full",
          featured
            ? "bg-accent text-accent-foreground hover:bg-accent/90"
            : "bg-transparent border-2 border-border hover:bg-accent hover:text-accent-foreground hover:border-accent",
        )}
      >
        <Link href="/booking">Request Booking</Link>
      </Button>
    </div>
  )
}
