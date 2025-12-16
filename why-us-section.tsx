import { Shield, Sparkles, Star, Award } from "lucide-react"

export function WhyUsSection() {
  const features = [
    {
      icon: Star,
      title: "Exotic Vehicle Specialists",
      description: "Only high-end vehicles. Specialized tools, products, and methods.",
    },
    {
      icon: Shield,
      title: "Paint-Safe & Precision Work",
      description: "Multi-stage correction. Ceramic & PPF safe processes.",
    },
    {
      icon: Sparkles,
      title: "White-Glove Service",
      description: "Concierge scheduling. Pickup & drop-off available.",
    },
    {
      icon: Award,
      title: "Premium Products Only",
      description: "Top-tier ceramics, coatings, and materials.",
    },
  ]

  return (
    <section className="py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="mx-auto max-w-3xl text-center mb-16">
          <h2 className="font-serif text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl mb-6">
            Why Choose Prestige
          </h2>
          <p className="text-lg text-muted-foreground md:text-xl">
            Every detail matters when it comes to vehicles worth $100k–$500k+
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <div
                key={feature.title}
                className="group relative overflow-hidden rounded-lg border border-border/40 bg-card p-8 transition-all hover:border-accent/50 hover:shadow-lg hover:shadow-accent/5"
              >
                <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-accent/10">
                  <Icon className="h-7 w-7 text-accent" />
                </div>
                <h3 className="font-serif text-2xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
