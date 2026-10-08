import { MessageCircle } from "lucide-react"
import { whatsappUrl } from "@/lib/data/contact"

export function WhatsAppButton() {
  return (
    <a
      href={whatsappUrl("Hola, me gustaría pedir cita en Laurisilva.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] hover:bg-[#20BD5A] text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
    >
      <MessageCircle className="w-7 h-7" />
    </a>
  )
}
