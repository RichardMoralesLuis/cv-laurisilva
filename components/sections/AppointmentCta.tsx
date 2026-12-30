import { MessageCircle, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { contactInfo, formatSlots, toE164, whatsappUrl } from "@/lib/data/contact"

export function AppointmentCta({ message }: { message: string }) {
  return (
    <aside className="rounded-lg bg-cream p-8 text-center">
      <h2 className="font-heading font-semibold text-2xl text-dark">Pide cita</h2>
      <p className="text-gray-700 mt-2">{contactInfo.address.full}</p>
      <p className="text-gray-700">
        {contactInfo.openingHours.map((hours) => `${hours.label}: ${formatSlots(hours)}`).join(" · ")}
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center mt-6">
        <Button size="lg" asChild>
          <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer">
            <MessageCircle className="w-5 h-5" />
            Pedir cita por WhatsApp
          </a>
        </Button>
        <Button size="lg" variant="outline" asChild>
          <a href={`tel:${toE164(contactInfo.phone)}`}>
            <Phone className="w-5 h-5" />
            {contactInfo.phone}
          </a>
        </Button>
      </div>
    </aside>
  )
}
