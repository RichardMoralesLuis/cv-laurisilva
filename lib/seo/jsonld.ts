import { contactInfo, toE164 } from "@/lib/data/contact"
import { facilities } from "@/lib/data/facilities"
import { services } from "@/lib/data/services"
import { absoluteUrl, siteConfig } from "@/lib/site"
import { FaqItem } from "@/types"

const clinicId = absoluteUrl("/#clinica")
const websiteId = absoluteUrl("/#website")

export function clinicJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: siteConfig.url,
        name: siteConfig.name,
        inLanguage: "es-ES",
        publisher: { "@id": clinicId },
      },
      {
        "@type": "VeterinaryCare",
        "@id": clinicId,
        name: siteConfig.name,
        alternateName: ["Laurisilva", "Clínica Veterinaria Laurisilva", "CV Laurisilva"],
        description:
          "Clínica veterinaria en La Laguna (Tenerife) especializada en animales exóticos, ganadería y pequeños animales, con laboratorio propio, radiografía digital y quirófano.",
        url: siteConfig.url,
        logo: absoluteUrl("/images/logo.jpeg"),
        image: [
          absoluteUrl("/images/Portada.jpeg"),
          ...facilities.map((facility) => absoluteUrl(facility.src)),
        ],
        telephone: toE164(contactInfo.phone),
        email: contactInfo.email,
        priceRange: "€€",
        currenciesAccepted: "EUR",
        address: {
          "@type": "PostalAddress",
          streetAddress: `${contactInfo.address.street}, ${contactInfo.address.neighborhood}`,
          addressLocality: contactInfo.address.city,
          postalCode: contactInfo.address.postalCode,
          addressRegion: contactInfo.address.region,
          addressCountry: "ES",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: contactInfo.geo.latitude,
          longitude: contactInfo.geo.longitude,
        },
        hasMap: contactInfo.mapsUrl,
        openingHoursSpecification: contactInfo.openingHours.flatMap((hours) =>
          hours.slots.map((slot) => ({
            "@type": "OpeningHoursSpecification",
            dayOfWeek: hours.days,
            opens: slot.opens,
            closes: slot.closes,
          }))
        ),
        contactPoint: {
          "@type": "ContactPoint",
          telephone: toE164(contactInfo.whatsapp),
          contactType: "customer service",
          availableLanguage: ["Spanish"],
        },
        sameAs: [contactInfo.socialMedia.instagram].filter(Boolean),
        areaServed: [
          { "@type": "City", name: "San Cristóbal de La Laguna" },
          { "@type": "City", name: "Santa Cruz de Tenerife" },
          { "@type": "AdministrativeArea", name: "Tenerife" },
          { "@type": "AdministrativeArea", name: "Islas Canarias" },
        ],
        knowsAbout: [
          "Animales exóticos",
          "Reptiles",
          "Aves",
          "Anfibios",
          "Peces ornamentales",
          "Aves rapaces y cetrería",
          "Colombofilia",
          "Canaricultura",
          "Fauna silvestre",
          "Ganadería",
          "Núcleos zoológicos",
          "Perros y gatos",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Servicios veterinarios",
          itemListElement: services.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: service.description,
              provider: { "@id": clinicId },
            },
          })),
        },
      },
    ],
  }
}

export function faqJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  }
}

// Escapa "<" para que el contenido no pueda cerrar la etiqueta <script>
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c")
}
