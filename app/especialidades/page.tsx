import Image from "next/image"
import Link from "next/link"
import { PageShell } from "@/components/layout/PageShell"
import { AppointmentCta } from "@/components/sections/AppointmentCta"
import { specialties } from "@/lib/data/specialties"
import { pageMetadata } from "@/lib/seo/metadata"

export const metadata = pageMetadata(
  "Especialidades veterinarias en Tenerife",
  "Reptiles, aves, conejos, peces, rapaces, palomas, ganadería, perros y gatos: conoce las especialidades de la clínica veterinaria Laurisilva en La Laguna.",
  "/especialidades"
)

export default function EspecialidadesPage() {
  return (
    <PageShell
      title="Nuestras especialidades"
      intro="Cada especie tiene sus necesidades. Elige la tuya y descubre cómo podemos ayudarte."
      crumbs={[{ name: "Especialidades", path: "/especialidades" }]}
    >
      <div className="container mx-auto px-4 py-16 max-w-5xl space-y-16">
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {specialties.map((specialty) => (
            <li key={specialty.slug}>
              <Link
                href={`/especialidades/${specialty.slug}`}
                className="group block h-full overflow-hidden rounded-lg border-2 border-border hover:border-primary/50 hover:shadow-lg transition-all"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={specialty.image}
                    alt={specialty.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
                    className="object-cover object-[50%_25%]"
                  />
                </div>
                <div className="p-5">
                  <h2 className="font-heading font-semibold text-lg text-dark">{specialty.name}</h2>
                  <span className="mt-2 inline-block font-semibold text-primary group-hover:underline">Saber más →</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <AppointmentCta message="Hola, me gustaría pedir cita en Laurisilva." />
      </div>
    </PageShell>
  )
}
