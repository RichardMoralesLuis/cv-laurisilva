export interface Service {
  id: string
  title: string
  description: string
  icon: string
  image?: string
}

export interface TeamMember {
  id: string
  name: string
  role: string
  bio: string
  image?: string
  imagePosition?: string
}

export interface Facility {
  id: number
  src: string
  alt: string
  title: string
}

export type DayOfWeek =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday"

export interface OpeningHours {
  days: DayOfWeek[]
  label: string
  shortLabel: string
  slots: { opens: string; closes: string }[]
}

export interface ContactInfo {
  email: string
  phone: string
  whatsapp: string
  whatsappDisplay: string
  address: {
    street: string
    neighborhood: string
    city: string
    postalCode: string
    region: string
    full: string
  }
  geo: {
    latitude: number
    longitude: number
  }
  mapsUrl: string
  openingHours: OpeningHours[]
  closedNote: string
  socialMedia: {
    instagram?: string
    instagramHandle?: string
  }
}

export interface FaqItem {
  question: string
  answer: string
}
