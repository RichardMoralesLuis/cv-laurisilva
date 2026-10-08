import { ContactInfo, OpeningHours } from "@/types"

const address = {
  street: "Calle Sevilla 24",
  neighborhood: "Finca España",
  city: "La Laguna",
  postalCode: "38250",
  region: "Tenerife",
  full: "Calle Sevilla 24, 38250, Finca España, La Laguna",
}

export const contactInfo: ContactInfo = {
  email: "cvlaurisilva@gmail.com",
  phone: "922 67 02 43",
  whatsapp: "34628611458",
  whatsappDisplay: "628 61 14 58",
  address,
  geo: {
    latitude: 28.47724259536949,
    longitude: -16.30097361306137,
  },
  // Sustituir por el enlace de la ficha de Google Business Profile cuando esté verificada
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address.full)}`,
  openingHours: [
    {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday"],
      label: "Lunes a Jueves",
      shortLabel: "L-J",
      slots: [
        { opens: "09:30", closes: "13:30" },
        { opens: "17:00", closes: "20:00" },
      ],
    },
    {
      days: ["Friday"],
      label: "Viernes",
      shortLabel: "V",
      slots: [{ opens: "10:00", closes: "16:00" }],
    },
  ],
  closedNote: "Sábados, domingos y festivos: cerrado",
  socialMedia: {
    instagram: "https://www.instagram.com/cvlaurisilva/",
    instagramHandle: "@cvlaurisilva",
  },
}

export function toE164(phone: string): string {
  const digits = phone.replace(/\D/g, "")
  return digits.startsWith("34") ? `+${digits}` : `+34${digits}`
}

export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${contactInfo.whatsapp}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

function formatTime(time: string): string {
  return time.replace(/^0/, "")
}

export function formatSlots(hours: OpeningHours, separator = " - "): string {
  return hours.slots
    .map((slot) => `${formatTime(slot.opens)}${separator}${formatTime(slot.closes)}`)
    .join(" y ")
}
