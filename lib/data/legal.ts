import { contactInfo } from "@/lib/data/contact"

// TODO(producción): completar con los datos reales del titular antes de publicar.
// Mientras quede algún valor "PENDIENTE", las páginas legales muestran un aviso visible.
export const PENDING = "PENDIENTE"

export const legalInfo = {
  owner: PENDING, // Razón social (p. ej. "Laurisilva Veterinaria S.L.") o nombre del autónomo
  taxId: PENDING, // CIF / NIF
  registry: PENDING, // Datos del Registro Mercantil (solo si es sociedad)
  professionalBody: "Ilustre Colegio Oficial de Veterinarios de Santa Cruz de Tenerife",
  collegiateNumber: PENDING, // Nº de colegiado del director técnico
  degree: PENDING, // Título y Estado de expedición (p. ej. "Grado en Veterinaria, expedido en España")
  address: `${contactInfo.address.street}, ${contactInfo.address.neighborhood}, ${contactInfo.address.postalCode} ${contactInfo.address.city}, Santa Cruz de Tenerife`,
  email: contactInfo.email,
  phone: contactInfo.phone,
  lastUpdated: "octubre de 2026",
}

export const hasPendingLegalInfo = Object.values(legalInfo).includes(PENDING)
