"use client"

import { useState } from "react"
import { MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { contactInfo } from "@/lib/data/contact"

// El iframe de Google Maps solo se carga cuando el usuario lo pide:
// evita cookies de terceros sin consentimiento y ~1 MB de JavaScript en la carga inicial.
export function MapEmbed() {
  const [isLoaded, setIsLoaded] = useState(false)
  const { latitude, longitude } = contactInfo.geo
  const mapSrc = `https://maps.google.com/maps?q=${latitude},${longitude}&t=&z=17&ie=UTF8&iwloc=&output=embed`

  if (isLoaded) {
    return (
      <iframe
        src={mapSrc}
        width="100%"
        height="100%"
        style={{ border: 0, minHeight: "500px", borderRadius: "0.5rem" }}
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        title="Ubicación Clínica Veterinaria Laurisilva en La Laguna, Tenerife"
      />
    )
  }

  return (
    <div className="flex h-full min-h-[500px] flex-col items-center justify-center gap-5 rounded-lg bg-primary/5 p-8 text-center">
      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
        <MapPin className="w-8 h-8 text-primary" />
      </div>
      <div>
        <p className="font-heading font-semibold text-xl text-dark">Laurisilva Clínica Veterinaria</p>
        <p className="text-gray-600 mt-1">{contactInfo.address.full}</p>
      </div>
      <div className="flex flex-col sm:flex-row gap-3">
        <Button variant="default" onClick={() => setIsLoaded(true)}>
          Ver mapa
        </Button>
        <Button variant="outline" asChild>
          <a href={contactInfo.mapsUrl} target="_blank" rel="noopener noreferrer">
            Abrir en Google Maps
          </a>
        </Button>
      </div>
      <p className="text-xs text-gray-500 max-w-xs">
        Al cargar el mapa te conectarás con Google Maps, que puede instalar cookies propias.
      </p>
    </div>
  )
}
