import { contactInfo } from "@/lib/data/contact"

// TODO(producción): completar con los datos reales del titular antes de publicar.
// Mientras quede algún valor "PENDIENTE", las páginas legales muestran un aviso visible.
export const PENDING = "PENDIENTE"

export const legalInfo = {
  owner: "Clínica Veterinaria Laurisilva S.L.",
  taxId: PENDING, // NIF de la sociedad
  registry: PENDING, // Registro Mercantil: tomo, folio, hoja e inscripción
  professionalBody: "Ilustre Colegio Oficial de Veterinarios de Santa Cruz de Tenerife",
  technicalDirector: "Michael Morales Luis",
  collegiateNumber: "1077",
  degree: "Grado en Veterinaria por la Universidad de Las Palmas de Gran Canaria (España)",
  address: `${contactInfo.address.street}, ${contactInfo.address.neighborhood}, ${contactInfo.address.postalCode} ${contactInfo.address.city}, Santa Cruz de Tenerife`,
  email: contactInfo.email,
  phone: contactInfo.phone,
  lastUpdated: "diciembre de 2026",
}

export const hasPendingLegalInfo = Object.values(legalInfo).includes(PENDING)
