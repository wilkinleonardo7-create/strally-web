interface PageHeroProps {
  eyebrow: string
  title: string
  subtitle?: string
}

export default function PageHero({ eyebrow, title, subtitle }: PageHeroProps) {
  return (
    <section className="bg-primary text-background py-16 px-6 text-center">
      <div className="mx-auto max-w-2xl">
        <p className="text-xs font-semibold tracking-[0.2em] uppercase text-accent mb-3">
          {eyebrow}
        </p>
        <h1 className="text-3xl md:text-4xl font-bold mb-4">{title}</h1>
        {subtitle && (
          <p className="text-base text-background/80 leading-relaxed">{subtitle}</p>
        )}
      </div>
    </section>
  )
}
