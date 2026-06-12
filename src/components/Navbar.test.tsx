import { render, screen, fireEvent } from "@testing-library/react"
import Navbar from "./Navbar"

jest.mock("next/navigation", () => ({ usePathname: () => "/" }))
jest.mock("next/image", () => ({
  __esModule: true,
  default: (props: { alt: string; [key: string]: unknown }) => {
    // eslint-disable-next-line @next/next/no-img-element
    return <img alt={props.alt} />
  },
}))

describe("Navbar", () => {
  it("muestra el logo", () => {
    render(<Navbar />)
    expect(screen.getByAltText("Strally")).toBeInTheDocument()
  })

  it("muestra los links de navegación", () => {
    render(<Navbar />)
    expect(screen.getAllByText("Servicios").length).toBeGreaterThan(0)
    expect(screen.getAllByText("Blog").length).toBeGreaterThan(0)
    expect(screen.getAllByText("Contacto").length).toBeGreaterThan(0)
  })

  it("el botón hamburger abre el menú mobile", () => {
    render(<Navbar />)
    fireEvent.click(screen.getByLabelText("Abrir menú"))
    const mobileNav = document.querySelector("nav.open")
    expect(mobileNav).not.toBeNull()
  })
})
