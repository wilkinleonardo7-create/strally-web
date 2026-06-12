import type { Metadata } from "next"
import Image from "next/image"
import PageHero from "@/components/PageHero"
import Footer from "@/components/Footer"
import { POSTS } from "./data"

export const metadata: Metadata = {
  title: "Blog — Strally",
  description: "Artículos sobre contabilidad, impuestos y finanzas para emprendedores en República Dominicana.",
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("es-DO", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Recursos"
        title="Blog de Strally"
        subtitle="Contabilidad, impuestos y finanzas explicados en simple."
      />

      <section className="bg-background py-20 px-6">
        <div className="mx-auto max-w-5xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {POSTS.map(post => (
            <article
              key={post.slug}
              className="bg-white rounded-xl overflow-hidden border border-primary-dark/10 hover:shadow-md transition-shadow flex flex-col"
            >
              <div className="relative h-48 w-full">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-semibold bg-accent/20 text-primary px-2 py-0.5 rounded-full">
                    {post.category}
                  </span>
                  <span className="text-xs text-primary-dark/40">{post.readTime} de lectura</span>
                </div>
                <h2 className="font-bold text-primary-dark leading-snug mb-2">{post.title}</h2>
                <p className="text-sm text-primary-dark/60 leading-relaxed flex-1">{post.excerpt}</p>
                <p className="text-xs text-primary-dark/40 mt-4">{formatDate(post.date)}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <Footer />
    </>
  )
}
