import Image from "next/image"
import { PageShell } from "@/components/layout/PageShell"
import { AppointmentCta } from "@/components/sections/AppointmentCta"
import { team } from "@/lib/data/team"
import { teamJsonLd } from "@/lib/seo/jsonld"
import { pageMetadata } from "@/lib/seo/metadata"

export const metadata = pageMetadata(
  "Equipo veterinario en La Laguna",
  "Conoce a Michael Morales, Raquel Navarro y Pablo Ramos, el equipo de la clínica veterinaria Laurisilva: formación, experiencia y especialidades.",
  "/equipo"
)

export default function EquipoPage() {
  return (
    <PageShell
      title="Nuestro equipo"
      intro="Las tres personas que fundaron Laurisilva son las mismas que cuidarán de tu animal."
      crumbs={[{ name: "Equipo", path: "/equipo" }]}
      jsonLd={teamJsonLd(team)}
    >
      <div className="container mx-auto px-4 py-16 max-w-5xl space-y-20">
        {team.map((member) => (
          <section key={member.id} id={member.id} className="grid md:grid-cols-[280px_1fr] gap-10 scroll-mt-32">
            <div className="relative aspect-[4/5] w-full max-w-[280px] mx-auto rounded-lg overflow-hidden self-start">
              {member.image && (
                <Image src={member.image} alt={member.name} fill sizes="280px" className="object-cover" style={{ objectPosition: member.imagePosition ?? "center" }} />
              )}
            </div>
            <div>
              <h2 className="font-heading font-bold text-2xl md:text-3xl text-dark">{member.name}</h2>
              <p className="text-primary font-medium mt-1">{member.jobTitle}</p>
              <div className="mt-5 space-y-3 text-gray-700 leading-relaxed">
                {member.profile.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <h3 className="font-heading font-semibold text-lg text-dark mt-6 mb-2">Formación</h3>
              <ul className="list-disc pl-5 space-y-1 text-gray-700">
                {member.education.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {member.memberships && (
                <>
                  <h3 className="font-heading font-semibold text-lg text-dark mt-6 mb-2">Asociaciones</h3>
                  <p className="text-gray-700">{member.memberships.join(" · ")}</p>
                </>
              )}
            </div>
          </section>
        ))}
        <AppointmentCta message="Hola, me gustaría pedir cita en Laurisilva." />
      </div>
    </PageShell>
  )
}
