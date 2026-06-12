import Image from "next/image"
import Link from "next/link"
import { SERVICES, WHATSAPP_URL } from "@/lib/constants"

const VALUES = [
  {
    title: "Cercanos",
    desc: "Sin importar el tamaño de tu empresa, siempre tienes un socio estratégico a tu lado.",
  },
  {
    title: "Transparentes",
    desc: "Comunicación abierta y directa. Siempre sabes qué pasa con tus finanzas.",
  },
  {
    title: "Directos",
    desc: "Sin tecnicismos innecesarios. Hablamos simple para que todo quede claro.",
  },
  {
    title: "Educadores",
    desc: "No solo ejecutamos, te explicamos cada paso para que crezcas con nosotros.",
  },
]

export default function Home() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="relative min-h-[calc(100vh-72px)] flex items-end overflow-hidden">
        {/* Foto de fondo */}
        <Image
          src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1800&auto=format&fit=crop&q=80"
          alt="Equipo Strally en reunión de negocios"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />

        {/* Gradient overlay — izquierda oscura, derecha translúcida */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/85 via-primary-dark/55 to-primary-dark/10" />

        {/* Elemento decorativo de la marca — derecha */}
        <div className="absolute right-[-6%] top-1/2 -translate-y-1/2 w-[36vw] max-w-[420px] min-w-[260px] opacity-90 pointer-events-none select-none">
          <Image
            src="/brand-element.svg"
            alt=""
            width={420}
            height={840}
            className="w-full h-auto"
          />
        </div>

        {/* Contenido de texto — abajo izquierda */}
        <div className="relative z-10 w-full max-w-6xl mx-auto px-6 pb-16 md:pb-24">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-accent mb-5">
              Firma contable · Punta Cana
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-white mb-8">
              Gestión financiera
              <br />
              sin complicaciones
            </h1>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contacto"
                className="inline-block bg-accent text-primary-dark font-semibold px-8 py-4 rounded-lg hover:opacity-90 transition-opacity text-sm"
              >
                Consulta gratuita →
              </Link>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block border border-white/40 text-white font-semibold px-8 py-4 rounded-lg hover:bg-white/10 transition-colors text-sm"
              >
                Escríbenos por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background py-20 px-6">
        <div className="mx-auto max-w-5xl">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-primary text-center mb-3">
            Lo que hacemos
          </p>
          <h2 className="text-3xl font-bold text-primary-dark text-center mb-12">
            Nuestros servicios
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {SERVICES.map(service => (
              <Link
                key={service.id}
                href="/servicios"
                className="bg-white border border-primary-dark/10 rounded-xl p-6 hover:shadow-md transition-shadow group"
              >
                <span className="text-3xl block mb-3">{service.icon}</span>
                <h3 className="font-bold text-primary-dark mb-2 group-hover:text-primary transition-colors">
                  {service.name}
                </h3>
                <p className="text-sm text-primary-dark/60 leading-relaxed">
                  {service.description.split(".")[0]}.
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary-dark text-background py-20 px-6">
        <div className="mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-accent mb-4">
              Por qué elegirnos
            </p>
            <h2 className="text-3xl font-bold mb-6 leading-snug">
              No solo gestionamos números, construimos vínculos.
            </h2>
            <p className="text-background/70 text-sm leading-relaxed">
              Somos el socio estratégico que tu negocio necesita. Claridad y compromiso real.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {VALUES.map(v => (
              <div
                key={v.title}
                className="border border-accent/20 rounded-xl p-4 bg-accent/5"
              >
                <p className="font-semibold text-accent mb-1 text-sm">✓ {v.title}</p>
                <p className="text-xs text-background/60 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-accent py-16 px-6 text-center">
        <div className="mx-auto max-w-xl">
          <h2 className="text-2xl font-bold text-primary-dark mb-3">
            ¿Listo para simplificar tu contabilidad?
          </h2>
          <p className="text-primary-dark/70 text-sm mb-8">Agenda una consulta gratuita hoy.</p>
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
              Enviar un mensaje
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
