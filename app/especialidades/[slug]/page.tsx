import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { PageShell } from "@/components/layout/PageShell"
import { AppointmentCta } from "@/components/sections/AppointmentCta"
import { ContentSections } from "@/components/sections/ContentSections"
import { articles } from "@/lib/data/articles"
import { getSpecialty, specialties } from "@/lib/data/specialties"
import { specialtyJsonLd } from "@/lib/seo/jsonld"
import { pageMetadata } from "@/lib/seo/metadata"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return specialties.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props) {
  const specialty = getSpecialty((await params).slug)
  if (!specialty) return {}
  return pageMetadata(specialty.title, specialty.description, `/especialidades/${specialty.slug}`)
}

export default async function EspecialidadPage({ params }: Props) {
  const specialty = getSpecialty((await params).slug)
  if (!specialty) notFound()

  const related = specialty.related.map(getSpecialty).filter((item) => item !== undefined)
  const relatedArticles = articles.filter((article) => article.specialty === specialty.slug)

  return (
    <PageShell
      title={specialty.heading}
      intro={specialty.intro}
      crumbs={[
        { name: "Especialidades", path: "/especialidades" },
        { name: specialty.name, path: `/especialidades/${specialty.slug}` },
      ]}
      jsonLd={specialtyJsonLd(specialty)}
    >
      <div className="container mx-auto px-4 py-16 max-w-5xl">
        <div className="grid lg:grid-cols-[1fr_360px] gap-12">
          <ContentSections sections={specialty.sections} />
          <div className="relative aspect-[4/5] w-full max-w-md mx-auto rounded-lg overflow-hidden lg:sticky lg:top-32 self-start order-first lg:order-last">
            <Image
              src={specialty.image}
              alt={specialty.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 360px"
              className="object-cover"
            />
          </div>
        </div>

        <section className="mt-14">
          <h2 className="font-heading font-semibold text-2xl text-dark mb-6">Preguntas frecuentes</h2>
          <dl className="space-y-6">
            {specialty.faqs.map((faq) => (
              <div key={faq.question}>
                <dt className="font-heading font-semibold text-lg text-dark">{faq.question}</dt>
                <dd className="text-gray-700 leading-relaxed mt-1">{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="mt-14">
          <AppointmentCta message={`Hola, me gustaría pedir cita en Laurisilva (${specialty.name.toLowerCase()}).`} />
        </div>

        <nav aria-label="Contenido relacionado" className="mt-14">
          <h2 className="font-heading font-semibold text-2xl text-dark mb-4">También te puede interesar</h2>
          <ul className="space-y-2">
            {relatedArticles.map((article) => (
              <li key={article.slug}>
                <Link href={`/consejos/${article.slug}`} className="text-primary font-medium hover:underline">
                  {article.title}
                </Link>
              </li>
            ))}
            {related.map((item) => (
              <li key={item.slug}>
                <Link href={`/especialidades/${item.slug}`} className="text-primary font-medium hover:underline">
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </PageShell>
  )
}
