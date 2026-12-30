import { Check } from "lucide-react"
import { ContentSection } from "@/types"

export function ContentSections({ sections }: { sections: ContentSection[] }) {
  return (
    <div className="space-y-10">
      {sections.map((section) => (
        <section key={section.heading}>
          <h2 className="font-heading font-semibold text-2xl text-dark mb-4">{section.heading}</h2>
          {section.items && (
            <ul className="space-y-3 mb-4">
              {section.items.map((item) => (
                <li key={item} className="flex gap-3 text-gray-700 leading-relaxed">
                  <Check aria-hidden className="w-5 h-5 mt-1 flex-shrink-0 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
          {section.paragraphs?.map((paragraph) => (
            <p key={paragraph} className="text-gray-700 leading-relaxed mb-4">
              {paragraph}
            </p>
          ))}
        </section>
      ))}
    </div>
  )
}
