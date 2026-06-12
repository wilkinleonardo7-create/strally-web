import { WHATSAPP_URL, INSTAGRAM_URL, SERVICES, NAV_LINKS } from "./constants"

describe("constants", () => {
  it("WHATSAPP_URL contiene el número correcto", () => {
    expect(WHATSAPP_URL).toContain("18495206914")
  })
  it("INSTAGRAM_URL apunta a strallyrd", () => {
    expect(INSTAGRAM_URL).toContain("strallyrd")
  })
  it("SERVICES tiene 4 servicios", () => {
    expect(SERVICES).toHaveLength(4)
  })
  it("cada servicio tiene whatsappUrl con el número correcto", () => {
    SERVICES.forEach(s => expect(s.whatsappUrl).toContain("18495206914"))
  })
  it("NAV_LINKS incluye Blog", () => {
    expect(NAV_LINKS.map(l => l.label)).toContain("Blog")
  })
})
