import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ServiceCard } from "@/components/service-card"
import { CTASection } from "@/components/cta-section"

export default function ServicesPage() {
  const exteriorServices = [
    {
      title: "Paint Correction",
      description:
        "Multi-stage paint correction to remove swirls, scratches, and imperfections. Restores depth and clarity to your exotic vehicle's finish.",
      idealFor: "Ferrari, Lamborghini, McLaren, Porsche",
      duration: "4-8 hours",
      pricing: "By Vehicle & Condition",
    },
    {
      title: "Ceramic Coating",
      description:
        "Premium ceramic protection providing years of gloss, hydrophobic properties, and UV resistance. Safe for all paint types and PPF.",
      idealFor: "All luxury and exotic vehicles",
      duration: "1-2 days",
      pricing: "Starting at $1,500",
    },
    {
      title: "Hand Wash & Decontamination",
      description:
        "pH-neutral hand wash with clay bar decontamination. Safe for all finishes including matte, satin, and wrapped vehicles.",
      idealFor: "Regular maintenance for all vehicles",
      duration: "2-3 hours",
      pricing: "Starting at $350",
    },
    {
      title: "Wheel, Caliper & Exhaust Polish",
      description:
        "Specialized cleaning and polishing for wheels, brake calipers, and exhaust tips. Removes brake dust and restores shine.",
      idealFor: "Performance and exotic vehicles",
      duration: "2-4 hours",
      pricing: "Starting at $400",
    },
  ]

  const interiorServices = [
    {
      title: "Leather Deep Cleaning & Conditioning",
      description:
        "Gentle yet thorough cleaning of all leather surfaces. Premium conditioning to maintain suppleness and prevent cracking.",
      idealFor: "Rolls-Royce, Bentley, luxury interiors",
      duration: "3-5 hours",
      pricing: "Starting at $600",
    },
    {
      title: "Alcantara Care",
      description:
        "Specialized cleaning for Alcantara surfaces. Restores texture and appearance while preserving the delicate material.",
      idealFor: "Ferrari, Lamborghini, McLaren",
      duration: "2-3 hours",
      pricing: "Starting at $450",
    },
    {
      title: "Interior Ceramic Protection",
      description:
        "Ceramic coating for leather, vinyl, and plastic surfaces. Provides stain resistance and UV protection.",
      idealFor: "All luxury vehicle interiors",
      duration: "4-6 hours",
      pricing: "Starting at $800",
    },
    {
      title: "Odor Neutralization",
      description:
        "Professional ozone treatment and enzyme-based odor elimination. Removes smoke, pet, and other stubborn odors.",
      idealFor: "Pre-sale preparation, restoration",
      duration: "1-2 days",
      pricing: "By Severity",
    },
  ]

  const packages = [
    {
      title: "Signature Detail",
      description:
        "Complete exterior wash, decontamination, single-stage paint enhancement, interior deep clean, and premium wax protection.",
      idealFor: "Monthly maintenance for collectors",
      duration: "Full day",
      pricing: "Starting at $1,200",
      featured: false,
    },
    {
      title: "Elite Correction Package",
      description:
        "Multi-stage paint correction, ceramic coating application, full interior detail with leather conditioning, wheel and caliper detailing.",
      idealFor: "New vehicle protection, annual refresh",
      duration: "2-3 days",
      pricing: "Starting at $3,500",
      featured: true,
    },
    {
      title: "Concours-Level Detail",
      description:
        "Our most comprehensive service. Full paint correction, ceramic coating, complete interior restoration, engine bay detail, and chrome polishing.",
      idealFor: "Show vehicles, collection centerpieces",
      duration: "4-5 days",
      pricing: "Starting at $6,500",
      featured: false,
    },
  ]

  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="container mx-auto px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="font-serif text-5xl font-bold tracking-tight md:text-6xl lg:text-7xl mb-6">Our Services</h1>
            <p className="text-lg text-muted-foreground md:text-xl leading-relaxed">
              Tailored detailing solutions for exotic and luxury vehicles. Every service is customized to your vehicle's
              specific needs.
            </p>
          </div>
        </div>
      </section>

      {/* Exterior Services */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6">
          <div className="mb-12">
            <h2 className="font-serif text-3xl font-bold tracking-tight md:text-4xl mb-3">Exterior Services</h2>
            <p className="text-muted-foreground max-w-2xl">
              Paint protection and enhancement services designed for high-end finishes.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
            {exteriorServices.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Interior Services */}
      <section className="py-16 md:py-24 bg-card/30">
        <div className="container mx-auto px-6">
          <div className="mb-12">
            <h2 className="font-serif text-3xl font-bold tracking-tight md:text-4xl mb-3">Interior Services</h2>
            <p className="text-muted-foreground max-w-2xl">
              Premium care for leather, Alcantara, and all interior surfaces.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
            {interiorServices.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Full Vehicle Packages */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6">
          <div className="mb-12 text-center">
            <h2 className="font-serif text-3xl font-bold tracking-tight md:text-4xl mb-3">Full Vehicle Packages</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Comprehensive detailing packages for complete vehicle transformation.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3 lg:gap-8">
            {packages.map((pkg) => (
              <ServiceCard key={pkg.title} {...pkg} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
    </main>
  )
}
