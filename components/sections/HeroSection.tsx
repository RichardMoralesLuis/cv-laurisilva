import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { MessageCircle, ChevronDown } from "lucide-react"
import { whatsappUrl } from "@/lib/data/contact"

export function HeroSection() {
  return (
    <section id="inicio" className="relative h-screen min-h-[600px] flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/servicios/criaderos.jpeg"
          alt="Dragón barbudo sobre una tortuga de tierra, pacientes exóticos de la clínica Laurisilva"
          fill
          sizes="100vw"
          className="object-cover object-[50%_30%]"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-10 text-center text-white">
        {/* Logo */}
        <div className="relative w-36 h-36 sm:w-48 sm:h-48 md:w-64 md:h-64 lg:w-72 lg:h-72 mx-auto mb-8 rounded-full overflow-hidden shadow-2xl">
          <Image
            src="/images/logo.jpeg"
            alt="Logo de Laurisilva Clínica Veterinaria"
            fill
            className="object-cover scale-125 drop-shadow-2xl"
            priority
          />
        </div>

        {/* Heading */}
        <h1 className="font-heading font-bold text-4xl md:text-6xl lg:text-7xl mb-4 drop-shadow-lg">
          Laurisilva{" "}
          <span className="block text-3xl md:text-4xl lg:text-5xl font-semibold mt-1">
            Clínica Veterinaria en La Laguna, Tenerife
          </span>
        </h1>

        {/* Tagline */}
        <p className="text-lg md:text-xl lg:text-2xl mb-10 max-w-3xl mx-auto font-medium drop-shadow-md">
          Especialistas en Animales Exóticos, Ganadería y Pequeños Animales
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button variant="default" size="lg" asChild>
            <a
              href={whatsappUrl("Hola, me gustaría pedir cita en Laurisilva.")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              Pedir cita por WhatsApp
            </a>
          </Button>
          <Button variant="outline" size="lg" asChild className="bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white hover:text-dark">
            <Link href="#servicios">Ver Servicios</Link>
          </Button>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-white/80" />
        </div>
      </div>
    </section>
  )
}
