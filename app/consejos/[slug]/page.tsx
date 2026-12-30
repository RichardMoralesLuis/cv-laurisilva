import Link from "next/link"
import { notFound } from "next/navigation"
import { PageShell } from "@/components/layout/PageShell"
import { AppointmentCta } from "@/components/sections/AppointmentCta"
import { ContentSections } from "@/components/sections/ContentSections"
import { articles, getArticle } from "@/lib/data/articles"
import { getSpecialty } from "@/lib/data/specialties"
import { articleJsonLd } from "@/lib/seo/jsonld"
import { pageMetadata } from "@/lib/seo/metadata"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props) {
  const article = getArticle((await params).slug)
  if (!article) return {}
  return pageMetadata(article.title, article.description, `/consejos/${article.slug}`)
}

export default async function ConsejoPage({ params }: Props) {
  const article = getArticle((await params).slug)
  if (!article) notFound()
  const specialty = getSpecialty(article.specialty)

  return (
    <PageShell
      title={article.title}
      intro={article.intro}
      crumbs={[
        { name: "Consejos", path: "/consejos" },
        { name: article.title, path: `/consejos/${article.slug}` },
      ]}
      jsonLd={articleJsonLd(article)}
    >
      <article className="container mx-auto px-4 py-16 max-w-3xl space-y-12">
        <ContentSections sections={article.sections} />
        <p className="text-sm text-gray-600">
          Esta información es orientativa y no sustituye a una consulta veterinaria.
        </p>
        {specialty && (
          <Link href={`/especialidades/${specialty.slug}`} className="inline-block font-semibold text-primary hover:underline">
            {specialty.title} →
          </Link>
        )}
        <AppointmentCta message="Hola, me gustaría pedir cita en Laurisilva." />
      </article>
    </PageShell>
  )
}
