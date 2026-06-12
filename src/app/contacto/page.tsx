import type { Metadata } from "next"
import PageHero from "@/components/PageHero"
import ContactForm from "@/components/ContactForm"
import Footer from "@/components/Footer"
import { WHATSAPP_URL, INSTAGRAM_URL } from "@/lib/constants"

export const metadata: Metadata = {
  title: "Contacto — Strally",
  description: "Contáctanos por WhatsApp, Instagram o formulario. Primera consulta gratuita.",
}

export default function ContactoPage() {
  return (
    <>
      <PageHero
        eyebrow="Hablemos"
        title="Contáctanos"
        subtitle="Primera consulta sin costo. Cuéntanos qué necesitas."
      />

      <section className="bg-background py-20 px-6">
        <div className="mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-xl font-bold text-primary-dark mb-6">Envíanos un mensaje</h2>
            <ContactForm />
          </div>

          <div className="flex flex-col gap-6">
            <h2 className="text-xl font-bold text-primary-dark">También puedes escribirnos</h2>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 bg-white border border-primary-dark/10 rounded-xl p-5 hover:shadow-md transition-shadow group"
            >
              <span className="text-2xl">💬</span>
              <div>
                <p className="font-semibold text-primary-dark group-hover:text-primary transition-colors">
                  WhatsApp
                </p>
                <p className="text-sm text-primary-dark/60 mt-1">+1 849 520 6914</p>
                <p className="text-xs text-primary/70 mt-2">Respuesta rápida · Lun–Vie 8am–6pm</p>
              </div>
            </a>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 bg-white border border-primary-dark/10 rounded-xl p-5 hover:shadow-md transition-shadow group"
            >
              <span className="text-2xl">📸</span>
              <div>
                <p className="font-semibold text-primary-dark group-hover:text-primary transition-colors">
                  Instagram
                </p>
                <p className="text-sm text-primary-dark/60 mt-1">@strallyrd</p>
                <p className="text-xs text-primary/70 mt-2">Síguenos para tips financieros</p>
              </div>
            </a>

            <div className="flex items-start gap-4 bg-white border border-primary-dark/10 rounded-xl p-5">
              <span className="text-2xl">📍</span>
              <div>
                <p className="font-semibold text-primary-dark">Ubicación</p>
                <p className="text-sm text-primary-dark/60 mt-1">Punta Cana, República Dominicana</p>
                <p className="text-xs text-primary/70 mt-2">Zona Este · Servicio presencial y remoto</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}
