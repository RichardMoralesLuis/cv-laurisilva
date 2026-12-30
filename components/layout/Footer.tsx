import Image from "next/image"
import Link from "next/link"
import { Instagram } from "lucide-react"
import { contactInfo, formatSlots, toE164 } from "@/lib/data/contact"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-dark text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Logo y descripción */}
          <div className="flex flex-col items-center md:items-start">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-10 h-10 rounded-full overflow-hidden">
                <Image
                  src="/images/logo.jpeg"
                  alt="Logo de Laurisilva Clínica Veterinaria"
                  fill
                  sizes="40px"
                  className="object-cover scale-125"
                />
              </div>
              <span className="font-heading font-bold text-xl">Laurisilva</span>
            </div>
            <p className="text-sm text-gray-300 text-center md:text-left">
              Clínica Veterinaria especializada en animales exóticos, ganadería y pequeños animales.
            </p>
          </div>

          {/* Enlaces rápidos */}
          <div className="flex flex-col items-center">
            <h2 className="font-heading font-semibold mb-4 text-base">Enlaces Rápidos</h2>
            <nav className="flex flex-col gap-2 text-sm">
              <Link href="/#inicio" className="text-gray-300 hover:text-white transition-colors">
                Inicio
              </Link>
              <Link href="/especialidades" className="text-gray-300 hover:text-white transition-colors">
                Especialidades
              </Link>
              <Link href="/equipo" className="text-gray-300 hover:text-white transition-colors">
                Equipo
              </Link>
              <Link href="/consejos" className="text-gray-300 hover:text-white transition-colors">
                Consejos
              </Link>
              <Link href="/#servicios" className="text-gray-300 hover:text-white transition-colors">
                Servicios
              </Link>
              <Link href="/#preguntas-frecuentes" className="text-gray-300 hover:text-white transition-colors">
                Preguntas Frecuentes
              </Link>
              <Link href="/#contacto" className="text-gray-300 hover:text-white transition-colors">
                Contacto
              </Link>
            </nav>
          </div>

          {/* Contacto */}
          <div className="flex flex-col items-center md:items-end">
            <h2 className="font-heading font-semibold mb-4 text-base">Contacto</h2>
            <div className="flex flex-col gap-2 text-sm text-gray-300 text-center md:text-right">
              <a href={`mailto:${contactInfo.email}`} className="hover:text-white transition-colors">
                {contactInfo.email}
              </a>
              <p>
                <a href={`tel:${toE164(contactInfo.phone)}`} className="hover:text-white transition-colors">{contactInfo.phone}</a>
                {" / "}
                <a href={`tel:${toE164(contactInfo.whatsapp)}`} className="hover:text-white transition-colors">{contactInfo.whatsappDisplay}</a>
              </p>
              <address className="not-italic">
                <p>{contactInfo.address.street}</p>
                <p>{contactInfo.address.postalCode}, {contactInfo.address.neighborhood}, {contactInfo.address.city}</p>
              </address>
              {contactInfo.openingHours.map((hours, index) => (
                <p key={hours.label} className={index === 0 ? "mt-2" : undefined}>
                  {hours.shortLabel}: {formatSlots(hours, "-")}
                </p>
              ))}
              <div className="mt-3">
                <a
                  href={contactInfo.socialMedia.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                  {contactInfo.socialMedia.instagramHandle}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 pt-6 text-center">
          <p className="text-sm text-gray-300">
            © {currentYear} Laurisilva - Clínica Veterinaria. Todos los derechos reservados.
          </p>
          <nav aria-label="Información legal" className="text-xs text-gray-300 mt-2 flex flex-wrap justify-center gap-2">
            <Link href="/aviso-legal" className="hover:text-white transition-colors">Aviso Legal</Link>
            <span aria-hidden>|</span>
            <Link href="/politica-privacidad" className="hover:text-white transition-colors">Política de Privacidad</Link>
            <span aria-hidden>|</span>
            <Link href="/politica-cookies" className="hover:text-white transition-colors">Política de Cookies</Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}
