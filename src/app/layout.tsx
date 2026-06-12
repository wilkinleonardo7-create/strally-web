import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })

export const metadata: Metadata = {
  title: "Strally — Aliados de tu crecimiento",
  description: "Firma contable en Punta Cana. Contabilidad, impuestos, asesoría financiera y nóminas.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={inter.variable}>
      <body className="font-sans min-h-screen flex flex-col">{children}</body>
    </html>
  )
}
