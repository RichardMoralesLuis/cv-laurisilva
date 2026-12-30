import { contactInfo } from "@/lib/data/contact"

// Si algún valor queda como "PENDIENTE", las páginas legales muestran un aviso visible.
export const PENDING = "PENDIENTE"

export const legalInfo = {
  owner: "Clínica Veterinaria Laurisilva S.L.",
  taxId: "B24813768",
  registry: "Registro Mercantil de Tenerife, folio electrónico, hoja TF-75974, inscripción 1.ª, IRUS 1000461758363",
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
