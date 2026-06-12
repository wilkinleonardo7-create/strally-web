import type { Metadata } from "next"
import Link from "next/link"
import PageHero from "@/components/PageHero"
import Footer from "@/components/Footer"
import { WHATSAPP_URL } from "@/lib/constants"

export const metadata: Metadata = {
  title: "Nosotros — Strally",
  description: "Conoce al equipo detrás de Strally: nuestra historia, visión y valores.",
}

const VALUES = [
  { title: "Cercanos", desc: "Cada cliente tiene un aliado real, no un número de caso." },
  { title: "Transparentes", desc: "Comunicación abierta: sabes qué hacemos y por qué." },
  { title: "Directos", desc: "Sin tecnicismos. Hablar claro es parte de nuestro servicio." },
  { title: "Educadores", desc: "Explicamos cada paso para que crezcas con nosotros." },
]

export default function NosotrosPage() {
  return (
    <>
      <PageHero
        eyebrow="Quiénes somos"
        title="El equipo detrás de Strally"
        subtitle="Nacimos en Punta Cana para acompañar a los emprendedores de la zona este."
      />

      <section className="bg-background py-20 px-6">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-primary mb-3">
            Nuestra historia
          </p>
          <h2 className="text-2xl font-bold text-primary-dark mb-6">
            Strally nació de la necesidad real de los negocios locales
          </h2>
          <div className="space-y-4 text-primary-dark/70 leading-relaxed">
            <p>
              Fundamos Strally con una convicción simple: los pequeños y medianos negocios del Caribe merecen el mismo
              nivel de asesoría contable y financiera que las grandes empresas, pero adaptado a su realidad, su
              presupuesto y su ritmo.
            </p>
            <p>
              Vimos de primera mano cómo emprendedores talentosos perdían tiempo, dinero y tranquilidad por no tener
              un aliado de confianza que les explicara sus finanzas en términos simples. Decidimos cambiar eso.
            </p>
            <p>
              Hoy acompañamos a empresas de turismo, retail, construcción y servicios en toda la zona este de la
              República Dominicana, ayudándoles a crecer con orden, claridad y cumplimiento.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 px-6">
        <div className="mx-auto max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-primary mb-3">Visión</p>
            <h3 className="text-xl font-bold text-primary-dark mb-4">
              El aliado contable de referencia en el Caribe
            </h3>
            <p className="text-primary-dark/70 leading-relaxed text-sm">
              Queremos que cada emprendedor de la región pueda tomar decisiones financieras con la misma confianza que
              las grandes corporaciones. Claridad y crecimiento, para todos.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-primary mb-3">Misión</p>
            <h3 className="text-xl font-bold text-primary-dark mb-4">
              Simplificar las finanzas de tu negocio
            </h3>
            <p className="text-primary-dark/70 leading-relaxed text-sm">
              Ofrecemos servicios contables, fiscales y financieros con un enfoque cercano, didáctico y transparente
              para que tú puedas enfocarte en hacer crecer tu empresa.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-primary-dark text-background py-20 px-6">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-accent mb-3 text-center">
            Nuestros valores
          </p>
          <h2 className="text-2xl font-bold text-center mb-12">Lo que nos define</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {VALUES.map(v => (
              <div key={v.title} className="bg-accent/5 border border-accent/20 rounded-xl p-6">
                <p className="text-accent font-semibold mb-2">✓ {v.title}</p>
                <p className="text-background/70 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-accent py-16 px-6 text-center">
        <div className="mx-auto max-w-xl">
          <h2 className="text-2xl font-bold text-primary-dark mb-3">
            ¿Quieres trabajar con nosotros?
          </h2>
          <p className="text-primary-dark/70 text-sm mb-8">
            Escríbenos y cuéntanos sobre tu negocio. La primera consulta es gratuita.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary-dark text-background font-semibold px-6 py-3 rounded-lg hover:opacity-90 transition-opacity"
            >
              Escríbenos por WhatsApp
            </a>
            <Link
              href="/contacto"
              className="border-2 border-primary-dark text-primary-dark font-semibold px-6 py-3 rounded-lg hover:bg-primary-dark hover:text-background transition-colors"
            >
              Formulario de contacto
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}
