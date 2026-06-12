import type { Metadata } from "next"
import PageHero from "@/components/PageHero"
import Footer from "@/components/Footer"
import { SERVICES, WHATSAPP_URL } from "@/lib/constants"

export const metadata: Metadata = {
  title: "Servicios — Strally",
  description:
    "Contabilidad general, impuestos, asesoría financiera y nóminas en Punta Cana.",
}

export default function ServiciosPage() {
  return (
    <>
      <PageHero
        eyebrow="Lo que hacemos"
        title="Nuestros servicios"
        subtitle="Soluciones contables claras, directas y sin complicaciones para tu negocio."
      />

      {SERVICES.map((service, i) => (
        <section
          key={service.id}
          className={`py-16 px-6 ${i % 2 === 0 ? "bg-background" : "bg-white"}`}
        >
          <div className="mx-auto max-w-4xl flex flex-col md:flex-row gap-8 items-start">
            <div className="bg-accent w-16 h-16 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0">
              {service.icon}
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-primary-dark mb-4">{service.name}</h2>
              <p className="text-primary-dark/70 leading-relaxed mb-6">
                {service.description}
              </p>
              <a
                href={service.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-primary text-background font-semibold px-6 py-3 rounded-lg hover:bg-primary-dark transition-colors"
              >
                Consultar →
              </a>
            </div>
          </div>
        </section>
      ))}

      <section className="bg-primary-dark text-background py-16 px-6 text-center">
        <div className="mx-auto max-w-xl">
          <h2 className="text-2xl font-bold mb-3">¿No sabes cuál servicio necesitas?</h2>
          <p className="text-background/70 text-sm mb-8">
            Cuéntanos tu situación y te orientamos sin compromiso.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-accent text-primary-dark font-semibold px-8 py-3 rounded-lg hover:opacity-90"
          >
            Hablar con un aliado →
          </a>
        </div>
      </section>
      <Footer />
    </>
  )
}
