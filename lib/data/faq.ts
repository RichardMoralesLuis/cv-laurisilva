import { FaqItem } from "@/types"
import { contactInfo, formatSlots } from "@/lib/data/contact"

const schedule = contactInfo.openingHours
  .map((hours) => `${hours.label.toLowerCase()} de ${formatSlots(hours, " a ")}`)
  .join(", ")

export const faqs: FaqItem[] = [
  {
    question: "¿Qué animales exóticos atienden en Laurisilva?",
    answer:
      "Atendemos todo tipo de animales exóticos: reptiles (iguanas, tortugas, camaleones, serpientes), aves (loros, rapaces, palomas, canarios), anfibios, peces ornamentales y de estanque, pequeños mamíferos, invertebrados, así como fauna silvestre y animales de zoológico.",
  },
  {
    question: "¿Atienden también perros, gatos y ganado?",
    answer:
      "Sí. Además de exóticos, ofrecemos medicina preventiva, consultas de especialidad y cirugía para perros y gatos, y medicina de grandes animales para bovinos, caprinos, ovinos, cerdos y aves de corral.",
  },
  {
    question: "¿Cuál es el horario de la clínica veterinaria Laurisilva?",
    answer: `Nuestro horario es: ${schedule}. ${contactInfo.closedNote}.`,
  },
  {
    question: "¿Cómo puedo pedir cita?",
    answer: `Trabajamos principalmente con cita previa. Puedes pedirla llamando al ${contactInfo.phone}, escribiendo por WhatsApp al ${contactInfo.whatsappDisplay} o enviando un email a ${contactInfo.email}.`,
  },
  {
    question: "¿Atienden urgencias?",
    answer: `Atendemos urgencias dentro de nuestro horario de apertura y según disponibilidad. Llámanos antes de venir al ${contactInfo.phone}. No disponemos de servicio de urgencias fuera de horario.`,
  },
  {
    question: "¿Ofrecen servicio veterinario a domicilio en Tenerife?",
    answer: `Sí, ofrecemos servicio veterinario a domicilio. Consulta las condiciones y disponibilidad llamándonos al ${contactInfo.phone} o por WhatsApp al ${contactInfo.whatsappDisplay}.`,
  },
  {
    question: "¿Tienen laboratorio y radiografía en la clínica?",
    answer:
      "Sí. Disponemos de laboratorio propio para análisis clínicos, sala de radiografía digital, ecografía y quirófano equipado con anestesia inhalatoria y monitorización.",
  },
  {
    question: "¿Tienen hospitalización?",
    answer:
      "Sí, ofrecemos hospitalización diurna para perros, gatos y animales exóticos. Si tu animal necesita quedarse ingresado por la noche, lo derivamos a un hospital veterinario.",
  },
  {
    question: "¿Dónde está ubicada la clínica veterinaria Laurisilva?",
    answer: `Estamos en ${contactInfo.address.street}, ${contactInfo.address.neighborhood}, ${contactInfo.address.postalCode} ${contactInfo.address.city}, Tenerife. Atendemos clientes de toda Tenerife y las Islas Canarias, especialmente en animales exóticos y ganadería.`,
  },
  {
    question: "¿Realizan gestión de núcleos zoológicos y centros de cría?",
    answer:
      "Sí, ofrecemos asesoramiento, redacción, legalización y creación de núcleos zoológicos y tramitación de REGAC, así como medicina especializada y consultoría técnica para centros de cría.",
  },
]
