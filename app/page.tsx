import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { HeroSection } from "@/components/sections/HeroSection"
import { ServicesSection } from "@/components/sections/ServicesSection"
import { FacilitiesSection } from "@/components/sections/FacilitiesSection"
import { TeamSection } from "@/components/sections/TeamSection"
import { StoreSection } from "@/components/sections/StoreSection"
import { FaqSection } from "@/components/sections/FaqSection"
import { ContactSection } from "@/components/sections/ContactSection"
import { WhatsAppButton } from "@/components/ui/WhatsAppButton"

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <WhatsAppButton />
      <main>
        <HeroSection />
        <ServicesSection />
        <FacilitiesSection />
        <TeamSection />
        <StoreSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
