import { render, screen, fireEvent, waitFor } from "@testing-library/react"
import ContactForm from "./ContactForm"

global.fetch = jest.fn(() =>
  Promise.resolve({ ok: true, json: () => Promise.resolve({}) })
) as jest.Mock

describe("ContactForm", () => {
  beforeEach(() => jest.clearAllMocks())

  it("renderiza todos los campos", () => {
    render(<ContactForm />)
    expect(screen.getByLabelText("Nombre")).toBeInTheDocument()
    expect(screen.getByLabelText("Teléfono / WhatsApp")).toBeInTheDocument()
    expect(screen.getByLabelText("Servicio de interés")).toBeInTheDocument()
    expect(screen.getByLabelText("Mensaje")).toBeInTheDocument()
  })

  it("muestra error si se envía vacío", async () => {
    render(<ContactForm />)
    fireEvent.click(screen.getByRole("button", { name: /enviar/i }))
    await waitFor(() =>
      expect(screen.getByText(/nombre es requerido/i)).toBeInTheDocument()
    )
  })

  it("llama a Formspree con datos válidos", async () => {
    render(<ContactForm />)
    fireEvent.change(screen.getByLabelText("Nombre"), {
      target: { value: "Ana López" },
    })
    fireEvent.change(screen.getByLabelText("Teléfono / WhatsApp"), {
      target: { value: "8091234567" },
    })
    fireEvent.change(screen.getByLabelText("Mensaje"), {
      target: { value: "Hola." },
    })
    fireEvent.click(screen.getByRole("button", { name: /enviar/i }))
    await waitFor(() =>
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining("formspree.io"),
        expect.objectContaining({ method: "POST" })
      )
    )
  })
})
