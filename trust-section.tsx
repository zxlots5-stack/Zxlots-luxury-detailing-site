export function TrustSection() {
  const brands = ["Ferrari", "Lamborghini", "Porsche", "Rolls-Royce", "McLaren", "Tesla"]

  return (
    <section className="border-y border-border/40 bg-card/50 py-12">
      <div className="container mx-auto px-6">
        <p className="text-center text-sm font-medium uppercase tracking-widest text-muted-foreground mb-8">
          Trusted by collectors and enthusiasts who demand perfection
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {brands.map((brand) => (
            <div
              key={brand}
              className="text-xl font-serif font-semibold tracking-tight text-muted-foreground/70 md:text-2xl"
            >
              {brand}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
