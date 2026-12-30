import { ChevronDown } from "lucide-react"
import { faqs } from "@/lib/data/faq"
import { faqJsonLd, serializeJsonLd } from "@/lib/seo/jsonld"

export function FaqSection() {
  return (
    <section id="preguntas-frecuentes" className="py-20 bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqJsonLd(faqs)) }}
      />
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-dark mb-4">
            Preguntas Frecuentes
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Resolvemos las dudas más habituales sobre nuestra clínica veterinaria de exóticos en La Laguna
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-lg border-2 border-gray-100 bg-white open:border-primary/40 transition-colors"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-heading font-semibold text-lg text-dark [&::-webkit-details-marker]:hidden">
                <h3>{faq.question}</h3>
                <ChevronDown className="w-5 h-5 flex-shrink-0 text-primary transition-transform group-open:rotate-180" />
              </summary>
              <p className="px-5 pb-5 text-gray-600 leading-relaxed">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
