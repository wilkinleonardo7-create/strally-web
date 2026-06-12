import Image from "next/image"
import Link from "next/link"
import { WHATSAPP_URL, INSTAGRAM_URL } from "@/lib/constants"

export default function Footer() {
  return (
    <footer className="bg-black text-background">
      <div className="mx-auto max-w-6xl px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <Link href="/">
          <Image
            src="/logo_light.png"
            alt="Strally"
            width={100}
            height={34}
            className="h-8 w-auto object-contain opacity-90"
          />
        </Link>
        <div className="flex flex-col md:flex-row items-center gap-4 text-sm text-background/60">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors"
          >
            WhatsApp +1 849 520 6914
          </a>
          <span className="hidden md:inline">·</span>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors"
          >
            @strallyrd
          </a>
          <span className="hidden md:inline">·</span>
          <span>Punta Cana, RD</span>
        </div>
        <p className="text-sm text-background/40">© 2026 Strally</p>
      </div>
    </footer>
  )
}
