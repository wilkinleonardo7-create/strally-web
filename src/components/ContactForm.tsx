"use client"
import { useState } from "react"
import { SERVICES } from "@/lib/constants"

interface FormData {
  nombre: string
  telefono: string
  servicio: string
  mensaje: string
}

const EMPTY: FormData = { nombre: "", telefono: "", servicio: "", mensaje: "" }

export default function ContactForm() {
  const [form, setForm] = useState<FormData>(EMPTY)
  const [error, setError] = useState("")
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    setError("")
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.nombre.trim()) {
      setError("El nombre es requerido")
      return
    }
    setLoading(true)
    const formspreeId = process["env"]["NEXT_PUBLIC_FORMSPREE_ID"]
    try {
      const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
      if (res.ok) setSent(true)
      else setError("Error al enviar. Intenta por WhatsApp.")
    } catch {
      setError("Error de red. Intenta por WhatsApp.")
    } finally {
      setLoading(false)
    }
  }

  if (sent)
    return (
      <div className="text-center py-8">
        <p className="text-2xl font-bold text-primary mb-2">¡Mensaje enviado!</p>
        <p className="text-primary-dark/70">Te contactaremos pronto.</p>
      </div>
    )

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      {[
        { id: "nombre", label: "Nombre", type: "text", placeholder: "Tu nombre completo" },
        {
          id: "telefono",
          label: "Teléfono / WhatsApp",
          type: "tel",
          placeholder: "+1 809 xxx xxxx",
        },
      ].map(f => (
        <div key={f.id} className="flex flex-col gap-1">
          <label htmlFor={f.id} className="text-sm font-semibold text-primary-dark">
            {f.label}
          </label>
          <input
            id={f.id}
            name={f.id}
            type={f.type}
            value={form[f.id as keyof FormData]}
            onChange={handleChange}
            placeholder={f.placeholder}
            className="border border-primary-dark/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      ))}

      <div className="flex flex-col gap-1">
        <label htmlFor="servicio" className="text-sm font-semibold text-primary-dark">
          Servicio de interés
        </label>
        <select
          id="servicio"
          name="servicio"
          value={form.servicio}
          onChange={handleChange}
          className="border border-primary-dark/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary bg-white"
        >
          <option value="">Seleccionar servicio</option>
          {SERVICES.map(s => (
            <option key={s.id} value={s.name}>
              {s.name}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="mensaje" className="text-sm font-semibold text-primary-dark">
          Mensaje
        </label>
        <textarea
          id="mensaje"
          name="mensaje"
          rows={4}
          value={form.mensaje}
          onChange={handleChange}
          placeholder="Cuéntanos brevemente tu situación..."
          className="border border-primary-dark/20 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none"
        />
      </div>

      {error && <p className="text-red-600 text-sm">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="bg-primary text-background font-semibold py-3 rounded-lg hover:bg-primary-dark transition-colors disabled:opacity-60"
      >
        {loading ? "Enviando..." : "Enviar mensaje →"}
      </button>
    </form>
  )
}
