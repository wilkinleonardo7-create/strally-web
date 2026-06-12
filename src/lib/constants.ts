export const WHATSAPP_URL = "https://wa.me/18495206914"
export const INSTAGRAM_URL = "https://instagram.com/strallyrd"

const wa = (service: string) =>
  `${WHATSAPP_URL}?text=Hola%2C%20me%20interesa%20${encodeURIComponent(service)}`

export interface Service {
  id: string
  name: string
  icon: string
  description: string
  whatsappUrl: string
}

export const SERVICES: Service[] = [
  {
    id: "contabilidad",
    name: "Contabilidad general",
    icon: "📊",
    description:
      "Llevamos el registro ordenado de todas las transacciones de tu empresa. Balances, estados financieros y conciliaciones bancarias para que tengas siempre una visión clara de tu situación.",
    whatsappUrl: wa("Contabilidad General"),
  },
  {
    id: "impuestos",
    name: "Declaraciones de impuestos",
    icon: "🧾",
    description:
      "Preparamos y presentamos tus declaraciones fiscales ante la DGII de forma correcta y a tiempo. Cumplimiento fiscal sin estrés.",
    whatsappUrl: wa("Declaraciones de Impuestos"),
  },
  {
    id: "asesoria",
    name: "Asesoría financiera",
    icon: "💡",
    description:
      "Te acompañamos en decisiones financieras estratégicas. Análisis de costos, proyecciones y planificación para crecer con seguridad.",
    whatsappUrl: wa("Asesoría Financiera"),
  },
  {
    id: "nominas",
    name: "Nóminas",
    icon: "👥",
    description:
      "Gestionamos el pago de tu personal, cálculo de prestaciones, TSS y reportes de ley. Todo en regla, sin errores ni retrasos.",
    whatsappUrl: wa("Nóminas"),
  },
]

export interface NavLink {
  label: string
  href: string
}

export const NAV_LINKS: NavLink[] = [
  { label: "Inicio", href: "/" },
  { label: "Servicios", href: "/servicios" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Blog", href: "/blog" },
  { label: "Contacto", href: "/contacto" },
]
