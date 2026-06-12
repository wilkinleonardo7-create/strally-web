"use client"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { NAV_LINKS } from "@/lib/constants"

export default function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-primary-dark">
      <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
        <Link href="/">
          <Image
            src="/logo_light.png"
            alt="Strally"
            width={120}
            height={40}
            className="h-10 w-auto object-contain"
            priority
          />
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                pathname === link.href
                  ? "text-accent"
                  : "text-background hover:text-accent"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          aria-label="Abrir menú"
          className="md:hidden text-background p-2"
          onClick={() => setOpen(!open)}
        >
          <span className="block w-6 h-0.5 bg-current mb-1.5" />
          <span className="block w-6 h-0.5 bg-current mb-1.5" />
          <span className="block w-6 h-0.5 bg-current" />
        </button>
      </div>

      <nav
        role="navigation"
        className={`md:hidden bg-primary-dark border-t border-primary px-6 pb-4 flex-col gap-4 ${
          open ? "flex open" : "hidden"
        }`}
      >
        {NAV_LINKS.map(link => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
            className={`text-sm font-medium py-2 transition-colors ${
              pathname === link.href ? "text-accent" : "text-background"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  )
}
