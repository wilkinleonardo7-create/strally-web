import Image from "next/image"
import Link from "next/link"
import { WHATSAPP_URL } from "@/lib/constants"
import NoScroll from "@/components/NoScroll"

export default function Home() {
  return (
    <section className="relative h-[calc(100vh-72px)] flex items-end overflow-hidden">
      <NoScroll />
      <Image
        src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1800&auto=format&fit=crop&q=80"
        alt="Equipo Strally en reunión de negocios"
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/85 via-primary-dark/55 to-primary-dark/10" />

      <div className="absolute right-[-6%] top-1/2 -translate-y-1/2 w-[36vw] max-w-[420px] min-w-[260px] opacity-90 pointer-events-none select-none">
        <Image
          src="/brand-element.svg"
          alt=""
          width={420}
          height={840}
          className="w-full h-auto"
        />
      </div>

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
  )
}
