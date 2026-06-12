export interface Post {
  slug: string
  title: string
  excerpt: string
  date: string
  category: string
  readTime: string
  image: string
}

export const POSTS: Post[] = [
  {
    slug: "como-organizar-contabilidad-pyme",
    title: "Cómo organizar la contabilidad de tu PYME desde cero",
    excerpt:
      "Guía práctica para emprendedores que quieren tener sus finanzas en orden sin necesidad de ser contadores.",
    date: "2026-05-20",
    category: "Contabilidad",
    readTime: "5 min",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&auto=format&fit=crop",
  },
  {
    slug: "declaraciones-impuestos-dgii-republica-dominicana",
    title: "Todo lo que debes saber sobre tus declaraciones en la DGII",
    excerpt:
      "Los plazos, formularios y errores más comunes al declarar impuestos en República Dominicana. Una guía clara y sin complicaciones.",
    date: "2026-04-15",
    category: "Impuestos",
    readTime: "7 min",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&auto=format&fit=crop",
  },
  {
    slug: "flujo-de-caja-para-negocios-turisticos",
    title: "Flujo de caja para negocios turísticos en el Caribe",
    excerpt:
      "Los negocios de turismo tienen estacionalidad. Aprende a planificar tu flujo de caja para los meses de baja y alta temporada.",
    date: "2026-03-10",
    category: "Asesoría financiera",
    readTime: "6 min",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop",
  },
]
